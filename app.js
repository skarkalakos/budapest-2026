import {
  TRIP_META,
  HOTEL,
  VENUES,
  DINNERS,
  WEATHER_DAYS,
  DAYS,
  SIGHTS_HISTORY,
  OFFLINE_HANDBOOK,
  STREET_FOOD_LEXICON,
  HUNGARIAN_PUBS_CATALOG,
  ALTERNATIVES_EARLY,
  DEADLINES,
  FLIGHTS,
  PARKING_ATH,
  TRANSFERS,
  BUDAPESTGO_INFO,
  PACKING_LIST,
  TRANSIT_TICKETS,
  PHRASES
} from './data.js';

// ---------- State & Storage ----------
const STORAGE = {
  theme: 'bp26_theme',
  doneStops: 'bp26_done_stops',
  doneDeadlines: 'bp26_done_deadlines',
  deadlinesSync: 'bp26_deadlines_v8',
  donePacking: 'bp26_done_packing',
  dinners: 'bp26_dinners',
  dinnersSync: 'bp26_dinners_v8',
  readChapters: 'bp26_read_chapters',
  vault: 'bp26_vault',
  rate: 'bp26_rate',
  liveWeather: 'bp26_live_weather'
};

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota issues
  }
}

const state = {
  activeTab: 'itinerary',
  selectedDayId: detectInitialDayId(),
  mapFilter: 'day1',
  mapMode: 'auto', // 'auto' (Leaflet when online) | 'vector'
  userPos: null,
  guideSubtab: 'dinners',
  guideQuery: '',
  pubFilter: 'all',
  handbookFilter: 'all',
  drinkFilter: 'all',
  theme: localStorage.getItem(STORAGE.theme) || 'light',
  doneStops: readJson(STORAGE.doneStops, {}),
  doneDeadlines: readJson(STORAGE.doneDeadlines, {}),
  donePacking: readJson(STORAGE.donePacking, {}),
  dinners: readJson(STORAGE.dinners, {}),
  readChapters: readJson(STORAGE.readChapters, {}),
  vault: readJson(STORAGE.vault, { aegeanPnr: '', ryanairPnr: '', expediaId: '', generaliPolicy: '', parkAroundCode: '', bkkId: '' }),
  rateHufPerEur: Number(localStorage.getItem(STORAGE.rate)) || TRIP_META.defaultRateHufPerEur,
  liveWeather: readJson(STORAGE.liveWeather, null),
  deferredPrompt: null,
  swReady: false,
  svgZoom: 1,
  svgPanX: 0,
  svgPanY: 0,
  leaflet: {
    loaded: false,
    loading: false,
    failed: false,
    instance: null,
    layerGroup: null
  },
  lightbox: {
    photos: [],
    index: 0
  }
};

// ---------- Helpers ----------
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getBudapestTodayIso() {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Europe/Budapest',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(new Date());
    const y = parts.find((p) => p.type === 'year')?.value;
    const m = parts.find((p) => p.type === 'month')?.value;
    const d = parts.find((p) => p.type === 'day')?.value;
    return `${y}-${m}-${d}`;
  } catch {
    return '2026-12-13';
  }
}

function detectInitialDayId() {
  const today = getBudapestTodayIso();
  const match = DAYS.find((d) => d.dateIso === today);
  return match ? match.id : 'day1';
}

function getTripContextInfo() {
  const today = getBudapestTodayIso();
  const idx = DAYS.findIndex((d) => d.dateIso === today);
  if (idx >= 0) {
    return {
      mode: 'during',
      chip: `Ημέρα ${idx + 1}/5`,
      bannerTitle: `Σήμερα στη Βουδαπέστη · ${DAYS[idx].shortLabel}`,
      bannerText: `${DAYS[idx].title} (${DAYS[idx].distanceKm}, δύση ${TRIP_META.sunset}).`
    };
  }
  if (today < TRIP_META.startDate) {
    const t0 = new Date(`${today}T12:00:00Z`);
    const tStart = new Date(`${TRIP_META.startDate}T12:00:00Z`);
    const diffDays = Math.max(1, Math.round((tStart - t0) / 86400000));
    const nextUrgent = DEADLINES.find((d) => !state.doneDeadlines[d.id]);
    return {
      mode: 'before',
      chip: `−${diffDays} μέρες`,
      bannerTitle: `Αναχώρηση σε ${diffDays} ${diffDays === 1 ? 'ημέρα' : 'ημέρες'} (Τετ 16/12, 11:00)`,
      bannerText: nextUrgent
        ? `Επόμενη εκκρεμότητα: ${nextUrgent.title} (${nextUrgent.when}).`
        : 'Όλες οι προθεσμίες προετοιμασίας είναι έτοιμες!'
    };
  }
  return {
    mode: 'after',
    chip: 'Αρχείο',
    bannerTitle: 'Αναμνήσεις Βουδαπέστης (16–20 Δεκεμβρίου 2026)',
    bannerText: 'Πλήρες ημερολόγιο διαδρομών, φωτογραφιών & αγαπημένων στεκιών.'
  };
}

function haversineMeters(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function formatDistance(meters) {
  if (meters < 1000) return `${meters} μ.`;
  return `${(meters / 1000).toFixed(1).replace('.', ',')} χλμ.`;
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('show'), 2200);
}

async function copyText(val, label) {
  if (!val) {
    showToast('Δεν έχει συμπληρωθεί τιμή');
    return;
  }
  try {
    await navigator.clipboard.writeText(val);
    showToast(`Αντιγράφηκε: ${label}`);
  } catch {
    showToast('Δεν υποστηρίζεται αυτόματη αντιγραφή');
  }
}

function categoryMeta(cat) {
  const map = {
    coffee: { label: '☕ Καφές / Φούρνος', cls: 'cat-coffee', color: '#B67A1A' },
    drink: { label: '🍺 Μπίρα / Κρασί / Μεζές', cls: 'cat-drink', color: '#1D6878' },
    dinner: { label: '🍷 Αργό Δείπνο', cls: 'cat-dinner', color: '#8C2B39' },
    'dinner-alt': { label: '🍷 Εναλλακτικό Δείπνο', cls: 'cat-dinner', color: '#8C2B39' },
    market: { label: '🎄 Αγορά / Street Food', cls: 'cat-market', color: '#1D7A4C' },
    bath: { label: '♨️ Ιαματικά Λουτρά', cls: 'cat-bath', color: '#1D6878' },
    sight: { label: '📸 Αξιοθέατο', cls: 'cat-sight', color: '#334E68' },
    transit: { label: '🚌 Μετακίνηση / Ξενοδοχείο', cls: 'cat-transit', color: '#516276' },
    hotel: { label: '🏨 Βάση Διαμονής', cls: 'cat-transit', color: '#10233C' }
  };
  return map[cat] || map.sight;
}

function getBudapestGoLaunchUrl() {
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : '';
  if (/Android/i.test(ua)) {
    return `intent://#Intent;package=${BUDAPESTGO_INFO.androidPackage};S.browser_fallback_url=${encodeURIComponent(BUDAPESTGO_INFO.playStoreUrl)};end`;
  }
  if (/iPhone|iPad|iPod/i.test(ua)) {
    return BUDAPESTGO_INFO.appStoreUrl;
  }
  return BUDAPESTGO_INFO.webUrl;
}

function resolveActionUrl(url) {
  return url === 'budapestgo://launch' ? getBudapestGoLaunchUrl() : url;
}

// ---------- Theme & Online Status ----------
function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.textContent = state.theme === 'dark' ? '☀️' : '🌙';
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', state.theme === 'dark' ? '#0B1320' : '#10233C');
}

function updateNetworkStatus() {
  const chip = document.getElementById('net-chip');
  const ctx = getTripContextInfo();
  if (!chip) return;
  if (!navigator.onLine) {
    chip.textContent = 'Offline';
    chip.classList.add('is-offline');
  } else {
    chip.textContent = ctx.chip;
    chip.classList.remove('is-offline');
  }
}

// ---------- Navigation ----------
function switchTab(tabName) {
  state.activeTab = tabName;
  document.querySelectorAll('.tab-panel').forEach((p) => {
    p.classList.toggle('active', p.id === `tab-${tabName}`);
  });
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (tabName === 'map') {
    renderMapTab();
  }
}

