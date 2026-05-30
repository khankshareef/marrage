"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  // { href: "/gallery", label: "Gallery" },
  { href: "/venue", label: "Venue" },
  { href: "/rsvp", label: "RSVP" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#1a0a00]/95 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex flex-col items-start">
          <span className="font-playfair text-xl font-bold text-gold-500 text-gold-gradient leading-none">
            S ❤ A
          </span>
          <span className="font-montserrat text-[9px] tracking-[4px] text-gold-300 uppercase opacity-80">
            13 · June · 2026
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-montserrat text-xs tracking-[3px] uppercase text-champagne hover:text-gold-400 transition-colors duration-300 relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold-500 group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
          <Link
            href="/rsvp"
            className="wedding-btn text-[10px] py-2 px-6 ml-2"
          >
            Attend
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Menu"
        >
          <span className={`block w-6 h-0.5 bg-gold-400 transition-all ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-gold-400 transition-all ${open ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-gold-400 transition-all ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-500 overflow-hidden ${
          open ? "max-h-72 opacity-100" : "max-h-0 opacity-0"
        } bg-[#1a0a00]/98 backdrop-blur-md`}
      >
        <div className="px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-montserrat text-xs tracking-[3px] uppercase text-champagne hover:text-gold-400 transition-colors py-1"
            >
              {l.label}
            </Link>
          ))}
          <Link href="/rsvp" onClick={() => setOpen(false)} className="wedding-btn text-center mt-2">
            Attend
          </Link>
        </div>
      </div>
    </nav>
  );
}
