import Link from "next/link";
import { STORE_INFO } from "@/data/glarisamoda";

export default function Footer() {
  return (
    <footer
      className="bg-[#0F0F0F] text-white mt-auto"
      data-motion="reveal"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Kolom 1: Navigasi */}
        <div className="space-y-2.5 text-xs text-white/75">
          <p className="text-white uppercase tracking-[0.18em] mb-4 font-medium">
            Navigasi
          </p>
          <p>
            <Link href="/" className="hover:text-white transition">
              Home
            </Link>
          </p>
          <p>
            <Link href="/about" className="hover:text-white transition">
              About
            </Link>
          </p>
          <p>
            <Link href="/#collections" className="hover:text-white transition">
              Collections
            </Link>
          </p>
          <p>
            <Link href="/#faqs" className="hover:text-white transition">
              FAQs
            </Link>
          </p>
        </div>

        {/* Kolom 2: Where to Buy */}
        <div className="space-y-2.5 text-xs text-white/75">
          <p className="text-white uppercase tracking-[0.18em] mb-4 font-medium">
            Where to Buy
          </p>
          <p>
            <a
              href={STORE_INFO.shopeeUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              Shopee Mall Official (glarisamoda.id)
            </a>
          </p>
          <p>
            <a
              href={STORE_INFO.linktreeUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              Linktree Glarisamoda
            </a>
          </p>
        </div>

        {/* Kolom 3: Social */}
        <div className="space-y-2.5 text-xs text-white/75">
          <p className="text-white uppercase tracking-[0.18em] mb-4 font-medium">
            Social
          </p>
          <p>
            <a
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              Instagram (@glarisamoda)
            </a>
          </p>
          <p>
            <a
              href={STORE_INFO.threadsUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              Threads (@glarisamoda)
            </a>
          </p>
        </div>

        {/* Kolom 4: Kontak / WhatsApp */}
        <div className="space-y-3 text-xs text-white/75">
          <p className="text-white uppercase tracking-[0.18em] mb-4 font-medium">
            Kontak & Layanan
          </p>
          <p className="leading-relaxed">
            Fast Order 24 Hours & konsultasi ukuran sepatu handmade bersama
            admin kami.
          </p>
          <a
            href={`https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
              "Halo Glarisamoda, saya ingin bertanya seputar koleksi sepatu."
            )}`}
            target="_blank"
            rel="noreferrer"
            className="inline-block border border-white/40 text-white px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] hover:bg-white hover:text-[#0F0F0F] transition"
          >
            Chat WhatsApp Admin
          </a>
        </div>
      </div>

     <div className="border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-white/45 gap-2">
          <p>© 2026 GLARISAMODA Handmade Shoes. All rights reserved.</p>
          <p>Garansi Sampai 30 Hari • Shopee Mall Official Store</p>
        </div>
      </div>
    </footer>
  );
}