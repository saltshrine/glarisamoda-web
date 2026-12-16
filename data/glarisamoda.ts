export interface Product {
  id: string;
  name: string;
  category: "Sandal & Slides" | "Heels" | "Sepatu Flat";
  price: number;
  tag?: string;
  image: string;
  shopeeUrl: string;
  description: string;
  colors: { name: string; hex: string }[];
  sizes: number[];
}

export interface Voucher {
  id: string;
  title: string;
  subtitle: string;
  minSpend: number;
  discountType: "percent" | "flat";
  discountValue: number;
  maxDiscount?: number;
  status: string;
}

export const STORE_INFO = {
  name: "GLARISAMODA",
  tagline: "Stepping Up Your Style",
  subTagline: "nyaman & ringan untuk langkah kakimu",
  shopeeUrl: "https://shopee.co.id/glarisamoda.id",
  instagramUrl: "https://instagram.com/glarisamoda",
  threadsUrl: "https://threads.net/@glarisamoda",
  linktreeUrl: "https://linktr.ee/glarisamoda",
  whatsappNumber: "6281234567890", // Ganti dengan nomor WA admin Glarisamoda
  stats: {
    igFollowers: "1M",
    shopeeFollowers: "227,2RB",
    rating: "4.8 (79,2RB Penilaian)",
    chatPerformance: "96% (Hitungan Jam)",
    joined: "9 Tahun Lalu",
  },
};

export const VOUCHERS: Voucher[] = [
  {
    id: "V50_A",
    title: "Diskon 50%",
    subtitle: "Min. Blj Rp20RB s.d. Rp10RB",
    minSpend: 20000,
    discountType: "percent",
    discountValue: 50,
    maxDiscount: 10000,
    status: "Terpakai 99%",
  },
  {
    id: "V50_B",
    title: "Diskon 50%",
    subtitle: "Min. Blj Rp20RB s.d. Rp10RB",
    minSpend: 20000,
    discountType: "percent",
    discountValue: 50,
    maxDiscount: 10000,
    status: "Terpakai 34%",
  },
  {
    id: "V5RB",
    title: "Diskon Rp5RB",
    subtitle: "Min. Blj Rp100RB",
    minSpend: 100000,
    discountType: "flat",
    discountValue: 5000,
    status: "Hingga 31.12.2026",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "elorae-sandal",
    name: "Elorae Sandal",
    category: "Sandal & Slides",
    price: 129000,
    tag: "Featured on IG",
    image: "/assets/jepit.jpg",
    shopeeUrl: "https://shopee.co.id/glarisamoda.id", // Ganti dengan link produk spesifik di Shopee
    description:
      "Simple but chic. Sandal handmade dengan aksen gold-tone toe ring dan bantalan empuk yang ringan untuk aktivitas seharian.",
    colors: [
      { name: "Noir Black", hex: "#181818" },
      { name: "Warm Sand", hex: "#D6C5B3" },
    ],
    sizes: [36, 37, 38, 39, 40],
  },
  {
    id: "clara-mary-jane",
    name: "Clara Woven Mary Jane",
    category: "Sepatu Flat",
    price: 149000,
    tag: "Best Seller",
    image: "/assets/flat.jpg",
    shopeeUrl: "https://shopee.co.id/glarisamoda.id", // Ganti dengan link produk spesifik di Shopee
    description:
      "Flat shoes anyaman lembut dengan double-strap klasik yang fleksibel mengikuti bentuk kaki tanpa membuat lecet.",
    colors: [
      { name: "Onyx Woven", hex: "#1E1E1E" },
      { name: "Blush Nude", hex: "#DEC2B8" },
    ],
    sizes: [36, 37, 38, 39, 40],
  },
  {
    id: "sora-square-heels",
    name: "Sora Square-Toe Heels",
    category: "Heels",
    price: 159000,
    tag: "New Arrival",
    image: "/assets/heels.jpg",
    shopeeUrl: "https://shopee.co.id/glarisamoda.id", // Ganti dengan link produk spesifik di Shopee
    description:
      "Block heels 4 cm dengan siluet ujung kotak modern dan insole double-foam untuk kenyamanan ekstra.",
    colors: [
      { name: "Espresso", hex: "#4A3525" },
      { name: "Ivory Cream", hex: "#F2EDE4" },
    ],
    sizes: [36, 37, 38, 39, 40],
  },
  {
    id: "mina-ballet-flats",
    name: "Mina Soft Ballet Flats",
    category: "Sepatu Flat",
    price: 135000,
    image: "/assets/flat.jpg",
    shopeeUrl: "https://shopee.co.id/glarisamoda.id", // Ganti dengan link produk spesifik di Shopee
    description:
      "Sepatu flat ultra-ringan dengan karet elastis lembut dan sol anti-slip untuk mobilitas harian.",
    colors: [
      { name: "Taupe", hex: "#9E8E82" },
      { name: "Charcoal", hex: "#2B2B2B" },
    ],
    sizes: [36, 37, 38, 39, 40],
  },
  {
    id: "nala-strappy-mules",
    name: "Nala Strappy Mules",
    category: "Sandal & Slides",
    price: 139000,
    image: "/assets/jepit.jpg",
    shopeeUrl: "https://shopee.co.id/glarisamoda.id", // Ganti dengan link produk spesifik di Shopee
    description:
      "Sandal selop silang berbahan kulit sintetis premium yang lembut, mudah dipadukan untuk gaya kasual maupun semi-formal.",
    colors: [
      { name: "Mocha", hex: "#7C5E49" },
      { name: "Off White", hex: "#F7F5F0" },
    ],
    sizes: [36, 37, 38, 39, 40],
  },
];