// ---------- Venue Bottom Sheet ----------
function openVenueSheet(venueId) {
  const v = VENUES[venueId];
  if (!v) return;
  const meta = categoryMeta(v.category);
  const hotelDist = v.id === 'hotel' ? 0 : haversineMeters(HOTEL.lat, HOTEL.lng, v.lat, v.lng);
  const userDist = state.userPos ? haversineMeters(state.userPos.lat, state.userPos.lng, v.lat, v.lng) : null;
  const sight = SIGHTS_HISTORY.find((s) => s.venueId === venueId || (s.venueIds || []).includes(venueId));
  const showBkkBtn = [
    'deak-100e',
    'buda-castle',
    'hadik-szatyor',
    'rudas-baths',
    'andrassy',
    'heroes-square',
    'vajdahunyad',
    'house-of-music',
    'decathlon-nyugati',
    'westend-swimwear',
    'market-hall',
    'liberty-bridge'
  ].includes(v.id);

  const html = `
    ${v.image ? `<img src="${escapeHtml(v.image)}" alt="${escapeHtml(v.name)}" style="width:100%;height:170px;object-fit:cover;border-radius:14px;margin-bottom:12px;" />` : ''}
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:8px;">
      <div>
        <span class="cat-badge ${meta.cls}">${meta.label}</span>
        <h2 id="sheet-title" style="font-size:20px;margin-top:6px;">${escapeHtml(v.name)}</h2>
      </div>
      <span class="rating-pill">${escapeHtml(v.rating)}</span>
    </div>
    <div class="meta-badges" style="margin-bottom:10px;">
      ${v.hours ? `<span class="meta-badge">🕒 ${escapeHtml(v.hours)}</span>` : ''}
      ${v.priceHint ? `<span class="meta-badge">💶 ${escapeHtml(v.priceHint)}</span>` : ''}
      ${sight?.visitTime ? `<span class="meta-badge">⏱️ ${escapeHtml(sight.visitTime)}</span>` : ''}
      ${sight?.bookingBadge ? `<span class="meta-badge">🎫 ${escapeHtml(sight.bookingBadge)}</span>` : ''}
      ${v.id !== 'hotel' ? `<span class="meta-badge">🏨 ${formatDistance(hotelDist)} από ξενοδοχείο</span>` : ''}
      ${userDist !== null ? `<span class="meta-badge">📍 ${formatDistance(userDist)} από εσάς</span>` : ''}
    </div>
    <p style="margin:0 0 10px;font-size:14px;">${escapeHtml(v.shortDesc)}</p>
    ${v.insiderTip ? `<div class="stop-tip" style="margin-bottom:12px;">💡 ${escapeHtml(v.insiderTip)}</div>` : ''}
    ${
      sight
        ? `
      <div class="offline-dossier">
        <div style="font-weight:800;font-size:13px;color:var(--gold-strong);margin-bottom:6px;">📖 Ιστορία &amp; Offline Πληροφορίες (${escapeHtml(sight.title)})</div>
        ${(sight.story || []).map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
        ${sight.highlights ? `<div class="offline-dossier-block"><strong>👀 Τι να παρατηρήσετε:</strong> ${escapeHtml(sight.highlights)}</div>` : ''}
        ${sight.bookingDetail ? `<div class="offline-dossier-block"><strong>🎫 Κράτηση &amp; Πρακτικά:</strong> ${escapeHtml(sight.bookingDetail)}</div>` : ''}
      </div>
    `
        : ''
    }
    <div class="cta-stack">
      <a class="btn-gold" href="${escapeHtml(v.mapsUrl)}" target="_blank" rel="noopener noreferrer">📍 Πλοήγηση στο Google Maps ↗</a>
      ${showBkkBtn ? `<a class="bkk-link-pill" style="min-height:44px;border-radius:12px;" href="${escapeHtml(getBudapestGoLaunchUrl())}" target="_blank" rel="noopener noreferrer">🚇 Άνοιγμα BudapestGO ↗</a>` : ''}
      <button type="button" class="btn-outline" id="sheet-close-btn">Κλείσιμο</button>
    </div>
  `;
  document.getElementById('sheet-content').innerHTML = html;
  document.getElementById('venue-sheet').classList.add('open');
  document.getElementById('sheet-close-btn').addEventListener('click', closeVenueSheet);
}

function closeVenueSheet() {
  document.getElementById('venue-sheet').classList.remove('open');
}

// ---------- Lightbox ----------
function openLightbox(photos, index) {
  state.lightbox = { photos, index };
  updateLightbox();
  document.getElementById('lightbox').classList.add('open');
}

function updateLightbox() {
  const { photos, index } = state.lightbox;
  const item = photos[index];
  if (!item) return;
  document.getElementById('lightbox-img').src = item.src;
  document.getElementById('lightbox-img').alt = item.caption;
  document.getElementById('lightbox-caption').textContent = item.caption;
  document.getElementById('lightbox-counter').textContent = `${index + 1} / ${photos.length}`;
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}

// ---------- Tab 1: Itinerary ----------
function renderItineraryTab() {
  const el = document.getElementById('tab-itinerary');
  const ctx = getTripContextInfo();

  const dayTabsHtml = [
    ...DAYS.map(
      (d) => `<button type="button" class="pill-btn ${state.selectedDayId === d.id ? 'active' : ''}" data-day-select="${d.id}">${d.chipLabel}</button>`
    ),
    `<button type="button" class="pill-btn ${state.selectedDayId === 'overview' ? 'active' : ''}" data-day-select="overview">📋 Σύνοψη 5 Ημ.</button>`
  ].join('');

  let bodyHtml = '';

  if (state.selectedDayId === 'overview') {
    bodyHtml = `
      <div class="card">
        <h3 style="font-size:17px;margin-bottom:6px;">🚶 Ο Ρυθμός του Ταξιδιού</h3>
        <p style="margin:0 0 10px;font-size:13.5px;color:var(--muted);">${escapeHtml(TRIP_META.rhythmSummary)}</p>
        <div class="meta-badges" style="margin-bottom:0;">
          <span class="meta-badge">📏 ~${TRIP_META.totalKm} χλμ. σύνολο</span>
          <span class="meta-badge">👣 ${TRIP_META.totalSteps} βήματα</span>
          <span class="meta-badge">🌇 Δύση ${TRIP_META.sunset}</span>
        </div>
      </div>
      ${DAYS.map((d) => {
        const doneCount = d.stops.filter((s) => state.doneStops[s.id]).length;
        return `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:6px;">
              <div>
                <div style="font-size:12px;font-weight:700;color:var(--gold-strong);">${escapeHtml(d.shortLabel)}</div>
                <h3 style="font-size:16px;">${escapeHtml(d.title)}</h3>
              </div>
              <span class="meta-badge">${escapeHtml(d.distanceKm)}</span>
            </div>
            <p style="margin:0 0 10px;font-size:13px;color:var(--muted);">${escapeHtml(d.subtitle)} · ${escapeHtml(d.weatherSummary)} · ${doneCount}/${d.stops.length} στάσεις</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn-outline" style="flex:1;" data-day-jump="${d.id}">Άνοιγμα Ημέρας</button>
              <a class="map-link-pill" style="min-height:44px;padding:8px 12px;" href="${escapeHtml(d.routeUrl)}" target="_blank" rel="noopener noreferrer">🗺️ Διαδρομή Maps</a>
            </div>
          </div>
        `;
      }).join('')}
    `;
  } else {
    const day = DAYS.find((d) => d.id === state.selectedDayId) || DAYS[0];
    const doneCount = day.stops.filter((s) => state.doneStops[s.id]).length;
    const pct = Math.round((doneCount / day.stops.length) * 100);

    const photosHtml = day.photos.length
      ? `<div class="photo-strip">${day.photos
          .map(
            (p, idx) => `
          <button type="button" class="photo-tile" data-photo-idx="${idx}">
            <img src="${escapeHtml(p.src)}" alt="${escapeHtml(p.caption)}" loading="lazy" />
            <div class="photo-tile-caption">${escapeHtml(p.caption)}</div>
          </button>
        `
          )
          .join('')}</div>`
      : '';

    const stopsHtml = day.stops
      .map((s) => {
        const isDone = Boolean(state.doneStops[s.id]);
        const meta = categoryMeta(s.category);
        const actionLinksHtml = (s.actionLinks || [])
          .map((a) => {
            const cls =
              a.variant === 'uber'
                ? 'uber-link-pill'
                : a.variant === 'bkk'
                  ? 'bkk-link-pill'
                  : 'map-link-pill';
            return `<a class="${cls}" href="${escapeHtml(resolveActionUrl(a.url))}" target="_blank" rel="noopener noreferrer">${escapeHtml(a.label)}</a>`;
          })
          .join('');
        const chipsHtml = (s.venues || [])
          .map((vid) => {
            const v = VENUES[vid];
            if (!v) return '';
            const icon = ['sight', 'bath', 'market'].includes(v.category) ? '📖' : 'ℹ️';
            return `
              <span class="venue-chip-pair">
                <button type="button" class="venue-pill-btn" data-venue-open="${escapeHtml(v.id)}">${icon} ${escapeHtml(v.shortName)}</button>
                <a class="venue-map-ico" href="${escapeHtml(v.mapsUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Google Maps ${escapeHtml(v.shortName)}" title="Google Maps">📍</a>
              </span>
            `;
          })
          .join('');

        return `
          <article class="stop-card ${isDone ? 'is-done' : ''} ${s.category === 'dinner' ? 'is-dinner' : ''}">
            <button type="button" class="stop-check" data-stop-toggle="${s.id}" aria-label="Ολοκλήρωση στάσης ${escapeHtml(s.title)}">${isDone ? '✓' : ''}</button>
            <div class="stop-body">
              <div class="stop-meta">
                <span class="stop-time">${escapeHtml(s.time)}</span>
                <span class="cat-badge ${meta.cls}">${meta.label}</span>
                <span class="meta-badge" style="font-size:11px;padding:2px 7px;">${escapeHtml(s.duration)}</span>
              </div>
              <h3 class="stop-title">${escapeHtml(s.title)}</h3>
              <p class="stop-desc">${escapeHtml(s.description)}</p>
              ${s.tip ? `<div class="stop-tip">💡 ${escapeHtml(s.tip)}</div>` : ''}
              <div class="venue-chips">${actionLinksHtml}${chipsHtml}</div>
            </div>
          </article>
        `;
      })
      .join('');

    bodyHtml = `
      <div class="day-summary-card">
        <div class="day-summary-top">
          <div>
            <div style="font-size:12px;font-weight:700;color:var(--gold-strong);">${escapeHtml(day.shortLabel)}</div>
            <h2 class="day-summary-title">${escapeHtml(day.title)}</h2>
            <div class="day-summary-sub">${escapeHtml(day.subtitle)}</div>
          </div>
        </div>
        <div class="meta-badges">
          <span class="meta-badge">📏 ${escapeHtml(day.distanceKm)} (${escapeHtml(day.stepsApprox)})</span>
          <span class="meta-badge">${escapeHtml(day.weatherSummary)}</span>
          <span class="meta-badge">🌇 Δύση ${TRIP_META.sunset}</span>
        </div>
        <div class="progress-row">
          <span>Πρόοδος ημέρας: ${doneCount}/${day.stops.length}</span>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
      </div>

      ${photosHtml}

      <div class="timeline-list">${stopsHtml}</div>

      <div class="cta-stack">
        <a class="btn-gold" href="${escapeHtml(day.routeUrl)}" target="_blank" rel="noopener noreferrer">🗺️ Άνοιγμα Διαδρομής Ημέρας στο Google Maps ↗</a>
        <button type="button" class="btn-outline" data-open-day-map="${day.id}">📍 Προβολή Σημείων στον Χάρτη Εφαρμογής</button>
      </div>
    `;
  }

  el.innerHTML = `
    <div class="trip-hero">
      <img src="images/01-chain-bridge.jpg" alt="Αλυσιδωτή Γέφυρα και Κάστρο Βούδας" />
      <div class="trip-hero-body">
        <div class="hero-kicker">🎄 ΧΡΙΣΤΟΥΓΕΝΝΙΑΤΙΚΟΣ ΟΔΗΓΟΣ · ${escapeHtml(TRIP_META.datesLabel.toUpperCase())}</div>
        <h2>Βουδαπέστη 2026</h2>
        <div class="hero-stats">
          <span class="hero-stat">🏨 ${escapeHtml(HOTEL.shortName)}</span>
          <span class="hero-stat">🚶 ~${TRIP_META.totalKm} χλμ.</span>
          <span class="hero-stat">🍷 4 Αργά Δείπνα</span>
        </div>
      </div>
    </div>

    <div class="smart-banner">
      <div>
        <strong>${escapeHtml(ctx.bannerTitle)}</strong><br />
        <span>${escapeHtml(ctx.bannerText)}</span>
      </div>
      ${ctx.mode === 'before' ? `<button type="button" class="btn-outline" style="min-height:36px;padding:6px 10px;font-size:12px;flex-shrink:0;" data-goto-tab="bookings">Έλεγχος</button>` : ''}
    </div>

    <div class="quick-cta-grid">
      <button type="button" class="quick-cta-card" data-open-guide="pubs">
        <strong>🍺 17 Ουγγρικές Pubs</strong>
        <small>Σνίτσελ, κότσι &amp; μπίρα</small>
      </button>
      <button type="button" class="quick-cta-card is-handbook" data-open-guide="handbook">
        <strong>📖 Οδηγός Αεροπλάνου</strong>
        <small>12 κεφάλαια offline (~55′)</small>
      </button>
    </div>

    <div class="pill-scroller" role="tablist" aria-label="Επιλογή ημέρας">${dayTabsHtml}</div>

    ${bodyHtml}
  `;

  // Bind Itinerary Events
  el.querySelectorAll('[data-day-select]').forEach((b) =>
    b.addEventListener('click', () => {
      state.selectedDayId = b.dataset.daySelect;
      if (state.selectedDayId !== 'overview') state.mapFilter = state.selectedDayId;
      renderItineraryTab();
    })
  );
  el.querySelectorAll('[data-day-jump]').forEach((b) =>
    b.addEventListener('click', () => {
      state.selectedDayId = b.dataset.dayJump;
      state.mapFilter = b.dataset.dayJump;
      renderItineraryTab();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    })
  );
  el.querySelectorAll('[data-stop-toggle]').forEach((b) =>
    b.addEventListener('click', () => {
      const sid = b.dataset.stopToggle;
      state.doneStops[sid] = !state.doneStops[sid];
      writeJson(STORAGE.doneStops, state.doneStops);
      renderItineraryTab();
    })
  );
  el.querySelectorAll('[data-venue-open]').forEach((b) =>
    b.addEventListener('click', () => openVenueSheet(b.dataset.venueOpen))
  );
  el.querySelectorAll('[data-photo-idx]').forEach((b) =>
    b.addEventListener('click', () => {
      const day = DAYS.find((d) => d.id === state.selectedDayId);
      if (day) openLightbox(day.photos, Number(b.dataset.photoIdx));
    })
  );
  const openMapBtn = el.querySelector('[data-open-day-map]');
  if (openMapBtn) {
    openMapBtn.addEventListener('click', () => {
      state.mapFilter = openMapBtn.dataset.openDayMap;
      switchTab('map');
    });
  }
  el.querySelectorAll('[data-open-guide]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.guideSubtab = btn.dataset.openGuide;
      state.guideQuery = '';
      if (state.guideSubtab === 'handbook') state.handbookFilter = 'all';
      renderGuideTab();
      switchTab('guide');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    })
  );
  const gotoBookings = el.querySelector('[data-goto-tab="bookings"]');
  if (gotoBookings) {
    gotoBookings.addEventListener('click', () => switchTab('bookings'));
  }
}

// ---------- Tab 2: Interactive Map (Online Leaflet + Offline Vector SVG) ----------
function getFilteredMapVenues() {
  const f = state.mapFilter;
  if (f === 'all') {
    return Object.values(VENUES).filter((v) => v.id !== 'hotel');
  }
  if (f === 'dinners') {
    return Object.values(VENUES).filter((v) => v.category === 'dinner' || v.category === 'dinner-alt');
  }
  if (f === 'coffee') {
    return Object.values(VENUES).filter((v) => v.category === 'coffee');
  }
  if (f === 'drinks') {
    return Object.values(VENUES).filter((v) => v.category === 'drink' || v.category === 'market');
  }
  // Specific day: preserve exact chronological itinerary order
  const day = DAYS.find((d) => d.id === f);
  if (!day) return [];
  const seen = new Set(['hotel']);
  const ordered = [];
  day.stops.forEach((s) => {
    (s.venues || []).forEach((vid) => {
      if (!seen.has(vid) && VENUES[vid]) {
        seen.add(vid);
        ordered.push(VENUES[vid]);
      }
    });
  });
  return ordered;
}

function ensureLeafletLoaded() {
  if (state.leaflet.loaded) return Promise.resolve(true);
  if (state.leaflet.failed || !navigator.onLine) return Promise.resolve(false);
  if (state.leaflet.loading) {
    return new Promise((resolve) => {
      const t = setInterval(() => {
        if (!state.leaflet.loading) {
          clearInterval(t);
          resolve(state.leaflet.loaded);
        }
      }, 100);
    });
  }
  state.leaflet.loading = true;

  return new Promise((resolve) => {
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    document.head.appendChild(css);

    const script = document.createElement('script');
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.async = true;
    const timeout = setTimeout(() => {
      state.leaflet.loading = false;
      state.leaflet.failed = true;
      resolve(false);
    }, 6000);

    script.onload = () => {
      clearTimeout(timeout);
      state.leaflet.loading = false;
      state.leaflet.loaded = Boolean(window.L);
      if (!window.L) state.leaflet.failed = true;
      resolve(state.leaflet.loaded);
    };
    script.onerror = () => {
      clearTimeout(timeout);
      state.leaflet.loading = false;
      state.leaflet.failed = true;
      resolve(false);
    };
    document.head.appendChild(script);
  });
}

