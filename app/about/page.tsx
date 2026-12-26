import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { STORE_INFO } from "@/data/glarisamoda";

export const metadata = {
  title: "About Us — GLARISAMODA Handmade Shoes",
  description:
    "Cerita perjalanan 9 tahun Glarisamoda menghadirkan sepatu wanita handmade yang nyaman & ringan.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141414]">
      <Navbar solidInitial />

      <main className="pt-20">
        {/* Header Editorial */}
        <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-20 md:py-28">
          <div
            className="max-w-3xl"
            data-motion="reveal"
            data-motion-css="reveal"
            data-motion-origin="left"
          >
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#6E6B66] mb-4">
              Our Story • Est. 9 Years Ago
            </p>
            <h1 className="font-serif text-5xl md:text-7xl leading-[1.05] tracking-tight mb-6">
              Crafted by Hand,
              <br />
              Made for Every Step.
            </h1>
            <p className="text-base md:text-lg text-[#6E6B66] leading-relaxed">
              Berawal dari keyakinan bahwa sepatu yang indah tidak seharusnya
              mengorbankan kenyamanan, Glarisamoda tumbuh selama lebih dari 9
              tahun bersama lebih dari 1 juta komunitas di Instagram dan ratusan
              ribu pelanggan setia di Shopee Mall.
            </p>
          </div>
        </section>

        {/* Foto & Narasi Brand */}
        <section className="bg-[#FAF9F6] border-y border-[#E5E2DC] py-20">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div
              className="aspect-[4/3] bg-[#EFECE8] overflow-hidden"
              data-motion="reveal"
              data-motion-css="reveal"
              data-motion-origin="left"
            >
              <img
                src="assets/about/BIXY-00055.jpg"
                alt="Glarisamoda Craftsmanship"
                className="w-full h-full object-cover"
              />
            </div>

            <div
              className="space-y-6"
              data-motion="reveal"
              data-motion-css="reveal"
              data-motion-origin="right"
            >
              <h2 className="font-serif text-3xl md:text-4xl">
                Nyaman & Ringan untuk Langkah Kakimu
              </h2>
              <p className="text-sm text-[#6E6B66] leading-relaxed">
                Setiap pasang sepatu Glarisamoda melalui proses perakitan
                tangan (*handmade*) dengan pemilihan material kulit sintetis
                lentur, sol anti-slip, dan bantalan *insole* empuk yang
                mengikuti kontur telapak kaki.
              </p>
              <p className="text-sm text-[#6E6B66] leading-relaxed">
                Dengan rating <strong>4.8★ dari 79.200+ ulasan</strong>, kami
                terus menjaga standar kualitas melalui layanan{" "}
                <strong>Fast Order 24 Hours</strong> serta perlindungan{" "}
                <strong>Garansi sampai 30 hari</strong>.
              </p>

              <div className="pt-4 flex flex-wrap gap-4">
                <a
                  href={STORE_INFO.shopeeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#141414] text-white px-7 py-3.5 text-xs uppercase tracking-[0.16em]"
                >
                  Kunjungi Shopee Mall
                </a>
                <Link
                  href="/#collections"
                  className="border border-[#141414] px-7 py-3.5 text-xs uppercase tracking-[0.16em] hover:bg-[#141414] hover:text-white transition"
                >
                  Lihat Koleksi
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}