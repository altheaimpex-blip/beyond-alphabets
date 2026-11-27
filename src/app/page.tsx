import Image from "next/image";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Download,
  FileSearch,
  GraduationCap,
  PenTool,
  Quote,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  BOOKS,
  CORE_SERVICES,
  INSTITUTIONAL_PARTNERS,
  SITE_CONFIG,
  STATS,
  TESTIMONIALS,
} from "@/data/site-data";
import {
  InkButton,
  SectionEyebrow,
  WhatsAppButton,
} from "@/components/ModernButtons";
import { SignatureAnatomyExplorer } from "@/components/SignatureAnatomyExplorer";

const SERVICE_ICONS = [PenTool, Sparkles, FileSearch, Briefcase, GraduationCap];

export default function HomePage() {
  return (
    <>
      {/* 1. EDITORIAL HERO SECTION */}
      <section className="relative bg-archival-grid bg-ivory border-b border-parchment overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-gold/40 px-4 py-1.5 text-xs font-semibold text-obsidian shadow-sm">
                <Award className="w-4 h-4 text-gold-dark shrink-0" />
                <span>World Book of Records, London • Est. 1999</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight text-obsidian leading-[1.06]">
                A Signature Is the{" "}
                <span className="italic text-gold-dark font-medium">
                  Last Transit
                </span>{" "}
                of the Subconscious Mind.
              </h1>

              <p className="text-base sm:text-lg text-graphite leading-relaxed max-w-xl">
                Guided by{" "}
                <strong className="text-obsidian font-semibold">
                  Rahul R. Puranik
                </strong>
                —world-record graphologist and forensic document expert with{" "}
                <strong className="text-obsidian">45,000+ analyses</strong>{" "}
                across India and overseas, trusted by{" "}
                <strong className="text-obsidian">
                  500+ celebrities, corporates, Crime Branches &amp; banks
                </strong>
                .
              </p>

              {/* Modern Primary Action Cluster */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <WhatsAppButton
                  label="Book Consultation on WhatsApp"
                  message="Hello Rahul sir, I visited BeyondAlphabets.com and would like to book a personal Signature / Handwriting consultation."
                />
                <InkButton href="/signature-studio/" variant="primary">
                  Try Signature Studio
                </InkButton>
              </div>
              <div>
                <Link
                  href="/services/"
                  className="inline-flex items-center text-sm font-semibold text-obsidian hover:text-gold-dark underline underline-offset-4 transition-colors"
                >
                  Explore All 18+ Forensic &amp; Graphology Services →
                </Link>
              </div>

              {/* Micro Proof Points */}
              <div className="pt-4 border-t border-parchment grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                <div className="flex items-center gap-2 text-graphite">
                  <ShieldCheck className="w-4 h-4 text-[#128C7E] shrink-0" />
                  <span>British Institute Trained</span>
                </div>
                <div className="flex items-center gap-2 text-graphite">
                  <CheckCircle2 className="w-4 h-4 text-[#128C7E] shrink-0" />
                  <span>India &amp; Overseas Desk</span>
                </div>
                <div className="flex items-center gap-2 text-graphite col-span-2 sm:col-span-1">
                  <BookOpen className="w-4 h-4 text-[#128C7E] shrink-0" />
                  <span>Forensic Law Co-Author</span>
                </div>
              </div>
            </div>

            {/* Hero Visual Composition */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden border border-parchment shadow-[0_28px_70px_-24px_rgba(19,24,34,0.28)] bg-obsidian">
                <Image
                  src="/images/brand/hero-atelier.jpg"
                  alt="Fountain pen, gold nib, brass forensic loupe, and calligraphic ink signature stroke on archival paper"
                  width={1200}
                  height={675}
                  priority
                  className="w-full h-[300px] sm:h-[380px] lg:h-[430px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/15 to-transparent" />

                {/* Floating Founder & World Record Credential Overlay */}
                <Link
                  href="/about/"
                  className="group absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 rounded-2xl bg-white/95 backdrop-blur-md border border-white/60 p-4 sm:p-5 shadow-xl flex items-center gap-4 hover:bg-white transition-colors"
                >
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-gold bg-white overflow-hidden shrink-0 shadow-sm">
                    <Image
                      src="/images/brand/rahul-puranik-portrait.png"
                      alt="Rahul R. Puranik — Signature & Handwriting Analyst"
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                      Lead Practitioner &amp; Author
                    </div>
                    <div className="font-serif text-lg sm:text-xl font-semibold text-obsidian truncate">
                      {SITE_CONFIG.founder.name}
                    </div>
                    <div className="text-xs text-graphite flex flex-wrap items-center gap-x-2">
                      <span>Cert. WBR/RC/082/2018 • 25+ Yrs</span>
                      <span className="font-semibold text-obsidian group-hover:text-gold-dark underline underline-offset-2">
                        View Honors →
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. METRICS & RECORD BAR */}
      <section className="bg-obsidian text-ivory border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="border-l border-gold/35 pl-4 sm:pl-5 space-y-1"
              >
                <div className="font-serif text-3xl sm:text-4xl font-semibold text-gold-light">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-ivory">
                  {stat.label}
                </div>
                <div className="text-xs text-ivory/65">{stat.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INSTITUTIONAL TRUST STRIP */}
      <section className="bg-vellum/65 border-b border-parchment py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
              Institutional Collaborations, Law Enforcement &amp; Recognition
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {INSTITUTIONAL_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="rounded-2xl bg-white/90 border border-parchment px-5 py-4 flex items-start justify-between gap-3"
              >
                <div>
                  <h3 className="text-sm font-semibold text-obsidian">
                    {partner.name}
                  </h3>
                  <p className="text-xs text-graphite mt-0.5">{partner.note}</p>
                </div>
                <span className="shrink-0 rounded-full bg-ivory px-2.5 py-1 text-[10px] font-semibold text-gold-dark border border-parchment">
                  {partner.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CORE SERVICES BENTO GRID */}
      <section className="py-16 sm:py-22 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <SectionEyebrow>Specialized Practice Pillars</SectionEyebrow>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-obsidian leading-tight">
                Precision Graphology Across Personal, Corporate &amp; Forensic Realms
              </h2>
            </div>
            <InkButton href="/services/" variant="outline">
              All 18+ Forensic &amp; Advisory Services
            </InkButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              const isFeatured = idx === 0;
              return (
                <article
                  key={service.id}
                  className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 border ${
                    isFeatured
                      ? "bg-obsidian text-ivory border-gold/40 shadow-[0_22px_50px_-20px_rgba(19,24,34,0.45)] md:col-span-2 lg:col-span-1"
                      : "bg-white text-ink border-parchment hover:border-gold/55 hover:shadow-lg"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center ${
                          isFeatured
                            ? "bg-gold/20 text-gold-light border border-gold/30"
                            : "bg-vellum text-obsidian border border-parchment"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                          isFeatured
                            ? "bg-white/10 text-gold-light border border-white/15"
                            : "bg-ivory text-gold-dark border border-parchment"
                        }`}
                      >
                        {service.badge}
                      </span>
                    </div>

                    <h3
                      className={`font-serif text-2xl font-semibold ${
                        isFeatured ? "text-ivory" : "text-obsidian"
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p
                      className={`text-xs italic mt-1.5 ${
                        isFeatured ? "text-gold-light" : "text-gold-dark"
                      }`}
                    >
                      &ldquo;{service.tagline}&rdquo;
                    </p>
                    <p
                      className={`text-sm leading-relaxed mt-3.5 ${
                        isFeatured ? "text-ivory/80" : "text-graphite"
                      }`}
                    >
                      {service.summary}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className={`flex items-start gap-2 text-xs ${
                            isFeatured ? "text-ivory/85" : "text-graphite"
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#1EBE66] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t border-current/10 flex flex-wrap items-center justify-between gap-3">
                    <WhatsAppButton
                      variant={isFeatured ? "solid" : "outline"}
                      label="Consult on WhatsApp"
                      message={service.whatsappMessage}
                      className="w-full"
                    />
                  </div>
                </article>
              );
            })}

            {/* 6th Card: Direct Sample Upload / Signature Lab Promo */}
            <article className="rounded-3xl bg-vellum border border-gold/35 p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-gold-dark border border-parchment mb-5">
                  <PenTool className="w-3.5 h-3.5" />
                  <span>Interactive Experience</span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-obsidian">
                  Interactive Signature Studio &amp; Stroke Lab
                </h3>
                <p className="text-sm text-graphite leading-relaxed mt-3">
                  Draw your live signature right in your browser, compare Before vs.
                  After transformation patterns, and follow our simple A4 paper
                  guideline to submit samples via WhatsApp.
                </p>
              </div>
              <div className="mt-7 space-y-3">
                <InkButton href="/signature-studio/" variant="gold" className="w-full">
                  Launch Signature Studio
                </InkButton>
                <Link
                  href="/graphology/"
                  className="block text-center text-xs font-semibold text-obsidian hover:text-gold-dark underline underline-offset-4"
                >
                  Read History &amp; Science of Graphology
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 5. ACCOMPLISHMENTS & OWNER SPOTLIGHT */}
      <section className="py-16 sm:py-22 bg-white border-y border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden border border-parchment shadow-md bg-ivory">
                  <Image
                    src="/images/gallery/21.jpg"
                    alt="World Book of Records UK Certificate awarded to Mr. Rahul R. Puranik"
                    width={500}
                    height={680}
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden border border-parchment shadow-md bg-ivory">
                  <Image
                    src="/images/gallery/30.jpg"
                    alt="Rahul Puranik honored at ALMA National Excellence Awards 2017"
                    width={500}
                    height={680}
                    className="w-full h-64 object-cover"
                  />
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden border border-parchment shadow-md bg-ivory">
                <Image
                  src="/images/gallery/29.jpg"
                  alt="World Book of Records felicitation with Shri Bappi Lahiri and Dr. Diwakar Sukul"
                  width={900}
                  height={560}
                  className="w-full h-52 object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <SectionEyebrow>Founder &amp; World Record Laureate</SectionEyebrow>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-obsidian leading-tight">
                Two Decades of Decoding Minds, Advising Courts &amp; Transforming Signatures
              </h2>
              <p className="text-graphite text-base leading-relaxed">
                Since 1999,{" "}
                <strong className="text-obsidian">Rahul R. Puranik</strong> has
                bridged forensic questioned-document examination with behavioral
                graphology. Mentored by Retd. Chief State Examiner{" "}
                <strong className="text-obsidian">D. P. Ahiwale</strong> (C.I.D.,
                Crime, Maharashtra State) and trained at the{" "}
                <strong className="text-obsidian">
                  British School / Institute of Graphology
                </strong>
                , his work spans criminal investigations, banking security,
                corporate leadership, and youth mental resilience.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-ivory p-4 border border-parchment">
                  <div className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                    World Book of Records, London
                  </div>
                  <p className="text-sm font-medium text-obsidian mt-1">
                    Verified individual world record (WBR/RC/082/2018) across Marathi,
                    Hindi &amp; English analyses.
                  </p>
                </div>
                <div className="rounded-2xl bg-ivory p-4 border border-parchment">
                  <div className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                    ALMA National Excellence Award
                  </div>
                  <p className="text-sm font-medium text-obsidian mt-1">
                    Conferred National Excellence medallion &amp; citation for scientific
                    handwriting research.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <InkButton href="/about/" variant="primary">
                  Explore Full Accomplishments
                </InkButton>
                <a
                  href={SITE_CONFIG.contact.profilePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-parchment bg-ivory hover:bg-vellum px-5 py-3.5 text-sm font-semibold text-obsidian transition-colors"
                >
                  <Download className="w-4 h-4 text-gold-dark" />
                  <span>Download Official Profile (PDF)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE SIGNATURE ANATOMY EXPLORER */}
      <section className="py-16 sm:py-22 bg-vellum/45 border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <SectionEyebrow>Visual Diagnostic Blueprint</SectionEyebrow>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian">
              See How Graphologists Decode Every Stroke of Your Signature
            </h2>
            <p className="text-graphite text-sm sm:text-base">
              Tap any numbered zone on the interactive manuscript diagram below to see
              how baseline slope, initial letter structure, and terminal strokes mirror
              subconscious patterns.
            </p>
          </div>
          <SignatureAnatomyExplorer />
        </div>
      </section>

      {/* 7. FORENSIC & PUBLISHED BOOKS PREVIEW */}
      <section className="py-16 sm:py-22 bg-ivory border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Forensic Feature Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-3xl bg-white border border-parchment p-6 sm:p-8 lg:p-10 shadow-sm">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-parchment">
                <Image
                  src="/images/brand/forensic-loupe.jpg"
                  alt="Brass forensic optical loupe and calibrated millimeter scale inspecting handwritten strokes"
                  width={900}
                  height={675}
                  className="w-full h-72 object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-4">
              <SectionEyebrow>Forensic Questioned Documents</SectionEyebrow>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian">
                Objective Document &amp; Forgery Verification
              </h2>
              <p className="text-graphite text-sm sm:text-base leading-relaxed">
                From disputed wills, forged cheques, and loan fraud to shredded
                document reconstruction and courtroom expert-witness preparation—our
                forensic practice has supported the{" "}
                <strong className="text-obsidian">Nagpur Crime Branch</strong>,{" "}
                <strong className="text-obsidian">FSL Hyderabad</strong>, and{" "}
                <strong className="text-obsidian">RBI &amp; nationalized banks</strong>.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <InkButton href="/services/#forensics" variant="primary">
                  View 18 Forensic Capabilities
                </InkButton>
                <WhatsAppButton
                  variant="outline"
                  label="Urgent Forensic Enquiry"
                  message="Hello Rahul sir, I have an urgent Forensic Questioned Document / Forged Signature enquiry."
                />
              </div>
            </div>
          </div>

          {/* Authored Medico-Legal & Forensic Books */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <SectionEyebrow>Authored Reference Volumes</SectionEyebrow>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian mt-2">
                  Forensic &amp; Legal Books Co-Authored by Rahul R. Puranik
                </h2>
              </div>
              <InkButton href="/books/" variant="outline">
                Explore All Publications
              </InkButton>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {BOOKS.map((book) => (
                <article
                  key={book.id}
                  className="rounded-3xl bg-white border border-parchment p-5 flex flex-col justify-between hover:border-gold/60 transition-all shadow-sm"
                >
                  <div>
                    <div className="rounded-2xl bg-ivory border border-parchment p-4 mb-5 flex justify-center">
                      <Image
                        src={book.coverImage}
                        alt={book.title}
                        width={320}
                        height={440}
                        className="h-64 w-auto object-contain rounded-lg shadow-md"
                      />
                    </div>
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                      {book.publisher} • {book.edition}
                    </span>
                    <h3 className="font-serif text-xl font-semibold text-obsidian mt-1">
                      {book.title}
                    </h3>
                    <p className="text-xs text-graphite mt-2 leading-relaxed">
                      {book.subtitle}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-parchment">
                    <Link
                      href="/books/"
                      className="text-xs font-semibold text-obsidian hover:text-gold-dark underline underline-offset-4"
                    >
                      View Contents &amp; Order Details →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. CLIENT TESTIMONIALS */}
      <section className="py-16 sm:py-22 bg-white border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <SectionEyebrow>Client Impact &amp; Testimonials</SectionEyebrow>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian mt-2">
                Trusted by Business Leaders, Founders &amp; Professionals
              </h2>
            </div>
            <InkButton href="/testimonials/" variant="outline">
              Read All Testimonials
            </InkButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.id}
                className="rounded-3xl bg-ivory border border-parchment p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-8 h-8 text-gold/60 mb-4" aria-hidden="true" />
                  <p className="text-ink text-sm sm:text-base leading-relaxed italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-6 pt-4 border-t border-parchment flex items-center justify-between gap-3">
                  <div>
                    <div className="font-serif text-lg font-semibold text-obsidian">
                      {t.author}
                    </div>
                    <div className="text-xs text-graphite">{t.role}</div>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-gold-dark border border-parchment">
                    {t.category}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CONSULTATION GATEWAY */}
      <section className="py-16 sm:py-20 bg-vellum/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-obsidian border border-parchment shadow-sm">
            <Users className="w-4 h-4 text-[#128C7E]" />
            <span>Personal • Corporate HR • Forensic • Students • Overseas</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-obsidian">
            Start Your Consultation Directly on WhatsApp
          </h2>
          <p className="text-graphite text-base sm:text-lg max-w-2xl mx-auto">
            Skip slow forms. Connect straight with Rahul R. Puranik&apos;s consultation
            desk on WhatsApp to submit a photograph of your handwriting or signature
            and schedule your session.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <WhatsAppButton
              label={`India WhatsApp (${SITE_CONFIG.contact.whatsappPrimaryDisplay})`}
              region="india"
            />
            <WhatsAppButton
              variant="outline"
              label={`Overseas Desk (${SITE_CONFIG.contact.whatsappOverseasDisplay})`}
              region="overseas"
              message="Hello Rahul sir, I am an overseas client looking to schedule a Signature / Handwriting consultation."
            />
          </div>
        </div>
      </section>
    </>
  );
}
