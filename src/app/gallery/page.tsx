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
    </>
  );
}
