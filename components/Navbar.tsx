"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Menu, X } from "lucide-react";
import { STORE_INFO } from "@/data/glarisamoda";

interface NavbarProps {
  searchQuery?: string;
  onSearchChange?: (val: string) => void;
  solidInitial?: boolean;
}

export default function Navbar({
  searchQuery = "",
  onSearchChange,
  solidInitial = false,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(solidInitial);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (solidInitial) {
      setIsScrolled(true);
      return;
    }
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [solidInitial]);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Collections", href: "/#collections" },
    { label: "Experience", href: "/#experience" },
    { label: "FAQs", href: "/#faqs" },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 text-[#141414] transition-all duration-300 ${
        isScrolled || searchOpen || mobileMenuOpen
          ? "bg-white/95 backdrop-blur-sm border-b border-[#E5E2DC]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        {/* Brand Wordmark */}
        <Link
          href="/"
          className="font-serif text-xl md:text-2xl tracking-[0.22em] font-normal uppercase"
        >
          GLARISAMODA<span className="text-[10px] align-top ml-0.5">®</span>
        </Link>

        {/* Menu Navigasi Desktop */}
        <nav className="hidden lg:flex items-center gap-9 text-sm">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-full after:bg-[#141414] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Kanan: Search & CTA Shopee Monokrom */}
        <div className="flex items-center gap-3 md:gap-4">
          {onSearchChange && (
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search"
              className="p-1.5 hover:opacity-60 transition"
            >
              <Search className="w-5 h-5 stroke-[1.5]" />
            </button>
          )}

          <a
            href={STORE_INFO.shopeeUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-block bg-[#141414] text-white px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] font-medium hover:bg-black/80 transition"
          >
            Belanja di Shopee
          </a>

          {/* Hamburger Mobile */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
            className="lg:hidden p-1.5"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Search Bar Expandable */}
      {searchOpen && onSearchChange && (
        <div className="border-t border-[#E5E2DC] bg-[#FAF9F6] px-6 md:px-12 py-4">
          <div className="max-w-[1440px] mx-auto flex items-center gap-3">
            <Search className="w-4 h-4 text-[#6E6B66]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari Elorae Sandal, Mary Jane, Heels, Sepatu Flat..."
              className="w-full bg-transparent text-sm focus:outline-none"
              autoFocus
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange("")}
                className="text-xs uppercase tracking-wider text-[#6E6B66]"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      )}

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E5E2DC] bg-white px-6 py-6 space-y-4">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm py-1.5 border-b border-[#F2EFE9]"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={STORE_INFO.shopeeUrl}
            target="_blank"
            rel="noreferrer"
            className="block text-center bg-[#141414] text-white py-3 text-xs uppercase tracking-[0.16em] mt-4"
          >
            Belanja di Shopee
          </a>
        </div>
      )}
    </header>
  );
}