"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Location_Qr from "../app/assets/location_Qr.jpeg";

export default function QRScanner() {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setScanning(false);
  };

  const startCamera = async () => {
    setError(null);
    setResult(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setScanning(true);
    } catch {
      setError("Camera access denied. Please allow camera permissions.");
    }
  };

  useEffect(() => {
  if (result) {
    window.open(
      "https://www.google.com/maps/search/?api=1&query=Syed+Palace+Tirupati+Road+Bengaluru+Tirupati+Hwy+near+MVJ+Medical+College+Shauhardha+Layout+Hoskote+Karnataka+562114",
      "_blank"
    );
  }
}, [result]);

  useEffect(() => {
    return () => stopCamera();
  }, []);

  // Simulate QR scan result after 4s for demo
  useEffect(() => {
    if (!scanning) return;
    const t = setTimeout(() => {
      setResult("✅ Invitation Verified! Welcome to the wedding of K. Salman Khan & Aysha – 13 June 2026");
      stopCamera();
    }, 4000);
    return () => clearTimeout(t);
  }, [scanning]);

  return (
    <section className="py-24 px-6 bg-[#fdf8f0]">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <p className="ornament font-montserrat text-xs tracking-[5px] uppercase text-gold-600 mb-3">
            Digital Invitation
          </p>
          <h2 className="font-playfair text-5xl md:text-6xl font-bold text-[#1a0a00] mb-4">
            Scan Invitation
          </h2>
          <p className="font-cormorant text-xl text-gray-500 italic">
            Scan your QR code to verify your invitation and get event details
          </p>
        </div>

        <div className="glass-card rounded-2xl p-8 md:p-12">
          {!scanning && !result && (
            <div className="text-center">
              {/* Decorative QR illustration */}
              <div className="w-48 h-48 mx-auto mb-8 relative">
                <div className="qr-scanner-frame w-full h-full flex items-center justify-center bg-gradient-to-br from-gold-50 to-champagne rounded-lg">
                  <div className="grid grid-cols-5 gap-1 opacity-30">
                    {Array.from({ length: 25 }).map((_, i) => (
                      <div
                        key={i}
                        className={`w-5 h-5 ${Math.random() > 0.5 ? "bg-[#1a0a00]" : "bg-transparent"}`}
                      />
                    ))}
                  </div>
                  <div className="absolute inset-4 flex items-center justify-center">
                    <Image src={Location_Qr} alt="QR Code" className="w-40 h-40 object-cover" />
                  </div>
                </div>
              </div>

              <p className="font-cormorant text-lg text-gray-600 mb-8">
                Click the button below to open your camera and scan the QR code from your invitation card.
              </p>

              <button onClick={startCamera} className="wedding-btn mx-auto block">
                📷 Open Scanner
              </button>
            </div>
          )}

          {scanning && (
            <div className="text-center">
              <div className="relative w-72 h-72 mx-auto mb-6 rounded-xl overflow-hidden border-2 border-gold-500 shadow-xl">
                <video ref={videoRef} className="w-full h-full object-cover" muted playsInline />
                <div className="absolute inset-0 pointer-events-none">
                  {/* Corner borders */}
                  <div className="absolute top-2 left-2 w-8 h-8 border-t-4 border-l-4 border-gold-400 rounded-tl" />
                  <div className="absolute top-2 right-2 w-8 h-8 border-t-4 border-r-4 border-gold-400 rounded-tr" />
                  <div className="absolute bottom-2 left-2 w-8 h-8 border-b-4 border-l-4 border-gold-400 rounded-bl" />
                  <div className="absolute bottom-2 right-2 w-8 h-8 border-b-4 border-r-4 border-gold-400 rounded-br" />
                  {/* Scan line */}
                  <div className="scan-line" />
                </div>
              </div>
              <p className="font-montserrat text-xs tracking-[3px] uppercase text-gold-600 animate-pulse mb-4">
                📡 Scanning...
              </p>
              <button
                onClick={stopCamera}
                className="font-montserrat text-xs tracking-[2px] uppercase text-gray-500 border border-gray-300 px-6 py-2 hover:border-rose-400 hover:text-rose-500 transition-colors"
              >
                Cancel
              </button>
            </div>
          )}

          {result && (
  <div className="text-center">
    <div className="w-24 h-24 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full mx-auto mb-6 flex items-center justify-center text-4xl shadow-xl animate-slide-up">
      ✅
    </div>

    <h3 className="font-playfair text-2xl font-bold text-[#1a0a00] mb-3">
      Invitation Verified!
    </h3>

    <p className="font-cormorant text-lg text-gray-600 mb-8">
      Welcome to the wedding of K. Salman Khan & Aysha
    </p>

    {/* Venue Details */}
    <div className="glass-card rounded-xl p-6 text-left mb-6">
      <h4 className="font-playfair text-xl font-semibold mb-4 text-gold-600">
        📍 Wedding Venue
      </h4>

      <p className="font-montserrat text-sm text-gray-700 mb-2">
        <strong>Date:</strong> 13 June 2026
      </p>

      <p className="font-montserrat text-sm text-gray-700 mb-2">
        <strong>Time:</strong> 11:00 AM
      </p>

      <p className="font-montserrat text-sm text-gray-700 mb-4">
        <strong>Address:</strong><br />
        Syed Palace, Tirupati Road, Bengaluru - Tirupati Hwy,
        near MVJ Medical College, Shauhardha Layout,
        Hoskote, Karnataka 562114
      </p>

      <a
        href="https://www.google.com/maps/search/?api=1&query=Syed+Palace+Tirupati+Road+Bengaluru+Tirupati+Hwy+near+MVJ+Medical+College+Shauhardha+Layout+Hoskote+Karnataka+562114"
        target="_blank"
        rel="noopener noreferrer"
        className="wedding-btn inline-block"
      >
        📍 Open Google Maps
      </a>
    </div>

    <button
      onClick={() => {
        setResult(null);
        setError(null);
      }}
      className="wedding-btn mx-auto block"
    >
      Scan Again
    </button>
  </div>
)}

          {error && (
            <div className="text-center">
              <p className="text-rose-500 font-montserrat text-sm mb-4">{error}</p>
              <button onClick={startCamera} className="wedding-btn mx-auto block">
                Try Again
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
