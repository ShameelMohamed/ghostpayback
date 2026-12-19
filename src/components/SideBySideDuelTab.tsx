"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Bot,
  Calculator,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Database,
  Flame,
  Send,
  ShieldAlert,
  Sparkles,
  Timer,
  Zap,
} from "lucide-react";
import {
  SCENARIO_PRESETS,
  type DuelResult,
  type MemoryBankId,
  type MemoryType,
  type OutcomeType,
  type TelemetryMeta,
} from "@/lib/hindsight";

interface SideBySideDuelTabProps {
  bankId: MemoryBankId;
  query: string;
  onQueryChange: (q: string) => void;
  duel: DuelResult;
  onLogOutcome: (outcome: OutcomeType) => { latencyMs: number; summary: string };
  lastRetainFeedback: {
    outcome: OutcomeType;
    summary: string;
    latencyMs: number;
  } | null;
  telemetry: TelemetryMeta;
}

const MEMORY_TYPE_STYLES: Record<MemoryType, string> = {
  experience: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
  preference: "border-violet-500/30 bg-violet-500/10 text-violet-300",
  offset: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  dispute: "border-rose-500/30 bg-rose-500/10 text-rose-300",
  pattern: "border-amber-500/30 bg-amber-500/10 text-amber-300",
};

export function SideBySideDuelTab({
  bankId,
  query,
  onQueryChange,
  duel,
  onLogOutcome,
  lastRetainFeedback,
}: SideBySideDuelTabProps) {
  const [draftInput, setDraftInput] = useState(query);
  const [copiedSide, setCopiedSide] = useState<"hindsight" | null>(null);

  const presets = SCENARIO_PRESETS[bankId];

  const handleSelectPreset = (prompt: string) => {
    setDraftInput(prompt);
    onQueryChange(prompt);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftInput.trim()) return;
    onQueryChange(draftInput.trim());
  };

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(duel.hindsight.draftedMessage);
      setCopiedSide("hindsight");
      setTimeout(() => setCopiedSide(null), 1600);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div className="space-y-5">
      {/* Scenario Composer & Quick-Fill Buttons */}
      <section className="rounded-2xl border border-zinc-800/80 bg-[#111114] p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold text-zinc-100">
              Test a Bill-Split or IOU Reminder
            </h2>
            <p className="text-xs text-zinc-400">
              Pick a seeded scenario or enter any custom INR split prompt to compare stateless vs. Hindsight memory.
            </p>
          </div>
          <span className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-1 font-mono text-[11px] text-zinc-400">
            Live recall() on every prompt
          </span>
        </div>

        {/* Quick-Fill Scenario Buttons */}
        <div className="mb-3.5 flex flex-wrap gap-2">
          {presets.map((preset) => {
            const isActive = query === preset.prompt;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset.prompt)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition ${
                  isActive
                    ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-200 shadow-[0_0_18px_-6px_rgba(16,185,129,0.5)]"
                    : "border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-800/90 hover:text-zinc-100"
                }`}
              >
                <span>{preset.label}</span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                    isActive
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "bg-zinc-800 text-zinc-400"
                  }`}
                >
                  {preset.shortTag}
                </span>
              </button>
            );
          })}
        </div>

        {/* Custom Query Input */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={draftInput}
            onChange={(e) => setDraftInput(e.target.value)}
            placeholder="e.g., Remind Rohan about ₹450 pizza or Split ₹1,200 dinner with Ananya..."
            className="h-10 flex-1 rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-emerald-500/60 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 text-xs font-semibold text-zinc-950 transition hover:bg-emerald-400"
          >
            <Send className="h-3.5 w-3.5" />
            Run Duel
          </button>
        </form>
      </section>

      {/* Side-by-Side Comparison Panels */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* LEFT PANEL: Stateless LLM (No Memory) */}
        <article className="flex flex-col rounded-2xl border border-zinc-800/90 bg-[#111114] p-5">
          <div className="mb-4 flex items-start justify-between gap-3 border-b border-zinc-800/80 pb-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 text-zinc-400">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-zinc-200">
                  Stateless LLM (No Memory)
                </h3>
                <p className="text-xs text-zinc-500">
                  Fresh context window · Zero habit or offset awareness
                </p>
              </div>
            </div>
            <span className="shrink-0 rounded-full border border-rose-500/30 bg-rose-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-rose-300">
              0 memory_hits
            </span>
          </div>

          {/* Cold Output Metadata */}
          <div className="mb-4 grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-zinc-500">
                <Clock className="h-3.5 w-3.5 text-zinc-500" />
                Send Timing
              </div>
              <p className="mt-1 text-xs font-medium text-zinc-300">
                Immediate (Unscheduled)
              </p>
            </div>
            <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-zinc-500">
                <Timer className="h-3.5 w-3.5 text-rose-400" />
                Predicted Settle
              </div>
              <p className="mt-1 text-xs font-medium text-rose-300">
                {duel.stateless.predictedSettleHours}
              </p>
            </div>
          </div>

          {/* Generic Drafted Message */}
          <div className="mb-4 rounded-xl border border-zinc-800 bg-zinc-950/90 p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Drafted Reminder · {duel.stateless.toneLabel}
              </span>
              <span className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                No Offset Math
              </span>
            </div>
            <p className="whitespace-pre-line text-sm leading-relaxed text-zinc-300">
              {duel.stateless.message}
            </p>
          </div>

          {/* Blind Spots */}
          <div className="mt-auto rounded-xl border border-rose-500/20 bg-rose-950/15 p-4">
            <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold text-rose-300">
              <AlertTriangle className="h-4 w-4 text-rose-400" />
              Stateless Blind Spots
            </div>
            <ul className="space-y-2">
              {duel.stateless.blindSpots.map((spot) => (
                <li key={spot} className="flex items-start gap-2 text-xs text-zinc-300">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                  <span>{spot}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>

        {/* RIGHT PANEL: GhostPayback + Hindsight */}
        <article className="flex flex-col rounded-2xl border border-emerald-500/35 bg-[#111114] p-5 shadow-[0_0_40px_-15px_rgba(16,185,129,0.25)]">
          <div className="mb-4 flex flex-wrap items-start justify-between gap-2 border-b border-zinc-800/80 pb-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/40 bg-emerald-500/15 text-emerald-400">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-zinc-50">
                  GhostPayback + Hindsight
                </h3>
                <p className="text-xs text-emerald-300/80">
                  Memory-grounded tone, timing, receipts &amp; offset math
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
              <span className="inline-flex items-center gap-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 text-cyan-300">
                <Database className="h-2.5 w-2.5" />
                {duel.telemetry.bankId}
              </span>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
                {duel.telemetry.memoryHits} hits
              </span>
              <span className="inline-flex items-center gap-0.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-amber-300">
                <Zap className="h-2.5 w-2.5" />
                {duel.telemetry.latencyMs}ms
              </span>
            </div>
          </div>

          {/* Recalled Memory Cards */}
          <div className="mb-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[11px] font-medium text-zinc-400">
                recall(&quot;{duel.targetPerson ?? "group"}&quot;) → Top Relevant Memories
              </span>
              <span className="font-mono text-[10px] text-zinc-500">
                12h timestamps · ranked by confidence
              </span>
            </div>
            <div className="space-y-2">
              {duel.hindsight.recalled.map((mem) => (
                <div
                  key={mem.id}
                  className={`rounded-xl border p-3 transition ${
                    mem.isNew
                      ? "border-emerald-500/50 bg-emerald-500/10"
                      : "border-zinc-800/90 bg-zinc-950/75"
                  }`}
                >
                  <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`rounded border px-1.5 py-0.5 font-mono text-[10px] uppercase ${MEMORY_TYPE_STYLES[mem.type]}`}
                      >
                        {mem.type}
                      </span>
                      {mem.isNew && (
                        <span className="rounded bg-emerald-500 px-1.5 py-0.5 font-mono text-[9px] font-bold text-zinc-950">
                          LIVE RETAINED
                        </span>
                      )}
                      <span className="font-mono text-[10px] text-zinc-500">
                        {mem.timestamp}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-emerald-300">
                      {Math.round(mem.score * 100)}% conf
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-200">{mem.content}</p>
                  <p className="mt-1 font-mono text-[10px] text-zinc-500">
                    Signal: {mem.matchReason}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Best Send Time, Tone & Offset Math */}
          <div className="mb-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/80 p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-zinc-400">
                <Clock className="h-3.5 w-3.5 text-cyan-400" />
                Best Send Time
              </div>
              <p className="mt-1 text-xs font-semibold text-zinc-100">
                {duel.hindsight.bestSendTime}
              </p>
              <p className="mt-0.5 text-[11px] text-zinc-500">
                {duel.hindsight.channelHint}
              </p>
            </div>

            <div
              className={`rounded-xl border p-3 ${
                duel.hindsight.offsetMath.hasOffset
                  ? "border-emerald-500/40 bg-emerald-500/10"
                  : "border-zinc-800/80 bg-zinc-950/80"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[11px] text-zinc-400">
                  <Calculator className="h-3.5 w-3.5 text-emerald-400" />
                  Offset Math
                </div>
                <span className="font-mono text-xs font-bold text-emerald-300">
                  Net ₹{duel.hindsight.offsetMath.netAmount.toLocaleString("en-IN")}
                </span>
              </div>
              <p className="mt-1 text-[11px] leading-snug text-zinc-200">
                {duel.hindsight.offsetMath.explanation}
              </p>
            </div>
          </div>

          {/* Live Adaptation Note (if user logged an outcome) */}
          {duel.hindsight.adaptationNote && (
            <div className="mb-4 flex items-start gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-2.5 text-xs text-cyan-200">
              <Flame className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
              <span>{duel.hindsight.adaptationNote}</span>
            </div>
          )}

          {/* Exact Drafted Message */}
          <div className="mb-4 rounded-xl border border-emerald-500/30 bg-zinc-950 p-4">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                  Tailored Draft · {duel.hindsight.toneStrategy}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] text-emerald-300">
                  Est. settle: {duel.hindsight.predictedSettleHours}
                </span>
                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex cursor-pointer items-center gap-1 rounded border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-[11px] text-zinc-300 transition hover:border-zinc-700 hover:text-zinc-100"
                >
                  {copiedSide === "hindsight" ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>
            <p className="whitespace-pre-line text-sm leading-relaxed text-zinc-100">
              {duel.hindsight.draftedMessage}
            </p>
          </div>

          {/* Log Outcome -> Live retain() */}
          <div className="mt-auto rounded-xl border border-zinc-800 bg-zinc-950/80 p-3.5">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-zinc-200">
                Log Outcome{" "}
                <span className="font-mono font-normal text-emerald-400">
                  → retain()
                </span>
              </span>
              <span className="text-[11px] text-zinc-500">
                Writes live memory card &amp; updates recall
              </span>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => onLogOutcome("paid_on_time")}
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/20"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Paid on Time
              </button>
              <button
                type="button"
                onClick={() => onLogOutcome("delayed_excuse")}
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-amber-500/35 bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-300 transition hover:bg-amber-500/20"
              >
                <Clock className="h-3.5 w-3.5" />
                Delayed / Excuse
              </button>
              <button
                type="button"
                onClick={() => onLogOutcome("disputed")}
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-300 transition hover:bg-rose-500/20"
              >
                <ShieldAlert className="h-3.5 w-3.5" />
                Disputed
              </button>
            </div>

            {lastRetainFeedback && (
              <div className="mt-2.5 flex items-center justify-between gap-2 rounded-lg border border-emerald-500/25 bg-emerald-950/30 px-2.5 py-1.5 font-mono text-[11px] text-emerald-300">
                <span className="truncate">
                  ✓ retain(): {lastRetainFeedback.summary}
                </span>
                <span className="shrink-0 text-emerald-400/80">
                  {lastRetainFeedback.latencyMs}ms
                </span>
              </div>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
