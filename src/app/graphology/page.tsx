import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, HelpCircle, Microscope, Brain, Activity, Scale } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FaqSchema } from "@/components/JsonLd";
import { InkButton, SectionEyebrow, WhatsAppButton } from "@/components/ModernButtons";
import { GRAPHOLOGY_FAQS, GRAPHOLOGY_HISTORY } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Science & History of Graphology",
  description:
    "Explore graphology from Ancient China, Aristotle & Ludwig Klages to modern behavioral science, graphotherapy principles, forensics & FAQs.",
  alternates: { canonical: "/graphology/" },
};

const DISCIPLINES = [
  {
    icon: Brain,
    title: "Psychologists",
    text: "Use graphology as a non-invasive behavioral lens to examine emotional resilience, communication openness, and inner motivations.",
  },
  {
    icon: Activity,
    title: "Graphotherapists",
    text: "Guide deliberate pen-stroke modifications (signatures and letter structures) to calm mental stress and elevate focus and willpower.",
  },
  {
    icon: Microscope,
    title: "Graphopathologists",
    text: "Recognize early physiological and neuromuscular stress indicators reflected in tremor, pressure fluctuations, or baseline instability.",
  },
  {
    icon: Scale,
    title: "Forensic Graphologists",
    text: "Authenticate disputed signatures, detect cheque or will forgeries, and help law enforcement identify questioned manuscripts.",
  },
];

export default function GraphologyPage() {
  return (
    <>
      <FaqSchema />
      <PageHero
        eyebrow="The Discipline & Neuroscience"
        title="Science & History of Graphology"
        subtitle="Alphabets are far more than ink on paper. Handwriting is an instantaneous neuromuscular photograph of the human brain—studied across civilizations for over six millennia."
        breadcrumbName="Graphology"
        breadcrumbPath="/graphology/"
      >
        <WhatsAppButton
          label="Ask a Graphologist on WhatsApp"
          message="Hello Rahul sir, I was reading about Graphology on BeyondAlphabets.com and would like to inquire about an analysis."
        />
        <InkButton href="/signature-studio/" variant="ghost-dark">
          Test Your Signature Live
        </InkButton>
      </PageHero>

      {/* Historical Evolution */}
      <section className="py-16 sm:py-20 bg-ivory border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
            <div className="lg:col-span-7 space-y-4">
              <SectionEyebrow>Six Millennia of Study</SectionEyebrow>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian">
                Ancient Origins to Modern Behavioral Science
              </h2>
              <p className="text-graphite text-base leading-relaxed">
                You might assume graphology is a modern invention. In reality, scholars
                and philosophers across China, Greece, Rome, Italy, France, and Germany
                spent centuries mapping how personality reveals itself through manual
                script. Today, handwriting psychology and questioned document forensics
                are taught in universities, judicial academies, and investigative labs
                worldwide.
              </p>
              <blockquote className="rounded-2xl bg-white border-l-4 border-gold p-5 text-sm sm:text-base italic text-obsidian shadow-sm">
                &ldquo;Spoken words are the symbols of mental experience, and written words
                are the symbols of spoken words.&rdquo;
                <footer className="not-italic text-xs font-semibold text-gold-dark mt-2">
                  — Aristotle (384–322 B.C.)
                </footer>
              </blockquote>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-parchment bg-white p-3 shadow-md">
                <Image
                  src="/images/brand/graphology-vintage.png"
                  alt="Magnifying glass examining cursive handwritten manuscript strokes"
                  width={500}
                  height={400}
                  className="w-full h-72 object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>

          {/* Era Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {GRAPHOLOGY_HISTORY.map((item) => (
              <div
                key={item.era}
                className="rounded-2xl bg-white border border-parchment p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                    {item.era}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-obsidian mt-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-graphite leading-relaxed mt-2">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Principles & Ethics */}
      <section className="py-16 sm:py-20 bg-white border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <SectionEyebrow>Scientific Boundaries</SectionEyebrow>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian">
              Basic Principles &amp; Myths Dispelled
            </h2>
            <p className="text-graphite text-sm sm:text-base leading-relaxed">
              Just like fingerprints, no two individuals produce identical handwriting.
              Because writing shifts subtly when you feel calm, rushed, stressed, or
              focused, trained graphologists evaluate recurring structural constants—not
              superstition.
            </p>
            <div className="space-y-3 pt-2">
              {[
                "Every person's handwriting is unique and reflects individual cognitive traits.",
                "Graphology does NOT reveal biological age or gender—only emotional maturity and expressive style.",
                "Graphology is NOT astrology or fortune-telling; it cannot predict lottery numbers or future events.",
                "Just as mind influences strokes, deliberate stroke coaching (Graphotherapy) feeds positive habits back to the mind.",
              ].map((pt) => (
                <div
                  key={pt}
                  className="flex items-start gap-2.5 rounded-xl bg-ivory p-3.5 border border-parchment text-sm text-ink"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#128C7E] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Applications */}
          <div className="lg:col-span-7 space-y-4">
            <SectionEyebrow>Real-World Applications</SectionEyebrow>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian">
              How Graphology Is Applied Today
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {DISCIPLINES.map((d) => {
                const Icon = d.icon;
                return (
                  <div
                    key={d.title}
                    className="rounded-2xl bg-ivory border border-parchment p-5 space-y-2.5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white border border-parchment flex items-center justify-center text-obsidian">
                      <Icon className="w-5 h-5 text-gold-dark" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-obsidian">
                      {d.title}
                    </h3>
                    <p className="text-sm text-graphite leading-relaxed">{d.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SEO FAQ Section */}
      <section className="py-16 sm:py-20 bg-vellum/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <SectionEyebrow>Frequently Asked Questions</SectionEyebrow>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian">
              Clarity Before Your First Consultation
            </h2>
          </div>

          <div className="space-y-4">
            {GRAPHOLOGY_FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl bg-white border border-parchment p-5 sm:p-6 open:shadow-md transition-all"
              >
                <summary className="flex items-center justify-between gap-4 font-serif text-lg sm:text-xl font-semibold text-obsidian cursor-pointer list-none">
                  <span className="flex items-start gap-2.5">
                    <HelpCircle className="w-5 h-5 text-gold-dark shrink-0 mt-1" />
                    <span>{faq.q}</span>
                  </span>
                  <span className="text-gold-dark text-xl font-sans group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-4 pl-7 text-sm sm:text-base text-graphite leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
