export interface ProblemSummary {
  id: number;
  actor: 'Konsumen' | 'Mitra';
  title: string;
  detail: string;
}

export interface EcosystemActor {
  id: 'konsumen' | 'mitra' | 'ahli-gizi' | 'kurir' | 'admin';
  name: string;
  role: string;
  summary: string;
}

export interface ActorFeatureGroup {
  id: 'konsumen' | 'mitra' | 'ahli-gizi' | 'kurir';
  label: string;
  tagline: string;
  features: string[];
}

export interface RevenueStream {
  id: string;
  name: string;
  type: string;
  description: string;
}

export interface JobToBeDone {
  code: string;
  actor: 'Konsumen' | 'Mitra Dapur Sehat' | 'Ahli Gizi';
  need: string;
  situation: string;
  action: string;
  outcome: string;
}

export interface ProofQuestion {
  question: string;
  answer: string;
}

export interface ProblemAspect {
  aspect: string;
  hypothesis: string;
  toProve: string;
}

export interface InterviewQuestion {
  no: number;
  question: string;
  focus: string;
}

export interface InterviewRespondent {
  no: number;
  code: string;
  age: number;
  status: string;
  problem: string;
  effort: string;
  weeklySpend: number;
  weeklySpendLabel: string;
  dailyTime: string;
  willingness: string;
  paidBefore: boolean;
  willingTrial: boolean;
}

export interface ValidationCriterion {
  indicator: string;
  thresholdLabel: string;
  thresholdValue: number;
  achievedValue: number;
  totalSample: number;
  status: 'LULUS';
  note: string;
}

export type DietCategory =
  | 'Semua'
  | 'Tinggi Protein'
  | 'Rendah Karbo'
  | 'Vegetarian'
  | 'Bebas Gluten';

export type AllergenType = 'Kacang' | 'Seafood' | 'Susu/Laktosa' | 'Gluten';

export type HealthGoal =
  | 'Turunkan Berat Badan'
  | 'Jaga Berat Badan'
  | 'Tambah Massa Otot';

export interface MenuItem {
  id: string;
  name: string;
  kitchen: string;
  nutritionistName: string;
  verifiedDate: string;
  description: string;
  ingredients: string[];
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  price: number;
  categories: Exclude<DietCategory, 'Semua'>[];
  allergens: AllergenType[];
  illustrationVariant:
    | 'chicken-quinoa'
    | 'pepes-dori'
    | 'tempe-steak'
    | 'salmon-shirataki'
    | 'beef-bulgogi'
    | 'gado-quinoa'
    | 'omelette-avocado'
    | 'sambal-matah';
  recommendedFor: HealthGoal[];
  rating: number;
  reviewCount: number;
}

export const TEAM_INFO = {
  appName: 'NutriGo',
  subtitle:
    'Aplikasi Bisnis Pemesanan Makanan Sehat untuk Orang Sibuk (Mahasiswa & Pekerja Muda)',
  course: 'Pengembangan Aplikasi Bisnis Mobile',
  lecturer: 'Himawan Pramaditya, S.Kom., M.Kom.',
  institution:
    'Program Studi S1 Sistem Informasi · Fakultas Teknologi Informasi · Universitas Merdeka Malang',
  year: '2026',
  members: [
    { name: 'Alvian Rendi Pradana', nim: '24083000162' },
    { name: 'Muhammad Nanda Aditya Dwi Putra', nim: '24083000063' },
  ],
};

export const VALUE_PROPOSITION =
  'NutriGo membantu orang yang sibuk menjalani pola makan sehat dengan memesan makanan bergizi yang transparan kandungannya, sesuai tujuan kesehatan pribadi, dan diantar tepat waktu, sekaligus membuka pasar yang lebih luas bagi penyedia makanan sehat lokal.';

export const CONSUMER_PROBLEMS = [
  'Keterbatasan waktu untuk berbelanja bahan segar dan memasak sendiri di tengah jadwal kuliah atau kerja yang padat.',
  'Kurangnya pengetahuan tentang kebutuhan kalori dan makronutrien harian yang sesuai kondisi tubuh.',
  'Sulitnya menemukan penyedia makanan sehat lokal yang konsisten dan terpercaya.',
  'Jarangnya penjual yang mencantumkan informasi kalori serta kandungan gizi secara jelas untuk program diet, menambah massa otot, atau kontrol gula.',
];

