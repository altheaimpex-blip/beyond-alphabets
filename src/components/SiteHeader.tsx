"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, Award } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { WhatsAppButton } from "./ModernButtons";

const PRIMARY_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Graphology", href: "/graphology/" },
  { label: "Services", href: "/services/" },
  { label: "Signature Studio", href: "/signature-studio/" },
  { label: "Books", href: "/books/" },
];

const ARCHIVE_LINKS = [
  { label: "Press Releases", href: "/press-releases/", desc: "15+ national & regional media clippings" },
  { label: "Awards & Gallery", href: "/gallery/", desc: "World Book of Records & seminars" },
  { label: "Testimonials", href: "/testimonials/", desc: "Verified client transformations" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setArchiveOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setArchiveOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setArchiveOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" || pathname === "/index.html";
    return pathname?.startsWith(href.replace(/\/$/, ""));
  };

  const isArchiveActive = ARCHIVE_LINKS.some((l) => isActive(l.href));

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Subtle Top Prestige Bar */}
      <div className="bg-obsidian text-ivory/85 text-[11px] sm:text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 truncate">
            <Award className="w-3.5 h-3.5 text-gold-light shrink-0" aria-hidden="true" />
            <span className="truncate">
              <strong className="text-gold-light font-semibold">World Book of Records, London</strong>{" "}
              <span className="hidden sm:inline text-ivory/70">
                • 45,000+ Analyses Since 1999 • Forensic &amp; Graphology Advisory
              </span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4 shrink-0 text-ivory/75">
            <span>India &amp; Global Consultations</span>
            <Link
              href="/contact/"
              className="text-gold-light hover:text-white underline underline-offset-4 transition-colors"
            >
              Book Session
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <div
        className={`transition-all duration-300 border-b ${
          scrolled
            ? "bg-ivory/92 backdrop-blur-lg border-parchment shadow-[0_10px_30px_-15px_rgba(19,24,34,0.14)]"
            : "bg-ivory/95 backdrop-blur-md border-parchment/70"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[76px] flex items-center justify-between gap-3">
          <Link href="/" aria-label="Beyond Alphabets Home" className="shrink-0">
            <BrandMark />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-0.5 2xl:gap-1">
            {PRIMARY_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative whitespace-nowrap px-2 2xl:px-3 py-2 text-[13px] 2xl:text-[13.5px] font-medium rounded-full transition-colors ${
                    active
                      ? "text-obsidian bg-vellum font-semibold"
                      : "text-graphite hover:text-obsidian hover:bg-vellum/60"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-[2px] rounded-full bg-gold" />
                  )}
                </Link>
              );
            })}

            {/* Archive Dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                aria-expanded={archiveOpen}
                aria-haspopup="true"
                onClick={() => setArchiveOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 whitespace-nowrap px-2 2xl:px-3 py-2 text-[13px] 2xl:text-[13.5px] font-medium rounded-full transition-colors cursor-pointer ${
                  isArchiveActive
                    ? "text-obsidian bg-vellum font-semibold"
                    : "text-graphite hover:text-obsidian hover:bg-vellum/60"
                }`}
              >
                <span>Media &amp; Proof</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    archiveOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {archiveOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-white border border-parchment shadow-xl p-2 z-50">
                  {ARCHIVE_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`block rounded-xl px-3.5 py-2.5 transition-colors ${
                        isActive(item.href)
                          ? "bg-vellum text-obsidian"
                          : "hover:bg-ivory text-ink"
                      }`}
                    >
                      <div className="text-sm font-semibold">{item.label}</div>
                      <div className="text-xs text-muted mt-0.5">{item.desc}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/contact/"
              className={`whitespace-nowrap px-2 2xl:px-3 py-2 text-[13px] 2xl:text-[13.5px] font-medium rounded-full transition-colors ${
                isActive("/contact/")
                  ? "text-obsidian bg-vellum font-semibold"
                  : "text-graphite hover:text-obsidian hover:bg-vellum/60"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="hidden sm:block whitespace-nowrap">
              <WhatsAppButton
                variant="compact"
                label="WhatsApp Consult"
                showPulse={false}
              />
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-parchment bg-white text-obsidian hover:bg-vellum transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-ivory border-b border-parchment shadow-2xl">
          <nav aria-label="Mobile navigation" className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {[...PRIMARY_LINKS, ...ARCHIVE_LINKS, { label: "Contact", href: "/contact/" }].map(
              (item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      active
                        ? "bg-obsidian text-ivory font-semibold"
                        : "text-ink hover:bg-vellum"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="w-2 h-2 rounded-full bg-gold-light" />}
                  </Link>
                );
              }
            )}
            <div className="pt-3 border-t border-parchment">
              <WhatsAppButton
                label="Consult Rahul Puranik on WhatsApp"
                className="w-full"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
