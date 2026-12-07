import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { WhatsAppButton } from "@/components/ModernButtons";
import {
  MediaLightboxGrid,
  type ArchiveMediaItem,
} from "@/components/MediaLightboxGrid";
import { GALLERY_ITEMS } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Awards, Dignitaries & Seminars Gallery",
  description:
    "30 photographs from Rahul R. Puranik's World Book of Records London ceremony, ALMA Excellence Award, Indo-UK Conference & Goa student outreach.",
  alternates: { canonical: "/gallery/" },
};

export default function GalleryPage() {
  const galleryItems: ArchiveMediaItem[] = GALLERY_ITEMS.map((g) => ({
    id: g.id,
    image: g.image,
    title: g.title,
    badge: g.category,
    category: g.category,
    description: g.caption,
  }));

  return (
    <>
      <PageHero
        eyebrow="30-Photo Institutional Archive"
        title="Awards, Dignitaries & Seminars Gallery"
        subtitle="Captured moments from World Book of Records London ceremonies, ALMA National Excellence Awards, Indo-UK Cultural Conference, ministry visits in New Delhi, and youth counseling tours in Goa."
        breadcrumbName="Gallery"
        breadcrumbPath="/gallery/"
      >
        <WhatsAppButton
          label="Invite Rahul Puranik to Your Event"
          message="Hello Rahul sir, we would like to invite you for a seminar / keynote workshop."
        />
      </PageHero>

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MediaLightboxGrid
            items={galleryItems}
            categories={[
              "All",
              "Awards & Records",
              "Dignitaries & Conferences",
              "Workshops & Outreach",
            ]}
            aspect="landscape"
          />
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white border-t border-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
              Workshops &amp; Institutional Outreach
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian">
              Featured Workshop Reports &amp; Articles
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <article className="rounded-3xl bg-ivory border border-parchment p-6 sm:p-8 space-y-5 shadow-sm">
              <div className="grid grid-cols-2 gap-3">
                <img
                  src="/images/gallery/titos-goa-1.jpg"
                  alt="Graphology Workshop at Tito's Goa"
                  className="w-full h-44 object-cover rounded-2xl border border-parchment"
                />
                <img
                  src="/images/gallery/titos-goa-2.jpg"
                  alt="Tito's Goa Employees Graphology Session"
                  className="w-full h-44 object-cover rounded-2xl border border-parchment"
                />
              </div>
              <div className="space-y-2">
                <span className="inline-block rounded-full bg-vellum px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-dark border border-parchment">
                  Corporate Workshop • Tito&apos;s, Goa
                </span>
                <h3 className="font-serif text-2xl font-semibold text-obsidian">
                  Decoding Workplace Behavior: Graphology &amp; Its Consequences at Tito&apos;s, Goa
                </h3>
                <p className="text-sm text-graphite leading-relaxed">
                  In an engaging corporate training session at Tito&apos;s, Goa, World Record Graphologist{" "}
                  <strong className="text-obsidian">Rahul R. Puranik</strong> introduced the management and staff
                  to the science of Graphology and its practical consequences in everyday professional life.
                </p>
                <p className="text-sm text-graphite leading-relaxed">
                  Through live handwriting and signature demonstrations, employees learned how subtle stroke
                  patterns, slant, pressure, and signature structure mirror subconscious stress, team
                  communication, accountability, and leadership readiness—and how conscious graphotherapy
                  adjustments can foster calmer decision-making and stronger workplace harmony.
                </p>
              </div>
            </article>

            <article className="rounded-3xl bg-ivory border border-parchment p-6 sm:p-8 space-y-5 shadow-sm">
              <div className="grid grid-cols-2 gap-3">
                <img
                  src="/images/gallery/vnit-nagpur-1.jpg"
                  alt="Student Counselling Workshop at VNIT Nagpur"
                  className="w-full h-44 object-cover rounded-2xl border border-parchment"
                />
                <img
                  src="/images/gallery/vnit-nagpur-2.jpg"
                  alt="VNIT Nagpur First-Year Students Concentration Session"
                  className="w-full h-44 object-cover rounded-2xl border border-parchment"
                />
              </div>
              <div className="space-y-2">
                <span className="inline-block rounded-full bg-vellum px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-dark border border-parchment">
                  Academic Outreach • VNIT, Nagpur
                </span>
                <h3 className="font-serif text-2xl font-semibold text-obsidian">
                  Overcoming Anxiety, Depression &amp; Academic Pressure: First-Year Workshop at VNIT, Nagpur
                </h3>
                <p className="text-sm text-graphite leading-relaxed">
                  Addressing first-year engineering students at{" "}
                  <strong className="text-obsidian">Visvesvaraya National Institute of Technology (VNIT), Nagpur</strong>,
                  Rahul R. Puranik conducted an interactive counselling and graphology session focused on
                  mental resilience during the critical transition into university life.
                </p>
                <p className="text-sm text-graphite leading-relaxed">
                  Students explored practical, science-backed techniques to recognize early indicators of
                  depression, anxiety, and burnout in their own writing habits, alongside actionable
                  concentration-building exercises to handle academic pressure with clarity and confidence.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