function projectToSvg(lat, lng) {
  // Budapest Central bounds: lat 47.480..47.523, lng 19.026..19.090 -> 600x460
  const minLat = 47.480;
  const maxLat = 47.523;
  const minLng = 19.026;
  const maxLng = 19.090;
  const x = ((lng - minLng) / (maxLng - minLng)) * 560 + 20;
  const y = (1 - (lat - minLat) / (maxLat - minLat)) * 420 + 20;
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

function buildOfflineSvgMap(venues) {
  const isDark = state.theme === 'dark';
  const landColor = isDark ? '#142238' : '#efeae0';
  const riverColor = isDark ? '#1a3b5c' : '#9cc8df';
  const parkColor = isDark ? '#16302b' : '#d8e7d3';
  const bridgeColor = isDark ? '#e5b24c' : '#8c6220';
  const roadColor = isDark ? 'rgba(255,255,255,0.09)' : 'rgba(16,35,60,0.08)';
  const textColor = isDark ? '#9aa9bd' : '#516276';

  // Georeferenced Danube path across Budapest central viewport
  const danubePts = [
    [47.523, 19.0445],
    [47.515, 19.0420],
    [47.507, 19.0432],
    [47.499, 19.0436],
    [47.491, 19.0485],
    [47.485, 19.0545],
    [47.480, 19.0585]
  ].map(([la, ln]) => projectToSvg(la, ln));

  const danubePath = danubePts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ');

  // Major Bridges
  const bridges = [
    { name: 'Μαργαρίτας', a: [47.5148, 19.0380], b: [47.5135, 19.0468] },
    { name: 'Αλυσίδων', a: [47.4986, 19.0402], b: [47.4992, 19.0472] },
    { name: 'Ελισάβετ', a: [47.4902, 19.0462], b: [47.4915, 19.0522] },
    { name: 'Ελευθερίας', a: [47.4848, 19.0522], b: [47.4867, 19.0578] }
  ];

  // Key avenues (Andrássy & Nagykörút approximation)
  const andrassyA = projectToSvg(47.4980, 19.0545);
  const andrassyB = projectToSvg(47.5149, 19.0778);
  const cityPark = projectToSvg(47.5160, 19.0825);
  const gellert = projectToSvg(47.4875, 19.0410);
  const budaCastle = projectToSvg(47.4985, 19.0365);

  const isDayFilter = state.mapFilter.startsWith('day');
  const routePoints = isDayFilter
    ? [HOTEL, ...venues, HOTEL].map((v) => projectToSvg(v.lat, v.lng))
    : [];
  const routeD = routePoints.length > 1 ? routePoints.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ') : '';

  const hotelPt = projectToSvg(HOTEL.lat, HOTEL.lng);
  const userPt = state.userPos ? projectToSvg(state.userPos.lat, state.userPos.lng) : null;

  const pinsHtml = venues
    .map((v, idx) => {
      const [px, py] = projectToSvg(v.lat, v.lng);
      const col = categoryMeta(v.category).color;
      return `
        <g class="svg-pin" data-venue-open="${escapeHtml(v.id)}" style="cursor:pointer;">
          <circle cx="${px}" cy="${py}" r="11" fill="${col}" stroke="#ffffff" stroke-width="2" />
          <text x="${px}" y="${py + 4}" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">${idx + 1}</text>
        </g>
      `;
    })
    .join('');

  const z = state.svgZoom || 1;
  const vbW = Math.round((600 / z) * 10) / 10;
  const vbH = Math.round((460 / z) * 10) / 10;
  // Center zoom around Mamaison VIBE / downtown center
  const centerPt = projectToSvg(47.4995, 19.0510);
  const vbX = Math.max(0, Math.min(600 - vbW, centerPt[0] - vbW / 2));
  const vbY = Math.max(0, Math.min(460 - vbH, centerPt[1] - vbH / 2));

  return `
    <div class="svg-map-wrap">
      <div style="position:absolute;top:10px;right:10px;z-index:10;display:flex;flex-direction:column;gap:5px;">
        <button type="button" class="icon-btn" id="svg-zoom-in" style="width:34px;height:34px;font-size:16px;" aria-label="Μεγέθυνση">+</button>
        <button type="button" class="icon-btn" id="svg-zoom-out" style="width:34px;height:34px;font-size:16px;" aria-label="Σμίκρυνση">−</button>
        <button type="button" class="icon-btn" id="svg-zoom-reset" style="width:34px;height:34px;font-size:11px;font-weight:700;" aria-label="Επαναφορά ζουμ">1×</button>
      </div>
      <svg viewBox="${vbX} ${vbY} ${vbW} ${vbH}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Χάρτης Βουδαπέστης Offline">
        <rect width="600" height="460" fill="${landColor}" />
        <!-- City Park & Gellért Hill zones -->
        <ellipse cx="${cityPark[0]}" cy="${cityPark[1]}" rx="58" ry="44" fill="${parkColor}" opacity="0.85" />
        <ellipse cx="${gellert[0]}" cy="${gellert[1]}" rx="48" ry="34" fill="${parkColor}" opacity="0.65" />
        <ellipse cx="${budaCastle[0]}" cy="${budaCastle[1]}" rx="36" ry="52" fill="${roadColor}" />
        <!-- Avenues -->
        <line x1="${andrassyA[0]}" y1="${andrassyA[1]}" x2="${andrassyB[0]}" y2="${andrassyB[1]}" stroke="${roadColor}" stroke-width="6" stroke-linecap="round" />
        <!-- Danube River -->
        <path d="${danubePath}" fill="none" stroke="${riverColor}" stroke-width="34" stroke-linecap="round" stroke-linejoin="round" />
        <!-- Bridges -->
        ${bridges
          .map((br) => {
            const pa = projectToSvg(br.a[0], br.a[1]);
            const pb = projectToSvg(br.b[0], br.b[1]);
            return `<line x1="${pa[0]}" y1="${pa[1]}" x2="${pb[0]}" y2="${pb[1]}" stroke="${bridgeColor}" stroke-width="4" stroke-linecap="round" />`;
          })
          .join('')}
        <!-- Labels -->
        <text x="68" y="230" fill="${textColor}" font-size="13" font-weight="700" opacity="0.75">ΒΟΥΔΑ</text>
        <text x="360" y="255" fill="${textColor}" font-size="13" font-weight="700" opacity="0.75">ΠΕΣΤΗ</text>
        <text x="${cityPark[0]}" y="${cityPark[1] - 28}" text-anchor="middle" fill="${textColor}" font-size="10.5" font-weight="600">Városliget</text>
        <!-- Walking Route -->
        ${routeD ? `<path d="${routeD}" fill="none" stroke="#8C2B39" stroke-width="2.6" stroke-dasharray="6 5" opacity="0.85" />` : ''}
        <!-- Hotel Pin -->
        <g class="svg-pin" data-venue-open="hotel" style="cursor:pointer;">
          <circle cx="${hotelPt[0]}" cy="${hotelPt[1]}" r="13" fill="#10233C" stroke="#E5B24C" stroke-width="2.5" />
          <text x="${hotelPt[0]}" y="${hotelPt[1] + 4}" text-anchor="middle" fill="#E5B24C" font-size="12" font-weight="800">★</text>
        </g>
        <!-- Venue Pins -->
        ${pinsHtml}
        <!-- GPS User Pos -->
        ${userPt ? `<circle cx="${userPt[0]}" cy="${userPt[1]}" r="8" fill="#2563EB" stroke="#ffffff" stroke-width="2.5" />` : ''}
      </svg>
    </div>
  `;
}

async function renderMapTab() {
  const el = document.getElementById('tab-map');
  const venues = getFilteredMapVenues();
  const isDay = state.mapFilter.startsWith('day');
  const activeDay = isDay ? DAYS.find((d) => d.id === state.mapFilter) : null;

  const filters = [
    ...DAYS.map((d) => ({ id: d.id, label: d.chipLabel })),
    { id: 'dinners', label: '🍷 Βραδινά' },
    { id: 'coffee', label: '☕ Καφέ' },
    { id: 'drinks', label: '🍺 Μπίρα/Αγορές' },
    { id: 'all', label: 'Όλα' }
  ];

  // Destroy previous Leaflet instance cleanly before re-rendering container
  if (state.leaflet.instance) {
    state.leaflet.instance.remove();
    state.leaflet.instance = null;
    state.leaflet.layerGroup = null;
  }

  el.innerHTML = `
    <div class="pill-scroller">
      ${filters
        .map(
          (f) => `<button type="button" class="pill-btn ${state.mapFilter === f.id ? 'active' : ''}" data-map-filter="${f.id}">${f.label}</button>`
        )
        .join('')}
    </div>

    <div class="map-toolbar">
      <button type="button" class="btn-outline" id="gps-btn" style="min-height:40px;padding:6px 12px;font-size:13px;">📍 ${state.userPos ? 'Ενημέρωση GPS' : 'Η θέση μου'}</button>
      <button type="button" class="btn-outline" id="map-mode-btn" style="min-height:40px;padding:6px 12px;font-size:13px;">${state.mapMode === 'vector' ? '🌐 Χάρτης Δρόμων' : '⚡ Offline Vector'}</button>
    </div>

    <div class="map-frame" id="map-frame">
      <span class="map-mode-badge" id="map-mode-badge">Φόρτωση χάρτη...</span>
      <div id="map-canvas" style="width:100%;height:100%;"></div>
    </div>

    <div class="map-legend">
      <span><i class="legend-dot" style="background:#10233C;"></i>★ Ξενοδοχείο</span>
      <span><i class="legend-dot" style="background:#B67A1A;"></i>Καφές</span>
      <span><i class="legend-dot" style="background:#1D6878;"></i>Ποτό / Λουτρά</span>
      <span><i class="legend-dot" style="background:#8C2B39;"></i>Δείπνο</span>
      <span><i class="legend-dot" style="background:#1D7A4C;"></i>Αγορές</span>
    </div>

    ${
      activeDay
        ? `<a class="btn-gold" style="width:100%;margin-bottom:12px;" href="${escapeHtml(activeDay.routeUrl)}" target="_blank" rel="noopener noreferrer">🗺️ Άνοιγμα Πεζής Διαδρομής (${escapeHtml(activeDay.chipLabel)}) στο Google Maps ↗</a>`
        : ''
    }

    <div class="section-heading" style="margin-top:6px;">
      <span>Σημεία στον Χάρτη (${venues.length})</span>
      <span style="font-size:12px;color:var(--muted);font-weight:500;">Πατήστε για λεπτομέρειες</span>
    </div>
    <div class="map-list">
      <button type="button" class="map-list-item" data-venue-open="hotel">
        <div style="display:flex;align-items:center;gap:10px;min-width:0;">
          <span class="map-num" style="background:#10233C;color:#E5B24C;">★</span>
          <div style="min-width:0;">
            <div style="font-weight:700;font-size:14px;">${escapeHtml(HOTEL.shortName)} (Βάση)</div>
            <div style="font-size:12px;color:var(--muted);">${escapeHtml(HOTEL.address)}</div>
          </div>
        </div>
        <span style="font-size:12.5px;color:var(--gold-strong);font-weight:700;">Άνοιγμα ›</span>
      </button>
      ${venues
        .map((v, idx) => {
          const distBase = state.userPos
            ? `${formatDistance(haversineMeters(state.userPos.lat, state.userPos.lng, v.lat, v.lng))} από εσάς`
            : `${formatDistance(haversineMeters(HOTEL.lat, HOTEL.lng, v.lat, v.lng))} από ξενοδοχείο`;
          return `
            <button type="button" class="map-list-item" data-venue-open="${escapeHtml(v.id)}">
              <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                <span class="map-num" style="background:${categoryMeta(v.category).color};">${idx + 1}</span>
                <div style="min-width:0;">
                  <div style="font-weight:700;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(v.name)}</div>
                  <div style="font-size:12px;color:var(--muted);">${escapeHtml(v.rating)} · ${distBase}</div>
                </div>
              </div>
              <span style="font-size:12.5px;color:var(--gold-strong);font-weight:700;">›</span>
            </button>
          `;
        })
        .join('')}
    </div>
  `;

  el.querySelectorAll('[data-map-filter]').forEach((b) =>
    b.addEventListener('click', () => {
      state.mapFilter = b.dataset.mapFilter;
      renderMapTab();
    })
  );
  el.querySelectorAll('[data-venue-open]').forEach((b) =>
    b.addEventListener('click', () => openVenueSheet(b.dataset.venueOpen))
  );
  document.getElementById('map-mode-btn').addEventListener('click', () => {
    state.mapMode = state.mapMode === 'vector' ? 'auto' : 'vector';
    renderMapTab();
  });
  document.getElementById('gps-btn').addEventListener('click', () => {
    if (!navigator.geolocation) {
      showToast('Το GPS δεν υποστηρίζεται σε αυτόν τον browser');
      return;
    }
    showToast('Εντοπισμός θέσης...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        state.userPos = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        showToast('Η θέση σας ενημερώθηκε');
        renderMapTab();
      },
      () => showToast('Δεν δόθηκε πρόσβαση στην τοποθεσία'),
      { enableHighAccuracy: true, timeout: 7000 }
    );
  });

  // Render Leaflet if online & allowed, else Offline Vector SVG
  const canvas = document.getElementById('map-canvas');
  const badge = document.getElementById('map-mode-badge');
  const useLeaflet = state.mapMode === 'auto' && navigator.onLine ? await ensureLeafletLoaded() : false;

  if (useLeaflet && window.L && canvas) {
    canvas.innerHTML = '<div id="leaflet-map"></div>';
    badge.textContent = '🌐 OpenStreetMap';
    const map = window.L.map('leaflet-map', { zoomControl: true }).setView([HOTEL.lat, HOTEL.lng], 14);
    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap',
      maxZoom: 19
    }).addTo(map);

    const bounds = [[HOTEL.lat, HOTEL.lng]];
    const hotelIcon = window.L.divIcon({
      className: '',
      html: '<div class="bp-pin bp-pin-hotel">★</div>',
      iconSize: [32, 32],
      iconAnchor: [16, 16]
    });
    window.L.marker([HOTEL.lat, HOTEL.lng], { icon: hotelIcon })
      .addTo(map)
      .on('click', () => openVenueSheet('hotel'));

    venues.forEach((v, idx) => {
      bounds.push([v.lat, v.lng]);
      const col = categoryMeta(v.category).color;
      const icon = window.L.divIcon({
        className: '',
        html: `<div class="bp-pin" style="background:${col};">${idx + 1}</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });
      window.L.marker([v.lat, v.lng], { icon })
        .addTo(map)
        .on('click', () => openVenueSheet(v.id));
    });

    if (isDay && venues.length > 0) {
      const polyPts = [[HOTEL.lat, HOTEL.lng], ...venues.map((v) => [v.lat, v.lng]), [HOTEL.lat, HOTEL.lng]];
      window.L.polyline(polyPts, { color: '#8C2B39', weight: 3, dashArray: '6 6', opacity: 0.85 }).addTo(map);
    }

    if (state.userPos) {
      window.L.circleMarker([state.userPos.lat, state.userPos.lng], {
        radius: 8,
        fillColor: '#2563EB',
        color: '#ffffff',
        weight: 2.5,
        fillOpacity: 1
      }).addTo(map);
    }

    if (bounds.length > 1) {
      map.fitBounds(bounds, { padding: [32, 32], maxZoom: 15 });
    }
    state.leaflet.instance = map;
    setTimeout(() => map.invalidateSize(), 120);
  } else if (canvas) {
    badge.textContent = '⚡ Offline Vector Χάρτης';
    canvas.innerHTML = buildOfflineSvgMap(venues);
    canvas.querySelectorAll('[data-venue-open]').forEach((pin) =>
      pin.addEventListener('click', () => openVenueSheet(pin.dataset.venueOpen))
    );
    document.getElementById('svg-zoom-in')?.addEventListener('click', () => {
      state.svgZoom = Math.min(3.2, Math.round((state.svgZoom + 0.5) * 10) / 10);
      renderMapTab();
    });
    document.getElementById('svg-zoom-out')?.addEventListener('click', () => {
      state.svgZoom = Math.max(1, Math.round((state.svgZoom - 0.5) * 10) / 10);
      renderMapTab();
    });
    document.getElementById('svg-zoom-reset')?.addEventListener('click', () => {
      state.svgZoom = 1;
      renderMapTab();
    });
  }
}

// ---------- Tab 3: Guide (Dinners Planner, Cafes, Drinks, Markets, Sights) ----------
function getDefaultDinnerState(d) {
  return {
    chosenId: d.primaryId,
    bookedTime: d.defaultTime || d.idealTime.split('–')[0].trim(),
    note: d.defaultNote || '',
    booked: Boolean(d.defaultBooked)
  };
}

function renderGuideTab() {
  const el = document.getElementById('tab-guide');
  const normSearch = (str) =>
    String(str ?? '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/ς(?=\s|$|[.,!?;:)'"»])/g, '');
  const q = normSearch(state.guideQuery.trim());
  const qTokens = q ? q.split(/\s+/).filter(Boolean) : [];
  const matchesQuery = (fields) => {
    const hay = normSearch((fields || []).join(' '));
    return qTokens.every((t) => hay.includes(t));
  };

  const subtabs = [
    { id: 'dinners', label: '🍷 4 Βραδινά' },
    { id: 'pubs', label: '🍺 Pub & Ουγγρικά' },
    { id: 'handbook', label: '📖 Οδηγός Αεροπλάνου' },
    { id: 'sights', label: '🏛️ Αξιοθέατα & Ιστορία' },
    { id: 'coffee', label: '☕ Καφέ & Φούρνοι' },
    { id: 'drinks', label: '🍸 Μπαράκια (01:00+) & Κρασί' },
    { id: 'markets', label: '🎄 Αγορές & Φαγητό' }
  ];

  const renderVenueCards = (venueList) =>
    venueList
      .map((v) => {
        const meta = categoryMeta(v.category);
        return `
          <article class="venue-card">
            ${v.image ? `<img class="venue-card-img" src="${escapeHtml(v.image)}" alt="${escapeHtml(v.name)}" loading="lazy" />` : ''}
            <div class="venue-card-body">
              <div class="venue-header">
                <div>
                  <span class="cat-badge ${meta.cls}">${meta.label}</span>
                  <h3 class="venue-title" style="margin-top:5px;">${escapeHtml(v.name)}</h3>
                </div>
                <span class="rating-pill">${escapeHtml(v.rating)}</span>
              </div>
              <div class="meta-badges" style="margin-bottom:8px;">
                ${v.reviews ? `<span class="meta-badge">💬 ${escapeHtml(v.reviews)}</span>` : ''}
                ${v.hours ? `<span class="meta-badge">🕒 ${escapeHtml(v.hours)}</span>` : ''}
                ${v.priceHint ? `<span class="meta-badge">💶 ${escapeHtml(v.priceHint)}</span>` : ''}
              </div>
              <p style="margin:0 0 8px;font-size:13.5px;color:var(--muted);">${escapeHtml(v.shortDesc)}</p>
              ${v.insiderTip ? `<div class="stop-tip" style="margin-bottom:10px;">💡 ${escapeHtml(v.insiderTip)}</div>` : ''}
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                <button type="button" class="venue-info-btn" data-venue-open="${escapeHtml(v.id)}">📖 Πληροφορίες</button>
                <a class="map-link-pill" href="${escapeHtml(v.mapsUrl)}" target="_blank" rel="noopener noreferrer">📍 Google Maps ↗</a>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

  const renderPubCards = (pubList) =>
    pubList
      .map(
        (p) => `
          <article class="venue-card">
            <div class="venue-card-body">
              <div class="venue-header">
                <div>
                  <span class="pub-status-badge">${escapeHtml(p.badge)}</span>
                  <h3 class="venue-title" style="margin-top:6px;">${escapeHtml(p.name)}</h3>
                </div>
                <span class="rating-pill">${escapeHtml(p.rating)} (${escapeHtml(p.reviews)})</span>
              </div>
              <div class="meta-badges" style="margin-bottom:8px;">
                <span class="meta-badge">📍 ${escapeHtml(p.area)}</span>
                <span class="meta-badge">🚶 ${escapeHtml(p.walkFromHotel)}</span>
                <span class="meta-badge">🕒 ${escapeHtml(p.hours)}</span>
                <span class="meta-badge">💶 ${escapeHtml(p.priceHint)}</span>
              </div>
              <div class="dish-tags">
                ${(p.dishes || []).map((d) => `<span class="dish-tag">${escapeHtml(d)}</span>`).join('')}
              </div>
              <p style="margin:0 0 8px;font-size:13.5px;color:var(--muted);">${escapeHtml(p.desc)}</p>
              ${p.tip ? `<div class="stop-tip" style="margin-bottom:10px;">💡 ${escapeHtml(p.tip)}</div>` : ''}
              <a class="map-link-pill" href="${escapeHtml(p.mapsUrl)}" target="_blank" rel="noopener noreferrer">📍 Άνοιγμα στο Google Maps ↗</a>
            </div>
          </article>
        `
      )
      .join('');

  const renderSightCards = (sightList) =>
    sightList
      .map((s) => {
        const v = VENUES[s.venueId];
        return `
          <article class="venue-card">
            <img class="venue-card-img" src="${escapeHtml(s.image)}" alt="${escapeHtml(s.title)}" loading="lazy" />
            <div class="venue-card-body">
              <div class="venue-header">
                <h3 class="venue-title">${escapeHtml(s.title)}</h3>
                <span class="rating-pill">${escapeHtml(s.badge)}</span>
              </div>
              <div class="meta-badges" style="margin-bottom:8px;">
                ${s.visitTime ? `<span class="meta-badge">⏱️ ${escapeHtml(s.visitTime)}</span>` : ''}
                ${s.bookingBadge ? `<span class="meta-badge">🎫 ${escapeHtml(s.bookingBadge)}</span>` : ''}
              </div>
              <p style="margin:0 0 10px;font-size:13.5px;color:var(--ink);">${escapeHtml(s.summary || '')}</p>
              <details class="accordion" style="margin-bottom:10px;background:var(--surface-alt);">
                <summary>📖 Διαβάστε όλη την ιστορία &amp; πρακτικά tips</summary>
                <div style="margin-top:9px;font-size:13.5px;line-height:1.58;color:var(--muted);">
                  ${(s.story || []).map((p) => `<p style="margin:0 0 8px;">${escapeHtml(p)}</p>`).join('')}
                  ${s.highlights ? `<div class="offline-dossier-block"><strong>👀 Τι να παρατηρήσετε:</strong> ${escapeHtml(s.highlights)}</div>` : ''}
                  ${s.bookingDetail ? `<div class="offline-dossier-block"><strong>🎫 Κράτηση &amp; Πρακτικά:</strong> ${escapeHtml(s.bookingDetail)}</div>` : ''}
                </div>
              </details>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                ${v ? `<button type="button" class="venue-info-btn" data-venue-open="${escapeHtml(v.id)}">ℹ️ Κάρτα &amp; Απόσταση</button>` : ''}
                ${v ? `<a class="map-link-pill" href="${escapeHtml(v.mapsUrl)}" target="_blank" rel="noopener noreferrer">📍 Google Maps ↗</a>` : ''}
              </div>
            </div>
          </article>
        `;
      })
      .join('');

  const renderHandbookCards = (chapters, { expandAll = false } = {}) => {
    const firstUnreadIdx = chapters.findIndex((c) => !state.readChapters[c.id]);
    const defaultOpenIdx = firstUnreadIdx >= 0 ? firstUnreadIdx : 0;

    return chapters
      .map((ch, idx) => {
        const isRead = Boolean(state.readChapters[ch.id]);
        const isOpen = expandAll || idx === defaultOpenIdx;
        const secCount = (ch.sections || []).length + (ch.matrix ? 1 : 0);

        return `
          <article class="card">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:6px;">
              <h3 style="font-size:17px;">${escapeHtml(ch.icon)} ${escapeHtml(ch.title)}</h3>
              <span class="rating-pill" style="flex-shrink:0;">⏱️ ${escapeHtml(ch.readTime)}</span>
            </div>
            <p style="margin:0 0 8px;font-size:13.5px;color:var(--muted);">${escapeHtml(ch.subtitle)}</p>
            <div class="handbook-card-read">
              <button type="button" class="handbook-read-btn ${isRead ? 'is-read' : ''}" data-chapter-read="${escapeHtml(ch.id)}">
                ${isRead ? '✓ Διαβάστηκε' : '○ Σημείωση ως διαβασμένο'}
              </button>
            </div>
            <details class="handbook-details" ${isOpen ? 'open' : ''}>
              <summary class="handbook-summary">📖 Άνοιγμα κεφαλαίου (${secCount} ενότητες)</summary>
              ${(ch.sections || [])
                .map(
                  (sec) => `
                  <div class="handbook-section">
                    <h4>${escapeHtml(sec.heading)}</h4>
                    ${(sec.paragraphs || []).map((p) => `<p>${escapeHtml(p).replace(/\n/g, '<br />')}</p>`).join('')}
                    ${sec.callout ? `<div class="handbook-callout">${escapeHtml(sec.callout)}</div>` : ''}
                  </div>
                `
                )
                .join('')}
              ${
                ch.matrix
                  ? `
                <div class="handbook-section">
                  <h4>${escapeHtml(ch.matrixTitle || '📋 Αναλυτικός Πίνακας: Κρατήσεις & Χρόνος')}</h4>
                  ${ch.matrix
                    .map(
                      (row) => `
                      <div class="handbook-matrix-row">
                        <div class="handbook-matrix-top">
                          <strong style="font-size:13.5px;">${escapeHtml(row.item)}</strong>
                          <span class="meta-badge" style="font-size:11.5px;padding:2px 7px;">${row.badge ? escapeHtml(row.badge) : `⏱️ ${escapeHtml(row.duration)}`}</span>
                        </div>
                        <div style="font-size:12.5px;font-weight:700;color:var(--wine);margin-bottom:3px;">${row.tag ? escapeHtml(row.tag) : `🎫 ${escapeHtml(row.needBooking)}`}</div>
                        <div style="font-size:12.5px;color:var(--muted);line-height:1.45;">${escapeHtml(row.tip)}</div>
                      </div>
                    `
                    )
                    .join('')}
                </div>
              `
                  : ''
              }
              ${
                ch.category === 'budapestgo'
                  ? `
                <div class="handbook-section">
                  <a class="bkk-link-pill" style="width:100%;min-height:44px;border-radius:12px;" href="${escapeHtml(getBudapestGoLaunchUrl())}" target="_blank" rel="noopener noreferrer">🚇 Άνοιγμα BudapestGO ↗</a>
                  <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">
                    <a class="map-link-pill" href="${escapeHtml(BUDAPESTGO_INFO.playStoreUrl)}" target="_blank" rel="noopener noreferrer">Google Play ↗</a>
                    <a class="map-link-pill" href="${escapeHtml(BUDAPESTGO_INFO.appStoreUrl)}" target="_blank" rel="noopener noreferrer">App Store ↗</a>
                    <a class="map-link-pill" href="${escapeHtml(BUDAPESTGO_INFO.webUrl)}" target="_blank" rel="noopener noreferrer">Οδηγίες BKK ↗</a>
                  </div>
                </div>
              `
                  : ''
              }
            </details>
          </article>
        `;
      })
      .join('');
  };

  let contentHtml = '';

  if (q) {
    const matchedVenues = Object.values(VENUES).filter((v) =>
      matchesQuery([v.name, v.shortDesc, v.insiderTip, v.priceHint])
    );
    const matchedVenueNames = new Set(matchedVenues.map((v) => v.name.toLowerCase()));
    const matchedPubs = HUNGARIAN_PUBS_CATALOG.filter(
      (p) =>
        !matchedVenueNames.has(p.name.toLowerCase()) &&
        matchesQuery([p.name, p.area, p.desc, p.tip, ...(p.dishes || [])])
    );
    const matchedSights = SIGHTS_HISTORY.filter((s) =>
      matchesQuery([s.title, s.summary, s.highlights, s.bookingDetail, ...(s.story || [])])
    );
    const matchedHandbook = OFFLINE_HANDBOOK.filter((ch) =>
      matchesQuery([
        ch.title,
        ch.subtitle,
        ch.matrixTitle,
        ...(ch.sections || []).flatMap((sec) => [sec.heading, sec.callout, ...(sec.paragraphs || [])]),
        ...(ch.matrix || []).flatMap((m) => [m.item, m.needBooking, m.duration, m.badge, m.tag, m.tip])
      ])
    );
    const matchedFood = STREET_FOOD_LEXICON.filter((f) => matchesQuery([f.name, f.desc]));
    const totalCount =
      matchedVenues.length +
      matchedPubs.length +
      matchedSights.length +
      matchedHandbook.length +
      matchedFood.length;
    contentHtml = `
      <div class="section-heading"><span>Αποτελέσματα για «${escapeHtml(state.guideQuery)}» (${totalCount})</span></div>
      ${matchedHandbook.length ? renderHandbookCards(matchedHandbook, { expandAll: true }) : ''}
      ${matchedSights.length ? renderSightCards(matchedSights) : ''}
      ${matchedPubs.length ? renderPubCards(matchedPubs) : ''}
      ${matchedVenues.length ? renderVenueCards(matchedVenues) : ''}
      ${
        matchedFood.length
          ? `<div class="card">${matchedFood
              .map(
                (f) => `<div style="padding:8px 0;border-bottom:1px solid var(--border);"><strong>${escapeHtml(f.name)}</strong> · <span style="color:var(--gold-strong);font-weight:700;">${escapeHtml(f.price)}</span><div style="font-size:13px;color:var(--muted);">${escapeHtml(f.desc)}</div></div>`
              )
              .join('')}</div>`
          : ''
      }
      ${!totalCount ? '<div class="card">Δεν βρέθηκαν αποτελέσματα. Δοκιμάστε άλλο όρο (π.χ. Kolodko, κρασί, γέφυρες, φιορίνι, Δούναβης, σνίτσελ).</div>' : ''}
    `;
  } else if (state.guideSubtab === 'dinners') {
    contentHtml = `
      <div class="card-subtle" style="margin-bottom:12px;font-size:13px;">
        ✅ <strong>3/4 Βραδινά Επιβεβαιωμένα!</strong> <strong>VígVarjú (Τετ 20:30 ✓)</strong>, <strong>Belvárosi Lugas (Παρ 20:00 ✓)</strong> &amp; <strong>Pörc &amp; Prézli (Σαβ 20:30 ✓)</strong> — απομένει μόνο κράτηση για την pub <strong>Lánchíd Söröző (Πεμ 20:30 · +36 1 214 3144)</strong>.
      </div>
      ${DINNERS.map((d) => {
        const defState = getDefaultDinnerState(d);
        const rawSaved = state.dinners[d.nightId] || defState;
        const options = [d.primaryId, ...d.altIds].map((id) => VENUES[id]).filter(Boolean);
        const validChoice = options.some((opt) => opt.id === rawSaved.chosenId) ? rawSaved.chosenId : d.primaryId;
        const saved = { ...defState, ...rawSaved, chosenId: validChoice };
        const chosenVenue = VENUES[saved.chosenId] || VENUES[d.primaryId];
        return `
          <article class="dinner-card ${saved.booked ? 'is-booked' : ''}">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
              <div>
                <div style="font-size:12px;font-weight:700;color:var(--wine);">${escapeHtml(d.dayLabel)} · Ιδανικά ${escapeHtml(d.idealTime)}</div>
                <h3 style="font-size:16px;margin-top:2px;">${escapeHtml(d.title)}</h3>
              </div>
              <button type="button" class="choice-pill ${saved.booked ? 'selected' : ''}" style="background:${saved.booked ? 'var(--ok)' : ''};border-color:${saved.booked ? 'var(--ok)' : ''};" data-dinner-booked="${d.nightId}">
                ${saved.booked ? '✓ Κρατημένο' : 'Κράτηση;'}
              </button>
            </div>
            <p style="margin:6px 0 8px;font-size:13px;color:var(--muted);">${escapeHtml(d.note)}</p>
            ${d.warning ? `<div class="warn-banner" style="margin-bottom:8px;">⚠️ ${escapeHtml(d.warning)}</div>` : ''}
            <div class="choice-pills">
              ${options
                .map(
                  (opt) => `<button type="button" class="choice-pill ${saved.chosenId === opt.id ? 'selected' : ''}" data-dinner-night="${d.nightId}" data-dinner-choice="${opt.id}">${escapeHtml(opt.shortName)} (${escapeHtml(opt.rating)})</button>`
                )
                .join('')}
            </div>
            <div style="font-size:13px;margin-bottom:8px;">
              <strong>Επιλογή:</strong> ${escapeHtml(chosenVenue.name)} · ${escapeHtml(chosenVenue.hours)}
            </div>
            <a class="map-link-pill" href="${escapeHtml(chosenVenue.mapsUrl)}" target="_blank" rel="noopener noreferrer">📍 Άνοιγμα ${escapeHtml(chosenVenue.shortName)} στο Maps ↗</a>
            <div class="booking-inline">
              <input class="text-input" type="text" placeholder="Ώρα π.χ. 20:30" value="${escapeHtml(saved.bookedTime || '')}" data-dinner-time="${d.nightId}" aria-label="Ώρα κράτησης ${escapeHtml(d.dayLabel)}" />
              <input class="text-input" type="text" placeholder="Σημείωση κράτησης..." value="${escapeHtml(saved.note || '')}" data-dinner-note="${d.nightId}" aria-label="Σημείωση ${escapeHtml(d.dayLabel)}" />
            </div>
          </article>
        `;
      }).join('')}

      <button type="button" class="pub-banner-cta" data-guide-sub="pubs" style="margin-top:4px;">
        <span>🍺 <strong>Άνοιγμα πλήρους καταλόγου: 17 Ουγγρικές Pub &amp; Ταβέρνες</strong><small>Φίλτρα για μπυραρίες, αργό ωράριο &amp; μέρη δίπλα στο ξενοδοχείο</small></span>
        <span>→</span>
      </button>

      <details class="accordion">
        <summary>Εναλλακτικές Ιδέες (αν αλλάξετε ρυθμό — κλείνουν ~22:00)</summary>
        <div style="margin-top:10px;display:grid;gap:10px;">
          ${ALTERNATIVES_EARLY.map(
            (a) => `
            <div style="padding-bottom:8px;border-bottom:1px solid var(--border);">
              ${a.image ? `<img src="${escapeHtml(a.image)}" alt="${escapeHtml(a.name)}" loading="lazy" style="width:100%;height:120px;object-fit:cover;border-radius:10px;margin-bottom:6px;" />` : ''}
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:3px;">
                <strong>${escapeHtml(a.name)}</strong>
                <a class="map-link-pill" href="${escapeHtml(a.mapsUrl)}" target="_blank" rel="noopener noreferrer">📍 Maps</a>
              </div>
              <div style="font-size:13px;color:var(--muted);">${escapeHtml(a.note)}</div>
            </div>
          `
          ).join('')}
        </div>
      </details>
    `;
  } else if (state.guideSubtab === 'pubs') {
    const pubFilters = [
      { id: 'all', label: `Όλα (${HUNGARIAN_PUBS_CATALOG.length})` },
      { id: 'pub', label: '🍺 Pub & Μπυραρίες' },
      { id: 'tavern', label: '🍲 Ουγγρικές Ταβέρνες' },
      { id: 'late', label: '🌙 Ανοιχτά Αργά (23:00+)' },
      { id: 'near', label: '📍 Δίπλα σας (≤10′)' }
    ];
    const filteredPubs =
      state.pubFilter === 'all'
        ? HUNGARIAN_PUBS_CATALOG
        : HUNGARIAN_PUBS_CATALOG.filter((p) => (p.tags || []).includes(state.pubFilter));

    contentHtml = `
      <div class="card-subtle" style="margin-bottom:10px;font-size:13px;">
        🍺 <strong>Ουγγρικές Pub, Μπυραρίες &amp; Παραδοσιακή Κουζίνα (17 Επιλογές):</strong> Γνήσια ουγγρικά στέκια σε στυλ <em>Lánchíd Söröző</em> — με αχνιστή σούπα γκούλας, τραγανό σνίτσελ, ψητό κότσι (csülök), λουκάνικα, πάπια, βαρελίσια μπίρα &amp; ουγγρικό κρασί.
      </div>
      <div class="pill-scroller" role="tablist" aria-label="Φίλτρο ουγγρικών pub" style="margin-bottom:8px;">
        ${pubFilters
          .map(
            (pf) => `<button type="button" class="pill-btn ${state.pubFilter === pf.id ? 'active' : ''}" data-pub-filter="${pf.id}">${escapeHtml(pf.label)}</button>`
          )
          .join('')}
      </div>
      <div class="section-heading" style="margin-top:6px;">
        <span>Επιλεγμένα Στέκια (${filteredPubs.length}/${HUNGARIAN_PUBS_CATALOG.length})</span>
      </div>
      ${renderPubCards(filteredPubs)}
    `;
  } else if (state.guideSubtab === 'handbook') {
    const hbFilters = [
      { id: 'all', label: `Όλα (${OFFLINE_HANDBOOK.length})` },
      { id: 'history', label: '📜 Ιστορία' },
      { id: 'stories', label: '🌉 Γέφυρες & Μυστικά' },
      { id: 'food', label: '🍲 Φαγητό & Κρασί' },
      { id: 'bookings', label: '🎫 Κρατήσεις' },
      { id: 'currency', label: '💱 HUF' },
      { id: 'culture', label: '🎄 Έθιμα & Trivia' },
      { id: 'budapestgo', label: '🚇 BudapestGO' }
    ];
    const filteredChapters =
      state.handbookFilter === 'all'
        ? OFFLINE_HANDBOOK
        : OFFLINE_HANDBOOK.filter((ch) => ch.category === state.handbookFilter);
    const readCount = OFFLINE_HANDBOOK.filter((c) => state.readChapters[c.id]).length;

    contentHtml = `
      <div class="card-subtle" style="margin-bottom:10px;font-size:13px;">
        ✈️ <strong>100% Offline Βιβλίο Ταξιδιού (${readCount}/${OFFLINE_HANDBOOK.length} διαβασμένα · ~55′ ανάγνωση):</strong> Ιστορία, μενού, κρασιά, 6 γέφυρες, κυνήγι Kolodko, λουτρά, χριστουγεννιάτικα έθιμα, φιορίνια &amp; BudapestGO — χωρίς ίντερνετ!
      </div>
      <div class="pill-scroller" role="tablist" aria-label="Κεφάλαια οδηγού αεροπλάνου" style="margin-bottom:10px;">
        ${hbFilters
          .map(
            (hf) => `<button type="button" class="pill-btn ${state.handbookFilter === hf.id ? 'active' : ''}" data-handbook-filter="${hf.id}">${escapeHtml(hf.label)}</button>`
          )
          .join('')}
      </div>
      ${renderHandbookCards(filteredChapters, { expandAll: state.handbookFilter !== 'all' })}
    `;
  } else if (state.guideSubtab === 'coffee') {
    const list = Object.values(VENUES).filter((v) => v.category === 'coffee');
    contentHtml = `
      <div class="card-subtle" style="margin-bottom:12px;font-size:13px;">
        ☕ Σύντομες πρωινές στάσεις 20–30′ για specialty espresso, προζυμένια σάντουιτς &amp; παραδοσιακά γλυκά (χωρίς βαρύ καθιστό πρωινό).
      </div>
      ${renderVenueCards(list)}
    `;
  } else if (state.guideSubtab === 'drinks') {
    const allDrinks = Object.values(VENUES).filter((v) => v.category === 'drink' || v.lateNight);
    const lateCount = allDrinks.filter((v) => v.lateNight).length;
    const list = state.drinkFilter === 'late' ? allDrinks.filter((v) => v.lateNight) : allDrinks;
    contentHtml = `
      <div class="card-subtle" style="margin-bottom:10px;font-size:13px;">
        🍸 <strong>Μπαράκια, Κοκτέιλ, Κρασί &amp; Μετά το Δείπνο (Έως 01:00–04:00!):</strong> Επαληθευμένα στέκια 5–15′ από το ξενοδοχείο — πατήστε το φίλτρο «🌙 01:00+» για ποτό αργά μετά το φαγητό.
      </div>
      <div class="pill-scroller" role="tablist" aria-label="Φίλτρο ωραρίου μπαρ" style="margin-bottom:10px;">
        <button type="button" class="pill-btn ${state.drinkFilter === 'all' ? 'active' : ''}" data-drink-filter="all">Όλα (${allDrinks.length})</button>
        <button type="button" class="pill-btn ${state.drinkFilter === 'late' ? 'active' : ''}" data-drink-filter="late">🌙 Μετά το Δείπνο · Έως 01:00+ (${lateCount})</button>
      </div>
      ${renderVenueCards(list)}
    `;
  } else if (state.guideSubtab === 'markets') {
    const markets = Object.values(VENUES).filter((v) => v.category === 'market');
    contentHtml = `
      <div class="section-heading" style="margin-top:0;"><span>🎄 Χριστουγεννιάτικες Αγορές &amp; Street Food</span></div>
      ${renderVenueCards(markets)}
      <div class="card">
        <h3 style="font-size:16px;margin-bottom:8px;">🥨 Ουγγρικό Street Food (Τιμές 2026)</h3>
        ${STREET_FOOD_LEXICON.map(
          (item) => `
          <div style="padding:9px 0;border-bottom:1px solid var(--border);">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <strong>${escapeHtml(item.name)}</strong>
              <span style="font-size:12.5px;font-weight:700;color:var(--gold-strong);">${escapeHtml(item.price)}</span>
            </div>
            <div style="font-size:13px;color:var(--muted);margin-top:2px;">${escapeHtml(item.desc)}</div>
          </div>
        `
        ).join('')}
      </div>
    `;
  } else {
    contentHtml = `
      <div class="card-subtle" style="margin-bottom:12px;font-size:13px;">
        🏛️ <strong>${SIGHTS_HISTORY.length} Αναλυτικοί Οδηγοί Αξιοθέατων (100% Offline):</strong> Ανοίξτε κάθε ενότητα για να διαβάσετε ιστορία, διάρκεια επίσκεψης &amp; τι χρειάζεται προκράτηση.
      </div>
      ${renderSightCards(SIGHTS_HISTORY)}
    `;
  }

  el.innerHTML = `
    <div class="search-box">
      <input type="search" class="search-input" id="guide-search" placeholder="Αναζήτηση μέρους, πιάτου, ιστορίας (π.χ. Kolodko, κρασί, γέφυρες, φιορίνι, Δούναβης)..." value="${escapeHtml(state.guideQuery)}" />
      ${state.guideQuery ? '<button type="button" class="search-clear" id="guide-search-clear" aria-label="Καθαρισμός">✕</button>' : ''}
    </div>

    ${
      !q
        ? `<div class="pill-scroller">
            ${subtabs
              .map(
                (st) => `<button type="button" class="pill-btn ${state.guideSubtab === st.id ? 'active' : ''}" data-guide-sub="${st.id}">${st.label}</button>`
              )
              .join('')}
          </div>`
        : ''
    }

    ${contentHtml}
  `;

  const searchEl = document.getElementById('guide-search');
  searchEl.addEventListener('input', (e) => {
    const pos = e.target.selectionStart;
    state.guideQuery = e.target.value;
    renderGuideTab();
    const reFocus = document.getElementById('guide-search');
    if (reFocus) {
      reFocus.focus();
      reFocus.setSelectionRange(pos, pos);
    }
  });
  const clearBtn = document.getElementById('guide-search-clear');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      state.guideQuery = '';
      renderGuideTab();
    });
  }

  el.querySelectorAll('[data-guide-sub]').forEach((b) =>
    b.addEventListener('click', () => {
      state.guideSubtab = b.dataset.guideSub;
      renderGuideTab();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    })
  );

  el.querySelectorAll('[data-pub-filter]').forEach((b) =>
    b.addEventListener('click', () => {
      state.pubFilter = b.dataset.pubFilter;
      renderGuideTab();
    })
  );

  el.querySelectorAll('[data-drink-filter]').forEach((b) =>
    b.addEventListener('click', () => {
      state.drinkFilter = b.dataset.drinkFilter;
      renderGuideTab();
    })
  );

  el.querySelectorAll('[data-handbook-filter]').forEach((b) =>
    b.addEventListener('click', () => {
      state.handbookFilter = b.dataset.handbookFilter;
      renderGuideTab();
    })
  );

  el.querySelectorAll('[data-chapter-read]').forEach((b) =>
    b.addEventListener('click', () => {
      const id = b.dataset.chapterRead;
      state.readChapters[id] = !state.readChapters[id];
      writeJson(STORAGE.readChapters, state.readChapters);
      const y = window.scrollY;
      renderGuideTab();
      window.scrollTo(0, y);
      showToast(state.readChapters[id] ? 'Σημειώθηκε ως διαβασμένο ✓' : 'Αφαιρέθηκε η σήμανση ανάγνωσης');
    })
  );

  el.querySelectorAll('[data-venue-open]').forEach((b) =>
    b.addEventListener('click', () => openVenueSheet(b.dataset.venueOpen))
  );

  el.querySelectorAll('[data-dinner-choice]').forEach((b) =>
    b.addEventListener('click', () => {
      const nid = b.dataset.dinnerNight;
      const def = DINNERS.find((x) => x.nightId === nid);
      const cur = state.dinners[nid] || getDefaultDinnerState(def);
      cur.chosenId = b.dataset.dinnerChoice;
      state.dinners[nid] = cur;
      writeJson(STORAGE.dinners, state.dinners);
      renderGuideTab();
    })
  );

  el.querySelectorAll('[data-dinner-booked]').forEach((b) =>
    b.addEventListener('click', () => {
      const nid = b.dataset.dinnerBooked;
      const def = DINNERS.find((x) => x.nightId === nid);
      const cur = state.dinners[nid] || getDefaultDinnerState(def);
      cur.booked = !cur.booked;
      state.dinners[nid] = cur;
      writeJson(STORAGE.dinners, state.dinners);
      renderGuideTab();
      showToast(cur.booked ? 'Αποθηκεύτηκε ως κρατημένο ✓' : 'Αφαιρέθηκε η σήμανση κράτησης');
    })
  );

  el.querySelectorAll('[data-dinner-time]').forEach((inp) =>
    inp.addEventListener('input', () => {
      const nid = inp.dataset.dinnerTime;
      const def = DINNERS.find((x) => x.nightId === nid);
      const cur = state.dinners[nid] || getDefaultDinnerState(def);
      cur.bookedTime = inp.value;
      state.dinners[nid] = cur;
      writeJson(STORAGE.dinners, state.dinners);
    })
  );

  el.querySelectorAll('[data-dinner-note]').forEach((inp) =>
    inp.addEventListener('input', () => {
      const nid = inp.dataset.dinnerNote;
      const def = DINNERS.find((x) => x.nightId === nid);
      const cur = state.dinners[nid] || getDefaultDinnerState(def);
      cur.note = inp.value;
      state.dinners[nid] = cur;
      writeJson(STORAGE.dinners, state.dinners);
    })
  );
}