export const PARTNER_PROBLEMS = [
  'Pelaku UMKM makanan sehat (salad, rice bowl, katering diet) masih mengandalkan media sosial dan chat manual untuk menerima pesanan.',
  'Pencatatan manual rawan menyebabkan kesalahan pesanan, jadwal kirim terlewat, dan komplain pelanggan.',
  'Sulit mengatur stok bahan segar dan kuota produksi harian secara terstruktur sehingga bahan berisiko terbuang.',
  'Jangkauan pasar masih terbatas pada pelanggan sekitar karena belum ada platform khusus pencari makanan sehat.',
];

export const SEVEN_CORE_PROBLEMS: ProblemSummary[] = [
  {
    id: 1,
    actor: 'Konsumen',
    title: 'Tidak cukup waktu menyiapkan makanan sehat sendiri',
    detail: 'Kesibukan kuliah, magang, dan pekerjaan membuat makanan praktis cepat saji lebih sering dipilih.',
  },
  {
    id: 2,
    actor: 'Konsumen',
    title: 'Informasi kalori dan kandungan gizi tidak jelas',
    detail: 'Klaim menu sehat di pasaran sering tanpa angka kalori, protein, karbohidrat, dan lemak yang terverifikasi.',
  },
  {
    id: 3,
    actor: 'Konsumen',
    title: 'Sulit memilih menu sesuai tujuan kesehatan',
    detail: 'Pengguna bingung mencocokkan menu dengan target diet, penambahan massa otot, atau pantangan alergi.',
  },
  {
    id: 4,
    actor: 'Konsumen',
    title: 'Belum ada konsultasi gizi yang terhubung pemesanan',
    detail: 'Saran ahli gizi belum terintegrasi langsung dengan katalog menu yang bisa langsung dipesan.',
  },
  {
    id: 5,
    actor: 'Konsumen',
    title: 'Pemesanan rutin harian atau mingguan masih merepotkan',
    detail: 'Harus memesan ulang setiap hari membuat konsistensi makan sehat sering berhenti di tengah jalan.',
  },
  {
    id: 6,
    actor: 'Mitra',
    title: 'Penyedia skala kecil kesulitan kelola pesanan dan stok',
    detail: 'Pesanan lewat chat tersebar dan kuota bahan segar harian belum terkelola dalam satu sistem.',
  },
  {
    id: 7,
    actor: 'Mitra',
    title: 'Jangkauan pasar penyedia makanan sehat masih sempit',
    detail: 'UMKM katering sehat kesulitan menjangkau konsumen spesifik yang memang mencari menu bergizi.',
  },
];

export const ECOSYSTEM_ACTORS: EcosystemActor[] = [
  {
    id: 'konsumen',
    name: 'Konsumen',
    role: 'Mahasiswa & Pekerja Muda',
    summary:
      'Mencari, memesan satuan atau berlangganan makanan sehat sesuai target kalori serta memantau asupan gizinya.',
  },
  {
    id: 'mitra',
    name: 'Mitra Dapur Sehat',
    role: 'UMKM, Katering Diet & Kafe Sehat',
    summary:
      'Menyediakan menu bergizi melalui platform, mengatur kuota produksi harian, dan memproses pesanan terjadwal.',
  },
  {
    id: 'ahli-gizi',
    name: 'Ahli Gizi',
    role: 'Kurator & Konsultan Nutrisi',
    summary:
      'Memvalidasi keakuratan informasi gizi menu mitra, menyusun paket rekomendasi, dan melayani konsultasi konsumen.',
  },
  {
    id: 'kurir',
    name: 'Kurir Mitra',
    role: 'Armada Pengantaran Terintegrasi',
    summary:
      'Mengantarkan pesanan tepat waktu sesuai jadwal makan siang atau makan malam menuju alamat konsumen.',
  },
  {
    id: 'admin',
    name: 'Admin NutriGo',
    role: 'Pengelola Platform',
    summary:
      'Mengelola verifikasi mitra dapur, kurasi menu unggulan, program promosi, dan pemantauan transaksi.',
  },
];

