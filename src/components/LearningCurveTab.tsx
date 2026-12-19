"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  BrainCircuit,
  Clock,
  Layers,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import {
  LEARNING_MILESTONES,
  interpolateLearningMetrics,
} from "@/lib/hindsight";

const STAGE_STYLES = {
  Cold: "border-rose-500/35 bg-rose-500/10 text-rose-300",
  Warming: "border-amber-500/35 bg-amber-500/10 text-amber-300",
  Calibrated: "border-emerald-500/35 bg-emerald-500/10 text-emerald-300",
};

// Coordinates for SVG trajectory chart (viewBox 0 0 600 200)
const CHART_POINTS = [
  { x: 40, interaction: 1, tone: 34, delay: 22, effect: 28 },
  { x: 185, interaction: 5, tone: 76, delay: 71, effect: 68 },
  { x: 375, interaction: 12, tone: 88, delay: 85, effect: 83 },
  { x: 560, interaction: 20, tone: 96, delay: 94, effect: 92 },
];

function yForPercent(pct: number): number {
  // top padding 20, bottom baseline 172 -> range 152
  return 172 - (pct / 100) * 152;
}

function buildPolyline(key: "tone" | "delay" | "effect"): string {
  return CHART_POINTS.map((p) => `${p.x},${yForPercent(p[key]).toFixed(1)}`).join(" ");
}

function xForInteraction(interaction: number): number {
  const t = (interaction - 1) / 19;
  return 40 + t * 520;
}

