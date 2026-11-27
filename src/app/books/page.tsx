import type { Metadata } from "next";
import Image from "next/image";
import { BookOpen, CheckCircle2, Scale } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { BooksSchema } from "@/components/JsonLd";
import { SectionEyebrow, WhatsAppButton } from "@/components/ModernButtons";
import { BOOKS } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Published Forensic & Legal Books",
  description:
    "Medico-legal manuals co-authored by Rahul R. Puranik & Adv. Yogesh V. Nayyar: Medical Jurisprudence (BNSS) & Cross Examination of Expert Witness.",
  alternates: { canonical: "/books/" },
};

export default function BooksPage() {
  return (
    <>
      <BooksSchema />
      <PageHero
        eyebrow="Authored Medico-Legal & Forensic Volumes"
        title="Published Books & Legal Manuals"
        subtitle="Authoritative reference volumes bridging courtroom advocacy, forensic handwriting examination, medical jurisprudence, and BNSS criminal procedure—co-authored with Supreme Court Advocate Yogesh V. Nayyar."
        breadcrumbName="Books"
        breadcrumbPath="/books/"
      >
        <WhatsAppButton
          label="Enquire About Books / Lectures"
          message="Hello Rahul sir, I would like to enquire about purchasing or referencing your co-authored Forensic & Legal books."
        />
      </PageHero>

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {BOOKS.map((book, idx) => (
            <article
              key={book.id}
              className="rounded-3xl bg-white border border-parchment p-6 sm:p-8 lg:p-10 shadow-sm"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-4 flex justify-center">
                  <div className="rounded-2xl bg-ivory border border-parchment p-5 shadow-inner w-full flex justify-center">
                    <Image
                      src={book.coverImage}
                      alt={`${book.title} cover`}
                      width={400}
                      height={540}
                      className="h-80 w-auto object-contain rounded-lg shadow-lg"
                    />
                  </div>
                </div>

                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-obsidian text-gold-light px-3.5 py-1 text-xs font-semibold">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Volume 0{idx + 1}</span>
                    </span>
                    <span className="rounded-full bg-vellum text-gold-dark border border-parchment px-3.5 py-1 text-xs font-semibold">
                      {book.publisher} • {book.edition}
                    </span>
                  </div>

                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian">
                    {book.title}
                  </h2>
                  <p className="text-base font-medium text-gold-dark">
                    {book.subtitle}
                  </p>

                  <div className="flex items-start gap-2 rounded-xl bg-ivory border border-parchment px-4 py-3 text-xs sm:text-sm text-ink">
                    <Scale className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                    <span>
                      <strong>Authors:</strong> {book.authors}
                    </span>
                  </div>

                  <ul className="space-y-2.5 pt-2">
                    {book.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-sm text-graphite"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#128C7E] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4">
                    <WhatsAppButton
                      variant="outline"
                      label={`Enquire on WhatsApp about ${book.title}`}
                      message={`Hello Rahul sir, I am interested in obtaining "${book.title}" (Whitesmann Publishing). Please share availability details.`}
                    />
                  </div>
                </div>
              </div>
            </article>
          ))}

          <div className="rounded-3xl bg-vellum/60 border border-parchment p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <SectionEyebrow>Law Colleges &amp; Judicial Training</SectionEyebrow>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-obsidian mt-1">
                Invite Rahul Puranik for Forensic &amp; Cross-Examination Seminars
              </h3>
              <p className="text-sm text-graphite mt-1.5 max-w-2xl">
                Available for Bar Associations, Forensic Science Universities, Police
                Academies, and Corporate Compliance workshops across India.
              </p>
            </div>
            <WhatsAppButton
              label="Book Guest Lecture"
              message="Hello Rahul sir, we would like to invite you for a Forensic Handwriting / Cross-Examination guest seminar."
            />
          </div>
        </div>
      </section>
    </>
  );
}
