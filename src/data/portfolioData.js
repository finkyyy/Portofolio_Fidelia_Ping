// Data lokal portofolio Fidelia Ping.
// Semua konten publik dibaca dari file ini. Tidak perlu Supabase untuk ditampilkan.
// TODO (Fidelia): ganti path gambar project di /public/projects dengan screenshot asli.

export const SITE = {
  name: "Fidelia Ping",
  shortName: "Fidel",
  role: "Full Stack Developer",
  status: "Informatics Student at Universitas Teknologi Digital Indonesia (UTDI)",
  tagline:
    "Designing responsive user interfaces and building a backend architecture that is reliable, efficient, and ready for future expansion.",
  url: "https://finkyyy.com",
  github: "https://github.com/finkyyy",
};

export const SOCIALS = {
  github: SITE.github,
  linkedin:
    "https://www.linkedin.com/in/fidelia-ping-ab0804387?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  instagram: "https://www.instagram.com/__iampinkyyy?evlk=ZWJpZW5xOHJ4eWVn",
  whatsapp: "https://wa.me/6281239578357",
  email: "mailto:pingfidelia@gmail.com",
  tiktok:
    "https://www.tiktok.com/@pinowkyy?_r=1&_t=ZS-9BjFdwIOYk6",
};

// CV disimpan lokal di /public/cv agar tombol tetap bekerja meski link Kommodo
// tidak lagi tersedia. Link asli disimpan di `Link`.
export const CV = {
  Title: "Fidelia Ping — Full Stack Developer CV",
  Img: "/cv/fidelia-ping-cv.jpg",
  Link: "https://kommodo.ai/i/MCUlNmfnydOgglNo2iJ2",
};

export const PROJECTS = [
  {
    id: 1,
    slug: "docuflow",
    Title: "DocuFlow",
    Description:
      "DocuFlow adalah platform web produktivitas berbasis cloud yang dirancang untuk membantu siapa saja mengolah, mengompres, mengonversi, dan membagikan dokumen digital (seperti PDF dan gambar) secara praktis langsung dari browser.",
    Img: "/projects/docuflow.png",
    Link: "https://docu-flow-sooty.vercel.app",
    Github: "https://github.com/finkyyy/DocuFlow",
    TechStack: [
      "Cloud Web App",
      "PDF & Image Processing",
      "Compression & Conversion",
      "Vercel Deployment",
    ],
    Features: [
      "Cloud Web App",
      "PDF & Image Processing",
      "Compression & Conversion",
      "Vercel Deployment",
    ],
  },
  {
    id: 2,
    slug: "kotak-misteri-keputusan",
    Title: "Kotak Misteri Keputusan",
    Description:
      "Web app interaktif untuk membantu kamu yang overthinking atau susah ambil keputusan (decidophobia), dikemas dengan sensasi seru ala kotak misteri / gacha.",
    Img: "/projects/keputusan-misteri.png",
    Link: "https://kotak-misteri-keputusan.netlify.app/",
    Github: "https://github.com/finkyyy/keputusan_misteri",
    TechStack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Interactive Gacha UI",
      "Netlify Deployment",
    ],
    Features: [
      "HTML",
      "CSS",
      "JavaScript",
      "Interactive Gacha UI",
      "Netlify Deployment",
    ],
  },
  {
    id: 3,
    slug: "inventory-kitchen",
    Title: "Inventory Kitchen",
    Description:
      "Website sederhana untuk mencatat dan mengelola stok bahan-bahan dapur (seperti bumbu, protein, bahan susu, dll). Cocok dipakai untuk dapur rumahan, katering kecil, atau restoran yang ingin tahu bahan apa saja yang tersedia dan berapa jumlahnya, tanpa perlu mencatat manual di kertas.",
    Img: "/projects/inventory-kitchen.png",
    Link: "http://inventaris-dapur.rf.gd/PRAKTIK/tampilan.php",
    Github: "https://github.com/finkyyy/Inventory-Kitchen",
    TechStack: ["PHP", "MySQL", "CRUD Inventory Management"],
    Features: ["PHP", "MySQL", "CRUD Inventory Management"],
  },
  {
    id: 4,
    slug: "pengaduan-fasilitas-kampus",
    Title: "Pengaduan Fasilitas Kampus",
    Description:
      "Sistem pelaporan kerusakan fasilitas kampus berbasis Sistem Terdistribusi. Proyek ini memisahkan layanan penerima pesan (Producer) dan pemroses pesan (Consumer) menggunakan Redis Message Broker untuk menjamin data laporan tetap aman dan antarmuka pengguna tetap responsif (Non-blocking) meskipun server sedang sibuk.",
    Img: "/projects/pengaduan-kampus.png",
    Link: "",
    Github: "https://github.com/finkyyy/Pengaduan-Fasilitas-Kampus",
    TechStack: [
      "Distributed System",
      "Producer Consumer Architecture",
      "Redis Message Broker",
      "Nonblocking Processing",
    ],
    Features: [
      "Distributed System",
      "Producer Consumer Architecture",
      "Redis Message Broker",
      "Nonblocking Processing",
    ],
  },
  {
    id: 5,
    slug: "kampusfind",
    Title: "KampusFind",
    Description:
      "Lost & Found + Nebeng Kampus platform web untuk mahasiswa dalam satu kampus. Temukan barang hilang, laporkan barang ditemukan, atau cari/tawarkan tumpangan pulang-pergi kuliah. Semua data diperbarui real time.",
    Img: "/projects/kampusfind.png",
    Link: "https://kampusfound.netlify.app",
    Github: "https://github.com/ilham168/kampusfind",
    TechStack: [
      "Web Application",
      "Real Time Data",
      "Lost & Found System",
      "Campus Ride Sharing",
      "Netlify Deployment",
    ],
    Features: [
      "Web Application",
      "Real Time Data",
      "Lost & Found System",
      "Campus Ride Sharing",
      "Netlify Deployment",
    ],
  },
  {
    id: 6,
    slug: "edge-convert",
    Title: "Edge Convert",
    Description:
      "Aplikasi web serverless Konverter Mata Uang & Suhu berbasis Cloudflare Workers. Seluruh logika backend dan tampilan (HTML/CSS/JavaScript) berada dalam satu file, src/index.js. Browser hanya mengirim permintaan ke endpoint API; semua perhitungan dilakukan di Worker.",
    Img: "/projects/edge-convert.svg",
    Link: "https://edge-convert.pingfidelia.workers.dev/",
    Github: "https://github.com/finkyyy/edge-convert",
    TechStack: [
      "Cloudflare Workers",
      "Serverless Edge Computing",
      "HTML",
      "CSS",
      "JavaScript",
      "REST API",
    ],
    Features: [
      "Konversi mata uang secara real time di sisi Worker",
      "Konversi suhu (Celsius, Fahrenheit, Kelvin)",
      "Backend dan frontend dalam satu file src/index.js",
      "Perhitungan dilakukan di server, browser hanya mengirim permintaan API",
      "Info lokasi edge, waktu server, dan round-trip request",
      "Tampilan responsif dengan nuansa musim dingin",
    ],
  },
];

