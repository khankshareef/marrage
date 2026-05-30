export default function Footer() {
  return (
    <footer className="bg-[#0d0500] py-16 px-6 text-center">
      <div className="max-w-3xl mx-auto">
        {/* Logo */}
        <div className="mb-8">
          <h3 className="font-playfair text-4xl font-bold text-gold-gradient mb-2">
            K. Salman Khan ❤ Aysha
          </h3>
          <p className="font-cormorant text-xl text-gold-300/70 italic">
            Together forever, from this day forward
          </p>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent mb-8" />

        <div className="flex flex-wrap justify-center gap-6 mb-8">
          {["Home", "Our Story", "Gallery", "Venue", "RSVP"].map((link) => (
            <a
              key={link}
              href={link === "Home" ? "/" : `/${link.toLowerCase().replace(" ", "-")}`}
              className="font-montserrat text-xs tracking-[3px] uppercase text-gold-400/60 hover:text-gold-400 transition-colors"
            >
              {link}
            </a>
          ))}
        </div>

        <div className="mb-8">
          <p className="font-playfair text-2xl text-white/80 mb-1">
            📅 13 · June · 2026
          </p>
          <p className="font-montserrat text-xs tracking-[3px] uppercase text-gold-400/50">
            Save the date
          </p>
        </div>

        <div className="flex justify-center gap-4 mb-8">
          {["📷", "💌", "📱", "🎥"].map((icon, i) => (
            <button
              key={i}
              className="w-10 h-10 bg-gold-500/10 border border-gold-500/20 rounded-full flex items-center justify-center text-lg hover:bg-gold-500/20 hover:scale-110 transition-all duration-300"
            >
              {icon}
            </button>
          ))}
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent mb-6" />
        <p className="font-montserrat text-xs text-gold-500/30 tracking-[2px]">
          © 2026 K. Salman Khan & Aysha · Made with ❤ · All rights reserved
        </p>
      </div>
    </footer>
  );
}