export const ACTOR_FEATURE_GROUPS: ActorFeatureGroup[] = [
  {
    id: 'konsumen',
    label: 'Konsumen',
    tagline: 'Personalisasi gizi, pemesanan fleksibel, dan pemantauan asupan harian.',
    features: [
      'Profil kesehatan lengkap: tinggi & berat badan, aktivitas harian, tujuan (diet, jaga BB, tambah massa otot), serta alergi atau pantangan.',
      'Jelajah menu sehat dengan filter kalori, kategori diet (rendah karbohidrat, tinggi protein, vegetarian, bebas gluten), dan harga.',
      'Detail kandungan gizi terverifikasi dan rincian bahan setiap menu.',
      'Rekomendasi menu otomatis yang disesuaikan dengan target kalori harian.',
      'Pemesanan satuan atau langganan paket mingguan dengan jadwal pengiriman tetap yang dapat diatur.',
      'Pilihan pengantaran (delivery) ke lokasi atau pengambilan langsung (pickup) di dapur mitra.',
      'Pembayaran digital (e-wallet / transfer) beserta pelacakan status pesanan.',
      'Jurnal asupan dan ringkasan gizi harian otomatis dari menu yang dipesan.',
      'Konsultasi langsung dengan ahli gizi melalui fitur chat.',
      'Ulasan dan penilaian transparan untuk menu maupun dapur mitra.',
    ],
  },
  {
    id: 'mitra',
    label: 'Mitra Dapur Sehat',
    tagline: 'Operasional terstruktur untuk menjaga kesegaran bahan dan ketepatan pesanan.',
    features: [
      'Kelola katalog menu, harga per porsi, foto hidangan, dan rincian informasi gizi.',
      'Pengaturan kuota produksi harian agar bahan segar terkelola rapi dan tidak terbuang.',
      'Terima dan proses pesanan satuan maupun pesanan langganan terjadwal dalam satu dasbor.',
      'Laporan penjualan berkala dan analitik menu terlaris.',
      'Lencana “Terverifikasi Ahli Gizi” untuk meningkatkan kepercayaan calon pembeli.',
      'Pembuatan promo khusus dan paket bundling untuk menarik pelanggan baru.',
    ],
  },
  {
    id: 'ahli-gizi',
    label: 'Ahli Gizi',
    tagline: 'Menjamin kredibilitas data nutrisi dan mendampingi target kesehatan pengguna.',
    features: [
      'Meninjau dan memverifikasi data kalori serta makronutrien setiap menu dari mitra dapur.',
      'Menerima permintaan konsultasi chat dari konsumen dan memberikan rekomendasi menu yang tepat.',
      'Menyusun paket menu kurasi khusus untuk tujuan kesehatan tertentu (defisit kalori, bulking, atau rendah gula).',
    ],
  },
  {
    id: 'kurir',
    label: 'Kurir Mitra',
    tagline: 'Pengiriman terjadwal agar makanan tiba segar tepat waktu.',
    features: [
      'Menerima tugas pengantaran terkelompok per sesi makan beserta rute ke alamat tujuan.',
      'Memperbarui status pengantaran secara real-time (diambil, dalam perjalanan, tiba).',
      'Melihat riwayat pengantaran dan rekap pendapatan harian maupun mingguan.',
    ],
  },
];

export const REVENUE_STREAMS: RevenueStream[] = [
  {
    id: 'commission',
    name: 'Komisi Transaksi',
    type: 'Per Pesanan',
    description:
      'Persentase tertentu dari setiap pesanan satuan maupun reguler yang diproses melalui platform NutriGo.',
  },
  {
    id: 'subscription',
    name: 'Langganan Paket',
    type: 'Mingguan & Bulanan',
    description:
      'Biaya layanan dan selisih margin terkelola dari paket katering sehat mingguan (5 atau 7 hari) dan bulanan.',
  },
  {
    id: 'nutrigo-plus',
    name: 'NutriGo Plus',
    type: 'Membership Premium',
    description:
      'Paket berlangganan berisi konsultasi ahli gizi prioritas, rencana makan personal, dan laporan gizi lengkap.',
  },
  {
    id: 'partner-promo',
    name: 'Promosi Mitra',
    type: 'B2B Mitra Dapur',
    description:
      'Biaya penempatan menu unggulan atau sorotan promosi mitra di halaman utama aplikasi.',
  },
  {
    id: 'delivery-fee',
    name: 'Biaya Pengantaran',
    type: 'Logistik',
    description:
      'Ongkos kirim transparan yang dibayarkan konsumen sesuai jarak dan dibagi secara adil bersama kurir mitra.',
  },
];

