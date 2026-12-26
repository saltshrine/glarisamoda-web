export interface CatalogItem {
  id: string;
  category: "Sandals" | "Heels" | "Flat";
  image: string;
  shopeeUrl: string;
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
  whatsappNumber: "6282111577793",
  stats: {
    igFollowers: "1M",
    shopeeFollowers: "227,3RB",
    rating: "4.8 (79,2RB Penilaian)",
    chatPerformance: "96% (Hitungan Jam)",
    joined: "9 Tahun Lalu",
  },
};

const SHOP = "https://shopee.co.id/glarisamoda.id";

const CATALOG_IMAGES: {
  category: CatalogItem["category"];
  images: string[];
}[] = [
  {
    category: "Sandals",
    images: [
      "/assets/sepatu/BIXY-00050.jpg",
      "/assets/sepatu/BIXY-03316.jpg",
      "/assets/sepatu/BIXY-03317.jpg",
      "/assets/sepatu/BIXY-03318.jpg",
      "/assets/sepatu/BIXY-03319.jpg",
      "/assets/sepatu/BIXY-03320.jpg",
    ],
  },
  {
    category: "Heels",
    images: [
      "/assets/sepatu/BIXY-03241.jpg",
      "/assets/sepatu/BIXY-03242.jpg",
      "/assets/sepatu/BIXY-03265.jpg",
      "/assets/sepatu/BIXY-03267.jpg",
    ],
  },
  {
    category: "Flat",
    images: [
      "/assets/sepatu/BIXY-00022.jpg",
      "/assets/sepatu/BIXY-00028.jpg",
      "/assets/sepatu/BIXY-00042.jpg",
      "/assets/sepatu/BIXY-00044.jpg",
    ],
  },
];

export const PRODUCTS: CatalogItem[] = CATALOG_IMAGES.flatMap(
  ({ category, images }) =>
    images.map((image) => ({
      id: image.slice(image.lastIndexOf("/") + 1).replace(/\.jpg$/, ""),
      category,
      image,
      shopeeUrl: SHOP,
    })),
);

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