/**
 * Bilingual copy (English / Bahasa Indonesia).
 *
 * Headlines and the brand tagline intentionally stay in English in both
 * languages. Everything else is translated.
 */

const headlines = {
  hero: "EVERY CAR HAS A STORY.",
  video: ["MORE THAN JUST A VEHICLE.", "IT'S A STORY WAITING TO BE TOLD."],
  featured: "CURATED FOR EVERY JOURNEY.",
  categories: "FIND YOUR KIND OF DRIVE.",
  story: "EVERY CAR HAS A STORY.",
  cta: "YOUR NEXT JOURNEY STARTS HERE.",
  collection: "OUR COLLECTION",
  about: "THE STORY BEHIND KaEL.",
  contact: "LET'S TALK CARS.",
} as const;

const en = {
  headlines,
  nav: {
    home: "Home",
    collection: "Collection",
    about: "About",
    contact: "Contact",
    whatsapp: "WhatsApp",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    primary: "Primary navigation",
  },
  intro: {
    skip: "Skip intro",
  },
  hero: {
    eyebrow: "KaEL Motors · Showroom",
    support:
      "From everyday drives to timeless classics. Discover a car that tells your story.",
    primary: "Explore Collection",
    secondary: "Discover Our Story",
    scroll: "Scroll",
    mascot: "Toyota AE86 Trueno · our signature",
    carAlt: "A white and black Toyota AE86 Sprinter Trueno, the KaEL Motors signature car.",
  },
  credits: {
    eyebrow: "Sources",
    title: "PHOTO CREDITS",
    support:
      "The photos on this website are illustrative and come from Wikimedia Commons under free licences. They were cropped and resized for the site. Thank you to the photographers below.",
    photo: "Photo",
    author: "Author",
    license: "Licence",
    source: "Source",
  },
  video: {
    eyebrow: "The KaEL Film",
    caption: "Headlights, chrome, and the open road.",
    play: "Play film",
    pause: "Pause film",
  },
  featured: {
    eyebrow: "Featured",
    support: "Explore our handpicked automotive collection.",
    viewAll: "View the full collection",
  },
  categories: {
    eyebrow: "Categories",
    support:
      "From a dependable daily companion to a collector's piece, browse by the way you drive.",
    browse: "Browse",
    count: (n: number) => (n === 1 ? "1 car" : `${n} cars`),
  },
  story: {
    eyebrow: "Our Philosophy",
    paragraphs: [
      "At KaEL Motors we believe a car is never just metal, glass and rubber. It carries the mornings of a commute, the weekend escapes, the quiet pride of an owner who kept it well.",
      "That is why every vehicle in our showroom is chosen for its character as much as its condition. A practical city car and a hand-picked classic receive the same attention, the same honesty, and the same respect.",
    ],
    pillars: [
      {
        title: "Character",
        body: "We look for cars with personality, from honest daily drivers to rare classics.",
      },
      {
        title: "Transparency",
        body: "Clear information and straight answers, so you can decide with confidence.",
      },
      {
        title: "Personal",
        body: "Every conversation is one-to-one, directly with our team on WhatsApp.",
      },
    ],
    cta: "Read our story",
  },
  cta: {
    eyebrow: "Contact",
    support: "Found a car that speaks to you? Let's make it yours.",
    primary: "Contact us on WhatsApp",
    secondary: "Explore Collection",
  },
  footer: {
    explore: "Explore",
    contact: "Contact",
    visit: "Visit",
    addressPlaceholder: "Showroom address coming soon",
    hoursPlaceholder: "Business hours to be announced",
    rights: "All rights reserved.",
    demoNote:
      "Vehicles currently shown are demo listings for presentation purposes. Photos are illustrative, from Wikimedia Commons.",
    credits: "Photo credits",
  },
  vehicle: {
    year: "Year",
    mileage: "Mileage",
    transmission: "Transmission",
    fuel: "Fuel",
    color: "Exterior colour",
    category: "Category",
    price: "Price",
    priceOnRequest: "Price on request",
    status: { available: "Available", sold: "Sold" },
    transmissionValue: { automatic: "Automatic", manual: "Manual" },
    fuelValue: {
      petrol: "Petrol",
      diesel: "Diesel",
      hybrid: "Hybrid",
      electric: "Electric",
    },
    quickView: "Quick View",
    viewDetails: "View Details",
    viewFullDetails: "View Full Details",
    inquire: "Inquire on WhatsApp",
    demo: "Demo listing",
    close: "Close",
    imagePlaceholder: "Illustration, photo coming soon",
  },
  categoryNames: {
    daily: "Daily Cars",
    city: "City Cars",
    "suv-mpv": "SUVs & MPVs",
    sedan: "Sedans",
    sports: "Sports Cars",
    classic: "Classic Cars",
    luxury: "Luxury Cars",
    collectible: "Collectible Cars",
  },
  categoryTaglines: {
    daily: "Dependable, everyday companions.",
    city: "Compact and nimble for the city.",
    "suv-mpv": "Space for family and adventure.",
    sedan: "Comfort with quiet confidence.",
    sports: "Built for the joy of driving.",
    classic: "Timeless design, analogue soul.",
    luxury: "Refinement in every detail.",
    collectible: "Rare pieces worth keeping.",
  },
  collection: {
    eyebrow: "Inventory",
    support: "Discover vehicles selected for every kind of journey.",
    search: "Search brand or model",
    category: "Category",
    allCategories: "All categories",
    priceMin: "Min price (Rp)",
    priceMax: "Max price (Rp)",
    yearMin: "Year from",
    yearMax: "Year to",
    transmission: "Transmission",
    any: "Any",
    availability: "Availability",
    availabilityOptions: { all: "All", available: "Available", sold: "Sold" },
    sort: "Sort by",
    sortOptions: {
      newest: "Newest arrivals",
      "year-desc": "Year: newest first",
      "price-asc": "Price: low to high",
      "price-desc": "Price: high to low",
    },
    filters: "Filters",
    showFilters: "Show filters",
    hideFilters: "Hide filters",
    reset: "Reset filters",
    results: (n: number) => (n === 1 ? "1 vehicle" : `${n} vehicles`),
    emptyTitle: "No vehicles match your search.",
    emptyBody:
      "Try adjusting the filters, or tell us what you are looking for on WhatsApp.",
    emptyCta: "Ask us on WhatsApp",
    priceNote: "Cars with price on request are hidden when a price range is set.",
  },
  detail: {
    breadcrumbHome: "Home",
    breadcrumbCollection: "Collection",
    overview: "Overview",
    specifications: "Specifications",
    condition: "Condition",
    features: "Features & Equipment",
    related: "You may also like",
    gallery: "Gallery",
    photo: "Photo",
    showImage: (n: number) => `Show image ${n}`,
    previous: "Previous image",
    next: "Next image",
    soldNote:
      "This car has found its new owner. Ask us about similar vehicles.",
    askSimilar: "Ask about similar cars",
    disclaimer:
      "Information is provided for reference. Please confirm details and condition directly with our team before purchase.",
  },
  about: {
    eyebrow: "About",
    intro:
      "KaEL Motors is a multi-segment showroom for people who love cars, whether that means a reliable daily driver or a classic that turns heads.",
    philosophyTitle: "Philosophy",
    philosophy:
      "We believe the right car fits a life, not just a budget. So we choose vehicles with character, describe them honestly, and take the time to understand what each customer needs.",
    passionTitle: "Passion",
    passion:
      "The Toyota AE86 on our homepage is more than a mascot. It reminds us why we started: an analogue, lightweight, honest car that makes ordinary roads feel special.",
    approachTitle: "Our approach",
    approach: [
      "Conversations happen directly with our team, not with a ticketing system.",
      "We answer questions about a car openly, including the ones that matter most to you.",
      "Every segment is welcome, from first cars to collector's pieces.",
    ],
    cta: "Explore the collection",
  },
  contact: {
    eyebrow: "Contact",
    support:
      "The fastest way to reach us is WhatsApp. Tell us which car caught your eye, or what you are looking for.",
    whatsapp: "WhatsApp",
    whatsappAction: "Start a chat",
    phone: "Phone",
    phoneAction: "Call us",
    instagram: "Instagram",
    instagramAction: "Follow us",
    location: "Showroom",
    hours: "Business hours",
  },
  whatsapp: {
    general:
      "Hello KaEL Motors, I found your website and would like to ask about your collection.",
    vehicle: (name: string) =>
      `Hello KaEL Motors, I am interested in the ${name} listed on your website. Could you provide more information?`,
    similar: (name: string) =>
      `Hello KaEL Motors, I saw that the ${name} on your website has been sold. Do you have similar vehicles available?`,
    search:
      "Hello KaEL Motors, I couldn't find what I am looking for on your website. Could you help me find a car?",
  },
  common: {
    backToTop: "Back to top",
    skipToContent: "Skip to content",
  },
};

