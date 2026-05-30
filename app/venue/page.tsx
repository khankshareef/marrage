import Navbar from "@/components/Navbar";
import VenueMap from "@/components/VenueMap";
import QRScanner from "@/components/QRScanner";
import Footer from "@/components/Footer";

export default function VenuePage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Page header */}
        <div className="min-h-[50vh] bg-gradient-to-br from-[#1a0a00] to-[#2d1200] flex items-end pb-16 px-6 pt-28">
          <div className="max-w-6xl mx-auto w-full">
            <p className="font-montserrat text-xs tracking-[5px] uppercase text-gold-500 mb-2">
              Find Us
            </p>
            <h1 className="font-playfair text-6xl md:text-8xl font-bold text-white">
              Venue <span className="text-gold-gradient">& Location</span>
            </h1>
          </div>
        </div>
        <VenueMap />
        <QRScanner />
      </main>
      <Footer />
    </>
  );
}
