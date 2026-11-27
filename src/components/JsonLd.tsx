import { SITE_CONFIG, BOOKS, GRAPHOLOGY_FAQS } from "@/data/site-data";

interface JsonLdProps {
  data: Record<string, unknown>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function GlobalSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_CONFIG.domain}/#organization`,
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.domain,
        logo: `${SITE_CONFIG.domain}/images/brand/og-cover.jpg`,
        image: `${SITE_CONFIG.domain}/images/brand/hero-atelier.jpg`,
        description:
          "Premier signature analysis, scientific handwriting analysis (graphology), forensic questioned document examination, corporate HR screening, and graphotherapy practice founded by World Book of Records laureate Rahul R. Puranik.",
        telephone: "+91-9545078600",
        email: SITE_CONFIG.contact.emailPrimary,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Nagpur",
          addressRegion: "Maharashtra",
          addressCountry: "IN",
        },
        areaServed: ["IN", "GB", "US", "AE", "SG", "AU"],
        sameAs: [SITE_CONFIG.contact.facebook],
        founder: {
          "@id": `${SITE_CONFIG.domain}/#founder`,
        },
      },
      {
        "@type": "Person",
        "@id": `${SITE_CONFIG.domain}/#founder`,
        name: SITE_CONFIG.founder.name,
        jobTitle: "Signature Analyst, Graphologist & Forensic Document Expert",
        url: `${SITE_CONFIG.domain}/about/`,
        image: `${SITE_CONFIG.domain}/images/brand/rahul-puranik-portrait.png`,
        worksFor: {
          "@id": `${SITE_CONFIG.domain}/#organization`,
        },
        award: [
          "World Book of Records London — Most Signature & Handwriting Analyses by an Individual (WBR/RC/082/2018)",
          "ALMA National Excellence Award 2017",
        ],
        knowsAbout: [
          "Signature Analysis",
          "Graphology",
          "Graphotherapy",
          "Forensic Document Examination",
          "Questioned Document Forgery Detection",
          "Corporate HR Handwriting Profiling",
        ],
      },
    ],
  };

  return <JsonLd data={schema} />;
}

export function BooksSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: BOOKS.map((book, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Book",
        name: book.title,
        description: book.subtitle,
        author: [
          { "@type": "Person", name: "Yogesh V. Nayyar" },
          { "@type": "Person", name: "Rahul R. Puranik" },
        ],
        publisher: {
          "@type": "Organization",
          name: book.publisher,
        },
        image: `${SITE_CONFIG.domain}${book.coverImage}`,
      },
    })),
  };

  return <JsonLd data={schema} />;
}

export function FaqSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: GRAPHOLOGY_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return <JsonLd data={schema} />;
}

export function BreadcrumbSchema({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.domain}${item.path}`,
    })),
  };

  return <JsonLd data={schema} />;
}