// ---------- Tab 4: Bookings, Deadlines, Transfers & Local-Only Vault ----------
function renderBookingsTab() {
  const el = document.getElementById('tab-bookings');
  const dlDone = DEADLINES.filter((d) => state.doneDeadlines[d.id]).length;
  const pkDone = PACKING_LIST.filter((p) => state.donePacking[p.id]).length;

  el.innerHTML = `
    <div class="section-heading">
      <span>⏰ Προθεσμίες &amp; Εκκρεμότητες</span>
      <span style="font-size:12.5px;color:var(--muted);">${dlDone}/${DEADLINES.length}</span>
    </div>
    <div class="card">
      ${DEADLINES.map((d) => {
        const checked = Boolean(state.doneDeadlines[d.id]);
        return `
          <label class="check-row ${checked ? 'done' : ''}">
            <input type="checkbox" ${checked ? 'checked' : ''} data-dl-check="${d.id}" />
            <span>
              <div style="font-size:11.5px;font-weight:700;color:${d.urgent ? 'var(--wine)' : 'var(--gold-strong)'};">${escapeHtml(d.when)}</div>
              <strong>${escapeHtml(d.title)}</strong>
              <div style="font-size:12.5px;color:var(--muted);margin-top:2px;">${escapeHtml(d.detail)}</div>
            </span>
          </label>
        `;
      }).join('')}
    </div>

    <div class="section-heading"><span>✈️ Πτήσεις (16–20 Δεκ)</span></div>
    ${FLIGHTS.map(
      (f) => `
      <div class="card">
        <div style="font-size:11.5px;font-weight:700;color:var(--gold-strong);margin-bottom:3px;">${escapeHtml(f.label)}</div>
        <h3 style="font-size:16px;margin-bottom:4px;">${escapeHtml(f.airline)}</h3>
        <div style="font-weight:700;font-size:14.5px;margin-bottom:4px;">${escapeHtml(f.route)}</div>
        <div style="font-size:13px;color:var(--muted);margin-bottom:6px;">${escapeHtml(f.duration)} · ${escapeHtml(f.fare)}</div>
        <div class="stop-tip" style="margin-bottom:0;">💡 ${escapeHtml(f.note)}</div>
      </div>
    `
    ).join('')}

    <div class="section-heading"><span>🍽️ Κρατήσεις Εστιατορίων (4 Βράδια)</span></div>
    <div class="card">
      <div style="display:grid;gap:10px;">
        <div style="padding-bottom:10px;border-bottom:1px solid var(--border);">
          <div style="font-weight:700;font-size:14px;">Τετ 16/12 · 20:30 — VígVarjú Étterem</div>
          <div style="font-size:13px;color:var(--ok);font-weight:600;margin:3px 0 6px;">✅ Επιβεβαιωμένη · 2 άτομα · τραπέζι 3 ωρών</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <a class="map-link-pill" href="tel:+3614261132">📞 +36 1 426 1132</a>
            <a class="map-link-pill" href="${escapeHtml(VENUES.vigvarju?.mapsUrl || '#')}" target="_blank" rel="noopener noreferrer">📍 Maps ↗</a>
          </div>
        </div>
        <div style="padding-bottom:10px;border-bottom:1px solid var(--border);">
          <div style="font-weight:700;font-size:14px;">Πεμ 17/12 · 20:30 — Lánchíd Söröző</div>
          <div style="font-size:13px;color:var(--wine);font-weight:600;margin:3px 0 6px;">📌 Επιλεγμένη Pub Βούδας · απομένει κράτηση (Κουζίνα έως 22:00)</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <a class="map-link-pill" href="tel:+3612143144">📞 +36 1 214 3144</a>
            <a class="map-link-pill" href="${escapeHtml(VENUES['lanchid-sorozo']?.mapsUrl || '#')}" target="_blank" rel="noopener noreferrer">📍 Maps ↗</a>
          </div>
        </div>
        <div style="padding-bottom:10px;border-bottom:1px solid var(--border);">
          <div style="font-weight:700;font-size:14px;">Παρ 18/12 · 20:00 — Belvárosi Lugas Vendéglő</div>
          <div style="font-size:13px;color:var(--ok);font-weight:600;margin:3px 0 6px;">✅ Επιβεβαιωμένη · 2 άτομα · Bajcsy-Zsilinszky út 15</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <a class="map-link-pill" href="tel:+3613025393">📞 +36 1 302 5393</a>
            <a class="map-link-pill" href="${escapeHtml(VENUES['belvarosi-lugas']?.mapsUrl || '#')}" target="_blank" rel="noopener noreferrer">📍 Maps ↗</a>
          </div>
        </div>
        <div>
          <div style="font-weight:700;font-size:14px;">Σαβ 19/12 · 20:30 — Pörc &amp; Prézli Étterem</div>
          <div style="font-size:13px;color:var(--ok);font-weight:600;margin:3px 0 6px;">✅ Επιβεβαιωμένη (DISH / Google) · 2 άτομα · Lázár u. 1</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <a class="map-link-pill" href="tel:+36707911961">📞 +36 70 791 1961</a>
            <a class="map-link-pill" href="${escapeHtml(VENUES['porc-es-prezli']?.mapsUrl || '#')}" target="_blank" rel="noopener noreferrer">📍 Maps ↗</a>
          </div>
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">
        <button type="button" class="btn-outline" style="flex:1;" data-bookings-goto-guide="dinners">🍷 Διαχείριση Βραδινών</button>
        <button type="button" class="btn-primary" style="flex:1;" data-bookings-goto-guide="pubs">🍺 17 Ουγγρικές Pubs</button>
      </div>
    </div>

    <div class="section-heading"><span>🏨 Διαμονή &amp; Μεταφορά Αεροδρομίου</span></div>
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:6px;">
        <div>
          <h3 style="font-size:16px;">${escapeHtml(HOTEL.name)}</h3>
          <div style="font-size:13px;color:var(--muted);">${escapeHtml(HOTEL.address)} · Check-in ${HOTEL.checkIn} / Check-out ${HOTEL.checkOut}</div>
        </div>
        <span class="rating-pill">${HOTEL.rating}</span>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 12px;">
        <a class="map-link-pill" href="${escapeHtml(HOTEL.mapsUrl)}" target="_blank" rel="noopener noreferrer">📍 Google Maps</a>
        <button type="button" class="btn-outline" style="min-height:36px;padding:6px 10px;font-size:12.5px;" id="copy-hotel-addr">📋 Αντιγραφή Διεύθυνσης</button>
        <button type="button" class="btn-outline" style="min-height:36px;padding:6px 10px;font-size:12.5px;" id="open-taxi-card">🚕 Κάρτα Ταξί</button>
      </div>
      <div class="card-subtle" style="font-size:13px;">
        <strong>🚗 Αεροδρόμιο (BUD) ↔ Ξενοδοχείο (Uber / Εναλλακτικές):</strong><br />
        • <strong>Uber (με Főtaxi · ~30–40′):</strong> Κόστος ~13.500–16.000 HUF (~34–40 €). Στην <strong>άφιξη (BUD Terminal 2A)</strong> παίρνετε 6ψήφιο PIN στο app και το δίνετε στο 1ο κίτρινο ταξί στη σήμανση Uber. Στην <strong>επιστροφή (Κυριακή)</strong> αναχώρηση <strong>12:20–12:30</strong> για άφιξη ~13:05 (<strong>~3 ώρες πριν</strong> την πτήση 16:05 — έλεγχος από Terminal 2A).<br />
        • <strong>Εναλλακτικά (Backup):</strong> Bolt (~30–40′) ή Λεωφορείο 100E (~42′ · 2.500 HUF / ~6,30 € από Deák tér).
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;">
          <a class="uber-link-pill" href="${escapeHtml(TRANSFERS.uberArrivalUrl)}" target="_blank" rel="noopener noreferrer">🚗 Uber: BUD → Ξενοδοχείο ↗</a>
          <a class="uber-link-pill" href="${escapeHtml(TRANSFERS.uberReturnUrl)}" target="_blank" rel="noopener noreferrer">🚗 Uber: Ξενοδοχείο → BUD ↗</a>
          <a class="bkk-link-pill" href="${escapeHtml(getBudapestGoLaunchUrl())}" target="_blank" rel="noopener noreferrer">🚇 Άνοιγμα BudapestGO (ΜΜΜ / 100E) ↗</a>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">
          <a class="map-link-pill" href="${escapeHtml(TRANSFERS.arrivalCarUrl)}" target="_blank" rel="noopener noreferrer">🗺️ Άφιξη Αυτοκίνητο Maps</a>
          <a class="map-link-pill" href="${escapeHtml(TRANSFERS.returnCarUrl)}" target="_blank" rel="noopener noreferrer">🛫 Επιστροφή Αυτοκίνητο Maps</a>
          <a class="map-link-pill" href="${escapeHtml(TRANSFERS.arrivalBusUrl)}" target="_blank" rel="noopener noreferrer">🚌 100E Maps</a>
        </div>
      </div>
    </div>

    <div class="section-heading"><span>🅿️ Πάρκινγκ Αεροδρομίου Αθηνών (ATH)</span></div>
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
        <div>
          <span class="pub-status-badge" style="background:rgba(29,122,76,0.12);color:var(--ok);border-color:rgba(29,122,76,0.28);margin-bottom:5px;">${escapeHtml(PARKING_ATH.status)}</span>
          <h3 style="font-size:16px;">${escapeHtml(PARKING_ATH.name)}</h3>
          <div style="font-size:13px;color:var(--muted);">📍 ${escapeHtml(PARKING_ATH.address)}</div>
        </div>
      </div>
      <div class="meta-badges" style="margin:8px 0;">
        <span class="meta-badge">📅 ${escapeHtml(PARKING_ATH.dates)}</span>
        <span class="meta-badge">💶 ${escapeHtml(PARKING_ATH.cost)}</span>
      </div>
      <div class="card-subtle" style="font-size:13px;margin-bottom:10px;">
        <div>🕒 <strong>Χάρη:</strong> ${escapeHtml(PARKING_ATH.grace)}</div>
        <div style="margin-top:6px;">🚗 <strong>Κατά την αναχώρηση (16/12):</strong> ${escapeHtml(PARKING_ATH.departureNote)}</div>
        <div style="margin-top:6px;">🚐 <strong>Κατά την επιστροφή (20/12):</strong> ${escapeHtml(PARKING_ATH.returnNote)}</div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        <a class="map-link-pill" href="${escapeHtml(PARKING_ATH.mapsUrl)}" target="_blank" rel="noopener noreferrer">📍 Maps ↗</a>
        ${PARKING_ATH.phones
          .map(
            (ph) => `<a class="map-link-pill" href="tel:${escapeHtml(ph.tel)}">${escapeHtml(ph.label)}: ${escapeHtml(ph.display)}</a>`
          )
          .join('')}
      </div>
    </div>

    <div class="section-heading"><span>🛡️ Ταξιδιωτική Ασφάλιση</span></div>
    <div class="card">
      <h3 style="font-size:16px;margin-bottom:4px;">Generali Global Assistance</h3>
      <p style="margin:0 0 10px;font-size:13px;color:var(--muted);">24ωρη διεθνής βοήθεια έκτακτης ανάγκης (χρέωση παραλήπτη) &amp; ηλεκτρονική υποβολή αιτημάτων.</p>
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        <a class="btn-outline" style="color:var(--wine);border-color:rgba(140,43,57,0.35);" href="tel:+12403301529">📞 +1 240-330-1529</a>
        <a class="btn-outline" href="https://www.generalitravel.com/claims" target="_blank" rel="noopener noreferrer">🌐 Αιτήματα Αποζημίωσης ↗</a>
      </div>
    </div>

    <div class="section-heading"><span>🔒 Προσωπικοί Κωδικοί (Μόνο στο κινητό)</span></div>
    <div class="card">
      <p style="margin:0 0 10px;font-size:12.5px;color:var(--muted);">
        Για προστασία ιδιωτικότητας, οι κωδικοί σας <strong>δεν είναι δημοσιευμένοι</strong> στον κώδικα. Ό,τι συμπληρώνετε εδώ αποθηκεύεται <strong>αποκλειστικά τοπικά</strong> στο κινητό σας.
      </p>
      <div class="vault-field">
        <label for="v-aegean">Aegean A3 876 PNR</label>
        <div class="vault-input-row">
          <input id="v-aegean" class="text-input" type="text" placeholder="Εισάγετε κωδικό Aegean..." value="${escapeHtml(state.vault.aegeanPnr || '')}" />
          <button type="button" class="btn-outline" style="min-height:40px;padding:6px 11px;" data-copy-vault="aegeanPnr">Αντιγραφή</button>
        </div>
      </div>
      <div class="vault-field">
        <label for="v-ryanair">Ryanair FR 1243 PNR</label>
        <div class="vault-input-row">
          <input id="v-ryanair" class="text-input" type="text" placeholder="Εισάγετε κωδικό Ryanair..." value="${escapeHtml(state.vault.ryanairPnr || '')}" />
          <button type="button" class="btn-outline" style="min-height:40px;padding:6px 11px;" data-copy-vault="ryanairPnr">Αντιγραφή</button>
        </div>
      </div>
      <div class="vault-field">
        <label for="v-expedia">Expedia Itinerary #</label>
        <div class="vault-input-row">
          <input id="v-expedia" class="text-input" type="text" placeholder="Αριθμός κράτησης..." value="${escapeHtml(state.vault.expediaId || '')}" />
          <button type="button" class="btn-outline" style="min-height:40px;padding:6px 11px;" data-copy-vault="expediaId">Αντιγραφή</button>
        </div>
      </div>
      <div class="vault-field">
        <label for="v-generali">Generali Policy #</label>
        <div class="vault-input-row">
          <input id="v-generali" class="text-input" type="text" placeholder="Αριθμός συμβολαίου..." value="${escapeHtml(state.vault.generaliPolicy || '')}" />
          <button type="button" class="btn-outline" style="min-height:40px;padding:6px 11px;" data-copy-vault="generaliPolicy">Αντιγραφή</button>
        </div>
      </div>
      <div class="vault-field">
        <label for="v-parkaround">ParkAround / Mega Air Parking #</label>
        <div class="vault-input-row">
          <input id="v-parkaround" class="text-input" type="text" placeholder="Κωδικός κράτησης ParkAround..." value="${escapeHtml(state.vault.parkAroundCode || '')}" />
          <button type="button" class="btn-outline" style="min-height:40px;padding:6px 11px;" data-copy-vault="parkAroundCode">Αντιγραφή</button>
        </div>
      </div>
      <div class="vault-field">
        <label for="v-bkk">BudapestGO / BKK ID</label>
        <div class="vault-input-row">
          <input id="v-bkk" class="text-input" type="text" placeholder="Κωδικός BKK ID (προαιρετικό)..." value="${escapeHtml(state.vault.bkkId || '')}" />
          <button type="button" class="btn-outline" style="min-height:40px;padding:6px 11px;" data-copy-vault="bkkId">Αντιγραφή</button>
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;">
        <a class="btn-primary" style="flex:1;" href="https://drive.google.com/file/d/1DRm9MLZuYAaLoI6eSdzySxdFEL9lsPgl/view" target="_blank" rel="noopener noreferrer">📄 Άνοιγμα PDF Κρατήσεων στο Drive ↗</a>
        <button type="button" class="btn-outline" id="clear-vault">Καθαρισμός</button>
      </div>
    </div>

    <div class="section-heading">
      <span>🎒 Λίστα Βαλίτσας (Δεκέμβριος)</span>
      <span style="font-size:12.5px;color:var(--muted);">${pkDone}/${PACKING_LIST.length}</span>
    </div>
    <div class="card">
      ${PACKING_LIST.map((p) => {
        const checked = Boolean(state.donePacking[p.id]);
        return `
          <label class="check-row ${checked ? 'done' : ''}">
            <input type="checkbox" ${checked ? 'checked' : ''} data-pk-check="${p.id}" />
            <span style="font-size:13.5px;">${escapeHtml(p.text)}</span>
          </label>
        `;
      }).join('')}
    </div>
  `;

  el.querySelectorAll('[data-dl-check]').forEach((cb) =>
    cb.addEventListener('change', () => {
      state.doneDeadlines[cb.dataset.dlCheck] = cb.checked;
      writeJson(STORAGE.doneDeadlines, state.doneDeadlines);
      renderBookingsTab();
    })
  );
  el.querySelectorAll('[data-pk-check]').forEach((cb) =>
    cb.addEventListener('change', () => {
      state.donePacking[cb.dataset.pkCheck] = cb.checked;
      writeJson(STORAGE.donePacking, state.donePacking);
      renderBookingsTab();
    })
  );
  el.querySelectorAll('[data-bookings-goto-guide]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.guideSubtab = btn.dataset.bookingsGotoGuide;
      state.guideQuery = '';
      renderGuideTab();
      switchTab('guide');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    })
  );
  document.getElementById('copy-hotel-addr').addEventListener('click', () => copyText(HOTEL.address, 'Διεύθυνση ξενοδοχείου'));
  document.getElementById('open-taxi-card').addEventListener('click', () => document.getElementById('taxi-modal').classList.add('open'));

  const vaultMap = {
    'v-aegean': 'aegeanPnr',
    'v-ryanair': 'ryanairPnr',
    'v-expedia': 'expediaId',
    'v-generali': 'generaliPolicy',
    'v-parkaround': 'parkAroundCode',
    'v-bkk': 'bkkId'
  };
  Object.entries(vaultMap).forEach(([id, key]) => {
    const inp = document.getElementById(id);
    if (inp) {
      inp.addEventListener('input', () => {
        state.vault[key] = inp.value.trim();
        writeJson(STORAGE.vault, state.vault);
      });
    }
  });

  el.querySelectorAll('[data-copy-vault]').forEach((b) =>
    b.addEventListener('click', () => copyText(state.vault[b.dataset.copyVault], 'Κωδικός'))
  );

  document.getElementById('clear-vault').addEventListener('click', () => {
    state.vault = { aegeanPnr: '', ryanairPnr: '', expediaId: '', generaliPolicy: '', parkAroundCode: '', bkkId: '' };
    writeJson(STORAGE.vault, state.vault);
    renderBookingsTab();
    showToast('Τα τοπικά πεδία καθαρίστηκαν');
  });
}

