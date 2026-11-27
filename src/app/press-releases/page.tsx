import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { WhatsAppButton } from "@/components/ModernButtons";
import {
  MediaLightboxGrid,
  type ArchiveMediaItem,
} from "@/components/MediaLightboxGrid";
import { PRESS_RELEASES } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Press Releases & Media Coverage",
  description:
    "15 verified newspaper features on Rahul R. Puranik & Beyond Alphabets across The Hitavada, Lokmat, Maharashtra Times, Sakal & Tarun Bharat.",
  alternates: { canonical: "/press-releases/" },
};

export default function PressReleasesPage() {
  const archiveItems: ArchiveMediaItem[] = PRESS_RELEASES.map((pr) => ({
    id: pr.id,
    image: pr.image,
    title: pr.headline,
    subtitle: `${pr.publication} • ${pr.date} (${pr.language})`,
    badge: pr.category,
    category: pr.category,
    description: pr.summary,
  }));

  return (
    <>
      <PageHero
        eyebrow="Media & Newspaper Archive"
        title="Press Releases & Editorial Coverage"
        subtitle="Features across English, Marathi, and Hindi publications chronicling World Book of Records recognition, corporate HR adoption, forensic forgery cases, and graphotherapy workshops."
        breadcrumbName="Press Releases"
        breadcrumbPath="/press-releases/"
      >
        <WhatsAppButton
          label="Media & Interview Enquiries"
          message="Hello Rahul sir, I am reaching out regarding a media interview / editorial feature on Beyond Alphabets."
        />
      </PageHero>

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MediaLightboxGrid
            items={archiveItems}
            categories={[
              "All",
              "World Record",
              "Signature & Graphology",
              "Corporate & HR",
            ]}
            aspect="portrait"
          />
        </div>
      </section>
    </>
  );
}
