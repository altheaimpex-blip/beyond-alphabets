"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { Download, Eraser, PenTool, Sparkles, CheckCircle2 } from "lucide-react";
import { WhatsAppButton } from "./ModernButtons";

interface Point {
  x: number;
  y: number;
  t: number;
}

interface Telemetry {
  strokes: number;
  slopeLabel: string;
  rhythmLabel: string;
  spanLabel: string;
  insight: string;
}

export function SignatureCanvasStudio() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const allStrokesRef = useRef<Point[][]>([]);
  const currentStrokeRef = useRef<Point[]>([]);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [telemetry, setTelemetry] = useState<Telemetry | null>(null);
  const [inkColor, setInkColor] = useState<"#131822" | "#1E3A8A">("#131822");

  const drawGuideBackground = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.fillStyle = "#FAF7F2";
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(182, 141, 64, 0.25)";
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(28, h * 0.68);
    ctx.lineTo(w - 28, h * 0.68);
    ctx.stroke();

    ctx.strokeStyle = "rgba(182, 141, 64, 0.12)";
    ctx.beginPath();
    ctx.moveTo(28, h * 0.34);
    ctx.lineTo(w - 28, h * 0.34);
    ctx.stroke();
    ctx.setLineDash([]);
  }, []);

  const redrawAll = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = canvas.width / dpr;
    const height = canvas.height / dpr;
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawGuideBackground(ctx, width, height);

    ctx.strokeStyle = inkColor;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    for (const stroke of allStrokesRef.current) {
      if (stroke.length < 2) continue;
      for (let i = 1; i < stroke.length; i++) {
        const prev = stroke[i - 1];
        const curr = stroke[i];
        const dist = Math.hypot(curr.x - prev.x, curr.y - prev.y);
        const dt = Math.max(1, curr.t - prev.t);
        const speed = dist / dt;
        ctx.lineWidth = Math.max(1.8, Math.min(4.2, 3.8 - speed * 0.65));
        ctx.beginPath();
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(curr.x, curr.y);
        ctx.stroke();
      }
    }
    ctx.restore();
  }, [drawGuideBackground, inkColor]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(300, Math.floor(rect.width * dpr));
      canvas.height = Math.max(220, Math.floor(rect.height * dpr));
      redrawAll();
    };

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [redrawAll]);

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      t: performance.now(),
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pt = getPos(e);
    currentStrokeRef.current = [pt];
    allStrokesRef.current.push(currentStrokeRef.current);
    setHasDrawn(true);
    setTelemetry(null);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const pt = getPos(e);
    currentStrokeRef.current.push(pt);
    redrawAll();
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
    currentStrokeRef.current = [];
  };

  const handleClear = () => {
    allStrokesRef.current = [];
    currentStrokeRef.current = [];
    setHasDrawn(false);
    setTelemetry(null);
    redrawAll();
  };

  const handleAnalyze = () => {
    const points = allStrokesRef.current.flat();
    if (points.length < 6) return;

    const xs = points.map((p) => p.x);
    const ys = points.map((p) => p.y);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);

    const spanX = maxX - minX;
    const spanY = Math.max(1, maxY - minY);

    const firstThird = points.slice(0, Math.max(1, Math.floor(points.length / 3)));
    const lastThird = points.slice(Math.floor((points.length * 2) / 3));
    const avgYStart =
      firstThird.reduce((acc, p) => acc + p.y, 0) / firstThird.length;
    const avgYEnd =
      lastThird.reduce((acc, p) => acc + p.y, 0) / lastThird.length;
    const deltaY = avgYStart - avgYEnd;

    let slopeLabel = "Balanced Horizontal Baseline";
    if (deltaY > 12) slopeLabel = "Ascending (+Optimism & Drive)";
    else if (deltaY < -12) slopeLabel = "Descending (-Fatigue / Caution)";

    const strokeCount = allStrokesRef.current.length;
    const rhythmLabel =
      strokeCount <= 3
        ? "Fluid Connected Rhythm"
        : strokeCount <= 7
          ? "Measured Analytical Tempo"
          : "Segmented / High Detail Focus";

    const aspectRatio = spanX / spanY;
    const spanLabel =
      aspectRatio > 2.6
        ? "Expansive Public Projection"
        : aspectRatio > 1.5
          ? "Proportioned Executive Balance"
          : "Compact Guarded Boundary";

    const insight = `Your sample shows ${slopeLabel.toLowerCase()} with ${rhythmLabel.toLowerCase()} (${strokeCount} strokes) and ${spanLabel.toLowerCase()}. While digital touchpads capture broad geometry, authentic ballpoint pen pressure on unlined paper reveals 116 subconscious traits—connect with Rahul Puranik on WhatsApp for a master reading.`;

    setTelemetry({
      strokes: strokeCount,
      slopeLabel,
      rhythmLabel,
      spanLabel,
      insight,
    });
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "beyond-alphabets-signature-sample.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const waMessage = telemetry
    ? `Hello Rahul sir, I tried the Signature Studio on BeyondAlphabets.com (${telemetry.slopeLabel}, ${telemetry.rhythmLabel}, ${telemetry.strokes} strokes). I would love to book an official Signature Analysis & Redefinition consultation.`
    : "Hello Rahul sir, I explored the Signature Studio on BeyondAlphabets.com and would like to book an official Signature Analysis consultation.";

  return (
    <div className="rounded-3xl bg-white border border-parchment shadow-[0_24px_60px_-24px_rgba(19,24,34,0.16)] overflow-hidden">
      <div className="bg-obsidian text-ivory px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <PenTool className="w-4 h-4 text-gold-light" />
          <span className="font-serif text-lg font-semibold">
            Interactive Digital Signature Pad
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-ivory/70 mr-1">Ink:</span>
          <button
            type="button"
            onClick={() => setInkColor("#131822")}
            aria-label="Obsidian black ink"
            className={`w-6 h-6 rounded-full bg-[#131822] border-2 cursor-pointer ${
              inkColor === "#131822" ? "border-gold-light scale-110" : "border-white/30"
            }`}
          />
          <button
            type="button"
            onClick={() => setInkColor("#1E3A8A")}
            aria-label="Royal blue ink"
            className={`w-6 h-6 rounded-full bg-[#1E3A8A] border-2 cursor-pointer ${
              inkColor === "#1E3A8A" ? "border-gold-light scale-110" : "border-white/30"
            }`}
          />
        </div>
      </div>

      <div className="p-6 sm:p-8 space-y-5">
        <div className="relative rounded-2xl border-2 border-dashed border-gold/40 overflow-hidden bg-ivory">
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="w-full h-64 sm:h-72 touch-none cursor-crosshair block"
            aria-label="Draw your signature here using mouse or touch"
          />
          {!hasDrawn && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-4">
              <span className="font-script text-3xl text-gold-dark/50">Sign naturally here</span>
              <span className="text-xs text-muted mt-1">
                Use mouse, trackpad, stylus, or finger on mobile
              </span>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleAnalyze}
              disabled={!hasDrawn}
              className="btn-sheen inline-flex items-center gap-2 rounded-full bg-obsidian text-ivory px-5 py-2.5 text-sm font-semibold disabled:opacity-40 hover:bg-[#1E2738] transition-all cursor-pointer disabled:cursor-not-allowed"
            >
              <Sparkles className="w-4 h-4 text-gold-light" />
              <span>Preview Stroke Telemetry</span>
            </button>
            <button
              type="button"
              onClick={handleClear}
              disabled={!hasDrawn}
              className="inline-flex items-center gap-1.5 rounded-full border border-parchment bg-ivory hover:bg-vellum text-graphite px-4 py-2.5 text-sm font-medium disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <Eraser className="w-4 h-4" />
              <span>Clear</span>
            </button>
            <button
              type="button"
              onClick={handleDownload}
              disabled={!hasDrawn}
              className="inline-flex items-center gap-1.5 rounded-full border border-parchment bg-white hover:bg-ivory text-graphite px-4 py-2.5 text-sm font-medium disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <Download className="w-4 h-4" />
              <span>Save PNG</span>
            </button>
          </div>

          <WhatsAppButton
            label="Send Inquiry on WhatsApp"
            message={waMessage}
            variant="solid"
          />
        </div>

        {/* Live Telemetry Readout */}
        {telemetry && (
          <div className="rounded-2xl bg-vellum/70 border border-gold/30 p-5 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              <CheckCircle2 className="w-4 h-4 text-[#128C7E]" />
              <span>Instant Geometry Readout</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl bg-white p-3.5 border border-parchment">
                <div className="text-[11px] uppercase tracking-wider text-muted">
                  Baseline Trend
                </div>
                <div className="text-sm font-semibold text-obsidian mt-1">
                  {telemetry.slopeLabel}
                </div>
              </div>
              <div className="rounded-xl bg-white p-3.5 border border-parchment">
                <div className="text-[11px] uppercase tracking-wider text-muted">
                  Stroke Continuity
                </div>
                <div className="text-sm font-semibold text-obsidian mt-1">
                  {telemetry.rhythmLabel} ({telemetry.strokes})
                </div>
              </div>
              <div className="rounded-xl bg-white p-3.5 border border-parchment">
                <div className="text-[11px] uppercase tracking-wider text-muted">
                  Spatial Projection
                </div>
                <div className="text-sm font-semibold text-obsidian mt-1">
                  {telemetry.spanLabel}
                </div>
              </div>
            </div>
            <p className="text-sm text-graphite leading-relaxed">{telemetry.insight}</p>
          </div>
        )}
      </div>
    </div>
  );
}