export type Dictionary = typeof en;

const id: Dictionary = {
  headlines,
  nav: {
    home: "Beranda",
    collection: "Koleksi",
    about: "Tentang",
    contact: "Kontak",
    whatsapp: "WhatsApp",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    language: "Bahasa",
    primary: "Navigasi utama",
  },
  intro: {
    skip: "Lewati intro",
  },
  hero: {
    eyebrow: "KaEL Motors · Showroom",
    support:
      "Dari mobil harian hingga klasik abadi. Temukan mobil yang menceritakan kisah Anda.",
    primary: "Jelajahi Koleksi",
    secondary: "Kenali Kisah Kami",
    scroll: "Gulir",
    mascot: "Toyota AE86 Trueno · ikon kami",
    carAlt: "Toyota AE86 Sprinter Trueno putih-hitam, mobil ikonik KaEL Motors.",
  },
  credits: {
    eyebrow: "Sumber",
    title: "PHOTO CREDITS",
    support:
      "Foto di website ini bersifat ilustrasi dan berasal dari Wikimedia Commons dengan lisensi bebas. Foto telah dipotong dan diubah ukurannya untuk website ini. Terima kasih kepada para fotografer berikut.",
    photo: "Foto",
    author: "Fotografer",
    license: "Lisensi",
    source: "Sumber",
  },
  video: {
    eyebrow: "Film KaEL",
    caption: "Lampu depan, krom, dan jalan terbuka.",
    play: "Putar film",
    pause: "Jeda film",
  },
  featured: {
    eyebrow: "Pilihan",
    support: "Jelajahi koleksi otomotif pilihan kami.",
    viewAll: "Lihat seluruh koleksi",
  },
  categories: {
    eyebrow: "Kategori",
    support:
      "Dari teman harian yang andal hingga mobil koleksi, telusuri sesuai cara Anda berkendara.",
    browse: "Lihat",
    count: (n: number) => `${n} mobil`,
  },
  story: {
    eyebrow: "Filosofi Kami",
    paragraphs: [
      "Di KaEL Motors, kami percaya mobil tidak pernah sekadar logam, kaca, dan karet. Ia membawa pagi-pagi perjalanan kerja, pelarian akhir pekan, dan kebanggaan pemilik yang merawatnya dengan baik.",
      "Karena itu setiap kendaraan di showroom kami dipilih karena karakternya, bukan hanya kondisinya. Mobil kota yang praktis dan mobil klasik pilihan mendapat perhatian, kejujuran, dan penghargaan yang sama.",
    ],
    pillars: [
      {
        title: "Karakter",
        body: "Kami mencari mobil yang berkarakter, dari mobil harian yang jujur hingga klasik langka.",
      },
      {
        title: "Transparansi",
        body: "Informasi yang jelas dan jawaban yang lugas, agar Anda bisa memutuskan dengan yakin.",
      },
      {
        title: "Personal",
        body: "Setiap percakapan berlangsung langsung dengan tim kami melalui WhatsApp.",
      },
    ],
    cta: "Baca kisah kami",
  },
  cta: {
    eyebrow: "Kontak",
    support: "Menemukan mobil yang cocok untuk Anda? Mari jadikan milik Anda.",
    primary: "Hubungi kami di WhatsApp",
    secondary: "Jelajahi Koleksi",
  },
  footer: {
    explore: "Jelajahi",
    contact: "Kontak",
    visit: "Kunjungi",
    addressPlaceholder: "Alamat showroom segera hadir",
    hoursPlaceholder: "Jam operasional akan diumumkan",
    rights: "Hak cipta dilindungi.",
    demoNote:
      "Kendaraan yang ditampilkan saat ini adalah contoh (demo) untuk keperluan presentasi. Foto bersifat ilustrasi, dari Wikimedia Commons.",
    credits: "Kredit foto",
  },
  vehicle: {
    year: "Tahun",
    mileage: "Jarak tempuh",
    transmission: "Transmisi",
    fuel: "Bahan bakar",
    color: "Warna eksterior",
    category: "Kategori",
    price: "Harga",
    priceOnRequest: "Harga atas permintaan",
    status: { available: "Tersedia", sold: "Terjual" },
    transmissionValue: { automatic: "Otomatis", manual: "Manual" },
    fuelValue: {
      petrol: "Bensin",
      diesel: "Diesel",
      hybrid: "Hybrid",
      electric: "Listrik",
    },
    quickView: "Lihat Cepat",
    viewDetails: "Lihat Detail",
    viewFullDetails: "Lihat Detail Lengkap",
    inquire: "Tanya via WhatsApp",
    demo: "Listing demo",
    close: "Tutup",
    imagePlaceholder: "Ilustrasi, foto segera hadir",
  },
  categoryNames: {
    daily: "Mobil Harian",
    city: "Mobil Kota",
    "suv-mpv": "SUV & MPV",
    sedan: "Sedan",
    sports: "Mobil Sport",
    classic: "Mobil Klasik",
    luxury: "Mobil Mewah",
    collectible: "Mobil Koleksi",
  },
  categoryTaglines: {
    daily: "Teman harian yang andal.",
    city: "Ringkas dan lincah di kota.",
    "suv-mpv": "Lega untuk keluarga dan petualangan.",
    sedan: "Nyaman dengan percaya diri.",
    sports: "Dibuat untuk kenikmatan berkendara.",
    classic: "Desain abadi, jiwa analog.",
    luxury: "Kehalusan di setiap detail.",
    collectible: "Langka dan layak disimpan.",
  },
  collection: {
    eyebrow: "Inventaris",
    support: "Temukan kendaraan pilihan untuk setiap jenis perjalanan.",
    search: "Cari merek atau model",
    category: "Kategori",
    allCategories: "Semua kategori",
    priceMin: "Harga min (Rp)",
    priceMax: "Harga maks (Rp)",
    yearMin: "Tahun dari",
    yearMax: "Tahun sampai",
    transmission: "Transmisi",
    any: "Semua",
    availability: "Ketersediaan",
    availabilityOptions: { all: "Semua", available: "Tersedia", sold: "Terjual" },
    sort: "Urutkan",
    sortOptions: {
      newest: "Terbaru masuk",
      "year-desc": "Tahun: terbaru",
      "price-asc": "Harga: terendah",
      "price-desc": "Harga: tertinggi",
    },
    filters: "Filter",
    showFilters: "Tampilkan filter",
    hideFilters: "Sembunyikan filter",
    reset: "Atur ulang filter",
    results: (n: number) => `${n} kendaraan`,
    emptyTitle: "Tidak ada kendaraan yang sesuai.",
    emptyBody:
      "Coba ubah filter, atau ceritakan mobil yang Anda cari melalui WhatsApp.",
    emptyCta: "Tanya kami di WhatsApp",
    priceNote:
      "Mobil dengan harga atas permintaan disembunyikan saat rentang harga diisi.",
  },
  detail: {
    breadcrumbHome: "Beranda",
    breadcrumbCollection: "Koleksi",
    overview: "Ringkasan",
    specifications: "Spesifikasi",
    condition: "Kondisi",
    features: "Fitur & Perlengkapan",
    related: "Mungkin Anda juga suka",
    gallery: "Galeri",
    photo: "Foto",
    showImage: (n: number) => `Tampilkan gambar ${n}`,
    previous: "Gambar sebelumnya",
    next: "Gambar berikutnya",
    soldNote:
      "Mobil ini sudah menemukan pemilik barunya. Tanyakan kepada kami kendaraan serupa.",
    askSimilar: "Tanya mobil serupa",
    disclaimer:
      "Informasi bersifat referensi. Mohon konfirmasi detail dan kondisi langsung kepada tim kami sebelum membeli.",
  },
  about: {
    eyebrow: "Tentang",
    intro:
      "KaEL Motors adalah showroom multi-segmen untuk para pecinta mobil, baik yang mencari mobil harian yang andal maupun mobil klasik yang mencuri perhatian.",
    philosophyTitle: "Filosofi",
    philosophy:
      "Kami percaya mobil yang tepat harus cocok dengan kehidupan, bukan hanya anggaran. Karena itu kami memilih kendaraan berkarakter, menjelaskannya dengan jujur, dan meluangkan waktu untuk memahami kebutuhan setiap pelanggan.",
    passionTitle: "Gairah",
    passion:
      "Toyota AE86 di beranda kami lebih dari sekadar maskot. Ia mengingatkan kami alasan memulai: mobil analog yang ringan dan jujur, yang membuat jalan biasa terasa istimewa.",
    approachTitle: "Pendekatan kami",
    approach: [
      "Percakapan berlangsung langsung dengan tim kami, bukan dengan sistem tiket.",
      "Kami menjawab pertanyaan tentang mobil secara terbuka, termasuk yang paling penting bagi Anda.",
      "Semua segmen kami sambut, dari mobil pertama hingga mobil koleksi.",
    ],
    cta: "Jelajahi koleksi",
  },
  contact: {
    eyebrow: "Kontak",
    support:
      "Cara tercepat menghubungi kami adalah WhatsApp. Ceritakan mobil yang menarik perhatian Anda, atau yang sedang Anda cari.",
    whatsapp: "WhatsApp",
    whatsappAction: "Mulai chat",
    phone: "Telepon",
    phoneAction: "Hubungi kami",
    instagram: "Instagram",
    instagramAction: "Ikuti kami",
    location: "Showroom",
    hours: "Jam operasional",
  },
  whatsapp: {
    general:
      "Halo KaEL Motors, saya menemukan website Anda dan ingin bertanya tentang koleksi yang tersedia.",
    vehicle: (name: string) =>
      `Halo KaEL Motors, saya tertarik dengan ${name} yang ada di website Anda. Bisakah saya mendapatkan informasi lebih lanjut?`,
    similar: (name: string) =>
      `Halo KaEL Motors, saya lihat ${name} di website Anda sudah terjual. Apakah ada kendaraan serupa yang tersedia?`,
    search:
      "Halo KaEL Motors, saya belum menemukan mobil yang saya cari di website Anda. Bisakah dibantu?",
  },
  common: {
    backToTop: "Kembali ke atas",
    skipToContent: "Lewati ke konten",
  },
};

export const dictionaries = { en, id } as const;
export type Locale = keyof typeof dictionaries;
export const locales: Locale[] = ["en", "id"];
