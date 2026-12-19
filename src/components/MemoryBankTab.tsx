"use client";

import { useState } from "react";
import {
  Brain,
  CheckCircle2,
  Clock,
  Lightbulb,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Zap,
} from "lucide-react";
import type {
  MemoryBankId,
  MemoryItem,
  MemoryType,
  ReflectResult,
} from "@/lib/hindsight";

interface MemoryBankTabProps {
  bankId: MemoryBankId;
  memories: MemoryItem[];
  onRetainManual: (params: { content: string; type: MemoryType }) => {
    latencyMs: number;
  };
  onDeleteMemory: (id: string) => void;
  reflectResult: ReflectResult | null;
  onRunReflect: () => void;
}

const MEMORY_TYPE_STYLES: Record<MemoryType, string> = {
  experience: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
  preference: "border-violet-500/30 bg-violet-500/10 text-violet-300",
  offset: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  dispute: "border-rose-500/30 bg-rose-500/10 text-rose-300",
  pattern: "border-amber-500/30 bg-amber-500/10 text-amber-300",
};

const QUICK_RETAIN_EXAMPLES: Record<MemoryBankId, { text: string; type: MemoryType }[]> = {
  "roommates-chennai": [
    {
      text: "Rohan promised to GPay ₹300 after Friday evening cricket match — send a light meme at 8:30 PM.",
      type: "experience",
    },
    {
      text: "Ananya paid ₹480 for Zepto milk & bread restock on Thursday morning — credit ₹120/roommate.",
      type: "offset",
    },
    {
      text: "Vikram questioned a ₹180 delivery surge fee on Zomato — always show checkout screenshot.",
      type: "dispute",
    },
  ],
  "goa-trip-2026": [
    {
      text: "Arjun paid ₹600 cash for Baga beach parking — offset ₹150 per friend tonight.",
      type: "offset",
    },
    {
      text: "Dev prefers PhonePe links with itemized fuel + toll split after 8:00 PM.",
      type: "preference",
    },
  ],
};

