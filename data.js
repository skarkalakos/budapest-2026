// Budapest 2026 (16–20 December) — Verified Dataset
// Public-safe: contains NO personal PNRs, itinerary codes, policy numbers, card digits, or surnames.

export const TRIP_META = {
  title: 'Βουδαπέστη 2026',
  datesLabel: '16 – 20 Δεκεμβρίου 2026',
  travelers: 'Σωτήρης & Μαριλένα',
  startDate: '2026-12-16',
  endDate: '2026-12-20',
  totalKm: '40,0',
  totalSteps: '~56.000',
  sunrise: '07:26',
  sunset: '15:53',
  lightsOn: '16:00',
  defaultRateHufPerEur: 395,
  rhythmSummary:
    'Πολύ περπάτημα χωρίς μουσεία, χωρίς καθιστό πρωινό ή μεσημεριανό: σύντομες στάσεις 20–30′ για specialty καφέ/φούρνο, 1–2 στάσεις 30–40′ για craft μπίρα, κρασί & μεζεδάκια, και ένα αργό, ξεχωριστό βραδινό δείπνο (21:00–21:30).'
};

export const HOTEL = {
  id: 'hotel',
  name: 'Mamaison VIBE Hotel Downtown Budapest',
  shortName: 'Mamaison VIBE',
  address: 'Mérleg utca 4, 1051 Budapest',
  rating: '4,8★',
  checkIn: '15:00',
  checkOut: '12:00',
  lat: 47.49953,
  lng: 19.04855,
  mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJi30qsrHdQUcRbxdt9aincTA',
  walkDistances: [
    { place: 'Αλυσιδωτή Γέφυρα', time: '2′' },
    { place: 'Βασιλική Αγ. Στεφάνου', time: '4′' },
    { place: 'Πλατεία Vörösmarty', time: '5′' },
    { place: 'Στάση 100E (Deák tér)', time: '8–10′' },
    { place: 'Ουγγρικό Κοινοβούλιο', time: '10–12′' }
  ]
};

const BUD_AIRPORT_LOC = {
  latitude: 47.438516,
  longitude: 19.2540305,
  addressLine1: 'Budapest Airport Terminal 2A',
  addressLine2: '1185 Budapest, Hungary'
};

const HOTEL_UBER_LOC = {
  latitude: 47.4995293,
  longitude: 19.0485533,
  addressLine1: 'Mamaison VIBE Hotel Downtown Budapest',
  addressLine2: 'Mérleg utca 4, 1051 Budapest, Hungary'
};

function buildUberDeepLink(pickup, dropoff) {
  return (
    'https://m.uber.com/looking?pickup=' +
    encodeURIComponent(JSON.stringify(pickup)) +
    '&drop%5B0%5D=' +
    encodeURIComponent(JSON.stringify(dropoff))
  );
}

const UBER_LINKS = {
  arrival: buildUberDeepLink(BUD_AIRPORT_LOC, HOTEL_UBER_LOC),
  return: buildUberDeepLink(HOTEL_UBER_LOC, BUD_AIRPORT_LOC)
};