// ---------- Tab 5: Tools (Currency, Live Weather, Transit, Phrases, PWA Install) ----------
function weatherCodeToIcon(code) {
  if (code === 0) return '☀️';
  if (code <= 3) return '⛅';
  if (code <= 48) return '🌫️';
  if (code <= 67) return '🌧️';
  if (code <= 77) return '❄️';
  return '🌦️';
}

async function fetchLiveWeather() {
  const btn = document.getElementById('refresh-weather-btn');
  if (btn) {
    btn.disabled = true;
    btn.textContent = '⏳ Ενημέρωση...';
  }
  try {
    const url =
      'https://api.open-meteo.com/v1/forecast?latitude=47.4979&longitude=19.0402&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weathercode&current_weather=true&timezone=Europe%2FBudapest';
    const res = await fetch(url);
    if (!res.ok) throw new Error('HTTP error');
    const data = await res.json();
    const mapped = {
      fetchedAt: new Date().toLocaleTimeString('el-GR', { hour: '2-digit', minute: '2-digit' }),
      currentTemp: data.current_weather?.temperature,
      daysByIso: {}
    };
    (data.daily?.time || []).forEach((iso, i) => {
      mapped.daysByIso[iso] = {
        max: Math.round(data.daily.temperature_2m_max[i]),
        min: Math.round(data.daily.temperature_2m_min[i]),
        rain: data.daily.precipitation_probability_max[i],
        icon: weatherCodeToIcon(data.daily.weathercode[i])
      };
    });
    state.liveWeather = mapped;
    writeJson(STORAGE.liveWeather, mapped);
    showToast('Ο ζωντανός καιρός ενημερώθηκε ✓');
  } catch {
    showToast('Χρήση αποθηκευμένης πρόγνωσης (offline)');
  }
  renderToolsTab();
}

