"use client";

import { Activity, Cpu, Database, Zap } from "lucide-react";
import type { TelemetryMeta } from "@/lib/hindsight";

interface TelemetryBarProps {
  telemetry: TelemetryMeta;
  totalBankMemories: number;
}

export function TelemetryBar({ telemetry, totalBankMemories }: TelemetryBarProps) {
  const opColors: Record<TelemetryMeta["operation"], string> = {
    recall: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
    retain: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    reflect: "border-violet-500/30 bg-violet-500/10 text-violet-300",
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-800/80 bg-zinc-950/80 px-3.5 py-2 font-mono text-[11px] text-zinc-400">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
        <div className="flex items-center gap-1.5 text-zinc-200">
          <Cpu className="h-3.5 w-3.5 text-emerald-400" />
          <span className="font-semibold">Hindsight Engine</span>
          <span className="rounded bg-zinc-800/90 px-1.5 py-0.5 text-[10px] text-zinc-400">
            local · zero-api-key
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <Database className="h-3 w-3 text-zinc-500" />
          <span className="text-zinc-500">bank_id:</span>
          <span className="text-cyan-300">{telemetry.bankId}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-zinc-500">op:</span>
          <span
            className={`rounded border px-1.5 py-0.5 text-[10px] font-medium ${opColors[telemetry.operation]}`}
          >
            {telemetry.operation}()
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
        <div className="flex items-center gap-1.5">
          <Activity className="h-3 w-3 text-emerald-400" />
          <span className="text-zinc-500">memory_hits:</span>
          <span className="font-semibold text-emerald-300">
            {telemetry.memoryHits}
          </span>
          <span className="text-zinc-600">/ {totalBankMemories}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <Zap className="h-3 w-3 text-amber-400" />
          <span className="text-zinc-500">latency:</span>
          <span className="font-semibold text-amber-300">
            {telemetry.latencyMs} ms
          </span>
        </div>
      </div>
    </div>
  );
}
