/**
 * ============================================================================
 * KONFIGURASI UNDANGAN PERNIKAHAN — MODERN NUSANTARA HERITAGE
 * ============================================================================
 * Edit seluruh data mempelai, jadwal acara, lokasi, rekening amplop digital,
 * galeri foto, serta nuansa adat hanya dari satu file ini.
 *
 * Tips Foto Lokal:
 * Letakkan foto Anda di folder `assets/images/` lalu ubah path `photo` di bawah.
 * ============================================================================
 */

window.weddingConfig = {
  // --------------------------------------------------------------------------
  // 1. NUANSA ADAT & AKSEN WARNA
  // Pilihan nuansaAdat: "jawa-modern" | "sunda" | "minang" | "nusantara-netral"
  // Pilihan accentTone: "emerald" (#1D352B) | "maroon" (#4A1E24)
  // --------------------------------------------------------------------------
  nuansaAdat: "jawa-modern",
  accentTone: "emerald",

  // --------------------------------------------------------------------------
  // 2. DATA MEMPELAI
  // --------------------------------------------------------------------------
  couple: {
    monogramInitials: "R & E",
    bride: {
      fullName: "Eriska Pratiwi",
      shortName: "Eriska",
      childOrder: "Putri pertama",
      fatherName: "Bpk. Aris Sadikun",
      motherName: "Ibu Muropih",
      origin: "Bekasi",
      photo: "assets/images/bride.jpg",
      photoAlt: "Potret editorial Eriska Pratiwi dalam kebaya Jawa modern",
      instagram: "@eriska.pratiwi",
    },
    groom: {
      fullName: "Rayhan Syahdafi, A.P.Kom.",
      shortName: "Rayhan",
      childOrder: "Putra pertama",
      fatherName: "Bpk. Iwan Setiawan",
      motherName: "Ibu Aria Susanty",
      origin: "Jakarta",
      photo: "assets/images/groom.jpg",
      photoAlt: "Potret editorial Rayhan Syahdafi dalam beskap kontemporer",
      instagram: "@rayhan.syahdafi",
    },
  },

  // --------------------------------------------------------------------------
  // 3. SAMPUL & SAPAAN TAMU
  // Nama tamu otomatis diambil dari parameter URL ?to=Nama+Tamu atau ?nama=Nama+Tamu
  // --------------------------------------------------------------------------
  cover: {
    eyebrow: "Pawiwahan Ageng • Undangan Pernikahan",
    guestPrefix: "Kepada Yth. Bapak/Ibu/Saudara/i",
    defaultGuestName: "Tamu Undangan",
    dateSummary: "Kamis, 21 Januari 2027",
    citySummary: "Purbalingga",
    openButtonLabel: "Buka Undangan",
  },

  // --------------------------------------------------------------------------
  // 4. PEMBUKA, SALAM ADAT & DOA / KUTIPAN
  // --------------------------------------------------------------------------
  opening: {
    greetingByNuansa: {
      "jawa-modern": "Assalamu’alaikum Warahmatullahi Wabarakatuh • Sugeng Rawuh",
      "sunda": "Assalamu’alaikum Warahmatullahi Wabarakatuh • Wilujeng Sumping",
      "minang": "Assalamu’alaikum Warahmatullahi Wabarakatuh • Salamaik Datang",
      "nusantara-netral": "Dengan Memohon Rahmat & Ridho Tuhan Yang Maha Esa",
    },
    introText:
      "Dengan penuh rasa syukur serta kerendahan hati, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri dan memberikan doa restu pada hari bahagia putra-putri kami.",
    quoteText:
      "“Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.”",
    quoteSource: "Q.S. Ar-Rum : 21",
  },

  // --------------------------------------------------------------------------
  // 5. WAKTU, LOKASI & COUNTDOWN ACARA
  // Format targetCountdownISO wajib ISO-8601 lengkap dengan zona waktu (+07:00 WIB)
  // --------------------------------------------------------------------------
  events: {
    sectionEyebrow: "Rangkaian Acara",
    sectionTitle: "Menghitung Hari Bahagia",
    targetCountdownISO: "2027-01-21T08:00:00+07:00",
    countdownTimezoneLabel: "Waktu Indonesia Barat (WIB)",
    akad: {
      indexLabel: "01",
      title: "Akad Nikah & Acara Resepsi",
      dayDate: "Kamis, 21 Januari 2027",
      time: "08.00 – 10.00 WIB",
      // Ganti dengan nama gedung / kediaman & alamat lengkap di Purbalingga
      venueName: "Gedung / Kediaman Mempelai (Purbalingga)",
      address: "Kabupaten Purbalingga, Jawa Tengah",
      note: "Dihadiri oleh keluarga inti dan tamu undangan akad.",
    },
    googleMapsUrl: "https://maps.app.goo.gl/SPmmRpCPQvzgnQaj9",
    mapsButtonLabel: "Buka Google Maps",
    calendarButtonLabel: "Simpan ke Kalender",
    calendarEvent: {
      title: "Pernikahan Rayhan & Eriska",
      description:
        "Akad Nikah Rayhan Syahdafi, A.P.Kom. & Eriska Pratiwi (08.00 – 10.00 WIB) di Kabupaten Purbalingga, Jawa Tengah.",
      location: "Kabupaten Purbalingga, Jawa Tengah",
      startISO: "2027-01-21T08:00:00+07:00",
      endISO: "2027-01-21T10:00:00+07:00",
    },
  },

  // --------------------------------------------------------------------------
  // 6. GALERI FOTO (EDITABLE)
  // --------------------------------------------------------------------------
  gallery: {
    eyebrow: "Arsip Momen",
    title: "Potret Menjelang Hari Baik",
    items: [
      {
        src: "assets/images/gallery-1.jpg",
        alt: "Eriska dan Rayhan berjalan bersama di pelataran pendopo kayu jati",
        caption: "Pagi yang tenang di pelataran pendopo, sebelum langkah resmi dimulai.",
        orientation: "landscape",
      },
      {
        src: "assets/images/gallery-2.jpg",
        alt: "Detail genggaman tangan dengan balutan kebaya gading dan kain sogan",
        caption: "Genggaman sederhana, menjaga janji yang dirawat dengan sabar.",
        orientation: "portrait",
      },
      {
        src: "assets/images/gallery-3.jpg",
        alt: "Siluet Eriska dan Rayhan di bawah lengkung pintu kayu Nusantara",
        caption: "Menyongsong bab baru di bawah teduh cahaya senja.",
        orientation: "portrait",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 7. RSVP & BUKU UCAPAN (Tersimpan di localStorage / siap sambung backend)
  // --------------------------------------------------------------------------
  rsvp: {
    eyebrow: "Konfirmasi & Doa",
    title: "Kehadiran & Buku Ucapan",
    subtitle:
      "Mohon kesediaan Bapak/Ibu/Saudara/i untuk mengonfirmasi kehadiran demi kenyamanan penataan tempat dan jamuan.",
    storageKey: "undangan_eriska_rayhan_wishes_v1",
    maxGuestsPerInvite: 4,
    initialWishes: [
      {
        id: "seed-1",
        name: "Raras & Dimas Prasetyo",
        attendance: "hadir",
        guests: 2,
        message:
          "Ndherek mangayubagya, Eriska dan Rayhan. Semoga senantiasa diberi ketenteraman, keberkahan, serta menjadi keluarga yang sakinah mawaddah warahmah.",
        createdAt: "2026-11-28T09:30:00+07:00",
      },
      {
        id: "seed-2",
        name: "Ibu Dra. Kusumastuti",
        attendance: "hadir",
        guests: 2,
        message:
          "Selamat menempuh hidup baru untuk Eriska dan Rayhan. Semoga langgeng hingga akhir hayat dan selalu dalam lindungan-Nya.",
        createdAt: "2026-11-30T14:15:00+07:00",
      },
      {
        id: "seed-3",
        name: "Pradipta Mahendra",
        attendance: "tidak-hadir",
        guests: 0,
        message:
          "Mohon maaf belum dapat hadir langsung karena tugas di luar kota. Doa terbaik dari jauh untuk hari bahagia kalian berdua.",
        createdAt: "2026-12-01T19:05:00+07:00",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 8. TANDA KASIH (AMPLOP DIGITAL)
  // --------------------------------------------------------------------------
  gift: {
    eyebrow: "Tanda Kasih",
    title: "Doa Restu & Bingkisan",
    description:
      "Kehadiran serta doa restu Anda merupakan karunia terindah bagi kami. Namun apabila berkehendak menyampaikan tanda kasih secara digital, dapat melalui tautan di bawah ini.",
    toggleOpenLabel: "Kirim Tanda Kasih",
    toggleCloseLabel: "Tutup Informasi Rekening",
    accounts: [
      {
        bank: "Bank Central Asia (BCA)",
        accountNumber: "6050567735",
        accountHolder: "Rayhan Syahdafi",
      },
      {
        bank: "Bank Central Asia (BCA)",
        accountNumber: "4660180511",
        accountHolder: "Eriska Pratiwi",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 9. PENUTUP & MUSIK LATAR
  // --------------------------------------------------------------------------
  closing: {
    message:
      "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu. Atas perhatian dan kehadirannya, kami haturkan terima kasih.",
    closingGreeting: "Wassalamu’alaikum Warahmatullahi Wabarakatuh",
    familiesLabel: "Kami yang berbahagia",
    familiesText:
      "Kel. Bpk. Iwan Setiawan & Ibu Aria Susanty\nKel. Bpk. Aris Sadikun & Ibu Muropih",
    craftNote: "Powered By ITNEX",
  },

  audio: {
    // Jika ingin memakai file audio sendiri (misal: "assets/audio/gamelan.mp3"),
    // isi path di sini. Jika kosong, sistem otomatis memainkan alunan gamelan
    // ambient sintetis lembut via Web Audio API.
    src: "assets/audio/lagu-undangan.mp3",
    labelPlaying: "Jeda Musik",
    labelPaused: "Putar Musik",
  },
};