function renderToolsTab() {
  const el = document.getElementById('tab-tools');
  const rate = state.rateHufPerEur;
  const presets = [500, 1500, 2500, 4500, 10000, 15000];

  el.innerHTML = `
    <div class="section-heading"><span>💱 Μετατροπέας HUF ↔ EUR</span></div>
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
        <span style="font-size:13px;color:var(--muted);">Ισοτιμία (επεξεργάσιμη):</span>
        <div style="display:flex;align-items:center;gap:6px;">
          <span style="font-size:13px;font-weight:700;">1 € =</span>
          <input id="conv-rate" class="text-input" type="number" step="1" min="200" max="600" value="${rate}" style="width:76px;min-height:34px;padding:4px 8px;text-align:center;font-weight:700;" aria-label="Ισοτιμία HUF ανά 1 EUR" />
          <span style="font-size:13px;font-weight:700;">HUF</span>
        </div>
      </div>

      <div class="conv-grid">
        <div class="conv-box">
          <label for="conv-huf">Φιορίνια (HUF)</label>
          <input id="conv-huf" type="number" inputmode="decimal" value="2500" />
        </div>
        <div class="conv-box">
          <label for="conv-eur">Ευρώ (€)</label>
          <input id="conv-eur" type="number" inputmode="decimal" step="0.01" value="${(2500 / rate).toFixed(2)}" />
        </div>
      </div>

      <div class="preset-row">
        ${presets
          .map((p) => `<button type="button" class="preset-btn" data-huf-preset="${p}">${p.toLocaleString('el-GR')} HUF</button>`)
          .join('')}
      </div>

      <div class="warn-banner">
        💳 <strong>Χρυσός Κανόνας Πληρωμών:</strong> Στα POS και στα ΑΤΜ επιλέγετε <strong>ΠΑΝΤΑ χρέωση σε HUF</strong> (ποτέ μετατροπή σε EUR) για να μην χάνετε από τις προμήθειες.
      </div>
    </div>

    <div class="section-heading">
      <span>🌤️ Καιρός (16–20 Δεκ)</span>
      <button type="button" class="btn-outline" id="refresh-weather-btn" style="min-height:36px;padding:5px 10px;font-size:12px;">🔄 Ζωντανή Ανανέωση</button>
    </div>
    <div class="card">
      <div class="meta-badges" style="margin-bottom:8px;">
        <span class="meta-badge">🌅 Ανατολή ${TRIP_META.sunrise}</span>
        <span class="meta-badge">🌇 Δύση ${TRIP_META.sunset}</span>
        ${state.liveWeather?.currentTemp !== undefined ? `<span class="meta-badge">🌡️ Τώρα Βουδαπέστη: ${Math.round(state.liveWeather.currentTemp)}°C (${escapeHtml(state.liveWeather.fetchedAt)})</span>` : ''}
      </div>
      ${WEATHER_DAYS.map((w, idx) => {
        const dayIso = DAYS[idx]?.dateIso;
        const live = state.liveWeather?.daysByIso?.[dayIso];
        const icon = live ? live.icon : w.icon;
        const temps = live ? `${live.min}° – ${live.max}°C` : w.rangeText;
        const rain = live && live.rain !== null ? `${live.rain}%` : w.rainProb;
        return `
          <div class="weather-row">
            <div style="min-width:0;">
              <div style="font-weight:700;font-size:14px;">${icon} ${escapeHtml(w.dateLabel)} · ${escapeHtml(w.condition)}</div>
              <div style="font-size:12.5px;color:var(--muted);">${escapeHtml(w.outfit)}</div>
            </div>
            <div style="text-align:right;flex-shrink:0;">
              <div style="font-weight:700;font-size:13.5px;color:var(--gold-strong);">${escapeHtml(temps)}</div>
              <div style="font-size:12px;color:var(--muted);">💧 ${escapeHtml(rain)}</div>
            </div>
          </div>
        `;
      }).join('')}
    </div>

    <div class="section-heading"><span>🚇 BudapestGO &amp; ΜΜΜ Βουδαπέστης</span></div>
    <div class="card">
      <a class="bkk-link-pill" style="width:100%;min-height:46px;border-radius:12px;margin-bottom:8px;font-size:13.5px;" href="${escapeHtml(getBudapestGoLaunchUrl())}" target="_blank" rel="noopener noreferrer">🚇 Άνοιγμα BudapestGO (Εισιτήρια &amp; Δρομολόγια) ↗</a>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
        <a class="map-link-pill" href="${escapeHtml(BUDAPESTGO_INFO.playStoreUrl)}" target="_blank" rel="noopener noreferrer">Google Play ↗</a>
        <a class="map-link-pill" href="${escapeHtml(BUDAPESTGO_INFO.appStoreUrl)}" target="_blank" rel="noopener noreferrer">App Store ↗</a>
        <a class="map-link-pill" href="${escapeHtml(BUDAPESTGO_INFO.webUrl)}" target="_blank" rel="noopener noreferrer">Οδηγίες BKK ↗</a>
        <button type="button" class="venue-info-btn" data-tools-goto-handbook="budapestgo">📖 Πλήρης Οδηγός BudapestGO</button>
      </div>
      <div class="handbook-callout" style="margin:0 0 10px;">
        <strong>💡 Καλύτερη επιλογή για εσάς:</strong> ${escapeHtml(BUDAPESTGO_INFO.recommendation)}
      </div>
      <div class="card-subtle" style="font-size:12.5px;margin-bottom:12px;">
        <strong style="display:block;margin-bottom:5px;">⚠️ Χρυσοί Κανόνες BudapestGO (2026):</strong>
        ${BUDAPESTGO_INFO.rules
          .map((r) => `<div style="margin-bottom:5px;line-height:1.45;">• ${escapeHtml(r)}</div>`)
          .join('')}
      </div>
      ${TRANSIT_TICKETS.map(
        (t) => `
        <div style="padding:8px 0;border-bottom:1px solid var(--border);">
          <div style="display:flex;justify-content:space-between;gap:8px;">
            <strong style="font-size:13.5px;">${escapeHtml(t.label)}</strong>
            <span style="font-size:13px;font-weight:700;color:var(--gold-strong);">${escapeHtml(t.price)}</span>
          </div>
          <div style="font-size:12.5px;color:var(--muted);">${escapeHtml(t.note)}</div>
        </div>
      `
      ).join('')}
    </div>

    <div class="section-heading"><span>🗣️ Χρήσιμες Ουγγρικές Φράσεις</span></div>
    <div class="card">
      ${PHRASES.map(
        (p) => `
        <div class="phrase-row">
          <div>
            <div style="font-weight:700;font-size:14px;">${escapeHtml(p.hu)}</div>
            <div style="font-size:12.5px;color:var(--gold-strong);">Προφορά: ${escapeHtml(p.gr)}</div>
            <div style="font-size:12.5px;color:var(--muted);">${escapeHtml(p.meaning)}</div>
          </div>
          <button type="button" class="icon-btn" data-speak="${escapeHtml(p.hu)}" aria-label="Αναπαραγωγή ${escapeHtml(p.hu)}">🔊</button>
        </div>
      `
      ).join('')}
    </div>

    <div class="section-heading"><span>📲 Εγκατάσταση στο Κινητό &amp; Offline</span></div>
    <div class="card">
      <div class="meta-badges">
        <span class="meta-badge">${state.swReady ? '✅ Έτοιμο για Offline χρήση' : 'ℹ️ Αποθήκευση για Offline...'}</span>
      </div>
      <p style="margin:0 0 10px;font-size:13px;color:var(--muted);">
        Προσθέστε την εφαρμογή στην αρχική οθόνη για άμεσο άνοιγμα σε πλήρη οθόνη και λειτουργία χωρίς ίντερνετ κατά τη διάρκεια του ταξιδιού:
      </p>
      <button type="button" class="btn-primary" id="share-app-btn" style="width:100%;margin-bottom:10px;">📤 Αποστολή Link στη Μαριλένα (Κοινοποίηση / Αντιγραφή)</button>
      ${state.deferredPrompt ? '<button type="button" class="btn-gold" id="pwa-install-btn" style="width:100%;margin-bottom:10px;">📲 Εγκατάσταση Εφαρμογής</button>' : ''}
      <div class="card-subtle" style="font-size:13px;">
        <strong>Android (Chrome):</strong> Μενού ⋮ → «Προσθήκη στην αρχική οθόνη» / «Εγκατάσταση εφαρμογής».<br />
        <strong>iPhone (Safari):</strong> Κουμπί Κοινοποίησης (□↑) → «Προσθήκη στην οθόνη Αφετηρίας».<br />
        💡 Αν ανοίξετε το link μέσα από WhatsApp/Viber/Messenger, πατήστε πρώτα «Άνοιγμα σε Chrome / Safari».
      </div>
    </div>
  `;

  const hufInp = document.getElementById('conv-huf');
  const eurInp = document.getElementById('conv-eur');
  const rateInp = document.getElementById('conv-rate');

  const syncFromHuf = () => {
    const huf = parseFloat(hufInp.value);
    eurInp.value = Number.isFinite(huf) ? (huf / state.rateHufPerEur).toFixed(2) : '';
  };
  const syncFromEur = () => {
    const eur = parseFloat(eurInp.value);
    hufInp.value = Number.isFinite(eur) ? Math.round(eur * state.rateHufPerEur) : '';
  };

  hufInp.addEventListener('input', syncFromHuf);
  eurInp.addEventListener('input', syncFromEur);
  rateInp.addEventListener('input', () => {
    const r = parseFloat(rateInp.value);
    if (Number.isFinite(r) && r > 50) {
      state.rateHufPerEur = r;
      localStorage.setItem(STORAGE.rate, String(r));
      syncFromHuf();
    }
  });

  el.querySelectorAll('[data-huf-preset]').forEach((b) =>
    b.addEventListener('click', () => {
      hufInp.value = b.dataset.hufPreset;
      syncFromHuf();
    })
  );

  document.getElementById('refresh-weather-btn').addEventListener('click', fetchLiveWeather);

  el.querySelectorAll('[data-tools-goto-handbook]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.guideSubtab = 'handbook';
      state.guideQuery = '';
      state.handbookFilter = btn.dataset.toolsGotoHandbook || 'all';
      renderGuideTab();
      switchTab('guide');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    })
  );

  el.querySelectorAll('[data-speak]').forEach((b) =>
    b.addEventListener('click', () => {
      if (!('speechSynthesis' in window)) {
        showToast('Η φωνητική ανάγνωση δεν υποστηρίζεται');
        return;
      }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(b.dataset.speak);
      u.lang = 'hu-HU';
      u.rate = 0.9;
      window.speechSynthesis.speak(u);
    })
  );

  const shareBtn = document.getElementById('share-app-btn');
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const shareData = {
        title: 'Βουδαπέστη 2026 — Οδηγός Ταξιδιού',
        text: 'Ο οδηγός μας για τη Βουδαπέστη (16–20 Δεκ)! Άνοιξε το link σε Chrome/Safari και πάτα «Προσθήκη στην αρχική οθόνη».',
        url: 'https://skarkalakos.github.io/budapest-2026/'
      };
      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }
      await copyText(shareData.url, 'Σύνδεσμος εφαρμογής');
    });
  }

  const installBtn = document.getElementById('pwa-install-btn');
  if (installBtn && state.deferredPrompt) {
    installBtn.addEventListener('click', async () => {
      state.deferredPrompt.prompt();
      await state.deferredPrompt.userChoice;
      state.deferredPrompt = null;
      renderToolsTab();
    });
  }
}

