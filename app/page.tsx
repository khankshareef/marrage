import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import CoupleSection from "@/components/CoupleSection";
import EventDetails from "@/components/EventDetails";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSlider />
        <CoupleSection />
        <EventDetails />
        {/* Quote Banner */}
        <section className="py-20 px-6 bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 text-[200px] font-playfair text-white leading-none">"</div>
            <div className="absolute bottom-0 right-0 text-[200px] font-playfair text-white leading-none rotate-180">"</div>
          </div>
          <blockquote className="relative z-10 max-w-3xl mx-auto">
            <p className="font-playfair text-3xl md:text-5xl font-bold text-[#1a0a00] italic mb-4">
              "In your arms is right where I belong"
            </p>
            <footer className="font-montserrat text-xs tracking-[4px] uppercase text-[#1a0a00]/70">
              — K. Salman Khan & Aysha
            </footer>
          </blockquote>
        </section>
      </main>
      <Footer />
    </>
  );
}
