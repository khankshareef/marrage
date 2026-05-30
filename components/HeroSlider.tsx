"use client";
import { useState, useEffect, useCallback } from "react";

const slides = [
  {
    id: 1,
    bg: "from-[#1a0a00] via-[#3d1c00] to-[#1a0a00]",
    overlay: "bg-gradient-to-b from-black/60 via-black/30 to-black/70",
    quote: "Two souls, one destiny",
    sub: "A love story written in the stars",
  },
  {
    id: 2,
    bg: "from-[#0d0005] via-[#2a0a1a] to-[#0d0005]",
    overlay: "bg-gradient-to-b from-black/60 via-black/20 to-black/70",
    quote: "Forever begins today",
    sub: "On this beautiful journey together",
  },
  {
    id: 3,
    bg: "from-[#00050d] via-[#0a1a2a] to-[#00050d]",
    overlay: "bg-gradient-to-b from-black/70 via-black/30 to-black/60",
    quote: "Love, laughter & happily ever after",
    sub: "Celebrating every moment together",
  },
];

const petals = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${(i * 8.3) % 100}%`,
  delay: `${i * 0.8}s`,
  duration: `${6 + (i % 4)}s`,
  size: `${10 + (i % 8)}px`,
}));

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback(
    (idx: number) => {
      if (animating) return;
      setAnimating(true);
      setTimeout(() => {
        setCurrent(idx);
        setAnimating(false);
      }, 300);
    },
    [animating]
  );

  useEffect(() => {
    const t = setInterval(() => goTo((current + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [current, goTo]);

  const slide = slides[current];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${slide.bg} transition-all duration-1000`}
      />

      {/* Decorative patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full border border-gold-500 animate-float" />
        <div className="absolute bottom-20 right-10 w-48 h-48 rounded-full border border-gold-400 animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/4 w-32 h-32 rounded-full border border-gold-300 animate-float" style={{ animationDelay: "1s" }} />
      </div>

      {/* Floating petals */}
      {petals.map((p) => (
        <div
          key={p.id}
          className="petal text-rose-300 opacity-60"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            fontSize: p.size,
          }}
        >
          🌸
        </div>
      ))}

      {/* Content */}
      <div
        className={`relative z-10 text-center px-6 max-w-5xl mx-auto transition-all duration-500 ${
          animating ? "opacity-0 scale-95" : "opacity-100 scale-100"
        }`}
      >
        {/* Pre-title */}
        <p className="font-montserrat text-xs tracking-[6px] uppercase text-gold-400 mb-6 animate-fade-in">
          ✦ The Wedding of ✦
        </p>

        {/* Names */}
        <div className="relative mb-4">
          <h1 className="font-playfair text-6xl md:text-8xl lg:text-9xl font-bold text-white leading-none">
            <span className="text-gold-gradient">K. Salman</span>
          </h1>
          <div className="flex items-center justify-center gap-4 my-3">
            <div className="h-px w-16 md:w-32 bg-gradient-to-r from-transparent to-gold-500" />
            <span className="font-cormorant text-2xl md:text-4xl text-gold-400 italic">&</span>
            <div className="h-px w-16 md:w-32 bg-gradient-to-l from-transparent to-gold-500" />
          </div>
          <h1 className="font-playfair text-6xl md:text-8xl lg:text-9xl font-bold text-white leading-none">
            <span className="text-gold-gradient">Aysha</span>
          </h1>
        </div>

        {/* Date badge */}
        <div className="inline-flex items-center gap-3 bg-gold-600/20 border border-gold-500/40 px-8 py-3 mb-8 backdrop-blur-sm">
          <span className="font-montserrat text-xs tracking-[4px] uppercase text-gold-300">
            Saturday · 13 June 2026
          </span>
        </div>

        {/* Slide quote */}
        <p className="font-cormorant text-xl md:text-3xl text-white/80 italic mb-2">
          "{slide.quote}"
        </p>
        <p className="font-montserrat text-xs tracking-[3px] uppercase text-gold-400/70">
          {slide.sub}
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
          <a href="/rsvp" className="wedding-btn inline-block">
            RSVP Now
          </a>
          <a
            href="/venue"
            className="inline-block border border-gold-500 text-gold-400 font-montserrat text-xs tracking-[3px] uppercase px-10 py-4 hover:bg-gold-500/10 transition-all duration-300"
          >
            View Venue
          </a>
        </div>

        {/* Countdown */}
        <CountdownTimer target="2026-06-13T18:00:00" />
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`transition-all duration-300 rounded-full ${
              i === current
                ? "w-8 h-2 bg-gold-500"
                : "w-2 h-2 bg-gold-500/40 hover:bg-gold-500/70"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 right-8 flex flex-col items-center gap-2 z-20 animate-bounce">
        <span className="font-montserrat text-[9px] tracking-[3px] uppercase text-gold-400/60 rotate-90 origin-center">
          Scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-gold-500/60 to-transparent" />
      </div>
    </section>
  );
}

function CountdownTimer({ target }: { target: string }) {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const calc = () => {
      const diff = new Date(target).getTime() - Date.now();
      if (diff <= 0) return;
      setTime({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    calc();
    const t = setInterval(calc, 1000);
    return () => clearInterval(t);
  }, [target]);

  const units = [
    { label: "Days", value: time.d },
    { label: "Hours", value: time.h },
    { label: "Minutes", value: time.m },
    { label: "Seconds", value: time.s },
  ];

  return (
    <div className="flex justify-center gap-4 md:gap-8 mt-10">
      {units.map((u) => (
        <div key={u.label} className="flex flex-col items-center">
          <div className="w-14 h-14 md:w-20 md:h-20 bg-black/40 backdrop-blur-sm border border-gold-500/30 flex items-center justify-center">
            <span className="font-playfair text-2xl md:text-4xl font-bold text-gold-400">
              {String(u.value).padStart(2, "0")}
            </span>
          </div>
          <span className="font-montserrat text-[9px] tracking-[2px] uppercase text-gold-400/60 mt-1">
            {u.label}
          </span>
        </div>
      ))}
    </div>
  );
}