function syncInitialDinnerBookings() {
  try {
    if (localStorage.getItem(STORAGE.dinnersSync)) return;
  } catch {
    return;
  }
  const next = { ...state.dinners };
  DINNERS.forEach((d) => {
    const def = getDefaultDinnerState(d);
    const cur = next[d.nightId] || {};
    const opts = [d.primaryId, ...d.altIds];
    const hasValidChoice = opts.includes(cur.chosenId);
    if (d.nightId === 'night1' || d.nightId === 'night3' || d.nightId === 'night4') {
      next[d.nightId] = def;
    } else if (d.nightId === 'night2') {
      next[d.nightId] = {
        chosenId: d.primaryId,
        bookedTime: cur.bookedTime || def.bookedTime,
        note: cur.note || def.note,
        booked: Boolean(cur.booked)
      };
    } else {
      next[d.nightId] = hasValidChoice
        ? {
            chosenId: cur.chosenId,
            bookedTime: cur.bookedTime || def.bookedTime,
            note: cur.note || def.note,
            booked: Boolean(cur.booked)
          }
        : def;
    }
  });
  state.dinners = next;
  writeJson(STORAGE.dinners, next);
  try {
    localStorage.setItem(STORAGE.dinnersSync, '1');
  } catch {
    // ignore storage errors
  }
}