export const VENUES = {
  hotel: {
    id: 'hotel',
    name: 'Mamaison VIBE Hotel Downtown Budapest',
    shortName: 'Mamaison VIBE Hotel',
    category: 'hotel',
    dayIds: ['day1', 'day2', 'day3', 'day4', 'day5'],
    rating: '4,8★',
    reviews: 'Επαληθευμένο',
    hours: 'Check-in 15:00 · Check-out 12:00',
    priceHint: 'Mérleg utca 4, 1051',
    shortDesc: 'Η βάση διαμονής σας στο 5ο Διαμέρισμα (Lipótváros), 2′ από τον Δούναβη.',
    insiderTip: 'Αφήνετε αποσκευές στη ρεσεψιόν αν φτάσετε πριν τις 15:00 την Τετάρτη. Την Κυριακή κάνετε check-out έως 12:00 και καλείτε Uber 12:15–12:20 ακριβώς έξω από τη Mérleg utca 4.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJi30qsrHdQUcRbxdt9aincTA',
    lat: 47.49953,
    lng: 19.04855,
    image: 'images/01-chain-bridge.jpg'
  },
  'deak-100e': {
    id: 'deak-100e',
    name: 'Deák Ferenc tér (Στάση 100E)',
    shortName: 'Deák tér 100E',
    category: 'transit',
    dayIds: [],
    rating: '100E Express',
    reviews: 'Ανά 5–10′',
    hours: '24ωρη λειτουργία',
    priceHint: '2.500 HUF (~6,30 €)',
    shortDesc: 'Τέρμα & αφετηρία του Airport Express 100E για το Αεροδρόμιο BUD, 8–10′ πεζή από το ξενοδοχείο.',
    insiderTip: 'Πληρώνετε ανέπαφα με κάρτα/κινητό πάνω στο πορτοκαλί Pay&GO μηχάνημα μέσα στο λεωφορείο ή από το BudapestGO.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Deak+Ferenc+ter+100E+Bus+Stop+Budapest',
    lat: 47.49795,
    lng: 19.05455
  },
  'espresso-embassy': {
    id: 'espresso-embassy',
    name: 'espresso embassy',
    shortName: 'Espresso Embassy',
    category: 'coffee',
    dayIds: ['day1', 'day5'],
    rating: '4,8★',
    reviews: '5,1K',
    hours: '07:30–17:00 (Κυρ 08:30–17:00)',
    priceHint: '3–4 €',
    shortDesc: 'Στα Top 100 specialty coffee shops, 4′ από το ξενοδοχείο, με κόκκους Casino Mocca και φρέσκα κρουασάν.',
    insiderTip: 'Ιδανική πρώτη στάση 30′ την Τετάρτη μόλις αφήσετε βαλίτσες στο ξενοδοχείο.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJGyzE_xTcQUcRlvjbtChDLtU',
    lat: 47.50215,
    lng: 19.05130
  },
  vorosmarty: {
    id: 'vorosmarty',
    name: 'Vörösmarty tér (Classic Xmas)',
    shortName: 'Vörösmarty tér',
    category: 'market',
    dayIds: ['day1'],
    rating: '4,6★',
    reviews: '35K+',
    hours: '11:00–21:00 (Παρ–Σαβ έως 22:00)',
    priceHint: 'Street food 4–9 €',
    shortDesc: 'Η ιστορικότερη χριστουγεννιάτικη αγορά της Βουδαπέστης με χειροποίητα δώρα και σκεπαστή αυλή φαγητού.',
    insiderTip: 'Δοκιμάστε ψητό λουκάνικο Kolbász ή καμινάδα Kürtőskalács στο χέρι. Πληρωμή ανέπαφα σε HUF.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJAS7-h0DcQUcRtE0m-gVejPw',
    lat: 47.49668,
    lng: 19.05077,
    image: 'images/03-fashion-street.jpg'
  },
  'fashion-street': {
    id: 'fashion-street',
    name: 'Fashion Street (Deák Ferenc u.)',
    shortName: 'Fashion Street',
    category: 'market',
    dayIds: ['day1'],
    rating: '4,7★',
    reviews: 'Πεζόδρομος',
    hours: 'Φωταγώγηση από 16:00',
    priceHint: 'Δωρεάν βόλτα',
    shortDesc: 'Εντυπωσιακός στολισμένος πεζόδρομος με φωτεινούς πολυελαίους που ενώνει τη Deák tér με τη Vörösmarty.',
    insiderTip: 'Καλύτερες νυχτερινές λήψεις μετά τις 16:00 που ανάβουν όλα τα φώτα.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Fashion+Street+Deak+Ferenc+utca+Budapest',
    lat: 47.49710,
    lng: 19.05220,
    image: 'images/03-fashion-street.jpg'
  },
  'vaci-utca': {
    id: 'vaci-utca',
    name: 'Váci utca',
    shortName: 'Váci utca',
    category: 'sight',
    dayIds: ['day1', 'day4'],
    rating: '4,6★',
    reviews: 'Πεζόδρομος',
    hours: '24ωρη πρόσβαση',
    priceHint: 'Βόλτα & καταστήματα',
    shortDesc: 'Ο διασημότερος πεζόδρομος του κέντρου από τη Vörösmarty tér έως την Κεντρική Αγορά.',
    insiderTip: 'Αποφύγετε τα τουριστικά εστιατόρια πάνω στην Váci — κρατήστε τη μόνο για τη χριστουγεννιάτικη βόλτα.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Vaci+utca+Budapest',
    lat: 47.49450,
    lng: 19.05270
  },
  'advent-bazilika': {
    id: 'advent-bazilika',
    name: 'Βασιλική Αγίου Στεφάνου (Advent Bazilika)',
    shortName: 'Advent Bazilika',
    category: 'market',
    dayIds: ['day1', 'day4', 'day5'],
    rating: '4,8★',
    reviews: '75K+',
    hours: '11:00–22:00 (Παρ–Σαβ έως 23:00)',
    priceHint: '3D Show δωρεάν · Πάγκοι 4–8 €',
    shortDesc: 'Βραβευμένη ως κορυφαία χριστουγεννιάτικη αγορά της Ευρώπης, 4′ από το ξενοδοχείο, με 3D Light Show κάθε 30′ από τις 17:30.',
    insiderTip: 'Ύψος 96 μ. (ίδιο με το Κοινοβούλιο). Σταθείτε μπροστά στην πρόσοψη στις 17:30 για το 3D projection show.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ982jOl7BQUcRy7x_rqz8Qt0',
    lat: 47.50089,
    lng: 19.05399,
    image: 'images/02-advent-bazilika.jpg'
  },
  divino: {
    id: 'divino',
    name: 'DiVino Wine Bar',
    shortName: 'DiVino Bazilika',
    category: 'drink',
    dayIds: ['day1'],
    rating: '4,5★',
    reviews: '2,2K',
    hours: 'Έως 00:00',
    priceHint: 'Ποτήρι κρασί 4–7 €',
    shortDesc: 'Κομψό wine bar ακριβώς απέναντι από τη φωτισμένη Βασιλική, με κρασιά από νέους Ούγγρους οινοποιούς.',
    insiderTip: 'Ιδανική στάση 30′ για 1–2 ποτήρια Tokaji ή κόκκινο Villány αμέσως μετά το 3D show.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJQ-FoyGrcQUcRgLmbVnWHEOo',
    lat: 47.50015,
    lng: 19.05330
  },
  'chain-bridge': {
    id: 'chain-bridge',
    name: 'Αλυσιδωτή Γέφυρα Széchenyi',
    shortName: 'Γέφυρα Αλυσίδων',
    category: 'sight',
    dayIds: ['day1', 'day2'],
    rating: '4,8★',
    reviews: '85K+',
    hours: '24ωρη πεζή διάβαση',
    priceHint: 'Δωρεάν',
    shortDesc: 'Η εμβληματική γέφυρα του 1849 που ένωσε τη Βούδα με την Πέστη — μόλις 2′ από το ξενοδοχείο σας.',
    insiderTip: 'Τα πέτρινα λιοντάρια στην είσοδο δεν φαίνεται να έχουν γλώσσες από κάτω — βρίσκονται βαθιά στο στόμα τους.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Szechenyi+Chain+Bridge+Budapest',
    lat: 47.49897,
    lng: 19.04365,
    image: 'images/01-chain-bridge.jpg'
  },
  vigado: {
    id: 'vigado',
    name: 'Vigadó tér (Αποβάθρα Κρουαζιέρας)',
    shortName: 'Vigadó tér',
    category: 'sight',
    dayIds: ['day1'],
    rating: '4,7★',
    reviews: '12K+',
    hours: 'Βραδινές αναχωρήσεις ~18:30–19:30',
    priceHint: 'Κρουαζιέρα 12–25 €',
    shortDesc: 'Αφετηρία για 1 ώρα βραδινή κρουαζιέρα στον Δούναβη κάτω από τις 6 φωτισμένες γέφυρες & το Κοινοβούλιο.',
    insiderTip: 'Προτιμήστε σκάφος με θερμαινόμενη καμπίνα + ανοιχτό επάνω κατάστρωμα (έχει ~0°C στο ποτάμι).',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Vigado+ter+Budapest',
    lat: 47.49540,
    lng: 19.04820,
    image: 'images/06-parliament.jpg'
  },
  vigvarju: {
    id: 'vigvarju',
    name: 'VígVarjú Étterem',
    shortName: 'VígVarjú',
    category: 'dinner',
    dayIds: ['day1'],
    rating: '4,7★',
    reviews: '4,6K',
    hours: 'Καθημερινά 12:00–23:30',
    priceHint: 'Ζεστό Ουγγρικό Εστιατόριο',
    shortDesc: 'Ζεστό, φιλόξενο ουγγρικό εστιατόριο ακριβώς στο Vigadó tér (εκεί που τελειώνει η κρουαζιέρα), με γκούλας, πάπια, σνίτσελ, καλό κρασί & βαρελίσια μπίρα.',
    insiderTip: '✓ Επιβεβαιωμένη κράτηση Τετάρτη 16/12 στις 20:30 (2 άτομα, διάρκεια τραπεζιού 3 ώρες · Τηλ. +36 1 426 1132) — 5′ περπάτημα πίσω στο ξενοδοχείο.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=VigVarju+Etterem+Vigado+ter+2+Budapest',
    lat: 47.49595,
    lng: 19.04885,
    image: 'images/13-hungarian-bistro.jpg'
  },
  bestia: {
    id: 'bestia',
    name: 'BESTIA',
    shortName: 'BESTIA',
    category: 'dinner-alt',
    dayIds: ['day1'],
    rating: '4,6★',
    reviews: '8,7K',
    hours: 'Καθημερινά 11:00–00:00',
    priceHint: 'Gastropub & Craft Grill',
    shortDesc: 'Ατμοσφαιρικό gastropub & Josper grill ακριβώς στη Βασιλική (4′ από ξενοδοχείο), με ουγγρικές craft μπίρες στη βρύση, κρασιά, ribs & steaks.',
    insiderTip: 'Ανοιχτό έως 00:00 — εξαιρετική pub εναλλακτική αν θέλετε craft μπίρα & κρεατικά το πρώτο βράδυ.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=BESTIA+Szent+Istvan+ter+9+Budapest',
    lat: 47.50045,
    lng: 19.05315,
    image: 'images/16-modern-restaurant.jpg'
  },
  artizan: {
    id: 'artizan',
    name: 'Artizán Bakery',
    shortName: 'Artizán Bakery',
    category: 'coffee',
    dayIds: ['day2'],
    rating: '4,8★',
    reviews: '4,0K',
    hours: '07:00–18:00',
    priceHint: '4–8 €',
    shortDesc: 'Κορυφαίος artisan φούρνος 7′ από το ξενοδοχείο με προζυμένια σάντουιτς, φρέσκα σφολιατοειδή & specialty καφέ.',
    insiderTip: 'Πολύ δημοφιλές στους ντόπιους — περάστε 09:00 για γρήγορο καφέ και ζεστό σνακ πριν περάσετε τη γέφυρα.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJtTRfnxTcQUcRKjBHniM97tU',
    lat: 47.50428,
    lng: 19.05285
  },
  pekmuhely: {
    id: 'pekmuhely',
    name: 'Pékműhely',
    shortName: 'Pékműhely (Βούδα)',
    category: 'coffee',
    dayIds: ['day2'],
    rating: '4,7★',
    reviews: '1,3K',
    hours: '07:00–19:00',
    priceHint: '3–6 €',
    shortDesc: 'Αυθεντικός μικρός φούρνος στη Βούδα, ιδανικός για brioche, ψωμάκια και καφέ αμέσως μετά τη Γέφυρα Αλυσίδων.',
    insiderTip: 'Καλύτερο για take-away σάντουιτς ή γρήγορη στάση στη βάση της Βούδας.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJZZJRmh7cQUcRjJpPB6ypiWI',
    lat: 47.50710,
    lng: 19.03575
  },
  'buda-castle': {
    id: 'buda-castle',
    name: 'Κάστρο της Βούδας & Σοκάκια Tárnok/Úri',
    shortName: 'Κάστρο Βούδας',
    category: 'sight',
    dayIds: ['day2'],
    rating: '4,7★',
    reviews: '90K+',
    hours: 'Αυλές 24ωρες',
    priceHint: 'Περίπατος δωρεάν · Sikló ~13 €',
    shortDesc: '800 χρόνια βασιλικής ιστορίας, Βεράντα Σαβοΐας με θέα στην Πέστη, Σιντριβάνι Ματθία & μεσαιωνικά σοκάκια.',
    insiderTip: 'Δεν μπαίνουμε στα μουσεία του παλατιού· ανεβείτε από τους κήπους Várkert Bazár (δωρεάν) ή το τελεφερίκ Sikló.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJDw826jzcQUcRdiUBqV86zj0',
    lat: 47.49621,
    lng: 19.03957,
    image: 'images/01-chain-bridge.jpg'
  },
  'matthias-church': {
    id: 'matthias-church',
    name: 'Εκκλησία του Ματθία',
    shortName: 'Ναός Ματθία',
    category: 'sight',
    dayIds: ['day2'],
    rating: '4,8★',
    reviews: '30K+',
    hours: '09:00–17:00',
    priceHint: 'Εξωτερικά δωρεάν (είσοδος ~8 €)',
    shortDesc: 'Ναός του 1255 με την πολύχρωμη κεραμοσκεπή Zsolnay, όπου στέφθηκε η αυτοκράτειρα Σίσσυ.',
    insiderTip: 'Απολαύστε τη στέγη και την πλατεία απ’ έξω στον δρόμο προς τον Προμαχώνα.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Matthias+Church+Budapest',
    lat: 47.50195,
    lng: 19.03425,
    image: 'images/04-fishermans-bastion.jpg'
  },
  'fishermans-bastion': {
    id: 'fishermans-bastion',
    name: 'Προμαχώνας των Ψαράδων',
    shortName: 'Προμαχώνας Ψαράδων',
    category: 'sight',
    dayIds: ['day2'],
    rating: '4,8★',
    reviews: '130K+',
    hours: '24ωρη πρόσβαση',
    priceHint: 'Κάτω βεράντες δωρεάν (άνω ~3,50 €)',
    shortDesc: 'Οι 7 λευκοί παραμυθένιοι πύργοι (7 Μαγυάροι φύλαρχοι) με το κορυφαίο πανοραμικό κάδρο του Κοινοβουλίου.',
    insiderTip: 'Πέμπτη είναι η πιο ψυχρή μέρα (3–4°C) — φορέστε ισοθερμικό, σκούφο και γάντια στον λόφο.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJnam0fyLcQUcRRl4jRKg8Ji8',
    lat: 47.50218,
    lng: 19.03478,
    image: 'images/04-fishermans-bastion.jpg'
  },
  'buda-retesvar': {
    id: 'buda-retesvar',
    name: 'Buda Rétesvár-strudel',
    shortName: 'Buda Rétesvár',
    category: 'coffee',
    dayIds: ['day2'],
    rating: '4,6★',
    reviews: 'Επαληθευμένο',
    hours: '08:00–20:00',
    priceHint: '3–5 €',
    shortDesc: 'Αυθεντικό παραδοσιακό ουγγρικό στρούντελ (μήλο, κεράσι, παπαρουνόσπορος) & ζεστός καφές στη Βούδα.',
    insiderTip: 'Ζητήστε φρεσκοψημένο στρούντελ για γρήγορη στάση 25′ μετά τον Προμαχώνα.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJc9QwXCLcQUcRmloaS3QTNHs',
    lat: 47.49830,
    lng: 19.03190
  },
  'four-minutes': {
    id: 'four-minutes',
    name: '4minutes cafe',
    shortName: '4minutes cafe',
    category: 'coffee',
    dayIds: ['day2'],
    rating: '4,8★',
    reviews: 'Υψηλή βαθμολογία',
    hours: '08:30–17:00',
    priceHint: '3–4 €',
    shortDesc: 'Εξαιρετικό specialty coffee spot στη Βούδα, ήρεμο και φιλικό, για διάλειμμα καφέ μετά τη βόλτα του Κάστρου.',
    insiderTip: 'Εναλλακτική στάση 25–30′ στη Βούδα αν θέλετε καθαρό specialty espresso.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ27RFc33dQUcRI94y-GxQlno',
    lat: 47.50375,
    lng: 19.03835
  },
  'philosophers-garden': {
    id: 'philosophers-garden',
    name: 'Κήπος των Φιλοσόφων (Λόφος Gellért)',
    shortName: 'Κήπος Φιλοσόφων',
    category: 'sight',
    dayIds: ['day2'],
    rating: '4,7★',
    reviews: '12K+',
    hours: '24ωρη πρόσβαση',
    priceHint: 'Δωρεάν',
    shortDesc: 'Ήσυχο πανοραμικό πάρκο στη βόρεια πλαγιά του Gellért Hill με θέα στο Κάστρο Βούδας και όλες τις γέφυρες.',
    insiderTip: 'Περπατήστε από το Κάστρο μέσα από το πάρκο Tabán πριν κατεβείτε για μπίρα και λουτρά.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Garden+of+Philosophers+Gellert+Hill+Budapest',
    lat: 47.48865,
    lng: 19.04145,
    image: 'images/05-gellert-liberty.jpg'
  },
  'keg-sormuvhaz': {
    id: 'keg-sormuvhaz',
    name: 'KEG sörművház',
    shortName: 'KEG sörművház',
    category: 'drink',
    dayIds: ['day2'],
    rating: '4,7★',
    reviews: '3,4K',
    hours: 'Πεμ 12:00–00:00',
    priceHint: '3–5 € / μπίρα',
    shortDesc: 'Αυθεντικό craft beer cellar ντόπιων δίπλα στη Γέφυρα Ελευθερίας (πλευρά Βούδας), με 32 κάνουλες και bar bites.',
    insiderTip: 'Ιδανική στάση 30–40′ στις 15:00 για 1–2 ουγγρικές craft μπίρες & τσιμπολόγημα πριν τα Λουτρά Rudas.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJhY15C1vdQUcRQoBb3Uk9Mpc',
    lat: 47.48470,
    lng: 19.05225
  },
  'rudas-baths': {
    id: 'rudas-baths',
    name: 'Ιαματικά Λουτρά Rudas (Μοναδικό Λουτρό · Σαβ)',
    shortName: 'Λουτρά Rudas',
    category: 'bath',
    dayIds: ['day4'],
    rating: '4,4★',
    reviews: '18K+',
    hours: 'Σαβ 06:00–20:00 (14 Δεκ–6 Ιαν ΜΙΚΤΟ όλη μέρα · +Νυχτερινό 22:00–03:00)',
    priceHint: '15.000–16.000 HUF (~38–41 €) · Καμπίνα +1.000 HUF',
    shortDesc: 'Το μοναδικό (προαιρετικό) λουτρό του ταξιδιού — μεταφέρθηκε Σάββατο (8°–11°C, τελευταία γεμάτη μέρα για να μην ρισκάρετε κρύωμα!): οθωμανικό χαμάμ του 1550 & rooftop πισίνα 36°C πάνω από τον Δούναβη.',
    insiderTip: '14 Δεκ–6 Ιαν είναι ΜΙΚΤΟ όλη μέρα! Αγοράστε μαγιό + υποχρεωτικές σαγιονάρες + πετσέτα την Παρ. σε Decathlon Nyugati / WestEnd (Arena, Oysho, Calzedonia). Anti-κρύωμα: καμπίνα (+1.000 HUF), εσωτερικός θόλος, σκούφος στην ταράτσα αν φυσάει, 100% στέγνωμα μαλλιών & 5′ Uber/λεωφ. 7/8E/110 για ξενοδοχείο!',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJvwc6eUjcQUcRevigwh1jDOM',
    lat: 47.48905,
    lng: 19.04785,
    image: 'images/05-gellert-liberty.jpg'
  },
  'lanchid-sorozo': {
    id: 'lanchid-sorozo',
    name: 'Lánchíd Söröző',
    shortName: 'Lánchíd Söröző',
    category: 'dinner',
    dayIds: ['day2'],
    rating: '4,7★',
    reviews: '5,3K',
    hours: 'Καθημερινά 12:00–23:00 (Κουζίνα έως 22:00)',
    priceHint: 'Αυθεντική Pub-Εστιατόριο Βούδας',
    shortDesc: 'Αυθεντική, ζεστή ξύλινη ουγγρική μπυραρία-εστιατόριο στην άκρη της Γέφυρας Αλυσίδων (Fő u. 4), με χορταστικό γκούλας, κότσι, πάπια, βαρελίσια μπίρα & καλό κρασί.',
    insiderTip: '⭐ Επιλεγμένη Pub για Πέμπτη 17/12 (20:30 · Τηλ. +36 1 214 3144 · προσοχή: η κουζίνα κλείνει 22:00!), επιστροφή πεζή πάνω από τη γέφυρα σε 5′.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Lanchid+Sorozo+Fo+utca+4+Budapest',
    lat: 47.49880,
    lng: 19.03985,
    image: 'images/13-hungarian-bistro.jpg'
  },
  varjuvar: {
    id: 'varjuvar',
    name: 'VakVarjú VarjúVár (Várkert Bazár)',
    shortName: 'VarjúVár (Βούδα)',
    category: 'dinner-alt',
    dayIds: ['day2'],
    rating: '4,8★',
    reviews: '2,8K',
    hours: 'Πεμ 12:00–23:00 (Παρ–Σαβ 00:00)',
    priceHint: 'Ζεστό Ουγγρικό Εστιατόριο (Várkert)',
    shortDesc: 'Άνετο, ζεστό ουγγρικό εστιατόριο στο ιστορικό Várkert Bazár (5′ από τα Λουτρά Rudas), με εξαιρετική παραδοσιακή κουζίνα, κρασί & μπίρα.',
    insiderTip: 'Εξαιρετική εναλλακτική στη Βούδα (6′ πεζή στο ξενοδοχείο από τη Γέφυρα Αλυσίδων) αν θέλετε πιο άνετη σάλα.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=VakVarju+VarjuVar+Ybl+Miklos+ter+4+Budapest',
    lat: 47.49445,
    lng: 19.04225,
    image: 'images/16-modern-restaurant.jpg'
  },
  'madal-alkotmany': {
    id: 'madal-alkotmany',
    name: 'Madal Cafe (Alkotmány u.)',
    shortName: 'Madal Cafe',
    category: 'coffee',
    dayIds: ['day3'],
    rating: '4,5★',
    reviews: '2,0K+',
    hours: '07:30–19:30',
    priceHint: '3,50 €',
    shortDesc: 'Ήρεμο specialty coffee bar δίπλα στο Κοινοβούλιο για γρήγορο πρωινό flat white ή filter coffee.',
    insiderTip: 'Εξαιρετική αφετηρία 30′ την Παρασκευή στις 09:00 πριν κατεβείτε στα Παπούτσια του Δούναβη.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJlZaxhhHcQUcRsFMYuY9rhFY',
    lat: 47.50795,
    lng: 19.04965
  },
  'aran-bakery': {
    id: 'aran-bakery',
    name: 'arán bakery budapest',
    shortName: 'Arán Bakery',
    category: 'coffee',
    dayIds: ['day3'],
    rating: '4,8★',
    reviews: '3,5K',
    hours: '07:30–19:00',
    priceHint: '4–7 €',
    shortDesc: 'Δημοφιλής sourdough φούρνος ιρλανδο-ουγγρικής φιλοσοφίας με αλμυρά brioche, cruel buns & καφέ.',
    insiderTip: 'Υπέροχα χειροποίητα κρουασάν & σάντουιτς για πρωινό στο πόδι.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJu_XpyZ_dQUcRQIsZP18fU4A',
    lat: 47.49795,
    lng: 19.06435
  },
  'shoes-danube': {
    id: 'shoes-danube',
    name: 'Παπούτσια στον Δούναβη',
    shortName: 'Παπούτσια Δούναβη',
    category: 'sight',
    dayIds: ['day3'],
    rating: '4,7★',
    reviews: '70K+',
    hours: '24ωρη πρόσβαση',
    priceHint: 'Δωρεάν',
    shortDesc: 'Το συγκινητικό υπαίθριο μνημείο με τα 60 σιδερένια παπούτσια στην όχθη του Δούναβη (300 μ. νότια του Κοινοβουλίου).',
    insiderTip: 'Περάστε πρωί 09:35 με ησυχία πριν προχωρήσετε στην πλατεία Kossuth.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Shoes+on+the+Danube+Bank+Budapest',
    lat: 47.50388,
    lng: 19.04478,
    image: 'images/06-parliament.jpg'
  },
  parliament: {
    id: 'parliament',
    name: 'Ουγγρικό Κοινοβούλιο',
    shortName: 'Κοινοβούλιο',
    category: 'sight',
    dayIds: ['day3'],
    rating: '4,8★',
    reviews: '150K+',
    hours: 'Ξεναγήσεις 08:00–16:00',
    priceHint: 'Εξωτερικά δωρεάν · Μέσα ~17 € ΕΕ',
    shortDesc: '691 δωμάτια, 40 κιλά χρυσού, μήκος 268 μ., ύψος 96 μ. Το μόνο εσωτερικό αξιοθέατο που αξίζει προκράτηση (jegymester.hu).',
    insiderTip: 'Αν θέλετε εσωτερική ξενάγηση 45′ (Χρυσή Σκάλα, Θόλος & Ιερό Στέμμα), κλείστε εισιτήριο online μέρες πριν.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJPaPURhDcQUcRbg-P_7giITQ',
    lat: 47.50712,
    lng: 19.04567,
    image: 'images/06-parliament.jpg'
  },
  andrassy: {
    id: 'andrassy',
    name: 'Λεωφόρος Andrássy',
    shortName: 'Λ. Andrássy',
    category: 'sight',
    dayIds: ['day3'],
    rating: '4,8★',
    reviews: 'UNESCO',
    hours: '24ωρη πρόσβαση',
    priceHint: 'Δωρεάν περίπατος',
    shortDesc: 'Η αρχοντική λεωφόρος-μνημείο UNESCO από την Όπερα μέχρι την Πλατεία Ηρώων με χριστουγεννιάτικα δέντρα.',
    insiderTip: 'Κάτω από τη λεωφόρο τρέχει το ιστορικό Μετρό M1 (1896) με ξύλινα βαγόνια αντίκες.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Andrassy+Avenue+Budapest',
    lat: 47.50265,
    lng: 19.05835,
    image: 'images/14-heroes-square.jpg'
  },
  opera: {
    id: 'opera',
    name: 'Κρατική Όπερα Ουγγαρίας',
    shortName: 'Κρατική Όπερα',
    category: 'sight',
    dayIds: ['day3'],
    rating: '4,8★',
    reviews: '25K+',
    hours: 'Καθημερινά',
    priceHint: 'Εξωτερικά/φουαγιέ · Μετρό M1 δίπλα',
    shortDesc: 'Νεοαναγεννησιακό στολίδι του 1884 πάνω στη Λεωφόρο Andrássy, με σταθμό του ιστορικού Μετρό M1 ακριβώς μπροστά.',
    insiderTip: 'Αν κουραστείτε στον μεγάλο περίπατο, πάρτε το M1 από Opera έως Hősök tere (4 στάσεις, ~6′).',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hungarian+State+Opera+Budapest',
    lat: 47.50275,
    lng: 19.05825,
    image: 'images/14-heroes-square.jpg'
  },
  'heroes-square': {
    id: 'heroes-square',
    name: 'Πλατεία Ηρώων (Hősök tere)',
    shortName: 'Πλατεία Ηρώων',
    category: 'sight',
    dayIds: ['day3'],
    rating: '4,7★',
    reviews: '75K+',
    hours: '24ωρη πρόσβαση',
    priceHint: 'Δωρεάν',
    shortDesc: 'Επιβλητικό Μνημείο Χιλιετίας στην πύλη του Πάρκου της Πόλης (Városliget).',
    insiderTip: 'Ενώνει τη Λεωφόρο Andrássy με το Κάστρο Vajdahunyad και το μεγάλο παγοδρόμιο.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Heroes%27+Square+Budapest',
    lat: 47.51495,
    lng: 19.07785,
    image: 'images/14-heroes-square.jpg'
  },
  vajdahunyad: {
    id: 'vajdahunyad',
    name: 'Κάστρο Vajdahunyad & Παγοδρόμιο',
    shortName: 'Vajdahunyad & Παγοδρόμιο',
    category: 'sight',
    dayIds: ['day3'],
    rating: '4,7★',
    reviews: '65K+',
    hours: 'Πάρκο 24ωρο · Πάγκοι ημέρας',
    priceHint: 'Περίπατος δωρεάν',
    shortDesc: 'Παραμυθένιο κάστρο που ενώνει 4 αρχιτεκτονικούς ρυθμούς μπροστά στο μεγαλύτερο υπαίθριο παγοδρόμιο της Ευρώπης (1870).',
    insiderTip: 'Στάση 30′ (13:15–13:50) στους πάγκους του πάρκου για ζεστό κρασί ή μπίρα & μεζεδάκι.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Vajdahunyad+Castle+Budapest',
    lat: 47.51555,
    lng: 19.08230,
    image: 'images/07-vajdahunyad.jpg'
  },
  'szechenyi-baths': {
    id: 'szechenyi-baths',
    name: 'Ιαματικά Λουτρά Széchenyi',
    shortName: 'Λουτρά Széchenyi',
    category: 'bath',
    dayIds: [],
    rating: '4,4★',
    reviews: '65K+',
    hours: '07:00–20:00',
    priceHint: '~30–35 € (+4 € καμπίνα)',
    shortDesc: 'Νεομπαρόκ παλάτι του 1913 στο Városliget (αφαιρέθηκε από το πρόγραμμα της Παρ. ώστε να κρατήσουμε ΜΟΝΟ 1 λουτρό το Rudas — στη θέση του μπήκε το Σπίτι Μουσικής).',
    insiderTip: 'Στο πρόγραμμά μας κρατήσαμε μόνο 1 προαιρετικό λουτρό (Σαβ: Rudas). Την Παρασκευή στο Városliget βλέπετε αντ’ αυτού το Σπίτι Ουγγρικής Μουσικής.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Szechenyi+Thermal+Bath+Budapest',
    lat: 47.51865,
    lng: 19.08238,
    image: 'images/08-szechenyi.jpg'
  },
  'drop-shop': {
    id: 'drop-shop',
    name: 'Drop Shop Wine Bar',
    shortName: 'Drop Shop',
    category: 'drink',
    dayIds: ['day3'],
    rating: '4,5★',
    reviews: '1,2K',
    hours: '11:00–23:00',
    priceHint: 'Ποτήρι & πλατό ~10–18 €',
    shortDesc: 'Κομψό, ποιοτικό wine bar ντόπιων κοντά στο Κοινοβούλιο με σπάνιες ετικέτες σε ποτήρι και πλατό τυριών/αλλαντικών.',
    insiderTip: 'Ιδανική 30′ στάση την Παρασκευή απόγευμα μετά το Σπίτι Ουγγρικής Μουσικής & τη διαδρομή με το ιστορικό μετρό M1.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJz-aCnw_cQUcRGdbbMrkn8VI',
    lat: 47.51120,
    lng: 19.04845
  },
  'gozsdu-udvar': {
    id: 'gozsdu-udvar',
    name: 'Gozsdu Udvar',
    shortName: 'Gozsdu Udvar',
    category: 'sight',
    dayIds: ['day3'],
    rating: '4,6★',
    reviews: '28K+',
    hours: 'Ζωηρή όλο το βράδυ',
    priceHint: 'Δωρεάν βόλτα',
    shortDesc: 'Φωταγωγημένη σειρά 7 εσωτερικών αυλών στην καρδιά του 7ου Διαμερίσματος, γεμάτη εορταστικά φώτα, bars & κόσμο.',
    insiderTip: 'Περπατήστε τη στοά γύρω στις 19:00 στον δρόμο προς Kandalló / το βραδινό σας.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gozsdu+Udvar+Budapest',
    lat: 47.49905,
    lng: 19.05895,
    image: 'images/09-gozsdu-udvar.jpg'
  },
  kandallo: {
    id: 'kandallo',
    name: 'Kandalló Craft Beer Pub',
    shortName: 'Kandalló Pub',
    category: 'drink',
    dayIds: ['day3'],
    rating: '4,6★',
    reviews: '4,4K',
    hours: 'Παρ 12:00–02:00',
    priceHint: 'Craft μπίρες & bites 4–9 €',
    shortDesc: 'Πολύ αγαπητή ουγγρική craft beer pub στο 7ο Διαμέρισμα με 16+ κάνουλες, μπέργκερ και τσιμπολόγημα.',
    insiderTip: 'Σταθερά ανοιχτή & κορυφαία επιλογή για 1–2 craft μπίρες πριν το ουγγρικό βραδινό της Παρασκευής.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJlYQ8y2jcQUcRcgZm8ouYW2Q',
    lat: 47.50155,
    lng: 19.06525
  },
  'bors-gastro': {
    id: 'bors-gastro',
    name: 'Bors Gastro Bar',
    shortName: 'Bors Gastro Bar',
    category: 'drink',
    dayIds: ['day3'],
    rating: '4,8★',
    reviews: '7,1K',
    hours: 'Έως 22:00',
    priceHint: '4–6 € / μπαγκέτα',
    shortDesc: 'Μικροσκοπικό, θρυλικό street-food στέκι στην Kazinczy u. για ζεστές gourmet μπαγκέτες στο χέρι & σούπες.',
    insiderTip: 'Αν θέλετε κάτι γρήγορο στο χέρι δίπλα στο Szimpla Kert στις 19:30, το παίρνετε σε 5 λεπτά.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJW_xUr0LcQUcR-feyVQrPtCY',
    lat: 47.49745,
    lng: 19.06265
  },
  'szimpla-kert': {
    id: 'szimpla-kert',
    name: 'Szimpla Kert',
    shortName: 'Szimpla Kert',
    category: 'drink',
    lateNight: true,
    dayIds: ['day3'],
    rating: '4,6★',
    reviews: '48K+',
    hours: 'Δευ–Παρ 15:00–04:00 · Σαβ 12:00–04:00',
    priceHint: 'Ποτό / μπίρα 4–7 €',
    shortDesc: 'Το πρώτο και πιο εμβληματικό ruin bar της Ευρώπης — τουριστικό μεν, αλλά μοναδικό θέαμα για 1 ποτό.',
    insiderTip: 'Ιδανικό είτε για 1 γρήγορη μπίρα στις 19:45 είτε αργά το βράδυ της Παρασκευής μετά το Belvárosi Lugas (ανοιχτό έως 04:00!).',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ5Q3SoELcQUcRpB0x-9NCdyY',
    lat: 47.49695,
    lng: 19.06335
  },
  'belvarosi-lugas': {
    id: 'belvarosi-lugas',
    name: 'Belvárosi Lugas Vendéglő',
    shortName: 'Belvárosi Lugas',
    category: 'dinner',
    dayIds: ['day3'],
    rating: '4,6★',
    reviews: '5,8K',
    hours: 'Καθημερινά 11:30–23:00',
    priceHint: 'Ξύλινη Ουγγρική Ταβέρνα · 6′ από ξενοδοχείο',
    shortDesc: 'Πολύ ζεστή, ξύλινη παραδοσιακή ουγγρική ταβέρνα-εστιατόριο δίπλα στη Βασιλική με αχνιστή σούπα γκούλας, γιγάντιο σνίτσελ, ψητή πάπια, λουκάνικα, βαρελίσια μπίρα & ουγγρικό κρασί.',
    insiderTip: '✓ Επιβεβαιωμένη κράτηση Παρασκευή 18/12 στις 20:00 (2 άτομα · Bajcsy-Zsilinszky út 15 · Τηλ. +36 1 302 5393) — 6′ πεζή επιστροφή στο Mamaison VIBE!',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Belvarosi+Lugas+Restaurant+Bajcsy-Zsilinszky+ut+15+Budapest',
    lat: 47.50155,
    lng: 19.05545,
    image: 'images/13-hungarian-bistro.jpg'
  },
  'paprika-vendeglo': {
    id: 'paprika-vendeglo',
    name: 'Paprika Vendéglő',
    shortName: 'Paprika Vendéglő',
    category: 'dinner-alt',
    dayIds: ['day3'],
    rating: '4,6★',
    reviews: '16K',
    hours: 'Καθημερινά 12:00–23:00',
    priceHint: 'Αυθεντική Ξύλινη Τσάρντα (Πάρκο)',
    shortDesc: 'Θρυλική ρουστίκ ξύλινη ουγγρική τσάρντα δίπλα στο Πάρκο & τα Λουτρά Széchenyi — τεράστιες μερίδες γκούλας σε καζανάκι, ψητό κότσι (csülök), σνίτσελ, λουκάνικα, μπίρα & κρασί.',
    insiderTip: 'Απαραίτητη κράτηση μέρες πριν — φανταστική αν θέλετε να φάτε κοντά στο Πάρκο ή με M1!',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Paprika+Vendeglo+Dozsa+Gyorgy+ut+72+Budapest',
    lat: 47.50965,
    lng: 19.08085,
    image: 'images/13-hungarian-bistro.jpg'
  },
  korhely: {
    id: 'korhely',
    name: 'Korhely Faloda & Daloda',
    shortName: 'Korhely Faloda',
    category: 'dinner-alt',
    dayIds: ['day3'],
    rating: '4,5★',
    reviews: '5,2K',
    hours: 'Καθημερινά 12:00–00:00',
    priceHint: 'Ουγγρική Ταβέρνα-Pub (έως 00:00)',
    shortDesc: 'Ζωντανή, φιλόξενη παραδοσιακή ουγγρική ταβέρνα-pub στη Liszt Ferenc tér με πλούσια σούπα γκούλας, πέρκελτ, σνίτσελ, λουκάνικα, κρέπα Gundel, βαρελίσια μπίρα & κρασί.',
    insiderTip: 'Ανοιχτή έως τα μεσάνυχτα — 6′ από τη Gozsdu & 14′ από το ξενοδοχείο.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Korhely+Faloda+Daloda+Liszt+Ferenc+ter+7+Budapest',
    lat: 47.50410,
    lng: 19.06415,
    image: 'images/13-hungarian-bistro.jpg'
  },
  'stex-haz': {
    id: 'stex-haz',
    name: 'Stex Ház',
    shortName: 'Stex Ház',
    category: 'dinner-alt',
    dayIds: ['day3'],
    rating: '4,6★',
    reviews: '10K',
    hours: 'Παρ–Σαβ 11:30–00:00 (Κυρ–Πεμ 23:00)',
    priceHint: 'Ιστορική Ξύλινη Μπυραρία-Εστιατόριο',
    shortDesc: 'Μεγάλη, ζεστή ιστορική μπυραρία-εστιατόριο της Πέστης με ξύλινο διάκοσμο, θρυλική σούπα γκούλας, τραγανό σνίτσελ & τριπλές παναρισμένες μπριζόλες, πιατέλες κρεατικών, βαρελίσια μπίρα & κρασί.',
    insiderTip: 'Παρασκευή–Σάββατο μένει ανοιχτή έως 00:00 — γνήσια pub-tavern ατμόσφαιρα.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Stex+Haz+Jozsef+korut+55-57+Budapest',
    lat: 47.49020,
    lng: 19.07065,
    image: 'images/13-hungarian-bistro.jpg'
  },
  'norma-bakery': {
    id: 'norma-bakery',
    name: 'Nor/ma Bakery',
    shortName: 'Nor/ma Bakery',
    category: 'coffee',
    dayIds: ['day4'],
    rating: '4,5★',
    reviews: '2,1K',
    hours: 'Σαβ 08:00–18:00',
    priceHint: '4–7 €',
    shortDesc: 'Σκανδιναβικός φούρνος στη διαδρομή προς την Κεντρική Αγορά με φοβερά ρολά κάρδαμου/κανέλας, σάντουιτς & espresso.',
    insiderTip: 'Δοκιμάστε το cardamom bun (kardemummabulle) με ένα flat white στις 09:00 το Σάββατο.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJF5LgxEvdQUcRKryo9iFY0-0',
    lat: 47.49065,
    lng: 19.05835
  },
  fekete: {
    id: 'fekete',
    name: 'Fekete',
    shortName: 'Fekete Café',
    category: 'coffee',
    dayIds: ['day4'],
    rating: '4,4★',
    reviews: '1,9K',
    hours: '08:00–19:00',
    priceHint: '3,50–6 €',
    shortDesc: 'Minimal specialty café κρυμμένο μέσα σε όμορφη εσωτερική αυλή (Múzeum krt.), αγαπημένο στέκι ντόπιων.',
    insiderTip: 'Ιδανική 30′ πρωινή επιλογή αν προτιμάτε εσωτερική αυλή αντί για σκανδιναβικό φούρνο.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ-UU5E0PcQUcRP0iqvvmBTO8',
    lat: 47.49325,
    lng: 19.06045
  },
  'market-hall': {
    id: 'market-hall',
    name: 'Κεντρική Αγορά (Nagyvásárcsarnok)',
    shortName: 'Κεντρική Αγορά',
    category: 'market',
    dayIds: ['day4'],
    rating: '4,5★',
    reviews: '95K+',
    hours: 'Σαβ 06:00–16:00 (Κυρ Κλειστά)',
    priceHint: 'Lángos 5–7 € · Πάπρικα 3–5 €',
    shortDesc: 'Εντυπωσιακή στεγασμένη αγορά του 1897: ισόγειο για πάπρικα Szeged, σαλάμι Pick & Tokaji Aszú, 1ος όροφος για φρέσκο Lángos.',
    insiderTip: 'Πηγαίνετε πρωί Σαββάτου (09:45–11:45) πριν τον συνωστισμό. Κλειστή την Κυριακή.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ98Kx4k_cQUcRzC66ex41jKA',
    lat: 47.48703,
    lng: 19.05852,
    image: 'images/10-market-hall.jpg'
  },
  'liberty-bridge': {
    id: 'liberty-bridge',
    name: 'Γέφυρα Ελευθερίας',
    shortName: 'Γέφυρα Ελευθερίας',
    category: 'sight',
    dayIds: ['day4'],
    rating: '4,8★',
    reviews: '30K+',
    hours: '24ωρη πρόσβαση',
    priceHint: 'Δωρεάν',
    shortDesc: 'Η πράσινη Art Nouveau γέφυρα του 1896 δίπλα στην Κεντρική Αγορά, με το κίτρινο Τραμ 2 να διασχίζει τη βάση της.',
    insiderTip: 'Περπατήστε μέχρι τη μέση για φωτογραφίες προς τον Λόφο Gellért και το Δούναβη.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Liberty+Bridge+Budapest',
    lat: 47.48575,
    lng: 19.05485,
    image: 'images/05-gellert-liberty.jpg'
  },
  'belvarosi-disznotoros': {
    id: 'belvarosi-disznotoros',
    name: 'Belvárosi Disznótoros (Károlyi u.)',
    shortName: 'Belvárosi Disznótoros',
    category: 'drink',
    dayIds: ['day4'],
    rating: '4,4★',
    reviews: '2,0K',
    hours: 'Σαβ 11:00–20:00',
    priceHint: '6–10 €',
    shortDesc: 'Αυθεντικό ουγγρικό όρθιο κρεοπωλείο-μεζεδοπωλείο ντόπιων: τραγανά ψητά, λουκάνικα, πίκλες & μπίρα στον πάγκο.',
    insiderTip: 'Στάση 30′ στις 12:15! Διαλέγετε κομμάτια από τη βιτρίνα, ζυμωτό ψωμί και μουστάρδα — μηδέν τουριστική στημένη ταμπέλα.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJaetu80TcQUcR2xc4_DnilN0',
    lat: 47.49265,
    lng: 19.05675
  },
  'parisi-passage': {
    id: 'parisi-passage',
    name: 'Párisi Passage Café',
    shortName: 'Párisi Passage',
    category: 'coffee',
    dayIds: ['day4'],
    rating: '4,4★',
    reviews: '3,5K+',
    hours: '07:00–23:00',
    priceHint: 'Καφές / Tokaji 6–12 €',
    shortDesc: 'Νεογοτθική/Art Nouveau στοά του 1909 με κρυστάλλινο γυάλινο θόλο που κόβει την ανάσα.',
    insiderTip: 'Πολύ πιο ήρεμη και ποιοτική εναλλακτική από το χάος του New York Café — απολαύστε 30′ ένα καφέ ή Tokaji.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJwxcVFcTdQUcRbgQjKuCiuiI',
    lat: 47.49295,
    lng: 19.05450,
    image: 'images/11-parisi-udvar.jpg'
  },
  'varoshaza-park': {
    id: 'varoshaza-park',
    name: 'Városháza Park',
    shortName: 'Városháza Park',
    category: 'market',
    dayIds: ['day4'],
    rating: '4,5★',
    reviews: '4,2K+',
    hours: 'Έως 10/1 · Παγοδρόμιο 1.200 τ.μ.',
    priceHint: 'Δωρεάν βόλτα',
    shortDesc: 'Χριστουγεννιάτικο πάρκο δίπλα στην Deák tér με 150+ πάγκους, παγωμένο διάδρομο πατινάζ & βραδινές προβολές στο Δημαρχείο.',
    insiderTip: 'Πιο άνετη απογευματινή βόλτα με λιγότερο συνωστισμό από την Vörösmarty.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Varoshaza+Park+Budapest',
    lat: 47.49645,
    lng: 19.05495
  },
  kadarka: {
    id: 'kadarka',
    name: 'Kadarka Wine Bar',
    shortName: 'Kadarka Wine Bar',
    category: 'drink',
    dayIds: ['day4'],
    rating: '4,5★',
    reviews: '1,8K+',
    hours: '16:00–00:00',
    priceHint: 'Ποτήρι κρασί 4–6 €',
    shortDesc: 'Ζεστό, μη-τουριστικό wine bar με τεράστια λίστα ουγγρικών κρασιών σε ποτήρι, ωραία πλατό και φιλικό σέρβις.',
    insiderTip: 'Υπέροχη απογευματινή στάση 30–40′ πριν το αποχαιρετιστήριο δείπνο του Σαββάτου.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJkaD3aGncQUcRoEcntPpnrW8',
    lat: 47.50140,
    lng: 19.06260
  },
  elesztohaz: {
    id: 'elesztohaz',
    name: 'Élesztő kézműves söröző',
    shortName: 'Élesztőház Craft',
    category: 'drink',
    dayIds: ['day4'],
    rating: '4,5★',
    reviews: '6,0K',
    hours: 'Σαβ 15:00–03:00',
    priceHint: '3–5 € / μπίρα',
    shortDesc: 'Το πιο αυθεντικό craft beer ruin bar της Βουδαπέστης (20+ κάνουλες ουγγρικών μικροζυθοποιιών) σε παλιά αυλή.',
    insiderTip: 'Πολύ λιγότερο τουριστικό από το Szimpla — κορυφαίο για craft μπίρα.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJdaeHQ_jcQUcRDfZf9n00S38',
    lat: 47.48400,
    lng: 19.06880
  },
  'high-note': {
    id: 'high-note',
    name: 'High Note SkyBar',
    shortName: 'High Note SkyBar',
    category: 'drink',
    dayIds: ['day4'],
    rating: '4,4★',
    reviews: '3,8K',
    hours: '14:00–00:00',
    priceHint: 'Κοκτέιλ 12–16 € (Κράτηση)',
    shortDesc: 'Εντυπωσιακό rooftop bar δίπλα στον φωτισμένο τρούλο της Βασιλικής του Αγίου Στεφάνου.',
    insiderTip: 'Χρειάζεται κράτηση — φανταστική επιλογή αν θέλετε ένα ξεχωριστό απογευματινό κοκτέιλ με θέα.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJaw_UwGrcQUcR8nlrRDVBFhE',
    lat: 47.50025,
    lng: 19.05315
  },
  'porc-es-prezli': {
    id: 'porc-es-prezli',
    name: 'Pörc & Prézli Étterem',
    shortName: 'Pörc & Prézli',
    category: 'dinner',
    dayIds: ['day4'],
    rating: '4,6★',
    reviews: '4,4K',
    hours: 'Καθημερινά 12:00–23:30',
    priceHint: 'Ζεστό Παραδοσιακό & Κρασί/Μπίρα',
    shortDesc: 'Ζεστό, ατμοσφαιρικό ουγγρικό εστιατόριο δίπλα στην Όπερα (8′ από ξενοδοχείο) με ξύλινη διακόσμηση, πάπια, σνίτσελ, γκούλας, craft μπίρες & ζωντανή μουσική.',
    insiderTip: '✓ Επιβεβαιωμένη κράτηση Σάββατο 19/12 στις 20:30 (2 άτομα · DISH / Google · Lázár u. 1 · Τηλ. +36 70 791 1961) — ζωντανή, φιλόξενη ατμόσφαιρα.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Porc+es+Prezli+Etterem+Lazar+utca+1+Budapest',
    lat: 47.50195,
    lng: 19.05745,
    image: 'images/13-hungarian-bistro.jpg'
  },
  'ket-szerecsen': {
    id: 'ket-szerecsen',
    name: 'Két Szerecsen',
    shortName: 'Két Szerecsen',
    category: 'dinner-alt',
    dayIds: ['day4'],
    rating: '4,6★',
    reviews: '5,8K',
    hours: 'Σαβ έως 23:30',
    priceHint: 'Αυθεντικό Bistro Ντόπιων',
    shortDesc: 'Αγαπημένο παριζιάνικο-ουγγρικό bistro των ντόπιων κοντά στην Andrássy, με σταθερά εξαιρετική κουζίνα, κρασί & μπίρα.',
    insiderTip: 'Ιδανική εναλλακτική για Σάββατο 19/12 στις 21:00–21:30 — φιλόξενο, ποιοτικό, χωρίς τουριστικές υπερβολές.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJt4qHBGzcQUcRkD2LziS0IBs',
    lat: 47.50345,
    lng: 19.05875,
    image: 'images/13-hungarian-bistro.jpg'
  },
  'vakvarju-pest': {
    id: 'vakvarju-pest',
    name: 'VakVarjú Restaurant (Pest)',
    shortName: 'VakVarjú Pest',
    category: 'dinner-alt',
    dayIds: ['day4'],
    rating: '4,6★',
    reviews: '18,8K',
    hours: 'Καθημερινά 11:30–23:30',
    priceHint: 'Ζεστό Εστιατόριο με Πιάνο',
    shortDesc: 'Πολύ ζεστό, φιλόξενο στέκι ντόπιων στην Paulay Ede u. 7 (7′ από ξενοδοχείο) με ζωντανό πιάνο το βράδυ, κλασικές ουγγρικές γεύσεις, κρασί & μπίρα.',
    insiderTip: 'Αγαπημένο εστιατόριο για χαλαρό βραδινό χωρίς επισημότητα.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=VakVarju+Restaurant+Paulay+Ede+utca+7+Budapest',
    lat: 47.50035,
    lng: 19.05635,
    image: 'images/13-hungarian-bistro.jpg'
  },
  spiler: {
    id: 'spiler',
    name: 'Spíler BistroPub (Gozsdu)',
    shortName: 'Spíler BistroPub',
    category: 'dinner-alt',
    lateNight: true,
    dayIds: ['day3', 'day4'],
    rating: '4,5★',
    reviews: '14K',
    hours: 'Καθημερινά 11:30–01:30',
    priceHint: 'Ζωηρό Gastropub (έως 01:30)',
    shortDesc: 'Ζεστό, ζωηρό gastropub στην είσοδο της Gozsdu Udvar με craft μπίρες, ουγγρικά κρασιά, BBQ ribs, burgers & pub πιάτα.',
    insiderTip: 'Εξαιρετικό Παρασκευή ή Σάββατο βράδυ για ποτό, craft μπίρα ή φαγητό αργά (έως 01:30, 8′ από ξενοδοχείο).',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Spiler+BistroPub+Kiraly+utca+13+Budapest',
    lat: 47.49875,
    lng: 19.05865,
    image: 'images/09-gozsdu-udvar.jpg'
  },
  'central-grand-cafe': {
    id: 'central-grand-cafe',
    name: 'Centrál Grand Cafe & Bar',
    shortName: 'Centrál Grand Cafe',
    category: 'coffee',
    dayIds: ['day5'],
    rating: '4,8★',
    reviews: '16,9K',
    hours: 'Κυρ 09:00–22:00',
    priceHint: 'Καφές & γλυκό 8–14 €',
    shortDesc: 'Ιστορικό λογοτεχνικό καφέ από το 1887 με εξαιρετική ζαχαροπλαστική (Dobos / Esterházy), ζωντανή μουσική & ανθρώπινες ουρές.',
    insiderTip: 'Τέλεια στάση 30–40′ την Κυριακή το πρωί στις 09:00 για το αποχαιρετιστήριο καφέ & γλυκό.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJPWTeZUTcQUcRMXCSK_9QR0E',
    lat: 47.49175,
    lng: 19.05755
  },
  dunakorzo: {
    id: 'dunakorzo',
    name: 'Παραποτάμιος Πεζόδρομος Dunakorzó',
    shortName: 'Dunakorzó',
    category: 'sight',
    dayIds: ['day5'],
    rating: '4,8★',
    reviews: 'Πεζόδρομος',
    hours: '24ωρη πρόσβαση',
    priceHint: 'Δωρεάν',
    shortDesc: 'Ο παραλιακός πεζόδρομος της Πέστης με ανεμπόδιστη πρωινή θέα προς το Κάστρο της Βούδας και τη Γέφυρα Αλυσίδων.',
    insiderTip: 'Περάστε από εκεί για ήρεμο αποχαιρετιστήριο περίπατο πριν το check-out των 12:00.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Danube+Promenade+Budapest',
    lat: 47.49450,
    lng: 19.04870,
    image: 'images/01-chain-bridge.jpg'
  },
  'retro-langos': {
    id: 'retro-langos',
    name: 'Retro Lángos Budapest',
    shortName: 'Retró Lángos',
    category: 'market',
    dayIds: ['day5'],
    rating: '4,6★',
    reviews: '22K',
    hours: '11:00–22:00',
    priceHint: '3–6 €',
    shortDesc: 'Το πιο φημισμένο σημείο της πόλης για φρεσκοτηγανισμένο ουγγρικό Lángos (σκόρδο, ξινή κρέμα tejföl & τυρί), 7′ πεζή από το ξενοδοχείο.',
    insiderTip: 'Ιδανική στάση στις 11:00 ακριβώς στο άνοιγμα (χωρίς ουρά) πριν επιστρέψετε στο ξενοδοχείο για check-out & Uber.',
    mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJIZUXVGvcQUcRmGhtnafDysU',
    lat: 47.50230,
    lng: 19.05545,
    image: 'images/15-kurtos-forralt.jpg'
  },
  'hadik-szatyor': {
    id: 'hadik-szatyor',
    name: 'Hadik Kávéház & Szatyor Bár',
    shortName: 'Hadik / Szatyor',
    category: 'coffee',
    dayIds: ['day2'],
    rating: '4,5★',
    reviews: '2,8K',
    hours: 'Κυρ–Τετ 12:00–23:00 · Πεμ–Σαβ 12:00–00:00',
    priceHint: '6–14 € · Ζεστό Καφέ-Μπαρ',
    shortDesc: 'Ζεστό ιστορικό καφέ-μπαρ (1906) & καλλιτεχνικό Szatyor Bár στην Bartók Béla út 36, μόλις 2′ από το KEG sörművház — ιδανική ζεστή στάση την ψυχρή Πέμπτη στη Βούδα.',
    insiderTip: 'Απολαύστε ζεστή σοκολάτα, καφέ, κρασί ή γκούλας στην πιο ζωντανή μποέμ λεωφόρο της Βούδας (κι αν θέλετε μαγιό από νωρίς, το Allee Mall είναι 4′ πεζή!).',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hadik+Kavehaz+Bartok+Bela+ut+36+Budapest',
    lat: 47.47917,
    lng: 19.05111,
    image: 'images/12-new-york-cafe.jpg'
  },
  'varkert-bazar': {
    id: 'varkert-bazar',
    name: 'Várkert Bazár (Κήποι Κάστρου)',
    shortName: 'Várkert Bazár',
    category: 'sight',
    dayIds: ['day2'],
    rating: '4,6★',
    reviews: '10K',
    hours: 'Καθημερινά 06:00–24:00 (Δωρεάν)',
    priceHint: 'Δωρεάν περίπατος',
    shortDesc: 'Νεοαναγεννησιακές στοές, πανοραμικές βεράντες και φωταγωγημένοι κήποι κάτω από το Κάστρο Βούδας, 5′ πεζή βόρεια από το Rudas.',
    insiderTip: 'Μπαίνετε ελεύθερα έως τα μεσάνυχτα — πανέμορφη ρομαντική περατζάδα δίπλα στον Δούναβη πριν πάτε για δείπνο στο Lánchíd Söröző.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Varkert+Bazar+Ybl+Miklos+ter+2-6+Budapest',
    lat: 47.49333,
    lng: 19.04333,
    image: 'images/05-gellert-liberty.jpg'
  },
  'house-of-music': {
    id: 'house-of-music',
    name: 'Σπίτι Ουγγρικής Μουσικής (House of Music)',
    shortName: 'Σπίτι Μουσικής',
    category: 'sight',
    dayIds: ['day3'],
    rating: '4,8★',
    reviews: '12K',
    hours: 'Παρ–Σαβ 10:00–20:00 · Τρι–Πεμ/Κυρ 10:00–18:00',
    priceHint: 'Αίθριο/Καφέ Δωρεάν · Έκθεση ~10 €',
    shortDesc: 'Βραβευμένο αρχιτεκτονικό στολίδι του Sou Fujimoto μέσα στα δέντρα του Városliget, ακριβώς δίπλα στη λίμνη & το Κάστρο Vajdahunyad (αντί για 2ο λουτρό!).',
    insiderTip: 'Μπορείτε να μπείτε ελεύθερα για καφέ κάτω από το τρυπητό στέγαστρο με τις 100 φωτεινές τρύπες ή να δείτε τη διαδραστική έκθεση ήχου με ακουστικά.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=House+of+Music+Hungary+Olof+Palme+setany+3+Budapest',
    lat: 47.51264,
    lng: 19.08186,
    image: 'images/07-vajdahunyad.jpg'
  },
  'blue-fox': {
    id: 'blue-fox',
    name: 'Blue Fox The Bar (Kempinski)',
    shortName: 'Blue Fox Bar',
    category: 'drink',
    lateNight: true,
    dayIds: ['day1', 'day2', 'day4'],
    rating: '4,6★',
    reviews: '579',
    hours: 'Καθημερινά 17:30–01:00',
    priceHint: '14–19 € / κοκτέιλ',
    shortDesc: 'Κομψό, χαλαρό μπαρ στο Kempinski (Erzsébet tér 7–8), μόλις 4′–5′ πεζή από το Mamaison VIBE — ανοιχτό κάθε βράδυ έως 01:00 με DJ/live μουσική.',
    insiderTip: 'Το πιο εύκολο «τελευταίο ποτό» δίπλα στο ξενοδοχείο χωρίς περπάτημα. Παρ DJ & Σαβ λάτιν λάιβ μπάντα · άνετο smart-casual.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Blue+Fox+The+Bar+Erzsebet+ter+7-8+Budapest',
    lat: 47.49713,
    lng: 19.05227,
    image: 'images/16-modern-restaurant.jpg'
  },
  'boutiq-bar': {
    id: 'boutiq-bar',
    name: "Boutiq'Bar (World's Best Bars)",
    shortName: "Boutiq'Bar",
    category: 'drink',
    lateNight: true,
    dayIds: ['day2', 'day3'],
    rating: '4,7★',
    reviews: '1,5K',
    hours: 'Τετ έως 00:00 · Πεμ 18:00–01:00 · Παρ–Σαβ 18:00–02:00',
    priceHint: '11–14 € / κοκτέιλ',
    shortDesc: 'Θρυλικό craft κοκτέιλ μπαρ (Paulay Ede u. 5, Top 50 World Bars) μόλις 3′ από το Belvárosi Lugas & 8′ από το ξενοδοχείο.',
    insiderTip: 'Πέμπτη ανοιχτό έως 01:00, Παρασκευή–Σάββατο έως 02:00! Προσφέρουν ζεστό ποπκόρν & κορυφαία κλασικά/signature κοκτέιλ.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Boutiq+Bar+Paulay+Ede+utca+5+Budapest',
    lat: 47.49965,
    lng: 19.05585,
    image: 'images/09-gozsdu-udvar.jpg'
  },
  'warm-up-bar': {
    id: 'warm-up-bar',
    name: 'Warm Up Cocktail Bar',
    shortName: 'Warm Up Bar',
    category: 'drink',
    lateNight: true,
    dayIds: ['day1', 'day4'],
    rating: '4,8★',
    reviews: '2,6K',
    hours: 'Κυρ–Τετ 18:00–01:00 · Πεμ–Σαβ 18:00–02:00',
    priceHint: '10–13 € / κοκτέιλ',
    shortDesc: 'Ατμοσφαιρικό κοκτέιλ μπαρ χωρίς μενού (Nagy Diófa u. 26, 14′ από ξενοδοχείο) — λες τι ποτό & γεύσεις αγαπάς και σου φτιάχνουν bespoke κοκτέιλ.',
    insiderTip: 'Ανοιχτό ΚΑΙ την Τετάρτη έως 01:00 & Παρ–Σαβ έως 02:00! Πολύ φιλικοί bartenders χωρίς στημένο dress code.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Warm+Up+Cocktail+Bar+Nagy+Diofa+utca+26+Budapest',
    lat: 47.49806,
    lng: 19.06472,
    image: 'images/09-gozsdu-udvar.jpg'
  },
  'hotsy-totsy': {
    id: 'hotsy-totsy',
    name: 'Hotsy Totsy Budapest (Speakeasy)',
    shortName: 'Hotsy Totsy',
    category: 'drink',
    lateNight: true,
    dayIds: ['day2', 'day4'],
    rating: '4,7★',
    reviews: '2,1K',
    hours: 'Κυρ–Τετ έως 00:00 · Πεμ–Σαβ 18:00–02:00',
    priceHint: '11–14 € / κοκτέιλ',
    shortDesc: 'Ζεστό speakeasy 1920s σε τούβλινο υπόγειο (Síp u. 24, 12′ από ξενοδοχείο) κάτω από κουρείο — μόνο καθιστοί επισκέπτες, χαλαρή τζαζ/vintage διάθεση.',
    insiderTip: 'Πέμπτη–Σάββατο ανοιχτό έως 02:00! Τέλεια barrel-aged Negroni, Old Fashioned & ουίσκι.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hotsy+Totsy+Budapest+Sip+utca+24',
    lat: 47.49790,
    lng: 19.06160,
    image: 'images/13-hungarian-bistro.jpg'
  },
  'goodspirit-bar': {
    id: 'goodspirit-bar',
    name: 'GoodSpirit Whisky & Cocktail Bar',
    shortName: 'GoodSpirit Bar',
    category: 'drink',
    lateNight: true,
    dayIds: ['day3'],
    rating: '4,8★',
    reviews: '2,6K',
    hours: 'Δευ–Πεμ έως 00:00 · Παρ–Σαβ 17:00–01:00',
    priceHint: '11–16 € / ποτό',
    shortDesc: 'Κορυφαίο whisky & cocktail lounge (Veres Pálné u. 7, 11′ από ξενοδοχείο) με 500+ ετικέτες ουίσκι, ρούμι, τζιν & κλασικά κοκτέιλ σε ήρεμη, ζεστή σάλα.',
    insiderTip: 'Παρασκευή & Σάββατο ανοιχτό έως 01:00 — ιδανικό αν θέλετε εξαιρετικό ουίσκι ή κοκτέιλ χωρίς δυνατή μουσική.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=GoodSpirit+Whisky+Cocktail+Bar+Veres+Palne+utca+7+Budapest',
    lat: 47.49220,
    lng: 19.05480,
    image: 'images/13-hungarian-bistro.jpg'
  },
  'bar-360': {
    id: 'bar-360',
    name: '360 Bar (Heated Igloos)',
    shortName: '360 Bar',
    category: 'drink',
    lateNight: true,
    dayIds: ['day4'],
    rating: '4,4★',
    reviews: '8,6K',
    hours: 'Κυρ–Τετ έως 00:00 · Πεμ–Σαβ 14:00–02:00',
    priceHint: '12–15 € / ποτό',
    shortDesc: 'Πανοραμικό rooftop μπαρ στην κορυφή του Párisi Nagy Áruház (Andrássy út 39, 5′ από Pörc & Prézli / 14′ από ξενοδοχείο) με θερμαινόμενα γυάλινα ιγκλού τον χειμώνα!',
    insiderTip: 'Πέμπτη–Σάββατο ανοιχτό έως 02:00! Είσοδος rooftop ~1.000 HUF (Πεμ–Κυρ) · υπέροχη νυχτερινή θέα Basilica & Βουδαπέστη.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=360+Bar+Andrassy+ut+39+Budapest',
    lat: 47.50361,
    lng: 19.06139,
    image: 'images/14-heroes-square.jpg'
  },
  kisuzem: {
    id: 'kisuzem',
    name: 'Kisüzem (Artistic Pub & Wine)',
    shortName: 'Kisüzem',
    category: 'drink',
    lateNight: true,
    dayIds: ['day1'],
    rating: '4,4★',
    reviews: '2,3K',
    hours: 'Κυρ–Τετ 12:00–01:00 · Πεμ–Σαβ 12:00–02:00',
    priceHint: '4–9 € / μπίρα-ποτό',
    shortDesc: 'Αγαπημένο στέκι ντόπιων (Kis Diófa u. 2, 14′ από ξενοδοχείο) με χαλαρή μποέμ ατμόσφαιρα, καλές τιμές σε μπίρες, ουγγρικά κρασιά & ουίσκι.',
    insiderTip: 'Ανοιχτό ΚΑΘΕ βράδυ (ακόμα και Τετάρτη) έως 01:00 & Παρ–Σαβ έως 02:00, χωρίς υπερβολές τουριστών.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kisuzem+Kis+Diofa+utca+2+Budapest',
    lat: 47.49980,
    lng: 19.06200,
    image: 'images/09-gozsdu-udvar.jpg'
  },
  'decathlon-nyugati': {
    id: 'decathlon-nyugati',
    name: 'Decathlon Nyugati Tér (Μαγιό & Σαγιονάρες)',
    shortName: 'Decathlon Nyugati',
    category: 'market',
    dayIds: ['day3'],
    rating: '4,3★',
    reviews: '11,5K',
    hours: 'Δευ–Σαβ 09:00–21:00 · Κυρ 10:00–18:00',
    priceHint: 'Μαγιό 10–30 € · Σαγιονάρες 5–10 €',
    shortDesc: 'Μεγάλο κεντρικό sport πολυκατάστημα (Nyugati tér 1–2, 2 στάσεις M3 από ξενοδοχείο / 7′ από Drop Shop) με ολόχρονο τμήμα κολύμβησης: τεράστια ποικιλία ανδρικών & γυναικείων μαγιό, σαγιονάρες & πετσέτες μικροϊνών!',
    insiderTip: 'Τον Δεκέμβριο είναι η Νο1 σίγουρη επιλογή για μαγιό + υποχρεωτικές σαγιονάρες + ελαφριά πετσέτα σε 15′ (πολύ φθηνότερα από τις τιμές των λουτρών!).',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Decathlon+Nyugati+ter+1-2+Budapest',
    lat: 47.51065,
    lng: 19.05625,
    image: 'images/03-fashion-street.jpg'
  },
  'westend-swimwear': {
    id: 'westend-swimwear',
    name: 'WestEnd Mall (Arena · Oysho · Calzedonia · Sports Direct)',
    shortName: 'WestEnd (Arena/Oysho)',
    category: 'market',
    dayIds: ['day3'],
    rating: '4,2★',
    reviews: '63K',
    hours: 'Δευ–Σαβ 10:00–20:00/21:00 · Κυρ 10:00–18:00',
    priceHint: '400 καταστήματα · Μεγάλη ποικιλία',
    shortDesc: 'Ακριβώς δίπλα στο Decathlon Nyugati (Váci út 1–3, 1′ πεζή!): κατάστημα Arena (0. szint, ολόχρονη ποικιλία μαγιό), Oysho, Calzedonia, Tezenis, Triumph & Sports Direct/Hervis όλα κάτω από την ίδια στέγη.',
    insiderTip: 'Ιδανικό συμπλήρωμα αν θέλετε πιο μοδάτα/στυλάτα γυναικεία ή ανδρικά μαγιό (Arena, Oysho, Calzedonia, Triumph) — μετά επιστρέφετε στο ξενοδοχείο σε 4′ με Μετρό M3!',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Westend+Shopping+Center+Vaci+ut+1-3+Budapest',
    lat: 47.51315,
    lng: 19.05915,
    image: 'images/03-fashion-street.jpg'
  }
};

