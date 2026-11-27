import type { Metadata } from "next";
import { Download, Globe2, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { WhatsAppButton } from "@/components/ModernButtons";
import { ContactFormHub } from "@/components/ContactFormHub";
import { SITE_CONFIG } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Contact & Direct WhatsApp Consultation",
  description:
    "Connect directly with Rahul R. Puranik on WhatsApp (+91 95450 78600 India / +91 98222 25556 Overseas) for signature, handwriting & forensic consultations.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Direct Consultation Desk"
        title="Connect With Beyond Alphabets"
        subtitle="Book a confidential one-on-one session, corporate screening engagement, or forensic consultation directly on WhatsApp—serving Nagpur, all of India, and international clients."
        breadcrumbName="Contact"
        breadcrumbPath="/contact/"
      >
        <WhatsAppButton
          label={`WhatsApp India (${SITE_CONFIG.contact.whatsappPrimaryDisplay})`}
          region="india"
        />
        <WhatsAppButton
          variant="glass"
          label={`Overseas (${SITE_CONFIG.contact.whatsappOverseasDisplay})`}
          region="overseas"
          message="Hello Rahul sir, I am reaching out from overseas for a consultation."
        />
      </PageHero>

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details Sidebar */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-obsidian text-ivory p-6 sm:p-8 space-y-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                  Direct Channels
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold mt-1">
                  Speak or Message Directly
                </h2>
              </div>

              <div className="space-y-4 text-sm">
                <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-4 flex items-start gap-3">
                  <Phone className="w-5 h-5 text-gold-light shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-ivory/60">
                      Indian Enquiries
                    </div>
                    <a
                      href={`tel:+${SITE_CONFIG.contact.whatsappPrimary}`}
                      className="block text-base font-semibold text-ivory hover:text-gold-light mt-0.5"
                    >
                      {SITE_CONFIG.contact.whatsappPrimaryDisplay}
                    </a>
                    <a
                      href={`tel:+${SITE_CONFIG.contact.indiaAltPhoneRaw}`}
                      className="block text-sm text-ivory/80 hover:text-gold-light mt-0.5"
                    >
                      {SITE_CONFIG.contact.indiaAltPhone}
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-4 flex items-start gap-3">
                  <Globe2 className="w-5 h-5 text-gold-light shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-ivory/60">
                      Overseas Enquiries
                    </div>
                    <a
                      href={`tel:+${SITE_CONFIG.contact.whatsappOverseas}`}
                      className="block text-base font-semibold text-ivory hover:text-gold-light mt-0.5"
                    >
                      {SITE_CONFIG.contact.whatsappOverseasDisplay}
                    </a>
                    <p className="text-xs text-ivory/65 mt-1">
                      Remote video &amp; WhatsApp consultations available across UK, USA,
                      UAE, Singapore &amp; Australia.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-4 flex items-start gap-3">
                  <Mail className="w-5 h-5 text-gold-light shrink-0 mt-0.5" />
                  <div className="break-all">
                    <div className="text-xs uppercase tracking-wider text-ivory/60">
                      Official Email
                    </div>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.emailPrimary}`}
                      className="block text-sm font-medium text-ivory hover:text-gold-light mt-0.5"
                    >
                      {SITE_CONFIG.contact.emailPrimary}
                    </a>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.emailSecondary}`}
                      className="block text-xs text-ivory/75 hover:text-gold-light mt-0.5"
                    >
                      {SITE_CONFIG.contact.emailSecondary}
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-4 flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold-light shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-ivory/60">
                      Practice Base
                    </div>
                    <div className="text-sm font-medium text-ivory mt-0.5">
                      Nagpur, Maharashtra, India
                    </div>
                    <div className="text-xs text-ivory/65 mt-1">
                      In-person appointments &amp; global remote analysis
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.contact.profilePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 text-ivory border border-white/20 px-4 py-2.5 text-xs font-semibold transition-colors"
                >
                  <Download className="w-4 h-4 text-gold-light" />
                  <span>Download Profile PDF</span>
                </a>
                <a
                  href={SITE_CONFIG.contact.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 text-ivory border border-white/20 px-4 py-2.5 text-xs font-semibold transition-colors"
                >
                  <span>Facebook Page</span>
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Dispatch Form */}
          <div className="lg:col-span-7">
            <ContactFormHub />
          </div>
        </div>
      </section>
    </>
  );
}
