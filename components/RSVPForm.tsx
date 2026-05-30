"use client";

import { useState } from "react";

type FormData = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

const initialState: FormData = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

export default function RSVPForm() {
  const [form, setForm] = useState<FormData>(initialState);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validate = () => {
    const e: Partial<FormData> = {};

    if (!form.name.trim()) {
      e.name = "Name is required";
    }

    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      e.email = "Valid email required";
    }

    if (!form.phone.match(/^\+?[\d\s-]{10,}$/)) {
      e.phone = "Valid phone required";
    }

    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const errs = validate();

    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    setLoading(true);

    const whatsappMessage = `
💌 Wedding RSVP

👤 Name: ${form.name}
📧 Email: ${form.email}
📱 Phone: ${form.phone}

📝 Message:
${form.message}
    `;

    const whatsappUrl = `https://wa.me/919379937266?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappUrl, "_blank");

    setLoading(false);
    setSubmitted(true);
  };

  const set =
    (field: keyof FormData) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement
      >
    ) => {
      setForm((prev) => ({
        ...prev,
        [field]: e.target.value,
      }));

      setErrors((prev) => ({
        ...prev,
        [field]: undefined,
      }));
    };

  if (submitted) {
    return (
      <div className="text-center py-16 px-6 animate-slide-up">
        <div className="text-8xl mb-6">💌</div>

        <h3 className="font-playfair text-4xl font-bold text-[#1a0a00] mb-4">
          Thank You, {form.name}!
        </h3>

        <p className="font-cormorant text-xl text-gray-600 mb-2 italic">
          Your RSVP has been received with joy.
        </p>

        <p className="font-cormorant text-lg text-gray-500">
          We can't wait to celebrate with you on{" "}
          <span className="text-gold-600 font-semibold">
            13 June 2026
          </span>
        </p>

        <button
          onClick={() => {
            setSubmitted(false);
            setForm(initialState);
          }}
          className="wedding-btn mt-8"
        >
          Submit Another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block font-montserrat text-[11px] tracking-[3px] uppercase text-gold-700 mb-2">
            Full Name *
          </label>

          <input
            type="text"
            value={form.name}
            onChange={set("name")}
            placeholder="Your full name"
            className={`wedding-input ${
              errors.name ? "border-rose-400" : ""
            }`}
          />

          {errors.name && (
            <p className="text-rose-500 text-xs mt-1">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label className="block font-montserrat text-[11px] tracking-[3px] uppercase text-gold-700 mb-2">
            Email Address *
          </label>

          <input
            type="email"
            value={form.email}
            onChange={set("email")}
            placeholder="your@email.com"
            className={`wedding-input ${
              errors.email ? "border-rose-400" : ""
            }`}
          />

          {errors.email && (
            <p className="text-rose-500 text-xs mt-1">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label className="block font-montserrat text-[11px] tracking-[3px] uppercase text-gold-700 mb-2">
            Phone Number *
          </label>

          <input
            type="tel"
            value={form.phone}
            onChange={set("phone")}
            placeholder="+91 98765 43210"
            className={`wedding-input ${
              errors.phone ? "border-rose-400" : ""
            }`}
          />

          {errors.phone && (
            <p className="text-rose-500 text-xs mt-1">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="block font-montserrat text-[11px] tracking-[3px] uppercase text-gold-700 mb-2">
          Message to the Couple
        </label>

        <textarea
          value={form.message}
          onChange={set("message")}
          placeholder="Share your wishes, blessings, or a special message..."
          rows={4}
          className="wedding-input resize-none"
        />
      </div>

      <div className="text-center pt-4">
        <button
          type="submit"
          disabled={loading}
          className="wedding-btn relative min-w-[200px]"
        >
          {loading ? "Sending..." : "💌 Send RSVP"}
        </button>
      </div>
    </form>
  );
}