export const JTBD_LIST: JobToBeDone[] = [
  {
    code: 'JTBD 1',
    actor: 'Konsumen',
    need: 'Makan sehat tanpa repot',
    situation: 'Saya sibuk dan tidak sempat memasak',
    action: 'Memesan makanan sehat yang praktis melalui NutriGo',
    outcome: 'Saya tetap bisa menjaga pola makan tanpa menyiapkannya sendiri.',
  },
  {
    code: 'JTBD 2',
    actor: 'Konsumen',
    need: 'Mengetahui kandungan gizi',
    situation: 'Saya memilih makanan',
    action: 'Melihat kalori dan kandungan gizi setiap menu dengan jelas',
    outcome: 'Saya yakin pilihan saya sesuai dengan target kesehatan saya.',
  },
  {
    code: 'JTBD 3',
    actor: 'Konsumen',
    need: 'Mendapat menu sesuai target',
    situation: 'Saya sedang menjalani program diet atau menambah massa otot',
    action: 'Mendapat rekomendasi menu yang sesuai kebutuhan kalori dan pantangan saya',
    outcome: 'Saya tidak perlu menghitung secara manual.',
  },
  {
    code: 'JTBD 4',
    actor: 'Konsumen',
    need: 'Makan sehat secara rutin',
    situation: 'Saya ingin konsisten makan sehat selama seminggu',
    action: 'Berlangganan paket makan dengan jadwal pengiriman tetap',
    outcome: 'Saya tidak perlu memesan berulang kali setiap hari.',
  },
  {
    code: 'JTBD 5',
    actor: 'Konsumen',
    need: 'Berkonsultasi dengan ahli',
    situation: 'Saya bingung menentukan pola makan yang tepat',
    action: 'Bertanya kepada ahli gizi langsung dari dalam aplikasi',
    outcome: 'Saya mendapat saran nutrisi yang dapat dipercaya.',
  },
  {
    code: 'JTBD 6',
    actor: 'Mitra Dapur Sehat',
    need: 'Mengelola pesanan dan stok',
    situation: 'Pesanan datang dari banyak pelanggan dan jadwal berlangganan',
    action: 'Mengelola semuanya dalam satu sistem dan mengatur kuota harian',
    outcome: 'Pesanan tidak salah catat dan bahan segar tidak terbuang.',
  },
  {
    code: 'JTBD 7',
    actor: 'Mitra Dapur Sehat',
    need: 'Menjangkau pasar yang tepat',
    situation: 'Saya ingin usaha makanan sehat saya dikenal lebih luas',
    action: 'Tampil di platform yang dikunjungi orang yang memang mencari makanan sehat',
    outcome: 'Penjualan usaha saya meningkat secara berkelanjutan.',
  },
  {
    code: 'JTBD 8',
    actor: 'Ahli Gizi',
    need: 'Memberi manfaat lebih luas',
    situation: 'Saya ingin membantu lebih banyak orang makan sehat',
    action: 'Memverifikasi menu mitra dan melayani konsultasi melalui NutriGo',
    outcome: 'Saran gizi saya sampai kepada konsumen secara praktis.',
  },
];

export const THREE_PROOF_QUESTIONS: ProofQuestion[] = [
  {
    question: 'Jika NutriGo berhenti hari ini, siapa yang kehilangan pemasukan?',
    answer:
      'Yang pertama kehilangan adalah NutriGo sendiri karena seluruh pendapatannya bergantung pada transaksi di aplikasi. Mitra dapur sehat kehilangan saluran pesanan terjadwal, dan ahli gizi kehilangan sumber pemasukan layanan konsultasi—membuktikan aplikasi adalah pusat aliran uang.',
  },
  {
    question: 'Uang masuk ke rekening NutriGo berasal dari dompet siapa?',
    answer:
      'Berasal langsung dari konsumen yang membayar pesanan menu sehat, paket langganan mingguan, dan keanggotaan NutriGo Plus (diambil komisi serta biaya layanan), ditambah biaya promosi menu unggulan dari mitra dapur.',
  },
  {
    question: 'Nilai yang dibayar diciptakan oleh produk aplikasi atau oleh pihak klien?',
    answer:
      'Nilai diciptakan oleh produk NutriGo sendiri melalui kurasi menu bergizi terverifikasi, rekomendasi personal sesuai target kalori & pantangan, pengaturan langganan otomatis, serta akses langsung ke ahli gizi.',
  },
];

