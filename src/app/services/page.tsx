import type { Metadata } from "next";
import Image from "next/image";
import {
  Briefcase,
  CheckCircle2,
  FileSearch,
  GraduationCap,
  PenTool,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import {
  InkButton,
  SectionEyebrow,
  WhatsAppButton,
} from "@/components/ModernButtons";
import {
  CORE_SERVICES,
  COUNSELING_SPECIALIZATIONS,
  FORENSIC_CAPABILITIES,
} from "@/data/site-data";

export const metadata: Metadata = {
  title: "Signature, Handwriting & Forensic Services",
  description:
    "Signature Redesign, Handwriting Analysis, 18-point Forensic Document Examination, Child Counselling & Corporate HR Risk Advisory by Rahul Puranik.",
  alternates: { canonical: "/services/" },
};

const ICONS = [PenTool, Sparkles, FileSearch, Briefcase, GraduationCap];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Consultation & Forensic Capabilities"
        title="Scientific Services Tailored to Mind, Career & Justice"
        subtitle="Whether you seek personal transformation through signature redefinition, corporate hiring accuracy, student stress relief, or forensic document authentication—each session is personally led by Rahul R. Puranik."
        breadcrumbName="Services"
        breadcrumbPath="/services/"
      >
        <WhatsAppButton
          label="Book a Session on WhatsApp"
          message="Hello Rahul sir, I would like guidance on selecting the right Beyond Alphabets service for my needs."
        />
        <InkButton href="/signature-studio/" variant="ghost-dark">
          Open Signature Studio
        </InkButton>
      </PageHero>

      {/* 5 Core Practice Pillars */}
      <section className="py-16 sm:py-20 bg-ivory border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {CORE_SERVICES.map((service, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            const isEven = idx % 2 === 1;
            return (
              <article
                id={service.id}
                key={service.id}
                className="scroll-mt-28 rounded-3xl bg-white border border-parchment p-6 sm:p-8 lg:p-10 shadow-sm"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div
                    className={`lg:col-span-7 space-y-4 ${
                      isEven ? "lg:order-2" : ""
                    }`}
                  >
                    <div className="inline-flex items-center gap-2 rounded-full bg-vellum px-3.5 py-1 text-xs font-semibold text-gold-dark border border-parchment">
                      <Icon className="w-3.5 h-3.5" />
                      <span>{service.badge}</span>
                    </div>
                    <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian">
                      {service.title}
                    </h2>
                    <p className="text-sm italic font-medium text-gold-dark">
                      &ldquo;{service.tagline}&rdquo;
                    </p>
                    <p className="text-graphite text-base leading-relaxed">
                      {service.summary}
                    </p>
                    <div className="pt-2 flex flex-wrap gap-3">
                      <WhatsAppButton
                        label="Enquire via WhatsApp"
                        message={service.whatsappMessage}
                      />
                      <InkButton href="/contact/" variant="outline">
                        India &amp; Overseas Contacts
                      </InkButton>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-5 rounded-2xl bg-ivory border border-parchment p-6 ${
                      isEven ? "lg:order-1" : ""
                    }`}
                  >
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark mb-4">
                      What You Receive
                    </div>
                    <ul className="space-y-3">
                      {service.deliverables.map((d) => (
                        <li
                          key={d}
                          className="flex items-start gap-2.5 text-sm text-ink"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#128C7E] shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Forensic 18-Point Matrix */}
      <section
        id="forensics"
        className="scroll-mt-24 py-16 sm:py-20 bg-obsidian-grid text-ivory border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-10">
            <div className="lg:col-span-7 space-y-3">
              <SectionEyebrow light>Forensic &amp; Legal Verification</SectionEyebrow>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ivory">
                18 Questioned Document &amp; Forgery Capabilities
              </h2>
              <p className="text-ivory/75 text-sm sm:text-base max-w-2xl">
                Serving legal counsel, banks, corporate boards, and investigative
                agencies—leveraging methodology cultivated alongside retired C.I.D.
                Chief State Examiner D. P. Ahiwale.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-white/15">
                <Image
                  src="/images/brand/forensic-loupe.jpg"
                  alt="Forensic brass optical loupe analyzing ink handwriting strokes"
                  width={700}
                  height={480}
                  className="w-full h-48 object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {FORENSIC_CAPABILITIES.map((cap, idx) => (
              <div
                key={cap}
                className="rounded-xl bg-white/[0.05] border border-white/10 px-4 py-3.5 flex items-center gap-3"
              >
                <span className="text-xs font-mono font-semibold text-gold-light">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-sm text-ivory/90">{cap}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-white/[0.06] border border-gold/30 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-gold-light shrink-0 mt-0.5" />
              <div>
                <h3 className="font-serif text-xl font-semibold text-ivory">
                  Confidential Case &amp; Disputed Document Consultation
                </h3>
                <p className="text-xs sm:text-sm text-ivory/75 mt-1">
                  Share high-resolution scanned specimens or case queries confidentially
                  via WhatsApp for an initial feasibility assessment.
                </p>
              </div>
            </div>
            <WhatsAppButton
              label="Consult Forensics Desk"
              message="Hello Rahul sir, I need confidential assistance with a questioned document / signature verification matter."
            />
          </div>
        </div>
      </section>

      {/* Counseling Frameworks */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <SectionEyebrow>Specialized Guidance Tracks</SectionEyebrow>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian mt-2">
              Personal, Executive, Real Estate &amp; Academic Counseling
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COUNSELING_SPECIALIZATIONS.map((track) => (
              <div
                key={track.category}
                className="rounded-3xl bg-ivory border border-parchment p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                    {track.accent}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-obsidian mt-1 mb-4">
                    {track.category}
                  </h3>
                  <ul className="space-y-2.5">
                    {track.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-graphite"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#128C7E] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 pt-4 border-t border-parchment">
                  <WhatsAppButton
                    variant="outline"
                    label={`Discuss ${track.category}`}
                    message={`Hello Rahul sir, I would like guidance regarding ${track.category}.`}
                    className="w-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
