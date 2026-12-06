// ============================================================
  // 1. REAL GENERATED ASSET MANIFEST
  // ============================================================
  const ASSETS = {
    bg: "assets/bg/bg_day.png",
    bgHome: "assets/bg/bg_home.png",
    bgNight: "assets/bg/bg_night.png",
    fgCounterDay: "assets/bg/fg_counter_day.png",
    fgCounterNight: "assets/bg/fg_counter_night.png",
    endingLegend: "assets/bg/ending_legend.png",
    endingTrusted: "assets/bg/ending_trusted.png",
    endingCozy: "assets/bg/ending_cozy.png",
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
      title: "Sabtu Persiapan Festival",
      desc: "Warga borong bahan dapur buat Festival Tahunan Komplek besok, antrean agak rapat!",
      favItems: ["telur", "mie", "kerupuk"],
      tipBonus: 400,
      speedMult: 0.85
    },
    {
      id: "festival",
      title: "Minggu Festival Tahunan Komplek!",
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
      cg: ASSETS.endingLegend,
      story: "Festival Tahunan Komplek berakhir meriah dan Warung Pojok resmi jadi primadona warga! Pak Budi menobatkan warungmu sebagai Warung Terfavorit RT, dan Oyen jadi mandor kehormatan di depan meja kasir.",
      dialogues: [
        {
          speaker: "Pak Budi",
          role: "Pak RT",
          charId: "pakrt",
          text: "Luar biasa! Festival Tahunan Komplek tahun ini jadi yang paling meriah sepanjang sejarah, dan semua warga sepakat—Warung Pojok resmi jadi primadona kita!"
        },
        {
          speaker: "Bu Sari",
          role: "Ibu Komplek",
          charId: "ibu",
          text: "Bener banget, Pak! Dari Senin sampai Minggu, setiap butuh bahan dapur atau minuman dingin, warung ini nggak pernah ngecewain. Rapi, lengkap, pelayanannya juga ramah banget."
        },
        {
          speaker: "Mbak Rina",
          role: "Anak Kost",
          charId: "kost",
          text: "Jujur ya Kak, warung ini udah kayak penyelamat hidup anak kost sekomplek. Kalau besok libur, aku bingung deh mau cari mi goreng sama kopi malam-malam di mana!"
        },
        {
          speaker: "Bang Dimas",
          role: "Abang Ojol",
          charId: "ojol",
          text: "Haha, sama Mbak! Tiap habis narik kepanasan, mampir sini langsung adem lagi. Pokoknya buat abang-abang ojol, Warung Pojok ini markas resmi nomor satu!"
        },
        {
          speaker: "Raka",
          role: "Anak SD",
          charId: "bocil",
          text: "Yeay!! Aku sama teman-teman satu kelas juga udah janji bakal jajan di sini tiap pulang sekolah, Kak! Jajanannya paling lengkap soalnya!"
        },
        {
          speaker: "Pak Budi",
          role: "Pak RT",
          charId: "pakrt",
          text: "Nah, mumpung semua lagi kumpul dan lampu festival lagi bagus-bagusnya... ayo kita foto bareng di depan Warung Pojok buat kenang-kenangan! Satu... dua... tiga!"
        },
        {
          speaker: "Oyen",
          role: "Kucing Komplek",
          charId: "kucing",
          text: "Prrr~ Meong! ❤️"
        }
      ]
    },
    trusted: {
      badge: "Good Ending",
      title: "Warung Andalan Tetangga",
      cg: ASSETS.endingTrusted,
      story: "Festival Komplek sukses besar! Berkat pelayanan ramah dan stok yang selalu siap seminggu penuh, Warung Pojok kini resmi jadi langganan tetap tetangga komplek.",
      dialogues: [
        {
          speaker: "Bu Sari",
          role: "Ibu Komplek",
          charId: "ibu",
          text: "Alhamdulillah, Festival Komplek malam ini sukses besar! Makasih banyak ya, warungmu benar-benar jadi andalan warga selama seminggu ini."
        },
        {
          speaker: "Mbak Rina",
          role: "Anak Kost",
          charId: "kost",
          text: "Besok tetap buka seperti biasa kan, Kak? Soalnya aku sama teman-teman kost udah terlanjur jadi langganan tetap di sini!"
        },
        {
          speaker: "Raka",
          role: "Anak SD",
          charId: "bocil",
          text: "Iya Kak, jangan tutup lama-lama ya! Nanti aku nggak bisa beli chiki sama teh botol dingin lagi!"
        },
        {
          speaker: "Bang Dimas",
          role: "Abang Ojol",
          charId: "ojol",
          text: "Santai aja, bos kita ini jago kok jaga warung. Mantap bos, lancar dan laris terus Warung Pojok! Ambil napas dulu malam ini sambil ngopi bareng."
        },
        {
          speaker: "Oyen",
          role: "Kucing Komplek",
          charId: "kucing",
          text: "Meeong~ Prrr... ✨"
        }
      ]
    },
    cozy: {
      badge: "Cozy Ending",
      title: "Warung Santai yang Hangat",
      cg: ASSETS.endingCozy,
      story: "Seminggu menjaga Warung Pojok akhirnya selesai! Meski masih sederhana dan sempat kewalahan saat ramai, suasana hangat warungmu selalu bikin tetangga betah mampir.",
      dialogues: [
        {
          speaker: "Pak Budi",
          role: "Pak RT",
          charId: "pakrt",
          text: "Capek ya habis seminggu penuh jaga warung sendirian? Nggak apa-apa warungnya masih sederhana—yang penting warga selalu senang mampir ke sini."
        },
        {
          speaker: "Bu Sari",
          role: "Ibu Komplek",
          charId: "ibu",
          text: "Iya, jangan terlalu keras sama diri sendiri ya. Namanya juga baru mulai, pelan-pelan aja. Yang penting kamu udah berusaha sebaik mungkin."
        },
        {
          speaker: "Bang Dimas",
          role: "Abang Ojol",
          charId: "ojol",
          text: "Betul tuh, bos! Yang dicari tetangga komplek bukan cuma rak penuh, tapi suasana ramahnya. Di sini tuh rasanya adem dan bikin betah. Istirahat dulu malam ini, bos!"
        },
        {
          speaker: "Pak Budi",
          role: "Pak RT",
          charId: "pakrt",
          text: "Besok kalau sudah segar lagi, kita mulai pelan-pelan dari awal bareng warga. Selamat istirahat, ya."
        },
        {
          speaker: "Oyen",
          role: "Kucing Komplek",
          charId: "kucing",
          text: "Meong~ Prrr..."
        }
      ]
    }
  };