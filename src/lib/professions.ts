export interface RoleModel {
  name: string;
  image: string;
}

export interface Profession {
  slug: string;
  name: string;
  shortTitle: string;
  mbti: string;
  traits: [string, string, string, string];
  summary: string;
  description: string;
  examples: string[];
  subjects: string[];
  roleModels: RoleModel[];
  firstSteps: string[];
  icon: string;
}

export const PROFESSIONS: Profession[] = [
  {
    slug: "ahli-robotik-dan-komputer",
    name: "Ahli Robotik & Komputer",
    shortTitle: "Profesi Ahli Robotik & Komputer",
    mbti: "INTP",
    traits: ["I", "N", "T", "P"],
    summary:
      "Cocok untuk siswa yang suka memecahkan masalah, penasaran dengan cara kerja mesin, dan tertarik membuat robot, game, atau aplikasi.",
    description:
      "Kamu punya cara berpikir yang analitis dan senang mencari tahu \"kenapa\" dan \"bagaimana\" sesuatu bekerja. Bidang robotik dan komputer mengajakmu merancang mesin pintar, menulis program, serta membangun teknologi yang membantu banyak orang dalam kehidupan sehari-hari.",
    examples: [
      "Pembuat robot",
      "Pembuat game",
      "Programmer komputer",
      "Teknisi komputer",
      "Ahli IT",
    ],
    subjects: ["Matematika", "Komputer"],
    roleModels: [
      { name: "Marc Raibert", image: "/tokoh/marc-raibert.jpeg" },
      {
        name: "Dr. Eng. Eniya Listiani Dewi",
        image: "/tokoh/dr-eng-eniya-listiani-dewi.png",
      },
      { name: "Alan Turing", image: "/tokoh/alan-turing.jpeg" },
    ],
    firstSteps: [
      "Berlatih logika lewat teka-teki matematika atau game strategi.",
      "Coba membuat proyek sederhana menggunakan pemrograman visual seperti Scratch.",
      "Ikuti ekstrakurikuler robotika, komputer, atau klub sains di sekolah.",
    ],
    icon: "🤖",
  },
  {
    slug: "penemu-dan-ilmuwan",
    name: "Penemu & Ilmuwan",
    shortTitle: "Profesi Penemu & Ilmuwan",
    mbti: "INTJ",
    traits: ["I", "N", "T", "J"],
    summary:
      "Cocok untuk siswa yang penuh rasa ingin tahu, senang bereksperimen, dan ingin menemukan pengetahuan, alat, atau obat baru.",
    description:
      "Kamu suka bertanya, mencoba, dan mencari bukti dari hal-hal di sekitarmu. Penemu dan ilmuwan meneliti alam serta teknologi untuk menghasilkan temuan yang membuat hidup manusia lebih sehat, aman, dan mudah.",
    examples: [
      "Ilmuwan sains",
      "Peneliti",
      "Penemu alat",
      "Ahli IPA",
      "Dosen atau guru sains",
    ],
    subjects: ["IPA", "Matematika"],
    roleModels: [
      { name: "Albert Einstein", image: "/tokoh/albert-einstein.jpeg" },
      { name: "Marie Curie", image: "/tokoh/marie-curie.jpeg" },
      { name: "Dr. Jonas Salk", image: "/tokoh/dr-jonas-salk.jpeg" },
    ],
    firstSteps: [
      "Catat pertanyaan menarik yang muncul saat belajar IPA atau mengamati sekitar.",
      "Lakukan eksperimen sederhana yang aman bersama guru atau orang tua.",
      "Rajin membaca buku sains populer atau menonton dokumenter eksperimen.",
    ],
    icon: "🔬",
  },
  {
    slug: "arsitek-dan-pembangun",
    name: "Arsitek & Pembangun",
    shortTitle: "Profesi Arsitek & Pembangun",
    mbti: "ISTP",
    traits: ["I", "S", "T", "P"],
    summary:
      "Cocok untuk siswa yang jago membayangkan bentuk ruang, teliti menghitung, dan senang merancang rumah, jembatan, atau gedung.",
    description:
      "Kamu punya kemampuan mengubah ide di kepala menjadi bangunan nyata. Arsitek dan pembangun memadukan perhitungan yang teliti dengan keindahan desain agar rumah, sekolah, jembatan, dan ruang publik berdiri kuat serta nyaman dipakai.",
    examples: [
      "Arsitek",
      "Insinyur bangunan",
      "Tukang ahli",
      "Perencana bangunan",
      "Desainer konstruksi",
    ],
    subjects: ["Matematika", "Seni Budaya"],
    roleModels: [
      { name: "Zaha Hadid", image: "/tokoh/zaha-hadid.jpeg" },
      { name: "Ridwan Kamil", image: "/tokoh/ridwan-kamil.jpeg" },
      { name: "Gustave Eiffel", image: "/tokoh/gustave-eiffel.jpeg" },
    ],
    firstSteps: [
      "Berlatih menggambar sketsa rumah, kamar, atau taman impianmu.",
      "Perkuat pemahaman geometri, ukuran, dan skala di pelajaran Matematika.",
      "Rakit model bangunan memakai balok susun, kardus, atau stik es krim.",
    ],
    icon: "🏗️",
  },
  {
    slug: "dokter-dan-tenaga-medis",
    name: "Dokter & Tenaga Medis",
    shortTitle: "Profesi Dokter & Tenaga Medis",
    mbti: "ESFJ",
    traits: ["E", "S", "F", "J"],
    summary:
      "Cocok untuk siswa yang peduli pada sesama, senang menolong, dan ingin merawat serta menyembuhkan orang yang sedang sakit.",
    description:
      "Kamu memiliki kepedulian tinggi saat melihat orang lain sakit atau membutuhkan pertolongan. Dokter dan tenaga medis berperan merawat pasien, menjaga kesehatan masyarakat, dan memberi harapan bagi banyak keluarga setiap hari.",
    examples: [
      "Dokter",
      "Perawat",
      "Bidan",
      "Petugas kesehatan",
      "Relawan medis",
    ],
    subjects: ["IPA", "PJOK", "Biologi", "Kesehatan"],
    roleModels: [
      { name: "Dr. Terawan", image: "/tokoh/dr-terawan.jpeg" },
      { name: "Dr. Ben Carson", image: "/tokoh/dr-ben-carson.jpeg" },
      {
        name: "Dr. Elizabeth Blackwell",
        image: "/tokoh/dr-elizabeth-blackwell.jpeg",
      },
    ],
    firstSteps: [
      "Pelajari cara kerja tubuh manusia dan kebiasaan hidup sehat sejak dini.",
      "Ikuti kegiatan UKS, Dokter Kecil, atau Palang Merah Remaja (PMR) di sekolah.",
      "Biasakan teliti, tenang, dan empati saat membantu teman yang terluka ringan.",
    ],
    icon: "👨‍⚕️",
  },
  {
    slug: "psikolog-dan-konselor",
    name: "Psikolog & Konselor",
    shortTitle: "Profesi Psikolog & Konselor",
    mbti: "INFJ",
    traits: ["I", "N", "F", "J"],
    summary:
      "Cocok untuk siswa yang tenang, sabar, pandai mendengarkan, dan senang memberi semangat kepada teman yang sedang sedih atau bingung.",
    description:
      "Kamu mampu membuat orang lain merasa didengarkan dan tidak sendirian. Psikolog dan konselor membantu anak, remaja, maupun orang dewasa memahami perasaan mereka, mengatasi masalah, dan menemukan rasa tenang kembali.",
    examples: [
      "Psikolog",
      "Konselor sekolah",
      "Guru BK",
      "Pendamping anak",
      "Pekerja sosial",
    ],
    subjects: ["IPS", "Bahasa Indonesia", "PPKn"],
    roleModels: [
      {
        name: "Seto Mulyadi (Kak Seto)",
        image: "/tokoh/seto-mulyadi-kak-seto.jpeg",
      },
      { name: "Viktor Frankl", image: "/tokoh/viktor-frankl.jpeg" },
      { name: "Carl Jung", image: "/tokoh/carl-jung.jpg" },
    ],
    firstSteps: [
      "Latih kebiasaan mendengarkan teman tanpa langsung menghakimi.",
      "Belajar mengenali dan menamai perasaan sendiri lewat jurnal harian.",
      "Ikuti kegiatan sosial atau kelompok pendamping sebaya di sekolah.",
    ],
    icon: "🧠",
  },
  {
    slug: "penulis-dan-pembuat-cerita",
    name: "Penulis & Pembuat Cerita",
    shortTitle: "Profesi Penulis & Pembuat Cerita",
    mbti: "INFP",
    traits: ["I", "N", "F", "P"],
    summary:
      "Cocok untuk siswa yang punya imajinasi luas, gemar membaca, dan suka menuangkan ide menjadi cerita, komik, atau naskah.",
    description:
      "Ide-ide di kepalamu bisa dirangkai menjadi kisah seru yang membuat pembaca tertawa, terharu, atau berani bermimpi. Penulis dan pembuat cerita berkarya melalui buku, komik, skenario film, hingga tulisan jurnalistik.",
    examples: [
      "Penulis buku cerita",
      "Penulis komik",
      "Penulis cerita anak",
      "Penulis film",
      "Jurnalis",
    ],
    subjects: ["Bahasa Indonesia", "Seni Budaya", "Sastra"],
    roleModels: [
      { name: "JK Rowling", image: "/tokoh/jk-rowling.jpeg" },
      { name: "Andrea Hirata", image: "/tokoh/andrea-hirata.jpeg" },
      { name: "George Lucas", image: "/tokoh/george-lucas.jpeg" },
      { name: "Mario Vargas Llosa", image: "/tokoh/mario-vargas-llosa.jpg" },
    ],
    firstSteps: [
      "Biasakan membaca beragam jenis buku, dari dongeng hingga novel remaja.",
      "Sisihkan waktu menulis cerita pendek, puisi, atau catatan harian secara rutin.",
      "Kirim tulisan ke majalah dinding sekolah atau lomba literasi.",
    ],
    icon: "✍️",
  },
  {
    slug: "seniman-dan-desainer",
    name: "Seniman & Desainer",
    shortTitle: "Profesi Seniman & Desainer",
    mbti: "ISFP",
    traits: ["I", "S", "F", "P"],
    summary:
      "Cocok untuk siswa yang peka terhadap keindahan, suka menggambar dan mewarnai, serta mengekspresikan ide lewat karya visual.",
    description:
      "Kamu bisa melihat keindahan dari hal-hal sederhana di sekitarmu. Seniman dan desainer menciptakan lukisan, ilustrasi, poster, produk, hingga karya kerajinan yang memberi warna dan makna bagi banyak orang.",
    examples: [
      "Pelukis",
      "Desainer gambar",
      "Ilustrator",
      "Pembuat poster",
      "Perajin seni",
    ],
    subjects: ["Seni Budaya"],
    roleModels: [
      { name: "Raden Saleh", image: "/tokoh/raden-saleh.jpg" },
      { name: "Affandi", image: "/tokoh/affandi.jpeg" },
      { name: "Nyoman Nuarta", image: "/tokoh/nyoman-nuarta.jpeg" },
    ],
    firstSteps: [
      "Simpan buku sketsa khusus untuk mengumpulkan latihan gambarmu.",
      "Eksplorasi berbagai media: pensil warna, cat air, kolase, atau desain digital.",
      "Ikuti pameran seni sekolah atau lomba menggambar dan poster.",
    ],
    icon: "🎨",
  },
  {
    slug: "aktor-dan-penghibur",
    name: "Aktor & Penghibur",
    shortTitle: "Profesi Aktor & Penghibur",
    mbti: "ESFP",
    traits: ["E", "S", "F", "P"],
    summary:
      "Cocok untuk siswa yang berani tampil, ekspresif, dan senang menghibur orang lain lewat peran, panggung, atau acara.",
    description:
      "Kamu menikmati suasana ramai dan bisa membuat orang lain tertawa, tersenyum, atau terharu lewat ekspresi serta peran yang dimainkan. Aktor dan penghibur berkarya di panggung teater, film, televisi, maupun media digital.",
    examples: [
      "Aktor film",
      "Pemeran teater",
      "Pengisi acara",
      "Komedian",
      "Presenter",
    ],
    subjects: ["Teater", "Bahasa"],
    roleModels: [
      { name: "Reza Rahadian", image: "/tokoh/reza-rahadian.jpg" },
      { name: "Raffi Ahmad", image: "/tokoh/raffi-ahmad.jpg" },
      { name: "Christine Hakim", image: "/tokoh/christine-hakim.jpeg" },
    ],
    firstSteps: [
      "Berlatih membaca dialog dengan intonasi dan ekspresi yang jelas.",
      "Ikuti ekstrakurikuler drama, teater, paduan suara, atau MC acara sekolah.",
      "Bangun rasa percaya diri dengan rutin tampil di depan kelas.",
    ],
    icon: "🎭",
  },
  {
    slug: "pemimpin-dan-manajer",
    name: "Pemimpin (CEO) & Manajer",
    shortTitle: "Profesi Pemimpin (CEO) & Manajer",
    mbti: "ENTJ",
    traits: ["E", "N", "T", "J"],
    summary:
      "Cocok untuk siswa yang berani mengambil keputusan, suka mengatur rencana, dan mampu mengajak teman bekerja sama dalam tim.",
    description:
      "Kamu senang melihat sebuah rencana berjalan rapi dan berani memandu teman-teman menuju tujuan bersama. Pemimpin dan manajer bertugas mengambil keputusan, membagi peran secara adil, dan menjaga semangat tim.",
    examples: [
      "Pemimpin tim",
      "Manajer",
      "Ketua organisasi",
      "Kepala proyek",
      "Direktur perusahaan",
    ],
    subjects: ["Organisasi", "IPS"],
    roleModels: [
      { name: "Bill Gates", image: "/tokoh/bill-gates.jpeg" },
      { name: "Elon Musk", image: "/tokoh/elon-musk.jpg" },
      { name: "Nadiem Makarim", image: "/tokoh/nadiem-makarim.jpg" },
    ],
    firstSteps: [
      "Ambil peran aktif di kerja kelompok, ketua kelas, pramuka, atau OSIS.",
      "Belajar membuat jadwal sederhana dan membagi tugas secara adil.",
      "Biasakan menerima masukan dari anggota tim sebelum mengambil keputusan.",
    ],
    icon: "👔",
  },
  {
    slug: "pengusaha-dan-pedagang",
    name: "Pengusaha & Pedagang",
    shortTitle: "Profesi Pengusaha & Pedagang",
    mbti: "ESTP",
    traits: ["E", "S", "T", "P"],
    summary:
      "Cocok untuk siswa yang berani mencoba hal baru, pandai melihat peluang, dan tertarik membangun usaha sendiri.",
    description:
      "Kamu tidak mudah menyerah dan selalu mencari cara agar sesuatu bisa berjalan lebih baik. Pengusaha dan pedagang menciptakan produk atau layanan yang dibutuhkan masyarakat sekaligus membuka lapangan kerja bagi orang lain.",
    examples: [
      "Pemilik usaha",
      "Pedagang",
      "Wirausaha",
      "Pembuat produk",
      "Pengelola bisnis",
    ],
    subjects: ["Matematika", "IPS"],
    roleModels: [
      { name: "Jack Ma", image: "/tokoh/jack-ma.jpg" },
      { name: "Warren Buffett", image: "/tokoh/warren-buffett.jpeg" },
      { name: "Bob Sadino", image: "/tokoh/bob-sadino.jpg" },
    ],
    firstSteps: [
      "Belajar menabung dan mencatat uang saku masuk serta keluar.",
      "Ikuti kegiatan bazar sekolah atau proyek kewirausahaan sederhana.",
      "Amati masalah sehari-hari di sekitar dan pikirkan produk yang bisa membantu.",
    ],
    icon: "💼",
  },
  {
    slug: "polisi-tni-dan-penegak-hukum",
    name: "Polisi, TNI & Penegak Hukum",
    shortTitle: "Profesi Polisi, TNI & Penegak Hukum",
    mbti: "ISTJ",
    traits: ["I", "S", "T", "J"],
    summary:
      "Cocok untuk siswa yang disiplin, berani, bertanggung jawab, dan ingin menjaga ketertiban serta melindungi orang lain.",
    description:
      "Kamu menghargai aturan, keadilan, dan memiliki rasa tanggung jawab yang kuat. Polisi, TNI, dan penegak hukum berperan menjaga keamanan, melindungi warga, serta menegakkan hukum agar lingkungan tetap aman dan damai.",
    examples: [
      "Polisi",
      "Tentara (TNI)",
      "Penjaga keamanan",
      "Petugas hukum",
      "Aparat negara",
    ],
    subjects: ["PJOK", "PPKn"],
    roleModels: [
      { name: "Eliot Ness", image: "/tokoh/eliot-ness.jpeg" },
      { name: "Alexander the Great", image: "/tokoh/alexander-the-great.jpeg" },
      {
        name: "Jenderal Hoegeng Iman Santoso",
        image: "/tokoh/jenderal-hoegeng-iman-santoso.jpg",
      },
    ],
    firstSteps: [
      "Jaga kebugaran fisik lewat olahraga teratur dan pola hidup sehat.",
      "Latih kedisiplinan waktu dan kejujuran dalam menaati aturan sekolah.",
      "Ikuti ekstrakurikuler Paskibra, Pramuka, atau bela diri.",
    ],
    icon: "👮",
  },
  {
    slug: "diplomat-dan-juru-bicara",
    name: "Diplomat & Juru Bicara",
    shortTitle: "Profesi Diplomat & Juru Bicara",
    mbti: "ENFJ",
    traits: ["E", "N", "F", "J"],
    summary:
      "Cocok untuk siswa yang pandai berbicara, mampu menyatukan banyak orang, dan tertarik pada komunikasi serta kerja sama.",
    description:
      "Kamu mampu menyampaikan pendapat dengan jelas sekaligus mendengarkan sudut pandang orang lain. Diplomat dan juru bicara menjembatani komunikasi antar kelompok, lembaga, hingga negara demi tercapainya saling pengertian dan kerja sama.",
    examples: [
      "Diplomat",
      "Juru bicara",
      "Pembawa acara",
      "Duta",
      "Negosiator",
    ],
    subjects: ["Bahasa Indonesia", "Bahasa Inggris", "PPKn", "IPS"],
    roleModels: [
      { name: "Najwa Shihab", image: "/tokoh/najwa-shihab.jpg" },
      { name: "Angelina Jolie", image: "/tokoh/angelina-jolie.jpg" },
    ],
    firstSteps: [
      "Berlatih berbicara di depan umum lewat pidato, presentasi, atau debat.",
      "Tingkatkan kemampuan Bahasa Indonesia dan mulai kuasai bahasa asing.",
      "Ikuti berita positif dan pelajari budaya dari berbagai daerah serta negara.",
    ],
    icon: "🎤",
  },
];

export function getProfessionBySlug(slug: string): Profession | undefined {
  return PROFESSIONS.find((p) => p.slug === slug);
}

export function getProfessionByName(name: string): Profession | undefined {
  return PROFESSIONS.find((p) => p.name.toLowerCase() === name.trim().toLowerCase());
}

export function getRelatedProfessions(current: Profession, limit = 3): Profession[] {
  return PROFESSIONS.filter((p) => p.slug !== current.slug)
    .map((candidate) => {
      const sharedTraits = candidate.traits.filter((t) =>
        current.traits.includes(t)
      ).length;
      const sharedSubjects = candidate.subjects.filter((s) =>
        current.subjects.includes(s)
      ).length;
      return { candidate, score: sharedTraits * 2 + sharedSubjects };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.candidate);
}
