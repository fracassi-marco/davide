"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navItems = [
  { label: "Chi Sono", href: "#chi-sono" },
  { label: "Servizi", href: "#servizi" },
  { label: "Galleria", href: "#galleria" },
  { label: "Testimonianze", href: "#testimonianze" },
  { label: "Contatti", href: "#contatti" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-[#1a2e0d]/95 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex flex-col leading-tight group"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <span
            className="font-serif text-xl font-semibold text-[#f5f0e8] tracking-wide group-hover:text-[#e09b10] transition-colors duration-300"
            style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
          >
            Davide Bresciani
          </span>
          <span
            className="text-[10px] tracking-[0.2em] text-[#c8860a] uppercase font-sans"
            style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
          >
            Guida · Facilitatore
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNavClick(item.href)}
              className="nav-link text-[#f5f0e8]/85 hover:text-[#f5f0e8] text-sm tracking-wide transition-colors duration-200 cursor-pointer"
              style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick("#contatti")}
            className="ml-2 px-5 py-2 bg-[#c8860a] hover:bg-[#e09b10] text-white text-sm font-medium rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-[#c8860a]/30 cursor-pointer"
            style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
          >
            Contattami
          </button>
        </nav>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label={isMobileOpen ? "Chiudi menu" : "Apri menu"}
        >
          <span
            className={`block w-6 h-0.5 bg-[#f5f0e8] transition-all duration-300 ${
              isMobileOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#f5f0e8] transition-all duration-300 ${
              isMobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#f5f0e8] transition-all duration-300 ${
              isMobileOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-400 overflow-hidden ${
          isMobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="bg-[#1a2e0d]/98 backdrop-blur-md px-4 py-4 flex flex-col gap-1 border-t border-[#3d6b1f]/30">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNavClick(item.href)}
              className="text-left px-3 py-3 text-[#f5f0e8]/85 hover:text-[#f5f0e8] hover:bg-[#3d6b1f]/30 rounded-lg text-base transition-colors duration-200 cursor-pointer"
              style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick("#contatti")}
            className="mt-2 mx-3 py-3 bg-[#c8860a] hover:bg-[#e09b10] text-white font-medium rounded-full transition-colors duration-200 cursor-pointer"
            style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
          >
            Contattami
          </button>
        </nav>
      </div>
    </header>
  );
}
