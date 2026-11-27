"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, ZoomIn, X } from "lucide-react";

export interface ArchiveMediaItem {
  id: string;
  image: string;
  title: string;
  subtitle?: string;
  badge: string;
  category: string;
  description: string;
}

interface MediaLightboxGridProps {
  items: ArchiveMediaItem[];
  categories: string[];
  aspect?: "portrait" | "landscape";
}

export function MediaLightboxGrid({
  items,
  categories,
  aspect = "landscape",
}: MediaLightboxGridProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered =
    selectedCategory === "All"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  const handleClose = useCallback(() => setActiveIndex(null), []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + filtered.length) % filtered.length
    );
  }, [filtered.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % filtered.length
    );
  }, [filtered.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, handleClose, handlePrev, handleNext]);

  const activeItem =
    activeIndex !== null && filtered[activeIndex] ? filtered[activeIndex] : null;

  return (
    <div className="space-y-8">
      {/* Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter archive items"
        className="flex flex-wrap items-center gap-2"
      >
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSelectedCategory(cat);
                setActiveIndex(null);
              }}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                active
                  ? "bg-obsidian text-ivory border-obsidian shadow-sm"
                  : "bg-white text-graphite border-parchment hover:border-gold"
              }`}
            >
              {cat}
              <span className="ml-1.5 text-[11px] opacity-70">
                (
                {cat === "All"
                  ? items.length
                  : items.filter((i) => i.category === cat).length}
                )
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item, idx) => (
          <article
            key={item.id}
            className="group rounded-3xl bg-white border border-parchment overflow-hidden shadow-sm hover:shadow-lg hover:border-gold/60 transition-all flex flex-col justify-between"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View full size: ${item.title}`}
              className="relative w-full overflow-hidden bg-vellum text-left cursor-pointer focus:outline-none"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                  aspect === "portrait" ? "h-72 object-top" : "h-56"
                }`}
              />
              <span className="absolute top-3 left-3 rounded-full bg-obsidian/85 backdrop-blur-sm text-gold-light px-3 py-1 text-[11px] font-semibold">
                {item.badge}
              </span>
              <span className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white/90 text-obsidian flex items-center justify-center shadow-md opacity-85 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-4 h-4" />
              </span>
            </button>

            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                {item.subtitle && (
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                    {item.subtitle}
                  </div>
                )}
                <h2 className="font-serif text-xl font-semibold text-obsidian mt-1 leading-snug">
                  {item.title}
                </h2>
                <p className="text-xs sm:text-sm text-graphite leading-relaxed mt-2">
                  {item.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="mt-4 text-left text-xs font-semibold text-obsidian hover:text-gold-dark underline underline-offset-4 cursor-pointer"
              >
                Inspect High-Resolution View →
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-obsidian/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={handleClose}
        >
          <div
            className="relative w-full max-w-4xl rounded-3xl bg-white overflow-hidden shadow-2xl border border-white/20 max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="px-5 py-3.5 bg-obsidian text-ivory flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="text-[11px] text-gold-light font-semibold uppercase tracking-wider">
                  {activeItem.badge} • {activeIndex + 1} / {filtered.length}
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-semibold truncate">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close lightbox"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image Display */}
            <div className="relative bg-[#0E121A] flex items-center justify-center overflow-auto max-h-[65vh] p-4">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[60vh] w-auto object-contain rounded-lg"
              />
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous item"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-obsidian flex items-center justify-center shadow-lg cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next item"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-obsidian flex items-center justify-center shadow-lg cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Caption Footer */}
            <div className="p-5 bg-ivory border-t border-parchment">
              <p className="text-sm text-graphite leading-relaxed">
                {activeItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
