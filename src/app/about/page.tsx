import type { Metadata } from "next";
import Image from "next/image";
import { Award, Building2, CheckCircle2, Download, Shield } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import {
  InkButton,
  SectionEyebrow,
  WhatsAppButton,
} from "@/components/ModernButtons";
import {
  COUNSELING_SPECIALIZATIONS,
  INSTITUTIONAL_PARTNERS,
  MILESTONES,
  SITE_CONFIG,
  STATS,
} from "@/data/site-data";

export const metadata: Metadata = {
  title: "Rahul R. Puranik & Accomplishments",
  description:
    "World Book of Records laureate Rahul R. Puranik: 45,000+ analyses since 1999, ALMA Award winner, Crime Branch, FSL Hyderabad & RBI advisor.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Founder & World Record Laureate"
        title="Rahul R. Puranik"
        subtitle="Signature & Handwriting Analyst, Graphotherapist, Forensic Questioned Document Expert, and Medico-Legal Co-Author — transforming lives and aiding justice since 1999."
        breadcrumbName="About & Accomplishments"
        breadcrumbPath="/about/"
      >
        <WhatsAppButton
          label="Consult Rahul Puranik on WhatsApp"
          message="Hello Rahul sir, after reading your profile and accomplishments on BeyondAlphabets.com, I would like to request a consultation."
        />
        <a
          href={SITE_CONFIG.contact.profilePdf}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 text-ivory border border-white/20 px-5 py-3.5 text-sm font-semibold transition-colors"
        >
          <Download className="w-4 h-4 text-gold-light" />
          <span>Download Official Profile (PDF)</span>
        </a>
      </PageHero>

      {/* Biography + Portrait */}
      <section className="py-16 sm:py-20 bg-ivory border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-3xl bg-white border border-parchment p-6 text-center shadow-sm">
              <div className="w-44 h-44 mx-auto rounded-full border-4 border-gold/45 bg-ivory overflow-hidden shadow-md">
                <Image
                  src="/images/brand/rahul-puranik-portrait.png"
                  alt="Rahul R. Puranik"
                  width={220}
                  height={220}
                  className="w-full h-full object-cover"
                />
              </div>
              <h2 className="font-serif text-2xl font-semibold text-obsidian mt-5">
                {SITE_CONFIG.founder.name}
              </h2>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark mt-1">
                Nagpur, India • Serving Globally
              </p>
              <div className="mt-5 pt-5 border-t border-parchment text-left space-y-2.5 text-xs text-graphite">
                <div className="flex items-start gap-2">
                  <Award className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                  <span>World Book of Records, London (2018)</span>
                </div>
                <div className="flex items-start gap-2">
                  <Shield className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                  <span>Mentored by D.P. Ahiwale (Retd. CID Crime)</span>
                </div>
                <div className="flex items-start gap-2">
                  <Building2 className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                  <span>British School / Institute of Graphology</span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-obsidian text-ivory p-6 space-y-3">
              <div className="text-xs uppercase tracking-[0.18em] text-gold-light font-semibold">
                World Record Citation
              </div>
              <p className="font-serif text-xl font-semibold">
                Certificate No. WBR/RC/082/2018
              </p>
              <p className="text-xs text-ivory/75 leading-relaxed">
                Officially conferred in Indore on July 28, 2018 by Dr. Diwakar Sukul
                (Chairman, World Book of Records, UK), late Shri Bappi Lahiri, and
                countersigned by Virendra Sharma, MP (British Parliament).
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-4">
              <SectionEyebrow>Journey &amp; Philosophy</SectionEyebrow>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian">
                From Discovery Channel Curiosity to International World Record
              </h2>
              <p className="text-graphite text-base leading-relaxed">
                Rahul Puranik&apos;s fascination with the unseen psychology of ink began
                in 1999 after watching overseas detectives solve complex investigations
                through handwriting analysis on the Discovery Channel. Determined to
                master the discipline scientifically rather than superficially, he
                studied intensely under{" "}
                <strong className="text-obsidian">D. P. Ahiwale</strong> (Retd. Chief
                State Examiner of Questioned Documents &amp; Forgeries, C.I.D., Crime,
                Maharashtra State) and{" "}
                <strong className="text-obsidian">Prasad Dharmadhikari</strong>,
                alongside earning formal credentials from the{" "}
                <strong className="text-obsidian">
                  British School / Institute of Graphology
                </strong>
                .
              </p>
              <p className="text-graphite text-base leading-relaxed">
                He believes the human brain is the sole creator and destroyer in
                one&apos;s life—and that every signature acts as the{" "}
                <em>&ldquo;last transit period of the subconscious mind.&rdquo;</em>{" "}
                Across over 25 years, he has analyzed more than{" "}
                <strong className="text-obsidian">45,000 samples</strong> across
                Marathi, Hindi, and English, redefined signatures for{" "}
                <strong className="text-obsidian">over 500 celebrities</strong> and
                executives, and served as a forensic specialist for the Nagpur Crime
                Branch, Hyderabad Forensic Science Laboratory, and the Reserve Bank of
                India (RBI).
              </p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl bg-white border border-parchment p-4"
                >
                  <div className="font-serif text-2xl font-semibold text-obsidian">
                    {s.value}
                  </div>
                  <div className="text-xs font-semibold text-gold-dark mt-0.5">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Milestone Timeline */}
            <div className="space-y-4 pt-2">
              <SectionEyebrow>Chronological Milestones</SectionEyebrow>
              <div className="space-y-4">
                {MILESTONES.map((m) => (
                  <div
                    key={m.year}
                    className="rounded-2xl bg-white border border-parchment p-5 sm:p-6 flex flex-col sm:flex-row gap-4"
                  >
                    <div className="sm:w-28 shrink-0">
                      <span className="inline-flex rounded-full bg-obsidian text-gold-light px-3.5 py-1 text-xs font-semibold">
                        {m.year}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-obsidian">
                        {m.title}
                      </h3>
                      <p className="text-sm text-graphite leading-relaxed mt-1.5">
                        {m.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Counseling Domains from Official Profile PDF */}
      <section className="py-16 sm:py-20 bg-white border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <SectionEyebrow>Core Advisory Domains</SectionEyebrow>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian mt-2">
              Areas of Specialized Counseling
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COUNSELING_SPECIALIZATIONS.map((domain) => (
              <div
                key={domain.category}
                className="rounded-3xl bg-ivory border border-parchment p-6 sm:p-8"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                  {domain.accent}
                </span>
                <h3 className="font-serif text-2xl font-semibold text-obsidian mt-1 mb-4">
                  {domain.category}
                </h3>
                <ul className="space-y-2.5">
                  {domain.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-graphite"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#128C7E] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Honors Showcase */}
      <section className="py-16 sm:py-20 bg-vellum/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <SectionEyebrow>Verified Honors &amp; Associations</SectionEyebrow>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian mt-2">
                Awards, Dignitaries &amp; Forensic Institutions
              </h2>
            </div>
            <InkButton href="/gallery/" variant="outline">
              Open Full 30-Photo Gallery
            </InkButton>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INSTITUTIONAL_PARTNERS.map((p) => (
              <div
                key={p.name}
                className="rounded-2xl bg-white border border-parchment p-5"
              >
                <div className="text-xs font-semibold text-gold-dark">{p.role}</div>
                <div className="font-serif text-xl font-semibold text-obsidian mt-1">
                  {p.name}
                </div>
                <p className="text-xs text-graphite mt-2">{p.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