// Gambar sertifikat disimpan lokal di /public/certificates agar tetap tampil
// meskipun link berbagi Kommodo tidak lagi tersedia. Link asli disimpan di `Link`.
export const CERTIFICATES = [
  {
    id: 1,
    Title: "PESONA UTDI 2024",
    Img: "/certificates/pesona-utdi-2024.jpg",
    Link: "https://kommodo.ai/i/T8G8qJMkSKel0UaIeXZE",
  },
  {
    id: 2,
    Title: "Webinar Your Value, Your Future",
    Img: "/certificates/webinar-your-value-your-future.jpg",
    Link: "https://kommodo.ai/i/zN6ubET17EGG6EC3r8rI",
  },
  {
    id: 3,
    Title: "Kuliah Umum: Engineering the Digital World",
    Img: "/certificates/kuliah-umum-engineering-the-digital-world.jpg",
    Link: "https://kommodo.ai/i/3WZg5o6L3X6LyvkFZT2W",
  },
];

export const TECH_STACKS = [
  { icon: null, language: "PHP" },
  { icon: null, language: "Laravel" },
  { icon: null, language: "MySQL" },
  { icon: "html.svg", language: "HTML" },
  { icon: "css.svg", language: "CSS" },
  { icon: "javascript.svg", language: "JavaScript" },
  { icon: "tailwind.svg", language: "Tailwind CSS" },
  { icon: null, language: "PWA" },
  { icon: null, language: "UI/UX Design" },
  { icon: null, language: "AWS" },
  { icon: null, language: "Apache Hadoop" },
  { icon: null, language: "Delta Lake" },
];

export const SKILL_CATEGORIES = [
  {
    title: "Backend & Database",
    items: ["PHP", "Laravel", "MySQL"],
    description:
      "Logika server, manajemen transaksi, perancangan database relasional, migrasi, seeder, dan optimasi query.",
  },
  {
    title: "Frontend & Web Apps",
    items: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "PWA"],
    description:
      "Antarmuka responsif dan intuitif, komponen yang konsisten, serta aplikasi web yang nyaman dipakai di berbagai perangkat.",
  },
  {
    title: "Cloud & Data Engineering",
    items: ["AWS (EC2, S3, VPC, RDS)", "Apache Hadoop", "Delta Lake"],
    description:
      "Infrastruktur cloud, penyimpanan objek, jaringan, database terkelola, dan pemrosesan data skala besar.",
  },
  {
    title: "AI & Machine Learning Integration",
    items: ["Data Processing", "AI Integration"],
    description:
      "Pemrosesan data dan integrasi kecerdasan buatan untuk menghasilkan solusi praktis yang berdampak nyata.",
  },
];

export const ORGANIZATIONS = [
  {
    role: "Student Staff",
    name: "Pelayanan Sirkulasi Perpustakaan UTDI",
    description:
      "Mendukung layanan peminjaman, pengembalian, dan pengelolaan koleksi perpustakaan.",
  },
  {
    role: "Divisi Networking",
    name: "HIMAFORKA UTDI",
    description:
      "Terlibat dalam koordinasi dan kegiatan jejaring organisasi mahasiswa.",
    Img: "/organizations/himaforka.jpg",
  },
  {
    role: "Staff Partner, Penyaluran, dan Kemitraan",
    name: "PERMIKOMNAS Wilayah VIII Yogyakarta",
    description:
      "Berperan dalam penyaluran program dan pengelolaan kemitraan wilayah.",
    Img: "/organizations/permikomnas.jpg",
  },
];
