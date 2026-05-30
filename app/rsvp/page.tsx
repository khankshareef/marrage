import Navbar from "@/components/Navbar";
import RSVPForm from "@/components/RSVPForm";
import Footer from "@/components/Footer";

export default function RSVPPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Page header */}
        <div className="min-h-[50vh] bg-gradient-to-br from-[#1a0a00] to-[#2d1200] flex items-end pb-16 px-6 pt-28">
          <div className="max-w-6xl mx-auto w-full">
            <p className="font-montserrat text-xs tracking-[5px] uppercase text-gold-500 mb-2">
              Join the Celebration
            </p>
            <h1 className="font-playfair text-6xl md:text-8xl font-bold text-white">
              RSVP
            </h1>
          </div>
        </div>

        <section className="py-24 px-6 bg-[#fdf8f0]">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-playfair text-4xl font-bold text-[#1a0a00] mb-4">
                We&apos;d love to have you
              </h2>
              <p className="font-cormorant text-xl text-gray-500 italic">
                Please respond by <strong className="text-gold-600">June 1, 2026</strong>
              </p>
            </div>

            <div className="glass-card rounded-2xl p-8 md:p-12 shadow-xl">
              <RSVPForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
