import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, FileText, Camera, PenLine, Send } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionEyebrow, WhatsAppButton } from "@/components/ModernButtons";
import { SignatureCanvasStudio } from "@/components/SignatureCanvasStudio";
import { BeforeAfterSignature } from "@/components/BeforeAfterSignature";
import { SignatureAnatomyExplorer } from "@/components/SignatureAnatomyExplorer";

export const metadata: Metadata = {
  title: "Interactive Signature Studio & Stroke Lab",
  description:
    "Draw your live signature on our digital canvas, compare Before & After graphotherapy transformations, and send your sample via WhatsApp.",
  alternates: { canonical: "/signature-studio/" },
};

const SAMPLE_STEPS = [
  {
    icon: FileText,
    step: "01",
    title: "Use Unlined White A4 Paper",
    text: "Never use ruled notebook lines—unlined paper lets your natural baseline slope, spacing, and margin structure surface authentically.",
  },
  {
    icon: PenLine,
    step: "02",
    title: "Write Naturally With a Ballpoint Pen",
    text: "Write 10–15 spontaneous lines in your own thoughts (do not copy from a book) followed by 3 natural signatures underneath.",
  },
  {
    icon: Camera,
    step: "03",
    title: "Capture in Bright, Even Lighting",
    text: "Place the sheet flat on a table and take a sharp overhead smartphone photo avoiding heavy shadows or angled distortion.",
  },
  {
    icon: Send,
    step: "04",
    title: "Send Directly on WhatsApp",
    text: "Share your specimen directly with Rahul R. Puranik's desk (+91 95450 78600 India / +91 98222 25556 Overseas) to schedule your analysis.",
  },
];

export default function SignatureStudioPage() {
  return (
    <>
      <PageHero
        eyebrow="Interactive Experience"
        title="Signature Studio & Stroke Lab"
        subtitle="Test your signature rhythm live in the browser, explore how refined stroke geometry transforms confidence, and follow our 4-step specimen protocol."
        breadcrumbName="Signature Studio"
        breadcrumbPath="/signature-studio/"
      >
        <WhatsAppButton
          label="Submit Sample on WhatsApp"
          message="Hello Rahul sir, I am ready to send my A4 handwriting & signature sample photo for professional analysis."
        />
      </PageHero>

      {/* 1. Interactive Canvas Pad */}
      <section className="py-16 sm:py-20 bg-ivory border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <SectionEyebrow>Live Drawing Pad</SectionEyebrow>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian">
              Draw Your Signature &amp; Preview Stroke Telemetry
            </h2>
            <p className="text-sm sm:text-base text-graphite">
              Experience velocity-sensitive digital ink below, review basic geometry
              cues, or save your sketch as PNG before sending your natural paper sample
              for an official 116-trait evaluation.
            </p>
          </div>

          <SignatureCanvasStudio />
        </div>
      </section>

      {/* 2. Before & After Signature Redefinition */}
      <section className="py-16 sm:py-20 bg-white border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <SectionEyebrow>500+ Celebrities &amp; Leaders Redefined</SectionEyebrow>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian">
                Before &amp; After Graphotherapy Transformations
              </h2>
              <p className="text-graphite text-sm sm:text-base leading-relaxed">
                Small subconscious adjustments—like removing a strike-through line,
                lifting a drooping baseline, or balancing your lead initial—create a
                neurological feedback loop that steadily fosters poise and conviction.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-parchment shadow-sm">
                <Image
                  src="/images/brand/signature-craft.jpg"
                  alt="Ivory journal displaying refined handwritten strokes, fountain pen, and brass divider"
                  width={800}
                  height={600}
                  className="w-full h-48 object-cover"
                />
              </div>
            </div>
          </div>

          <BeforeAfterSignature />
        </div>
      </section>

      {/* 3. Signature Anatomy Diagram */}
      <section className="py-16 sm:py-20 bg-vellum/50 border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <SectionEyebrow>Five Structural Signals</SectionEyebrow>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian">
              Interactive Signature Zone Inspector
            </h2>
          </div>
          <SignatureAnatomyExplorer />
        </div>
      </section>

      {/* 4. Specimen Guidelines */}
      <section className="py-16 sm:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <SectionEyebrow>How To Submit For Analysis</SectionEyebrow>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian">
              4-Step Paper Sample Checklist
            </h2>
            <p className="text-sm sm:text-base text-graphite">
              Follow these four simple instructions so Rahul Puranik can accurately
              evaluate pen pressure, spacing, and baseline dynamics remotely.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SAMPLE_STEPS.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.step}
                  className="rounded-2xl bg-white border border-parchment p-6 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-vellum flex items-center justify-center text-obsidian">
                      <Icon className="w-5 h-5 text-gold-dark" />
                    </div>
                    <span className="font-serif text-2xl font-semibold text-gold/70">
                      {s.step}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-obsidian">
                    {s.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-graphite leading-relaxed">
                    {s.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="rounded-3xl bg-obsidian text-ivory p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-[#1EBE66] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-serif text-2xl font-semibold">
                  Sample Ready on Paper?
                </h3>
                <p className="text-sm text-ivory/75 mt-1">
                  Tap below to attach your paper photograph directly in WhatsApp for
                  India or Overseas consultation.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <WhatsAppButton
                label="Send Sample (India)"
                region="india"
                message="Hello Rahul sir, I have prepared my unlined A4 handwriting & signature sample and would like to send the photo now."
              />
              <WhatsAppButton
                variant="glass"
                label="Send Sample (Overseas)"
                region="overseas"
                message="Hello Rahul sir, I am an overseas client ready to share my handwriting & signature sample photo."
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
