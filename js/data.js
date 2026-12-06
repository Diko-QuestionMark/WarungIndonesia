// ============================================================
  // 1. REAL GENERATED ASSET MANIFEST
  // ============================================================
  const ASSETS = {
    bg: "assets/bg/bg_day.png",
    bgHome: "assets/bg/bg_home.png",
    bgNight: "assets/bg/bg_night.png",
    fgCounterDay: "assets/bg/fg_counter_day.png",
    fgCounterNight: "assets/bg/fg_counter_night.png",
    chars: {
      pakrt: "assets/chars/pakrt.png",
      kost: "assets/chars/kost.png",
      ibu: "assets/chars/ibu.png",
      bocil: "assets/chars/bocil.png",
      ojol: "assets/chars/ojol.png",
      kucing: "assets/chars/kucing.png"
    },
    items: {
      mie: "assets/items/mie.png",
      teh: "assets/items/teh.png",
      kopi: "assets/items/kopi.png",
      kerupuk: "assets/items/kerupuk.png",
      telur: "assets/items/telur.png",
      chiki: "assets/items/chiki.png"
    },
    ui: {
      heart: "assets/ui/heart.png",
      moodHappy: "assets/ui/mood_happy.png",
      moodNeutral: "assets/ui/mood_neutral.png",
      moodAngry: "assets/ui/mood_angry.png",
      sun: "assets/icons/sun.png",
      sunset: "assets/icons/sunset.png",
      moon: "assets/icons/moon.png",
      money: "assets/icons/money.png",
      box: "assets/icons/box.png",
      star: "assets/icons/star.png",
      undo: "assets/icons/undo.png",
      sound: "assets/icons/sound.png",
      pause: "assets/icons/pause.png",
      debug: "assets/icons/debug.png",
      paw: "assets/icons/paw.png",
      lamp: "assets/icons/lamp.png"
    }
  };

  const PRODUCTS = [
    { id: "mie",     name: "Mi Goreng",    price: 4000, cost: 2000, key: "1", cat: "food",  img: ASSETS.items.mie },
    { id: "teh",     name: "Teh Botol",    price: 5000, cost: 2500, key: "2", cat: "drink", img: ASSETS.items.teh },
    { id: "kopi",    name: "Kopi Tubruk",  price: 4500, cost: 2000, key: "3", cat: "drink", img: ASSETS.items.kopi },
    { id: "kerupuk", name: "Kerupuk",      price: 2500, cost: 1000, key: "4", cat: "snack", img: ASSETS.items.kerupuk },
    { id: "telur",   name: "Telur 4 Btr",  price: 8000, cost: 4500, key: "5", cat: "food",  img: ASSETS.items.telur },
    { id: "chiki",   name: "Snack Chiki",  price: 3500, cost: 1500, key: "6", cat: "snack", img: ASSETS.items.chiki }
  ];

  const UPGRADES = [
    {
      id: "lamp",
      category: "Suasana Warung",
      iconImg: ASSETS.ui.lamp,
      unlockDay: 1,
      levels: [
        { name: "Lampu Gantung Hangat", price: 20000, desc: "Suasana warung lebih adem, kesabaran pelanggan +15%." },
        { name: "Kipas Angin Dinding",  price: 55000, desc: "Warung makin nyaman, kesabaran pelanggan +30%." },
        { name: "Lampu Hias & Radio",   price: 110000, desc: "Betah nongkrong lama! Kesabaran pelanggan +50%." }
      ]
    },
    {
      id: "fridge",
      category: "Pendingin Minuman",
      iconImg: ASSETS.items.teh,
      unlockDay: 1,
      levels: [
        { name: "Termos Es Batu",   price: 30000, desc: "Teh Botol & Kopi makin seger (+Rp 1.000/porsi)." },
        { name: "Kulkas Mini",      price: 70000, desc: "Minuman dingin favorit warga (+Rp 2.500/porsi)." },
        { name: "Showcase Dingin",  price: 140000, desc: "Tampilan premium! Minuman +Rp 4.500/porsi." }
      ]
    },
    {
      id: "shelf",
      category: "Rak & Etalase",
      iconImg: ASSETS.ui.box,
      unlockDay: 1,
      levels: [
        { name: "Rak Kayu Tambahan", price: 25000, desc: "Kapasitas stok naik jadi 12 & bonus tip +Rp 300." },
        { name: "Rak Besi Bertingkat", price: 65000, desc: "Kapasitas stok naik jadi 16 & bonus tip +Rp 700." },
        { name: "Etalase Kaca Rapi", price: 130000, desc: "Kapasitas stok naik jadi 22 & bonus tip +Rp 1.200." }
      ]
    },
    {
      id: "catbowl",
      category: "Pojok Oyen",
      iconImg: ASSETS.ui.paw,
      unlockDay: 1,
      levels: [
        { name: "Mangkok Makan Oyen", price: 25000, desc: "Oyen makin betah mampir & koin hoki 1,5x!" },
        { name: "Kardus Empuk Oyen",  price: 60000, desc: "Oyen makin sering mampir & koin hoki 2,5x!" },
        { name: "Rumah Kucing Eksklusif", price: 125000, desc: "Koin hoki Oyen 4x + bonus hoki +Rp 3.000 tiap pagi!" }
      ]
    },
    {
      id: "supplier",
      category: "Agen Grosir",
      iconImg: ASSETS.ui.money,
      unlockDay: 2,
      levels: [
        { name: "Kenalan Sales",  price: 35000, desc: "Diskon biaya kulakan semua barang -10%." },
        { name: "Member Grosir",  price: 80000, desc: "Diskon biaya kulakan semua barang -20%." },
        { name: "Mitra Utama",    price: 150000, desc: "Harga tangan pertama! Diskon kulakan -30%." }
      ]
    },
    {
      id: "promo",
      category: "Spanduk & Promo",
      iconImg: ASSETS.ui.star,
      unlockDay: 3,
      levels: [
        { name: "Papan Tulis Promo", price: 40000, desc: "Pelanggan datang 20% lebih cepat." },
        { name: "Spanduk Warung",    price: 85000, desc: "Makin dilirik tetangga! Pelanggan 35% lebih cepat." },
        { name: "Neon Box Pojok",    price: 160000, desc: "Rame terus! Pelanggan datang 50% lebih cepat." }
      ]
    }
  ];

  const CUSTOMERS = [
    {
      id: "ibu",
      name: "Bu Sari",
      role: "Ibu Komplek",
      img: ASSETS.chars.ibu,
      patience: 26,
      prefs: ["telur", "mie", "kerupuk", "kopi"],
      greetings: [
        "Pagi! Mau masak nih, nitip belanjaan ya~",
        "Eh halo! Tadi lewat sekalian mampir beli stok dapur.",
        "Warungnya rapi banget hari ini, beli ini ya!",
        "Aduh lupa beli lauk buat di rumah, ada ini kan?"
      ],
      thanks: [
        "Makasih banyak ya, laris manis terus!",
        "Pas banget! Makasih ya, nanti sore mampir lagi.",
        "Sip, mantap! Tetangga paling ramah emang di sini."
      ]
    },
    {
      id: "bocil",
      name: "Raka",
      role: "Anak SD",
      img: ASSETS.chars.bocil,
      patience: 21,
      prefs: ["chiki", "teh", "kerupuk", "mie"],
      greetings: [
        "Kak! Beli jajanan dong, uang jajan masih utuh nih!",
        "Wah baru pulang sekolah, haus banget pengen jajan!",
        "Kak, aku mau ini ya! Kata mama boleh beli sedikit.",
        "Hehe, aku borong cemilan buat main PS nanti!"
      ],
      thanks: [
        "Yeay! Makasih Kak!!",
        "Asikkk, langsung aku makan di jalan!",
        "Mantap Kak, besok aku ajak teman-teman ke sini!"
      ]
    },
    {
      id: "ojol",
      name: "Bang Dimas",
      role: "Abang Ojol",
      img: ASSETS.chars.ojol,
      patience: 19,
      prefs: ["kopi", "teh", "mie", "kerupuk"],
      greetings: [
        "Halo bos! Istirahat bentar habis narik, pesan ini ya.",
        "Panas banget di jalan, butuh yang seger-seger nih!",
        "Nunggu orderan masuk, sekalian ngopi santai dulu.",
        "Cepat ya bos, mumpung lagi sepi orderan nih!"
      ],
      thanks: [
        "Sip mantap bos! Lancar terus usahanya!",
        "Seger bener! Makasih banyak ya, lanjut narik dulu!",
        "Juara emang warung pojok, ambil kembaliannya buat tip ya!"
      ]
    },
    {
      id: "kucing",
      name: "Oyen",
      role: "Kucing Komplek",
      img: ASSETS.chars.kucing,
      patience: 24,
      isCat: true,
      prefs: ["kerupuk", "telur", "chiki"],
      greetings: [
        "Meong~ (Oyen menatap rak dengan mata berbinar penuh harap)",
        "Prrr... Meow! (Oyen duduk rapi di depan meja kasir)",
        "Meeong~ (Sepertinya Oyen mau camilan atau dielus!)"
      ],
      thanks: [
        "Prrrr~ ❤️ (Oyen senang sekali & membawa hoki untuk warung!)",
        "Meong! ✨ (Oyen menggesekkan kepalanya ke meja dengan puas!)"
      ]
    },
    {
      id: "pakrt",
      name: "Pak Budi",
      role: "Pak RT",
      img: ASSETS.chars.pakrt,
      patience: 28,
      prefs: ["kopi", "kerupuk", "mie", "telur"],
      greetings: [
        "Selamat pagi! Sambil ronda, ngopi dulu di sini enak nih.",
        "Wah warungnya makin rame ya, mantap! Saya pesan ini dong.",
        "Permisi, lagi ada rapat warga bentar lagi, titip ini ya.",
        "Halo! Kopinya masih anget kan? Sekalian camilannya ya."
      ],
      thanks: [
        "Mantap! Warga komplek senang punya warung kayak gini.",
        "Makasih ya! Sukses terus usahanya.",
        "Pas banget buat nemenin jaga pos ronda!"
      ]
    },
    {
      id: "kost",
      name: "Mbak Rina",
      role: "Anak Kost",
      img: ASSETS.chars.kost,
      patience: 22,
      prefs: ["mie", "teh", "chiki", "kopi"],
      greetings: [
        "Kak! Penyelamat anak kost nih, aku pesan ini ya~",
        "Lagi nugas nih, butuh asupan darurat buat di kosan!",
        "Eh masih buka kan? Mau jajan buat stok begadang.",
        "Halo kak! Yang praktis-praktis aja ya buat makan."
      ],
      thanks: [
        "Makasih kak! Warung pojok emang paling andalan!",
        "Yeay, selamat deh perutku malam ini. Makasih!",
        "Sip, langsung balik ke kosan. Makasih banyak ya!"
      ]
    }
  ];

  const DAY_NAMES = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];

  const DAY_EVENTS = [
    {
      id: "normal",
      title: "Senin Pemanasan",
      desc: "Ibu nitip warung seminggu! Hari pertama santai dulu.",
      favItems: [],
      tipBonus: 0,
      speedMult: 1.05
    },
    {
      id: "steady",
      title: "Selasa Santai",
      desc: "Tetangga makin kenal warungmu, pesanan bisa sampai 3 barang.",
      favItems: [],
      tipBonus: 0,
      speedMult: 1.0
    },
    {
      id: "hot",
      title: "Rabu Panas Terik",
      desc: "Cuaca terik! Teh Botol & Kopi laris manis hari ini.",
      favItems: ["teh", "kopi"],
      tipBonus: 300,
      speedMult: 0.95
    },
    {
      id: "rain",
      title: "Kamis Sore Gerimis",
      desc: "Udara adem, warga cari Mi Goreng & Kopi hangat!",
      favItems: ["mie", "kopi"],
      tipBonus: 300,
      speedMult: 1.0
    },
    {
      id: "payday",
      title: "Jumat Tanggal Muda",
      desc: "Baru gajian & uang jajan utuh—tip pelanggan +Rp 500!",
      favItems: ["chiki", "kerupuk", "mie"],
      tipBonus: 500,
      speedMult: 0.92
    },
    {
      id: "prep",
      title: "Sabtu Persiapan Syukuran",
      desc: "Warga borong bahan dapur buat acara besok, antrean agak rapat!",
      favItems: ["telur", "mie", "kerupuk"],
      tipBonus: 400,
      speedMult: 0.85
    },
    {
      id: "festival",
      title: "Minggu Syukuran Komplek!",
      desc: "Hari puncak! Warung super ramai & penuh tip hangat.",
      favItems: ["teh", "kopi", "mie", "kerupuk"],
      tipBonus: 700,
      speedMult: 0.8
    }
  ];

  const ENDINGS = {
    legend: {
      badge: "Best Ending",
      title: "Warung Legenda Komplek",
      story: "Ibu pulang kampung dan kaget melihat Warung Pojok makin rapi, lengkap, dan ramai! Pak Budi bahkan menobatkan warungmu sebagai Warung Terfavorit RT, dan Oyen resmi jadi mandor kehormatan di depan meja kasir."
    },
    trusted: {
      badge: "Good Ending",
      title: "Warung Andalan Tetangga",
      story: "Acara Syukuran Komplek hari Minggu berjalan meriah! Ibu bangga banget kamu berhasil menjaga warung seminggu penuh dengan pelayanan ramah dan stok yang selalu siap."
    },
    cozy: {
      badge: "Cozy Ending",
      title: "Warung Santai yang Hangat",
      story: "Seminggu menjaga Warung Pojok akhirnya selesai! Meski warung masih sederhana dan sempat kewalahan saat ramai, semua tetangga tetap betah mampir karena suasana warungmu yang hangat dan akrab."
    }
  };