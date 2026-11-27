"use client";

import { useState } from "react";
import { Compass, Layers, ShieldAlert, Sparkles, TrendingUp } from "lucide-react";

const ZONES = [
  {
    id: "initial",
    code: "01",
    title: "Lead Capital Initial",
    subtitle: "Public Persona & First Impression",
    insight:
      "A clear, stately capital letter signals strong self-concept and decisiveness in professional introductions. Overly cramped or cut-through initials reflect internal hesitation or self-sabotage.",
    cx: 112,
    cy: 114,
    icon: Sparkles,
  },
  {
    id: "baseline",
    code: "02",
    title: "Baseline Trajectory",
    subtitle: "Ambition & Emotional Stamina",
    insight:
      "A gently ascending or horizontal baseline reflects optimism, resilience under pressure, and steady execution. Drooping baselines frequently appear during burnout or indecisive cycles.",
    cx: 268,
    cy: 158,
    icon: TrendingUp,
  },
  {
    id: "slant",
    code: "03",
    title: "Stroke Slant & Flow",
    subtitle: "Communication & Analytical Balance",
    insight:
      "Consistent forward or balanced vertical slant reveals how openly you engage teams versus leaning on independent logic. Erratic shifts signal inner conflict between public confidence and private stress.",
    cx: 252,
    cy: 96,
    icon: Compass,
  },
  {
    id: "underline",
    code: "04",
    title: "Supportive Underline",
    subtitle: "Self-Reliance & Authority",
    insight:
      "A single clean left-to-right base stroke reinforces conviction without rigidity. By contrast, a line cutting backwards through the name often acts as a subconscious cancellation of one's own effort.",
    cx: 350,
    cy: 184,
    icon: Layers,
  },
  {
    id: "terminal",
    code: "05",
    title: "Terminal End Stroke",
    subtitle: "Goal Completion & Boundaries",
    insight:
      "As Rahul Puranik teaches, a signature is the last transit of the subconscious mind. An open upward finish invites future collaboration, whereas sharp hook-backs indicate defensive over-caution.",
    cx: 488,
    cy: 116,
    icon: ShieldAlert,
  },
];

export function SignatureAnatomyExplorer() {
  const [activeId, setActiveId] = useState(ZONES[0].id);
  const active = ZONES.find((z) => z.id === activeId) || ZONES[0];
  const ActiveIcon = active.icon;

  return (
    <div className="rounded-3xl bg-white border border-parchment shadow-[0_20px_60px_-24px_rgba(19,24,34,0.14)] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Interactive Vector Blueprint */}
        <div className="lg:col-span-7 bg-archival-grid bg-ivory p-6 sm:p-8 lg:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-parchment">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-gold-dark">
                Interactive Stroke Blueprint
              </span>
              <h3 className="font-serif text-2xl font-semibold text-obsidian mt-0.5">
                Anatomy of an Empowered Signature
              </h3>
            </div>
            <span className="hidden sm:inline-flex items-center rounded-full bg-vellum px-3 py-1 text-xs font-medium text-graphite border border-parchment">
              Click any marker (01–05)
            </span>
          </div>

          {/* Precision SVG Signature Diagram */}
          <div className="relative w-full py-4">
            <svg
              viewBox="0 0 560 250"
              className="w-full h-auto overflow-visible select-none"
              role="img"
              aria-label="Interactive signature anatomy diagram showing 5 graphological zones"
            >
              {/* Calibrated Guide Lines */}
              <line
                x1="36"
                y1="48"
                x2="524"
                y2="48"
                stroke="#B68D40"
                strokeOpacity="0.28"
                strokeDasharray="4 4"
              />
              <line
                x1="36"
                y1="172"
                x2="524"
                y2="148"
                stroke="#B68D40"
                strokeOpacity="0.55"
                strokeDasharray="6 4"
              />
              <text
                x="40"
                y="36"
                fill="#8A6520"
                fontSize="10"
                fontWeight="600"
                letterSpacing="1.5"
              >
                UPPER IDEATION ZONE
              </text>
              <text
                x="40"
                y="222"
                fill="#8A6520"
                fontSize="10"
                fontWeight="600"
                letterSpacing="1.5"
              >
                ASCENDING BASELINE (+6°)
              </text>

              {/* Stylized Signature Calligraphic Path */}
              <path
                pathLength={1}
                d="M78 164 C 68 92, 128 52, 142 82 C 152 104, 96 122, 92 146 C 90 162, 134 160, 166 132 C 180 118, 184 96, 198 114 C 210 130, 196 154, 214 148 C 232 142, 238 106, 254 92 C 260 88, 250 144, 268 144 C 282 144, 294 114, 308 116 C 322 118, 316 144, 336 138 C 362 130, 384 96, 404 124 C 414 138, 434 138, 488 116"
                fill="none"
                stroke="#131822"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="animate-draw-signature"
              />
              {/* Clean Left-to-Right Underline Stroke */}
              <path
                d="M110 198 C 210 184, 330 176, 448 166"
                fill="none"
                stroke="#B68D40"
                strokeWidth="2.6"
                strokeLinecap="round"
              />

              {/* Interactive Hotspots */}
              {ZONES.map((zone) => {
                const selected = zone.id === activeId;
                return (
                  <g
                    key={zone.id}
                    onClick={() => setActiveId(zone.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveId(zone.id);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${zone.title}`}
                    aria-pressed={selected}
                    className="cursor-pointer focus:outline-none"
                  >
                    {selected && (
                      <circle
                        cx={zone.cx}
                        cy={zone.cy}
                        r="22"
                        fill="#B68D40"
                        fillOpacity="0.18"
                      />
                    )}
                    <circle
                      cx={zone.cx}
                      cy={zone.cy}
                      r="14"
                      fill={selected ? "#131822" : "#FFFFFF"}
                      stroke={selected ? "#B68D40" : "#131822"}
                      strokeWidth="2"
                    />
                    <text
                      x={zone.cx}
                      y={zone.cy + 4}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fill={selected ? "#FAF7F2" : "#131822"}
                    >
                      {zone.code}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Mobile / Quick Selector Strip */}
          <div className="flex flex-wrap gap-2 pt-2">
            {ZONES.map((z) => (
              <button
                key={z.id}
                type="button"
                onClick={() => setActiveId(z.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                  z.id === activeId
                    ? "bg-obsidian text-ivory border-obsidian"
                    : "bg-white text-graphite border-parchment hover:border-gold"
                }`}
              >
                {z.code}. {z.title}
              </button>
            ))}
          </div>
        </div>

        {/* Diagnostic Output Card */}
        <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white">
          <div>
            <div className="inline-flex items-center gap-2.5 rounded-2xl bg-vellum px-4 py-2 text-obsidian mb-6">
              <ActiveIcon className="w-4 h-4 text-gold-dark" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Marker {active.code} Analysis
              </span>
            </div>

            <h4 className="font-serif text-2xl sm:text-3xl font-semibold text-obsidian">
              {active.title}
            </h4>
            <p className="text-sm font-semibold text-gold-dark mt-1">
              {active.subtitle}
            </p>

            <p className="text-graphite text-sm sm:text-base leading-relaxed mt-5">
              {active.insight}
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-parchment space-y-3">
            <div className="text-xs text-muted">
              Remember: Every stroke interacts with your natural handwriting. Never apply
              generic templates without personalized evaluation.
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-semibold text-obsidian">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ivory px-3 py-1.5 border border-parchment">
                116 Behavioral Traits Decoded
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ivory px-3 py-1.5 border border-parchment">
                15–30 Day Graphotherapy
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