export const PROBLEM_MEASUREMENT_ASPECTS: ProblemAspect[] = [
  {
    aspect: 'Frekuensi',
    hypothesis:
      'Keputusan makan terjadi tiga kali sehari atau lebih. Setiap kali itu pengguna harus memilih antara makanan praktis kurang sehat atau makanan sehat yang butuh waktu.',
    toProve:
      'Seberapa sering responden gagal makan sehat karena tidak sempat atau tidak tahu harus memilih menu apa.',
  },
  {
    aspect: 'Intensitas',
    hypothesis:
      'Bagi orang yang sedang diet, menjaga berat badan, atau punya pantangan, kegagalan menjaga pola makan terasa mengganggu hingga membuat mereka berhenti di tengah jalan.',
    toProve:
      'Apakah responden pernah berhenti dari program makan sehatnya dan seberapa besar dampaknya bagi mereka.',
  },
  {
    aspect: 'Jumlah Orang',
    hypothesis:
      'Masalah dialami luas oleh mahasiswa, pekerja muda, dan pelaku usaha makanan sehat kecil yang kesulitan menjangkau pembeli.',
    toProve:
      'Berapa banyak responden yang benar-benar mengalami masalah ini dalam satu bulan terakhir.',
  },
  {
    aspect: 'Upaya Saat Ini',
    hypothesis:
      'Pengguna menyiasatinya dengan memasak sendiri, menghitung kalori manual, memesan lewat chat ke katering, atau menyerah kembali ke fast food.',
    toProve:
      'Berapa waktu dan uang per minggu yang sudah dikeluarkan serta apakah pernah membayar solusi serupa.',
  },
];

export const INTERVIEW_RULES = [
  'Menanyakan kejadian nyata yang sudah terjadi di masa lalu, bukan pertanyaan pengandaian ("apakah kamu mau pakai?").',
  'Tidak memperkenalkan atau mempromosikan NutriGo sebelum seluruh pertanyaan inti selesai dijawab.',
  'Meminta izin pencatatan dan mendokumentasikan jawaban sesuai kata-kata asli responden.',
  'Mengukur perilaku nyata (waktu & uang yang sudah dikeluarkan), bukan sekadar pernyataan tertarik.',
];

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    no: 1,
    question: 'Ceritain kebiasaan makanmu sehari-hari, terutama kalau lagi sibuk.',
    focus: 'Pola harian & pemicu makan tidak teratur',
  },
  {
    no: 2,
    question:
      'Kapan terakhir kali kamu berusaha makan lebih sehat? Ceritain dari awal sampai akhir, apa yang terjadi?',
    focus: 'Kejadian nyata 1 bulan terakhir & titik berhenti',
  },
  {
    no: 3,
    question:
      'Sekarang kamu pakai cara apa buat makan sehat (masak sendiri, katering, beli di warung, aplikasi pesan antar)?',
    focus: 'Alternatif solusi yang sudah dipakai',
  },
  {
    no: 4,
    question:
      'Kira-kira habis berapa waktu dan uang per minggu untuk itu? Pernah berhenti di tengah jalan? Kenapa?',
    focus: 'Pengorbanan waktu, biaya mingguan & friksi utama',
  },
  {
    no: 5,
    question:
      'Pernah beli atau langganan makanan sehat atau konsultasi gizi? Kalau pernah, bayar berapa dan worth it nggak?',
    focus: 'Bukti kesediaan membayar (willingness to pay)',
  },
  {
    no: 6,
    question: 'Ada temanmu yang mengalami hal serupa dan bisa aku ajak ngobrol?',
    focus: 'Validasi sebaran segmen responden',
  },
];

