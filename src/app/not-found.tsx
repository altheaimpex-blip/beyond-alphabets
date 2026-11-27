import { InkButton, WhatsAppButton } from "@/components/ModernButtons";

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32 bg-archival-grid bg-ivory">
      <div className="max-w-2xl mx-auto px-4 text-center space-y-6">
        <span className="inline-flex rounded-full bg-vellum border border-parchment px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
          Page Not Found (404)
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-obsidian">
          This Manuscript Page Could Not Be Located
        </h1>
        <p className="text-graphite text-base">
          The page you requested may have moved to our upgraded Beyond Alphabets
          experience. Explore our services below or connect directly on WhatsApp.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <InkButton href="/" variant="primary">
            Return Home
          </InkButton>
          <WhatsAppButton label="Consult on WhatsApp" />
        </div>
      </div>
    </section>
  );
}
