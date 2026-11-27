"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";

const CASE_PATTERNS = [
  {
    id: "self-sabotage",
    label: "Self-Cancellation Slash",
    title: "Removing Subconscious Self-Sabotage",
    beforeSummary:
      "A sharp horizontal or backward strike slicing through the middle of the surname often reflects self-criticism, unnecessary second-guessing, and stalled personal momentum.",
    afterSummary:
      "Replacing the cross-slash with an open, supportive left-to-right underscore anchors personal conviction and clears mental hesitation.",
    beforePath:
      "M70 120 C 80 55, 130 50, 122 92 C 115 128, 86 126, 132 108 C 165 94, 185 112, 222 106 C 258 100, 290 116, 330 110 M 340 105 L 55 112",
    afterPath:
      "M70 130 C 78 52, 132 45, 128 88 C 124 124, 92 126, 140 106 C 174 92, 196 108, 236 96 C 272 86, 306 94, 360 76",
    afterUnderline: "M90 156 C 185 144, 278 136, 365 126",
  },
  {
    id: "descending",
    label: "Descending Baseline",
    title: "Shifting Fatigue into Ascending Drive",
    beforeSummary:
      "Downward-drifting signature strokes frequently correlate with burnout, declining optimism, and carrying excessive unshared emotional weight.",
    afterSummary:
      "Training an organic 5°–8° ascending rhythm restores forward momentum, goal clarity, and composed executive stamina.",
    beforePath:
      "M65 78 C 82 40, 122 52, 114 90 C 142 86, 174 102, 210 114 C 250 128, 294 142, 355 162",
    afterPath:
      "M65 138 C 78 68, 126 56, 120 104 C 152 96, 190 92, 236 86 C 282 78, 326 70, 380 54",
    afterUnderline: "M82 162 C 180 148, 286 130, 382 110",
  },
  {
    id: "cramped",
    label: "Cramped & Closed Identity",
    title: "Opening Executive Visibility & Trust",
    beforeSummary:
      "Microscopic, tightly compressed signatures without legible initial definition often signal guarded isolation or reluctance to claim earned leadership.",
    afterSummary:
      "Balancing the lead capital proportion with airy middle-zone spacing projects approachable authority and clear professional boundaries.",
    beforePath:
      "M140 112 C 145 96, 160 96, 158 114 C 166 104, 176 116, 184 108 C 194 100, 204 118, 216 110 C 228 104, 238 116, 252 112",
    afterPath:
      "M72 132 C 62 56, 124 44, 134 78 C 140 102, 98 118, 132 122 C 164 124, 188 94, 218 108 C 248 122, 276 86, 314 102 C 338 112, 360 96, 392 84",
    afterUnderline: "M100 154 C 192 146, 290 138, 388 128",
  },
];

export function BeforeAfterSignature() {
  const [selectedId, setSelectedId] = useState(CASE_PATTERNS[0].id);
  const [viewMode, setViewMode] = useState<"split" | "after">("split");

  const active =
    CASE_PATTERNS.find((c) => c.id === selectedId) || CASE_PATTERNS[0];

  return (
    <div className="rounded-3xl bg-white border border-parchment shadow-sm p-6 sm:p-8 lg:p-10 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
            Graphotherapy Pattern Showcase
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-obsidian mt-1">
            {active.title}
          </h3>
        </div>

        {/* Archetype Pills */}
        <div className="flex flex-wrap gap-2">
          {CASE_PATTERNS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedId(c.id)}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                c.id === selectedId
                  ? "bg-obsidian text-ivory shadow-sm"
                  : "bg-ivory text-graphite border border-parchment hover:border-gold"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Before */}
        <div
          className={`rounded-2xl border p-5 sm:p-6 transition-all ${
            viewMode === "after"
              ? "opacity-55 border-parchment bg-ivory/60"
              : "border-crimson/25 bg-[#FDF8F8]"
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-crimson">
              <XCircle className="w-4 h-4" />
              Before Modification
            </span>
            <span className="text-[11px] font-medium text-muted">
              Limiting Subconscious Cue
            </span>
          </div>
          <div className="rounded-xl bg-white border border-parchment/80 p-4 bg-archival-grid">
            <svg viewBox="0 0 440 200" className="w-full h-36">
              <line
                x1="28"
                y1="138"
                x2="412"
                y2="138"
                stroke="#8C2323"
                strokeOpacity="0.22"
                strokeDasharray="4 4"
              />
              <path
                d={active.beforePath}
                fill="none"
                stroke="#475263"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <p className="text-sm text-graphite leading-relaxed mt-4">
            {active.beforeSummary}
          </p>
        </div>

        {/* After */}
        <div className="rounded-2xl border border-[#128C7E]/30 bg-[#F6FBF9] p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0F766A]">
              <CheckCircle2 className="w-4 h-4" />
              After Graphotherapy Refinement
            </span>
            <span className="text-[11px] font-medium text-gold-dark">
              Balanced Executive Flow
            </span>
          </div>
          <div className="rounded-xl bg-white border border-gold/30 p-4 bg-archival-grid">
            <svg viewBox="0 0 440 200" className="w-full h-36">
              <line
                x1="28"
                y1="146"
                x2="412"
                y2="112"
                stroke="#B68D40"
                strokeOpacity="0.35"
                strokeDasharray="4 4"
              />
              <path
                d={active.afterPath}
                fill="none"
                stroke="#131822"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={active.afterUnderline}
                fill="none"
                stroke="#B68D40"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <p className="text-sm text-graphite leading-relaxed mt-4">
            {active.afterSummary}
          </p>
        </div>
      </div>

      {/* View Mode Helper */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-parchment text-xs text-muted">
        <div className="flex items-center gap-2">
          <ArrowRight className="w-3.5 h-3.5 text-gold-dark" />
          <span>
            Every signature redesign by Rahul Puranik is customized to your full
            handwriting sample—never a generic font template.
          </span>
        </div>
        <button
          type="button"
          onClick={() =>
            setViewMode((prev) => (prev === "split" ? "after" : "split"))
          }
          className="text-obsidian font-semibold underline underline-offset-4 hover:text-gold-dark cursor-pointer"
        >
          {viewMode === "split"
            ? "Spotlight Transformed Signature"
            : "Compare Side-by-Side"}
        </button>
      </div>
    </div>
  );
}
