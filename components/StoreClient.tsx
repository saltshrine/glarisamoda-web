"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Plus, ShieldCheck, Clock, BadgeCheck, ArrowRight, Star } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import type { Product, Voucher } from "@/data/glarisamoda";

export default function StoreClient({
  products,
  vouchers,
  testimonials,
  instagramPosts,
  faqs,
  storeInfo,
}: {
  products: Product[];
  vouchers: Voucher[];
  testimonials: { name: string; role: string; quote: string }[];
  instagramPosts: { id: string; caption: string; image: string }[];
  faqs: { q: string; a: string }[];
  storeInfo: any;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [heroSlide, setHeroSlide] = useState<number>(0);

  const heroSlides = [
    {
      image: "/assets/heels.jpg",
      titleLine1: "Stepping Up",
      titleLine2: "Your Style",
      subtitle:
        "Nyaman & ringan untuk langkah kakimu — koleksi sepatu handmade dengan bantalan empuk dan garansi sampai 30 hari.",
    },
    {
      image: "/assets/jepit.jpg",
      titleLine1: "Elorae Sandal,",
      titleLine2: "Simple & Chic",
      subtitle:
        "Siluet timeless yang mudah dipadukan untuk aktivitas harian hingga acara spesial.",
    },
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const matchCat =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchQuery =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchQuery;
    });
  }, [products, selectedCategory, searchQuery]);

  const formatRupiah = (num: number) => "Rp " + num.toLocaleString("id-ID");

  const getWhatsAppProductUrl = (productName: string) => {
    const text = `Halo Glarisamoda, saya tertarik dengan produk *${productName}*. Boleh tanya detail ukuran dan warnanya?`;
    return `https://wa.me/${storeInfo.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* NAVBAR */}
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      {/* 1. HERO BANNER */}
      <section className="relative h-screen min-h-[640px] w-full overflow-hidden bg-[#EAE6DF]">
        <img
          src={heroSlides[heroSlide].image}
          alt="Glarisamoda Editorial"
          className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/45 via-black/15 to-black/75" />

        <div className="relative z-10 max-w-[1440px] mx-auto h-full px-6 md:px-12 pb-12 md:pb-16 flex flex-col md:flex-row md:items-end justify-end md:justify-between gap-8">
          <div className="max-w-xl text-white">
            <p className="text-[11px] uppercase tracking-[0.25em] text-white/85 mb-3">
              Handmade Shoes • Garansi Sampai 30 Hari
            </p>
            <h1 className="font-serif text-5xl md:text-7xl leading-[1.03] tracking-tight mb-4">
              {heroSlides[heroSlide].titleLine1}
              <br />
              {heroSlides[heroSlide].titleLine2}
            </h1>
            <p className="text-sm md:text-base text-white/90 leading-relaxed mb-7 max-w-md">
              {heroSlides[heroSlide].subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={storeInfo.shopeeUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-white text-[#141414] px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#FAF9F6] transition"
              >
                Belanja Sekarang
              </a>
              <a
                href="#collections"
                className="border border-white/85 text-white px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-medium hover:bg-white hover:text-[#141414] transition"
              >
                Lihat Koleksi
              </a>
            </div>
          </div>

          {/* 2 Thumbnail Switcher */}
          <div className="flex items-center gap-3">
            {heroSlides.map((slide, idx) => (
              <button
                key={idx}
                onClick={() => setHeroSlide(idx)}
                className={`relative w-32 h-20 md:w-40 md:h-24 overflow-hidden border transition ${
                  heroSlide === idx
                    ? "border-white scale-105"
                    : "border-white/40 opacity-75 hover:opacity-100"
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.titleLine1}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. BRAND STATS BAR */}
      <section className="border-b border-[#E5E2DC] bg-[#FAF9F6]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-4 flex flex-wrap items-center justify-center md:justify-between gap-4 text-xs uppercase tracking-[0.18em] text-[#141414]">
          <span>Bergabung {storeInfo.stats.joined}</span>
          <span className="hidden sm:inline text-[#C8C4BC]">•</span>
          <span>{storeInfo.stats.igFollowers} IG Followers</span>
          <span className="hidden sm:inline text-[#C8C4BC]">•</span>
          <span>{storeInfo.stats.shopeeFollowers} Shopee Followers</span>
          <span className="hidden sm:inline text-[#C8C4BC]">•</span>
          <span>{storeInfo.stats.rating}</span>
        </div>
      </section>

      {/* 3. ABOUT TEASER */}
      <section
        id="story"
        className="max-w-3xl mx-auto px-6 py-20 md:py-24 text-center"
      >
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#6E6B66] mb-3">
          Our Philosophy
        </p>
        <h2 className="font-serif text-3xl md:text-5xl tracking-tight mb-5">
          Stepping Up Your Style
        </h2>
        <p className="text-sm md:text-base text-[#6E6B66] leading-relaxed mb-8">
          Selama lebih dari 9 tahun, Glarisamoda menghadirkan sepatu wanita
          handmade yang mengutamakan kelembutan bahan, bobot ringan, dan desain
          timeless. Setiap pasang dikerjakan dengan ketelitian tinggi agar
          tetap nyaman menemani langkah aktifmu dari pagi hingga malam.
        </p>
        <Link
          href="/about"
          className="inline-flex items-center gap-2 border-b border-[#141414] pb-1 text-xs uppercase tracking-[0.18em] font-medium hover:opacity-60 transition"
        >
          Baca Cerita Kami <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </section>

      {/* 4. EXPLORE COLLECTIONS */}
      <section
        id="collections"
        className="max-w-[1440px] mx-auto w-full px-6 md:px-12 pb-20 md:pb-28"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight">
            Explore Collections
          </h2>
          <p className="text-sm text-[#6E6B66]">
            Pilih siluet favoritmu untuk setiap kesempatan
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              title: "Sandal & Slides",
              desc: "Sandal jepit, strappy mules, dan Elorae sandal dengan bantalan empuk untuk langkah harian.",
              img: "/assets/jepit.jpg",
            },
            {
              title: "Heels",
              desc: "Siluet feminin dan stabil dengan tinggi hak ergonomis untuk acara formal maupun kasual.",
              img: "/assets/heels.jpg",
            },
            {
              title: "Sepatu Flat",
              desc: "Mary Jane anyaman dan ballet flats ultra-ringan yang dirancang bebas lecet.",
              img: "/assets/flat.jpg",
            },
          ].map((col) => (
            <div
              key={col.title}
              onClick={() => {
                setSelectedCategory(col.title);
                document
                  .getElementById("catalog")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group relative h-[500px] overflow-hidden cursor-pointer bg-[#EFECE8]"
            >
              <img
                src={col.img}
                alt={col.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

              <div className="absolute top-5 right-5 w-10 h-10 bg-white text-[#141414] flex items-center justify-center group-hover:bg-[#141414] group-hover:text-white transition">
                <Plus className="w-4 h-4" />
              </div>

              <div className="absolute bottom-8 inset-x-8 text-center text-white">
                <h3 className="font-serif text-3xl mb-2">{col.title}</h3>
                <p className="text-xs text-white/80 leading-relaxed max-w-xs mx-auto">
                  {col.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CRAFTED WITH INTENTION (ETALASE VERIN MINIMALIST + VOUCHER SHOPEE MALL) */}
      <section
        id="catalog"
        className="bg-[#FAF9F6] border-y border-[#E5E2DC] py-20 md:py-28"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="font-serif text-4xl md:text-5xl tracking-tight mb-3">
              Crafted with Intention
            </h2>
            <p className="text-sm text-[#6E6B66] leading-relaxed">
              Koleksi produk unggulan handmade dengan bantalan empuk, ringan, dan
              presisi.
            </p>
          </div>

          {/* Filter Kategori */}
          <div className="flex flex-wrap items-center justify-center gap-6 mb-12 text-xs uppercase tracking-[0.16em]">
            {["All", "Sandal & Slides", "Heels", "Sepatu Flat"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`pb-1.5 border-b transition ${
                  selectedCategory === cat
                    ? "border-[#141414] text-[#141414] font-medium"
                    : "border-transparent text-[#6E6B66] hover:text-[#141414]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid Kartu Produk — Gaya Editorial Minimalis VERIN */}
          {/* Grid Kartu Produk — Ultra Clean VERIN */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="group flex flex-col">
                <div className="relative aspect-[4/5] bg-[#EFECE8] overflow-hidden mb-4">
                  <a
                    href={product.shopeeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block w-full h-full"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  </a>

                  {product.tag && (
                    <span className="absolute top-3 left-3 bg-white/95 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-[#141414]">
                      {product.tag}
                    </span>
                  )}

                  <a
                    href={product.shopeeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="absolute bottom-3 inset-x-3 bg-[#141414] text-white text-center py-2.5 text-[11px] uppercase tracking-[0.16em] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition"
                  >
                    Beli di Shopee
                  </a>
                </div>

                <div className="text-center">
                  <h3 className="text-sm font-medium text-[#141414]">
                    {product.name}
                  </h3>
                  <p className="text-xs text-[#6E6B66] mt-1">
                    {formatRupiah(product.price)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Info Voucher Shopee Mall */}
          <div className="mt-20 pt-14 border-t border-[#E5E2DC]">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-2">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#6E6B66]">
                  Shopee Mall Official Store
                </p>
                <h3 className="font-serif text-2xl">
                  Voucher Belanja Glarisamoda
                </h3>
              </div>
              <a
                href={storeInfo.shopeeUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs uppercase tracking-[0.15em] underline underline-offset-4 hover:opacity-70"
              >
                Klaim & Checkout di Shopee Mall →
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {vouchers.map((v) => (
                <div
                  key={v.id}
                  className="bg-white border border-[#E5E2DC] p-5 flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.15em] text-[#6E6B66]">
                      {v.status}
                    </span>
                    <h4 className="font-serif text-2xl mt-0.5">{v.title}</h4>
                    <p className="text-xs text-[#6E6B66] mt-1">{v.subtitle}</p>
                  </div>
                  <a
                    href={storeInfo.shopeeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] bg-[#141414] text-white hover:bg-black/80 transition shrink-0"
                  >
                    Pakai di Shopee
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. THE GLARISAMODA EXPERIENCE */}
      <section
        id="experience"
        className="max-w-[1440px] mx-auto w-full px-6 md:px-12 py-20 md:py-28"
      >
        <div className="text-center max-w-xl mx-auto mb-14">
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight mb-3">
            The Glarisamoda Experience
          </h2>
          <p className="text-sm text-[#6E6B66]">
            Komitmen kenyamanan dan jaminan kualitas resmi untuk setiap
            pelanggan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: ShieldCheck,
              title: "Garansi 30 Hari",
              desc: "Perlindungan garansi hingga 30 hari untuk kenyamanan dan ketenangan saat berbelanja sepatu handmade.",
            },
            {
              icon: Clock,
              title: "Fast Order 24 Jam",
              desc: "Pemrosesan dan pengiriman pesanan dalam 24 jam dengan performa layanan pelanggan 96%.",
            },
            {
              icon: BadgeCheck,
              title: "Official Store ORI",
              desc: "100% produk asli Glarisamoda Official Store terverifikasi di Shopee Mall dengan rating 4.8★.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-[#EFECE8] px-8 py-14 text-center flex flex-col items-center"
              >
                <Icon className="w-8 h-8 stroke-[1.2] mb-6 text-[#141414]" />
                <h3 className="font-serif text-2xl mb-3">{item.title}</h3>
                <p className="text-xs text-[#6E6B66] leading-relaxed max-w-xs">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="bg-[#FAF9F6] border-y border-[#E5E2DC] py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#6E6B66] mb-2">
              79.200+ Ulasan & Kolaborasi Kreator
            </p>
            <h2 className="font-serif text-3xl md:text-5xl tracking-tight">
              Loved by Our Community
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E5E2DC] p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 text-[#141414] mb-4">
                    {[...Array(5)].map((_, sIdx) => (
                      <Star key={sIdx} className="w-3.5 h-3.5 fill-[#141414]" />
                    ))}
                  </div>
                  <p className="text-sm text-[#141414] leading-relaxed italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#F0EDE6]">
                  <p className="text-xs font-medium uppercase tracking-[0.12em]">
                    {t.name}
                  </p>
                  <p className="text-[11px] text-[#6E6B66] mt-0.5">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. INSTAGRAM FEED */}
      <section className="max-w-[1440px] mx-auto w-full px-6 md:px-12 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#6E6B66] mb-2">
              @glarisamoda • 1M Followers
            </p>
            <h2 className="font-serif text-4xl md:text-5xl tracking-tight">
              On Instagram
            </h2>
          </div>
          <a
            href={storeInfo.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border border-[#141414] px-6 py-3 text-xs uppercase tracking-[0.16em] hover:bg-[#141414] hover:text-white transition"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
            Follow @glarisamoda
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {instagramPosts.map((post) => (
            <a
              key={post.id}
              href={storeInfo.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square bg-[#EFECE8] overflow-hidden"
            >
              <img
                src={post.image}
                alt={post.caption}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition p-4 flex items-end">
                <p className="text-[11px] text-white leading-snug line-clamp-3">
                  {post.caption}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 9. FAQs */}
      <section
        id="faqs"
        className="max-w-[1440px] mx-auto w-full px-6 md:px-12 pb-24"
      >
        <div className="mb-10">
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight mb-2">
            FAQs
          </h2>
          <p className="text-sm text-[#6E6B66]">
            Pertanyaan yang paling sering diajukan seputar pemesanan, ukuran, dan
            garansi.
          </p>
        </div>

        <div className="border-t border-[#E5E2DC]">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border-b border-[#E5E2DC]">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full py-6 flex items-center justify-between text-left text-base md:text-lg font-normal hover:opacity-70 transition"
              >
                <span>{faq.q}</span>
                <span className="text-xl font-light ml-4">
                  {openFaq === idx ? "−" : "+"}
                </span>
              </button>
              {openFaq === idx && (
                <p className="pb-6 text-sm text-[#6E6B66] max-w-3xl leading-relaxed">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 10. FINAL CTA BANNER */}
      <section className="bg-[#EFECE8] border-t border-[#E5E2DC] py-20 md:py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#6E6B66] mb-3">
            Handmade Footwear for Everyday Comfort
          </p>
          <h2 className="font-serif text-4xl md:text-6xl tracking-tight mb-6">
            Temukan langkah nyamanmu
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={storeInfo.shopeeUrl}
              target="_blank"
              rel="noreferrer"
              className="bg-[#141414] text-white px-8 py-4 text-xs uppercase tracking-[0.18em] font-medium hover:bg-black/80 transition"
            >
              Belanja di Shopee Mall
            </a>
            <a
              href={`https://wa.me/${storeInfo.whatsappNumber}?text=${encodeURIComponent(
                "Halo Glarisamoda! Saya ingin konsultasi ukuran & koleksi sepatu."
              )}`}
              target="_blank"
              rel="noreferrer"
              className="border border-[#141414] text-[#141414] px-8 py-4 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#141414] hover:text-white transition"
            >
              Tanya via WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}