export function LearningCurveTab() {
  const [interaction, setInteraction] = useState<number>(20);
  const current = interpolateLearningMetrics(interaction);
  const activeX = xForInteraction(current.interaction);

  const kpis = [
    {
      label: "Tone Accuracy",
      value: current.toneAccuracy,
      delta: current.toneAccuracy - 34,
      color: "bg-emerald-400",
      text: "text-emerald-300",
      hint: "Matches meme vs. formal vs. receipt-first preference",
    },
    {
      label: "Payment-Delay Prediction",
      value: current.delayPrediction,
      delta: current.delayPrediction - 22,
      color: "bg-cyan-400",
      text: "text-cyan-300",
      hint: "Flags post-10:30 PM Swiggy lag & exam-week slips",
    },
    {
      label: "Reminder Effectiveness",
      value: current.reminderEffectiveness,
      delta: current.reminderEffectiveness - 28,
      color: "bg-violet-400",
      text: "text-violet-300",
      hint: "Share of IOUs settled within 24 hours without follow-ups",
    },
  ];

  return (
    <div className="space-y-5">
      {/* Interactive Stage Selector & Slider */}
      <section className="rounded-2xl border border-zinc-800/80 bg-[#111114] p-5">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-emerald-400" />
              <h2 className="text-sm font-semibold text-zinc-100">
                Agent Learning Curve (Interaction 1 → 5 → 20)
              </h2>
            </div>
            <p className="mt-1 text-xs text-zinc-400">
              Scrub across interactions or click a milestone to inspect how Hindsight memory transforms GhostPayback from a cold prompt into a calibrated roommate agent.
            </p>
          </div>
          <span
            className={`rounded-full border px-3 py-1 font-mono text-xs font-semibold ${STAGE_STYLES[current.stage]}`}
          >
            Interaction {current.interaction} · {current.stage}
          </span>
        </div>

        {/* Milestone Quick-Jump Buttons */}
        <div className="mb-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {LEARNING_MILESTONES.map((m) => {
            const isSelected =
              (m.interaction === 1 && current.interaction <= 2) ||
              (m.interaction === 5 && current.interaction > 2 && current.interaction < 12) ||
              (m.interaction === 20 && current.interaction >= 12);

            return (
              <button
                key={m.interaction}
                type="button"
                onClick={() => setInteraction(m.interaction)}
                className={`cursor-pointer rounded-xl border p-3.5 text-left transition ${
                  isSelected
                    ? "border-emerald-500/60 bg-emerald-500/10 shadow-[0_0_24px_-10px_rgba(16,185,129,0.5)]"
                    : "border-zinc-800 bg-zinc-950/70 hover:border-zinc-700"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-zinc-100">
                    Interaction {m.interaction}
                  </span>
                  <span
                    className={`rounded border px-1.5 py-0.5 font-mono text-[10px] ${STAGE_STYLES[m.stage]}`}
                  >
                    {m.stage}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-zinc-400">
                  {m.memoriesRetained} memories · Avg settle{" "}
                  <span className="font-mono text-zinc-200">{m.avgSettleTime}</span>
                </p>
              </button>
            );
          })}
        </div>

        {/* Smooth Range Slider */}
        <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/80 px-4 py-3.5">
          <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-zinc-400">
            <span>1 (Cold Start)</span>
            <span>5 (Warming)</span>
            <span>20 (Calibrated)</span>
          </div>
          <input
            aria-label="Interaction count slider"
            type="range"
            min={1}
            max={20}
            value={interaction}
            onChange={(e) => setInteraction(Number(e.target.value))}
            className="gp-slider w-full"
          />
        </div>
      </section>

      {/* Metrics + SVG Chart */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* KPI Progress Bars */}
        <div className="space-y-3 lg:col-span-5">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl border border-zinc-800/80 bg-[#111114] p-4"
            >
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-medium text-zinc-300">{kpi.label}</span>
                <div className="flex items-center gap-2 font-mono">
                  {kpi.delta > 0 && (
                    <span className="inline-flex items-center text-[11px] text-emerald-400">
                      <ArrowUpRight className="h-3 w-3" />+{kpi.delta}%
                    </span>
                  )}
                  <span className={`text-lg font-bold ${kpi.text}`}>{kpi.value}%</span>
                </div>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${kpi.color}`}
                  style={{ width: `${kpi.value}%` }}
                />
              </div>
              <p className="mt-2 text-[11px] text-zinc-500">{kpi.hint}</p>
            </div>
          ))}

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-zinc-800/80 bg-[#111114] p-4">
              <div className="flex items-center gap-1.5 text-[11px] text-zinc-400">
                <Clock className="h-3.5 w-3.5 text-amber-400" />
                Median Settle Time
              </div>
              <p className="mt-1.5 font-mono text-xl font-bold text-zinc-100">
                {current.avgSettleLabel}
              </p>
              <p className="mt-0.5 text-[11px] text-zinc-500">down from 64 hrs</p>
            </div>
            <div className="rounded-2xl border border-zinc-800/80 bg-[#111114] p-4">
              <div className="flex items-center gap-1.5 text-[11px] text-zinc-400">
                <BrainCircuit className="h-3.5 w-3.5 text-emerald-400" />
                Memories Indexed
              </div>
              <p className="mt-1.5 font-mono text-xl font-bold text-emerald-300">
                {current.memoriesRetained}
              </p>
              <p className="mt-0.5 text-[11px] text-zinc-500">in roommates-chennai</p>
            </div>
          </div>
        </div>

        {/* Trajectory Chart */}
        <div className="flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-[#111114] p-5 lg:col-span-7">
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-zinc-100">
                Calibration Trajectory
              </h3>
              <div className="flex flex-wrap items-center gap-3 font-mono text-[10px]">
                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Tone Accuracy
                </span>
                <span className="inline-flex items-center gap-1.5 text-cyan-300">
                  <span className="h-2 w-2 rounded-full bg-cyan-400" />
                  Delay Prediction
                </span>
                <span className="inline-flex items-center gap-1.5 text-violet-300">
                  <span className="h-2 w-2 rounded-full bg-violet-400" />
                  Effectiveness
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/90 p-3">
              <svg
                viewBox="0 0 600 205"
                className="h-52 w-full overflow-visible"
                role="img"
                aria-label="Hindsight learning curve chart across interactions 1 to 20"
              >
                {/* Horizontal gridlines */}
                {[25, 50, 75, 100].map((pct) => {
                  const y = yForPercent(pct);
                  return (
                    <g key={pct}>
                      <line
                        x1={40}
                        y1={y}
                        x2={560}
                        y2={y}
                        stroke="#27272a"
                        strokeDasharray="4 4"
                      />
                      <text
                        x={30}
                        y={y + 3}
                        textAnchor="end"
                        fill="#71717a"
                        fontSize="10"
                        fontFamily="monospace"
                      >
                        {pct}%
                      </text>
                    </g>
                  );
                })}

                {/* Lines */}
                <polyline
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={buildPolyline("tone")}
                />
                <polyline
                  fill="none"
                  stroke="#22d3ee"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={buildPolyline("delay")}
                />
                <polyline
                  fill="none"
                  stroke="#a78bfa"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={buildPolyline("effect")}
                />

                {/* Active Interaction Scrubber Line */}
                <line
                  x1={activeX}
                  y1={16}
                  x2={activeX}
                  y2={176}
                  stroke="#10b981"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
                <circle
                  cx={activeX}
                  cy={yForPercent(current.toneAccuracy)}
                  r="5"
                  fill="#34d399"
                  stroke="#09090b"
                  strokeWidth="2"
                />
                <circle
                  cx={activeX}
                  cy={yForPercent(current.delayPrediction)}
                  r="5"
                  fill="#22d3ee"
                  stroke="#09090b"
                  strokeWidth="2"
                />
                <circle
                  cx={activeX}
                  cy={yForPercent(current.reminderEffectiveness)}
                  r="5"
                  fill="#a78bfa"
                  stroke="#09090b"
                  strokeWidth="2"
                />

                {/* X-axis milestone labels */}
                {[
                  { x: 40, label: "Int 1 (Cold)" },
                  { x: 185, label: "Int 5 (Warming)" },
                  { x: 560, label: "Int 20 (Calibrated)" },
                ].map((tick) => (
                  <text
                    key={tick.label}
                    x={tick.x}
                    y={195}
                    textAnchor={
                      tick.x === 40 ? "start" : tick.x === 560 ? "end" : "middle"
                    }
                    fill="#a1a1aa"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    {tick.label}
                  </text>
                ))}
              </svg>
            </div>
          </div>

          {/* Active Stage Sample Output */}
          <div className="mt-4 rounded-xl border border-zinc-800 bg-zinc-950 p-4">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-100">
                <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
                Sample Output at {current.milestone.badge}
              </div>
              <div className="flex flex-wrap gap-1">
                {current.milestone.activeLayers.map((layer) => (
                  <span
                    key={layer}
                    className="inline-flex items-center gap-1 rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300"
                  >
                    <Layers className="h-2.5 w-2.5 text-cyan-400" />
                    {layer}
                  </span>
                ))}
              </div>
            </div>
            <p className="mb-2 font-mono text-[11px] text-zinc-500">
              Scenario: {current.milestone.sampleScenario}
            </p>
            <div className="rounded-lg border border-zinc-800/90 bg-[#111114] p-3 text-xs leading-relaxed whitespace-pre-line text-zinc-100">
              {current.milestone.sampleDraft}
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
              <span className="font-semibold text-zinc-200">What changed: </span>
              {current.milestone.whatChanged}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
