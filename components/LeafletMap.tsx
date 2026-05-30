"use client";
import { useEffect } from "react";

interface Props { lat: number; lng: number; name: string; }

export default function LeafletMap({ lat, lng, name }: Props) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    let map: L.Map;

    import("leaflet").then((L) => {
      // Fix default icon
      delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
        iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
        shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
      });

      const container = document.getElementById("wedding-map");
      if (!container) return;

      map = L.map("wedding-map").setView([lat, lng], 15);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap",
      }).addTo(map);

      const customIcon = L.divIcon({
        className: "",
        html: `<div style="background:linear-gradient(135deg,#b8860b,#d4a017,#f0c040);width:40px;height:40px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);display:flex;align-items:center;justify-content:center;border:2px solid white;box-shadow:0 4px 15px rgba(212,160,23,0.5)"><span style="transform:rotate(45deg);font-size:18px">💍</span></div>`,
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -45],
      });

      L.marker([lat, lng], { icon: customIcon })
        .addTo(map)
        .bindPopup(
          `<div style="font-family:'Montserrat',sans-serif;text-align:center;padding:6px"><b style="font-size:14px">💍 ${name}</b><br><small style="color:#d4a017">13 June 2026</small></div>`
        )
        .openPopup();
    });

    return () => { map?.remove(); };
  }, [lat, lng, name]);

  return (
    <>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css" />
      <div id="wedding-map" className="w-full h-96 md:h-[500px] rounded-xl overflow-hidden border-2 border-gold-500/30 shadow-2xl" />
    </>
  );
}
