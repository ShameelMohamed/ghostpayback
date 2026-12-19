"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import {
  Brain,
  ExternalLink,
  Scale,
  TrendingUp,
} from "lucide-react";
import {
  SCENARIO_PRESETS,
  hindsight,
  type MemoryBankId,
  type MemoryType,
  type OutcomeType,
  type ReflectResult,
  type TelemetryMeta,
} from "@/lib/hindsight";
import { Header } from "./Header";
import { TelemetryBar } from "./TelemetryBar";
import { SideBySideDuelTab } from "./SideBySideDuelTab";
import { LearningCurveTab } from "./LearningCurveTab";
import { MemoryBankTab } from "./MemoryBankTab";

type ActiveTab = "duel" | "curve" | "bank";

export function GhostPaybackApp() {
  const allMemories = useSyncExternalStore(
    hindsight.subscribe,
    hindsight.getSnapshot,
    hindsight.getServerSnapshot
  );

  const [bankId, setBankId] = useState<MemoryBankId>("roommates-chennai");
  const [activeTab, setActiveTab] = useState<ActiveTab>("duel");
  const [query, setQuery] = useState<string>(SCENARIO_PRESETS["roommates-chennai"][0].prompt);
  const [justReset, setJustReset] = useState(false);
  const [lastRetainFeedback, setLastRetainFeedback] = useState<{
    outcome: OutcomeType;
    summary: string;
    latencyMs: number;
  } | null>(null);
  const [reflectByBank, setReflectByBank] = useState<
    Partial<Record<MemoryBankId, ReflectResult>>
  >({});
  const [lastTelemetryOverride, setLastTelemetryOverride] =
    useState<TelemetryMeta | null>(null);

  const bankMemories = useMemo(
    () => allMemories.filter((m) => m.bankId === bankId),
    [allMemories, bankId]
  );

  // Recomputes live whenever query, bankId, or bankMemories change
  const duel = useMemo(
    () => hindsight.runDuel(bankId, query, bankMemories),
    [bankId, query, bankMemories]
  );

  const currentTelemetry = lastTelemetryOverride ?? duel.telemetry;

  const handleBankChange = (nextBank: MemoryBankId) => {
    setBankId(nextBank);
    setQuery(SCENARIO_PRESETS[nextBank][0].prompt);
    setLastRetainFeedback(null);
    setLastTelemetryOverride(null);
  };

  const handleQueryChange = (nextQuery: string) => {
    setQuery(nextQuery);
    setLastRetainFeedback(null);
    setLastTelemetryOverride(null);
  };

  const handleResetDemo = () => {
    hindsight.resetDemo();
    setQuery(SCENARIO_PRESETS[bankId][0].prompt);
    setLastRetainFeedback(null);
    setReflectByBank({});
    setLastTelemetryOverride(null);
    setJustReset(true);
    setTimeout(() => setJustReset(false), 1800);
  };

  const handleLogOutcome = (outcome: OutcomeType) => {
    const person = duel.targetPerson ?? "Flatmate";
    const amountLabel = duel.hindsight.offsetMath.netAmount
      ? `₹${duel.hindsight.offsetMath.netAmount.toLocaleString("en-IN")}`
      : "split";

    let content = "";
    let type: MemoryType = "experience";

    if (outcome === "paid_on_time") {
      content = `${person} paid on time (${amountLabel}) via UPI after GhostPayback's calibrated nudge — tone & timing confirmed effective.`;
      type = "experience";
    } else if (outcome === "delayed_excuse") {
      content = `${person} delayed ${amountLabel} payment with an excuse ("will GPay after weekend") — add 24-hour light follow-up and direct UPI link.`;
      type = "pattern";
    } else {
      content = `${person} disputed the ${amountLabel} split ("send exact bill breakdown first") — enforce itemized receipt verification before next nudge.`;
      type = "dispute";
    }

    const res = hindsight.retain({
      bankId,
      content,
      type,
      source: "outcome",
      amountInr: duel.hindsight.offsetMath.netAmount,
    });

    setLastTelemetryOverride(res.telemetry);
    setLastRetainFeedback({
      outcome,
      summary: `${person} · ${outcome.replace(/_/g, " ")} saved`,
      latencyMs: res.telemetry.latencyMs,
    });

    return { latencyMs: res.telemetry.latencyMs, summary: content };
  };

  const handleRetainManual = (params: { content: string; type: MemoryType }) => {
    const res = hindsight.retain({
      bankId,
      content: params.content,
      type: params.type,
      source: "manual",
    });
    setLastTelemetryOverride(res.telemetry);
    return { latencyMs: res.telemetry.latencyMs };
  };

  const handleDeleteMemory = (id: string) => {
    hindsight.deleteMemory(id);
  };

  const handleRunReflect = () => {
    const res = hindsight.reflect(bankId);
    setReflectByBank((prev) => ({ ...prev, [bankId]: res }));
    setLastTelemetryOverride(res.telemetry);
  };

  const tabs: { id: ActiveTab; label: string; badge: string; icon: React.ReactNode }[] = [
    {
      id: "duel",
      label: "Side-by-Side Duel",
      badge: "Default",
      icon: <Scale className="h-4 w-4" />,
    },
    {
      id: "curve",
      label: "Learning Curve",
      badge: "1 → 5 → 20",
      icon: <TrendingUp className="h-4 w-4" />,
    },
    {
      id: "bank",
      label: "Memory Bank & Reflect",
      badge: `${bankMemories.length}`,
      icon: <Brain className="h-4 w-4" />,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        bankId={bankId}
        onBankChange={handleBankChange}
        retainedCount={bankMemories.length}
        onResetDemo={handleResetDemo}
        justReset={justReset}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-5 px-4 py-5 sm:px-6">
        {/* Live Hindsight Architecture Telemetry Badge */}
        <TelemetryBar
          telemetry={currentTelemetry}
          totalBankMemories={bankMemories.length}
        />

        {/* Primary Tab Navigation */}
        <nav
          aria-label="GhostPayback views"
          className="flex flex-wrap items-center gap-2 border-b border-zinc-800/80 pb-3"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id === "duel") setLastTelemetryOverride(null);
                }}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? "border-emerald-500/50 bg-emerald-500/12 text-emerald-200 shadow-[0_0_20px_-8px_rgba(16,185,129,0.5)]"
                    : "border-zinc-800/80 bg-[#111114] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                }`}
              >
                <span className={isActive ? "text-emerald-400" : "text-zinc-500"}>
                  {tab.icon}
                </span>
                <span>{tab.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                    isActive
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "bg-zinc-900 text-zinc-500"
                  }`}
                >
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Active Tab Content */}
        {activeTab === "duel" && (
          <SideBySideDuelTab
            key={bankId}
            bankId={bankId}
            query={query}
            onQueryChange={handleQueryChange}
            duel={duel}
            onLogOutcome={handleLogOutcome}
            lastRetainFeedback={lastRetainFeedback}
            telemetry={currentTelemetry}
          />
        )}

        {activeTab === "curve" && <LearningCurveTab />}

        {activeTab === "bank" && (
          <MemoryBankTab
            bankId={bankId}
            memories={bankMemories}
            onRetainManual={handleRetainManual}
            onDeleteMemory={handleDeleteMemory}
            reflectResult={reflectByBank[bankId] ?? null}
            onRunReflect={handleRunReflect}
          />
        )}
      </main>

      {/* Clean Developer Footer */}
      <footer className="mt-10 border-t border-zinc-800/80 bg-[#09090b]/90">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-xs text-zinc-500 sm:px-6">
          <div className="flex items-center gap-2 font-mono text-[11px]">
            <span className="text-zinc-300">GhostPayback</span>
            <span>·</span>
            <span>Client-side Hindsight Engine (localStorage)</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://github.com/vectorize-io/hindsight"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition hover:text-emerald-300"
            >
              Hindsight GitHub
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href="https://hindsight.vectorize.io/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition hover:text-emerald-300"
            >
              Hindsight Docs
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href="https://vectorize.io/what-is-agent-memory"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition hover:text-emerald-300"
            >
              What is Agent Memory?
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
