"use client";

import { useState } from "react";
import { Mail, CheckCircle2, AlertCircle } from "lucide-react";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/site-data";
import { WhatsAppIcon } from "./ModernButtons";

const CONSULT_TYPES = [
  "Signature Analysis & Redesign",
  "Handwriting Personality Analysis",
  "Forensic Document / Forgery Case",
  "Corporate HR / Real Estate Risk",
  "Student / Child Counselling",
  "Book / Seminar Enquiry",
];

export function ContactFormHub() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [region, setRegion] = useState<"india" | "overseas">("india");
  const [service, setService] = useState(CONSULT_TYPES[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [dispatched, setDispatched] = useState<string | null>(null);

  const validate = () => {
    if (!name.trim()) return "Please enter your full name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return "Please enter a valid email address.";
    if (!phone.trim() || phone.replace(/[^0-9]/g, "").length < 8)
      return "Please enter a valid contact phone or WhatsApp number.";
    if (!message.trim()) return "Please add a brief note about your consultation goal.";
    return null;
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      setError(err);
      setDispatched(null);
      return;
    }
    setError(null);
    const composed = `Hello Rahul sir,\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}\nRegion: ${
      region === "india" ? "India" : "Overseas"
    }\nMessage: ${message}`;
    const url = buildWhatsAppUrl(composed, region);
    window.open(url, "_blank", "noopener,noreferrer");
    setDispatched("WhatsApp consultation chat opened in a new tab with your details.");
  };

  const handleEmailFallback = () => {
    const err = validate();
    if (err) {
      setError(err);
      setDispatched(null);
      return;
    }
    setError(null);
    const subject = encodeURIComponent(
      `Beyond Alphabets Consultation: ${service} — ${name}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}\nRegion: ${region}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${SITE_CONFIG.contact.emailPrimary}?subject=${subject}&body=${body}`;
    setDispatched("Your default email client has been opened with the pre-filled inquiry.");
  };

  return (
    <form
      onSubmit={handleWhatsAppSubmit}
      noValidate
      className="rounded-3xl bg-white border border-parchment p-6 sm:p-8 lg:p-10 shadow-sm space-y-5"
    >
      <div>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
          Fastest Response
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-obsidian mt-1">
          Send Consultation Brief Directly
        </h2>
        <p className="text-xs sm:text-sm text-graphite mt-1">
          Fill your inquiry below and dispatch it instantaneously via WhatsApp or
          Email—zero waiting on slow web servers.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl bg-crimson/10 border border-crimson/30 px-4 py-3 text-sm text-crimson flex items-center gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {dispatched && (
        <div
          role="status"
          className="rounded-xl bg-[#128C7E]/10 border border-[#128C7E]/30 px-4 py-3 text-sm text-[#0B5D53] flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{dispatched}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold text-obsidian mb-1.5"
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Aarav Deshmukh"
            required
            className="w-full rounded-xl border border-parchment bg-ivory px-4 py-3 text-sm text-obsidian focus:border-gold focus:bg-white transition-colors"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold text-obsidian mb-1.5"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            className="w-full rounded-xl border border-parchment bg-ivory px-4 py-3 text-sm text-obsidian focus:border-gold focus:bg-white transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold text-obsidian mb-1.5"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            required
            className="w-full rounded-xl border border-parchment bg-ivory px-4 py-3 text-sm text-obsidian focus:border-gold focus:bg-white transition-colors"
          />
        </div>
        <div>
          <label
            htmlFor="contact-service"
            className="block text-xs font-semibold text-obsidian mb-1.5"
          >
            Consultation Service
          </label>
          <select
            id="contact-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-xl border border-parchment bg-ivory px-4 py-3 text-sm text-obsidian focus:border-gold focus:bg-white transition-colors"
          >
            {CONSULT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <span className="block text-xs font-semibold text-obsidian mb-1.5">
          Enquiry Desk Location
        </span>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setRegion("india")}
            className={`rounded-xl border px-4 py-2.5 text-left text-xs font-semibold transition-all cursor-pointer ${
              region === "india"
                ? "border-[#128C7E] bg-[#128C7E]/10 text-[#0B5D53]"
                : "border-parchment bg-ivory text-graphite"
            }`}
          >
            India Enquiries
            <span className="block text-[11px] font-normal opacity-80">
              {SITE_CONFIG.contact.whatsappPrimaryDisplay}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setRegion("overseas")}
            className={`rounded-xl border px-4 py-2.5 text-left text-xs font-semibold transition-all cursor-pointer ${
              region === "overseas"
                ? "border-[#128C7E] bg-[#128C7E]/10 text-[#0B5D53]"
                : "border-parchment bg-ivory text-graphite"
            }`}
          >
            Overseas Enquiries
            <span className="block text-[11px] font-normal opacity-80">
              {SITE_CONFIG.contact.whatsappOverseasDisplay}
            </span>
          </button>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold text-obsidian mb-1.5"
        >
          Your Goals or Case Summary *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell Rahul Puranik whether you are seeking Signature Redesign, Handwriting Profiling, Corporate Screening, or Forensic Document Verification..."
          required
          className="w-full rounded-xl border border-parchment bg-ivory px-4 py-3 text-sm text-obsidian focus:border-gold focus:bg-white transition-colors"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          className="btn-sheen inline-flex items-center justify-center gap-2 rounded-full bg-[#128C7E] hover:bg-[#0F766A] text-white px-6 py-3.5 text-sm font-semibold shadow-md transition-all cursor-pointer"
        >
          <WhatsAppIcon className="w-5 h-5" />
          <span>Send &amp; Open WhatsApp Chat</span>
        </button>

        <button
          type="button"
          onClick={handleEmailFallback}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-obsidian/25 bg-white hover:bg-ivory text-obsidian px-5 py-3.5 text-sm font-semibold transition-colors cursor-pointer"
        >
          <Mail className="w-4 h-4" />
          <span>Send via Email App</span>
        </button>
      </div>
    </form>
  );
}
