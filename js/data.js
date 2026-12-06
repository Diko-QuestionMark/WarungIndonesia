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
      name: "Lampu Gantung Hangat",
      iconImg: ASSETS.ui.lamp,
      price: 25000,
      desc: "Suasana warung makin adem, kesabaran pelanggan +25%."
    },
    {
      id: "fridge",
      name: "Kulkas Minuman Dingin",
      iconImg: ASSETS.items.teh,
      price: 35000,
      desc: "Teh Botol & Kopi makin laris (+Rp 1.500 tiap porsi)."
    },
    {
      id: "shelf",
      name: "Rak Jajanan Ekstra",
      iconImg: ASSETS.ui.box,
      price: 45000,
      desc: "Kapasitas stok tiap barang naik jadi 14 & bonus +Rp 500/transaksi."
    },
    {
      id: "catbowl",
      name: "Mangkok Makan Oyen",
      iconImg: ASSETS.ui.paw,
      price: 30000,
      desc: "Oyen si Kucing Oren lebih sering mampir & kasih koin hoki 2x!"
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