export const DINNERS = [
  {
    nightId: 'night1',
    dayId: 'day1',
    dayLabel: 'Τετάρτη 16/12',
    title: 'Βραδινό #1 · VígVarjú Étterem (Κράτηση 20:30 ✓)',
    idealTime: '20:30',
    primaryId: 'vigvarju',
    altIds: ['bestia'],
    defaultBooked: true,
    defaultTime: '20:30',
    defaultNote: 'Κράτηση 2 ατόμων ✓',
    note: 'Κρατημένο στις 20:30 ακριβώς στο Vigadó tér μετά την κρουαζιέρα (5′ από ξενοδοχείο) με γκούλας, πάπια, σνίτσελ, κρασί & βαρελίσια μπίρα.'
  },
  {
    nightId: 'night2',
    dayId: 'day2',
    dayLabel: 'Πέμπτη 17/12',
    title: 'Βραδινό #2 · Lánchíd Söröző (Επιλεγμένη Pub Βούδας)',
    idealTime: '20:30',
    primaryId: 'lanchid-sorozo',
    altIds: ['varjuvar'],
    defaultBooked: false,
    defaultTime: '20:30',
    defaultNote: 'Επιλεγμένη Pub — απομένει κράτηση (κουζίνα έως 22:00)',
    note: 'Η αυθεντική, ζεστή ξύλινη ουγγρική μπυραρία-pub στη βάση της Γέφυρας Αλυσίδων (5′ από ξενοδοχείο · Τηλ. +36 1 214 3144) για κότσι, σνίτσελ, γκούλας, λουκάνικα & βαρελίσια μπίρα (προσοχή: η κουζίνα κλείνει στις 22:00)!'
  },
  {
    nightId: 'night3',
    dayId: 'day3',
    dayLabel: 'Παρασκευή 18/12',
    title: 'Βραδινό #3 · Belvárosi Lugas (Κράτηση 20:00 ✓)',
    idealTime: '20:00',
    primaryId: 'belvarosi-lugas',
    altIds: ['paprika-vendeglo', 'korhely', 'stex-haz'],
    defaultBooked: true,
    defaultTime: '20:00',
    defaultNote: 'Επιβεβαιωμένη κράτηση 2 ατόμων 20:00 ✓',
    note: '✓ Επιβεβαιωμένο τραπέζι 2 ατόμων στις 20:00 (Bajcsy-Zsilinszky út 15, 6′ από ξενοδοχείο) — ζεστή ξύλινη ουγγρική ταβέρνα για γκούλας, πάπια, σνίτσελ, λαχανοντολμάδες & Somlói galuska (εναλλακτικά Paprika, Korhely ή Stex Ház).'
  },
  {
    nightId: 'night4',
    dayId: 'day4',
    dayLabel: 'Σάββατο 19/12',
    title: 'Βραδινό #4 · Pörc & Prézli (Κράτηση 20:30 ✓)',
    idealTime: '20:30',
    primaryId: 'porc-es-prezli',
    altIds: ['vakvarju-pest', 'spiler', 'ket-szerecsen'],
    defaultBooked: true,
    defaultTime: '20:30',
    defaultNote: 'Επιβεβαιωμένη κράτηση 2 ατόμων (DISH / Google) ✓',
    note: '✓ Επιβεβαιωμένη κράτηση για Σάββατο 20:30 (Lázár u. 1, 8′ από ξενοδοχείο) — τραγανή πανσέτα (pörc), σνίτσελ, γκούλας, πάπια, craft μπίρες & ζωντανή μουσική!'
  }
];

export const WEATHER_DAYS = [
  {
    dayId: 'day1',
    dateLabel: 'Τετ 16/12',
    icon: '⛅',
    maxC: 7,
    minC: 1,
    rangeText: '5° – 7°C / 0° – 2°C',
    rainProb: '15–20%',
    condition: 'Συννεφιά με ανοίγματα',
    outfit: 'Ζεστό μπουφάν, κασκόλ & γάντια το βράδυ (κρουαζιέρα στον Δούναβη).'
  },
  {
    dayId: 'day2',
    dateLabel: 'Πεμ 17/12',
    icon: '❄️',
    maxC: 4,
    minC: 1,
    rangeText: '3° – 4°C / 1° – 2°C',
    rainProb: '15–20%',
    condition: 'Η πιο ψυχρή μέρα (Βούδα)',
    outfit: 'Ισοθερμικό, σκούφος & γάντια για τον λόφο του Κάστρου & το Gellért.'
  },
  {
    dayId: 'day3',
    dateLabel: 'Παρ 18/12',
    icon: '🌤️',
    maxC: 9,
    minC: 3,
    rangeText: '7° – 9°C / 2° – 5°C',
    rainProb: '10–20%',
    condition: 'Άνοδος θερμοκρασίας & ήλιος',
    outfit: 'Άνετο layering & ζεστό πανωφόρι για τη μεγάλη βόλτα Πέστης.'
  },
  {
    dayId: 'day4',
    dateLabel: 'Σαβ 19/12',
    icon: '⛅',
    maxC: 11,
    minC: 5,
    rangeText: '8° – 11°C / 4° – 6°C',
    rainProb: '15–30%',
    condition: 'Ήπιος καιρός',
    outfit: 'Ελαφρύτερο layering & μικρή ομπρέλα στην τσάντα.'
  },
  {
    dayId: 'day5',
    dateLabel: 'Κυρ 20/12',
    icon: '🌦️',
    maxC: 12,
    minC: 5,
    rangeText: '8° – 12°C / 4° – 7°C',
    rainProb: '35–45%',
    condition: 'Πιθανή βροχή το μεσημέρι',
    outfit: 'Αδιάβροχο μπουφάν & ομπρέλα.'
  }
];

