import type { Metadata } from "next";
import { Quote, Star } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { InkButton, SectionEyebrow, WhatsAppButton } from "@/components/ModernButtons";
import { TESTIMONIALS } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Client Testimonials & Reviews",
  description:
    "Verified reviews from CEOs, directors & professionals transformed through Rahul R. Puranik's signature redefinition and handwriting guidance.",
  alternates: { canonical: "/testimonials/" },
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Client Voices & Real Outcomes"
        title="Trusted Across Boardrooms & Personal Milestones"
        subtitle="Reflections from founders, corporate directors, and individuals who experienced measurable clarity through Rahul R. Puranik's handwriting decoding and signature redefinition."
        breadcrumbName="Testimonials"
        breadcrumbPath="/testimonials/"
      >
        <WhatsAppButton
          label="Book Your Session on WhatsApp"
          message="Hello Rahul sir, after reading client testimonials on BeyondAlphabets.com, I would like to book my Signature & Handwriting Analysis."
        />
      </PageHero>

      <section className="py-16 sm:py-20 bg-ivory border-b border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.id}
              className="rounded-3xl bg-white border border-parchment p-7 sm:p-9 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <Quote className="w-8 h-8 text-gold/70" aria-hidden="true" />
                  <div className="flex items-center gap-0.5 text-gold" aria-label="5 out of 5 rating">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-ink text-base sm:text-lg leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-7 pt-5 border-t border-parchment flex items-center justify-between gap-4">
                <div>
                  <div className="font-serif text-xl font-semibold text-obsidian">
                    {t.author}
                  </div>
                  <div className="text-xs sm:text-sm text-graphite mt-0.5">
                    {t.role}
                  </div>
                </div>
                <span className="rounded-full bg-vellum px-3 py-1 text-xs font-semibold text-gold-dark border border-parchment">
                  {t.category}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <SectionEyebrow>Experience It Yourself</SectionEyebrow>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian">
            Begin With a Confidential WhatsApp Assessment
          </h2>
          <p className="text-graphite text-sm sm:text-base max-w-2xl mx-auto">
            With over 45,000 signatures and handwritings evaluated since 1999—and 500+
            celebrity and leadership signatures redefined—your next breakthrough begins
            on a single sheet of unlined paper.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <WhatsAppButton label="Consult on WhatsApp Now" />
            <InkButton href="/signature-studio/" variant="outline">
              Visit Signature Studio
            </InkButton>
          </div>
        </div>
      </section>
    </>
  );
}