export const INTERVIEW_RESPONDENTS: InterviewRespondent[] = [
  {
    no: 1,
    code: 'ARMPJ',
    age: 22,
    status: 'Mahasiswa',
    problem:
      'Sering telat makan saat sibuk kuliah dan tugas. Terakhir mencoba makan sehat minggu lalu, tetapi kembali membeli makanan cepat saji.',
    effort:
      'Membeli makanan di warung, sesekali memasak sendiri.',
    weeklySpend: 150000,
    weeklySpendLabel: 'Rp150.000 / minggu',
    dailyTime: '30–60 menit / hari',
    willingness:
      'Tertarik mencoba katering sehat jika harganya terjangkau. Pernah membeli makanan sehat, tetapi merasa harganya cukup mahal.',
    paidBefore: false,
    willingTrial: true,
  },
  {
    no: 2,
    code: 'ARP',
    age: 23,
    status: 'Mahasiswa',
    problem:
      'Sering makan tidak teratur dan memilih makanan instan ketika banyak tugas. Terakhir mencoba mengurangi gorengan dua minggu lalu, tetapi belum konsisten.',
    effort:
      'Membeli makanan di warung dan menggunakan aplikasi pesan antar.',
    weeklySpend: 200000,
    weeklySpendLabel: 'Rp200.000 / minggu',
    dailyTime: '45 menit / hari',
    willingness:
      'Berminat berlangganan makanan sehat jika praktis dan sesuai anggaran mahasiswa.',
    paidBefore: false,
    willingTrial: true,
  },
  {
    no: 3,
    code: 'MNADP',
    age: 22,
    status: 'Pekerja',
    problem:
      'Sering melewatkan sarapan dan makan malam terlalu larut karena pekerjaan. Terakhir mencoba membawa bekal sehat ke tempat kerja.',
    effort:
      'Menyiapkan bekal sendiri dan pernah memesan katering sehat.',
    weeklySpend: 250000,
    weeklySpendLabel: 'Rp250.000 / minggu',
    dailyTime: '1 jam / hari',
    willingness:
      'Pernah membeli katering sehat sekitar Rp30.000 per porsi dan merasa cukup sepadan karena praktis.',
    paidBefore: true,
    willingTrial: true,
  },
  {
    no: 4,
    code: 'AB',
    age: 23,
    status: 'Mahasiswa',
    problem:
      'Kesulitan menjaga pola makan sehat karena jadwal kuliah padat dan sering tergoda makanan cepat saji. Terakhir mencoba memperbanyak sayur bulan lalu.',
    effort:
      'Membeli makanan di warung dan sesekali memasak sendiri.',
    weeklySpend: 175000,
    weeklySpendLabel: 'Rp175.000 / minggu',
    dailyTime: '30 menit / hari',
    willingness:
      'Tertarik mencoba layanan makanan sehat dengan harga terjangkau, tetapi belum pernah berkonsultasi dengan ahli gizi.',
    paidBefore: false,
    willingTrial: false,
  },
  {
    no: 5,
    code: 'R',
    age: 44,
    status: 'Karyawan (Pembanding)',
    problem:
      'Sering mengonsumsi makanan berminyak karena tidak sempat memasak. Terakhir mencoba mengatur menu makan sehat sekitar satu minggu lalu.',
    effort:
      'Memesan makanan melalui aplikasi dan menyiapkan bekal jika sempat.',
    weeklySpend: 300000,
    weeklySpendLabel: 'Rp300.000 / minggu',
    dailyTime: '1 jam / hari',
    willingness:
      'Pernah mencoba makanan sehat berbayar dan bersedia membayar lagi jika rasa, porsi, dan manfaatnya sesuai harapan.',
    paidBefore: true,
    willingTrial: true,
  },
];

export const VALIDATION_CRITERIA: ValidationCriterion[] = [
  {
    indicator: 'Mengalami masalah dalam 1 bulan terakhir',
    thresholdLabel: 'Target min 3 dari 5',
    thresholdValue: 3,
    achievedValue: 5,
    totalSample: 5,
    status: 'LULUS',
    note: 'Seluruh responden mengalami kendala jadwal sibuk, telat makan, atau kesulitan menjaga pola makan sehat.',
  },
  {
    indicator: 'Sudah punya upaya atau mengeluarkan biaya & waktu',
    thresholdLabel: 'Target min 3 dari 5',
    thresholdValue: 3,
    achievedValue: 5,
    totalSample: 5,
    status: 'LULUS',
    note: 'Pengeluaran riil Rp150.000–Rp300.000/minggu dengan alokasi 30–60 menit/hari untuk mengatasinya.',
  },
  {
    indicator: 'Pernah membayar solusi serupa (katering/makanan sehat)',
    thresholdLabel: 'Target min 2 dari 5',
    thresholdValue: 2,
    achievedValue: 2,
    totalSample: 5,
    status: 'LULUS',
    note: 'Responden MNADP (~Rp30.000/porsi) dan R terbukti pernah membayar layanan makanan sehat.',
  },
  {
    indicator: 'Bersedia dihubungi kembali untuk uji coba lanjutan',
    thresholdLabel: 'Target min 2 dari 5',
    thresholdValue: 2,
    achievedValue: 4,
    totalSample: 5,
    status: 'LULUS',
    note: '4 dari 5 responden siap mengikuti uji coba layanan paket sehat praktis berharga transparan.',
  },
];

