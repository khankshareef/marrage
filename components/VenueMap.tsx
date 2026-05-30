"use client";
import { useEffect, useState } from "react";

// Venue coordinates - Grand Ballroom style
const VENUE = {
  lat: 19.076,
  lng: 72.8777,
  name: "Royal Grand Palace Banquet Hall",
  address: "Syed Palace, Tirupati Road, Bengaluru - Tirupati Hwy, near MVJ Medical College, Shauhardha Layout, Hoskote, Karnataka 562114",
mapLink: "https://www.google.com/maps/search/?api=1&query=Syed+Palace+Tirupati+Road+Bengaluru+Tirupati+Hwy+near+MVJ+Medical+College+Shauhardha+Layout+Hoskote+Karnataka+562114",
};

export default function VenueMap() {
  const [mapLoaded, setMapLoaded] = useState(false);
  const [LeafletMapComp, setLeafletMapComp] = useState<React.FC<{lat: number; lng: number; name: string}> | null>(null);

  useEffect(() => {
    // Dynamically import leaflet (client only)
    import("./LeafletMap").then((mod) => {
      setLeafletMapComp(() => mod.default as React.FC<{lat: number; lng: number; name: string}>);
      setMapLoaded(true);
    });
  }, []);

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-[#1a0a00] to-[#2d1200]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="ornament font-montserrat text-xs tracking-[5px] uppercase text-gold-500 mb-3">
            Find Us
          </p>
          <h2 className="font-playfair text-5xl md:text-6xl font-bold text-white">
            Venue & Location
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Venue Details */}
          <div className="space-y-6">
            <div className="glass-card p-8 rounded-xl">
              <div className="flex items-start gap-4 mb-6">
                <span className="text-4xl">🏰</span>
                <div>
                  <h3 className="font-playfair text-2xl font-bold text-[#1a0a00] mb-1">
                    {VENUE.name}
                  </h3>
                  <p className="font-montserrat text-sm text-gray-500">{VENUE.address}</p>
                </div>
              </div>
              
              <div className="space-y-4">
                {[
                  { icon: "📍", label: "Address", value: VENUE.address },
                  { icon: "🕐", label: "Nikah", value: "11:00 AM – 1:00 PM" },
                  { icon: "🎊", label: "Walima", value: "2:00 PM onwards" },
                  { icon: "🚗", label: "Parking", value: "Valet parking available" },
                  { icon: "📞", label: "Contact", value: "+91 98765 43210" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 py-2 border-b border-gold-200/40 last:border-0">
                    <span className="text-xl w-8">{item.icon}</span>
                    <div>
                      <p className="font-montserrat text-[10px] tracking-[2px] uppercase text-gold-600">
                        {item.label}
                      </p>
                      <p className="font-cormorant text-base text-[#1a0a00]">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <a
                href={VENUE.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="wedding-btn block text-center mt-6 text-[11px]"
              >
                📍 Get Directions
              </a>
            </div>
          </div>

          {/* Map */}
          <div>
            {mapLoaded && LeafletMapComp ? (
              
              <LeafletMapComp lat={VENUE.lat} lng={VENUE.lng} name={VENUE.name} />
            ) : (
              <div className="w-full h-80 rounded-xl bg-gold-100/20 border border-gold-500/30 flex flex-col items-center justify-center gap-3 backdrop-blur-sm">
                <div className="w-12 h-12 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" />
                <p className="font-montserrat text-xs tracking-[3px] uppercase text-gold-400">
                  Loading map...
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
