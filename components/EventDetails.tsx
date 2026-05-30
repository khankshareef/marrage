"use client";
const events = [
  {
    title: "Nikah Ceremony",
    time: "10:00 AM",
    date: "Saturday, 13 June 2026",
    desc: "The sacred union ceremony performed by the Qazi in the presence of family and close friends.",
    icon: "🕌",
    color: "from-gold-500/20 to-gold-600/5",
    border: "border-gold-500/30",
  },
  {
    title: "Walima Reception",
    time: "2:00 PM",
    date: "Saturday, 13 June 2026",
    desc: "Grand reception dinner celebrating the newly wedded couple with music, food, and joy.",
    icon: "🎊",
    color: "from-rose-400/20 to-rose-500/5",
    border: "border-rose-400/30",
  },
  {
    title: "Family Gathering",
    time: "4:00 PM",
    date: "Sunday, 14 June 2026",
    desc: "An intimate gathering of families, sharing blessings and cherished memories.",
    icon: "👨‍👩‍👧‍👦",
    color: "from-blue-400/20 to-blue-500/5",
    border: "border-blue-400/30",
  },
];

export default function EventDetails() {
  return (
    <section className="py-24 px-6 bg-gradient-to-br from-[#1a0a00] to-[#2d1200]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="ornament font-montserrat text-xs tracking-[5px] uppercase text-gold-500 mb-3">
            Mark Your Calendar
          </p>
          <h2 className="font-playfair text-5xl md:text-6xl font-bold text-white">
            Wedding Events
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {events.map((ev, i) => (
            <div
              key={i}
              className={`rounded-lg p-8 bg-gradient-to-br ${ev.color} border ${ev.border} backdrop-blur-sm hover:-translate-y-2 transition-all duration-500 group`}
            >
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {ev.icon}
              </div>
              <h3 className="font-playfair text-2xl font-bold text-white mb-2">
                {ev.title}
              </h3>
              <div className="h-px bg-gradient-to-r from-gold-500/50 to-transparent mb-4" />
              <p className="font-montserrat text-xs tracking-[2px] text-gold-400 uppercase mb-1">
                {ev.time}
              </p>
              <p className="font-montserrat text-xs tracking-[1px] text-gold-300/70 mb-4">
                {ev.date}
              </p>
              <p className="font-cormorant text-lg text-white/70 leading-relaxed">
                {ev.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
