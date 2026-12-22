export type ArticleCategory =
  | "Fiqih Harian"
  | "Aqidah"
  | "Adab & Keluarga";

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
    slug: "keutamaan-birrul-walidain-dan-adab-kepada-orang-tua",
    title: "Keutamaan Birrul Walidain dan Adab Berbicara Lembut kepada Orang Tua",
    seoTitle: "Birrul Walidain: Keutamaan & Adab Berbakti kepada Orang Tua",
    excerpt:
      "Berbakti kepada kedua orang tua adalah amalan yang paling dicintai Allah setelah shalat tepat waktu, sekaligus pintu terbesar menuju surga.",
    category: "Adab & Keluarga",
    author: "Tim Redaksi Cicurug Mengaji",
    reviewer: "Ustadz Abu Khaira Sumarna B, S.H., M.A.",
    publishedAt: "15 Desember 2026",
    readTimeMinutes: 4,
    coverTone: "sand",
    image: "/images/article-study.jpg",
    intisari: [
      "Allah menggandengkan perintah beribadah hanya kepada-Nya dengan perintah berbuat baik kepada kedua orang tua (QS. Al-Isra': 23).",
      "Mengucapkan kata 'ah' atau membentak orang tua ketika mereka lanjut usia termasuk dosa besar yang dilarang keras.",
      "Berbakti tetap berlanjut meski orang tua telah wafat, yaitu dengan mendoakan mereka, memohonkan ampun, dan menyambung silaturahmi kerabatnya.",
    ],
    sections: [
      {
        heading: "Kedudukan Berbakti kepada Orang Tua dalam Al-Qur'an",
        paragraphs: [
          "Dalam Islam, adab terhadap kedua orang tua menempati kedudukan tertinggi dalam muamalah sesama manusia. Allah Ta'ala berulang kali menegaskan kewajiban ini tepat setelah perintah mentauhidkan-Nya.",
          "Allah Ta'ala berfirman dalam Surah Al-Isra' ayat 23 tentang batasan adab lisan dan sikap kepada keduanya:",
        ],
        dalil: {
          arab: "وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا ۚ إِمَّا يَبْلُغَنَّ عِندَكَ الْكِبَرَ أَحَدُهُمَا أَوْ كِلَاهُمَا فَلَا تَقُل لَّهُمَا أُفٍّ وَلَا تَنْهَرْهُمَا وَقُل لَّهُمَا قَوْلًا كَرِيمًا",
          terjemah:
            "Dan Tuhanmu telah memerintahkan supaya kamu jangan menyembah selain Dia dan hendaklah kamu berbuat baik kepada ibu bapakmu. Jika salah seorang di antara keduanya atau kedua-duanya sampai berumur lanjut dalam pemeliharaanmu, maka sekali-kali janganlah kamu mengatakan kepada keduanya perkataan 'ah' dan janganlah kamu membentak mereka, serta ucapkanlah kepada mereka perkataan yang mulia.",
          sumber: "QS. Al-Isra': 23",
        },
      },
      {
        heading: "Pintu Surga Paling Tengah bagi Seorang Anak",
        paragraphs: [
          "Kesempatan merawat orang tua di masa tua bukanlah beban, melainkan ladang pahala terbesar yang Allah bukakan. Rasulullah ﷺ mengingatkan kerugian besar bagi orang yang mendapati orang tuanya masih hidup namun tidak membuatnya masuk surga.",
        ],
        dalil: {
          arab: "رَغِمَ أَنْفُ، ثُمَّ رَغِمَ أَنْفُ، ثُمَّ رَغِمَ أَنْفُ مَنْ أَدْرَكَ أَبَوَيْهِ عِنْدَ الْكِبَرِ أَحَدَهُمَا أَوْ كِلَيْهِمَا فَلَمْ يَدْخُلِ الْجَنَّةَ",
          terjemah:
            "Sungguh celaka, sungguh celaka, sungguh celaka orang yang mendapati kedua orang tuanya masih hidup di masa tua—salah satunya atau keduanya—lalu ia tidak masuk surga (karena tidak berbakti).",
          sumber: "HR. Muslim no. 2551, dari Abu Hurairah radhiyallahu 'anhu",
        },
      },
    ],
    kesimpulan:
      "Mulailah dari hal sederhana hari ini: rendahkan suara di hadapan keduanya, luangkan waktu mendengar cerita mereka, dan sisipkan doa ampunan untuk orang tua di setiap sujud.",
    referensi: [
      "Tafsir Ibnu Katsir QS. Al-Isra': 23",
      "Shahih Muslim, Kitab Al-Birr wash-Shilah wal-Adab (no. 2551)",
    ],
    faqs: [
      {
        question: "Bagaimana cara berbakti jika orang tua sudah meninggal dunia?",
        answer:
          "Dengan rutin mendoakan ampunan dan rahmat untuk keduanya, melunasi utang atau nazar mereka jika ada, menunaikan wasiat yang syar'i, serta menyambung silaturahmi dengan sahabat dan kerabat mereka.",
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
    slug: "hukum-shalat-tahiyatul-masjid-saat-khutbah-jumat",
    title: "Hukum Shalat Tahiyatul Masjid Saat Imam Sedang Berkhutbah Jumat",
    seoTitle: "Hukum Shalat Tahiyatul Masjid Ketika Khutbah Jumat Berlangsung",
    excerpt:
      "Sering bingung ketika tiba di masjid saat khatib sudah naik mimbar: langsung duduk mendengarkan khutbah atau tetap shalat dua rakaat terlebih dahulu?",
    category: "Fiqih Harian",
    author: "Tim Redaksi Cicurug Mengaji",
    reviewer: "Ustadz Abu Khaira Sumarna B, S.H., M.A.",
    publishedAt: "29 November 2026",
    readTimeMinutes: 4,
    coverTone: "emerald",
    image: "/images/hero-courtyard.jpg",
    intisari: [
      "Berdasarkan hadis shahih, orang yang masuk masjid saat khatib sedang berkhutbah tetap disyariatkan mengerjakan shalat Tahiyatul Masjid dua rakaat secara ringkas.",
      "Nabi ﷺ secara langsung memerintahkan seorang sahabat bernama Sulaik Al-Ghathafani untuk berdiri shalat dua rakaat meski khutbah sedang berlangsung.",
      "Pelaksanaannya dilakukan dengan ringan (cukup membaca Al-Fatihah dan surat pendek) agar segera dapat menyimak khutbah Jumat.",
    ],
    sections: [
      {
        heading: "Perintah Langsung dari Nabi ﷺ Saat Khutbah Berlangsung",
        paragraphs: [
          "Sebagian jamaah ragu mengerjakan shalat Tahiyatul Masjid ketika khatib sudah berkhutbah karena khawatir menyelisihi perintah diam dan menyimak khutbah. Padahal terdapat dalil khusus dan tegas dari Rasulullah ﷺ mengenai keadaan ini.",
          "Dalam sebuah riwayat shahih, ketika Sulaik Al-Ghathafani masuk masjid pada hari Jumat dan langsung duduk sementara Nabi ﷺ sedang berkhutbah, beliau ﷺ menegurnya dan memerintahkannya shalat:",
        ],
        dalil: {
          arab: "إِذَا جَاءَ أَحَدُكُمْ يَوْمَ الْجُمُعَةِ وَالْإِمَامُ يَخْطُبُ فَلْيَرْكَعْ رَكْعَتَيْنِ وَلْيَتَجَوَّزْ فِيهِمَا",
          terjemah:
            "Apabila salah seorang di antara kalian datang pada hari Jumat dalam keadaan imam sedang berkhutbah, hendaklah ia shalat dua rakaat dan meringankannya.",
          sumber: "HR. Muslim no. 875, dari Jabir bin Abdillah radhiyallahu 'anhu",
        },
      },
      {
        heading: "Bagaimana Cara Meringankannya?",
        paragraphs: [
          "Yang dimaksud meringankan shalat bukan berarti tergesa-gesa tanpa thuma'ninah, melainkan memilih bacaan yang ringkas setelah Al-Fatihah dan tidak memanjangkan dzikir di dalam ruku' maupun sujud, sehingga setelah salam dapat langsung fokus menyimak isi khutbah Jumat.",
        ],
      },
    ],
    kesimpulan:
      "Jika masuk masjid pada hari Jumat dan khatib sudah berkhutbah, tetap kerjakan shalat Tahiyatul Masjid dua rakaat dengan ringan sebelum duduk menyimak khutbah.",
    referensi: [
      "Shahih Muslim, Kitab Al-Jumu'ah (no. 875)",
      "Shahih Al-Bukhari, Kitab Al-Jumu'ah (no. 930)",
    ],
    faqs: [
      {
        question: "Bagaimana jika masuk masjid saat adzan Jumat dikumandangkan?",
        answer:
          "Boleh langsung mengerjakan shalat Tahiyatul Masjid tanpa harus menunggu adzan selesai agar tidak tertinggal awal khutbah, atau menjawab adzan terlebih dahulu jika waktu masih lapang.",
      },
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}
