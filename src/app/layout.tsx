import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  Alex_Brush,
  Allura,
} from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site-data";
import { GlobalSchema } from "@/components/JsonLd";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppConcierge } from "@/components/WhatsAppConcierge";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const alexBrush = Alex_Brush({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-alex-brush",
  display: "swap",
});

const allura = Allura({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-allura",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: "Beyond Alphabets | Rahul R. Puranik — Signature & Handwriting Analyst",
    template: "%s | Beyond Alphabets",
  },
  description:
    "World Book of Records laureate Rahul R. Puranik offers scientific Signature Analysis, Graphology, Corporate HR Screening & Forensic Document Examination.",
  keywords: [
    "Rahul Puranik",
    "Beyond Alphabets",
    "Signature Analyst India",
    "Best Graphologist in India",
    "Handwriting Analysis Nagpur",
    "Signature Redesign Graphotherapy",
    "Forensic Document Examiner India",
    "Questioned Document Forgery Expert",
    "World Book of Records Graphologist",
    "Corporate HR Handwriting Analysis",
  ],
  authors: [{ name: SITE_CONFIG.founder.name, url: `${SITE_CONFIG.domain}/about/` }],
  creator: SITE_CONFIG.founder.name,
  publisher: SITE_CONFIG.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.domain,
    siteName: SITE_CONFIG.name,
    title: "Beyond Alphabets | Rahul R. Puranik — Signature & Handwriting Analyst",
    description:
      "World Book of Records laureate with 45,000+ analyses since 1999. Book direct Signature Analysis, Graphotherapy, Corporate Screening & Forensic Document Consultations on WhatsApp.",
    images: [
      {
        url: "/images/brand/og-cover.jpg",
        width: 1200,
        height: 675,
        alt: "Beyond Alphabets — Signature & Handwriting Analysis by Rahul R. Puranik",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Beyond Alphabets | Rahul R. Puranik — World Record Signature Analyst",
    description:
      "45,000+ Signatures & Handwritings Analyzed Since 1999. World Book of Records London. Book direct WhatsApp consultation.",
    images: ["/images/brand/og-cover.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${alexBrush.variable} ${allura.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-ivory text-ink antialiased">
        <GlobalSchema />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-obsidian focus:text-ivory focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <WhatsAppConcierge />
      </body>
    </html>
  );
}
