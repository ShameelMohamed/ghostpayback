# GhostPayback

**An AI bill-split, subscription, and IOU memory agent powered by [Hindsight](https://hindsight.vectorize.io/) agent memory.**

GhostPayback solves the awkward roommate & friend-group payment problem: stateless AI reminders sound robotic, ignore recurring utility offsets, ping people during work standups, and omit receipts for dispute-prone friends. By grounding every draft in persistent episodic memory (`retain`, `recall`, `reflect`), GhostPayback adapts tone, timing, receipt verification, and net offset math for every person in your group.

> **Zero API keys or backend services required.** GhostPayback ships with a deterministic client-side mock Hindsight memory engine (`src/lib/hindsight.ts`) backed by in-memory state + `localStorage` persistence—ready for instant local demos and one-click Vercel deploys.

---

## The Problem

Splitting bills with roommates and friends breaks down for human reasons, not math reasons:
- **Forgotten offsets:** Asking Ananya for ₹600 of a ₹1,200 dinner when she already paid ₹999 for monthly ACT Fibernet Wi-Fi on the 5th creates unnecessary friction.
- **Wrong tone = ghosting:** Sending a stiff, formal text to Rohan gets left on read, while a casual meme + GPay handle gets settled in minutes.
- **Bad timing:** Nudging Karthik during 9:00 AM–6:30 PM work hours gets buried; sending a one-tap UPI link after 7:00 PM clears instantly.
- **Preventable disputes:** Asking Vikram for a lump-sum ₹620 cab split without attaching the itemized fare + toll breakdown triggers pushback.
- **Late-night amnesia:** Swiggy/Zomato orders after 10:30 PM suffer a 3-day payment lag unless split within 1 hour.

A stateless LLM starts from scratch on every prompt and makes all of these mistakes repeatedly.

---

## How Hindsight Fits into the Architecture

GhostPayback models the three core [Hindsight](https://github.com/vectorize-io/hindsight) agent memory operations inside a scoped memory bank (`bank_id: "roommates-chennai"`):

```text
┌──────────────────────────────────────────────────────────────────────┐
│                        GhostPayback UI (Next.js)                     │
│   [Side-by-Side Duel]    [Learning Curve 1→5→20]   [Memory & Reflect]│
└──────────────┬─────────────────────────┬────────────────────┬────────┘
               │                         │                    │
       1. recall(query)          2. retain(outcome)    3. reflect(bank)
               │                         │                    │
               ▼                         ▼                    ▼
┌──────────────────────────────────────────────────────────────────────┐
│            Client-Side Hindsight Engine (src/lib/hindsight.ts)       │
│  • Entity + semantic + temporal scoring  • localStorage persistence  │
│  • Bank isolation (roommates-chennai, goa-trip-2026)                 │
│  • Live telemetry: bank_id, memory_hits, simulated latency (ms)      │
└──────────────────────────────────────────────────────────────────────┘
```

1. **`retain()`** — Captures real-world settlement outcomes (`Paid on Time`, `Delayed / Excuse`, `Disputed`), recurring subscription offsets, and manual notes with entity links and 12-hour timestamps.
2. **`recall()`** — Retrieves top relevant memories for any incoming bill-split query (e.g., *"Split ₹1,200 dinner with Ananya"*), scoring by person entity match, semantic overlap, domain safeguards, and live session feedback.
3. **`reflect()`** — Synthesizes higher-order group policies across all stored memories in the bank (optimal UPI send windows, recurring utility netting, and per-person tone/receipt guardrails).

### Learn More About Hindsight & Agent Memory
- **Hindsight GitHub Repository:** https://github.com/vectorize-io/hindsight
- **Hindsight Documentation & Platform:** https://hindsight.vectorize.io/
- **What is Agent Memory? (Vectorize Guide):** https://vectorize.io/what-is-agent-memory

---

## Key Features

- **Side-by-Side Duel (Default Tab):** Compare a cold **Stateless LLM** against **GhostPayback + Hindsight** on 4 seeded Indian roommate scenarios (INR `₹`, GPay/UPI deep links, 12-hour timestamps) or any custom split prompt. Log live outcomes (`Paid on Time`, `Delayed / Excuse`, `Disputed`) to trigger `retain()` and watch recalled cards and drafted messages adapt in real time.
- **Learning Curve (`Interaction 1 → 5 → 20`):** Interactive stage selector and scrubber illustrating how Tone Accuracy, Payment-Delay Prediction, and Reminder Effectiveness evolve from Cold Start to Calibrated memory.
- **Memory Bank & Reflect:** Search and filter all retained memories by keyword or type (`experience`, `preference`, `offset`, `dispute`, `pattern`), manually `retain()` new habits/excuses, and run **Reflect on Group Habits** (`reflect()`) for 3 actionable policies.
- **Live Telemetry & Reset:** Developer-grade architecture bar displaying active `bank_id`, operation (`recall()` / `retain()` / `reflect()`), `memory_hits`, and simulated latency (`ms`), plus a one-click **Reset Demo** button.

---

## Screenshots

> Add your screen captures or demo GIFs in `public/screenshots/` and link them below:

| Side-by-Side Duel | Learning Curve (1 → 5 → 20) | Memory Bank & Reflect |
| :---: | :---: | :---: |
| ![Side-by-Side Duel Placeholder](./public/screenshots/side-by-side-duel.png) | ![Learning Curve Placeholder](./public/screenshots/learning-curve.png) | ![Memory Bank & Reflect Placeholder](./public/screenshots/memory-bank-reflect.png) |

---

## Run Locally

### Prerequisites
- Node.js 20+
- npm 10+

### Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/ShameelMohamed/ghostpayback.git
cd ghostpayback

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. No `.env` file or API keys are needed.

### Production Build & Lint Check

```bash
npm run lint
npm run build
npm start
```

---

## Tech Stack

- **Framework:** Next.js (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 (Dark developer-tool aesthetic)
- **Icons:** Lucide React
- **Memory Engine:** Custom client-side Hindsight engine (`src/lib/hindsight.ts`) with `localStorage` persistence and `useSyncExternalStore` reactivity