export const TESTIMONIALS = [
  {
    name: "Nadia Putri",
    role: "Verified Buyer • Shopee Mall (Elorae Sandal)",
    quote:
      "Bantalannya beneran empuk banget dipakai jalan seharian di mall nggak bikin kaki pegal atau lecet. Modelnya clean dan masuk ke semua outfit.",
  },
  {
    name: "Creator & Style Muse",
    role: "Instagram Community Highlight",
    quote:
      "Salah satu brand sepatu lokal handmade favorit! Jahitannya rapi, ringan di kaki, dan pengiriman fast order-nya cepat sampai.",
  },
  {
    name: "Rania Maharani",
    role: "Verified Buyer • Shopee Mall (Clara Mary Jane)",
    quote:
      "Sudah repeat order keempat kalinya di Glarisamoda. Kualitasnya konsisten banget sejak dulu, solnya nggak licin dan warnanya estetik.",
  },
];

export const INSTAGRAM_POSTS = [
  {
    id: "ig-1",
    caption: "Elorae Sandal — simple but chic untuk langkah harianmu.",
    image: "/assets/jepit.jpg",
  },
  {
    id: "ig-2",
    caption: "Woven Mary Jane Flats dalam nuansa hitam dan blush nude.",
    image: "/assets/flat.jpg",
  },
  {
    id: "ig-3",
    caption: "Detail pengerjaan handmade oleh pengrajin lokal berpengalaman.",
    image: "/assets/heels.jpg",
  },
  {
    id: "ig-4",
    caption: "Minimalist heels yang nyaman dipakai dari pagi sampai malam.",
    image: "/assets/heels.jpg",
  },
  {
    id: "ig-5",
    caption: "Padu padan neutral tones bersama koleksi Glarisamoda.",
    image: "/assets/flat.jpg",
  },
  {
    id: "ig-6",
    caption: "Stepping Up Your Style — nyaman & ringan di setiap langkah.",
    image: "/assets/jepit.jpg",
  },
];

export const FAQS = [
  {
    q: "Apakah produk Glarisamoda bergaransi?",
    a: "Ya, setiap pembelian sepatu handmade Glarisamoda dilindungi Garansi sampai 30 hari untuk cacat produksi maupun tukar ukuran (syarat & ketentuan berlaku).",
  },
  {
    q: "Berapa lama proses pengiriman pesanan?",
    a: "Kami melayani Fast Order 24 hours. Pesanan yang terkonfirmasi sebelum pukul 15.00 WIB akan diproses dan dikirim di hari yang sama.",
  },
  {
    q: "Bagaimana cara memilih ukuran yang pas untuk kaki lebar?",
    a: "Tersedia ukuran 36 hingga 40. Untuk tipe kaki lebar atau punggung kaki tinggi, kami menyarankan naik 1 ukuran (upsize) dari ukuran normal Anda.",
  },
  {
    q: "Bagaimana cara memesan sepatu Glarisamoda?",
    a: "Klik tombol Beli di Shopee pada produk pilihanmu untuk transaksi aman di Shopee Mall glarisamoda.id, atau klik Tanya via WhatsApp untuk konsultasi ukuran terlebih dahulu.",
  },
];