export const DAYS = [
  {
    id: 'day1',
    dateIso: '2026-12-16',
    shortLabel: 'Ημ. 1 · Τετ 16/12',
    chipLabel: 'Η1 · Τετ 16',
    title: 'Άφιξη, Αγορές & Κρουαζιέρα',
    subtitle: 'Κέντρο Πέστης · Δούναβης · 1ο Αργό Δείπνο',
    distanceKm: '~6,5 χλμ.',
    stepsApprox: '~9.200 βήματα',
    weatherSummary: '⛅ 5°–7°C / 0°–2°C',
    routeUrl:
      'https://www.google.com/maps/dir/?api=1&origin=Mamaison+Vibe+Hotel+Downtown+Budapest&destination=Mamaison+Vibe+Hotel+Downtown+Budapest&waypoints=Espresso+Embassy+Budapest%7CVorosmarty+ter+Budapest%7CFashion+Street+Budapest%7CSt.+Stephen%27s+Basilica+Budapest%7CDiVino+Bazilika+Budapest%7CVigado+ter+Budapest%7CVigVarju+Etterem+Budapest&travelmode=walking',
    photos: [
      { src: 'images/02-advent-bazilika.jpg', caption: 'Advent Bazilika — 3D Light Show ανά 30′ από 17:30' },
      { src: 'images/03-fashion-street.jpg', caption: 'Fashion Street & Πλατεία Vörösmarty' },
      { src: 'images/15-kurtos-forralt.jpg', caption: 'Kürtőskalács & ζεστό κρασί Forralt Bor' }
    ],
    stops: [
      {
        id: 'd1-s1',
        time: '12:00 – 13:30',
        duration: 'Uber ~35′',
        category: 'transit',
        title: 'Προσγείωση BUD & Uber → Ξενοδοχείο',
        description: 'Άφιξη με Aegean A3 876 (12:00 τοπική). Μόλις βγείτε, παίρνετε Uber (επίσημη συνεργασία Főtaxi, ~30–40′, ~13.500–16.000 HUF / 34–40 €) πόρτα-πόρτα στο ξενοδοχείο (εναλλακτικά Bolt ή λεωφορείο 100E).',
        tip: 'Αναχώρηση από Αθήνα: Mega Air Parking (Έξοδος Κ1) στις 08:30 με δωρεάν shuttle για ATH · Uber στο BUD (Terminal 2A): Παραγγέλνετε «Uber Taxi» → παίρνετε 6ψήφιο PIN → βγαίνετε στη σήμανση Uber έξω από το Terminal 2A και δίνετε το PIN στο πρώτο κίτρινο ταξί της σειράς! Αφήνετε αποσκευές στη ρεσεψιόν αν δεν είναι έτοιμο το δωμάτιο (check-in 15:00).',
        venues: ['hotel'],
        actionLinks: [{ label: '🚗 Άνοιγμα Uber (BUD → Ξενοδοχείο) ↗', url: UBER_LINKS.arrival, variant: 'uber' }]
      },
      {
        id: 'd1-s2',
        time: '13:45 – 14:20',
        duration: '30′ Καφές',
        category: 'coffee',
        title: 'Πρώτος Specialty Καφές & Σνακ',
        description: 'Σύντομη στάση 30′ στο Espresso Embassy, μόλις 4′ από το ξενοδοχείο, για καφέ Casino Mocca & φρέσκο κρουασάν.',
        tip: 'Αποφεύγουμε καθιστό μεσημεριανό — κρατάμε όρεξη για τα μεζεδάκια στις αγορές & το βραδινό.',
        venues: ['espresso-embassy']
      },
      {
        id: 'd1-s3',
        time: '14:30 – 16:45',
        duration: 'Check-in & Αγορές',
        category: 'market',
        title: 'Check-in & Περίπατος Vörösmarty / Fashion St. / Váci',
        description: 'Παραλαβή δωματίου (15:00), ζεστό ντύσιμο σε στρώσεις & βόλτα στις πρώτες χριστουγεννιάτικες αγορές με μεζεδάκι στο χέρι (Kolbász, Kürtőskalács, Forralt bor).',
        tip: 'Φώτα από τις 16:00! Σε όλους τους πάγκους πληρώνετε ανέπαφα επιλέγοντας πάντα HUF. (Αν περνάτε Fashion St. / Váci, υπάρχει και το Oysho Bécsi u. 5 & Calzedonia έως 21:00 — η κύρια μεγάλη ποικιλία μαγιό σε Decathlon/WestEnd είναι την Παρασκευή!)',
        venues: ['vorosmarty', 'fashion-street', 'vaci-utca']
      },
      {
        id: 'd1-s4',
        time: '17:00 – 18:15',
        duration: '3D Show & 30′ Κρασί',
        category: 'drink',
        title: 'Advent Bazilika (3D Show) & DiVino Wine Bar',
        description: 'Στις 17:30 παρακολουθείτε το 3D Light Show στην πρόσοψη της Βασιλικής Αγίου Στεφάνου και αμέσως μετά 30′ στάση για 1 ποτήρι ουγγρικό κρασί στο DiVino ακριβώς απέναντι.',
        tip: 'Το σόου παίζει κάθε 30 λεπτά από τις 17:30.',
        venues: ['advent-bazilika', 'divino']
      },
      {
        id: 'd1-s5',
        time: '18:30 – 20:00',
        duration: '1ω Κρουαζιέρα',
        category: 'sight',
        title: 'Γέφυρα Αλυσίδων & Βραδινή Κρουαζιέρα Δούναβη',
        description: 'Περίπατος στη φωτισμένη Αλυσιδωτή Γέφυρα και 1ωρη βραδινή κρουαζιέρα από το Vigadó tér κάτω από τις γέφυρες με χρυσό το Κοινοβούλιο.',
        tip: 'Φορέστε κασκόλ & γάντια για το ανοιχτό επάνω κατάστρωμα (έχει ~0–1°C πάνω στο ποτάμι).',
        venues: ['chain-bridge', 'vigado']
      },
      {
        id: 'd1-s6',
        time: '20:30 – 23:00',
        duration: 'Αργό Δείπνο #1',
        category: 'dinner',
        title: 'VígVarjú Étterem (Κράτηση 20:30 ✓)',
        description: 'Κρατημένο τραπέζι 2 ατόμων στις 20:30 ακριβώς στο Vigadó tér μετά την κρουαζιέρα — ζεστό ουγγρικό εστιατόριο (4,7★) για γκούλας, πάπια, σνίτσελ, καλό κρασί & βαρελίσια μπίρα.',
        tip: '✓ Κράτηση 20:30 (2 άτομα). Επιστροφή πεζή στο Mamaison VIBE σε 4–5′.',
        venues: ['vigvarju']
      },
      {
        id: 'd1-s7',
        time: '23:00 – 01:00',
        duration: 'Προαιρετικό Ποτό',
        category: 'drink',
        title: 'Προαιρετικό Ποτό μετά το Δείπνο (Έως 01:00!)',
        description: 'Αν έχετε ακόμη ενέργεια μετά το VígVarjú & την πτήση: 1 τελευταίο ποτό στο Blue Fox The Bar (Kempinski, Erzsébet tér, 3′–5′ από ξενοδοχείο, έως 01:00), στο bespoke Warm Up Cocktail Bar (έως 01:00) ή στο χαλαρό Kisüzem (έως 01:00).',
        tip: 'Προαιρετικό! Το Blue Fox είναι στα 3′–5′ πεζή δίπλα στο Mamaison VIBE — ιδανικό για το 1ο βράδυ.',
        venues: ['blue-fox', 'warm-up-bar', 'kisuzem']
      }
    ]
  },
  {
    id: 'day2',
    dateIso: '2026-12-17',
    shortLabel: 'Ημ. 2 · Πεμ 17/12',
    chipLabel: 'Η2 · Πεμ 17',
    title: 'Κάστρο Βούδας, Gellért & Μποέμ Bartók Béla',
    subtitle: 'Η πλευρά της Βούδας · Craft Μπίρα · 2ο Αργό Δείπνο',
    distanceKm: '~9,5 χλμ.',
    stepsApprox: '~13.300 βήματα',
    weatherSummary: '❄️ 3°–4°C (Πιο ψυχρή)',
    routeUrl:
      'https://www.google.com/maps/dir/?api=1&origin=Mamaison+Vibe+Hotel+Downtown+Budapest&destination=Mamaison+Vibe+Hotel+Downtown+Budapest&waypoints=Artizan+Budapest%7CSzechenyi+Chain+Bridge+Budapest%7CBuda+Castle+Budapest%7CFisherman%27s+Bastion+Budapest%7CBuda+Retesvar+Budapest%7CGarden+of+Philosophers+Budapest%7CKEG+Sormuvhaz+Budapest%7CHadik+Kavehaz+Budapest%7CVarkert+Bazar+Budapest&travelmode=walking',
    photos: [
      { src: 'images/01-chain-bridge.jpg', caption: 'Αλυσιδωτή Γέφυρα & Κάστρο της Βούδας' },
      { src: 'images/04-fishermans-bastion.jpg', caption: 'Προμαχώνας των Ψαράδων & Ναός Ματθία' },
      { src: 'images/05-gellert-liberty.jpg', caption: 'Λόφος Gellért & Γέφυρα Ελευθερίας στο σούρουπο' }
    ],
    stops: [
      {
        id: 'd2-s1',
        time: '09:00 – 09:30',
        duration: '30′ Καφές/Φούρνος',
        category: 'coffee',
        title: 'Artizán Bakery ή Pékműhely (Βούδα)',
        description: 'Γρήγορος specialty καφές & φρέσκο προζυμένιο σάντουιτς ή brioche στον φούρνο Artizán (7′ από ξενοδοχείο) ή περνώντας στη Βούδα στο Pékműhely.',
        tip: 'Ντυθείτε με ισοθερμικό, σκούφο και γάντια — η Πέμπτη είναι η πιο κρύα μέρα.',
        venues: ['artizan', 'pekmuhely']
      },
      {
        id: 'd2-s2',
        time: '09:45 – 12:30',
        duration: 'Περίπατος Βούδας',
        category: 'sight',
        title: 'Γέφυρα Αλυσίδων, Κάστρο, Ναός Ματθία & Προμαχώνας',
        description: 'Πέρασμα πεζή από τη Γέφυρα των Αλυσίδων, ανάβαση στο Κάστρο της Βούδας (από Várkert Bazár ή Sikló), σοκάκια Tárnok/Úri, στέγη Zsolnay του Ματθία & Προμαχώνας Ψαράδων.',
        tip: 'Οι κάτω βεράντες του Προμαχώνα είναι δωρεάν και έχουν το καλύτερο κάδρο προς το Κοινοβούλιο.',
        venues: ['chain-bridge', 'buda-castle', 'matthias-church', 'fishermans-bastion'],
        actionLinks: [{ label: '🚇 BudapestGO (Λεωφ. 16 για Κάστρο) ↗', url: 'budapestgo://launch', variant: 'bkk' }]
      },
      {
        id: 'd2-s3',
        time: '12:30 – 13:00',
        duration: '25–30′ Στάση',
        category: 'coffee',
        title: 'Buda Rétesvár-strudel ή 4minutes cafe',
        description: 'Παραδοσιακό ζεστό στρούντελ & καφές στο Buda Rétesvár-strudel (4,6★) ή εξαιρετικός specialty espresso στο 4minutes cafe (4,8★).',
        tip: 'Επαληθευμένη ανοιχτή αντικατάσταση — χωρίς ουρές!',
        venues: ['buda-retesvar', 'four-minutes']
      },
      {
        id: 'd2-s4',
        time: '13:15 – 14:45',
        duration: 'Πανόραμα',
        category: 'sight',
        title: 'Κήπος των Φιλοσόφων (Λόφος Gellért)',
        description: 'Περίπατος νότια μέσα από το πάρκο Tabán προς τον Κήπο των Φιλοσόφων για πανοραμική θέα σε όλες τις γέφυρες του Δούναβη.',
        tip: 'Μετά τον περίπατο κατηφορίζετε προς την πλευρά της Γέφυρας Ελευθερίας.',
        venues: ['philosophers-garden']
      },
      {
        id: 'd2-s5',
        time: '15:00 – 15:40',
        duration: '30–40′ Craft Μπίρα',
        category: 'drink',
        title: 'KEG sörművház (32 Κάνουλες & Bar Bites)',
        description: '1–2 craft μπίρες & μεζεδάκι στο KEG sörművház (4,7★, 3,4K κριτικές), αυθεντικό στέκι ντόπιων δίπλα στη Γέφυρα Ελευθερίας.',
        tip: 'Δοκιμάστε ουγγρικές μικροζυθοποιίες (π.χ. Mad Scientist / Fehér Nyúl) με ζεστό bar snack.',
        venues: ['keg-sormuvhaz']
      },
      {
        id: 'd2-s6',
        time: '16:00 – 18:30',
        duration: 'Καφέ, Βούδα & Κήποι',
        category: 'sight',
        title: 'Μποέμ Bartók Béla (Hadik / Szatyor) & Φωταγωγημένο Várkert Bazár',
        description: 'Μεταφέραμε το λουτρό στο Σάββατο (πιο ήπιος καιρός 11°C & τελευταία γεμάτη μέρα, για να μην ρισκάρετε κρύωμα!). Την ψυχρή Πέμπτη (3–4°C) ζεσταθείτε στο ιστορικό Hadik Kávéház & Szatyor Bár (Bartók Béla út 36, 2′ από KEG!) και μετά κάντε ρομαντική βόλτα στους φωταγωγημένους κήπους Várkert Bazár (δωρεάν έως 24:00) μέχρι το δείπνο.',
        tip: 'Αν θέλετε να κοιτάξετε μαγιό από νωρίς: το Allee Mall (Intersport, Calzedonia, Women’secret, Triumph — έως 21:00) είναι 4′ πεζή από το Hadik! Αλλιώς η μεγάλη στάση για μαγιό (Decathlon + WestEnd Arena) είναι αύριο Παρασκευή 16:15.',
        venues: ['hadik-szatyor', 'varkert-bazar']
      },
      {
        id: 'd2-s7',
        time: '20:30 – 23:00',
        duration: 'Αργό Δείπνο #2',
        category: 'dinner',
        title: 'Lánchíd Söröző (Επιλεγμένη Pub Βούδας)',
        description: 'Η αυθεντική, ζεστή ξύλινη ουγγρική μπυραρία-pub στη βάση της Γέφυρας Αλυσίδων (4,7★) για χορταστικό γκούλας, τραγανό κότσι, σνίτσελ, λουκάνικα & βαρελίσια μπίρα (εναλλακτικά VakVarjú VarjúVár).',
        tip: 'Κρατήστε για τις 20:30 (Τηλ. +36 1 214 3144 · η κουζίνα κλείνει 22:00 — μην αργήσετε!). Μετά επιστροφή πεζή 5′ πάνω από τη φωτισμένη Γέφυρα Αλυσίδων!',
        venues: ['lanchid-sorozo', 'varjuvar']
      },
      {
        id: 'd2-s8',
        time: '23:00 – 01:00+',
        duration: 'Προαιρετικό Ποτό',
        category: 'drink',
        title: 'Προαιρετικό Ποτό Πέμπτης (Έως 01:00–02:00!)',
        description: 'Επιστρέφοντας από τη Γέφυρα Αλυσίδων: χαλαρό ποτό 5′–12′ πεζή από το ξενοδοχείο στο κομψό Blue Fox The Bar (Kempinski, έως 01:00), στο βραβευμένο Boutiq’Bar (έως 01:00 Πέμπτη) ή στο underground Hotsy Totsy (έως 02:00!).',
        tip: 'Όλα προαιρετικά — αν δεν θέλετε, περνάτε τη Γέφυρα Αλυσίδων σε 5′ κατευθείαν για ύπνο στο Mamaison VIBE.',
        venues: ['boutiq-bar', 'hotsy-totsy', 'blue-fox']
      }
    ]
  },
  {
    id: 'day3',
    dateIso: '2026-12-18',
    shortLabel: 'Ημ. 3 · Παρ 18/12',
    chipLabel: 'Η3 · Παρ 18',
    title: 'Κοινοβούλιο, Πάρκο, Αγορά Μαγιό & 7ο Διαμ.',
    subtitle: 'Κλασική Πέστη · Σπίτι Μουσικής · Decathlon/WestEnd · Δείπνο',
    distanceKm: '~11,0 χλμ.',
    stepsApprox: '~15.500 βήματα',
    weatherSummary: '🌤️ 7°–9°C / 2°–5°C',
    routeUrl:
      'https://www.google.com/maps/dir/?api=1&origin=Mamaison+Vibe+Hotel+Downtown+Budapest&destination=Mamaison+Vibe+Hotel+Downtown+Budapest&waypoints=Madal+Cafe+Alkotmany+Budapest%7CShoes+on+the+Danube+Bank+Budapest%7CHungarian+Parliament+Building+Budapest%7CHungarian+State+Opera+Budapest%7CHeroes%27+Square+Budapest%7CVajdahunyad+Castle+Budapest%7CHouse+of+Music+Hungary+Budapest%7CDecathlon+Nyugati+Ter+Budapest%7CGozsdu+Udvar+Budapest%7CKandallo+Pub+Budapest%7CBelvarosi+Lugas+Restaurant+Budapest&travelmode=walking',
    photos: [
      { src: 'images/06-parliament.jpg', caption: 'Ουγγρικό Κοινοβούλιο στον Δούναβη' },
      { src: 'images/14-heroes-square.jpg', caption: 'Πλατεία Ηρώων & Λεωφόρος Andrássy' },
      { src: 'images/07-vajdahunyad.jpg', caption: 'Κάστρο Vajdahunyad & Παγοδρόμιο Városliget' },
      { src: 'images/13-hungarian-bistro.jpg', caption: 'Belvárosi Lugas — επιβεβαιωμένο δείπνο 20:00 ✓' },
      { src: 'images/09-gozsdu-udvar.jpg', caption: 'Φωταγωγημένη στοά Gozsdu Udvar (7ο Διαμ.)' }
    ],
    stops: [
      {
        id: 'd3-s1',
        time: '09:00 – 09:30',
        duration: '30′ Καφές/Φούρνος',
        category: 'coffee',
        title: 'Madal Cafe ή arán bakery budapest',
        description: 'Specialty καφές δίπλα στο Κοινοβούλιο (Madal Cafe, 4,5★) ή ζεστό sourdough αρτοσκεύασμα στο arán bakery (4,8★).',
        tip: 'Ξεκινάτε τη μεγαλύτερη μέρα περπατήματος (~11 χλμ.) με ιδανικό καιρό (7–9°C).',
        venues: ['madal-alkotmany', 'aran-bakery']
      },
      {
        id: 'd3-s2',
        time: '09:35 – 11:15',
        duration: 'Μνημεία Δούναβη',
        category: 'sight',
        title: 'Παπούτσια στον Δούναβη & Ουγγρικό Κοινοβούλιο',
        description: 'Στάση στα 60 σιδερένια παπούτσια στην όχθη και περιήγηση στο Κοινοβούλιο (εξωτερικά ή εσωτερική ξενάγηση 45′ με προκράτηση).',
        tip: 'Αν θέλετε να μπείτε μέσα (το μόνο εσωτερικό αξιοθέατο), κλείστε από το jegymester.hu.',
        venues: ['shoes-danube', 'parliament']
      },
      {
        id: 'd3-s3',
        time: '11:30 – 13:15',
        duration: 'UNESCO & Πάρκο',
        category: 'sight',
        title: 'Λ. Andrássy, Όπερα, Πλατεία Ηρώων & Vajdahunyad',
        description: 'Στολισμένη Λεωφόρος Andrássy, φουαγιέ Κρατικής Όπερας (προαιρετικά ιστορικό Μετρό M1), Πλατεία Ηρώων, Κάστρο Vajdahunyad & μεγάλο παγοδρόμιο.',
        tip: 'Η γραμμή M1 (1896) κάνει την ανηφόρα της Andrássy παιχνιδάκι αν θέλετε να ξεκουραστείτε.',
        venues: ['andrassy', 'opera', 'heroes-square', 'vajdahunyad'],
        actionLinks: [{ label: '🚇 BudapestGO (Μετρό M1) ↗', url: 'budapestgo://launch', variant: 'bkk' }]
      },
      {
        id: 'd3-s4',
        time: '13:15 – 13:50',
        duration: '30′ Στάση',
        category: 'market',
        title: 'Ζεστό Κρασί, Μπίρα & Μεζεδάκι στο Πάρκο',
        description: 'Σύντομη στάση 30′ στους γιορτινούς πάγκους δίπλα στο Κάστρο Vajdahunyad & το παγοδρόμιο.',
        tip: 'Δοκιμάστε αχνιστό Forralt Bor ή λουκάνικο με θέα τους πατινέρ.',
        venues: ['vajdahunyad']
      },
      {
        id: 'd3-s5',
        time: '14:00 – 16:00',
        duration: 'Μουσική & Κρασί',
        category: 'sight',
        title: 'Σπίτι Ουγγρικής Μουσικής (Városliget) → M1 & Drop Shop Wine Bar',
        description: 'Βόλτα στο βραβευμένο Σπίτι Ουγγρικής Μουσικής (Sou Fujimoto) μέσα στο πάρκο Városliget (ελεύθερη είσοδος σε αίθριο & καφέ ή 10€ η έκθεση) — χωρίς 2ο λουτρό! Μετά επιστροφή με ιστορικό μετρό M1 προς το κέντρο για χαλαρό ποτήρι κρασί & πλατό στο Drop Shop Wine Bar (4,5★).',
        tip: 'Παρ 10:00–20:00 · Δείτε το εντυπωσιακό τρυπητό στέγαστρο στο Városliget, ζεσταθείτε στο καφέ του και γυρίστε άνετα με M1 προς κέντρο.',
        venues: ['house-of-music', 'drop-shop']
      },
      {
        id: 'd3-s5b',
        time: '16:15 – 17:45',
        duration: 'Αγορά Μαγιό (Ποικιλία!)',
        category: 'market',
        title: 'Αγορά Μαγιό & Σαγιονάρες: Decathlon Nyugati & WestEnd (Arena / Oysho / Calzedonia)',
        description: 'Η μεγαλύτερη χειμωνιάτικη ποικιλία μαγιό στη Βουδαπέστη (7′ πεζή από Drop Shop ή M3 στάση Nyugati!): ξεκινήστε από Decathlon Nyugati Tér (09:00–21:00) για ολόχρονο τμήμα κολύμβησης με δεκάδες ανδρικά & γυναικεία μαγιό, υποχρεωτικές σαγιονάρες (5–10 €) & πετσέτες μικροϊνών, και 1′ δίπλα στο WestEnd Mall για Arena (0. szint), Oysho, Calzedonia, Tezenis, Triumph & Sports Direct!',
        tip: 'Τέλειο timing παραμονή του Σαββατιάτικου λουτρού! Μετά παίρνετε Μετρό M3 (μόλις 2 στάσεις = 4′ μέχρι Deák Ferenc tér) για να αφήσετε τις σακούλες στο ξενοδοχείο πριν το 7ο Διαμέρισμα.',
        venues: ['decathlon-nyugati', 'westend-swimwear'],
        actionLinks: [{ label: '🚇 BudapestGO (Μετρό M3 · 2 στάσεις!) ↗', url: 'budapestgo://launch', variant: 'bkk' }]
      },
      {
        id: 'd3-s6',
        time: '18:30 – 19:45',
        duration: 'Μπίρα & 7ο Διαμ.',
        category: 'drink',
        title: 'Gozsdu Udvar, Kandalló Craft Beer / Bors & Szimpla Kert',
        description: 'Βόλτα στη φωταγωγημένη Gozsdu Udvar, 1–2 craft μπίρες στο Kandalló Craft Beer Pub (4,6★) ή gourmet μπαγκέτα στο χέρι από Bors Gastro Bar (4,8★) + 1 ποτό στο Szimpla Kert.',
        tip: 'Δοκιμάστε γρήγορα μια ζεστή μπαγκέτα στο Bors ή 1 μπίρα μέσα στο εντυπωσιακό Szimpla Kert (μετά 10′ περπάτημα προς Belvárosi Lugas για τις 20:00).',
        venues: ['gozsdu-udvar', 'kandallo', 'bors-gastro', 'szimpla-kert']
      },
      {
        id: 'd3-s7',
        time: '20:00 – 22:30',
        duration: 'Αργό Δείπνο #3',
        category: 'dinner',
        title: 'Belvárosi Lugas Vendéglő (Κράτηση 20:00 ✓)',
        description: 'Επιβεβαιωμένο τραπέζι 2 ατόμων στις 20:00 (Bajcsy-Zsilinszky út 15, 6′ από ξενοδοχείο) για αχνιστή σούπα γκούλας, πάπια με κόκκινο λάχανο, τραγανό σνίτσελ, λαχανοντολμάδες, βαρελίσια μπίρα & Somlói galuska.',
        tip: '✓ Επιβεβαιωμένη κράτηση 20:00 (2 άτομα · Τηλ. +36 1 302 5393). Επιστροφή πεζή στο Mamaison VIBE σε 6′!',
        venues: ['belvarosi-lugas', 'paprika-vendeglo', 'korhely', 'stex-haz']
      },
      {
        id: 'd3-s8',
        time: '22:30 – 01:30+',
        duration: 'Προαιρετικό Ποτό',
        category: 'drink',
        title: 'Προαιρετικό Ποτό Παρασκευής (Έως 01:00–04:00!)',
        description: 'Αν έχετε όρεξη μετά το Belvárosi Lugas, διαλέξτε κοκτέιλ μπαρ 3′–10′ πεζή: Boutiq’Bar (3′ από Lugas, έως 02:00), GoodSpirit Whisky & Cocktail Bar (έως 01:00), Spíler BistroPub (έως 01:30) ή Szimpla Kert (έως 04:00).',
        tip: 'Όλα είναι προαιρετικά & ανοιχτά τουλάχιστον ως τις 01:00+ την Παρασκευή — επιστροφή ξενοδοχείο σε 5′–12′ πεζή.',
        venues: ['boutiq-bar', 'goodspirit-bar', 'spiler', 'szimpla-kert']
      }
    ]
  },
  {
    id: 'day4',
    dateIso: '2026-12-19',
    shortLabel: 'Ημ. 4 · Σαβ 19/12',
    chipLabel: 'Η4 · Σαβ 19',
    title: 'Κεντρική Αγορά, Párisi Passage & Λουτρά Rudas (ή Αγορές)',
    subtitle: 'Ήπιος Καιρός (11°C) · Μοναδικό Λουτρό ♨️ · 4ο Αργό Δείπνο',
    distanceKm: '~9,0 χλμ.',
    stepsApprox: '~12.600 βήματα',
    weatherSummary: '⛅ 8°–11°C / 4°–6°C',
    routeUrl:
      'https://www.google.com/maps/dir/?api=1&origin=Mamaison+Vibe+Hotel+Downtown+Budapest&destination=Mamaison+Vibe+Hotel+Downtown+Budapest&waypoints=Norma+Bakery+Kecskemeti+Budapest%7CCentral+Market+Hall+Budapest%7CLiberty+Bridge+Budapest%7CBelvarosi+Disznotoros+Karolyi+Budapest%7CParisi+Passage+Budapest%7CRudas+Baths+Budapest%7CPorc+es+Prezli+Etterem+Budapest&travelmode=walking',
    photos: [
      { src: 'images/10-market-hall.jpg', caption: 'Μεγάλη Κεντρική Αγορά (Σαβ έως 16:00)' },
      { src: 'images/11-parisi-udvar.jpg', caption: 'Κρυστάλλινος θόλος Párisi Passage' },
      { src: 'images/05-gellert-liberty.jpg', caption: 'Λουτρά Rudas (Σαβ · μοναδικό προαιρετικό λουτρό)' },
      { src: 'images/13-hungarian-bistro.jpg', caption: 'Ζεστά ουγγρικά μπιστρό & κρασιά' }
    ],
    stops: [
      {
        id: 'd4-s1',
        time: '09:00 – 09:30',
        duration: '30′ Καφές/Φούρνος',
        category: 'coffee',
        title: 'Nor/ma Bakery ή Fekete',
        description: 'Σκανδιναβικός φούρνος Nor/ma (4,5★, ρολά κάρδαμου & σάντουιτς) ή specialty espresso στην κρυμμένη αυλή του Fekete (4,4★).',
        tip: 'Πάνω στη διαδρομή προς την Κεντρική Αγορά!',
        venues: ['norma-bakery', 'fekete']
      },
      {
        id: 'd4-s2',
        time: '09:45 – 11:45',
        duration: 'Αγορά & Γέφυρα',
        category: 'market',
        title: 'Κεντρική Αγορά & Γέφυρα Ελευθερίας',
        description: 'Στο ισόγειο πάπρικα Szeged, σαλάμι Pick & Tokaji Aszú — στον 1ο όροφο φρέσκο Lángos. Συνέχεια με φωτογραφίες στη Γέφυρα Ελευθερίας.',
        tip: 'Η Αγορά κλείνει στις 16:00 το Σάββατο (Κυριακή κλειστή) — το πρωινό ωράριο είναι ό,τι καλύτερο.',
        venues: ['market-hall', 'liberty-bridge'],
        actionLinks: [{ label: '🚇 BudapestGO (Τραμ 2) ↗', url: 'budapestgo://launch', variant: 'bkk' }]
      },
      {
        id: 'd4-s3',
        time: '12:15 – 12:50',
        duration: '30′ Όρθιο Μεζεδάκι',
        category: 'drink',
        title: 'Belvárosi Disznótoros (Károlyi u.)',
        description: 'Αυθεντικά ουγγρικά ψητά, λουκάνικα, πίκλες & μπίρα όρθιοι στον πάγκο — κλασικό στέκι ντόπιων (4,4★ · 2,0K κριτικές).',
        tip: 'Δείχνετε ό,τι θέλετε από τη βιτρίνα, ζυγίζεται επιτόπου και τρώτε όρθιοι σε 25–30′.',
        venues: ['belvarosi-disznotoros']
      },
      {
        id: 'd4-s4',
        time: '13:15 – 14:00',
        duration: '30′ Αρχιτεκτονική',
        category: 'coffee',
        title: 'Καφές ή Tokaji κάτω από τον θόλο του Párisi Passage',
        description: 'Στάση 30′ στο εντυπωσιακό νεογοτθικό αίθριο Párisi Passage (4,4★) με τον γυάλινο θόλο — χωρίς τις ουρές του New York Café.',
        tip: 'Ένα ποτήρι Tokaji Aszú ή espresso κάτω από τον θόλο είναι εμπειρία.',
        venues: ['parisi-passage']
      },
      {
        id: 'd4-s5',
        time: '14:30 – 17:15',
        duration: 'Μοναδικό Λουτρό ή Plan B',
        category: 'bath',
        title: 'Επιλογή Α: Λουτρά Rudas (Μοναδικό Λουτρό) ♨️ ή Επιλογή Β: Városháza Park & Αγορές',
        description: 'Επιλογή Α (Σάββατο · ο πιο ήπιος καιρός 8°–11°C & τελευταία γεμάτη μέρα, για να μην ρισκάρετε κρύωμα!): περάστε 10′ από ξενοδοχείο να αφήσετε ψώνια & να πάρετε τα μαγιό (ή κατευθείαν 10′ απέναντι από Párisi Passage από τη Γέφυρα Ελισάβετ). Χαλάρωση στο εσωτερικό οθωμανικό χαμάμ Rudas (1550) & την rooftop πισίνα 36°C (Σαβ 06:00–20:00, ΜΙΚΤΟ όλη μέρα). Επιλογή Β (χωρίς μαγιό): χαλαρή βόλτα σε Városháza Park (παγοδρόμιο 1.200 τ.μ.) & Advent Bazilika για τελευταία δώρα.',
        tip: '🛡️ Anti-κρύωμα tips: 1) Πάρτε ιδιωτική καμπίνα (+1.000 HUF) για ζεστό ντύσιμο, 2) Μείνετε κυρίως στις εσωτερικές πισίνες & φορέστε σκούφο στην ταράτσα αν φυσάει, 3) Στεγνώστε 100% τα μαλλιά μέσα & πάρτε 5′ Uber ή λεωφ. 7/8E/110/112 για επιστροφή ξενοδοχείο! Εισιτήριο Σαβ: 15.000–16.000 HUF (tickets.rudasfurdo.hu).',
        venues: ['rudas-baths', 'varoshaza-park', 'advent-bazilika'],
        actionLinks: [{ label: '🚇 BudapestGO (Λεωφ. 7/8E/110 για Rudas) ↗', url: 'budapestgo://launch', variant: 'bkk' }]
      },
      {
        id: 'd4-s6',
        time: '17:30 – 19:00',
        duration: 'Ξεκούραση ή Ποτό',
        category: 'drink',
        title: 'Επιστροφή στα Ζεστά (μετά τα Λουτρά) — ή Kadarka / Élesztőház / High Note',
        description: 'Αν πήγατε Rudas: επιστροφή κατευθείαν στο Mamaison VIBE για ζεστή ξεκούραση (μηδέν ρίσκο κρυώματος πριν το δείπνο!). Αν κάνατε το Plan B χωρίς λουτρά: 1 ποτό σε Kadarka Wine Bar (4,5★), Élesztőház (4,5★) ή High Note SkyBar (4,4★).',
        tip: 'Στις 20:15 φεύγετε ξεκούραστοι πεζή (8′) για το αποχαιρετιστήριο δείπνο στο Pörc & Prézli!',
        venues: ['kadarka', 'elesztohaz', 'high-note']
      },
      {
        id: 'd4-s7',
        time: '20:30 – 23:00',
        duration: 'Αργό Δείπνο #4',
        category: 'dinner',
        title: 'Pörc & Prézli Étterem (Κράτηση 20:30 ✓)',
        description: 'Αποχαιρετιστήριο ζεστό ουγγρικό δείπνο δίπλα στην Όπερα (8′ από ξενοδοχείο) με τραγανό σνίτσελ, πανσέτα pörc, γκούλας, πάπια, craft μπίρες & ζωντανή μουσική (εναλλακτικά VakVarjú Pest, Spíler ή Két Szerecsen).',
        tip: '✓ Επιβεβαιωμένη κράτηση Σάββατο 20:30 (2 άτομα · Lázár u. 1 · Τηλ. +36 70 791 1961). Επιστροφή πεζή 8′ στο ξενοδοχείο!',
        venues: ['porc-es-prezli', 'vakvarju-pest', 'spiler', 'ket-szerecsen']
      },
      {
        id: 'd4-s8',
        time: '23:00 – 02:00',
        duration: 'Τελευταίο Ποτό',
        category: 'drink',
        title: 'Προαιρετικό Αποχαιρετιστήριο Ποτό Σαββάτου (Έως 01:00–02:00!)',
        description: 'Μόλις 5′ από το Pörc & Prézli: θερμαινόμενα γυάλινα igloos με 360° θέα στο 360 Bar (Σαβ έως 02:00) · ή 5′ από ξενοδοχείο στο Blue Fox The Bar με live μπάντα Σαββάτου (έως 01:00) · ή custom cocktails στο Warm Up Bar (έως 02:00) & speakeasy Hotsy Totsy (έως 02:00).',
        tip: 'Εξαιρετικός επίλογος τελευταίου βραδιού — όλα σε 5–14′ περπάτημα από το Mamaison VIBE!',
        venues: ['bar-360', 'blue-fox', 'warm-up-bar', 'hotsy-totsy']
      }
    ]
  },
  {
    id: 'day5',
    dateIso: '2026-12-20',
    shortLabel: 'Ημ. 5 · Κυρ 20/12',
    chipLabel: 'Η5 · Κυρ 20',
    title: 'Κυριακάτικο Πρωινό, Lángos & Πτήση',
    subtitle: 'Centrál Grand Café · Lángos · Uber για BUD (~3ω πριν)',
    distanceKm: '~4,0 χλμ.',
    stepsApprox: '~5.600 βήματα',
    weatherSummary: '🌦️ 8°–12°C (Πιθανή βροχή)',
    routeUrl:
      'https://www.google.com/maps/dir/?api=1&origin=Mamaison+Vibe+Hotel+Downtown+Budapest&destination=Mamaison+Vibe+Hotel+Downtown+Budapest&waypoints=Central+Grand+Cafe+Budapest%7CSt.+Stephen%27s+Basilica+Budapest%7CRetro+Langos+Budapest&travelmode=walking',
    photos: [
      { src: 'images/02-advent-bazilika.jpg', caption: 'Πρωινή ηρεμία στη Βασιλική Αγίου Στεφάνου' },
      { src: 'images/15-kurtos-forralt.jpg', caption: 'Τελευταίο φρέσκο Lángos πριν το αεροδρόμιο' }
    ],
    stops: [
      {
        id: 'd5-s1',
        time: '09:00 – 09:40',
        duration: '30–40′ Καφές/Γλυκό',
        category: 'coffee',
        title: 'Centrál Grand Cafe & Bar ή espresso embassy',
        description: 'Αυτοκρατορικός πρωινός καφές & γλυκό στο ιστορικό Centrál Grand Cafe (4,8★ · 16,9K) ή specialty καφές ξανά στο espresso embassy.',
        tip: 'Φορέστε αδιάβροχο & έχετε ομπρέλα — 35–45% πιθανότητα βροχής γύρω στο μεσημέρι.',
        venues: ['central-grand-cafe', 'espresso-embassy']
      },
      {
        id: 'd5-s2',
        time: '09:45 – 10:55',
        duration: 'Πρωινή Βόλτα',
        category: 'sight',
        title: 'Βασιλική Αγίου Στεφάνου & Πεζόδρομος Dunakorzó',
        description: 'Ήρεμη κυριακάτικη βόλτα γύρω από τη Βασιλική και κατά μήκος του παραποτάμιου Dunakorzó με θέα το Κάστρο Βούδας.',
        tip: 'Τελευταία ψώνια/αναμνηστικά πριν περάσετε για φρέσκο Lángos στις 11:00.',
        venues: ['advent-bazilika', 'dunakorzo']
      },
      {
        id: 'd5-s3',
        time: '11:00 – 11:35',
        duration: '30′ Σνακ',
        category: 'market',
        title: 'Φρέσκο Lángos στο Retro Lángos Budapest',
        description: 'Αποχαιρετιστήριο Lángos με σκόρδο, ξινή κρέμα & τυρί ακριβώς στο άνοιγμα (11:00, χωρίς καθόλου ουρά) στο Retro Lángos (4,6★ · 22K), 7′ πεζή από το ξενοδοχείο.',
        tip: 'Πολύ χορταστικό & γρήγορο πριν γυρίσετε με άνεση στο ξενοδοχείο.',
        venues: ['retro-langos']
      },
      {
        id: 'd5-s4',
        time: '11:45 – 12:15',
        duration: 'Check-out',
        category: 'transit',
        title: 'Check-out από Mamaison VIBE Hotel & Κλήση Uber',
        description: 'Άνετο check-out έως 12:00 (εξόφληση τυχόν τοπικού φόρου σε EUR), χαλαρό τσεκ αποσκευών/εγγράφων στο lobby και παραγγελία Uber στις 12:15–12:20 ακριβώς έξω από τη Mérleg utca 4.',
        tip: 'Έχετε έτοιμα τα ψηφιακά boarding passes στο Ryanair App και power banks κάτω από το κάθισμα.',
        venues: ['hotel']
      },
      {
        id: 'd5-s5',
        time: '12:20 – 13:05',
        duration: 'Uber ~35–40′',
        category: 'transit',
        title: 'Uber → Αεροδρόμιο BUD (Άφιξη ~3 ώρες πριν!)',
        description: 'Πόρτα-πόρτα Uber (~13.500–16.000 HUF / 34–40 €). Άφιξη στο BUD ~13:00–13:10 (~3 ολόκληρες ώρες πριν τη Ryanair FR 1243 στις 16:05) για απόλυτη άνεση σε έλεγχο ασφαλείας, καφέ/σνακ στο SkyCourt & χαλαρό περπάτημα στην πύλη.',
        tip: 'Πτήση Ryanair FR 1243 στις 16:05 (Θέσεις 31A & 31B, πύλη κλείνει 15:35). Tip BUD: με χειραποσκευές & online check-in περάστε από τον έλεγχο ασφαλείας του Terminal 2A (συνήθως πιο γρήγορος) — οδηγεί στο ίδιο SkyCourt! · Στην άφιξη Αθήνα (19:05): αίτημα shuttle από το ParkAround app ή τηλ. 6986984060 (Mega Air Parking, 35 € στο ταμείο).',
        venues: [],
        actionLinks: [{ label: '🚗 Άνοιγμα Uber (Ξενοδοχείο → BUD) ↗', url: UBER_LINKS.return, variant: 'uber' }]
      }
    ]
  }
];