export function MemoryBankTab({
  bankId,
  memories,
  onRetainManual,
  onDeleteMemory,
  reflectResult,
  onRunReflect,
}: MemoryBankTabProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<MemoryType | "all">("all");
  const [newContent, setNewContent] = useState("");
  const [newType, setNewType] = useState<MemoryType>("experience");
  const [retainToast, setRetainToast] = useState<string | null>(null);

  const filtered = memories.filter((m) => {
    if (typeFilter !== "all" && m.type !== typeFilter) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      m.content.toLowerCase().includes(q) ||
      m.entities.some((e) => e.toLowerCase().includes(q)) ||
      m.type.toLowerCase().includes(q)
    );
  });

  const handleRetainSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContent.trim()) return;
    const res = onRetainManual({ content: newContent.trim(), type: newType });
    setNewContent("");
    setRetainToast(`retain() indexed memory into ${bankId} (${res.latencyMs} ms)`);
    setTimeout(() => setRetainToast(null), 3000);
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* LEFT: Manual retain() + Searchable Memory Bank */}
      <div className="space-y-5 lg:col-span-7">
        {/* Manual retain() Composer */}
        <section className="rounded-2xl border border-zinc-800/80 bg-[#111114] p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-zinc-100">
                Retain New Event or Excuse{" "}
                <span className="font-mono text-emerald-400">retain()</span>
              </h2>
              <p className="text-xs text-zinc-400">
                Add a real roommate habit, UPI preference, excuse, or recurring bill offset directly to{" "}
                <span className="font-mono text-cyan-300">{bankId}</span>.
              </p>
            </div>
          </div>

          <form onSubmit={handleRetainSubmit} className="space-y-3">
            <textarea
              rows={2}
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder='e.g., "Rohan said stipend hits Monday bro — responds within 5 mins to a meme after 8:00 PM."'
              className="w-full resize-none rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-emerald-500/60 focus:outline-none"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  ["experience", "preference", "offset", "dispute", "pattern"] as MemoryType[]
                ).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setNewType(t)}
                    className={`cursor-pointer rounded-md border px-2 py-1 font-mono text-[10px] uppercase transition ${
                      newType === t
                        ? MEMORY_TYPE_STYLES[t]
                        : "border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <button
                type="submit"
                disabled={!newContent.trim()}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 text-xs font-semibold text-zinc-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Plus className="h-3.5 w-3.5" />
                Retain Memory
              </button>
            </div>
          </form>

          {/* Quick-fill chips */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-zinc-800/80 pt-3">
            <span className="text-[11px] text-zinc-500">Quick fill:</span>
            {QUICK_RETAIN_EXAMPLES[bankId].map((ex, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setNewContent(ex.text);
                  setNewType(ex.type);
                }}
                className="cursor-pointer truncate rounded-md border border-zinc-800 bg-zinc-900/70 px-2 py-1 text-[11px] text-zinc-300 transition hover:border-zinc-700 hover:text-zinc-100"
              >
                + {ex.text.slice(0, 44)}…
              </button>
            ))}
          </div>

          {retainToast && (
            <div className="mt-3 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 font-mono text-xs text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              {retainToast}
            </div>
          )}
        </section>

        {/* Searchable Memory List */}
        <section className="rounded-2xl border border-zinc-800/80 bg-[#111114] p-5">
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-zinc-100">
              Retained Memories ({filtered.length}
              {filtered.length !== memories.length ? ` of ${memories.length}` : ""})
            </h3>
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search person, UPI, Wi-Fi..."
                className="h-8.5 w-full rounded-lg border border-zinc-800 bg-zinc-950 pl-8 pr-3 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-emerald-500/60 focus:outline-none"
              />
            </div>
          </div>

          {/* Filter Pills */}
          <div className="mb-3.5 flex flex-wrap gap-1.5">
            {(["all", "experience", "preference", "offset", "dispute", "pattern"] as const).map(
              (f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setTypeFilter(f)}
                  className={`cursor-pointer rounded-md border px-2 py-1 font-mono text-[10px] uppercase transition ${
                    typeFilter === f
                      ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-300"
                      : "border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {f}
                </button>
              )
            )}
          </div>

          {/* Memory Cards */}
          <div className="space-y-2.5">
            {filtered.length === 0 ? (
              <div className="rounded-xl border border-dashed border-zinc-800 py-8 text-center text-xs text-zinc-500">
                No memories match &quot;{searchQuery}&quot; in{" "}
                <span className="font-mono text-zinc-400">{bankId}</span>.
              </div>
            ) : (
              filtered.map((mem) => (
                <div
                  key={mem.id}
                  className={`group rounded-xl border p-3.5 transition ${
                    mem.isNew
                      ? "border-emerald-500/40 bg-emerald-500/5"
                      : "border-zinc-800/90 bg-zinc-950/75 hover:border-zinc-700"
                  }`}
                >
                  <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`rounded border px-1.5 py-0.5 font-mono text-[10px] uppercase ${MEMORY_TYPE_STYLES[mem.type]}`}
                      >
                        {mem.type}
                      </span>
                      {mem.isNew && (
                        <span className="rounded bg-emerald-500 px-1.5 py-0.5 font-mono text-[9px] font-bold text-zinc-950">
                          NEW
                        </span>
                      )}
                      <span className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
                        {mem.source}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-zinc-500">
                        <Clock className="h-2.5 w-2.5" />
                        {mem.timestamp}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-zinc-400">
                        {Math.round(mem.baseConfidence * 100)}% salience
                      </span>
                      {mem.source !== "seed" && (
                        <button
                          type="button"
                          onClick={() => onDeleteMemory(mem.id)}
                          aria-label="Delete memory"
                          className="cursor-pointer rounded p-1 text-zinc-500 transition hover:bg-rose-500/15 hover:text-rose-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed text-zinc-200">{mem.content}</p>

                  <div className="mt-2 flex flex-wrap gap-1">
                    {mem.entities.map((ent) => (
                      <span
                        key={ent}
                        className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400"
                      >
                        #{ent}
                      </span>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>

      {/* RIGHT: Reflect on Group Habits */}
      <aside className="lg:col-span-5">
        <div className="sticky top-20 rounded-2xl border border-violet-500/30 bg-[#111114] p-5 shadow-[0_0_40px_-15px_rgba(139,92,246,0.25)]">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-violet-500/40 bg-violet-500/15 text-violet-300">
                <Brain className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-zinc-100">
                  Hindsight <span className="font-mono text-violet-300">reflect()</span>
                </h2>
                <p className="text-xs text-zinc-400">
                  Synthesize higher-order group habits from {memories.length} memories
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onRunReflect}
            className="mb-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-500 px-4 py-2.5 text-xs font-semibold text-zinc-950 shadow-lg shadow-violet-500/20 transition hover:brightness-110"
          >
            <Sparkles className="h-4 w-4" />
            Reflect on Group Habits
          </button>

          {!reflectResult ? (
            <div className="rounded-xl border border-dashed border-zinc-800 bg-zinc-950/60 p-6 text-center">
              <Lightbulb className="mx-auto mb-2 h-6 w-6 text-violet-400/70" />
              <p className="text-xs font-medium text-zinc-300">
                No reflection generated yet for{" "}
                <span className="font-mono text-cyan-300">{bankId}</span>
              </p>
              <p className="mt-1 text-[11px] text-zinc-500">
                Click &quot;Reflect on Group Habits&quot; to distill 3 actionable timing, offset, and dispute-prevention policies from the bank.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-violet-500/25 bg-violet-500/10 px-3 py-2 font-mono text-[10px] text-violet-200">
                <span>
                  Scanned {reflectResult.telemetry.scannedCount} memories ·{" "}
                  {reflectResult.generatedAt}
                </span>
                <span className="inline-flex items-center gap-0.5 text-amber-300">
                  <Zap className="h-3 w-3" />
                  {reflectResult.telemetry.latencyMs}ms
                </span>
              </div>

              {reflectResult.insights.map((insight, index) => (
                <div
                  key={insight.id}
                  className="rounded-xl border border-zinc-800 bg-zinc-950/90 p-4"
                >
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span className="rounded border border-violet-500/30 bg-violet-500/10 px-1.5 py-0.5 font-mono text-[10px] text-violet-300">
                      0{index + 1} · {insight.category}
                    </span>
                    <span className="font-mono text-[10px] text-emerald-300">
                      {Math.round(insight.confidence * 100)}% conf · {insight.supportingMemories} mems
                    </span>
                  </div>
                  <h3 className="text-xs font-semibold text-zinc-100">
                    {insight.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {insight.summary}
                  </p>
                  <div className="mt-2.5 rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-2.5 py-2 text-[11px] leading-snug text-emerald-200">
                    <span className="font-mono font-semibold text-emerald-400">
                      Policy:{" "}
                    </span>
                    {insight.action}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