export const MENU_CATALOG: MenuItem[] = [
  {
    id: 'menu-1',
    name: 'Grilled Chicken Quinoa Bowl',
    kitchen: 'Dapur Sehat Bumi Malang',
    nutritionistName: 'dr. Rania Putri, S.Gz.',
    verifiedDate: 'Diverifikasi 12 Des 2026',
    description:
      'Dada ayam panggang bumbu rempah rendah minyak disajikan dengan quinoa hangat, edamame, jagung bakar, dan saus lemon herb.',
    ingredients: [
      'Dada ayam fillet panggang (140g)',
      'Quinoa tricolor kukus (120g)',
      'Edamame kupas & jagung manis',
      'Tomat ceri, selada romaine & lemon dressing',
    ],
    calories: 460,
    protein: 38,
    carbs: 44,
    fat: 12,
    fiber: 7,
    price: 32000,
    categories: ['Tinggi Protein', 'Bebas Gluten'],
    allergens: [],
    illustrationVariant: 'chicken-quinoa',
    recommendedFor: ['Tambah Massa Otot', 'Jaga Berat Badan'],
    rating: 4.9,
    reviewCount: 128,
  },
  {
    id: 'menu-2',
    name: 'Pepes Ikan Dori & Nasi Merah',
    kitchen: 'Katering FitMalang',
    nutritionistName: 'Nadia Kusuma, S.Gz.',
    verifiedDate: 'Diverifikasi 10 Des 2026',
    description:
      'Ikan dori kukus daun pisang beraroma kemangi dan kunyit tanpa santan, dipadukan nasi merah pulen dan tumis buncis bawang putih.',
    ingredients: [
      'Fillet ikan dori segar (135g)',
      'Bumbu kuning kemangi, serai & tomat',
      'Nasi merah organik (130g)',
      'Tumis buncis & wortel kukus',
    ],
    calories: 410,
    protein: 32,
    carbs: 46,
    fat: 10,
    fiber: 6,
    price: 28000,
    categories: ['Tinggi Protein', 'Bebas Gluten'],
    allergens: ['Seafood'],
    illustrationVariant: 'pepes-dori',
    recommendedFor: ['Turunkan Berat Badan', 'Jaga Berat Badan'],
    rating: 4.8,
    reviewCount: 94,
  },
  {
    id: 'menu-3',
    name: 'Tempe Steak & Roasted Veggies',
    kitchen: 'GreenPlate Studio',
    nutritionistName: 'dr. Rania Putri, S.Gz.',
    verifiedDate: 'Diverifikasi 11 Des 2026',
    description:
      'Steak tempe panggang saus lada hitam berbasis kaldu jamur, ditemani ubi madu panggang, brokoli, dan taburan wijen sangrai.',
    ingredients: [
      'Tempe kedelai non-GMO panggang (150g)',
      'Ubi madu & brokoli panggang',
      'Paprika merah & buncis',
      'Saus lada hitam & saus kacang ringan',
    ],
    calories: 390,
    protein: 24,
    carbs: 40,
    fat: 14,
    fiber: 9,
    price: 25000,
    categories: ['Vegetarian', 'Bebas Gluten'],
    allergens: ['Kacang'],
    illustrationVariant: 'tempe-steak',
    recommendedFor: ['Turunkan Berat Badan', 'Jaga Berat Badan'],
    rating: 4.7,
    reviewCount: 76,
  },
  {
    id: 'menu-4',
    name: 'Salmon Teriyaki Shirataki',
    kitchen: 'Dapur Sehat Bumi Malang',
    nutritionistName: 'Nadia Kusuma, S.Gz.',
    verifiedDate: 'Diverifikasi 14 Des 2026',
    description:
      'Fillet salmon panggang pan-seared dengan glaze teriyaki rendah gula, disajikan bersama nasi shirataki dan bok choy kukus.',
    ingredients: [
      'Fillet salmon Norwegia (115g)',
      'Nasi shirataki konjak rendah kalori (150g)',
      'Baby bok choy & jamur shiitake',
      'Saus teriyaki bebas gula rafinasi',
    ],
    calories: 430,
    protein: 34,
    carbs: 18,
    fat: 22,
    fiber: 5,
    price: 38000,
    categories: ['Tinggi Protein', 'Rendah Karbo'],
    allergens: ['Seafood'],
    illustrationVariant: 'salmon-shirataki',
    recommendedFor: ['Turunkan Berat Badan', 'Tambah Massa Otot'],
    rating: 4.9,
    reviewCount: 142,
  },
  {
    id: 'menu-5',
    name: 'Beef Bulgogi Low-Calorie Bowl',
    kitchen: 'Katering FitMalang',
    nutritionistName: 'dr. Rania Putri, S.Gz.',
    verifiedDate: 'Diverifikasi 09 Des 2026',
    description:
      'Irisan daging sapi sirloin tanpa lemak marinasi bulgogi pir alami, dilengkapi nasi merah, telur rebus setengah matang, dan kimchi segar.',
    ingredients: [
      'Sirloin sapi tanpa lemak (130g)',
      'Nasi merah pulen (130g)',
      '1 butir telur omega rebus & bayam rebus',
      'Kimchi sawi putih & wijen',
    ],
    calories: 485,
    protein: 36,
    carbs: 48,
    fat: 15,
    fiber: 5,
    price: 35000,
    categories: ['Tinggi Protein'],
    allergens: ['Gluten'],
    illustrationVariant: 'beef-bulgogi',
    recommendedFor: ['Tambah Massa Otot', 'Jaga Berat Badan'],
    rating: 4.8,
    reviewCount: 110,
  },
  {
    id: 'menu-6',
    name: 'Gado-Gado Quinoa Almond',
    kitchen: 'GreenPlate Studio',
    nutritionistName: 'Nadia Kusuma, S.Gz.',
    verifiedDate: 'Diverifikasi 13 Des 2026',
    description:
      'Interpretasi modern gado-gado segar dengan sayuran rebus renyah, tahu panggang, quinoa, dan saus almond sangrai rendah gula.',
    ingredients: [
      'Bayam, kacang panjang, tauge & labu siam',
      'Tahu putih panggang & telur rebus',
      'Quinoa kukus (80g)',
      'Bumbu saus almond-kacang panggang non-goreng',
    ],
    calories: 370,
    protein: 18,
    carbs: 36,
    fat: 16,
    fiber: 10,
    price: 26000,
    categories: ['Vegetarian', 'Bebas Gluten'],
    allergens: ['Kacang'],
    illustrationVariant: 'gado-quinoa',
    recommendedFor: ['Turunkan Berat Badan', 'Jaga Berat Badan'],
    rating: 4.8,
    reviewCount: 83,
  },
  {
    id: 'menu-7',
    name: 'Egg White Omelette & Avocado Toast',
    kitchen: 'Kafe Nutrisi Ijen',
    nutritionistName: 'dr. Rania Putri, S.Gz.',
    verifiedDate: 'Diverifikasi 11 Des 2026',
    description:
      'Omelet putih telur lembut isi bayam dan keju cottage rendah lemak, disajikan dengan roti gandum panggang dan alpukat segar.',
    ingredients: [
      'Putih telur omega (4 butir) & bayam muda',
      'Keju cottage rendah lemak (30g)',
      'Roti gandum utuh panggang (1 potong)',
      'Alpukat segar & lada hitam',
    ],
    calories: 340,
    protein: 25,
    carbs: 24,
    fat: 16,
    fiber: 7,
    price: 27000,
    categories: ['Rendah Karbo', 'Vegetarian'],
    allergens: ['Gluten', 'Susu/Laktosa'],
    illustrationVariant: 'omelette-avocado',
    recommendedFor: ['Turunkan Berat Badan'],
    rating: 4.6,
    reviewCount: 59,
  },
  {
    id: 'menu-8',
    name: 'Ayam Sambal Matah & Cauliflower Rice',
    kitchen: 'Dapur Sehat Bumi Malang',
    nutritionistName: 'Nadia Kusuma, S.Gz.',
    verifiedDate: 'Diverifikasi 14 Des 2026',
    description:
      'Suwiran ayam panggang tanpa kulit dengan sambal matah minyak zaitun dingin dan nasi kembang kol gurih untuk kontrol karbohidrat.',
    ingredients: [
      'Dada ayam panggang suwir (145g)',
      'Cauliflower rice tumis kaldu (160g)',
      'Sambal matah serai, bawang merah & olive oil',
      'Timun jepang & selada segar',
    ],
    calories: 355,
    protein: 35,
    carbs: 14,
    fat: 15,
    fiber: 6,
    price: 30000,
    categories: ['Tinggi Protein', 'Rendah Karbo', 'Bebas Gluten'],
    allergens: [],
    illustrationVariant: 'sambal-matah',
    recommendedFor: ['Turunkan Berat Badan', 'Tambah Massa Otot'],
    rating: 4.9,
    reviewCount: 135,
  },
];

export function formatRupiah(value: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  })
    .format(value)
    .replace(/\s+/g, '');
}