export const SIGHTS_HISTORY = [
  {
    id: 'sh-chain',
    title: 'Αλυσιδωτή Γέφυρα Széchenyi & Dunakorzó (1849)',
    badge: '2′ από ξενοδοχείο',
    visitTime: '20–30′ περίπατος',
    bookingBadge: 'Δωρεάν (24ωρο)',
    image: 'images/01-chain-bridge.jpg',
    venueId: 'chain-bridge',
    venueIds: ['chain-bridge', 'dunakorzo'],
    summary: 'Η πρώτη μόνιμη γέφυρα που ένωσε τη λοφώδη Βούδα με την επίπεδη Πέστη — σχεδόν στην πόρτα του ξενοδοχείου σας.',
    story: [
      'Μέχρι τα μέσα του 19ου αιώνα, η Βούδα και η Πέστη ενώνονταν μόνο με πλωτές ξύλινες γέφυρες που διαλύονταν κάθε χειμώνα από τους πάγους. Ο κόμης István Széchenyi («ο μεγαλύτερος Ούγγρος») πρωτοστάτησε στην κατασκευή της μετά από ένα προσωπικό δράμα: το 1820 δεν μπόρεσε να περάσει τον παγωμένο Δούναβη επί μία εβδομάδα για να προλάβει την κηδεία του πατέρα του.',
      'Ανακατασκευάστηκε πιστά μετά τους βομβαρδισμούς του Β’ Παγκοσμίου Πολέμου (1949) και ανακαινίστηκε πλήρως το 2023. Ο παραποτάμιος πεζόδρομος Dunakorzó από τη μεριά της Πέστης σάς δίνει το πιο κλασικό νυχτερινό κάδρο προς το φωτισμένο Κάστρο της Βούδας.'
    ],
    highlights: 'Ψάξτε τα 4 πέτρινα λιοντάρια στις βάσεις (ο μύθος λέει πως δεν έχουν γλώσσες — στην πραγματικότητα δεν φαίνονται από κάτω) και το μικρό μπρούτζινο άγαλμα «Kiskirálylány» (Μικρή Πριγκίπισσα) στα κάγκελα του Dunakorzó.',
    bookingDetail: 'Δεν απαιτείται κανένα εισιτήριο. Περνάτε ελεύθερα με τα πόδια 24/7 — ιδανική βραδινή επιστροφή 5′ από τη Βούδα προς το Mamaison VIBE.'
  },
  {
    id: 'sh-basilica',
    title: 'Βασιλική Αγίου Στεφάνου & Advent Bazilika',
    badge: 'Ύψος 96 μ. · 4′ από ξενοδοχείο',
    visitTime: '30–45′ (αγορά + show)',
    bookingBadge: 'Αγορά δωρεάν · Θόλος ~6–12 €',
    image: 'images/02-advent-bazilika.jpg',
    venueId: 'advent-bazilika',
    venueIds: ['advent-bazilika'],
    summary: 'Το πνευματικό κέντρο της Πέστης και η πλατεία της καλύτερης χριστουγεννιάτικης αγοράς της Ευρώπης, μόλις 4′ από το ξενοδοχείο.',
    story: [
      'Χρειάστηκαν 54 χρόνια κατασκευής (1851–1905) και 3 αρχιτέκτονες — ο αρχικός τρούλος κατέρρευσε το 1868 εξαιτίας κακοτεχνιών, πριν αναλάβει ο σπουδαίος Miklós Ybl. Το τελικό ύψος των 96 μέτρων είναι ακριβώς ίδιο με τον τρούλο του Κοινοβουλίου: οι Ούγγροι συμβόλισαν έτσι την ισορροπία Εκκλησίας και Πολιτείας, αλλά και το έτος 896 μ.Χ. (εγκατάσταση των Μαγυάρων στη λεκάνη των Καρπαθίων).',
      'Στο εσωτερικό φυλάσσεται η «Αγία Δεξιά» (Szent Jobb), το μουμιοποιημένο δεξί χέρι του πρώτου βασιλιά της Ουγγαρίας, Αγίου Στεφάνου.'
    ],
    highlights: 'Κάθε απόγευμα μετά τη δύση (από ~17:30, ανά 30′) προβάλλεται θεαματικό 3D Light Show στην πρόσοψη, ενώ στο κέντρο της πλατείας στήνεται το μεγάλο χριστουγεννιάτικο δέντρο και παγοδρόμιο.',
    bookingDetail: 'Η αγορά και το 3D show είναι εντελώς δωρεάν. Μόνο αν θέλετε να μπείτε στον ναό ή να ανεβείτε με το ασανσέρ στον πανοραμικό τρούλο χρειάζεται εισιτήριο από το ταμείο απέναντι.'
  },
  {
    id: 'sh-vigado-cruise',
    title: 'Κρουαζιέρα στον Δούναβη (Vigadó tér)',
    badge: 'Εμβληματικό Βραδινό Highlight',
    visitTime: '60–70′ στο ποτάμι',
    bookingBadge: 'Συνιστάται online 1–2 μέρες πριν (~13–25 €)',
    image: 'images/06-parliament.jpg',
    venueId: 'vigado',
    venueIds: ['vigado'],
    summary: 'Η μία ώρα που βλέπετε τη Βουδαπέστη να λάμπει σαν χρυσό κόσμημα κάτω από τις 6 φωτισμένες γέφυρες — το απόλυτο highlight του πρώτου βραδιού.',
    story: [
      'Τα νερά του Δούναβη χωρίζουν όχι απλώς δύο παλιές πόλεις, αλλά δύο κόσμους: από τη μία η αριστοκρατική, λοφώδης Βούδα με το Κάστρο και το Άγαλμα της Ελευθερίας, κι από την άλλη η μνημειακή όχθη της Πέστης με το Κοινοβούλιο να καθρεφτίζεται στο νερό.',
      'Τον Δεκέμβριο τα φώτα ανάβουν από τις 16:00, πράγμα που σημαίνει ότι μια κρουαζιέρα 18:30–19:30 σας βάζει κατευθείαν στο κλίμα πριν από το δείπνο σας στο VígVarjú (ακριβώς στο Vigadó tér).'
    ],
    highlights: 'Ντυθείτε ζεστά για να βγείτε 10–15′ στο ανοιχτό κατάστρωμα όταν το σκάφος περνά ακριβώς μπροστά από το Κοινοβούλιο (εκεί κάνει αναστροφή). Τις υπόλοιπες στιγμές καθίστε μέσα στη θερμαινόμενη γυάλινη καμπίνα με ποτό.',
    bookingDetail: 'Κλείστε 1–2 μέρες πριν απλή 1ωρη sightseeing cruise (π.χ. Legenda / Silverline / MAHART από Vigadó tér, ~13–25 € με welcome drink). Παραλείψτε τις 2,5ωρες "dinner cruises": έχετε πολύ καλύτερο φαγητό ακριβώς δίπλα στο VígVarjú στις 20:30!'
  },
  {
    id: 'sh-xmas-markets',
    title: 'Χριστουγεννιάτικες Αγορές (Vörösmarty & Fashion St.)',
    badge: 'Καρδιά της Πόλης · 5′ βάση',
    visitTime: '45–90′ βόλτα',
    bookingBadge: 'Δωρεάν είσοδος · Κάρτα παντού',
    image: 'images/03-fashion-street.jpg',
    venueId: 'vorosmarty',
    venueIds: ['vorosmarty', 'fashion-street', 'vaci-utca', 'varoshaza-park'],
    summary: 'Ξύλινα σαλέ με χειροποίητα στολίδια, μυρωδιά κανέλας από kürtőskalács και ζεστό κρασί (forralt bor) στις πιο στολισμένες πλατείες της Πέστης.',
    story: [
      'Η πλατεία Vörösmarty φιλοξενεί την παλαιότερη μεγάλη χριστουγεννιάτικη αγορά της Βουδαπέστης (από το 1998) — ακριβώς έξω από το ιστορικό ζαχαροπλαστείο Gerbeaud. Δίπλα της, η Fashion Street (Deák Ferenc utca) στολίζεται με θεαματικά φωτεινά τόξα από άκρη σε άκρη.',
      'Μερικά βήματα πιο κάτω, η κεντρική πεζοδρομημένη Váci utca σφύζει από ζωή, ενώ το Városháza Park φέρνει μια πιο χαλαρή, τοπική αγορά με μεγάλο παγοδρόμιο.'
    ],
    highlights: 'Αναζητήστε αυθεντικά ξύλινα/κεραμικά στολίδια, φρεσκοψημένη «καμινάδα» (Kürtőskalács με κανέλα ή καρύδι) στα κάρβουνα και λουκάνικα kolbász.',
    bookingDetail: 'Είσοδος ελεύθερη, ανοιχτά συνήθως 11:00–21:00 (Παρ–Σαβ έως 22:00). Όλοι οι πάγκοι δέχονται κάρτα — επιλέγετε πάντα χρέωση σε HUF.'
  },
  {
    id: 'sh-buda-castle',
    title: 'Κάστρο της Βούδας & Σοκάκια Tárnok / Úri',
    badge: 'UNESCO · Ιστορική Ακρόπολη',
    visitTime: '1,5–2 ώρες περίπατος',
    bookingBadge: 'Εξωτερικά & σοκάκια δωρεάν',
    image: 'images/01-chain-bridge.jpg',
    venueId: 'buda-castle',
    venueIds: ['buda-castle'],
    summary: 'Ο βραχώδης λόφος πάνω από τον Δούναβη όπου χτυπούσε η βασιλική καρδιά της Ουγγαρίας από τον 13ο αιώνα — με μεσαιωνικά σοκάκια χωρίς αυτοκίνητα.',
    story: [
      'Μετά την καταστροφική μογγολική εισβολή του 1241, ο βασιλιάς Béla IV μετέφερε την πρωτεύουσα στον απόκρημνο ασβεστολιθικό λόφο της Βούδας για φυσική προστασία. Εδώ γνώρισε τη χρυσή Αναγέννηση επί Ματθία Κορβίνου, έγινε οθωμανικό φρούριο για 145 χρόνια (1541–1686) και κατόπιν μεγαλοπρεπές ανάκτορο των Αψβούργων.',
      'Στα σοκάκια Tárnok και Úri utca πίσω από το ανάκτορο, τα μπαρόκ και γοτθικά σπιτάκια διασώζουν παλιές θολωτές στοές (kapualj) με καθιστά γοτθικά τόξα ενσωματωμένα στους τοίχους.'
    ],
    highlights: 'Προσέξτε την περίτεχνη Κρήνη του Βασιλιά Ματθία (αναπαριστά κυνήγι ελαφιών) στον κήπο του ανακτόρου και το ιστορικό ασανσέρ/σκάλες του Várkert Bazár.',
    bookingDetail: 'Οι εξωτερικοί περίβολοι, οι κήποι και όλη η παλιά πόλη είναι 100% δωρεάν. Αποφύγετε την ουρά του ακριβού τελεφερίκ Sikló — το Λεωφορείο 16 (μέσω BudapestGO) ή τα κυλιόμενα ασανσέρ από Várkert Bazár ανεβαίνουν σε 3 λεπτά!'
  },
  {
    id: 'sh-bastion',
    title: 'Προμαχώνας των Ψαράδων & Ναός του Ματθία',
    badge: 'Βούδα · 4,8★',
    visitTime: '45–60′',
    bookingBadge: 'Κάτω βεράντες δωρεάν',
    image: 'images/04-fishermans-bastion.jpg',
    venueId: 'fishermans-bastion',
    venueIds: ['fishermans-bastion', 'matthias-church'],
    summary: 'Παραμυθένιες λευκές καμάρες με 7 πύργους και η πολύχρωμη κεραμοσκεπή Zsolnay — το πιο φωτογενές σημείο όλης της Βουδαπέστης.',
    story: [
      'Παρότι μοιάζει μεσαιωνικός, ο Προμαχώνας (Halászbástya) χτίστηκε το 1895–1902 για τα 1.000 χρόνια της Ουγγαρίας, πάνω στο σημείο του παλιού τείχους που υπερασπιζόταν η συντεχνία των ψαράδων του Δούναβη. Οι 7 λευκοί κωνικοί πύργοι συμβολίζουν τους 7 Μαγυάρους φυλάρχους που έφεραν τον λαό στην Ευρώπη το 896.',
      'Ακριβώς δίπλα δεσπόζει ο Ναός του Ματθία (1255): στέψη των τελευταίων Αψβούργων (μεταξύ τους ο Φραγκίσκος Ιωσήφ & η αυτοκράτειρα Σίσσυ το 1867), που για 145 χρόνια επί Τουρκοκρατίας είχε μετατραπεί στο κεντρικό τζαμί της Βούδας.'
    ],
    highlights: 'Κοιτάξτε ψηλά τα 250.000 πολύχρωμα εφυαλωμένα κεραμίδια Zsolnay στη στέγη του ναού — αλλάζουν απόχρωση ανάλογα με το φως της μέρας.',
    bookingDetail: 'Τον χειμώνα (και ειδικά νωρίς το πρωί 09:45–11:00) οι κάτω και κεντρικές βεράντες του Προμαχώνα είναι δωρεάν και προσφέρουν ακριβώς το ίδιο κάδρο με τους επάνω πύργους. Εισιτήριο χρειάζεται μόνο αν μπείτε στο εσωτερικό του Ναού του Ματθία (~8–10 €).'
  },
  {
    id: 'sh-gellert-hill',
    title: 'Κήπος των Φιλοσόφων & Λόφος Gellért',
    badge: 'Πανόραμα 6 Γεφυρών',
    visitTime: '45–60′ (ήρεμη βόλτα)',
    bookingBadge: 'Δωρεάν (Πάρκο)',
    image: 'images/05-gellert-liberty.jpg',
    venueId: 'philosophers-garden',
    venueIds: ['philosophers-garden'],
    summary: 'Ένα γαλήνιο, σχεδόν άγνωστο στους μαζικούς τουρίστες πλάτωμα μέσα στο πράσινο, με την πιο καθαρή πανοραμική θέα της πόλης.',
    story: [
      'Ο λόφος πήρε το όνομά του από τον Βενετσιάνο ιεραπόστολο Γεράρδο (Szent Gellért), τον οποίο σύμφωνα με τον θρύλο έριξαν από τον γκρεμό μέσα σε βαρέλι το 1046 παγανιστές επαναστάτες. Στην κορυφή βρίσκεται το Άγαλμα της Ελευθερίας (1947), ορατό σχεδόν από κάθε σημείο της Πέστης.',
      'Λίγο χαμηλότερα, στη βόρεια πλαγιά, ο γλύπτης Nándor Wagner φιλοτέχνησε το γλυπτό σύμπλεγμα του Κήπου των Φιλοσόφων (Ιησούς, Βούδας, Λάο Τσε, Αβραάμ & Ακενατόν σε κύκλο), καλώντας τους πολιτισμούς να μιλήσουν ειρηνικά.'
    ],
    highlights: 'Η κατηφόρα από το Tabán μέσα από τον Κήπο των Φιλοσόφων σάς βγάζει ακριβώς απέναντι από τη λευκή Γέφυρα Ελισάβετ, τη Γέφυρα Αλυσίδων και το Κοινοβούλιο στην ίδια ευθεία.',
    bookingDetail: 'Ανοιχτό 24 ώρες, δωρεάν. Φορέστε καλά παπούτσια με πρόσφυση γιατί τα πλακόστρωτα μονοπάτια τον Δεκέμβριο μπορεί να έχουν υγρασία.'
  },
  {
    id: 'sh-rudas',
    title: 'Ιαματικά Λουτρά Rudas (Το Μοναδικό Προαιρετικό Λουτρό)',
    badge: '14 Δεκ–6 Ιαν: Μικτό Όλη Μέρα!',
    visitTime: '2–2,5 ώρες χαλάρωσης',
    bookingBadge: 'Προαιρετικά Σαβ (15.000–16.000 HUF) — ή Plan B δίπλα',
    image: 'images/05-gellert-liberty.jpg',
    venueId: 'rudas-baths',
    venueIds: ['rudas-baths', 'decathlon-nyugati', 'westend-swimwear'],
    summary: 'Κολύμπι Σάββατο απόγευμα (πιο ήπιος καιρός & τελευταία μέρα, χωρίς ρίσκο κρυώματος!) κάτω από οθωμανικό θόλο 475 ετών & 36°C στην ταράτσα — ή Plan B χωρίς μαγιό.',
    story: [
      'Ενώ τα διάσημα Λουτρά Gellért παραμένουν κλειστά για μεγάλη ανακαίνιση, τα Rudas (1550, επί πασά Σοκολού Μουσταφά) είναι η πιο αυθεντική οθωμανική εμπειρία της Ευρώπης. Πάνω σε 8 λίθινους κίονες στηρίζεται ο θόλος διαμέτρου 10 μέτρων με μικρούς χρωματιστούς φεγγίτες.',
      'Δίπλα στο ιστορικό τμήμα των 6 ιαματικών πισινών (16°C–42°C, εσωτερικό χωρίς αέρα!), η σύγχρονη πτέρυγα προσφέρει τη διάσημη θερμαινόμενη πισίνα ταράτσας 36°C με κάδρο τις γέφυρες. Το βάλαμε Σάββατο (8°–11°C) και τελευταία γεμάτη μέρα ώστε να μην ρισκάρετε κρύωμα μέση-βδομάδας — κι αν δεν θέλετε λουτρό, απολαμβάνετε Városháza Park & τελευταίες αγορές.'
    ],
    highlights: '14 Δεκ–6 Ιαν το Rudas είναι ΜΙΚΤΟ όλη μέρα (Σαβ 06:00–20:00). Anti-κρύωμα: καμπίνα (+1.000 HUF), σκούφος στην ταράτσα αν φυσάει, καλό στέγνωμα μαλλιών μέσα & 5′ Uber/λεωφ. για το ξενοδοχείο!',
    bookingDetail: 'Κλείστε All-in + Cabin (+1.000 HUF) στο tickets.rudasfurdo.hu. Για μεγάλη ποικιλία μαγιό, υποχρεωτικές σαγιονάρες & πετσέτες μικροϊνών (πολύ φθηνότερα από τα λουτρά), πηγαίνετε Παρασκευή 16:15 στο Decathlon Nyugati Tér & δίπλα στο WestEnd (Arena, Oysho, Calzedonia, Sports Direct)!'
  },
  {
    id: 'sh-parliament',
    title: 'Ουγγρικό Κοινοβούλιο & Παπούτσια Δούναβη',
    badge: '691 δωμάτια · 40 κιλά χρυσού',
    visitTime: '30′ απέξω · +45′ μέσα',
    bookingBadge: 'Εσωτερικό ΜΟΝΟ με κράτηση (jegymester.hu)',
    image: 'images/06-parliament.jpg',
    venueId: 'parliament',
    venueIds: ['parliament', 'shoes-danube'],
    summary: 'Το τρίτο μεγαλύτερο κοινοβούλιο του κόσμου (μήκους 268 μ.) σε νεογοτθικό ρυθμό — και 300 μ. δίπλα το πιο συγκλονιστικό μνημείο της όχθης.',
    story: [
      'Σχεδιασμένο από τον Imre Steindl και εγκαινιασμένο στα τέλη του 19ου αιώνα, το Κοινοβούλιο χτίστηκε με αυστηρά ουγγρικά υλικά και 40 κιλά χρυσού 22–23 καρατίων. Ο τρούλος του (96 μ.) φυλάσσει το Ιερό Στέμμα της Ουγγαρίας — με τον χαρακτηριστικό στραβό σταυρό στην κορυφή.',
      'Τριακόσια μέτρα νοτιότερα, στην προκυμαία, 60 ζευγάρια σιδερένια παπούτσια θυμίζουν τα θύματα που εκτελέστηκαν στον παγωμένο Δούναβη τον χειμώνα του 1944–45, αφού αναγκάστηκαν να αφήσουν τα παπούτσια τους στην όχθη.'
    ],
    highlights: 'Περπατήστε από τη βόρεια πλευρά της Kossuth Lajos tér προς τον Δούναβη και κατεβείτε στα σκαλοπάτια δίπλα στο νερό για τα Παπούτσια στον Δούναβη.',
    bookingDetail: 'Η εξωτερική βόλτα (30–40′) είναι ελεύθερη και εντυπωσιακή. Αν θέλετε και την εσωτερική ξενάγηση 45′ (Αίθουσα Στέμματος & Χρυσή Σκάλα), η κράτηση μέρες πριν από jegymester.hu (~17 € με ευρωπαϊκή ταυτότητα/διαβατήριο) είναι υποχρεωτική — εξαντλείται γρήγορα.'
  },
  {
    id: 'sh-andrassy',
    title: 'Λ. Andrássy, Όπερα, Μετρό M1 & Πλατεία Ηρώων',
    badge: 'UNESCO · 1896',
    visitTime: '1,5 ώρα διαδρομή',
    bookingBadge: 'Απλό εισιτήριο 500 HUF για M1',
    image: 'images/14-heroes-square.jpg',
    venueId: 'heroes-square',
    venueIds: ['andrassy', 'opera', 'heroes-square'],
    summary: 'Το «Ηλύσιο Πεδίο» της Βουδαπέστης (Μνημείο UNESCO), κάτω από το οποίο κινείται από το 1896 το αρχαιότερο υπόγειο μετρό της ηπειρωτικής Ευρώπης.',
    story: [
      'Η Λεωφόρος Andrássy συνδέει ευθεία το κέντρο με το Πάρκο της Πόλης: νεοαναγεννησιακά μέγαρα, η Κρατική Όπερα (1884, με ακουστική ισάξια της Σκάλας του Μιλάνου) και στο τέρμα της η μνημειώδης Πλατεία Ηρώων (1896) με τον αρχάγγελο Γαβριήλ στα 36 μ. και τους 7 φυλάρχους.',
      'Από κάτω της τρέχει η κίτρινη γραμμή M1 — κατασκευασμένη το 1896 για να μη χαλάσουν οι ράγες τραμ την αισθητική της λεωφόρου. Οι μικροί λευκοί σταθμοί με τα κεραμικά πλακάκια και τα κοντά κίτρινα βαγόνια θυμίζουν μουσείο εν κινήσει!'
    ],
    highlights: 'Ρίξτε μια γρήγορη ματιά δωρεάν στο χρυσό φουαγιέ εισόδου της Όπερας (αν είναι ανοιχτό) και κατεβείτε για λίγες στάσεις στο ρετρό Μετρό M1.',
    bookingDetail: 'Κανένα εισιτήριο αξιοθέατου — μόνο ένα απλό εισιτήριο BKK (500 HUF μέσω Pay&GO ή BudapestGO) αν πάρετε το M1. Προσοχή: το M1 έχει μόνο σκάλες (χωρίς ασανσέρ).'
  },
  {
    id: 'sh-vajdahunyad',
    title: 'Κάστρο Vajdahunyad, Παγοδρόμιο & Σπίτι Μουσικής (Városliget)',
    badge: 'Πάρκο Πόλης (Városliget)',
    visitTime: '60–90′ βόλτα & μουσείο',
    bookingBadge: 'Κάστρο/Φουαγιέ Δωρεάν · Έκθεση ~10 €',
    image: 'images/07-vajdahunyad.jpg',
    venueId: 'vajdahunyad',
    venueIds: ['vajdahunyad', 'house-of-music'],
    summary: 'Ένα παραμυθένιο κάστρο που χτίστηκε αρχικά από χαρτόνι και ξύλο, το ιστορικό παγοδρόμιο του 1870 και δίπλα του το υπερσύγχρονο Σπίτι της Ουγγρικής Μουσικής.',
    story: [
      'Το 1896, για τους εορτασμούς της Χιλιετίας, ο αρχιτέκτονας Ignác Alpár έχτισε στο Πάρκο Πόλης ένα «δείγμα» 21 ιστορικών κτιρίων από ολόκληρη την Ουγγαρία (ρομανικό, γοτθικό, αναγεννησιακό και μπαρόκ σε ένα!). Το αγάπησαν τόσο πολύ οι κάτοικοι που το ξαναέχτισαν μόνιμα σε πέτρα.',
      'Μόλις 4′ πεζή μέσα στα δέντρα του πάρκου υψώνεται το νέο στολίδι της Βουδαπέστης: το Σπίτι της Ουγγρικής Μουσικής (Sou Fujimoto), με μια εντυπωσιακή χρυσή διάτρητη στέγη απ’ όπου περνούν κανονικά δέντρα (ενώ πιο δίπλα βρίσκονται και τα ιστορικά Λουτρά Széchenyi, που αφήνουμε εκτός προγράμματος για να μην κάνετε 2ο λουτρό).'
    ],
    highlights: 'Στην αυλή του Vajdahunyad αγγίξτε την μπρούτζινη πένα του κουκουλοφόρου «Anonymus» (λένε πως φέρνει έμπνευση και τύχη!). Στο House of Music μπείτε στο φωτεινό γυάλινο φουαγιέ-καφέ ή ανεβείτε στη διαδραστική έκθεση ήχου (Παρ έως 20:00).',
    bookingDetail: 'Η βόλτα στο Πάρκο, την αυλή του Κάστρου Vajdahunyad και το ισόγειο του House of Music είναι δωρεάν (είσοδος στην έκθεση/Sound Dome επί τόπου ή online στο zenehaza.hu).'
  },
  {
    id: 'sh-market',
    title: 'Μεγάλη Κεντρική Αγορά (1897) & Γέφυρα Ελευθερίας',
    badge: 'Κυριακή Κλειστά!',
    visitTime: '60–90′',
    bookingBadge: 'Δωρεάν είσοδος · Πρωί Σαββάτου ιδανικό',
    image: 'images/10-market-hall.jpg',
    venueId: 'market-hall',
    venueIds: ['market-hall', 'liberty-bridge'],
    summary: 'Ο ναός της ουγγρικής γαστρονομίας κάτω από εντυπωσιακή σιδερένια οροφή με κεραμικά Zsolnay — ακριβώς δίπλα στην πράσινη αρ νουβό Γέφυρα Ελευθερίας.',
    story: [
      'Εγκαινιάστηκε το 1897 πάνω σε σχέδια του Samu Pecz με τη φιλοδοξία να θρέψει τη ραγδαία αναπτυσσόμενη μητρόπολη, αξιοποιώντας ακόμη και εσωτερικό κανάλι για τα φορτηγά πλοία του Δούναβη.',
      'Ακριβώς μπροστά της, η πράσινη Γέφυρα Ελευθερίας (Szabadság híd, 1896) θεωρείται η πιο κομψή αρ νουβό γέφυρα της πόλης, με το σήμα κατατεθέν μυθολογικό πουλί Turul στις κορυφές των πυλώνων και το κίτρινο-φωταγωγημένο Τραμ 2 να γλιστρά δίπλα της.'
    ],
    highlights: 'Ισόγειο: αγοράστε γλυκιά/καυτερή πάπρικα Szeged (σε πάνινα σακουλάκια ή μεταλλικά κουτιά), σαλάμι Pick, πάστα σκόρδου/πάπρικας σε σωληνάριο και γλυκό κρασί Tokaji Aszú. 1ος όροφος: φρέσκο ζεστό Lángos με σκόρδο, ξινή κρέμα & τυρί.',
    bookingDetail: 'Είσοδος ελεύθερη. Σάββατο λειτουργεί 06:00–16:00 (άρα 09:45–11:30 είναι τέλεια). Κυριακή & αργίες ΚΛΕΙΣΤΗ!'
  },
  {
    id: 'sh-parisi',
    title: 'Στοά Párisi Passage (1909) — Κρυστάλλινος Θόλος',
    badge: 'Αρχιτεκτονικό Διαμάντι',
    visitTime: '30′ καφές / ποτό',
    bookingBadge: 'Χωρίς αναμονή (walk-in)',
    image: 'images/11-parisi-udvar.jpg',
    venueId: 'parisi-passage',
    venueIds: ['parisi-passage'],
    summary: 'Ονειρικός κρυστάλλινος θόλος 115 ετών στο κέντρο της Πέστης — όλη η αυτοκρατορική λάμψη χωρίς τις τεράστιες τουριστικές ουρές.',
    story: [
      'Η στοά Párisi Udvar (1909) σχεδιάστηκε ως το πρώτο σύγχρονο «εμπορικό κέντρο» πολυτελείας της Βουδαπέστης — ένας μαγικός συνδυασμός νεογοτθικής, αρ νουβό και μαυριτανικής αρχιτεκτονικής με πάνω από 250.000 κομμάτια κεραμικών Zsolnay και εντυπωσιακό υαλοστάσιο.',
      'Μετά την εκτενή αναστήλωση, το εσωτερικό αίθριο λάμπει όπως στις αρχές του 20ού αιώνα, προσφέροντας ένα γαλήνιο διάλειμμα αρχιτεκτονικής ανάμεσα στις βόλτες του Σαββάτου.'
    ],
    highlights: 'Κοιτάξτε προς τα πάνω το εξάγωνο γυάλινο βιτρό στην οροφή και τα σκαλιστά κεραμικά εξωτικά μοτίβα, ενώ απολαμβάνετε έναν espresso ή ποτήρι Tokaji πολύ πιο ήρεμα από το New York Café.',
    bookingDetail: 'Περνάτε ελεύθερα για 30′ — απόλυτη ανάσα πολυτέλειας μέσα στο Σάββατο, χωρίς καμία ανάγκη κράτησης (μόνο αν θελήσετε τραπέζι φαγητού το βράδυ).'
  },
  {
    id: 'sh-ruin-bars',
    title: '7ο Διαμέρισμα, Gozsdu Udvar & Szimpla Kert',
    badge: 'Ruin Bars & Δημιουργική Πέστη',
    visitTime: '60–90′ απόγευμα/βράδυ',
    bookingBadge: 'Ελεύθερη είσοδος (χωρίς κράτηση)',
    image: 'images/09-gozsdu-udvar.jpg',
    venueId: 'szimpla-kert',
    venueIds: ['szimpla-kert', 'gozsdu-udvar', 'kandallo', 'bors-gastro', 'elesztohaz'],
    summary: 'Πώς ερειπωμένες αυλές του 19ου αιώνα έγιναν τα πιο διάσημα «ruin bars» της Ευρώπης — δίπλα στις 7 φωταγωγημένες στοές του Gozsdu Udvar.',
    story: [
      'Στις αρχές της δεκαετίας του 2000, μια ομάδα νεαρών Ούγγρων έστησε ένα καλοκαιρινό μπαρ στην αυλή μιας ερειπωμένης πολυκατοικίας με έπιπλα από παζάρια και παλιά ποδήλατα: το Szimpla Kert (2002) στη Kazinczy utca έγινε ο ιδρυτής ολόκληρης της σκηνής ruin pubs.',
      'Ακριβώς δίπλα, το Gozsdu Udvar (1901) — έργο του δικηγόρου & φιλανθρώπου Emanoil Gojdu — ενώνει 7 διαδοχικές στοές ανάμεσα στην Király και την Dob utca, που κάθε απόγευμα Δεκεμβρίου μετατρέπονται σε γιορτινό τούνελ με λαμπάκια, αγορές και bars.'
    ],
    highlights: 'Μπείτε στο Szimpla Kert για να δείτε το κομμένο ανατολικογερμανικό αυτοκίνητο Trabant στην αυλή, τις οθόνες-γλυπτά και τους πάνω ορόφους. Αν πεινάσετε στο χέρι, η αχνιστή μπαγκέτα στο Bors Gastro Bar είναι 1′ πιο κάτω!',
    bookingDetail: 'Είσοδος 100% δωρεάν στο Szimpla Kert και τις στοές Gozsdu — καλό είναι να περνάτε γύρω στις 18:30–19:30 πριν σχηματιστεί ουρά στην είσοδο (Παρασκευή βράδυ).'
  },
  {
    id: 'sh-coffeehouses',
    title: 'Η Χρυσή Εποχή των 500 Καφενείων (Centrál Grand Café)',
    badge: 'Από το 1887 · Κουλτούρα Καφέ',
    visitTime: '30–45′',
    bookingBadge: 'Walk-in πρωί (09:00 χωρίς ουρά)',
    image: 'images/12-new-york-cafe.jpg',
    venueId: 'central-grand-cafe',
    venueIds: ['central-grand-cafe', 'espresso-embassy'],
    summary: 'Γύρω στο 1900 η Βουδαπέστη είχε ~500 μεγάλα καφενεία όπου γράφτηκαν ολόκληρες εφημερίδες — και σήμερα ζει ταυτόχρονα στην κορυφή του specialty καφέ.',
    story: [
      'Στην Belle Époque, το καφενείο ήταν το «δεύτερο σπίτι» των συγγραφέων: στο ιστορικό Centrál Kávéház (από το 1887) γεννήθηκε το εμβληματικό λογοτεχνικό περιοδικό Nyugat. Οι ποιητές έπαιρναν έναν φθηνό καφέ με ποτήρι νερό και το γκαρσόνι τούς έφερνε δωρεάν μελάνι, χαρτί και ζεστασιά όλο τον χειμώνα!',
      'Σήμερα αυτή η κουλτούρα συνυπάρχει αρμονικά με κορυφαία third-wave roasteries (Espresso Embassy, Madal, Fekete) που καβουρδίζουν ουγγρικό specialty καφέ Casino Mocca.'
    ],
    highlights: 'Την Κυριακή στις 09:00 το Centrál Grand Café (4,8★ · 16,9K κριτικές) σάς χαρίζει κλασική αυτοκρατορική αίθουσα με βιτρό, μάρμαρο και κρουασάν/Krémes χωρίς τις 45λεπτες ουρές του New York Café.',
    bookingDetail: 'Πρωινός καφές στις 09:00 συνήθως γίνεται walk-in χωρίς κράτηση. Τα μεσημεριανά/βραδινά Σαββατοκύριακου θέλουν κράτηση.'
  },
  {
    id: 'sh-gresham-hotel',
    title: 'Πλατεία Széchenyi, Παλάτι Gresham & Ακαδημία',
    badge: '2′ από το Mamaison VIBE',
    visitTime: '20–30′ βόλτα',
    bookingBadge: 'Δωρεάν (και το λόμπι του Gresham!)',
    image: 'images/01-chain-bridge.jpg',
    venueId: 'hotel',
    venueIds: ['hotel'],
    summary: 'Στα 100 μέτρα από την πόρτα του ξενοδοχείου σας στέκεται το αριστούργημα Art Nouveau του 1906 δίπλα στην Ακαδημία Επιστημών.',
    story: [
      'Ακριβώς στην κεφαλή της Γέφυρας Αλυσίδων (2′ από τη Mérleg utca 4) δεσπόζει το Παλάτι Gresham (1906): χτίστηκε ως έδρα της λονδρέζικης ασφαλιστικής Gresham με λευκά κεραμικά Zsolnay, σιδερένιες πύλες-παγώνια και θρυλικό γυάλινο θόλο.',
      'Δίπλα του στέκει η Ουγγρική Ακαδημία Επιστημών (1865), η οποία ιδρύθηκε όταν ο Κόμης István Széchenyi πρόσφερε αυθόρμητα ολόκληρο το ετήσιο εισόδημα των κτημάτων του σε μια συνεδρίαση του 1825!'
    ],
    highlights: 'Αν και σήμερα στεγάζει το Four Seasons, μπορείτε να μπείτε διακριτικά για 5′ στο κεντρικό λόμπι του Παλατιού Gresham (προσέχοντας τις σιδερένιες πύλες παγωνιών στην είσοδο!) — είναι εντελώς δωρεάν.',
    bookingDetail: 'Ιδανικό για ένα γρήγορο βραδινό πέρασμα κατά την επιστροφή σας στο Mamaison VIBE Hotel.'
  }
];

