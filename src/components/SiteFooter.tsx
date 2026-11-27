import Link from "next/link";
import { Award, BookOpen, Download, Mail, MapPin, Phone } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { WhatsAppButton } from "./ModernButtons";
import { SITE_CONFIG } from "@/data/site-data";

export function SiteFooter() {
  return (
    <footer className="bg-obsidian-grid text-ivory border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Top CTA Strip */}
        <div className="rounded-3xl bg-white/[0.04] border border-gold/25 p-6 sm:p-8 lg:p-10 mb-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold-light font-semibold mb-2">
              <Award className="w-4 h-4" />
              <span>Direct Consultation — India &amp; Worldwide</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ivory">
              Ready to discover what your signature &amp; handwriting reveal?
            </h2>
            <p className="text-ivory/75 text-sm sm:text-base mt-2">
              Send your handwriting or signature sample straight to{" "}
              <strong className="text-ivory">{SITE_CONFIG.founder.name}</strong> via WhatsApp for
              confidential personal, corporate, or forensic guidance.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <WhatsAppButton
              label="WhatsApp (India)"
              region="india"
              message="Hello Rahul sir, I would like to book a consultation via BeyondAlphabets.com."
            />
            <WhatsAppButton
              variant="glass"
              label="Overseas Clients"
              region="overseas"
              message="Hello Rahul sir, I am reaching out for an Overseas Signature / Handwriting consultation."
            />
          </div>
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandMark inverted />
            <p className="text-sm text-ivory/70 leading-relaxed">
              Founded by{" "}
              <span className="text-ivory font-medium">{SITE_CONFIG.founder.name}</span> — World Book
              of Records laureate (London, UK) with 25+ years in scientific graphology,
              signature transformation, and forensic document examination.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1.5 text-xs text-gold-light">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Cert. WBR/RC/082/2018</span>
            </div>
          </div>

          {/* Core Pages */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light mb-4">
              Practice &amp; Science
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              <li>
                <Link href="/" className="hover:text-gold-light transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about/" className="hover:text-gold-light transition-colors">
                  Rahul Puranik &amp; Accomplishments
                </Link>
              </li>
              <li>
                <Link href="/graphology/" className="hover:text-gold-light transition-colors">
                  Science &amp; History of Graphology
                </Link>
              </li>
              <li>
                <Link href="/services/" className="hover:text-gold-light transition-colors">
                  Consultation &amp; Forensic Services
                </Link>
              </li>
              <li>
                <Link href="/signature-studio/" className="hover:text-gold-light transition-colors">
                  Interactive Signature Studio
                </Link>
              </li>
            </ul>
          </div>

          {/* Archive & Publications */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light mb-4">
              Publications &amp; Media
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              <li>
                <Link href="/books/" className="hover:text-gold-light transition-colors">
                  Authored Forensic Books
                </Link>
              </li>
              <li>
                <Link href="/press-releases/" className="hover:text-gold-light transition-colors">
                  Press Releases Archive
                </Link>
              </li>
              <li>
                <Link href="/gallery/" className="hover:text-gold-light transition-colors">
                  Awards &amp; Seminars Gallery
                </Link>
              </li>
              <li>
                <Link href="/testimonials/" className="hover:text-gold-light transition-colors">
                  Client Testimonials
                </Link>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.profilePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-gold-light hover:text-white transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Official Profile (PDF)</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light mb-4">
              Direct Enquiries
            </h3>
            <ul className="space-y-3 text-sm text-ivory/75">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-gold-light shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-ivory/50">Indian Enquiries</div>
                  <a
                    href={`tel:+${SITE_CONFIG.contact.whatsappPrimary}`}
                    className="hover:text-white transition-colors block font-medium text-ivory"
                  >
                    {SITE_CONFIG.contact.whatsappPrimaryDisplay}
                  </a>
                  <a
                    href={`tel:+${SITE_CONFIG.contact.indiaAltPhoneRaw}`}
                    className="hover:text-white transition-colors block text-xs text-ivory/75 mt-0.5"
                  >
                    {SITE_CONFIG.contact.indiaAltPhone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-gold-light shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-ivory/50">Overseas Enquiries</div>
                  <a
                    href={`tel:+${SITE_CONFIG.contact.whatsappOverseas}`}
                    className="hover:text-white transition-colors font-medium text-ivory"
                  >
                    {SITE_CONFIG.contact.whatsappOverseasDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-gold-light shrink-0 mt-0.5" />
                <div className="break-all">
                  <a
                    href={`mailto:${SITE_CONFIG.contact.emailPrimary}`}
                    className="hover:text-white transition-colors block"
                  >
                    {SITE_CONFIG.contact.emailPrimary}
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.emailSecondary}`}
                    className="hover:text-white transition-colors block text-xs text-ivory/60 mt-0.5"
                  >
                    {SITE_CONFIG.contact.emailSecondary}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-light shrink-0 mt-0.5" />
                <span>Nagpur, Maharashtra, India • Serving Clients Worldwide</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/55">
          <p>
            &copy; {new Date().getFullYear()} Beyond Alphabets — Rahul R. Puranik. All rights
            reserved.
          </p>
          <div className="flex items-center gap-5">
            <a
              href={SITE_CONFIG.contact.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold-light transition-colors"
            >
              Facebook
            </a>
            <Link href="/contact/" className="hover:text-gold-light transition-colors">
              Consultation Policy
            </Link>
            <a href="/sitemap.xml" className="hover:text-gold-light transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
