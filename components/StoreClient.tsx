"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Plus, ShieldCheck, Clock, BadgeCheck, ArrowRight, Star } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import type { CatalogItem, Voucher } from "@/data/glarisamoda";

export default function StoreClient({
  products,
  vouchers,
  testimonials,
  instagramPosts,
  faqs,
  storeInfo,
}: {
  products: CatalogItem[];
  vouchers: Voucher[];
  testimonials: { name: string; role: string; quote: string }[];
  instagramPosts: { id: string; caption: string; image: string }[];
  faqs: { q: string; a: string }[];
  storeInfo: any;
}) {
  const motionRootRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isCatalogExpanded, setIsCatalogExpanded] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [heroSlide, setHeroSlide] = useState<number>(0);

  const heroSlides = [
    {
      image: "/assets/hero/BIXY-03258.jpg",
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
      const matchQuery = item.category
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());
      return matchCat && matchQuery;
    });
  }, [products, selectedCategory, searchQuery]);

  const showExploreMore =
    selectedCategory === "All" && filteredProducts.length > 4;
  const visibleProducts =
    showExploreMore && !isCatalogExpanded
      ? filteredProducts.slice(0, 4)
      : filteredProducts;

  useEffect(() => {
    const root = motionRootRef.current;
    if (
      !root ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const observedElements = new WeakSet<Element>();
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-motion-visible", "true");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );

    const prepare = (container: ParentNode) => {
      const elements = Array.from(
        container.querySelectorAll<HTMLElement>('[data-motion="reveal"]'),
      );
      if (
        container instanceof HTMLElement &&
        container.matches('[data-motion="reveal"]')
      ) {
        elements.unshift(container);
      }

      elements.forEach((element) => {
        if (observedElements.has(element)) return;
        observedElements.add(element);

        const bounds = element.getBoundingClientRect();
        if (bounds.top < window.innerHeight * 0.92 && bounds.bottom > 0) {
          window.requestAnimationFrame(() => {
            element.setAttribute("data-motion-visible", "true");
          });
        } else {
          observer.observe(element);
        }
      });
    };

    root.setAttribute("data-motion-ready", "true");
    prepare(root);

    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) prepare(node);
        });
      });
    });
    mutationObserver.observe(root, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <div ref={motionRootRef} className="min-h-screen flex flex-col">
      {/* NAVBAR */}
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      {/* 1. HERO BANNER */}
      <section className="relative h-screen min-h-[640px] w-full overflow-hidden bg-[#EAE6DF]">
        <img
          src={heroSlides[heroSlide].image}
          alt="Glarisamoda Editorial"
          className="absolute inset-0 w-full h-full object-cover object-[50%_58%] transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/45 via-black/15 to-black/75" />

        <div className="relative z-10 max-w-[1440px] mx-auto h-full px-6 md:px-12 pb-12 md:pb-16 flex flex-col md:flex-row md:items-end justify-end md:justify-between gap-8">
          <div
            className="max-w-xl text-white"
            data-motion="reveal"
            data-motion-origin="left"
          >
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
          <div className="flex items-center gap-3" data-motion-stagger>
            {heroSlides.map((slide, idx) => (
              <button
                key={idx}
                onClick={() => setHeroSlide(idx)}
                data-motion="reveal"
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
      <section
        className="border-b border-[#E5E2DC] bg-[#FAF9F6]"
        data-motion="reveal"
      >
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
        data-motion="reveal"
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
        <div
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4"
          data-motion="reveal"
          data-motion-origin="left"
        >
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight">
            Explore Collections
          </h2>
          <p className="text-sm text-[#6E6B66]">
            Pilih siluet favoritmu untuk setiap kesempatan
          </p>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
          data-motion-stagger
        >
          {[
            {
              title: "Sandals",
              desc: "Siluet sandal minimalis untuk menemani langkah harian.",
              img: "/assets/jepit.jpg",
            },
            {
              title: "Heels",
              desc: "Siluet feminin yang elegan untuk berbagai kesempatan.",
              img: "/assets/heels.jpg",
            },
            {
              title: "Flat",
              desc: "Siluet flat yang ringan untuk tampilan sehari-hari.",
              img: "/assets/flat.jpg",
            },
          ].map((col) => (
            <div
              key={col.title}
              data-motion="reveal"
              data-pressable
              onClick={() => {
                setSelectedCategory(col.title);
                document
                  .getElementById("catalog")
                  ?.scrollIntoView({
                    behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                      .matches
                      ? "auto"
                      : "smooth",
                  });
              }}
              className="group relative h-[500px] overflow-hidden cursor-pointer bg-[#EFECE8]"
            >
              <img
                src={col.img}
                alt={col.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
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
          <div className="text-center max-w-xl mx-auto mb-10" data-motion="reveal">
            <h2 className="font-serif text-4xl md:text-5xl tracking-tight mb-3">
              Crafted with Intention
            </h2>
            <p className="text-sm text-[#6E6B66] leading-relaxed">
              Koleksi produk unggulan handmade dengan bantalan empuk, ringan, dan
              presisi.
            </p>
          </div>

          {/* Filter Kategori */}
          <div
            className="flex flex-wrap items-center justify-center gap-6 mb-12 text-xs uppercase tracking-[0.16em]"
            data-motion="reveal"
          >
            {["All", "Sandals", "Heels", "Flat"].map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setIsCatalogExpanded(false);
                }}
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

          {/* Galeri foto editorial minimalis VERIN */}
          <div className="relative">
            <div
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6"
              data-motion-stagger
            >
              {visibleProducts.map((product) => (
                <div
                  key={product.id}
                  data-motion="reveal"
                  className="group relative aspect-[4/5] overflow-hidden bg-[#EFECE8]"
                >
                  <a
                    href={product.shopeeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block h-full w-full"
                  >
                    <img
                      src={product.image}
                      alt={product.category}
                      className="h-full w-full object-cover transition duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                    />
                  </a>
                  <a
                    href={product.shopeeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="absolute bottom-3 inset-x-3 translate-y-2 bg-[#141414] py-2.5 text-center text-[11px] uppercase tracking-[0.16em] text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    Beli di Shopee
                  </a>
                </div>
              ))}
            </div>
            {showExploreMore && !isCatalogExpanded && (
              <div className="absolute inset-x-0 bottom-0 flex h-32 items-end justify-center bg-gradient-to-t from-[#FAF9F6] via-[#FAF9F6]/90 to-transparent pb-4">
                <button
                  type="button"
                  onClick={() => setIsCatalogExpanded(true)}
                  aria-expanded={false}
                  className="inline-flex items-center gap-2 bg-[#141414] px-6 py-3 text-xs uppercase tracking-[0.16em] text-white transition hover:bg-[#3A3937]"
                >
                  Explore More <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
          {showExploreMore && isCatalogExpanded && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setIsCatalogExpanded(false)}
                aria-expanded={true}
                className="border border-[#141414] px-6 py-3 text-xs uppercase tracking-[0.16em] text-[#141414] transition hover:bg-[#141414] hover:text-white"
              >
                Show Less
              </button>
            </div>
          )}

          {/* Info Voucher Shopee Mall */}
          <div className="mt-20 pt-14 border-t border-[#E5E2DC]">
            <div
              className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-2"
              data-motion="reveal"
            >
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

            <div
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
              data-motion-stagger
            >
              {vouchers.map((v) => (
                <div
                  key={v.id}
                  data-motion="reveal"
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
        <div className="text-center max-w-xl mx-auto mb-14" data-motion="reveal">
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight mb-3">
            The Glarisamoda Experience
          </h2>
          <p className="text-sm text-[#6E6B66]">
            Komitmen kenyamanan dan jaminan kualitas resmi untuk setiap
            pelanggan.
          </p>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          data-motion-stagger
        >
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
                data-motion="reveal"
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
      <section
        className="bg-[#FAF9F6] border-y border-[#E5E2DC] py-20 md:py-24"
        data-motion="reveal"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#6E6B66] mb-2">
              79.200+ Ulasan & Kolaborasi Kreator
            </p>
            <h2 className="font-serif text-3xl md:text-5xl tracking-tight">
              Loved by Our Community
            </h2>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            data-motion-stagger
          >
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                data-motion="reveal"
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
        <div
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4"
          data-motion="reveal"
          data-motion-origin="left"
        >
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

        <div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3"
          data-motion-stagger
        >
          {instagramPosts.map((post) => (
            <a
              key={post.id}
              data-motion="reveal"
              href={storeInfo.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square bg-[#EFECE8] overflow-hidden"
            >
              <img
                src={post.image}
                alt={post.caption}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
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
        <div className="mb-10" data-motion="reveal" data-motion-origin="left">
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight mb-2">
            FAQs
          </h2>
          <p className="text-sm text-[#6E6B66]">
            Pertanyaan yang paling sering diajukan seputar pemesanan, ukuran, dan
            garansi.
          </p>
        </div>

        <div className="border-t border-[#E5E2DC]" data-motion-stagger>
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              data-motion="reveal"
              className="border-b border-[#E5E2DC]"
            >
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
      <section
        className="bg-[#EFECE8] border-t border-[#E5E2DC] py-20 md:py-24 px-6 text-center"
        data-motion="reveal"
      >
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