export const OFFLINE_HANDBOOK = [
  {
    id: 'hb-history',
    category: 'history',
    icon: '📜',
    title: 'Ιστορία & Ψυχή της Βουδαπέστης',
    readTime: '5′ ανάγνωση',
    subtitle: 'Πώς δύο ανόμοιες πόλεις έγιναν μία αυτοκρατορική πρωτεύουσα — και οι 5 λεπτομέρειες που θα βλέπετε παντού γύρω σας.',
    sections: [
      {
        heading: '1. Βούδα + Πέστη + Óbuda: Η Ένωση του 1873',
        paragraphs: [
          'Μέχρι το 1873 η Βουδαπέστη δεν υπήρχε ως μία πόλη: στη δυτική, βραχώδη όχθη στεκόταν η αριστοκρατική, μεσαιωνική Βούδα με το Κάστρο και τα παλάτια της, ενώ απέναντι, στην επίπεδη ανατολική όχθη, έσφυζε η εμπορική Πέστη (συν τη ρωμαϊκή Óbuda βορειότερα).',
          'Η ένωσή τους μετά την Αυστροουγγρική Συμφιλίωση του 1867 πυροδότησε μία από τις πιο ραγδαίες «χρυσές εποχές» στην ευρωπαϊκή αρχιτεκτονική: μέσα σε 40 χρόνια η πόλη απέκτησε το Κοινοβούλιο, τη Λεωφόρο Andrássy, την Όπερα, την Κεντρική Αγορά, τη Μεγάλη Συναγωγή και το πρώτο υπόγειο μετρό της ηπειρωτικής Ευρώπης (1896).'
        ],
        callout: '🔢 Το μυστικό του αριθμού 96: Τόσο η Βασιλική Αγίου Στεφάνου όσο και το Κοινοβούλιο έχουν ύψος ακριβώς 96 μέτρα — τιμώντας το έτος 896 μ.Χ., όταν οι Μαγυάροι έφτασαν στην περιοχή. Με το γιορτινό αποκορύφωμα το 1896 (χίλια χρόνια!), κατασκευάστηκαν μαζί η Πλατεία Ηρώων, το Vajdahunyad, η Γέφυρα Ελευθερίας και το Μετρό M1.'
      },
      {
        heading: '2. Οθωμανοί & Ιαματικά Νερά',
        paragraphs: [
          'Κάτω από το κέντρο της Βουδαπέστης τρέχουν πάνω από 120 ιαματικές πηγές πλούσιες σε ασβέστιο, μαγνήσιο και θείο. Οι Ρωμαίοι έχτισαν τα πρώτα λουτρά (Aquincum), αλλά οι Οθωμανοί (1541–1686) απογείωσαν την κουλτούρα του χαμάμ.',
          'Το λουτρό Rudas (προαιρετικά το Σάββατο) στέκεται ακριβώς από το 1550: μπαίνετε σε θόλο του 16ου αιώνα και 20 μέτρα δίπλα χαλαρώνετε σε μοντέρνα πισίνα 36°C πάνω από τον Δούναβη.'
        ]
      },
      {
        heading: '3. Πόλεμοι, Επανάσταση του 1956 & Η Αναγέννηση των Ruin Bars',
        paragraphs: [
          'Στα τέλη του Β’ Παγκοσμίου Πολέμου όλες οι γέφυρες του Δούναβη ανατινάχθηκαν και το ιστορικό κέντρο χτυπήθηκε σκληρά — αν παρατηρήσετε προσεκτικά, σε παλιές προσόψεις στο 5ο και 7ο Διαμέρισμα σώζονται ακόμη ίχνη από σφαίρες του 1945 και της αντικομμουνιστικής εξέγερσης του Οκτωβρίου 1956.',
          'Από τη δεκαετία του 2000, εγκαταλελειμμένες πολυκατοικίες του 19ου αιώνα με εσωτερικές αυλές γέμισαν με vintage έπιπλα, φωτάκια και craft μπίρες: έτσι γεννήθηκαν τα θρυλικά ruin bars (με πρώτο το Szimpla Kert).'
        ]
      },
      {
        heading: '4. Πέντε λεπτομέρειες που αν προσέξετε θα «διαβάσετε» την πόλη',
        paragraphs: [
          '• Κεραμικά Zsolnay: οι πολύχρωμες ιριδίζουσες στέγες του Ναού Ματθία, της Κεντρικής Αγοράς και της στοάς Párisi Passage κατασκευάστηκαν στο Πετς με μυστική πορσελάνη πυρογρανίτη που αντέχει στον πάγο.\n• Οι κλειστές αυλές (Belső udvar): πολλές βαριές ξύλινες πόρτες πολυκατοικιών κρύβουν από πίσω ανοιχτές εσωτερικές αυλές με σφυρήλατα μπαλκόνια.\n• Η δύση στις 15:53: τον Δεκέμβριο στις 16:00 η πόλη ανάβει ολόκληρη — γι’ αυτό βάλτε τα κάστρα & πάρκα το πρωί και Δούναβη / αγορές / φώτα μετά τις 16:00.'
        ]
      }
    ]
  },
  {
    id: 'hb-bookings',
    category: 'bookings',
    icon: '🎫',
    title: 'Τι Κλείνουμε από Πριν & Πόσος Χρόνος Χρειάζεται',
    readTime: '4′ ανάγνωση',
    subtitle: 'Ο ξεκάθαρος οδηγός προτεραιοτήτων: πού κλείνετε εισιτήριο, πού μπαίνετε ελεύθερα και πόση ώρα να υπολογίζετε σε κάθε στάση.',
    sections: [
      {
        heading: 'Τι αξίζει να κλείσετε ΟΠΩΣΔΗΠΟΤΕ πριν (ή 1–2 μέρες νωρίτερα)',
        paragraphs: [
          'Ο Δεκέμβριος έχει μεγάλες ουρές μόνο σε 3 σημεία: Κοινοβούλιο (εσωτερικό), Ιαματικά Λουτρά (επειδή το Gellért είναι κλειστό το 2026) και δημοφιλή βραδινά εστιατόρια Παρασκευής–Σαββάτου.',
          'Για κρουαζιέρα στον Δούναβη, δεν χρειάζεται να κλείσετε μήνες πριν, αλλά 1–2 μέρες πριν online εξασφαλίζετε σίγουρη θέση για το ιδανικό βραδινό δρομολόγιο (18:30–19:00) χωρίς να στέκεστε στο κρύο στην αποβάθρα Vigadó tér.'
        ],
        callout: '✅ Η Δική σας Κατάσταση: VígVarjú (Τετ 20:30 ✓) · Belvárosi Lugas (Παρ 20:00 ✓) · Pörc & Prézli (Σαβ 20:30 ✓). Απομένουν μόνο Lánchíd Söröző (Πεμ 20:30 · +36 1 214 3144), Κρουαζιέρα Τετάρτης & Λουτρά Rudas (tickets.rudasfurdo.hu).'
      }
    ],
    matrix: [
      {
        item: '🚢 Κρουαζιέρα στον Δούναβη (Vigadó tér)',
        needBooking: 'ΝΑΙ (1–2 μέρες πριν)',
        duration: '60–70′',
        tip: 'Κλείστε 18:30–19:00 με θερμαινόμενη καμπίνα + ανοιχτό κατάστρωμα (~13–25 €). Παραλείψτε κρουαζιέρες με φαγητό.'
      },
      {
        item: '🏛️ Ουγγρικό Κοινοβούλιο (Εσωτερικό vs. Εξωτερικό)',
        needBooking: 'Εσωτερικό: ΝΑΙ (jegymester.hu) · Έξω: Όχι',
        duration: '30′ έξω · +45′ μέσα',
        tip: 'Τα εισιτήρια ~17 € (με ευρωπαϊκή ταυτότητα/διαβατήριο) τελειώνουν μέρες πριν. Απέξω + Παπούτσια Δούναβη είναι 100% δωρεάν.'
      },
      {
        item: '♨️ Ιαματικά Λουτρά Rudas (Σάββατο 14:30–17:15 — ή Plan B)',
        needBooking: 'Προαιρετικά (1 λουτρό στο ταξίδι · 15.000–16.000 HUF · ΜΙΚΤΟ όλη μέρα)',
        duration: '2–2,5 ώρες',
        tip: 'All-in + ιδιωτική καμπίνα (+1.000 HUF, tickets.rudasfurdo.hu). Αγορά μαγιό & σαγιονάρας την Παρ. σε Decathlon Nyugati + WestEnd (Arena/Oysho/Calzedonia) — ή Plan B χωρίς μαγιό: Városháza Park & Advent Bazilika!'
      },
      {
        item: '🎵 Σπίτι Ουγγρικής Μουσικής (Παρασκευή 14:00, Városliget)',
        needBooking: 'Κτίριο/Καφέ: Δωρεάν · Έκθεση ~10 €',
        duration: '45–60′',
        tip: 'Την Παρασκευή μένει ανοιχτό έως 20:00 (4′ από Κάστρο Vajdahunyad)! Μοντέρνα αρχιτεκτονική Sou Fujimoto μέσα στο πάρκο, αντί 2ου λουτρού.'
      },
      {
        item: '🏰 Κάστρο Βούδας, Ματθίας & Προμαχώνας Ψαράδων',
        needBooking: 'ΟΧΙ (κάτω βεράντες & σοκάκια δωρεάν)',
        duration: '2–2,5 ώρες σύνολο',
        tip: 'Αν πάτε νωρίς το πρωί (09:45), οι φωτογραφίες είναι άδειες. Εισιτήριο μόνο αν θέλετε εντός Ναού Ματθία (~8–10 €).'
      },
      {
        item: '⛪ Βασιλική Αγίου Στεφάνου & Light Show',
        needBooking: 'ΟΧΙ για πλατεία/show · Ταμείο για θόλο',
        duration: '30–45′',
        tip: 'Το 3D show παίζει ανά 30′ από ~17:30 στην πρόσοψη — αρκεί να είστε στην πλατεία 5′ πριν.'
      },
      {
        item: '🏛️ Κεντρική Αγορά & Χριστουγεννιάτικες Αγορές',
        needBooking: 'ΟΧΙ (Δωρεάν)',
        duration: '45–90′',
        tip: 'Κεντρική Αγορά Σάββατο πρωί 09:45–11:30 (Κυριακή ΚΛΕΙΣΤΗ!). Χριστουγεννιάτικες αγορές κάθε μέρα 11:00–21:00.'
      },
      {
        item: '🍺 Βραδινές Pub & Εστιατόρια (20:30)',
        needBooking: '3/4 ✓ Έτοιμα — απομένει μόνο Πέμπτη',
        duration: '2–2,5 ώρες (αργό δείπνο)',
        tip: 'Επιβεβαιωμένα VígVarjú (Τετ 20:30), Belvárosi Lugas (Παρ 20:00) & Pörc & Prézli (Σαβ 20:30). Κλείστε Lánchíd Söröző (Πεμ 20:30 · +36 1 214 3144 · κουζίνα έως 22:00).'
      },
      {
        item: '☕ Πρωινοί Καφέδες, Street Food & Craft Bars',
        needBooking: 'ΟΧΙ (walk-in)',
        duration: '20–40′ / στάση',
        tip: 'Εξαίρεση μόνο το High Note SkyBar (αν επιλέξετε rooftop κοκτέιλ Σάββατο απόγευμα, χρειάζεται κράτηση).'
      }
    ]
  },
  {
    id: 'hb-currency',
    category: 'currency',
    icon: '💱',
    title: 'Φιλοσοφία Νομίσματος (HUF), Κάρτες & Φιλοδώρημα',
    readTime: '4′ ανάγνωση',
    subtitle: 'Πώς υπολογίζετε τα Φιορίνια στο δευτερόλεπτο, πότε λέτε όχι στο ευρώ του POS και τι ισχύει με το 10–15% szervizdíj.',
    sections: [
      {
        heading: '1. Ο «Μνημονικός Κανόνας» για τα Φιορίνια (HUF)',
        paragraphs: [
          'Η Ουγγαρία χρησιμοποιεί το Φιορίνι (Ft ή HUF), όχι το Ευρώ. Με ισοτιμία ~395 HUF = 1 €, το μόνο που χρειάζεται να θυμάστε στο μυαλό σας είναι να κόβετε δύο μηδενικά και να διαιρείτε με το 4:',
          '• 1.000 HUF ≈ 2,50 € (ένας καφές / εισιτήριο μετρό ×2)\n• 2.000 HUF ≈ 5,00 € (ζεστή σούπα, lángos ή μεγάλη βαρελίσια μπίρα)\n• 4.000 HUF ≈ 10,00 € (κύριο πιάτο pub / σνίτσελ)\n• 10.000 HUF ≈ 25,00 € · 20.000 HUF ≈ 50,00 € (πλήρες δείπνο 2 ατόμων με ποτά).'
        ]
      },
      {
        heading: '2. Πάντα Κάρτα — ΚΑΙ ΠΑΝΤΑ επιλογή HUF (όχι EUR!)',
        paragraphs: [
          'Στη Βουδαπέστη η κάρτα (Revolut / Apple Pay / Google Pay / Visa / Mastercard) είναι ΥΠΟΧΡΕΩΤΙΚΗ από τον νόμο για όλα τα καταστήματα, τα ταξί, τα ΜΜΜ και ακόμη και για το 99% των πάγκων στις χριστουγεννιάτικες αγορές. Μετρητά σχεδόν δεν θα χρειαστείτε — άντε 10.000 HUF (~25 €) συνολικά ως ψυχολογικό backup.',
          'Το #1 κόλπο εξοικονόμησης: Όταν το POS ή το ATM σας ρωτήσει αν θέλετε χρέωση σε EUR ή HUF («With / Without Conversion»), πατάτε ΠΑΝΤΑ HUF («Forintban kérem»). Η μετατροπή σε EUR από το POS (DCC) χρεώνει 6–12% κρυφό καπέλο!'
        ],
        callout: '⚠️ Τι να ΑΠΟΦΥΓΕΤΕ: Μην αλλάξετε χρήματα στο αεροδρόμιο και μην κάνετε ανάληψη από τα μπλε/κίτρινα ATM της Euronet (χρεώνουν προμήθεια ~15%). Αν χρειαστείτε λίγα μετρητά, χρησιμοποιήστε μόνο ATM κανονικής τράπεζας (OTP Bank, Erste, K&H, Raiffeisen) επιλέγοντας «Without Conversion».'
      },
      {
        heading: '3. Φιλοδώρημα & Η Παγίδα του «Szervizdíj»',
        paragraphs: [
          'Στη Βουδαπέστη το φιλοδώρημα (Borravaló) συνήθως ΕΧΕΙ ΗΔΗ ΠΡΟΣΤΕΘΕΙ στον λογαριασμό ως γραμμή «Szervizdíj / Service charge» (10%–15%, συχνά 12%–13%).',
          'Ελέγξτε την απόδειξη πριν χτυπήσετε την κάρτα! Αν γράφει Szervizdíj 12% (ή Szerviz), ΔΕΝ προσθέτετε τίποτα έξτρα (εκτός αν έμεινε κάτι σούπερ εξαιρετικό, οπότε στρογγυλεύετε λίγο). Αν ΔΕΝ έχει χρέωση σέρβις (π.χ. σε μικρή pub), 10% είναι πολύ ευγενικό — και θυμηθείτε: πείτε το ποσό με το tip στον σερβιτόρο ΠΡΙΝ πληκτρολογήσει το POS, όχι αφού τυπωθεί!'
        ]
      },
      {
        heading: '4. Τάξη Μεγέθους Τιμών 2026 (Τι είναι τίμιο vs. ακριβό)',
        paragraphs: [
          '• Specialty espresso / flat white: 950–1.500 HUF (2,40–3,80 €)\n• Ζεστό κρασί (Forralt bor) στις αγορές: 1.400–2.000 HUF (3,50–5 €)\n• Βαρελίσια μπίρα 0,5L σε pub: 1.200–1.900 HUF (3–4,80 €) · craft IPA 2.000–2.800 HUF\n• Σούπα γκούλας / σνίτσελ / κότσι σε καλή pub: 3.500–6.500 HUF (9–16 €) το πιάτο — πλήρες δείπνο δύο ατόμων ~35–55 €.'
        ]
      }
    ]
  },
  {
    id: 'hb-culture',
    category: 'culture',
    icon: '🤝',
    title: 'Κάτοικοι, Νοοτροπία, Άγραφοι Κανόνες & Ασφάλεια',
    readTime: '4′ ανάγνωση',
    subtitle: 'Πώς θα επικοινωνείτε ζεστά με τους ντόπιους, γιατί δεν τσουγκρίζουν ποτήρια μπίρας (!) και πώς να κινείστε άνετα & με ασφάλεια.',
    sections: [
      {
        heading: '1. Είναι φιλικοί οι Ούγγροι; Η κουλτούρα της πόλης',
        paragraphs: [
          'Μην ξεγελαστείτε αν στο δρόμο ή στο μετρό οι ντόπιοι φαίνονται σοβαροί ή λιγομίλητοι: οι Ούγγροι δεν έχουν το προσποιητό αμερικανικό «hello, how are you?», αλλά μόλις πείτε ένα «Szia!» (Σία = γεια) ή «Köszönöm!» (Κέσενεμ = ευχαριστώ) με ένα χαμόγελο, αμέσως μαλακώνουν και βοηθούν πρόθυμα — ειδικά στο κέντρο σχεδόν όλοι κάτω των 45 μιλούν καλά αγγλικά.',
          'Η ψυχή της Βουδαπέστης είναι γλυκόπικρη, περήφανη και πολύ πολιτισμένη: μια πόλη όπου η αρχιτεκτονική, η μουσική, τα θερμά λουτρά και τα βαριά φθινοπωρινά-χειμωνιάτικα φαγητά (πάπρικα, σούπες, κρέατα, ζεστά κρασιά) φτιάχτηκαν για να ζεσταίνουν την παρέα.'
        ]
      },
      {
        heading: '2. Γιατί οι Ούγγροι δεν τσουγκρίζουν μπίρα (Ο μύθος του 1848)',
        paragraphs: [
          'Ένας διάσημος θρύλος λέει ότι μετά την αποτυχημένη ουγγρική επανάσταση του 1848, οι Αυστριακοί στρατηγοί γιόρτασαν τσουγκρίζοντας ποτήρια μπίρας — και οι Ούγγροι ορκίστηκαν να μην τσουγκρίσουν μπίρα για 150 χρόνια! Τα 150 χρόνια πέρασαν το 1999, όμως πολλοί ντόπιοι, ειδικά μεγαλύτερης ηλικίας, ακόμα δεν τσουγκρίζουν τα ποτήρια της μπίρας (ενώ το κρασί τσουγκρίζεται κανονικά!). Πάντως ένα ζωηρό «Egészségedre!» (Εγκέσεγκεντρε = Στην υγειά μας!) κερδίζει πάντα χαμόγελα.'
        ]
      },
      {
        heading: '3. Άγραφοι κανόνες & Ασφάλεια',
        paragraphs: [
          '• Κυλιόμενες Μετρό (Πολύ γρήγορες!): Στέκεστε ΠΑΝΤΑ δεξιά και αφήνετε την αριστερή πλευρά ελεύθερη για όσους περπατούν — ειδικά στις βαθιές γραμμές M2 και M3.\n• Φανάρια πεζών: Οι ντόπιοι περιμένουν το πράσινο ακόμα κι αν δεν περνά αυτοκίνητο. Κάποια φανάρια δίνουν πρόστιμο!\n• Βραδινή κίνηση & Ασφάλεια: Η Βουδαπέστη είναι εξαιρετικά ασφαλής πόλη ακόμα και αργά το βράδυ γύρω από το κέντρο (5ο, 6ο, 7ο διαμέρισμα & Βούδα). Χρειάζεται μόνο απλή προσοχή πορτοφολιού στο συνωστισμένο Τραμ 4/6 ή την αγορά.'
        ],
        callout: '🚫 4 παγίδες που αποφεύγετε εύκολα: (1) Τυχαία ταξί στον δρόμο ("hailing") — καλείτε ΜΟΝΟ μέσω Uber/Bolt app! (2) Ποτέ είσοδο σε "hostess bars" της Váci utca που σας καλούν έξω κράχτες (υπέρογκοι λογαριασμοί). (3) Επίσημοι ελεγκτές ΜΜΜ φοράνε περιβραχιόνιο και έχουν κάρτα με φωτογραφία — αν είσαστε τυπικοί δεν πληρώνετε πρόστιμο σε κανέναν χωρίς απόδειξη. (4) Λουκάνικο "με το βάρος" σε πάγκο χύμα χωρίς τιμή κιλού — κοιτάτε πάντα την ταμπέλα ανά 100g vs τεμάχιο.'
      }
    ]
  },
  {
    id: 'hb-budapestgo',
    category: 'budapestgo',
    icon: '🚇',
    title: 'Πλήρης Οδηγός BudapestGO & ΜΜΜ (2026)',
    readTime: '3′ ανάγνωση',
    subtitle: 'Ποιο εισιτήριο να επιλέξετε, πώς σκανάρετε QR/NFC και πώς να αποφύγετε την παγίδα του σήματος στο Μετρό.',
    sections: [
      {
        heading: '1. Ποιο εισιτήριο σας συμφέρει;',
        paragraphs: [
          'Επειδή μένετε στην καρδιά της πόλης (Mamaison VIBE, 2′ από την Αλυσιδωτή Γέφυρα) και το πρόγραμμά σας είναι περπατητό, ΔΕΝ χρειάζεται να αγοράσετε ακριβή Budapest Card. Οι ρεαλιστικές επιλογές σας:',
          '• Για 2–4 διαδρομές την ημέρα (π.χ. Λεωφ. 16 για Βούδα, Μ1 για Αντράσυ, Τραμ 2 στον Δούναβη): Πάρτε απλά εισιτήρια (500 HUF / 1,25 €) ή Δεσμίδα 10 εισιτηρίων (4.500 HUF) μέσα από το BudapestGO.\n• Για πολύ γεμάτη μέρα (6+ διαδρομές): Η κάρτα 24 ωρών (2.750 HUF / ~7 €) σάς καλύπτει απεριόριστα παντού εκτός από το 100E (υπάρχει και 72ωρη στα 5.750 HUF).\n• Νέο 2026 Pay&GO στο Μετρό: Στα πορτοκαλί μηχανήματα εισόδου ΚΑΘΕ σταθμού μετρό ακουμπάτε ανέπαφη κάρτα/κινητό και βγάζετε επιτόπου απλό εισιτήριο 500 HUF χωρίς app!'
        ]
      },
      {
        heading: '2. Τα 4 κρίσιμα tips του BudapestGO (για 0 πρόστιμα!)',
        paragraphs: [
          '1️⃣ Πάντα σκανάρισμα ΠΡΙΝ μπείτε: Σε τραμ/λεωφορείο σκανάρετε το QR code έξω από τις πόρτες (ή NFC sticker στο μετρό). Αν ελεγκτής σάς βρει χωρίς ενεργό QR, το πρόστιμο επιτόπου είναι 15.000 HUF (~38 €).\n2️⃣ Σήμα μέσα στο Μετρό: Το BudapestGO χρειάζεται live data για να δείξει το ενεργό εισιτήριο! Ανοίξτε την οθόνη εισιτηρίου ΠΡΙΝ κατεβείτε τις κυλιόμενες σκάλες (ή βάλτε το BudapestGO Widget στην αρχική οθόνη του κινητού).\n3️⃣ 30′ / 90′ vs. 24ωρη: Τα χρονικά εισιτήρια 30′ (600 HUF) και 90′ (850 HUF) θέλουν ΞΑΝΑ σκανάρισμα QR σε κάθε νέο όχημα που αλλάζετε. Οι κάρτες 24h/72h δεν ξανασκανάρονται — μόνο τις δείχνετε.\n4️⃣ Δύο άτομα = 2 συσκευές (ιδανικά): Το BudapestGO επιτρέπει αγορά για 2ο άτομο, αλλά στον έλεγχο βολεύει πολύ περισσότερο να έχει και η Μαριλένα τη δική της εφαρμογή/εισιτήριο στο κινητό της.'
        ],
        callout: '🚌 Προσοχή για το Αεροδρόμιο (100E): Αν ποτέ πάρετε το 100E αντί για Uber, απαιτεί ειδικό εισιτήριο 2.500 HUF — τα απλά εισιτήρια και οι κάρτες 24h/72h ΔΕΝ ισχύουν στο 100E!'
      }
    ]
  },
  {
    id: 'hb-gastronomy',
    category: 'food',
    icon: '🍲',
    title: 'Αποκωδικοποιητής Ουγγρικού Μενού: Φαγητό, Γλυκά & Πάπρικα',
    readTime: '6′ ανάγνωση',
    subtitle: 'Πώς ξεχωρίζετε το Gulyás από το Pörkölt, ποια 10 πιάτα αξίζει να δοκιμάσετε στα 4 βραδινά σας και ποια πάπρικα φέρνετε σπίτι.',
    sections: [
      {
        heading: '1. Gulyás vs. Pörkölt vs. Paprikás vs. Halászlé',
        paragraphs: [
          'Το συχνότερο μπέρδεμα εκτός Ουγγαρίας είναι η λέξη «γκούλας»: στη Βουδαπέστη το Gulyás (Gulyásleves) είναι ΠΑΝΤΑ πλούσια σούπα σε βαθύ πιάτο ή τσουκάλι (με μοσχάρι, πατάτες, καρότα, πάπρικα & μικρά ζυμαρικά csipetke).',
          'Αυτό που στη Δύση αποκαλούμε πηχτό κοκκινιστό γκούλας, εδώ λέγεται Pörkölt (π.χ. Marhapörkölt)! Όταν στην κόκκινη σάλτσα προστεθεί ξινή κρέμα (tejföl), το πιάτο γίνεται Paprikás (διάσημο το Csirkepaprikás με νουντλς nokedli). Τέλος, η Halászlé είναι η θρυλική, αρωματική ψαρόσουπα του Δούναβη/Τίσζα με μπόλικη πάπρικα — κατεξοχήν χριστουγεννιάτικο έδεσμα.'
        ]
      },
      {
        heading: '2. Τα Must Πιάτα στα 4 Βραδινά σας',
        paragraphs: [
          'Στο VígVarjú, το Lánchíd Söröző, το Belvárosi Lugas και το Pörc & Prézli θα δείτε αυθεντική «παραδοσιακή» ουγγρική κουζίνα (Magyaros ételek) που ζεσταίνει την ψυχή τον χειμώνα:',
          '• Csülök Pékné módra: Τραγανό, αργοψημένο χοιρινό κότσι στον φούρνο με πατάτες, κρεμμύδι και μπίρα — ιδανικό για το Lánchíd Söröző!\n• Bécsi szelet / Rántott hús: Κλασικό τραγανό σνίτσελ (συχνά τεράστιο!) με λεμόνι και βουτυράτη πατατοσαλάτα ή τηγανητές πατάτες.\n• Kacsacomb (Πάπια confit): Τραγανό μπούτι ή στήθος πάπιας με γλυκόξινο κοκκινιστό λάχανο (párolt lilakáposzta) — τοπ επιλογή στο VígVarjú & το Belvárosi Lugas.\n• Töltött káposzta & Mangalica: Λαχανοντολμάδες με καπνιστό χοιρινό & πεντανόστιμο ουγγρικό μαλλιαρό χοιρινό Mangalica (ή τραγανή πανσέτα Pörc στο Pörc & Prézli).'
        ]
      },
      {
        heading: '3. Αυτοκρατορικά Γλυκά & Πάπρικα από την Αγορά',
        paragraphs: [
          'Μην παραλείψετε το εθνικό επιδόρπιο των ταβερνών: Somlói galuska (παντεσπάνι σε ρούμι/βανίλια, καρύδια, σταφίδες, ζεστή σάλτσα σοκολάτας & σαντιγί) ή τις κρέπες Gundel palacsinta (με γέμιση καρύδι & σάλτσα σοκολάτας) — εκτός από τα διάσημα σαλόνια ζαχαροπλαστικής για Dobos torta (με καραμελένιο «καπάκι») & Eszterházy torta (αμύγδαλο-βανίλια).',
          'Για πάπρικα Szeged ή Kalocsa στο ισόγειο της Κεντρικής Αγοράς, κοιτάξτε την ετικέτα: Édesnemes = αρωματική γλυκιά (η κλασική για μαγείρεμα), Csípős = καυτερή, και Füstölt = καπνιστή (θεϊκή σε φασολάδα/μπριζόλες!).'
        ],
        callout: '🌶️ Προσοχή στο σωληνάριο «Erős Pista» (Δυνατός Στέφανος) vs. «Édes Anna»: το πρώτο είναι ωμή ψιλοκομμένη καυτερή πιπεριά — βάζετε μισό κουταλάκι, όχι κουταλιά!'
      }
    ],
    matrixTitle: '📖 Μικρό Λεξικό 8 Κορυφαίων Πιάτων (Menu Decoder)',
    matrix: [
      {
        item: 'Gulyásleves',
        badge: 'Σούπα',
        tag: '«Γκούγιας-λέβες» · Μοσχαρόσουπα με πάπρικα',
        tip: 'Πάντα σούπα! Έρχεται αχνιστή (συχνά με φρέσκο ψωμί & προαιρετικά καυτερή πιπεριά).'
      },
      {
        item: 'Csülök Pékné módra',
        badge: 'Κύριο (2 άτομα συχνά!)',
        tag: '«Τσούλεκ Πέκνε» · Κότσι φούρνου',
        tip: 'Ρωτήστε το μέγεθος: σε pubs όπως το Lánchíd Söröző ένα κότσι συχνά χορταίνει 1,5–2 άτομα!'
      },
      {
        item: 'Kacsacomb / Kacsamell',
        badge: 'Κύριο',
        tag: '«Κάτσα-τσομπ» · Μπούτι / Στήθος Πάπιας',
        tip: 'Σερβίρεται παραδοσιακά με σιγομαγειρεμένο κόκκινο λάχανο & πατάτες με κρεμμύδι.'
      },
      {
        item: 'Hortobágyi húsos palacsinta',
        badge: 'Πρώτο / Ορεκτικό',
        tag: '«Χορτομπάγκι» · Αλμυρή κρέπα',
        tip: 'Γεμιστή κρέπα με σιγομαγειρεμένο κρέας σε βελούδινη σάλτσα πάπρικας-ξινής κρέμας.'
      },
      {
        item: 'Csirkepaprikás nokedlivel',
        badge: 'Κύριο',
        tag: '«Τσίρκε-παπρίκας» · Κοτόπουλο με νουντλς',
        tip: 'Τρυφερό κοτόπουλο σε κρεμώδη σάλτσα πάπρικας/tejföl με χειροποίητα ουγγρικά ζυμαράκια.'
      },
      {
        item: 'Rántott sajt / Bécsi szelet',
        badge: 'Κύριο',
        tag: 'Τηγανητό Τυρί / Σνίτσελ',
        tip: 'Το Rántott sajt είναι λιωμένο τυρί πανέ (συχνά με σάλτσα ταρτάρ & ρύζι/πατάτες).'
      },
      {
        item: 'Disznótoros & Kolbász',
        badge: 'Παραδοσιακό Κρέας',
        tag: 'Λουκάνικα, hurka & ψητό χοιρινό',
        tip: 'Αυθεντικό street/bistro πιάτο (Belvárosi Disznótoros) με μουστάρδα, τουρσί & ψωμί.'
      },
      {
        item: 'Somlói galuska',
        badge: 'Γλυκό',
        tag: '«Σόμλοϊ γκαλούσκα» · Εθνικό γλυκό',
        tip: 'Στρώσεις παντεσπάνι, βανίλια, καρύδια, σάλτσα μαύρης σοκολάτας & μπόλικη σαντιγί — 1 μερίδα για 2!'
      }
    ]
  },
  {
    id: 'hb-wines-drinks',
    category: 'food',
    icon: '🍷',
    title: 'Οδηγός Ουγγρικού Κρασιού, Fröccs, Μπίρας & Unicum',
    readTime: '5′ ανάγνωση',
    subtitle: 'Τι να παραγγείλετε σε wine bars (DiVino, Kadarka, Drop Shop) και pub — από Tokaji & Bikavér μέχρι τα μυστικά ονόματα του Fröccs.',
    sections: [
      {
        heading: '1. Οι 4 Μεγάλες Οινοπαραγωγικές Περιοχές',
        paragraphs: [
          'Η Ουγγαρία παράγει κρασιά από τα ρωμαϊκά χρόνια και έχει 22 επίσημες οινοζώνες. Για να διαλέγετε εύκολα στο DiVino ή στο Kadarka, θυμηθείτε τις 4 κορυφαίες:',
          '• Tokaj (ΒΑ Ουγγαρία): Η Μέκκα του κρασιού! Πέρα από το διάσημο γλυκό Tokaji Aszú (το «Κρασί των Βασιλέων» του Λουδοβίκου ΙΔ΄, διαβαθμισμένο σε 5–6 Puttonyos γλυκύτητας), δοκιμάστε οπωσδήποτε ξηρό Furmint — τραγανό, ορυκτό και σούπερ σύγχρονο.\n• Eger: Πατρίδα του θρυλικού ερυθρού χαρμανιού Egri Bikavér («Αίμα του Ταύρου» — ο μύθος λέει ότι οι Ούγγροι ήπιαν τόσο κόκκινο κρασί στην πολιορκία του 1552 που οι Οθωμανοί νόμισαν ότι πίνουν αίμα ταύρου!).\n• Villány (Νότος): Τα πιο γεμάτα, πλούσια κόκκινα της χώρας (Cabernet Franc, Kékfrankos, Syrah) — τέλεια με πάπια & κότσι.\n• Balaton & Somló: Κρυστάλλινα λευκά ηφαιστειακού εδάφους (Olaszrizling, Juhfark).'
        ]
      },
      {
        heading: '2. Ο Κώδικας του «Fröccs» (Κρασί + Σόδα με Ονόματα)',
        paragraphs: [
          'Στην Ουγγαρία δεν λένε «spritzer» — λένε Fröccs (προφ. «φρετς», από την εποχή του 1842 και τη βελτίωση του σιφονιού σόδας από τον Ányos Jedlik) και το παραγγέλνουν αυστηρά ανάλογα με τις αναλογίες (σε deciliters, 1 dl = 100ml):',
          '• Kisfröccs (ή Rövidlépés): 1 κρασί + 1 σόδα (ελαφρύ)\n• Nagyfröccs: 2 κρασί + 1 σόδα (η ιδανική κλασική αναλογία!)\n• Hosszúlépés («Μεγάλο Βήμα»): 1 κρασί + 2 σόδα (πιο δροσιστικό)\n• Házmester («Θυρωρός»): 3 κρασί + 2 σόδα (μεγάλο ποτήρι)\n• Krúdy-fröccs: 9 κρασί + 1 σόδα — αστεία παραγγελία αφιερωμένη στον μποέμ συγγραφέα Gyula Krúdy που έλεγε ότι «η σόδα είναι μόνο για να τρομάξει το κρασί»!'
        ]
      },
      {
        heading: '3. Βαρελίσιες & Craft Μπίρες, Pálinka & Unicum',
        paragraphs: [
          'Στις ουγγρικές pub θα βρείτε κλασικές ντόπιες lager (Dreher, Soproni, Borsodi — γύρω στα 3–4,50 € το 0,5L), αλλά η Βουδαπέστη έχει και εκρηκτική craft σκηνή (Mad Scientist, Fehér Nyúl, Horizont, Szent András) στο Kandalló, στο Élesztőház και στο Szimpla.',
          'Για digestif/καλωσόρισμα: Η Pálinka είναι 100% καθαρό απόσταγμα φρούτων χωρίς προσθήκη ζάχαρης (δοκιμάστε Barack = βερίκοκο, Szilva = δαμάσκηνο, Körte = αχλάδι, Meggy = βύσσινο — συνήθως 40°–50°!). Το Zwack Unicum (1790) είναι το σκοτεινό, πικρό εθνικό λικέρ με 40+ βότανα της οικογένειας Zwack — αν το βρίσκετε έντονο, ζητήστε Unicum Szilva (παλαιωμένο με δαμάσκηνο, πολύ πιο απαλό!).'
        ],
        callout: '🍷 Χειραποσκευή Tip: Μην αγοράσετε μπουκάλια Tokaji, Unicum ή Pálinka από την πόλη (τα υγρά >100ml κόβονται στον έλεγχο της Ryanair!). Πάρτε τα από το Duty Free του BUD (SkyCourt) αφού περάσετε τον έλεγχο ασφαλείας!'
      }
    ]
  },
  {
    id: 'hb-bridges-cruise',
    category: 'stories',
    icon: '🌉',
    title: 'Οι 6 Γέφυρες του Δούναβη & Οδηγός Κρουαζιέρας',
    readTime: '5′ ανάγνωση',
    subtitle: 'Με ποια σειρά περνάτε κάτω από τις γέφυρες στην 1ωρη κρουαζιέρα, γιατί όλες ξαναχτίστηκαν το 1945 και ο θρύλος των λιονταριών χωρίς γλώσσα.',
    sections: [
      {
        heading: '1. Η Διαδρομή της Κρουαζιέρας (από Vigadó tér) & Πού να Καθίσετε',
        paragraphs: [
          'Όταν το καράβι αποπλεύσει από την αποβάθρα Vigadó tér, κινείται συνήθως βόρεια προς τη Γέφυρα Μαργαρίτας περνώντας μπροστά από το χρυσοφωτισμένο Κοινοβούλιο, κάνει μεγάλη αναστροφή κοντά στο Νησί Μαργαρίτας και κατεβαίνει νότια πέρα από τη Γέφυρα Ελευθερίας (με θέα το Κάστρο Βούδας, τα Λουτρά Rudas και τον λόφο Gellért).',
          'Μυστικό προσανατολισμού: ανεβαίνοντας βόρεια, στα ΔΕΞΙΑ σας βλέπετε την Πέστη (Κοινοβούλιο, Dunakorzó) και στα ΑΡΙΣΤΕΡΑ σας τη Βούδα (Κάστρο, Προμαχώνας Ψαράδων). Στην επιστροφή τα βλέπετε αντίστροφα — άρα όποια πλευρά κι αν πιάσετε, θα τα απολαύσετε και τα δύο από κοντά!'
        ]
      },
      {
        heading: '2. Ο Θρύλος των Λιονταριών της Αλυσιδωτής Γέφυρας',
        paragraphs: [
          'Πάνω στα τέσσερα βάθρα της Γέφυρας Αλυσίδων (1849, δίπλα στο ξενοδοχείο σας) στέκονται 4 γιγάντια πέτρινα λιοντάρια του γλύπτη János Marschalkó. Ο αστικός μύθος της πόλης θέλει κάποιον τσαγκάρη να φώναξε στα εγκαίνια ότι «τα λιοντάρια δεν έχουν γλώσσα!», με αποτέλεσμα ο ντροπιασμένος γλύπτης να πέσει στον Δούναβη.',
          'Η πραγματικότητα είναι ακόμη πιο έξυπνη: τα λιοντάρια ΕΧΟΥΝ κανονικά γλώσσα! Απλώς όπως συμβαίνει και στα αληθινά αιλουροειδή όταν κάθονται ήρεμα, η γλώσσα βρίσκεται βαθιά μέσα στο στόμα πάνω στο κάτω σαγόνι — και δεν φαίνεται από το πεζοδρόμιο (παρά μόνο από ψηλά!). Κι όσο για τον Marschalkó; Έζησε μια μακρά, επιτυχημένη ζωή και πέθανε ήρεμα στα 59 του, το 1877.'
        ],
        callout: '⚓ Κοινή πληγή του 1945: Τον Ιανουάριο του 1945, τα υποχωρούντα γερμανικά στρατεύματα ανατίναξαν ΚΑΘΕ μία από τις γέφυρες της Βουδαπέστης πάνω στον παγωμένο Δούναβη. Η γέφυρα Ελισάβετ ήταν η τελευταία που ξαναχτίστηκε (1964) με μοντέρνο λευκό σχεδιασμό, ενώ οι υπόλοιπες ανακατασκευάστηκαν πιστά στα ιστορικά τους σχέδια.'
      }
    ],
    matrixTitle: '🌉 Οι 6 Κεντρικές Γέφυρες από Βορρά → Νότο',
    matrix: [
      {
        item: '1. Γέφυρα Μαργαρίτας (Margit híd · 1876)',
        badge: 'Βόρεια αναστροφή κρουαζιέρας',
        tag: 'Κίτρινη · Τεχνικό γραφείο Gustave Eiffel',
        tip: 'Κάνει μια χαρακτηριστική στροφή 150° στο μέσο της για να συνδεθεί με το Νησί Μαργαρίτας!'
      },
      {
        item: '2. Αλυσιδωτή Γέφυρα Széchenyi (1849)',
        badge: '2′ από το Mamaison VIBE Hotel',
        tag: 'Η 1η μόνιμη ένωση Βούδας & Πέστης',
        tip: 'Χρειάστηκαν 10 χρόνια υπό τον Σκωτσέζο Adam Clark. Από τα πεζοδρόμια 375 μ. έχετε το #1 βραδινό κάδρο.'
      },
      {
        item: '3. Γέφυρα Ελισάβετ (Erzsébet híd · Λευκή)',
        badge: 'Δίπλα σε Λουτρά Rudas & Párisi',
        tag: 'Αφιερωμένη στη Βασίλισσα «Sisi»',
        tip: 'Εύθραυστη, κατάλευκη καλωδιωτή γέφυρα (1964) στη στενότερη διάβαση του Δούναβη (μόλις 290 μ.).'
      },
      {
        item: '4. Γέφυρα Ελευθερίας (Szabadság híd · 1896)',
        badge: 'Στην Κεντρική Αγορά (Ημ. 4)',
        tag: 'Πράσινη Art Nouveau · Πουλιά Turul',
        tip: 'Ο Αυτοκράτορας Φραγκίσκος Ιωσήφ κάρφωσε το τελευταίο ασημένιο πριτσίνι το 1896! Κοιτάξτε τα μυθικά γεράκια Turul στις κορυφές.'
      },
      {
        item: '5. Γέφυρα Petőfi (Νότια όχθη)',
        badge: 'Γειτονική νότια οδική γέφυρα',
        tag: 'Κυκλικός διάδρομος Μεγάλου Δακτυλίου',
        tip: 'Συνδέει την Πλατεία Boráros της Πέστης με το πανεπιστημιακό κέντρο της Βούδας (γραμμή τραμ 4/6).'
      },
      {
        item: '6. Γέφυρα Rákóczi (Νότιο τέρμα κέντρου)',
        badge: 'Μοντέρνα γέφυρα (1995)',
        tag: 'Πυλώνες με καθρέφτες φωτισμού',
        tip: 'Δίπλα στο Εθνικό Θέατρο & το Μουσικό Παλάτι Müpa — συνήθως το νοτιότερο σημείο που φαίνεται στις βραδινές κρουαζιέρες.'
      }
    ]
  },
  {
    id: 'hb-kolodko-secrets',
    category: 'stories',
    icon: '🕵️',
    title: 'Κυνήγι Θησαυρού: Μίνι Αγάλματα Kolodko & Θρύλοι Πόλης',
    readTime: '5′ ανάγνωση',
    subtitle: '8 μικροσκοπικά χάλκινα αγαλματίδια 15 εκ. κρυμμένα πάνω σε κάγκελα & πέτρες των διαδρομών σας — συν 4 θρύλοι που εξηγούν τη Βουδαπέστη.',
    sections: [
      {
        heading: '1. Ποιος είναι ο Mihály Kolodko;',
        paragraphs: [
          'Ο Ουγγρο-ουκρανός γλύπτης Mihály Kolodko αφήνει εδώ και χρόνια «αντάρτικα» μπρούτζινα μίνι-αγάλματα (μόλις 10–25 εκατοστών!) σε αναπάντεχα σημεία της Βουδαπέστης — χωρίς καμία ταμπέλα ή φανφάρα. Το ψάξιμό τους ανάμεσα στα αξιοθέατα είναι το πιο διασκεδαστικό κυνήγι θησαυρού της πόλης!',
          'Κάθε αγαλματίδιο κρύβει μια ιστορία της ουγγρικής ποπ κουλτούρας, μια πολιτική ειρωνεία ή έναν θρύλο της συγκεκριμένης γειτονιάς.'
        ]
      },
      {
        heading: '2. Τέσσερις Αστικοί Θρύλοι που θα Δείτε από Κοντά',
        paragraphs: [
          '• Ο Λίθος «0 km» (Clark Ádám tér, Ημ. 2): ένα γιγάντιο λευκό πέτρινο «0» στην άκρη της Γέφυρας Αλυσίδων (Βούδα) — από αυτό ακριβώς το σημείο μετρώνται ΟΛΕΣ οι χιλιομετρικές αποστάσεις των εθνικών οδών της Ουγγαρίας!\n• Ο Άγιος Γκέλερτ (Gellért): τον 11ο αιώνα, παγανιστές επαναστάτες έβαλαν τον επίσκοπο Γκέλερτ σε ένα βαρέλι με καρφιά και τον έριξαν από τον απότομο βράχο του λόφου στον Δούναβη — δίνοντας στον λόφο και στα φημισμένα λουτρά το όνομά του.\n• Το Κλειδί του New York Café (στον Δούναβη): τη νύχτα των εγκαινίων το 1894, ο συγγραφέας Ferenc Molnár πέταξε συμβολικά το κλειδί του καφενείου στον Δούναβη, ευχόμενος να μην κλείσει ποτέ (εκεί μπροστά κρύβεται και το μίνι-άγαλμα του Δύτη Kolodko!).\n• Το Άγαλμα της Ελευθερίας (Szabadság-szobor): στέκεται στα 14 μέτρα πάνω από τον λόφο Gellért από το 1947 κρατώντας κλαδί φοίνικα. Το 1989 αφαιρέθηκαν τα σοβιετικά σύμβολα από τη βάση και σήμερα τιμά όλους όσοι θυσιάστηκαν για την ελευθερία της χώρας.'
        ]
      }
    ],
    matrixTitle: '🔎 8 Μίνι Αγάλματα Kolodko πάνω στις Διαδρομές σας',
    matrix: [
      {
        item: '🎈 Libido (Το Σκυλάκι-Μπαλόνι)',
        badge: 'Ημέρα 1 · 3′ από Ξενοδοχείο',
        tag: 'Ανατολική (Πέστη) κεφαλή Γέφυρας Αλυσίδων',
        tip: 'Ψάξτε ανάμεσα στα σιδερένια κάγκελα του πεζόδρομου πάνω στο ποτάμι, στον παραποτάμιο πεζόδρομο δίπλα στο εστιατόριο Corso (InterContinental).'
      },
      {
        item: '🐀 Ο Αρουραίος-Σεφ «Lecsó»',
        badge: 'Ημέρα 4 · Έξω από τα Λουτρά Rudas',
        tag: 'Πλατεία Döbrentei (βράχος/πεζούλι παράκαμψης)',
        tip: 'Ο Ρεμί από τον «Ρατατούη» με σπρέι γκράφιτι γράφει «Lecsó» (το παραδοσιακό ουγγρικό μπριάμ!).'
      },
      {
        item: '🪖 Το Λυπημένο Τανκ (1956)',
        badge: 'Ημέρα 2/3 · Bem rakpart (Βούδα)',
        tag: 'Όχθη Βούδας απέναντι από το Κοινοβούλιο',
        tip: 'Ένα μίνι τανκ με λυγισμένη προς τα κάτω κάννη — ποιητική ανάμνηση της ουγγρικής εξέγερσης του 1956.'
      },
      {
        item: '🧩 Ο Κύβος του Ρούμπικ',
        badge: 'Ημέρα 2 · Batthyány tér (Όχθη Βούδας)',
        tag: 'Πέτρινο πεζούλι της προβλήτας',
        tip: 'Στέκεται ακριβώς απέναντι από τον τρούλο του Κοινοβουλίου — ιδανική «μίνι» φωτογραφία με φόντο το ποτάμι!'
      },
      {
        item: '🪱 Főkukac (Το Χαρούμενο Σκουληκάκι)',
        badge: 'Ημέρα 2 · Bem rakpart 15 (Βούδα)',
        tag: 'Κάγκελο παραποτάμιας βόλτας Βούδας',
        tip: 'Αγαπημένος χαρακτήρας ουγγρικού παιδικού κινουμένου σχεδίου της δεκαετίας του ’80, τοποθετημένος να κοιτάει τη Βουδαπέστη.'
      },
      {
        item: '🛋️ Ο Φραγκίσκος Ιωσήφ σε Αιώρα',
        badge: 'Ημέρα 4 · Γέφυρα Ελευθερίας (Βόρεια πλευρά)',
        tag: 'Κάτω από τα σκαλοπάτια προς την όχθη (Κεντρ. Αγορά)',
        tip: 'Ο αυτοκράτορας αράζει σε αιώρα ανάμεσα στις πράσινες σιδεριές της γέφυρας που άνοιξε ο ίδιος το 1896!'
      },
      {
        item: '🧥 Το Νεκρό Σκιουράκι & Επιθ. Columbo',
        badge: 'Ημέρα 3 · Falk Miksa utca 21 (κοντά Κοινοβούλιο)',
        tag: 'Δίπλα στο κανονικό άγαλμα του Peter Falk (Columbo)',
        tip: 'Μια χιουμοριστική αναφορά του Kolodko στη σειρά ντετέκτιβ, 4′ περπάτημα βόρεια του Κοινοβουλίου.'
      },
      {
        item: '🟢 Ο Δάσκαλος Yoda',
        badge: 'Μετρό M4 · Σταθμός Szent Gellért tér',
        tag: 'Κάγκελο της σκάλας προς την αποβάθρα',
        tip: 'Η εταιρεία συγκοινωνιών BKK το λάτρεψε τόσο πολύ που το άφησε μόνιμα πάνω στη σιδηροκατασκευή του σταθμού!'
      }
    ]
  },
  {
    id: 'hb-christmas-winter',
    category: 'culture',
    icon: '🎄',
    title: 'Χριστούγεννα στην Ουγγαρία: Έθιμα, Γεύσεις & Τι Ζείτε 16–20 Δεκ',
    readTime: '4′ ανάγνωση',
    subtitle: 'Γιατί τα δώρα έρχονται στις 6 και 24 Δεκεμβρίου, τι κρεμούν οι Ούγγροι στο δέντρο τους και τι αξίζει να δοκιμάσετε στις αγορές.',
    sections: [
      {
        heading: '1. Γιατί 16–20 Δεκεμβρίου είναι η Ιδανική Εβδομάδα',
        paragraphs: [
          'Τις ημέρες του ταξιδιού σας (16–20 Δεκ) πετυχαίνετε την κορύφωση της περιόδου Advent: όλα τα μουσεία, οι αγορές, τα λουτρά και τα εστιατόρια λειτουργούν κανονικά στο φουλ (σε αντίθεση με τις 24–26 Δεκ που η πόλη ερημώνει για οικογενειακές γιορτές!).',
          'Επιπλέον, από τις 17:00 κυκλοφορεί το θρυλικό Fényvillamos — το ιστορικό τραμ #2 με 40.000+ μπλε και λευκά LED φωτάκια που φωτίζει ολόκληρη την παραποτάμια γραμμή δίπλα στο ξενοδοχείο σας.'
        ]
      },
      {
        heading: '2. Mikulás (6 Δεκ), Ημέρα της Luca (13 Δεκ) & Szenteste (24 Δεκ)',
        paragraphs: [
          'Στην Ουγγαρία ο Άγιος Βασίλης (Mikulás) περνά νωρίτερα, τη νύχτα της 5ης προς 6η Δεκεμβρίου! Τα παιδιά γυαλίζουν τις μπότες τους και τις αφήνουν στο παράθυρο — τα καλά παιδιά βρίσκουν σοκολάτες, ενώ ο σκανδαλιάρης Krampusz αφήνει ένα μάτσο χρυσά κλαδάκια (virgács)!',
          'Το κύριο χριστουγεννιάτικο τραπέζι γίνεται την Παραμονή (Szenteste, 24 Δεκ): τα παιδιά περιμένουν έξω από το σαλόνι μέχρι να χτυπήσει ένα καμπανάκι — σημάδι ότι το Θείο Βρέφος (Jézuska) και οι άγγελοι στόλισαν κρυφά το δέντρο κι έφεραν τα δώρα! Από τις 13 Δεκεμβρίου (Ημέρα της Luca), παλιά έθιμα θέλουν τις οικογένειες να φυτεύουν σιτάρι σε πιατάκι για γούρι.'
        ]
      },
      {
        heading: '3. Τα 3 Γιορτινά Γλυκά-Σύμβολα (Ψάξτε τα στα Ζαχαροπλαστεία!)',
        paragraphs: [
          '• Szaloncukor («Σάλον-τσούκορ»): Επίσημο Hungarikum! Μικρά σοκολατάκια με φοντάν, μαρτσιπάν, κάστανο ή καρύδα, τυλιγμένα σε γυαλιστερά χαρτάκια με κρόσσια, που κρέμονται κατευθείαν πάνω στα κλαδιά κάθε ουγγρικού δέντρου από το 1850 (δοκιμάστε Stühmer ή Szamos!).\n• Bejgli (Μπέιγκλι): Το χριστουγεννιάτικο ρολό-τσουρέκι σε σπείρα με πλούσια γέμιση καρυδιού (Diós = καλή τύχη) ή παπαρουνόσπορου (Mákos = αφθονία).\n• Mézeskalács: Παραδοσιακά χειροποίητα μελόψωμα με κανέλα, γαρύφαλλο & γλάσο ζάχαρης.'
        ],
        callout: '☕ Κούπα από τις Αγορές: Οι περισσότερες αγορές χρησιμοποιούν σύστημα επαναχρησιμοποιούμενης κούπας (συνήθως 500–800 HUF επιστρεπτέα εγγύηση ή την κρατάτε ως σουβενίρ)!'
      }
    ]
  },
  {
    id: 'hb-thermal-architecture',
    category: 'stories',
    icon: '♨️',
    title: 'Ιαματικά Λουτρά & Ουγγρική Art Nouveau (Szecesszió)',
    readTime: '5′ ανάγνωση',
    subtitle: 'Η επιστήμη πίσω από τα 120 θερμά νερά της Βουδαπέστης, οι χρυσοί κανόνες μέσα στα λουτρά και πώς να αναγνωρίζετε τα παλάτια του Ödön Lechner.',
    sections: [
      {
        heading: '1. Γιατί Η Πόλη Αχνίζει; Η Γεωλογία & Εθιμοτυπία των Λουτρών',
        paragraphs: [
          'Ακριβώς κάτω από την κοίτη του Δούναβη περνά ένα τεράστιο γεωλογικό ρήγμα που χωρίζει τους ασβεστολιθικούς λόφους της Βούδας από την πεδιάδα της Πέστης. Από εκεί αναβλύζουν καθημερινά ~70 εκατομμύρια λίτρα θερμού νερού (21°C έως 78°C) πλούσιου σε ασβέστιο, μαγνήσιο, θείο και μεταλλικά ιχνοστοιχεία.',
          'Τι να ξέρετε αν επιλέξετε το μοναδικό (προαιρετικό) λουτρό του ταξιδιού (Rudas, Σάββατο 14:30–17:15 — πιο ήπιος καιρός & τελευταία γεμάτη μέρα):'
        ]
      },
      {
        heading: '2. Οι 5 Κανόνες Εθιμοτυπίας για Άνετη Εμπειρία',
        paragraphs: [
          '• Locker vs. Cabin: Το εισιτήριο με «Cabin» σάς δίνει δικό σας μικρό δωμάτιο-αποδυτήριο για να αλλάξετε ιδιωτικά και να αφήσετε παλτά — αξίζει τη μικρή διαφορά (περίπου +3–5 €) ειδικά τον χειμώνα!\n• Ηλεκτρονικό Βραχιολάκι (Karszalag): Αυτό είναι το «κλειδί» σας για την είσοδο και για το ντουλάπι/καμπίνα. Προσοχή μην το χάσετε μέσα στο νερό.\n• Σαγιονάρες ΥΠΟΧΡΕΩΤΙΚΕΣ: Από το 2025–2026 δεν επιτρέπεται να περπατάτε ξυπόλυτοι στους διαδρόμους (για ασφάλεια σε βρεγμένα μάρμαρα).\n• Χαμηλή Φωνή & Ενυδάτωση: Ιδίως κάτω από τον ιστορικό οθωμανικό θόλο του Rudas, οι ντόπιοι κρατούν ήσυχο, σχεδόν ιεροτελεστικό τόνο. Μην μένετε πάνω από 15–20′ συνεχόμενα στις πολύ καυτές πισίνες (40°C–42°C) — βγείτε για δροσερό νερό και ποτήρι νερό!\n• Μαγιό, Anti-Κρύωμα & Εναλλακτική: Μεγάλη χειμωνιάτικη ποικιλία σε Decathlon Nyugati Tér + WestEnd (Arena, Oysho, Calzedonia, Sports Direct — Παρ 16:15, 2 στάσεις M3!) για μαγιό, υποχρεωτικές σαγιονάρες & πετσέτα μικροϊνών. Για να μην κρυώσετε: πάρτε ιδιωτική καμπίνα (+1.000 HUF), μείνετε κυρίως στον εσωτερικό οθωμανικό θόλο, φορέστε σκούφο στην ταράτσα αν φυσάει, στεγνώστε 100% μαλλιά μέσα & γυρίστε με 5′ Uber/λεωφορείο στο ξενοδοχείο! Χωρίς λουτρό → Plan B Városháza Park & Αγορές. Το Rudas (14+) είναι ΜΙΚΤΟ όλη μέρα 14 Δεκ–6 Ιαν!'
        ]
      },
      {
        heading: '3. Ödön Lechner — Ο «Γκαουντί της Ουγγαρίας» & Η Szecesszió',
        paragraphs: [
          'Στα τέλη του 19ου αιώνα, ενώ οι περισσότεροι έχτιζαν «γερμανικό» νεομπαρόκ, ο ιδιοφυής αρχιτέκτονας Ödön Lechner ρώτησε: «Γιατί να μην έχουμε δικό μας ουγγρικό στυλ;». Έτσι γεννήθηκε η ουγγρική Secession (Szecesszió): κυματιστές προσόψεις χωρίς σκληρές ευθείες, ανατολίτικα μοτίβα λαϊκής κεντητικής (τουλίπες, παγώνια, μέλισσες), και λαμπερές πολύχρωμες στέγες από άφθαρτο πυρογρανίτη Zsolnay.',
          'Σημεία-διαμάντια πάνω στις βόλτες σας: το Παλάτι Gresham (1906, 2′ από το ξενοδοχείο σας!), το πρώην Ταχυδρομικό Ταμιευτήριο (Hold utca 4, κοντά στην εμπορική καρδιά της Πέστης — κοιτάξτε τις χρυσές κυψέλες και στέγες του Lechner από έξω!) και η στοά Párisi Passage.'
        ]
      }
    ]
  },
  {
    id: 'hb-inventions-souvenirs',
    category: 'culture',
    icon: '💡',
    title: '12 Ουγγρικές Εφευρέσεις, Διάσημοι Ούγγροι & Έξυπνα Σουβενίρ',
    readTime: '5′ ανάγνωση',
    subtitle: 'Από τον Κύβο του Ρούμπικ και το στυλό Biro μέχρι τη Βιταμίνη C από πάπρικα, τον Πούσκας και τι χωρά νόμιμα στη χειραποσκευή Ryanair.',
    sections: [
      {
        heading: '1. Πώς μια Χώρα 9,6 Εκατομμυρίων Άλλαξε τον Κόσμο',
        paragraphs: [
          'Η Ουγγαρία κατέχει ένα από τα υψηλότερα ρεκόρ Νόμπελ κατά κεφαλήν στον πλανήτη (15+ βραβεία, με πιο πρόσφατα το 2023 για τα mRNA εμβόλια της Katalin Karikó και τη φυσική attosecond του Ferenc Krausz!).',
          'Εφευρέσεις που χρησιμοποιείτε καθημερινά:\n• Κύβος του Ρούμπικ (Ernő Rubik, 1974): Ο καθηγητής αρχιτεκτονικής στη Βουδαπέστη τον έφτιαξε αρχικά από ξύλο για να εξηγήσει τη 3D γεωμετρία στους φοιτητές του!\n• Στυλό Διαρκείας «Biro» (László Bíró, 1938): Δημοσιογράφος της Βουδαπέστης που εμπνεύστηκε το στυλό με μπίλια βλέποντας παιδιά να παίζουν με βώλους σε λακκούβες νερού.\n• Βιταμίνη C (Albert Szent-Györgyi, Νόμπελ 1937): Την απομόνωσε για πρώτη φορά σε μεγάλες ποσότητες από... ουγγρική κόκκινη πάπρικα στο Πανεπιστήμιο του Szeged!\n• Αντισηψία & Πλύσιμο Χεριών (Ignác Semmelweis): Ο «σωτήρας των μητέρων» του 19ου αιώνα που ανακάλυψε στη Βουδαπέστη/Βιέννη ότι το πλύσιμο χεριών σώζει ζωές.\n• Αρχιτεκτονική Υπολογιστών (John von Neumann) · Ολογραφία (Dennis Gabor, Νόμπελ) · Ενισχυτής εικόνας TV (Kálmán Tihanyi) · Σιφόνι σόδας (Ányos Jedlik) · Ford Model T (επικεφαλής μηχανικός ο Ούγγρος József Galamb!).'
        ]
      },
      {
        heading: '2. Αστέρια της Κουλτούρας & Η Ελληνική Καρδιά του Πούσκας',
        paragraphs: [
          'Στη Βουδαπέστη γεννήθηκε το 1874 ο θρυλικός μάγος Harry Houdini (ως Erik Weisz), δίδαξε ο Φραντς Λιστ στην Ακαδημία Μουσικής της Andrássy και μεγαλούργησε ο κορυφαίος πολεμικός φωτογράφος Robert Capa.',
          'Ιδιαίτερη ελληνική συγκίνηση: ο «Καλπάζων Συνταγματάρχης» Φέρεντς Πούσκας (Ferenc Puskás) — ο θεός του ουγγρικού ποδοσφαίρου (6–3 στο Γουέμπλεϊ το 1953) — αγάπησε την Ελλάδα και ως προπονητής οδήγησε τον Παναθηναϊκό στον θρυλικό τελικό Κυπέλλου Πρωταθλητριών του 1971!'
        ]
      },
      {
        heading: '3. Τι Αξίζει να Φέρετε Πίσω — Οδηγός Χειραποσκευής!',
        paragraphs: [
          'Επειδή επιστρέφετε με Ryanair (2 χειραποσκευές καμπίνας, ΧΩΡΙΣ παραδοτέα βαλίτσα), ξεχωρίστε τα δώρα σας σε δύο λίστες:',
          '✅ Από την Πόλη / Κεντρική Αγορά (στερεά — περνάνε καμπίνα!): Πάνινα σακουλάκια ή μεταλλικά κουτάκια γλυκιά/καπνιστή πάπρικα Szeged, ολόκληρο σαλάμι Pick Téliszalámi, σοκολατάκια Szaloncukor (Stühmer/Szamos), αμυγδαλωτά Szamos & σουβενίρ Κύβος του Ρούμπικ.\n✈️ Υγρά (ΜΟΝΟ από Airport Duty Free!): Τα μπουκάλια Tokaji Aszú, Unicum, Pálinka ή τα μεγάλα βαζάκια πάστας/μελιού άνω των 100ml ΔΕΝ περνούν τον έλεγχο ασφαλείας! Θα βρείτε εξαιρετικό Tokaji & Zwack Unicum στο Heinemann Duty Free (SkyCourt του BUD, αμέσως μετά τον έλεγχο ασφαλείας), σφραγισμένα νόμιμα για να τα πάρετε στην καμπίνα!'
        ],
        callout: '🎁 Bonus ιδέα για την κουζίνα σας: Ένα σωληνάριο πικάντικης κρέμας γκούλας (Gulyáskrém, <100g περνάει και στην τσάντα καμπίνας!) κάνει θαύματα στις χειμωνιάτικες σούπες στο σπίτι.'
      }
    ]
  }
];