function syncInitialDeadlines() {
  try {
    if (localStorage.getItem(STORAGE.deadlinesSync)) return;
  } catch {
    return;
  }
  const next = { ...state.doneDeadlines };
  if (next['dl-2']) {
    next['dl-ryanair'] = true;
  }
  DEADLINES.forEach((d) => {
    if (d.defaultDone) next[d.id] = true;
  });
  state.doneDeadlines = next;
  writeJson(STORAGE.doneDeadlines, next);
  try {
    localStorage.setItem(STORAGE.deadlinesSync, '1');
  } catch {
    // ignore storage errors
  }
}

// ---------- App Init & Global Listeners ----------
function init() {
  applyTheme();
  syncInitialDinnerBookings();
  syncInitialDeadlines();
  updateNetworkStatus();

  renderItineraryTab();
  renderGuideTab();
  renderBookingsTab();
  renderToolsTab();

  document.getElementById('theme-toggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem(STORAGE.theme, state.theme);
    applyTheme();
    if (state.activeTab === 'map') renderMapTab();
  });

  document.querySelectorAll('.nav-tab').forEach((btn) =>
    btn.addEventListener('click', () => switchTab(btn.dataset.tab))
  );

  document.getElementById('venue-sheet').addEventListener('click', (e) => {
    if (e.target.id === 'venue-sheet') closeVenueSheet();
  });

  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev').addEventListener('click', () => {
    const len = state.lightbox.photos.length;
    if (len) {
      state.lightbox.index = (state.lightbox.index - 1 + len) % len;
      updateLightbox();
    }
  });
  document.getElementById('lightbox-next').addEventListener('click', () => {
    const len = state.lightbox.photos.length;
    if (len) {
      state.lightbox.index = (state.lightbox.index + 1) % len;
      updateLightbox();
    }
  });

  document.getElementById('taxi-close').addEventListener('click', () => {
    document.getElementById('taxi-modal').classList.remove('open');
  });

  window.addEventListener('online', updateNetworkStatus);
  window.addEventListener('offline', updateNetworkStatus);
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    state.deferredPrompt = e;
    renderToolsTab();
  });

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker
      .register('./sw.js')
      .then((reg) => {
        if (reg.active) state.swReady = true;
        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          nw?.addEventListener('statechange', () => {
            if (nw.state === 'activated') {
              state.swReady = true;
              renderToolsTab();
            }
          });
        });
        renderToolsTab();
      })
      .catch(() => {});
  }
}

init();
