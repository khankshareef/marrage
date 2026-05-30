"use client";
import { useState } from "react";

const photos = [
  {
    id: 1,
    emoji: "💍",
    caption: "The Proposal",
    desc: "The moment she said yes",
    bg: "from-rose-200 to-rose-300",
    size: "md:col-span-2 md:row-span-2",
  },
  {
    id: 2,
    emoji: "🌹",
    caption: "First Date",
    desc: "Where it all began",
    bg: "from-gold-200 to-gold-300",
    size: "",
  },
  {
    id: 3,
    emoji: "🌅",
    caption: "Sunset Together",
    desc: "Golden hour memories",
    bg: "from-amber-200 to-amber-300",
    size: "",
  },
  {
    id: 4,
    emoji: "🎂",
    caption: "Celebrations",
    desc: "Every moment matters",
    bg: "from-pink-200 to-pink-300",
    size: "",
  },
  {
    id: 5,
    emoji: "✈️",
    caption: "Travel Together",
    desc: "Adventures await us",
    bg: "from-blue-200 to-blue-300",
    size: "",
  },
  {
    id: 6,
    emoji: "👨‍👩‍👧‍👦",
    caption: "Family Love",
    desc: "Surrounded by loved ones",
    bg: "from-green-200 to-green-300",
    size: "md:col-span-2",
  },
];

export default function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section className="py-24 px-6 bg-[#fdf8f0]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="ornament font-montserrat text-xs tracking-[5px] uppercase text-gold-600 mb-3">
            Memories
          </p>
          <h2 className="font-playfair text-5xl md:text-6xl font-bold text-[#1a0a00]">
            Our Gallery
          </h2>
          <p className="font-cormorant text-xl text-gray-500 mt-3 italic">
            Capturing the beautiful moments of our journey
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[200px]">
          {photos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setSelected(photo.id)}
              className={`${photo.size} bg-gradient-to-br ${photo.bg} rounded-xl overflow-hidden cursor-pointer group relative shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1`}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                <span className="text-6xl md:text-8xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {photo.emoji}
                </span>
                <h3 className="font-playfair text-lg md:text-2xl font-bold text-[#1a0a00] text-center">
                  {photo.caption}
                </h3>
                <p className="font-cormorant text-sm md:text-base text-[#3d2200]/70 text-center italic">
                  {photo.desc}
                </p>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-montserrat text-xs tracking-[3px] uppercase border border-white/60 px-4 py-2 backdrop-blur-sm">
                  View
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selected && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-6"
            onClick={() => setSelected(null)}
          >
            <div
              className="max-w-lg w-full bg-[#fdf8f0] rounded-2xl p-12 text-center shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {photos.find((p) => p.id === selected) && (() => {
                const p = photos.find((ph) => ph.id === selected)!;
                return (
                  <>
                    <span className="text-8xl block mb-6">{p.emoji}</span>
                    <h3 className="font-playfair text-3xl font-bold text-[#1a0a00] mb-2">{p.caption}</h3>
                    <p className="font-cormorant text-xl text-gray-500 italic mb-6">{p.desc}</p>
                    <button onClick={() => setSelected(null)} className="wedding-btn">
                      Close
                    </button>
                  </>
                );
              })()}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