export const STREET_FOOD_LEXICON = [
  {
    name: 'Lángos',
    price: '3,00 – 6,00 €',
    desc: 'Τραγανή τηγανητή ζύμη με σκόρδο, ξινή κρέμα (tejföl) & τυρί. Κορυφαίο στο Retró Lángos & στην Κεντρική Αγορά.'
  },
  {
    name: 'Kürtőskalács (Καμινάδα)',
    price: '3,50 – 6,00 €',
    desc: 'Ζεστή ζύμη στα κάρβουνα με κανέλα, καρύδι ή κακάο (δοκιμάστε και αλμυρό Kürtős Stew με γκούλας μέσα).'
  },
  {
    name: 'Kolbász & Mangalica',
    price: '5,00 – 8,50 €',
    desc: 'Πικάντικα ψητά ουγγρικά λουκάνικα πάπρικας και χοιρινό Mangalica με μουστάρδα & ζυμωτό ψωμί.'
  },
  {
    name: 'Töltött Káposzta',
    price: '6,00 – 8,50 €',
    desc: 'Αργομαγειρεμένοι λαχανοντολμάδες με καπνιστό κρέας, πάπρικα & ξινή κρέμα — το πιο χορταστικό πιάτο των αγορών.'
  },
  {
    name: 'Forralt Bor & Pálinka',
    price: '3,50 – 5,00 €',
    desc: 'Αρωματικό ζεστό κρασί με κανέλα & γαρύφαλλο ή παραδοσιακό φρουτώδες απόσταγμα Pálinka.'
  },
  {
    name: 'Tokaji Aszú & Bejgli',
    price: 'Tokaji 22–35 € (φιάλη)',
    desc: 'Το χρυσό γλυκό κρασί της Ουγγαρίας (5–6 Puttonyos) & το χριστουγεννιάτικο ρολό Bejgli με καρύδι ή παπαρουνόσπορο.'
  }
];

