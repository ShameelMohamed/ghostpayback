"use client";

import {
  Brain,
  ChevronDown,
  Database,
  Ghost,
  RotateCcw,
  Check,
} from "lucide-react";
import { MEMORY_BANKS, type MemoryBankId } from "@/lib/hindsight";

interface HeaderProps {
  bankId: MemoryBankId;
  onBankChange: (bankId: MemoryBankId) => void;
  retainedCount: number;
  onResetDemo: () => void;
  justReset: boolean;
}

export function Header({
  bankId,
  onBankChange,
  retainedCount,
  onResetDemo,
  justReset,
}: HeaderProps) {
  const activeBank = MEMORY_BANKS.find((b) => b.id === bankId) ?? MEMORY_BANKS[0];

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-[#09090b]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/30 bg-gradient-to-br from-emerald-500/20 via-cyan-500/10 to-zinc-900 shadow-[0_0_20px_-4px_rgba(16,185,129,0.45)]">
            <Ghost className="h-5 w-5 text-emerald-400" />
            <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border border-zinc-900 bg-emerald-500 text-[9px] font-bold text-zinc-950">
              ₹
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-semibold tracking-tight text-zinc-50 sm:text-lg">
                GhostPayback
              </h1>
              <span className="hidden items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-300 sm:inline-flex">
                <Brain className="h-3 w-3" />
                Hindsight Memory
              </span>
            </div>
            <p className="text-xs text-zinc-400">
              AI bill-split, subscription &amp; IOU memory agent
            </p>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Bank Selector Dropdown */}
          <div className="relative flex items-center">
            <Database className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-cyan-400" />
            <select
              aria-label="Select Hindsight memory bank"
              value={bankId}
              onChange={(e) => onBankChange(e.target.value as MemoryBankId)}
              className="h-9 cursor-pointer appearance-none rounded-lg border border-zinc-800 bg-zinc-900/90 pl-8 pr-8 font-mono text-xs text-zinc-100 transition hover:border-zinc-700 focus:border-emerald-500/60 focus:outline-none"
            >
              {MEMORY_BANKS.map((bank) => (
                <option key={bank.id} value={bank.id} className="bg-zinc-950 text-zinc-100">
                  {bank.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-zinc-500" />
          </div>

          <span className="hidden text-xs text-zinc-500 lg:inline">
            {activeBank.subtitle}
          </span>

          {/* Live Retained Memories Counter */}
          <div
            className="flex h-9 items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-3"
            title="Live count of retained memories in the active Hindsight bank"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-xs text-zinc-400">Retained</span>
            <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-xs font-semibold text-emerald-300">
              {retainedCount}
            </span>
          </div>

          {/* Reset Demo */}
          <button
            type="button"
            onClick={onResetDemo}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/90 px-3 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:bg-zinc-800 hover:text-zinc-100"
          >
            {justReset ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-300">Reset!</span>
              </>
            ) : (
              <>
                <RotateCcw className="h-3.5 w-3.5 text-zinc-400" />
                <span>Reset Demo</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
