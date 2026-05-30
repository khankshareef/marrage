"use client";
export default function CoupleSection() {
  return (
    <section className="py-24 px-6 bg-[#fdf8f0] relative overflow-hidden">
      {/* Background ornament */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none select-none">
        <span className="text-[300px] text-gold-500 font-playfair">❤</span>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <div className="text-center mb-16">
          <p className="ornament font-montserrat text-xs tracking-[5px] uppercase text-gold-600 mb-3">
            Together Forever
          </p>
          <h2 className="font-playfair text-5xl md:text-6xl font-bold text-[#1a0a00]">
            Our Love Story
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Groom */}
          <div className="text-center group">
            <div className="relative inline-block mb-6">
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-br from-gold-200 to-gold-400 mx-auto flex items-center justify-center text-8xl shadow-2xl group-hover:shadow-gold-400/40 transition-all duration-500 group-hover:scale-105">
                🤵
              </div>
              <div className="absolute -bottom-3 -right-3 w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center text-white text-xl shadow-lg">
                ✦
              </div>
            </div>
            <h3 className="font-playfair text-3xl md:text-4xl font-bold text-[#1a0a00] mb-2">
              K. Salman Khan
            </h3>
            <p className="font-cormorant text-xl text-gold-600 italic mb-4">The Groom</p>
            <p className="font-cormorant text-lg text-gray-600 leading-relaxed max-w-sm mx-auto">
              A man of warmth, wisdom, and endless love. His smile lights up every room, and his heart is home.
            </p>
          </div>

          {/* Middle heart */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-gradient-to-br from-rose-400 to-rose-600 rounded-full items-center justify-center text-white text-3xl shadow-xl z-10 animate-float">
            ❤️
          </div>

          {/* Bride */}
          <div className="text-center group">
            <div className="relative inline-block mb-6">
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-br from-rose-200 to-rose-400 mx-auto flex items-center justify-center text-8xl shadow-2xl group-hover:shadow-rose-400/40 transition-all duration-500 group-hover:scale-105">
                👰
              </div>
              <div className="absolute -bottom-3 -right-3 w-12 h-12 bg-rose-500 rounded-full flex items-center justify-center text-white text-xl shadow-lg">
                ✦
              </div>
            </div>
            <h3 className="font-playfair text-3xl md:text-4xl font-bold text-[#1a0a00] mb-2">
              Aysha
            </h3>
            <p className="font-cormorant text-xl text-rose-500 italic mb-4">The Bride</p>
            <p className="font-cormorant text-lg text-gray-600 leading-relaxed max-w-sm mx-auto">
              A soul of grace, beauty, and infinite kindness. She brings joy to every heart she touches.
            </p>
          </div>
        </div>

        {/* Love story timeline */}
        <div className="mt-20">
          <div className="text-center mb-10">
            <h3 className="font-playfair text-3xl text-[#1a0a00]">Our Journey</h3>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold-500/30 via-gold-500 to-gold-500/30 hidden md:block" />
            {[
              { year: "2022", event: "First meeting", icon: "👀", side: "left" },
              { year: "2023", event: "Fell in love", icon: "💕", side: "right" },
              { year: "2025", event: "Got engaged", icon: "💍", side: "left" },
              { year: "2026", event: "Getting married", icon: "💒", side: "right" },
            ].map((item, i) => (
              <div
                key={i}
                className={`flex items-center gap-6 mb-8 ${
                  item.side === "right" ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className={`flex-1 ${item.side === "right" ? "md:text-right" : ""}`}>
                  <div className="glass-card p-5 inline-block rounded-lg max-w-xs">
                    <p className="font-montserrat text-xs tracking-[3px] uppercase text-gold-600 mb-1">
                      {item.year}
                    </p>
                    <p className="font-playfair text-xl text-[#1a0a00]">{item.event}</p>
                  </div>
                </div>
                <div className="w-12 h-12 bg-white border-2 border-gold-500 rounded-full flex items-center justify-center text-xl shadow-md z-10 flex-shrink-0">
                  {item.icon}
                </div>
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
