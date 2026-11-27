"use client";

import { useState, useEffect } from "react";
import { X, ArrowUpRight, Globe2, Sparkles } from "lucide-react";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/site-data";
import { WhatsAppIcon } from "./ModernButtons";

const TOPICS = [
  "Signature Analysis & Redesign",
  "Handwriting Personality Profiling",
  "Forensic Document / Forgery Check",
  "Corporate HR / Project Risk Advisory",
  "Student / Child Counselling",
];

export function WhatsAppConcierge() {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [region, setRegion] = useState<"india" | "overseas">("india");
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolledPastHero(window.scrollY > 260);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const waUrl = buildWhatsAppUrl(
    `Hello Rahul sir, I am reaching out from BeyondAlphabets.com regarding: ${topic}. Please share consultation availability and sample steps.`,
    region
  );

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="Direct WhatsApp Consultation"
          className="w-[calc(100vw-2rem)] max-w-sm rounded-3xl bg-white border border-parchment shadow-[0_24px_60px_-15px_rgba(19,24,34,0.32)] overflow-hidden"
        >
          {/* Card Header */}
          <div className="bg-obsidian text-ivory px-5 py-4 flex items-center justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-gold-light font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Direct WhatsApp Desk</span>
              </div>
              <p className="font-serif text-lg font-semibold mt-0.5">
                Consult {SITE_CONFIG.founder.name}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp concierge"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Card Body */}
          <div className="p-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-graphite mb-2">
                1. Select Consultation Focus
              </label>
              <div className="flex flex-wrap gap-1.5">
                {TOPICS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTopic(t)}
                    className={`text-left text-xs px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
                      topic === t
                        ? "bg-obsidian text-ivory border-obsidian font-medium"
                        : "bg-ivory text-graphite border-parchment hover:border-gold"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-graphite mb-2">
                2. Enquiry Line
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setRegion("india")}
                  className={`px-3 py-2 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                    region === "india"
                      ? "border-[#128C7E] bg-[#128C7E]/10 text-[#0B5D53] font-semibold"
                      : "border-parchment text-graphite hover:bg-ivory"
                  }`}
                >
                  India Desk
                  <span className="block text-[10px] opacity-75">
                    {SITE_CONFIG.contact.whatsappPrimaryDisplay}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setRegion("overseas")}
                  className={`px-3 py-2 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                    region === "overseas"
                      ? "border-[#128C7E] bg-[#128C7E]/10 text-[#0B5D53] font-semibold"
                      : "border-parchment text-graphite hover:bg-ivory"
                  }`}
                >
                  <span className="inline-flex items-center gap-1">
                    <Globe2 className="w-3 h-3" />
                    Overseas
                  </span>
                  <span className="block text-[10px] opacity-75">
                    {SITE_CONFIG.contact.whatsappOverseasDisplay}
                  </span>
                </button>
              </div>
            </div>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#128C7E] hover:bg-[#0F766A] text-white font-semibold text-sm py-3.5 px-5 shadow-lg transition-all"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>Chat Directly on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}

      {/* Floating Toggle Pill */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Open Direct WhatsApp Consultation"
        aria-expanded={open}
        className={`btn-sheen group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#128C7E] hover:bg-[#0E7468] text-white shadow-[0_14px_34px_-8px_rgba(18,140,126,0.65)] border border-white/25 transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] cursor-pointer ${
          scrolledPastHero || open ? "pl-4 pr-5 py-3" : "w-13 h-13 p-0"
        }`}
      >
        <span className="relative flex items-center justify-center">
          <span className="wa-pulse-ring absolute inset-0 rounded-full bg-[#25D366]" />
          <WhatsAppIcon className="w-6 h-6 relative z-10" />
        </span>
        {(scrolledPastHero || open) && (
          <span className="text-sm font-semibold tracking-wide">
            {open ? "Close Desk" : "Consult on WhatsApp"}
          </span>
        )}
      </button>
    </div>
  );
}
