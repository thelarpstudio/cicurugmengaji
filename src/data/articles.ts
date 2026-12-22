export type ArticleCategory =
  | "Fiqih Harian"
  | "Aqidah"
  | "Adab & Keluarga"
  | "Kabar Pondok";

export interface DalilItem {
  arab: string;
  terjemah: string;
  sumber: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  dalil?: DalilItem;
}

export interface Article {
  slug: string;
  title: string;
  seoTitle: string;
  excerpt: string;
  category: ArticleCategory;
  author: string;
  reviewer: string;
  publishedAt: string;
  readTimeMinutes: number;
  featured?: boolean;
  coverTone: "emerald" | "sand" | "obsidian" | "clay";
  image: string;
  intisari: string[];
  sections: ArticleSection[];
  kesimpulan: string;
  referensi: string[];
  faqs: { question: string; answer: string }[];
}

export const ARTICLE_CATEGORIES: ArticleCategory[] = [
  "Fiqih Harian",
  "Aqidah",
  "Adab & Keluarga",
  "Kabar Pondok",
];

export const ARTICLES: Article[] = [
  {
    slug: "hukum-mengusap-wajah-setelah-salam-shalat",
    title: "Hukum Mengusap Wajah Setelah Salam dalam Shalat Menurut Dalil Shahih",
    seoTitle: "Hukum Mengusap Wajah Setelah Salam Shalat: Penjelasan & Dalil",
    excerpt:
      "Apakah ada tuntunan dari Nabi ﷺ untuk mengusap wajah setelah salam atau setelah berdoa? Simak penjelasan ringkas beserta derajat hadisnya.",
    category: "Fiqih Harian",
    author: "Tim Redaksi Cicurug Mengaji",
    reviewer: "Ustadz Abu Khaira Sumarna B, S.H., M.A.",
    publishedAt: "18 Desember 2026",
    readTimeMinutes: 4,
    featured: true,
    coverTone: "emerald",
    image: "/images/hero-courtyard.jpg",
    intisari: [
      "Tidak ditemukan hadis shahih dari Nabi ﷺ yang mencontohkan mengusap wajah tepat setelah salam dalam shalat.",
      "Hadis tentang mengusap wajah setelah berdoa dinilai dha'if (lemah) oleh mayoritas ulama hadis seperti Al-Baihaqi, Ibnu Taimiyah, dan Al-Albani.",
      "Yang disyariatkan setelah salam adalah langsung beristighfar tiga kali lalu membaca dzikir-dzikir shahih ba'da shalat.",
    ],
    sections: [
      {
        heading: "Prinsip Dasar dalam Ibadah",
        paragraphs: [
          "Dalam Islam, seluruh tata cara ibadah—termasuk gerakan dan dzikir setelah shalat—bersifat tauqifiyah, artinya harus berdiri di atas dalil yang shahih dari Al-Qur'an dan As-Sunnah. Kita tidak boleh menambah atau mengkhususkan gerakan tertentu kecuali ada contoh dari Rasulullah ﷺ.",
          "Sebagaimana sabda beliau ﷺ yang menjadi kaidah agung dalam beribadah:",
        ],
        dalil: {
          arab: "مَنْ عَمِلَ عَمَلًا لَيْسَ عَلَيْهِ أَمْرُنَا فَهُوَ رَدٌّ",
          terjemah:
            "Barang siapa melakukan suatu amalan yang tidak ada perintahnya dari kami, maka amalan tersebut tertolak.",
          sumber: "HR. Muslim no. 1718, dari 'Aisyah radhiyallahu 'anha",
        },
      },
      {
        heading: "Bagaimana Kedudukan Hadis Mengusap Wajah?",
        paragraphs: [
          "Sebagian kaum muslimin terbiasa mengusap wajah tepat setelah salam atau selepas mengangkat tangan berdoa. Jika ditelusuri dalam kitab-kitab hadis, riwayat yang sering dijadikan sandaran berasal dari jalur Ibnu Abbas dan Umar bin Khaththab radhiyallahu 'anhuma tentang mengusap wajah setelah berdoa.",
          "Namun para ulama ahli hadis—di antaranya Imam Al-Baihaqi, Syaikhul Islam Ibnu Taimiyah, hingga Syaikh Muhammad Nashiruddin Al-Albani—menilai riwayat-riwayat tersebut lemah (dha'if) karena terdapat perawi yang bermasalah pada sanadnya, sehingga tidak bisa dijadikan hujjah untuk menetapkan sunnah.",
        ],
      },
      {
        heading: "Yang Lebih Utama Setelah Salam",
        paragraphs: [
          "Setelah mengucapkan salam ke kanan dan ke kiri, tuntunan yang shahih dari Nabi ﷺ adalah langsung beristighfar tiga kali, membaca 'Allahumma antas-salam wa minkas-salam...', lalu melanjutkan dzikir ba'da shalat sesuai sunnah.",
        ],
        dalil: {
          arab: "كَانَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ إِذَا انْصَرَفَ مِنْ صَلَاتِهِ اسْتَغْفَرَ ثَلَاثًا وَقَالَ اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ",
          terjemah:
            "Rasulullah ﷺ apabila selesai dari shalatnya, beliau beristighfar tiga kali lalu mengucapkan: Allahumma antas-salam wa minkas-salam...",
          sumber: "HR. Muslim no. 591, dari Tsauban radhiyallahu 'anhu",
        },
      },
    ],
    kesimpulan:
      "Meneladani tata cara ibadah Rasulullah ﷺ secara utuh jauh lebih menenangkan hati. Cukup akhiri shalat dengan salam, lalu beristighfar dan berdzikir tanpa perlu mengusap wajah.",
    referensi: [
      "Shahih Muslim, Kitab Al-Masajid wa Mawadhi' Ash-Shalah",
      "Majmu' Al-Fatawa, Syaikhul Islam Ibnu Taimiyah (22/519)",
      "Irwa' Al-Ghalil, Syaikh Al-Albani (no. 433–434)",
    ],
    faqs: [
      {
        question: "Apakah shalatnya batal jika mengusap wajah setelah salam?",
        answer:
          "Shalatnya tetap sah karena salam sudah menandai selesainya shalat. Namun amalan mengusap wajah tersebut tidak memiliki dasar sunnah yang shahih sehingga sebaiknya ditinggalkan.",
      },
      {
        question: "Apa yang sebaiknya dibaca tepat setelah salam?",
        answer:
          "Langsung membaca Astaghfirullah (3x), kemudian membaca Allahumma antas-salam wa minkas-salam tabarakta ya dzal jalali wal ikram.",
      },
    ],
  },
  {
    slug: "alhamdulillah-tanah-wakaf-1000m-pondok-tahfiz-cicurug-terwujud",
    title: "Alhamdulillah, Lahan Wakaf 1.000 m² untuk Pondok Tahfiz Cicurug Telah Terwujud",
    seoTitle: "Progres Wakaf Pondok Tahfiz Cicurug: Lahan 1.000 m² Siap Dibangun",
    excerpt:
      "Berawal dari ikhtiar mencari 100 m², Allah karuniakan tanah seluas 1.000 m² di Cicurug. Kini saatnya melangkah ke fase pematangan lahan dan pembangunan.",
    category: "Kabar Pondok",
    author: "Pengurus Wakaf Cicurug Mengaji",
    reviewer: "Dewan Pembina Yayasan",
    publishedAt: "15 Desember 2026",
    readTimeMinutes: 3,
    coverTone: "sand",
    image: "/images/wakaf-lahan.jpg",
    intisari: [
      "Semula tim berikhtiar mencari lahan 100 m², namun atas izin Allah terwujud lahan seluas 1.000 m² di wilayah Cicurug, Sukabumi.",
      "Lahan telah berstatus wakaf dan siap memasuki fase pematangan tanah, pemagaran, serta pembangunan ruang belajar tahfiz.",
      "Setiap rupiah wakaf pembangunan akan menjadi amal jariyah yang terus mengalir selama ayat-ayat Al-Qur'an dibaca dan dihafalkan di sana.",
    ],
    sections: [
      {
        heading: "Dari Harapan 100 Meter Menjadi 1.000 Meter Persegi",
        paragraphs: [
          "Ketika pertama kali merintis niat mendirikan tempat belajar Al-Qur'an dan kajian sunnah yang representatif di Cicurug, kami hanya berani berharap mendapatkan lahan sekitar 100 meter persegi. Namun pertolongan Allah sering kali datang melampaui hitungan manusia.",
          "Atas izin Allah dan dukungan para muhsinin, kini lahan seluas 1.000 m² telah hadir untuk umat. Luasnya lahan ini membuka peluang lebih besar: bukan sekadar ruang mengaji kecil, melainkan Pondok Tahfiz Al-Qur'an yang nyaman, asri, dan mampu menampung lebih banyak santri.",
        ],
        dalil: {
          arab: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
          terjemah:
            "Sebaik-baik kalian adalah orang yang mempelajari Al-Qur'an dan mengajarkannya.",
          sumber: "HR. Al-Bukhari no. 5027",
        },
      },
      {
        heading: "Langkah Berikutnya: Membangun Rumah Para Penghafal Al-Qur'an",
        paragraphs: [
          "Tanah sudah ada di depan mata, namun bangunan fisiknya belum berdiri. Saat ini kami mengajak kaum muslimin di mana pun berada untuk ikut menanam saham akhirat pada fase pematangan lahan, pondasi, hingga berdirinya ruang belajar dan asrama santri.",
        ],
      },
    ],
    kesimpulan:
      "Tidak ada sedekah yang terlalu kecil di sisi Allah. Mari ambil bagian dalam pembangunan Pondok Tahfiz Cicurug Mengaji sesuai kemampuan terbaik kita.",
    referensi: [
      "Shahih Al-Bukhari, Kitab Fadhail Al-Qur'an",
      "Dokumentasi Lapangan Tim Wakaf Cicurug Mengaji",
    ],
    faqs: [
      {
        question: "Di mana lokasi lahan Pondok Tahfiz Cicurug Mengaji?",
        answer:
          "Berlokasi di Kecamatan Cicurug, Kabupaten Sukabumi, Jawa Barat. Lokasi detail dan titik koordinat tersedia di halaman Wakaf.",
      },
    ],
  },
  {
    slug: "keutamaan-menuntut-ilmu-syari-di-akhir-pekan",
    title: "Mengapa Duduk di Majelis Ilmu Menenangkan Hati yang Lelah Bekerja?",
    seoTitle: "Keutamaan Duduk di Majelis Ilmu Syar'i bagi Pekerja & Pemuda",
    excerpt:
      "Di tengah penatnya rutinitas kerja dan hiruk-pikuk media sosial, majelis ilmu adalah oase yang mengembalikan arah hidup seorang muslim.",
    category: "Aqidah",
    author: "Tim Redaksi Cicurug Mengaji",
    reviewer: "Ustadz Abu Khaira Sumarna B, S.H., M.A.",
    publishedAt: "11 Desember 2026",
    readTimeMinutes: 5,
    coverTone: "obsidian",
    image: "/images/article-study.jpg",
    intisari: [
      "Majelis ilmu syar'i menurunkan sakinah (ketenangan) dan dinaungi oleh para malaikat.",
      "Menuntut ilmu agama bukan hanya tugas santri, melainkan kewajiban setiap muslim yang bekerja dan berkeluarga.",
      "Ilmu yang benar melahirkan amal yang tenang, bukan sekadar semangat sesaat.",
    ],
    sections: [
      {
        heading: "Hati Butuh Nutrisi Wahyu, Bukan Sekadar Hiburan",
        paragraphs: [
          "Sering kali seseorang merasa sudah beristirahat di akhir pekan, namun hatinya tetap terasa kosong dan gelisah. Itu karena raga yang beristirahat, sementara jiwa tidak diberi asupan wahyu.",
          "Rasulullah ﷺ menggambarkan betapa agungnya sebuah perkumpulan yang di dalamnya dibacakan ayat-ayat Allah dan dipelajari sunnahnya:",
        ],
        dalil: {
          arab: "وَمَا اجْتَمَعَ قَوْمٌ فِي بَيْتٍ مِنْ بُيُوتِ اللَّهِ يَتْلُونَ كِتَابَ اللَّهِ وَيَتَدَارَسُونَهُ بَيْنَهُمْ إِلَّا نَزَلَتْ عَلَيْهِمُ السَّكِينَةُ وَغَشِيَتْهُمُ الرَّحْمَةُ",
          terjemah:
            "Tidaklah suatu kaum berkumpul di salah satu rumah Allah, membaca Kitabullah dan saling mempelajarinya di antara mereka, melainkan akan turun kepada mereka ketenangan (sakinah) dan mereka akan diliputi oleh rahmat.",
          sumber: "HR. Muslim no. 2699",
        },
      },
      {
        heading: "Mulai dari Satu Kajian Rutin Setiap Pekan",
        paragraphs: [
          "Tidak harus langsung hafal banyak kitab. Mulailah dengan meluangkan 1–2 jam sepekan untuk hadir langsung di majelis ilmu terdekat, mencatat faedah, dan berteman dengan orang-orang shalih yang mengingatkan kita kepada akhirat.",
        ],
      },
    ],
    kesimpulan:
      "Jika kamu tinggal atau bekerja di sekitar Cicurug dan Sukabumi, luangkan waktumu sepekan sekali untuk duduk di taman surga bersama kami.",
    referensi: ["Shahih Muslim, Kitab Adz-Dzikr wad-Du'a"],
    faqs: [],
  },
  {
    slug: "adab-berutang-dan-menagih-dalam-islam",
    title: "Adab Berutang dan Menagih dalam Islam agar Silaturahmi Tetap Terjaga",
    seoTitle: "Hukum & Adab Hutang Piutang dalam Islam Lengkap dengan Dalil",
    excerpt:
      "Berapa banyak persahabatan dan persaudaraan retak karena urusan utang? Islam telah mengatur adabnya dengan sangat adil bagi kedua pihak.",
    category: "Adab & Keluarga",
    author: "Tim Redaksi Cicurug Mengaji",
    reviewer: "Ustadz Abu Khaira Sumarna B, S.H., M.A.",
    publishedAt: "5 Desember 2026",
    readTimeMinutes: 4,
    coverTone: "clay",
    image: "/images/article-study.jpg",
    intisari: [
      "Wajib berniat melunasi sejak awal berutang; Allah akan menolong orang yang berniat melunasi.",
      "Menunda pembayaran padahal sudah mampu adalah bentuk kezhaliman.",
      "Pemberi utang yang memberi kelonggaran kepada orang yang benar-benar kesulitan mendapat naungan Allah di hari kiamat.",
    ],
    sections: [
      {
        heading: "Niat Melunasi Adalah Kunci Pertolongan Allah",
        paragraphs: [
          "Islam tidak melarang seseorang berutang ketika memang ada kebutuhan mendesak. Namun syariat menekankan pentingnya amanah dan niat yang lurus sejak akad dibuat.",
        ],
        dalil: {
          arab: "مَنْ أَخَذَ أَمْوَالَ النَّاسِ يُرِيدُ أَدَاءَهَا أَدَّى اللَّهُ عَنْهُ",
          terjemah:
            "Barang siapa mengambil harta manusia (berutang) dengan niat ingin membayarnya, maka Allah akan menolongnya melunasi utang tersebut.",
          sumber: "HR. Al-Bukhari no. 2387",
        },
      },
      {
        heading: "Mencatat Transaksi Meski dengan Sahabat Dekat",
        paragraphs: [
          "Ayat terpanjang dalam Al-Qur'an (Al-Baqarah: 282) secara khusus memerintahkan agar transaksi tidak tunai dicatat dengan jelas. Mencatat utang bukanlah tanda tidak percaya, melainkan bentuk menjaga kehormatan dan persaudaraan.",
        ],
      },
    ],
    kesimpulan:
      "Catat dengan rapi, komunikasikan jika ada kendala sebelum jatuh tempo, dan jaga lisan saat menagih.",
    referensi: [
      "QS. Al-Baqarah: 282",
      "Shahih Al-Bukhari, Kitab Al-Istiqradh",
    ],
    faqs: [],
  },
  {
    slug: "hukum-bekerja-sambil-mendengarkan-murottal-al-quran",
    title: "Bolehkah Mendengarkan Murottal Al-Qur'an Sambil Bekerja atau Coding?",
    seoTitle: "Hukum Mendengarkan Murottal Al-Qur'an Sambil Bekerja",
    excerpt:
      "Kebiasaan memutar murottal saat bekerja di kantor atau di jalan—apakah tetap berpahala atau justru termasuk kurang beradab terhadap Al-Qur'an?",
    category: "Fiqih Harian",
    author: "Tim Redaksi Cicurug Mengaji",
    reviewer: "Ustadz Abu Khaira Sumarna B, S.H., M.A.",
    publishedAt: "29 November 2026",
    readTimeMinutes: 3,
    coverTone: "emerald",
    image: "/images/hero-courtyard.jpg",
    intisari: [
      "Boleh memutar murottal saat bekerja selama pekerjaan tersebut tidak mengandung maksiat dan hati tidak mengabaikan kehormatan Al-Qur'an.",
      "Perintah diam dan menyimak dalam QS. Al-A'raf: 204 berlaku lebih kuat saat berada di majelis bacaan Al-Qur'an atau shalat.",
      "Jika pekerjaan menuntut konsentrasi penuh hingga sama sekali tidak menyimak, lebih utama mematikannya sementara dan menyimak di waktu senggang.",
    ],
    sections: [
      {
        heading: "Memahami Konteks Perintah Menyimak Al-Qur'an",
        paragraphs: [
          "Allah Ta'ala berfirman dalam Surah Al-A'raf ayat 204 agar kita mendengarkan dan diam ketika Al-Qur'an dibacakan. Para ulama menjelaskan bahwa ayat ini turun terkait bacaan Al-Qur'an dalam shalat dan khutbah, serta berlaku umum ketika seseorang memang berada dalam majelis tilawah.",
          "Adapun memutar rekaman murottal sebagai pengingat hati saat menyetir, bekerja, atau mengerjakan tugas rutin, para ulama kontemporer seperti Syaikh Ibnu Baz dan Syaikh Ibnu Utsaimin membolehkannya selama tidak ada unsur meremehkan.",
        ],
        dalil: {
          arab: "وَإِذَا قُرِئَ الْقُرْآنُ فَاسْتَمِعُوا لَهُ وَأَنصِتُوا لَعَلَّكُمْ تُرْحَمُونَ",
          terjemah:
            "Dan apabila dibacakan Al-Qur'an, maka dengarkanlah baik-baik, dan perhatikanlah dengan tenang agar kamu mendapat rahmat.",
          sumber: "QS. Al-A'raf: 204",
        },
      },
    ],
    kesimpulan:
      "Boleh memutar murottal sambil bekerja dengan tetap menjaga adab; namun meluangkan waktu khusus untuk fokus menyimak dan membaca mushaf tetap jauh lebih utama.",
    referensi: ["Tafsir Ibnu Katsir QS. Al-A'raf: 204", "Fatawa Nur 'ala Ad-Darb"],
    faqs: [],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}