export const HUNGARIAN_PUBS_CATALOG = [
  {
    id: 'pub-lanchid',
    name: 'Lánchíd Söröző',
    badge: '⭐ Επιλογή Πέμπτης',
    rating: '4,7★',
    reviews: '5,3K',
    area: 'Fő u. 4 · Βούδα',
    walkFromHotel: '5′ από ξενοδοχείο',
    hours: 'Καθημερινά 12:00–23:00',
    priceHint: '14–22 € / άτομο',
    tags: ['pub', 'late', 'near'],
    dishes: ['🍖 Κότσι (Csülök)', '🍲 Γκούλας', '🥩 Σνίτσελ', '🌭 Λουκάνικα', '🍺 Βαρελίσια Μπίρα', '🍷 Ουγγρικό Κρασί'],
    desc: 'Αυθεντική, ζεστή ξύλινη ουγγρική μπυραρία-pub στη βάση της Γέφυρας Αλυσίδων με τεράστιες μερίδες, τραγανό κότσι, σνίτσελ, σούπα γκούλας & παγωμένη βαρελίσια μπίρα.',
    tip: 'Η κλειδωμένη επιλογή σας για Πέμπτη βράδυ (20:30) μετά τη βόλτα στη Βούδα (Hadik / Várkert Bazár) — επιστροφή σε 5′ πεζή πάνω από τη γέφυρα.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Lanchid+Sorozo+Fo+utca+4+Budapest'
  },
  {
    id: 'pub-vigvarju',
    name: 'VígVarjú Étterem',
    badge: '✓ Κρατημένο Τετ 20:30',
    rating: '4,7★',
    reviews: '4,6K',
    area: 'Vigadó tér 2 · Δούναβης',
    walkFromHotel: '5′ από ξενοδοχείο',
    hours: 'Καθημερινά 12:00–23:30',
    priceHint: '18–28 € / άτομο',
    tags: ['tavern', 'late', 'near'],
    dishes: ['🍲 Γκούλας', '🥩 Σνίτσελ', '🦆 Πάπια', '🍺 Βαρελίσια Μπίρα', '🍷 Ουγγρικό Κρασί'],
    desc: 'Ζεστό, φιλόξενο ουγγρικό εστιατόριο ακριβώς πάνω στην πλατεία της κρουαζιέρας (Vigadó tér), ιδανικό για το πρώτο βράδυ με αυθεντικές σούπες, σνίτσελ, πάπια & καλό κρασί.',
    tip: 'Έχετε ήδη κράτηση Τετάρτη 16/12 στις 20:30 (2 άτομα) — αμέσως μετά την κρουαζιέρα στον Δούναβη!',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=VigVarju+Etterem+Vigado+ter+2+Budapest'
  },
  {
    id: 'pub-porc-prezli',
    name: 'Pörc & Prézli Étterem',
    badge: '⏳ Αίτημα Σαβ 20:30',
    rating: '4,6★',
    reviews: '4,4K',
    area: 'Lázár u. 1 · Όπερα',
    walkFromHotel: '8′ από ξενοδοχείο',
    hours: 'Καθημερινά 12:00–23:30',
    priceHint: '18–26 € / άτομο',
    tags: ['tavern', 'late', 'near'],
    dishes: ['🥩 Σνίτσελ & Κροκέτα', '🥓 Τραγανό Pörc', '🍲 Γκούλας', '🦆 Πάπια', '🍺 Craft Μπίρες', '🍷 Ουγγρικό Κρασί'],
    desc: 'Ατμοσφαιρικό ξύλινο ουγγρικό εστιατόριο δίπλα στην Όπερα (το όνομα σημαίνει πανσέτα & φρυγανιά) με επικό σνίτσελ, πάπια, γκούλας, craft μπίρες & ζωντανή μουσική.',
    tip: 'Έχει σταλεί αίτημα κράτησης για Σάββατο 19/12 στις 20:30 — αποχαιρετιστήριο βράδυ!',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Porc+es+Prezli+Etterem+Lazar+utca+1+Budapest'
  },
  {
    id: 'pub-belvarosi-lugas',
    name: 'Belvárosi Lugas Vendéglő',
    badge: '🔥 #1 Πρόταση Παρ',
    rating: '4,6★',
    reviews: '5,8K',
    area: 'Bajcsy-Zsilinszky út 15 · Βασιλική',
    walkFromHotel: '6′ από ξενοδοχείο',
    hours: 'Καθημερινά 11:30–23:00',
    priceHint: '14–22 € / άτομο',
    tags: ['tavern', 'late', 'near'],
    dishes: ['🍲 Σούπα Γκούλας', '🥩 Γιγάντιο Σνίτσελ', '🦆 Ψητή Πάπια', '🌭 Λουκάνικα', '🍺 Βαρελίσια Μπίρα', '🍷 Κρασί'],
    desc: 'Κλασική, ζεστή ξύλινη ουγγρική ταβέρνα δίπλα στη Βασιλική — πλούσια σούπα γκούλας, τραγανό σνίτσελ, ψητή πάπια με κόκκινο λάχανο, λουκάνικα, μπίρα & ουγγρικά κρασιά.',
    tip: 'Ιδανική #1 επιλογή για Παρασκευή 18/12 (20:30) — μόλις 6′ περπάτημα πίσω στο Mamaison VIBE.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Belvarosi+Lugas+Restaurant+Bajcsy-Zsilinszky+ut+15+Budapest'
  },
  {
    id: 'pub-paprika-vendeglo',
    name: 'Paprika Vendéglő',
    badge: '🪵 Αυθεντική Τσάρντα',
    rating: '4,6★',
    reviews: '16K',
    area: 'Dózsa György út 72 · Πάρκο/M1',
    walkFromHotel: '10′ με Μετρό M1',
    hours: 'Καθημερινά 12:00–23:00',
    priceHint: '14–22 € / άτομο',
    tags: ['tavern', 'late'],
    dishes: ['🍲 Γκούλας σε Καζανάκι', '🍖 Ψητό Κότσι (Csülök)', '🥩 Σνίτσελ', '🌭 Λουκάνικα', '🍺 Μπίρα & Κρασί'],
    desc: 'Ίσως η πιο φημισμένη ξύλινη ρουστίκ τσάρντα της Βουδαπέστης! Κρεμαστές πάπρικες, τεράστιο καζανάκι γκούλας, κότσι με πατάτες φούρνου, σνίτσελ, πιατέλες για 2 & ζεστή ατμόσφαιρα.',
    tip: 'Ακριβώς δίπλα στο Πάρκο Városliget (στάση Hősök tere στο M1) — θέλει κράτηση μέρες πριν!',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Paprika+Vendeglo+Dozsa+Gyorgy+ut+72+Budapest'
  },
  {
    id: 'pub-stex-haz',
    name: 'Stex Ház',
    badge: '🍺 Ιστορική Μπυραρία',
    rating: '4,6★',
    reviews: '10K',
    area: 'József krt. 55–57 · 8ο Διαμ.',
    walkFromHotel: '12′ με ΜΜΜ / Τραμ',
    hours: 'Κυρ–Πεμ 11:30–23:00 · Παρ–Σαβ 11:30–00:00',
    priceHint: '14–22 € / άτομο',
    tags: ['pub', 'late'],
    dishes: ['🍲 Σούπα Γκούλας', '🥩 Τριπλό Σνίτσελ', '🍖 Πιατέλα Stex Tál', '🌭 Λουκάνικα & Κότσι', '🍺 Βαρελίσια Μπίρα'],
    desc: 'Μεγάλη, ζεστή ιστορική μπυραρία-εστιατόριο με ξύλινο μπαρ, βαρελίσια μπίρα, αχνιστό γκούλας, τραγανές παναρισμένες μπριζόλες, πιατέλες κρεατικών & Somlói galuska.',
    tip: 'Παρασκευή–Σάββατο μένει ανοιχτή έως 00:00 — τέλεια για αργό ποτό-φαγητό σε στυλ beer pub!',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Stex+Haz+Jozsef+korut+55-57+Budapest'
  },
  {
    id: 'pub-korhely',
    name: 'Korhely Faloda & Daloda',
    badge: '🌙 Ανοιχτό έως 00:00',
    rating: '4,5★',
    reviews: '5,2K',
    area: 'Liszt Ferenc tér 7 · 6ο Διαμ.',
    walkFromHotel: '14′ από ξενοδοχείο',
    hours: 'Καθημερινά 12:00–00:00',
    priceHint: '13–20 € / άτομο',
    tags: ['pub', 'tavern', 'late'],
    dishes: ['🍲 Σούπα Γκούλας', '🥩 Σνίτσελ', '🥘 Πέρκελτ', '🥞 Κρέπα Gundel', '🍺 Βαρελίσια Μπίρα', '🍷 Κρασί'],
    desc: 'Ζωντανή ουγγρική ταβέρνα-μπυραρία στην καρδιά της Liszt Ferenc tér — σούπα γκούλας, χοιρινά μεζεδάκια, σνίτσελ, λουκάνικα, φρεσκοψημένο ψωμί, μπίρες & καλό κρασί.',
    tip: 'Μένει ανοιχτή έως 00:00 κάθε βράδυ και βολεύει τέλεια μετά τις αγορές ή τις μπίρες στο κέντρο.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Korhely+Faloda+Daloda+Liszt+Ferenc+ter+7+Budapest'
  },
  {
    id: 'pub-ferdinand',
    name: 'Ferdinánd Monarchia & Cseh Sörház',
    badge: '🍻 Θολωτή Μπυραρία',
    rating: '4,6★',
    reviews: '3,6K',
    area: 'Király u. 76 · 6ο Διαμ.',
    walkFromHotel: '15′ από ξενοδοχείο',
    hours: 'Δευ–Παρ 11:30–22:00 · Σαβ–Κυρ 12:00–22:00',
    priceHint: '13–20 € / άτομο',
    tags: ['pub'],
    dishes: ['🍖 Κότσι & Αρνάκι', '🦆 Ψητή Πάπια', '🍲 Γκούλας', '🥩 Σνίτσελ', '🍺 Τσέχικες Craft Μπίρες', '🍷 Ουγγρικά Ερυθρά'],
    desc: 'Πέτρινη θολωτή κάβα-μπυραρία (Αυστροουγγρική ατμόσφαιρα) στην Király utca με κορυφαίες βαρελίσιες τσέχικες & ουγγρικές μπίρες, πάπια, αρνίσιο κότσι, σνίτσελ & γκούλας.',
    tip: 'Κλείνει 22:00, οπότε είναι ιδανική για νωρίς το βράδυ (~19:30–20:00) ή μεσημεριανή στάση.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ferdinand+Monarchia+Etterem+Kiraly+utca+76+Budapest'
  },
  {
    id: 'pub-jaromir',
    name: 'Jaromír a Templomhoz',
    badge: '🍺 Γνήσια Beer Pub',
    rating: '4,6★',
    reviews: '2,5K',
    area: 'Lőrinc Pap tér 4 · 8ο Διαμ.',
    walkFromHotel: '15′ με ΜΜΜ',
    hours: 'Δευ–Πεμ 15:00–23:00 · Παρ–Κυρ 12:00–23:00',
    priceHint: '10–17 € / άτομο',
    tags: ['pub', 'late'],
    dishes: ['🌭 Λουκάνικα στη Μπίρα', '🥩 Τηγανητό Τυρί & Σνίτσελ', '🍖 Κότσι / Ribs', '🍺 Βαρελίσια Μπίρα'],
    desc: 'Αγαπημένη γειτονική μπυραρία ντόπιων σε ήσυχη πλατεία με εκκλησία — ξύλινα τραπέζια, τρομερές κάνουλες τσέχικης μπίρας, τηγανητά σνακ, λουκάνικα & χορταστικά πιάτα pub.',
    tip: 'Εξαιρετική αν θέλετε αυθεντική pub ατμόσφαιρα μακριά από τα τουριστικά μονοπάτια (έως 23:00).',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jaromir+a+Templomhoz+Lorinc+Pap+ter+4+Budapest'
  },
  {
    id: 'pub-retek',
    name: 'Retek Bisztró & Retek Mini',
    badge: '🏆 4,9★ · 1′ από σας',
    rating: '4,9★',
    reviews: '7,2K',
    area: 'Mérleg u. 10 & Nádor u. 5',
    walkFromHotel: '1′ από ξενοδοχείο!',
    hours: 'Καθημερινά 12:00–16:00 & 18:00–22:00',
    priceHint: '16–24 € / άτομο',
    tags: ['tavern', 'near'],
    dishes: ['🍲 Σούπα Γκούλας', '🦆 Τραγανή Πάπια', '🥘 Κοτόπουλο Paprikash', '🍷 Ουγγρικά Κρασιά'],
    desc: 'Με βαθμολογία 4,9★, το Retek Mini είναι στην ίδια οδό με το ξενοδοχείο σας (Mérleg u. 10)! Σπιτική ουγγρική κουζίνα σε πολύ ζεστό περιβάλλον με σούπα γκούλας, πάπια & paprikash.',
    tip: 'Κλείνει 22:00 (τελευταία παραγγελία ~21:15) — ιδανικό για μεσημέρι ή νωρίς βράδυ 19:30–20:00!',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Retek+Bisztro+Budapest'
  },
  {
    id: 'pub-hungarikum',
    name: 'Hungarikum Bisztró',
    badge: '🎻 Καρό Τραπεζομάντηλα',
    rating: '4,7★',
    reviews: '10,9K',
    area: 'Steindl Imre u. 13 · Κοινοβούλιο',
    walkFromHotel: '7′ από ξενοδοχείο',
    hours: 'Καθημερινά 12:00–14:30 & 18:00–22:00',
    priceHint: '18–26 € / άτομο',
    tags: ['tavern', 'near'],
    dishes: ['🍲 Σούπα Γκούλας', '🍖 Κότσι (Csülök)', '🦆 Πάπια με Λάχανο', '🥬 Ντολμάδες Λάχανο', '🍷 Κρασί & Pálinka'],
    desc: 'Μικρή, ζεστή σπιτική ταβέρνα με κόκκινα καρό τραπεζομάντηλα, παραδοσιακή μουσική cimbalom το βράδυ, κότσι, πάπια, γκούλας & κέρασμα pálinka.',
    tip: 'Κλείνει στις 22:00 & γεμίζει μέρες πριν — τέλεια για νωρίς δείπνο στις 18:00–19:30.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hungarikum+Bisztro+Budapest'
  },
  {
    id: 'pub-pilvax',
    name: 'Pilvax Kávéház és Étterem',
    badge: '🏆 4,9★ Ιστορικό',
    rating: '4,9★',
    reviews: '2,2K',
    area: 'Pilvax köz 3 · 5ο Διαμ.',
    walkFromHotel: '7′ από ξενοδοχείο',
    hours: 'Καθημερινά 12:00–23:00',
    priceHint: '16–24 € / άτομο',
    tags: ['tavern', 'late', 'near'],
    dishes: ['🍲 Γκούλας & Μοσχαρόσουπα', '🥩 Σνίτσελ', '🦆 Πάπια', '🍷 Ουγγρικά Κρασιά', '🍺 Μπίρα'],
    desc: 'Ιστορικό κτίριο με 4,9★ στην καρδιά της Πέστης — πολύ θερμή εξυπηρέτηση, κλασικά ουγγρικά μαγειρευτά, τραγανό σνίτσελ, σούπες & πλούσια κάβα.',
    tip: 'Ανοιχτό έως 23:00 σε ήσυχο πεζόδρομο, 7′ από το ξενοδοχείο!',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Pilvax+Kavehaz+es+Etterem+Pilvax+koz+3+Budapest'
  },
  {
    id: 'pub-szazeves',
    name: 'Százéves Étterem',
    badge: '🕯️ Ταβέρνα από το 1831',
    rating: '4,7★',
    reviews: '9,5K',
    area: 'Piarista u. 2 · 5ο Διαμ.',
    walkFromHotel: '8′ από ξενοδοχείο',
    hours: 'Δευ 13:00–23:00 · Τρι–Κυρ 12:00–23:00',
    priceHint: '18–28 € / άτομο',
    tags: ['tavern', 'late', 'near'],
    dishes: ['🍲 Γκούλας & Σούπα Φασολάδα Jókai', '🦆 Πάπια', '🥩 Σνίτσελ', '🍷 Tokaji & Ερυθρά', '🍺 Μπίρα'],
    desc: 'Το παλαιότερο εστιατόριο της Πέστης (από το 1831) — ζεστή μπαρόκ αίθουσα με ξύλινη επένδυση, παραδοσιακές σούπες, κρέατα, πιάτα κατσαρόλας & κρασιά.',
    tip: 'Ανοιχτό έως 23:00 (2′ από τη Váci utca & Δούναβη).',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Szazeves+Etterem+Piarista+utca+2+Budapest'
  },
  {
    id: 'pub-bem-sorozo',
    name: 'Bem Étterem - Söröző',
    badge: '🍺 Αυθεντικό Söröző Βούδας',
    rating: '4,6★',
    reviews: '3,4K',
    area: 'Bem József tér 1 · Βούδα',
    walkFromHotel: '14′ πεζή / 1 στάση',
    hours: 'Καθημερινά 11:00–22:00',
    priceHint: '11–17 € / άτομο',
    tags: ['pub', 'tavern'],
    dishes: ['🥩 Γιγάντιο Σνίτσελ', '🍖 Χοιρινό Πανέ / Κότσι', '🍲 Γκούλας', '🌭 Λουκάνικα', '🍺 Βαρελίσια Μπίρα'],
    desc: 'Παλιομοδίτικη, πάμφθηνη και σούπερ αυθεντική ουγγρική μπυραρία-ταβέρνα στη Βούδα γεμάτη ντόπιους — τεράστια σνίτσελ που βγαίνουν έξω από το πιάτο & βαρελίσια μπίρα!',
    tip: 'Κλείνει 22:00 — φανταστική εναλλακτική αν είστε στη Βούδα νωρίτερα.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bem+Etterem+Bem+Jozsef+ter+1+Budapest'
  },
  {
    id: 'pub-bestia',
    name: 'BESTIA',
    badge: '🔥 Gastropub & Grill',
    rating: '4,6★',
    reviews: '8,7K',
    area: 'Szent István tér 9 · Βασιλική',
    walkFromHotel: '4′ από ξενοδοχείο',
    hours: 'Καθημερινά 11:00–00:00',
    priceHint: '18–28 € / άτομο',
    tags: ['pub', 'late', 'near'],
    dishes: ['🔥 BBQ Ribs & Steaks', '🍖 Josper Χοιρινά', '🍺 Craft Μπίρες στη Βρύση', '🍷 Ουγγρικό Κρασί'],
    desc: 'Ζωντανό, ζεστό gastropub μπροστά στη φωτισμένη Βασιλική του Αγίου Στεφάνου με τεράστια ποικιλία σε ουγγρικές craft μπίρες στη βρύση, κάρβουνα Josper & καλά κρασιά.',
    tip: 'Μόλις 4′ από το ξενοδοχείο — ανοιχτό έως τα μεσάνυχτα κάθε μέρα.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=BESTIA+Szent+Istvan+ter+9+Budapest'
  },
  {
    id: 'pub-vakvarju-pest',
    name: 'VakVarjú Restaurant (Pest)',
    badge: '🎹 Ζωντανό Πιάνο',
    rating: '4,6★',
    reviews: '18,8K',
    area: 'Paulay Ede u. 7 · Όπερα',
    walkFromHotel: '7′ από ξενοδοχείο',
    hours: 'Καθημερινά 11:30–23:30',
    priceHint: '17–25 € / άτομο',
    tags: ['tavern', 'late', 'near'],
    dishes: ['🍲 Σούπα Γκούλας', '🥩 Σνίτσελ Βιεννουά', '🦆 Πάπια', '🍺 Βαρελίσια Μπίρα', '🍷 Κρασί'],
    desc: 'Πολύ ζεστό, φιλόξενο στέκι ντόπιων δίπλα στην Όπερα (αδερφάκι του VígVarjú) με ζωντανό πιάνο το βράδυ, κλασικά ουγγρικά πιάτα, σνίτσελ, σούπες, κρασιά & μπίρες.',
    tip: 'Εύκολη online κράτηση & σταθερά υψηλή ποιότητα έως τις 23:30.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=VakVarju+Restaurant+Paulay+Ede+utca+7+Budapest'
  },
  {
    id: 'pub-spiler',
    name: 'Spíler BistroPub',
    badge: '🌙 BistroPub έως 01:00',
    rating: '4,5★',
    reviews: '14K',
    area: 'Király u. 13 · Gozsdu Udvar',
    walkFromHotel: '10′ από ξενοδοχείο',
    hours: 'Παρ–Σαβ 11:30–01:00 (Κυρ–Πεμ 00:00)',
    priceHint: '15–24 € / άτομο',
    tags: ['pub', 'late', 'near'],
    dishes: ['🍖 BBQ Ribs & Κρέατα', '🍔 Burgers & Pub Bites', '🍺 Craft Μπίρες', '🍷 Ουγγρικά Κρασιά'],
    desc: 'Ζεστό, ζωηρό bistro-pub στην είσοδο της στοάς Gozsdu Udvar με τούβλο, μπαρ, ουγγρικές craft μπίρες, κρασιά και πολύ γευστικά grill/pub πιάτα έως αργά.',
    tip: 'Αν θέλετε κάτι ζωντανό μετά τις 23:00 — Παρασκευή & Σάββατο μένει ανοιχτό έως τη 01:00!',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Spiler+BistroPub+Kiraly+utca+13+Budapest'
  }
];

export const ALTERNATIVES_EARLY = [
  {
    name: 'Retek Bisztró & Retek Mini (1′ από ξενοδοχείο!)',
    note: 'Κορυφαίο 4,9★ σπιτικό ουγγρικό δίπλα ακριβώς στο Mamaison VIBE (Mérleg u. 10 & Nádor u. 5 — κλείνει 22:00).',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Retek+Bisztro+Budapest'
  },
  {
    name: 'Hungarikum Bisztró',
    note: 'Αυθεντικό γκούλας, κότσι & πάπια 7′ από το ξενοδοχείο (4,7★ · 10,9K · κλείνει 22:00, υποχρεωτική κράτηση).',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hungarikum+Bisztro+Budapest'
  },
  {
    name: 'Stand25 Bisztró',
    note: 'Bib Gourmand στη Βούδα (κλείνει νωρίτερα ~22:00 — αν κάποια μέρα θελήσετε καθιστό μεσημεριανό).',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Stand25+Bisztro+Budapest'
  },
  {
    name: 'Menza Étterem',
    note: 'Ζωντανό retro-chic ουγγρικό μπιστρό στην πλατεία Liszt Ferenc tér με καλό φαγητό, κρασιά & κοκτέιλ (4,5★ · 23,9K · έως 23:30).',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Menza+Etterem+Budapest'
  },
  {
    name: 'Jónás Craft Beer House',
    note: 'Craft μπίρες με θέα στον Δούναβη στη Βούδα (εναλλακτική του KEG sörművház).',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jonas+Craft+Beer+House+Budapest'
  },
  {
    name: 'New York Café & Café Gerbeaud',
    image: 'images/12-new-york-cafe.jpg',
    note: 'Ιστορικά καφέ για φωτογραφίες/γλυκό Dobos Torta — στο New York Café έχει συχνά ουρά 30–45′ χωρίς κράτηση (προτιμήστε 14:30–15:30).',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=New+York+Cafe+Budapest'
  }
];

export const DEADLINES = [
  {
    id: 'dl-dinners',
    when: 'Τρίτη 15/12 (Απόψε)',
    title: 'Τελευταία Κράτηση Βραδινού: Lánchíd Söröző (3/4 ✓!)',
    detail: '✓ Επιβεβαιωμένα: VígVarjú (Τετ 20:30), Belvárosi Lugas (Παρ 20:00) & Pörc & Prézli (Σαβ 20:30). Απομένει μόνο το Lánchíd Söröző (Πεμ 20:30 · +36 1 214 3144 · κουζίνα έως 22:00), συν προαιρετικά Κρουαζιέρα Τετάρτης & Λουτρά Rudas (Σαβ).',
    urgent: true
  },
  {
    id: 'dl-aegean',
    when: '✓ Ολοκληρώθηκε (Δευ 14/12)',
    title: 'Aegean A3 876 Mobile Check-in (2/2 ✓)',
    detail: 'Και τα 2 Mobile Boarding Passes έχουν σταλεί στο Gmail σας. Αποθηκεύστε τα σε Wallet / screenshot πριν το αεροδρόμιο.',
    urgent: false,
    defaultDone: true
  },
  {
    id: 'dl-ryanair',
    when: 'Πριν την Κυριακή 20/12',
    title: 'Ryanair App & Check-in (Θέσεις 31A & 31B)',
    detail: 'Με κρατημένες θέσεις το check-in είναι ανοιχτό. Υποχρεωτικά ψηφιακό boarding pass στο Ryanair App.',
    urgent: false
  },
  {
    id: 'dl-departure',
    when: 'Αύριο Τετ 16/12, 08:30',
    title: 'Mega Air Parking (ATH) & Offline Ανανέωση',
    detail: 'Άφιξη 08:30 στην Έξοδο Κ1 (δωρεάν shuttle), έλεγχος ενεργοποίησης BudapestGO & Uber/Bolt στο κινητό, και άνοιγμα του οδηγού μία φορά με internet για 100% offline ανάγνωση στο αεροπλάνο.',
    urgent: true
  }
];

export const FLIGHTS = [
  {
    id: 'outbound',
    label: 'ΑΝΑΧΩΡΗΣΗ · ΤΕΤ 16/12',
    airline: 'Aegean Airlines A3 876',
    route: 'Αθήνα (ATH) 11:00 → Βουδαπέστη (BUD) 12:00',
    duration: 'Διάρκεια 2ω (τοπική −1 ώρα)',
    fare: 'Economy (V) Light · 1 τεμάχιο καμπίνας (χειραποσκευή έως 8kg Ή 1 προσωπικό αντικείμενο)',
    note: '✓ Mobile check-in ολοκληρώθηκε (Δευ 14/12 · 2/2 επιβάτες)! Τα 2 Mobile Boarding Passes βρίσκονται στο Gmail σας (κρατήστε τα και σε Wallet/screenshot). Αναχώρηση για Mega Air Parking (Έξοδος Κ1) στις 08:30.'
  },
  {
    id: 'return',
    label: 'ΕΠΙΣΤΡΟΦΗ · ΚΥΡ 20/12',
    airline: 'Ryanair FR 1243',
    route: 'Βουδαπέστη (BUD) 16:05 → Αθήνα (ATH) 19:05',
    duration: 'Διάρκεια 2ω',
    fare: 'Regular · Priority & 2 Cabin Bags · Θέσεις 31A & 31B',
    note: 'Αναχώρηση με Uber 12:20–12:30 για άφιξη στο BUD ~13:05 (~3ω πριν). Με χειραποσκευές & online check-in, έλεγχος ασφαλείας από Terminal 2A. Απαραίτητο ψηφιακό boarding pass στο Ryanair App · Power banks (έως 2 τεμ., ≤100Wh) ΜΟΝΟ κάτω από το κάθισμα.'
  }
];

export const PARKING_ATH = {
  name: 'Mega Air Parking (Αεροδρόμιο Αθηνών · ParkAround)',
  status: '✓ Επιβεβαιωμένη Κράτηση',
  address: 'Έξοδος Κ1 – Τοπικές Οδοί (Ελ. Βενιζέλος ATH)',
  dates: 'Τετ 16/12, 08:30 → Κυρ 20/12, 20:00',
  grace: '+12 ώρες & 30′ δωρεάν επιπλέον χρόνος (για πρόωρη άφιξη ή καθυστέρηση)',
  cost: '35,00 € στο ταμείο κατά την επιστροφή (Κάρτα / Μετρητά / IRIS)',
  departureNote:
    'Αναφέρετε στο ταμείο ότι έχετε κράτηση ParkAround (ελέγξτε να τυπωθεί ο κωδικός στο απόκομμα), αφήνετε κλειδιά (24ωρη φύλαξη/CCTV) & παίρνετε το πρώτο διαθέσιμο δωρεάν shuttle bus.',
  returnNote:
    'Μόλις βγείτε στην περιοχή παραλαβής επιβατών (μετά τις 19:05), ζητήστε παραλαβή από το ParkAround app ή καλέστε ένα από τα τηλέφωνα του πάρκινγκ.',
  phones: [
    { label: '📞 Κινητό Shuttle', tel: '+306986984060', display: '698 698 4060' },
    { label: '📞 Σταθερό', tel: '+302106620437', display: '210 662 0437' }
  ],
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mega+Air+Parking+Athens+Airport'
};

export const TRANSFERS = {
  uberArrivalUrl: UBER_LINKS.arrival,
  uberReturnUrl: UBER_LINKS.return,
  arrivalBusUrl:
    'https://www.google.com/maps/dir/Budapest,+%CE%94%CE%B9%CE%B5%CE%B8%CE%BD%CE%AD%CF%82+%CE%91%CE%B5%CF%81%CE%BF%CE%B4%CF%81%CF%8C%CE%BC%CE%B9%CE%BF+%CE%92%CE%BF%CF%85%CE%B4%CE%B1%CF%80%CE%AD%CF%83%CF%84%CE%B7%CF%82,+%CE%9F%CF%85%CE%B3%CE%B3%CE%B1%CF%81%CE%AF%CE%B1/Budapest,+Mamaison+Vibe+Hotel+Downtown+Budapest,+M%C3%A9rleg+utca+4,+Ma%C4%8Farsko/data=!4m14!4m13!1m5!1m1!19sChIJC4Y5_qTBQUcRoZpDUKb2pEw!2m2!1d19.2540305!2d47.438516!1m5!1m1!19sChIJi30qsrHdQUcRbxdt9aincTA!2m2!1d19.0485533!2d47.4995293!3e3',
  arrivalCarUrl:
    'https://www.google.com/maps/dir/Budapest,+%CE%94%CE%B9%CE%B5%CE%B8%CE%BD%CE%AD%CF%82+%CE%91%CE%B5%CF%81%CE%BF%CE%B4%CF%81%CF%8C%CE%BC%CE%B9%CE%BF+%CE%92%CE%BF%CF%85%CE%B4%CE%B1%CF%80%CE%AD%CF%83%CF%84%CE%B7%CF%82,+%CE%9F%CF%85%CE%B3%CE%B3%CE%B1%CF%81%CE%AF%CE%B1/Budapest,+Mamaison+Vibe+Hotel+Downtown+Budapest,+M%C3%A9rleg+utca+4,+Ma%C4%8Farsko/data=!4m14!4m13!1m5!1m1!19sChIJC4Y5_qTBQUcRoZpDUKb2pEw!2m2!1d19.2540305!2d47.438516!1m5!1m1!19sChIJi30qsrHdQUcRbxdt9aincTA!2m2!1d19.0485533!2d47.4995293!3e0',
  returnBusUrl:
    'https://www.google.com/maps/dir/Budapest,+Mamaison+Vibe+Hotel+Downtown+Budapest,+M%C3%A9rleg+utca+4,+Ma%C4%8Farsko/Budapest,+%CE%94%CE%B9%CE%B5%CE%B8%CE%BD%CE%AD%CF%82+%CE%91%CE%B5%CF%81%CE%BF%CE%B4%CF%81%CF%8C%CE%BC%CE%B9%CE%BF+%CE%92%CE%BF%CF%85%CE%B4%CE%B1%CF%80%CE%AD%CF%83%CF%84%CE%B7%CF%82,+%CE%9F%CF%85%CE%B3%CE%B3%CE%B1%CF%81%CE%AF%CE%B1/data=!4m14!4m13!1m5!1m1!19sChIJi30qsrHdQUcRbxdt9aincTA!2m2!1d19.0485533!2d47.4995293!1m5!1m1!19sChIJC4Y5_qTBQUcRoZpDUKb2pEw!2m2!1d19.2540305!2d47.438516!3e3',
  returnCarUrl:
    'https://www.google.com/maps/dir/Budapest,+Mamaison+Vibe+Hotel+Downtown+Budapest,+M%C3%A9rleg+utca+4,+Ma%C4%8Farsko/Budapest,+%CE%94%CE%B9%CE%B5%CE%B8%CE%BD%CE%AD%CF%82+%CE%91%CE%B5%CF%81%CE%BF%CE%B4%CF%81%CF%8C%CE%BC%CE%B9%CE%BF+%CE%92%CE%BF%CF%85%CE%B4%CE%B1%CF%80%CE%AD%CF%83%CF%84%CE%B7%CF%82,+%CE%9F%CF%85%CE%B3%CE%B3%CE%B1%CF%81%CE%AF%CE%B1/data=!4m14!4m13!1m5!1m1!19sChIJi30qsrHdQUcRbxdt9aincTA!2m2!1d19.0485533!2d47.4995293!1m5!1m1!19sChIJC4Y5_qTBQUcRoZpDUKb2pEw!2m2!1d19.2540305!2d47.438516!3e0'
};

export const PACKING_LIST = [
  { id: 'pk-1', text: 'Ισοθερμικές μπλούζες & κολάν (ιδίως για Πέμπτη στη Βούδα)' },
  { id: 'pk-2', text: 'Ζεστό μπουφάν, κασκόλ, σκούφος & γάντια' },
  { id: 'pk-3', text: 'Αδιάβροχα & άνετα παπούτσια περπατήματος (~40 χλμ.)' },
  { id: 'pk-4', text: 'Μικρή ομπρέλα / αδιάβροχο (για Σάββατο & Κυριακή)' },
  { id: 'pk-5', text: 'Αν αποφασίσετε Λουτρά Rudas (Σάββατο, προαιρετικά): αγορά μαγιό, σαγιονάρας & πετσέτας μικροϊνών την Παρ. σε Decathlon Nyugati & WestEnd (Arena/Oysho/Calzedonia) — σκούφος για την ταράτσα!' },
  { id: 'pk-6', text: 'Power banks (έως 2 τεμ., ≤100Wh — μόνο κάτω από το κάθισμα στη Ryanair)' },
  { id: 'pk-7', text: 'Ταυτότητα / Διαβατήριο, κάρτα Revolut/Apple Pay & Ευρωπαϊκή Κάρτα Ασφάλισης' },
  { id: 'pk-8', text: 'Εφαρμογές στο κινητό: Uber (με συνδεδεμένη κάρτα), Ryanair App, ParkAround, BudapestGO, Google Maps (+ Bolt ως backup)' }
];

export const BUDAPESTGO_INFO = {
  androidPackage: 'hu.webvalto.bkkfutar',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=hu.webvalto.bkkfutar',
  appStoreUrl: 'https://apps.apple.com/us/app/budapestgo/id916193835',
  webUrl: 'https://bkk.hu/en/tickets-and-passes/budapestgo/',
  recommendation:
    'Επειδή το ξενοδοχείο είναι στο απόλυτο κέντρο και περπατάτε πολύ, συνήθως σας συμφέρουν απλά εισιτήρια (500 HUF) ή δεσμίδα 10 εισιτηρίων (4.500 HUF) στο BudapestGO — 24ωρη κάρτα (2.750 HUF) συμφέρει μόνο αν κάνετε 6+ διαδρομές την ίδια μέρα.',
  rules: [
    'Επικύρωση ΠΡΙΝ επιβιβαστείτε: Στο BudapestGO σκανάρετε το QR code έξω από τις πόρτες (τραμ/λεωφορείο) ή ακουμπάτε το κινητό στο NFC sticker στην είσοδο του μετρό. Πρόστιμο χωρίς επικύρωση: 15.000 HUF επιτόπου (~38 €) / 30.000 HUF αργότερα.',
    'Ανοίξτε το εισιτήριο ΠΡΙΝ κατεβείτε στο Μετρό: Το BudapestGO απαιτεί ενεργό mobile data για να εμφανίσει ενεργό εισιτήριο, και στις βαθιές αποβάθρες συχνά χάνεται το σήμα. Βάλτε και το widget στην αρχική οθόνη για άμεση προβολή.',
    'Νέο Pay&GO στο Μετρό (2026): Στα πορτοκαλί μηχανήματα εισόδου όλων των γραμμών μετρό μπορείτε απλώς να χτυπήσετε ανέπαφη κάρτα/κινητό για απλό εισιτήριο 500 HUF χωρίς καν να ανοίξετε το app!',
    'Απλό vs. Χρονικό vs. Κάρτα: Το απλό (500 HUF) ισχύει για 1 όχημα (αλλαγή γραμμής επιτρέπεται μόνο εντός μετρό). Τα 30′ (600 HUF) & 90′ (850 HUF) επιτρέπουν μετεπιβιβάσεις, αλλά θέλουν ξανά QR scan σε κάθε νέο όχημα. Η 24ωρη (2.750 HUF) & 72ωρη (5.750 HUF) ΔΕΝ θέλουν επανα-σκανάρισμα (μόνο επίδειξη).',
    '2 άτομα & 100E: Ιδανικά να έχει και η Μαριλένα το BudapestGO στο δικό της κινητό. Προσοχή: το λεωφορείο 100E του αεροδρομίου θέλει ξεχωριστό εισιτήριο 2.500 HUF (δεν καλύπτεται από 24ωρη/72ωρη).'
  ]
};

export const TRANSIT_TICKETS = [
  { label: 'Uber (BUD ↔ Κέντρο · Főtaxi)', price: '13.500–16.000 HUF (~34–40 €)', note: 'Επίσημο κίτρινο ταξί με ταξίμετρο · στο BUD Terminal 2A με 6ψήφιο PIN · πληρωμή μέσω app' },
  { label: 'Απλό Εισιτήριο (BudapestGO / Pay&GO Μετρό)', price: '500 HUF (~1,25 €)', note: '700 HUF από οδηγό · ισχύει για 1 διαδρομή (αλλαγή γραμμής μόνο εντός μετρό)' },
  { label: 'Χρονικό 30′ / 90′ (μόνο BudapestGO)', price: '600 / 850 HUF (~1,50 / 2,15 €)', note: 'Απεριόριστες μετεπιβιβάσεις · απαιτεί ξανά QR scan σε κάθε νέο όχημα' },
  { label: 'Δεσμίδα 10 Απλών Εισιτηρίων', price: '4.500 HUF (~11,40 €)', note: '450 HUF/διαδρομή · ιδανική για το περπατητό πρόγραμμά σας + λίγα ΜΜΜ' },
  { label: 'Κάρτα 24 ωρών (BKK)', price: '2.750 HUF (~6,95 €)', note: 'Απεριόριστα ΜΜΜ εκτός 100E · συμφέρει από 6+ διαδρομές/μέρα' },
  { label: 'Κάρτα 72 ωρών (BKK)', price: '5.750 HUF (~14,55 €)', note: 'Απεριόριστα ΜΜΜ για 3 μέρες εκτός 100E (μόνο επίδειξη)' },
  { label: '100E Airport Express', price: '2.500 HUF (~6,30 €)', note: 'Ξεχωριστό εισιτήριο αεροδρομίου · Pay&GO ή BudapestGO (όχι με 24ωρη/72ωρη)' },
  { label: 'Χριστουγεννιάτικο Τραμ 2 (Fényvillamos)', price: 'Απλό εισιτήριο (500 HUF)', note: 'Φωταγωγημένο στον Δούναβη από 17:00 (Τετ–Παρ)' }
];

export const PHRASES = [
  { hu: 'Szia / Sziasztok', gr: 'Σία / Σίαστοκ', meaning: 'Γεια σου / Γεια σας' },
  { hu: 'Köszönöm szépen', gr: 'Κέσενεμ σέπεν', meaning: 'Ευχαριστώ πολύ' },
  { hu: 'Elnézést', gr: 'Ελνέζεστ', meaning: 'Συγγνώμη / Με συγχωρείτε' },
  { hu: 'Egészségedre!', gr: 'Εγκέσεγκεντρε!', meaning: 'Στην υγειά μας!' },
  { hu: 'Kártyával fizetek', gr: 'Κάρτιαβαλ φίζετεκ', meaning: 'Πληρώνω με κάρτα' },
  { hu: 'Forintban kérem', gr: 'Φόριντμπαν κέρεμ', meaning: 'Σε Φιορίνια (HUF), παρακαλώ' },
  { hu: 'Számlát kérek', gr: 'Σάμλατ κέρεκ', meaning: 'Τον λογαριασμό, παρακαλώ' },
  { hu: 'Két pohár forralt bort kérek', gr: 'Κετ πόχαρ φόραλτ μπορτ κέρεκ', meaning: 'Δύο ποτήρια ζεστό κρασί, παρακαλώ' },
  { hu: 'Jó napot!', gr: 'Γιο νάποτ!', meaning: 'Καλημέρα / Καλησπέρα (ευγενικό)' },
  { hu: 'Két korsó csapolt sört kérek', gr: 'Κετ κόρσο τσάπολτ σερτ κέρεκ', meaning: 'Δύο μεγάλες βαρελίσιες μπίρες (0,5L), παρακαλώ' },
  { hu: 'Egy pohár száraz bort kérek', gr: 'Ετζ πόχαρ σάραζ μπορτ κέρεκ', meaning: 'Ένα ποτήρι ξηρό κρασί, παρακαλώ' },
  { hu: 'Nagyfröccsöt kérek', gr: 'Νάτζφρετσετ κέρεκ', meaning: 'Ένα Nagyfröccs (2 μέρη κρασί + 1 σόδα), παρακαλώ' },
  { hu: 'Gulyáslevest kérek', gr: 'Γκούγιας-λεβεστ κέρεκ', meaning: 'Μία σούπα γκούλας, παρακαλώ' },
  { hu: 'Tartalmazza a szervizdíjat?', gr: 'Ταρτάλμαζα α σέρβιζντιγιατ;', meaning: 'Περιλαμβάνεται το σέρβις στον λογαριασμό;' },
  { hu: 'Nagyon finom volt!', gr: 'Νάτζον φίνομ βολτ!', meaning: 'Ήταν πεντανόστιμο!' },
  { hu: 'Merre van a metró?', gr: 'Μέρε βαν α μετρό;', meaning: 'Πού είναι το μετρό;' }
];
