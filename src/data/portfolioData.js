export const portfolioData = {
  personal: {
    name: "Hasna Nabila",
    tagline: "Electrical Engineering Graduate with Passion for Maintenance, Instrumentation & Control",
    heroLabel: "ELECTRICAL ENGINEERING | MAINTENANCE | INSTRUMENTATION & CONTROL",
    headline: "Hi, I'm Hasna Nabila",
    shortBio:
      "Saya merupakan fresh graduate D4 Teknik Elektro Industri dari Politeknik Elektronika Negeri Surabaya (PENS) dengan IPK 3,52/4,00. Memiliki pengalaman di bidang Electrical Maintenance, Instrumentation, Control, dan administrasi pada lingkungan industri dan pembangkit listrik.",
    fullBio:
      "Saya merupakan fresh graduate D4 Teknik Elektro Industri dari Politeknik Elektronika Negeri Surabaya (PENS) dengan IPK 3,52/4,00. Memiliki pengalaman di bidang Electrical Maintenance, Instrumentation, dan Control pada lingkungan industri dan pembangkit listrik. Memiliki ketertarikan dan kompetensi di bidang electrical engineering, maintenance, administrasi, dan operasional. Terampil menggunakan STM32CubeIDE, PSIM, Proteus, AutoCAD, dan Microsoft Office untuk mendukung pengelolaan dokumen, penyusunan laporan, pengolahan data, serta dokumentasi kegiatan. Memiliki kemampuan problem solving, analytical thinking, teamwork, komunikasi, dan adaptasi, serta berkomitmen untuk terus mengembangkan kompetensi dan berkontribusi dalam meningkatkan keandalan dan efisiensi sistem kelistrikan di lingkungan industri.",
    contact: {
      email: "hasnanabilaa25@gmail.com",
      phone: "085706284697",
      phoneFormatted: "+62 857-0628-4697",
      location: "Tuban, Jawa Timur, Indonesia",
      linkedin: "https://www.linkedin.com/in/hasna-nabila-097248328",
      linkedinDisplay: "linkedin.com/in/hasna-nabila-097248328",
    },
    floatingBadges: [
      "Electrical Engineering",
      "Maintenance",
      "Instrumentation & Control",
    ],
  },

  stats: [
    { value: "3.52 / 4.00", label: "GPA (IPK)", detail: "Skala 4.00" },
    { value: "2022 – 2026", label: "Education", detail: "D4 Teknik Elektro Industri" },
    { value: "2+", label: "Industrial Experiences", detail: "PLN & Semen Indonesia Group" },
    { value: "Electrical", label: "Engineering Focus", detail: "Maintenance & I&C" },
  ],

  experiences: [
    {
      id: "pln",
      company: "PT. PLN Nusantara Power UP Tanjung Awar-Awar",
      role: "Instrumentation and Control Maintenance",
      location: "Kab. Tuban, Jawa Timur, Indonesia",
      period: "Maret 2025 – Mei 2025",
      type: "Power Plant Environment",
      bullets: [
        "Melaksanakan preventive dan corrective maintenance pada peralatan instrumentasi dan sistem kontrol, termasuk transmitter, aktuator pneumatic, dan coal feeder.",
        "Melakukan kalibrasi, pengecekan feedback signal, serta troubleshooting untuk memastikan kinerja dan akurasi peralatan.",
        "Menyusun laporan kerja praktik mengenai analisis kalibrasi RTD untuk memastikan akurasi pengukuran suhu.",
      ],
      highlights: [
        "Transmitter & Pneumatic Actuator",
        "Coal Feeder Systems",
        "Feedback Signal Checking",
        "Troubleshooting",
        "RTD Calibration Analysis",
      ],
      photos: [
        { src: "/magang/pln/pln-1.jpeg", alt: "Kegiatan magang di PT. PLN Nusantara Power - Foto 1" },
        { src: "/magang/pln/pln-2.jpeg", alt: "Kegiatan magang di PT. PLN Nusantara Power - Foto 2" },
        { src: "/magang/pln/pln-3.jpeg", alt: "Kegiatan magang di PT. PLN Nusantara Power - Foto 3" },
      ],
    },
    {
      id: "sbi",
      company: "PT. Solusi Bangun Indonesia",
      role: "Electrical Maintenance and Instrumentation",
      location: "Kab. Tuban, Jawa Timur, Indonesia",
      period: "Januari 2025 – Februari 2025",
      type: "Heavy Industrial Manufacturing",
      bullets: [
        "Melaksanakan preventive maintenance motor listrik, meliputi pemeriksaan suhu, vibrasi, bearing, regreasing, dan carbon brush.",
        "Melakukan maintenance dan kalibrasi gas analyzer, weight feeder, sensor, serta Proportional Gate, termasuk troubleshooting peralatan.",
        "Melakukan setting dan pengecekan parameter VSD serta menyusun laporan mengenai analisis penghematan energi melalui penerapan VSD pada motor listrik.",
      ],
      highlights: [
        "Motor Listrik (Vibration, Bearing, Regreasing)",
        "Gas Analyzer & Weight Feeder",
        "Sensor & Proportional Gate",
        "VSD Parameter Setting",
        "Energy Saving Analysis",
      ],
      photos: [
        { src: "/magang/sbi/sbi-1.jpeg", alt: "Kegiatan magang di PT. Solusi Bangun Indonesia - Foto 1" },
        { src: "/magang/sbi/sbi-2.jpeg", alt: "Kegiatan magang di PT. Solusi Bangun Indonesia - Foto 2" },
        { src: "/magang/sbi/sbi-3.jpeg", alt: "Kegiatan magang di PT. Solusi Bangun Indonesia - Foto 3" },
      ],
    },
  ],

  education: {
    institution: "Politeknik Elektronika Negeri Surabaya (PENS)",
    program: "D4 Teknik Elektro Industri",
    location: "Kota Surabaya, Jawa Timur, Indonesia",
    period: "2022 – 2026",
    gpa: "3.52 / 4.00",
    highlights: [
      "Fokus kurikulum terapan pada sistem kelistrikan industri, proteksi tenaga, elektronika daya, dan otomatisasi kontrol.",
      "Lulus tepat waktu dengan penelitian tugas akhir di bidang konverter daya terkontrol satu fasa.",
    ],
  },

  skillCategories: [
    {
      title: "Electrical Engineering",
      icon: "Zap",
      skills: [
        "Electrical Maintenance",
        "Electrical Motor",
        "Power Quality",
        "Wiring Diagram",
        "Mesin Listrik",
        "Sistem Proteksi Listrik",
        "Distribusi Tenaga Listrik",
      ],
    },
    {
      title: "Engineering Tools",
      icon: "Cpu",
      skills: [
        "AutoCAD",
        "STM32CubeIDE",
        "Proteus",
        "PSIM",
      ],
    },
    {
      title: "Administrasi & Digital",
      icon: "FileSpreadsheet",
      skills: [
        "Microsoft Word",
        "Microsoft Excel",
        "Microsoft PowerPoint",
        "Google Workspace (Docs, Sheets, Drive, Form)",
      ],
    },
    {
      title: "Creative Tools",
      icon: "Palette",
      skills: [
        "Canva",
        "CapCut",
      ],
    },
    {
      title: "Soft Skills & Kompetensi Pendukung",
      icon: "Users",
      skills: [
        "Penyusunan Laporan",
        "Problem Solving",
        "Analytical Thinking",
        "Communication",
        "Teamwork",
        "Time Management",
        "Adaptability",
      ],
    },
  ],

  certifications: [
    {
      name: "PENS English Proficiency Test",
      issuer: "Politeknik Elektronika Negeri Surabaya",
      period: "Juli 2026 – Juli 2028",
      type: "Language Proficiency",
      status: "Verified",
    },
    {
      name: "Kepala Regu Konsultasi Perencanaan Jaringan Tegangan Rendah",
      issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
      period: "Oktober 2025 – Oktober 2028",
      type: "National Competency Certificate",
      status: "Certified",
    },
    {
      name: "Pendidikan Dasar Ahli K3 Umum Level Pemula",
      issuer: "Mita Training (PT Mita Indonesia Berdaya) · SKKNI Kepmenaker RI No. 38/2019",
      period: "22 November 2026",
      type: "Occupational Health & Safety (6 JP)",
      status: "Completed",
    },
  ],

  training: [
    {
      title: "Teknik – Pelatihan Pendidikan Dasar Ahli K3 Umum Level Pemula",
      organizer: "Mita Training (PT Mita Indonesia Berdaya)",
      period: "November 2026",
      category: "Occupational Health & Safety",
    },
    {
      title: "Teknik Elektronika – Pelatihan Energy Skill Up #1 : Electrical and Thermal Energy Audit",
      organizer: "Pusat Pengembangan SDM Ketenagalistrikan, Energi Baru, Terbarukan dan Konservasi Energi",
      period: "Oktober 2026",
      category: "Energy Audit & Conservation",
    },
    {
      title: "Produktivitas – Latihan Keterampilan Manajemen Mahasiswa Tingkat Dasar (LKMM-TD)",
      organizer: "Politeknik Elektronika Negeri Surabaya",
      period: "Maret 2024 – April 2024",
      category: "Leadership & Organization",
    },
    {
      title: "Produktivitas – Latihan Keterampilan Manajemen Mahasiswa Pra-Tingkat Dasar (LKMM Pra-TD)",
      organizer: "Politeknik Elektronika Negeri Surabaya",
      period: "September 2023 – Oktober 2023",
      category: "Management Fundamentals",
    },
    {
      title: "Teknik Elektronika – Pelatihan Desain Layout Berbasis Eagle 2023",
      organizer: "Himpunan Mahasiswa Teknik Elektro Industri PENS",
      period: "Maret 2023",
      category: "Hardware & PCB Design",
    },
  ],

  achievement: {
    badge: "Final Project – Electrical Engineering",
    year: "2026",
    title:
      "Topologi Baru Konverter Terkontrol Satu Fasa AC-DC dengan Output SPWaM Menggunakan Metode PWM dengan Penyulutan Gelombang Gergaji",
    description:
      "Menyelesaikan Tugas Akhir sebagai salah satu persyaratan kelulusan Program Studi Teknik Elektro Industri.",
    scope: [
      {
        label: "Perancangan & Simulasi",
        desc: "Kalkulasi matematis dan pemodelan simulasi topologi konverter AC-DC satu fasa menggunakan perangkat lunak teknik.",
      },
      {
        label: "Implementasi Perangkat Keras",
        desc: "Perakitan rangkaian daya, switching gate driver, sensing tegangan/arus, dan proteksi konverter.",
      },
      {
        label: "Mikrokontroler STM32",
        desc: "Pemrograman modulasi PWM dengan penyulutan gelombang gergaji dan pembangkitan sinyal SPWaM real-time.",
      },
      {
        label: "Pengujian Multi-Beban",
        desc: "Verifikasi performa switching, efisiensi konversi, serta harmonisa daya pada berbagai karakteristik beban dinamis.",
      },
    ],
    tags: [
      "Konverter AC-DC",
      "SPWaM Modulation",
      "Penyulutan Gelombang Gergaji",
      "STM32 Microcontroller",
      "Power Electronics",
    ],
  },
};
