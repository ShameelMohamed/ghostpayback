export type MemoryBankId = "roommates-chennai" | "goa-trip-2026";

export type MemoryType = "experience" | "preference" | "offset" | "dispute" | "pattern";

export type OutcomeType = "paid_on_time" | "delayed_excuse" | "disputed";

export interface MemoryItem {
  id: string;
  bankId: MemoryBankId;
  content: string;
  entities: string[];
  type: MemoryType;
  timestamp: string; // 12-hour format, e.g., "Nov 05, 8:15 PM"
  baseConfidence: number; // 0.70 - 0.99
  source: "seed" | "outcome" | "manual";
  amountInr?: number;
  isNew?: boolean;
}

export interface RecalledMemory extends MemoryItem {
  score: number; // 0 - 1 confidence match
  matchReason: string;
}

export interface TelemetryMeta {
  bankId: MemoryBankId;
  operation: "recall" | "retain" | "reflect";
  memoryHits: number;
  latencyMs: number;
  scannedCount: number;
}

export interface RecallResult {
  query: string;
  memories: RecalledMemory[];
  telemetry: TelemetryMeta;
}

export interface RetainResult {
  memory: MemoryItem;
  telemetry: TelemetryMeta;
}

export interface ReflectInsight {
  id: string;
  title: string;
  summary: string;
  action: string;
  category: "Timing" | "Offsets" | "Trust & Disputes" | "Tone Calibration";
  confidence: number;
  supportingMemories: number;
}

export interface ReflectResult {
  insights: ReflectInsight[];
  generatedAt: string;
  telemetry: TelemetryMeta;
}

export interface OffsetBreakdown {
  grossAmount: number;
  offsetAmount: number;
  netAmount: number;
  explanation: string;
  hasOffset: boolean;
}

export interface DuelResult {
  query: string;
  targetPerson: string | null;
  detectedAmount: number | null;
  stateless: {
    message: string;
    blindSpots: string[];
    predictedSettleHours: string;
    toneLabel: string;
  };
  hindsight: {
    recalled: RecalledMemory[];
    draftedMessage: string;
    bestSendTime: string;
    toneStrategy: string;
    channelHint: string;
    offsetMath: OffsetBreakdown;
    predictedSettleHours: string;
    adaptationNote?: string;
  };
  telemetry: TelemetryMeta;
}

export interface ScenarioPreset {
  id: string;
  label: string;
  shortTag: string;
  prompt: string;
  person: string;
  amount: number;
  item: string;
}

export interface BankMeta {
  id: MemoryBankId;
  label: string;
  subtitle: string;
  members: string[];
}

export const MEMORY_BANKS: BankMeta[] = [
  {
    id: "roommates-chennai",
    label: "roommates-chennai",
    subtitle: "Velachery 3BHK · 4 Flatmates",
    members: ["Rohan", "Karthik", "Ananya", "Vikram"],
  },
  {
    id: "goa-trip-2026",
    label: "goa-trip-2026",
    subtitle: "North Goa Weekend · 5 Friends",
    members: ["Meera", "Arjun", "Dev", "Priya"],
  },
];

export const SCENARIO_PRESETS: Record<MemoryBankId, ScenarioPreset[]> = {
  "roommates-chennai": [
    {
      id: "rohan-pizza",
      label: "Remind Rohan about ₹450 pizza",
      shortTag: "₹450 · Pizza",
      prompt: "Remind Rohan about ₹450 pizza from Friday night",
      person: "Rohan",
      amount: 450,
      item: "Friday pizza",
    },
    {
      id: "ananya-dinner",
      label: "Split ₹1,200 dinner with Ananya",
      shortTag: "₹1,200 · Dinner",
      prompt: "Split ₹1,200 dinner with Ananya",
      person: "Ananya",
      amount: 1200,
      item: "dinner",
    },
    {
      id: "karthik-wifi",
      label: "Nudge Karthik for Wi-Fi share",
      shortTag: "₹250 · Wi-Fi",
      prompt: "Nudge Karthik for ₹250 Wi-Fi share",
      person: "Karthik",
      amount: 250,
      item: "ACT Fibernet Wi-Fi share",
    },
    {
      id: "vikram-cab",
      label: "Follow up with Vikram on cab",
      shortTag: "₹620 · Cab",
      prompt: "Follow up with Vikram on ₹620 cab split",
      person: "Vikram",
      amount: 620,
      item: "airport cab split",
    },
  ],
  "goa-trip-2026": [
    {
      id: "arjun-scooters",
      label: "Remind Arjun about ₹800 scooter rental",
      shortTag: "₹800 · Scooters",
      prompt: "Remind Arjun about ₹800 scooter rental in Baga",
      person: "Arjun",
      amount: 800,
      item: "scooter rental",
    },
    {
      id: "meera-villa",
      label: "Split ₹2,400 seafood dinner with Meera",
      shortTag: "₹2,400 · Dinner",
      prompt: "Split ₹2,400 seafood dinner with Meera",
      person: "Meera",
      amount: 2400,
      item: "seafood dinner",
    },
    {
      id: "dev-fuel",
      label: "Nudge Dev for ₹550 fuel & toll",
      shortTag: "₹550 · Fuel",
      prompt: "Nudge Dev for ₹550 fuel and toll split",
      person: "Dev",
      amount: 550,
      item: "fuel & toll",
    },
    {
      id: "priya-kayak",
      label: "Follow up with Priya on ₹900 kayaking",
      shortTag: "₹900 · Kayaking",
      prompt: "Follow up with Priya on ₹900 kayaking tickets",
      person: "Priya",
      amount: 900,
      item: "kayaking tickets",
    },
  ],
};

export const SEED_MEMORIES: MemoryItem[] = [
  // Core Chennai roommate seed memories
  {
    id: "mem-ch-01",
    bankId: "roommates-chennai",
    content:
      "Rohan paid ₹450 late for Friday pizza after exam week — responds best to casual memes, ignores formal texts.",
    entities: ["Rohan", "pizza", "exam week", "meme"],
    type: "experience",
    timestamp: "Nov 08, 9:15 PM",
    baseConfidence: 0.97,
    source: "seed",
    amountInr: 450,
  },
  {
    id: "mem-ch-02",
    bankId: "roommates-chennai",
    content:
      "Karthik prefers UPI reminders after 7:00 PM on weekdays; pays immediately if split link is attached.",
    entities: ["Karthik", "UPI", "GPay", "7:00 PM", "weekday"],
    type: "preference",
    timestamp: "Nov 12, 7:40 PM",
    baseConfidence: 0.96,
    source: "seed",
  },
  {
    id: "mem-ch-03",
    bankId: "roommates-chennai",
    content:
      "Ananya covers Wi-Fi (₹999) on the 5th of every month; always offset her share before nudging.",
    entities: ["Ananya", "Wi-Fi", "ACT Fibernet", "offset", "5th"],
    type: "offset",
    timestamp: "Dec 05, 8:15 PM",
    baseConfidence: 0.98,
    source: "seed",
    amountInr: 999,
  },
  {
    id: "mem-ch-04",
    bankId: "roommates-chennai",
    content:
      "Vikram disputed a ₹620 cab split in October; always attach the receipt breakdown first.",
    entities: ["Vikram", "cab", "Uber", "Ola", "receipt", "dispute"],
    type: "dispute",
    timestamp: "Oct 19, 6:30 PM",
    baseConfidence: 0.97,
    source: "seed",
    amountInr: 620,
  },
  {
    id: "mem-ch-05",
    bankId: "roommates-chennai",
    content:
      "Swiggy/Zomato late-night orders after 10:30 PM have a 3-day payment lag unless split within 1 hour.",
    entities: ["Swiggy", "Zomato", "late-night", "pizza", "dinner", "lag"],
    type: "pattern",
    timestamp: "Nov 22, 11:05 PM",
    baseConfidence: 0.94,
    source: "seed",
  },
  {
    id: "mem-ch-06",
    bankId: "roommates-chennai",
    content:
      "Rohan used 'stipend hits Monday bro' excuse twice in November, but cleared ₹520 within 8 minutes after a CSK meme.",
    entities: ["Rohan", "excuse", "stipend", "meme", "GPay"],
    type: "experience",
    timestamp: "Nov 29, 8:45 PM",
    baseConfidence: 0.92,
    source: "seed",
    amountInr: 520,
  },
  {
    id: "mem-ch-07",
    bankId: "roommates-chennai",
    content:
      "Ananya's monthly ACT Fibernet ₹999 bill works out to ₹250 credit per roommate across 4 flatmates (Velachery flat).",
    entities: ["Ananya", "Wi-Fi", "offset", "credit", "dinner", "split"],
    type: "offset",
    timestamp: "Dec 05, 8:20 PM",
    baseConfidence: 0.95,
    source: "seed",
    amountInr: 250,
  },
  {
    id: "mem-ch-08",
    bankId: "roommates-chennai",
    content:
      "Karthik muted group notifications during 9:00 AM–6:30 PM standups; settled ₹740 Instamart bill in 3 mins at 7:25 PM via GPay deep link.",
    entities: ["Karthik", "GPay", "UPI", "Wi-Fi", "link", "evening"],
    type: "experience",
    timestamp: "Dec 10, 7:25 PM",
    baseConfidence: 0.93,
    source: "seed",
    amountInr: 740,
  },
  {
    id: "mem-ch-09",
    bankId: "roommates-chennai",
    content:
      "Vikram paid ₹850 airport Uber cleanly within 15 mins once base fare + toll + GST breakdown was pasted up front.",
    entities: ["Vikram", "cab", "Uber", "receipt", "breakdown"],
    type: "experience",
    timestamp: "Dec 03, 5:50 PM",
    baseConfidence: 0.91,
    source: "seed",
    amountInr: 850,
  },
  // Secondary bank: Goa trip
  {
    id: "mem-goa-01",
    bankId: "goa-trip-2026",
    content:
      "Arjun forgets verbal IOUs during beach days — send a single WhatsApp summary at 9:00 PM with PhonePe QR.",
    entities: ["Arjun", "scooter", "PhonePe", "WhatsApp", "9:00 PM"],
    type: "preference",
    timestamp: "Dec 14, 9:10 PM",
    baseConfidence: 0.95,
    source: "seed",
    amountInr: 800,
  },
  {
    id: "mem-goa-02",
    bankId: "goa-trip-2026",
    content:
      "Meera fronted ₹3,600 for the Assagao villa deposit (₹720 credit per friend); always net this before asking for meals.",
    entities: ["Meera", "villa", "offset", "dinner", "credit"],
    type: "offset",
    timestamp: "Dec 13, 4:20 PM",
    baseConfidence: 0.97,
    source: "seed",
    amountInr: 720,
  },
  {
    id: "mem-goa-03",
    bankId: "goa-trip-2026",
    content:
      "Dev always asks for FASTag + petrol pump bill photo before settling road-trip fuel splits.",
    entities: ["Dev", "fuel", "toll", "receipt", "FASTag"],
    type: "dispute",
    timestamp: "Dec 15, 6:05 PM",
    baseConfidence: 0.93,
    source: "seed",
    amountInr: 550,
  },
  {
    id: "mem-goa-04",
    bankId: "goa-trip-2026",
    content:
      "Priya settles GPay requests within 5 minutes on Sunday evenings once everyone posts final trip totals.",
    entities: ["Priya", "kayaking", "GPay", "Sunday", "evening"],
    type: "preference",
    timestamp: "Dec 15, 8:30 PM",
    baseConfidence: 0.92,
    source: "seed",
    amountInr: 900,
  },
];

const STORAGE_KEY = "ghostpayback_hindsight_memories_v1";

// Deterministic string hash for realistic simulated latency & IDs (no SSR mismatch)
function deterministicHash(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

export function format12HourTimestamp(date: Date = new Date()): string {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const month = months[date.getMonth()];
  const day = String(date.getDate()).padStart(2, "0");
  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12;
  if (hours === 0) hours = 12;
  return `${month} ${day}, ${hours}:${minutes} ${ampm}`;
}

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/₹/g, " inr ")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2);
}

function extractAmount(query: string): number | null {
  const rupeeMatch = query.match(/₹\s*([\d,]+)/);
  if (rupeeMatch) {
    return parseInt(rupeeMatch[1].replace(/,/g, ""), 10);
  }
  const rsMatch = query.match(/(?:rs\.?|inr)\s*([\d,]+)/i);
  if (rsMatch) {
    return parseInt(rsMatch[1].replace(/,/g, ""), 10);
  }
  const plainNumber = query.match(/\b(\d{2,5})\b/);
  if (plainNumber) {
    return parseInt(plainNumber[1], 10);
  }
  return null;
}

function detectPerson(query: string, bankId: MemoryBankId): string | null {
  const bank = MEMORY_BANKS.find((b) => b.id === bankId);
  if (!bank) return null;
  const lower = query.toLowerCase();
  for (const member of bank.members) {
    if (lower.includes(member.toLowerCase())) {
      return member;
    }
  }
  return null;
}

function inferEntities(content: string, bankId: MemoryBankId): string[] {
  const bank = MEMORY_BANKS.find((b) => b.id === bankId);
  const found: string[] = [];
  const lower = content.toLowerCase();
  if (bank) {
    for (const member of bank.members) {
      if (lower.includes(member.toLowerCase())) found.push(member);
    }
  }
  const keywords = [
    "UPI",
    "GPay",
    "PhonePe",
    "Wi-Fi",
    "pizza",
    "dinner",
    "cab",
    "Uber",
    "Swiggy",
    "Zomato",
    "receipt",
    "offset",
    "dispute",
    "meme",
    "late-night",
    "excuse",
    "scooter",
    "fuel",
    "villa",
    "kayaking",
  ];
  for (const kw of keywords) {
    if (lower.includes(kw.toLowerCase()) && !found.includes(kw)) {
      found.push(kw);
    }
  }
  return found.length > 0 ? found.slice(0, 5) : ["group-habit"];
}

// ---------------------------------------------------------------------------
// Reactive Client-Side Hindsight Store (SSR-safe via useSyncExternalStore)
// ---------------------------------------------------------------------------
class HindsightEngine {
  private memories: MemoryItem[] = [...SEED_MEMORIES];
  private hydrated = false;
  private listeners = new Set<() => void>();

  private emit() {
    for (const listener of this.listeners) {
      listener();
    }
  }

  private ensureHydrated() {
    if (this.hydrated || typeof window === "undefined") return;
    this.hydrated = true;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as MemoryItem[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          this.memories = parsed;
        }
      } else {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.memories));
      }
    } catch {
      // Fallback to in-memory seed if storage is unavailable
    }
  }

  private persist() {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.memories));
    } catch {
      // Ignore storage quota errors
    }
  }

  subscribe = (listener: () => void): (() => void) => {
    this.ensureHydrated();
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  getSnapshot = (): MemoryItem[] => {
    this.ensureHydrated();
    return this.memories;
  };

  getServerSnapshot = (): MemoryItem[] => {
    return SEED_MEMORIES;
  };

  getBankMemories(bankId: MemoryBankId): MemoryItem[] {
    this.ensureHydrated();
    return this.memories.filter((m) => m.bankId === bankId);
  }

  resetDemo(): void {
    this.memories = SEED_MEMORIES.map((m) => ({ ...m, isNew: false }));
    this.hydrated = true;
    this.persist();
    this.emit();
  }

  deleteMemory(id: string): void {
    this.ensureHydrated();
    this.memories = this.memories.filter((m) => m.id !== id);
    this.persist();
    this.emit();
  }

  /**
   * Hindsight retain(): Stores a new episodic memory, entity links, and timestamp.
   */
  retain(params: {
    bankId: MemoryBankId;
    content: string;
    type?: MemoryType;
    entities?: string[];
    source?: "outcome" | "manual";
    amountInr?: number;
  }): RetainResult {
    this.ensureHydrated();
    const cleaned = params.content.trim();
    const entities =
      params.entities && params.entities.length > 0
        ? params.entities
        : inferEntities(cleaned, params.bankId);
    const amountInr = params.amountInr ?? extractAmount(cleaned) ?? undefined;

    const newMemory: MemoryItem = {
      id: `mem-${Date.now()}-${deterministicHash(cleaned) % 9999}`,
      bankId: params.bankId,
      content: cleaned,
      entities,
      type: params.type ?? "experience",
      timestamp: format12HourTimestamp(new Date()),
      baseConfidence: params.source === "outcome" ? 0.96 : 0.93,
      source: params.source ?? "manual",
      amountInr,
      isNew: true,
    };

    this.memories = [newMemory, ...this.memories];
    this.persist();
    this.emit();

    const bankCount = this.getBankMemories(params.bankId).length;
    const latencyMs = 14 + (deterministicHash(cleaned) % 19);

    return {
      memory: newMemory,
      telemetry: {
        bankId: params.bankId,
        operation: "retain",
        memoryHits: 1,
        latencyMs,
        scannedCount: bankCount,
      },
    };
  }

  /**
   * Hindsight recall(): Semantic + entity + temporal scoring over the active bank.
   */
  recall(
    bankId: MemoryBankId,
    query: string,
    limit = 4,
    overrideBankMemories?: MemoryItem[]
  ): RecallResult {
    this.ensureHydrated();
    const bankMemories = overrideBankMemories ?? this.getBankMemories(bankId);
    const qTokens = tokenize(query);
    const person = detectPerson(query, bankId);
    const lowerQ = query.toLowerCase();

    const scored: RecalledMemory[] = bankMemories
      .map((mem) => {
        const memLower = mem.content.toLowerCase();
        const memTokens = new Set(tokenize(`${mem.content} ${mem.entities.join(" ")}`));

        let score = 0;
        const reasons: string[] = [];

        // 1. Direct entity match (person)
        if (person && mem.entities.some((e) => e.toLowerCase() === person.toLowerCase())) {
          score += 0.56;
          reasons.push(`Entity match: ${person}`);
        } else if (person && memLower.includes(person.toLowerCase())) {
          score += 0.48;
          reasons.push(`Mentioned: ${person}`);
        }

        // 2. Token overlap
        let overlapCount = 0;
        for (const t of qTokens) {
          if (memTokens.has(t)) overlapCount++;
        }
        if (overlapCount > 0) {
          score += Math.min(0.32, overlapCount * 0.11);
          reasons.push(`${overlapCount} semantic term${overlapCount > 1 ? "s" : ""}`);
        }

        // 3. Domain boosts
        if (
          (lowerQ.includes("pizza") ||
            lowerQ.includes("dinner") ||
            lowerQ.includes("food") ||
            lowerQ.includes("swiggy") ||
            lowerQ.includes("zomato")) &&
          (memLower.includes("swiggy") || memLower.includes("late-night") || memLower.includes("pizza"))
        ) {
          score += 0.14;
          reasons.push("Food-split timing pattern");
        }

        if (
          (lowerQ.includes("wi-fi") || lowerQ.includes("wifi") || lowerQ.includes("internet")) &&
          memLower.includes("wi-fi")
        ) {
          score += 0.16;
          reasons.push("Recurring subscription rule");
        }

        if (
          (lowerQ.includes("cab") || lowerQ.includes("uber") || lowerQ.includes("ola")) &&
          (memLower.includes("cab") || memLower.includes("uber"))
        ) {
          score += 0.18;
          reasons.push("Cab dispute safeguard");
        }

        // 4. Boost freshly logged live outcomes for the same person/topic
        if (mem.source === "outcome" && score >= 0.35) {
          score += 0.12;
          reasons.push("Live session feedback");
        }

        const clamped = Math.min(0.99, Number((score * mem.baseConfidence).toFixed(2)));
        return {
          ...mem,
          score: clamped,
          matchReason: reasons.length > 0 ? reasons.join(" · ") : "Contextual group baseline",
        };
      })
      .filter((m) => m.score >= 0.18)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);

    // Fallback to top high-confidence group patterns if query is very generic
    const finalMemories =
      scored.length > 0
        ? scored
        : bankMemories.slice(0, 2).map((m) => ({
            ...m,
            score: Number((m.baseConfidence * 0.62).toFixed(2)),
            matchReason: "Bank-wide group baseline",
          }));

    const latencyMs = 12 + (deterministicHash(`${bankId}:${query}:${bankMemories.length}`) % 17);

    return {
      query,
      memories: finalMemories,
      telemetry: {
        bankId,
        operation: "recall",
        memoryHits: finalMemories.length,
        latencyMs,
        scannedCount: bankMemories.length,
      },
    };
  }

  /**
   * Hindsight reflect(): Synthesizes 3 concise, actionable group-habit insights from stored memories.
   */
  reflect(bankId: MemoryBankId): ReflectResult {
    this.ensureHydrated();
    const bankMemories = this.getBankMemories(bankId);
    const total = bankMemories.length;

    const disputeCount = bankMemories.filter(
      (m) => m.type === "dispute" || m.content.toLowerCase().includes("disput")
    ).length;
    const offsetMemories = bankMemories.filter(
      (m) => m.type === "offset" || m.content.toLowerCase().includes("offset")
    );
    const latePatterns = bankMemories.filter(
      (m) =>
        m.content.toLowerCase().includes("late") ||
        m.content.toLowerCase().includes("delay") ||
        m.content.toLowerCase().includes("excuse") ||
        m.content.toLowerCase().includes("7:00 pm") ||
        m.content.toLowerCase().includes("9:00 pm")
    );
    const outcomeMemories = bankMemories.filter((m) => m.source === "outcome");

    const insights: ReflectInsight[] =
      bankId === "roommates-chennai"
        ? [
            {
              id: "ref-timing",
              title: "Evening UPI Window Drives 3× Faster Settlements",
              summary: `Across ${latePatterns.length} temporal memories, weekday reminders sent after 7:00 PM with an attached GPay link clear in minutes (Karthik), whereas late-night Swiggy/Zomato orders after 10:30 PM suffer a 3-day lag unless split within 60 minutes.`,
              action:
                "Auto-schedule weekday nudges for 7:15 PM–8:30 PM with one-tap UPI deep links, and trigger instant split drafts for orders placed after 10:30 PM.",
              category: "Timing",
              confidence: 0.96,
              supportingMemories: Math.max(2, latePatterns.length),
            },
            {
              id: "ref-offsets",
              title: "Auto-Net Recurring Utility Credits Before Nudging",
              summary: `Ananya fronts the ₹999 ACT Fibernet Wi-Fi bill on the 5th every month (₹250/roommate credit). Gross split requests without netting her recurring credit create unnecessary friction and back-and-forth math.`,
              action:
                "Run an automatic monthly ledger offset against Ananya's ₹250/person Wi-Fi credit before generating any dinner or grocery split message.",
              category: "Offsets",
              confidence: 0.98,
              supportingMemories: Math.max(2, offsetMemories.length),
            },
            {
              id: "ref-trust",
              title:
                disputeCount > 1
                  ? `Rising Dispute Sensitivity (${disputeCount} Logged) — Lead With Tone & Receipts`
                  : "Match Delivery Style to Personality: Memes for Rohan, Receipts for Vikram",
              summary:
                outcomeMemories.length > 0
                  ? `Incorporating ${outcomeMemories.length} live session outcome${outcomeMemories.length > 1 ? "s" : ""}: Vikram requires itemized fare/receipt screenshots upfront to avoid disputes, while Rohan ignores formal texts and responds rapidly to light-hearted meme nudges.`
                  : "Formal payment texts trigger ghosting from Rohan (who settles fast after casual memes), while un-itemized splits trigger disputes from Vikram (who pays promptly when shown fare + toll breakdowns).",
              action:
                "Enforce per-person pre-send guardrails: attach itemized receipt cards for Vikram and switch to low-friction meme templates for Rohan.",
              category: disputeCount > 1 ? "Trust & Disputes" : "Tone Calibration",
              confidence: 0.95,
              supportingMemories: Math.max(3, disputeCount + 2),
            },
          ]
        : [
            {
              id: "ref-goa-1",
              title: "Net Villa Deposit Credits Before Meal Splits",
              summary: `Meera covered ₹3,600 for the Assagao villa deposit (₹720 credit/friend). Highlighting her remaining credit upfront prevents double-transfers during the trip.`,
              action:
                "Subtract Meera's ₹720 villa offset automatically in every dinner and activity split draft.",
              category: "Offsets",
              confidence: 0.97,
              supportingMemories: Math.max(1, offsetMemories.length),
            },
            {
              id: "ref-goa-2",
              title: "Batch Daytime Expenses into 9:00 PM WhatsApp Digests",
              summary:
                "Mid-day nudges get lost during beach hours (Arjun) and Priya settles fastest on Sunday evenings when final totals are consolidated.",
              action:
                "Hold non-urgent reminders until the 9:00 PM recap window with embedded PhonePe/GPay handles.",
              category: "Timing",
              confidence: 0.94,
              supportingMemories: Math.max(2, latePatterns.length),
            },
            {
              id: "ref-goa-3",
              title: "Attach FASTag & Pump Bills for Shared Transport",
              summary:
                "Dev consistently asks for toll and petrol proof before paying road-trip splits, making upfront photo attachment the fastest path to zero-dispute settlement.",
              action:
                "Auto-flag fuel, cab, and toll splits to require a line-item receipt summary before sending.",
              category: "Trust & Disputes",
              confidence: 0.93,
              supportingMemories: Math.max(1, disputeCount),
            },
          ];

    const latencyMs = 24 + (deterministicHash(`${bankId}:reflect:${total}`) % 21);

    return {
      insights,
      generatedAt: format12HourTimestamp(new Date()),
      telemetry: {
        bankId,
        operation: "reflect",
        memoryHits: total,
        latencyMs,
        scannedCount: total,
      },
    };
  }

  /**
   * Composes the Side-by-Side Duel: Stateless LLM vs GhostPayback + Hindsight.
   */
  runDuel(
    bankId: MemoryBankId,
    rawQuery: string,
    overrideBankMemories?: MemoryItem[]
  ): DuelResult {
    const query = rawQuery.trim() || SCENARIO_PRESETS[bankId][0].prompt;
    const recallRes = this.recall(bankId, query, 4, overrideBankMemories);
    const person = detectPerson(query, bankId);
    const lowerQ = query.toLowerCase();

    const detectedAmount =
      extractAmount(query) ??
      (lowerQ.includes("wi-fi") || lowerQ.includes("wifi")
        ? 250
        : lowerQ.includes("pizza")
          ? 450
          : lowerQ.includes("dinner")
            ? 1200
            : lowerQ.includes("cab")
              ? 620
              : 500);

    const recalledText = recallRes.memories.map((m) => m.content.toLowerCase()).join(" ");
    const hasRecentDispute = recallRes.memories.some(
      (m) => m.source === "outcome" && m.type === "dispute"
    );
    const hasRecentDelay = recallRes.memories.some(
      (m) => m.source === "outcome" && m.content.toLowerCase().includes("delayed")
    );
    const hasRecentPaidOnTime = recallRes.memories.some(
      (m) => m.source === "outcome" && m.content.toLowerCase().includes("paid on time")
    );

    // Build Stateless (Cold, Awkward) Response
    const displayName = person ?? "there";
    const splitShare = lowerQ.includes("split") && detectedAmount >= 1000
      ? Math.round(detectedAmount / 2)
      : detectedAmount;

    const statelessMessage = `Hello ${displayName}, this is a reminder that you currently owe ${formatInr(splitShare)} regarding "${query.replace(/^(remind|split|nudge|follow up with)\s+/i, "")}". Please transfer the exact amount at your earliest convenience so we can close the balance. Thank you.`;

    const statelessBlindSpots: string[] = [];
    if (person === "Rohan") {
      statelessBlindSpots.push("Stiff formal tone — Rohan historically ignores corporate-sounding texts");
      statelessBlindSpots.push("Misses late-night Swiggy/Zomato 1-hour split window pattern");
      statelessBlindSpots.push("No casual meme hook or direct UPI shortcut");
    } else if (person === "Ananya") {
      statelessBlindSpots.push("Overcharges by ₹250 — completely misses her ₹999 monthly Wi-Fi credit");
      statelessBlindSpots.push("Forces awkward manual math corrections in WhatsApp chat");
      statelessBlindSpots.push("Ignores the 5th-of-month Velachery flatmate ledger cycle");
    } else if (person === "Karthik") {
      statelessBlindSpots.push("Sends immediately instead of waiting for his post-7:00 PM weekday window");
      statelessBlindSpots.push("Omits one-tap UPI/GPay split link (his #1 fast-pay trigger)");
      statelessBlindSpots.push("Gets buried during daytime office standup mute hours");
    } else if (person === "Vikram") {
      statelessBlindSpots.push("No itemized receipt breakdown — high risk of repeating October's ₹620 dispute");
      statelessBlindSpots.push("Asks for a lump sum without showing Uber base fare, toll, and GST");
      statelessBlindSpots.push("Sounds accusatory instead of transparent and verifiable");
    } else if (person === "Meera") {
      statelessBlindSpots.push("Forgets to net Meera's ₹720 Assagao villa deposit credit");
      statelessBlindSpots.push("Asks for full gross amount instead of adjusted trip balance");
    } else {
      statelessBlindSpots.push("Zero knowledge of recipient's preferred payment window or UPI app");
      statelessBlindSpots.push("No check for recurring subscription or utility offsets");
      statelessBlindSpots.push("Generic robotic copy with low 24-hour settlement rate");
    }

    // Build Hindsight-Powered Strategy & Message
    let offsetMath: OffsetBreakdown = {
      grossAmount: splitShare,
      offsetAmount: 0,
      netAmount: splitShare,
      explanation: `No open credits found for ${displayName}. Exact share: ${formatInr(splitShare)}.`,
      hasOffset: false,
    };

    let bestSendTime = "7:30 PM (Evening UPI peak)";
    let toneStrategy = "Warm & Concise";
    let channelHint = "WhatsApp + GPay UPI link";
    let draftedMessage = "";
    let predictedSettleHours = "< 45 mins";
    let adaptationNote: string | undefined;

    if (person === "Rohan") {
      bestSendTime = "Within 1 hr of order or 8:15 PM (Post-class chill window)";
      toneStrategy = "Casual + Cricket/Exam Meme · Zero formality";
      channelHint = "WhatsApp DM + Meme Sticker + GPay ID";
      predictedSettleHours = "~12 mins";
      offsetMath = {
        grossAmount: detectedAmount,
        offsetAmount: 0,
        netAmount: detectedAmount,
        explanation: `No recurring offset on file. Flagged 3-day Swiggy/Zomato lag risk after 10:30 PM — splitting immediately.`,
        hasOffset: false,
      };
      draftedMessage = `Yo Rohan 🍕 survived exam week only because of that Friday pizza haha — dropping the quick ${formatInr(detectedAmount)} slice before the 10:30 PM Swiggy amnesia kicks in 😂\n\n[Attach: "Stipend hits Monday bro" CSK meme sticker]\nGPay: flatmate.velachery@okicici (${formatInr(detectedAmount)}) — whenever you're free tonight macha!`;
    } else if (person === "Ananya") {
      const grossShare = lowerQ.includes("split") ? Math.round(detectedAmount / 2) : detectedAmount;
      const wifiCredit = 250;
      const net = Math.max(0, grossShare - wifiCredit);
      bestSendTime = "8:00 PM (Post-dinner recap)";
      toneStrategy = "Transparent + Credit-First";
      channelHint = "WhatsApp DM + Offset Breakdown";
      predictedSettleHours = "~10 mins";
      offsetMath = {
        grossAmount: grossShare,
        offsetAmount: wifiCredit,
        netAmount: net,
        explanation: `Dinner half (${formatInr(grossShare)}) − Your ₹250 share of Ananya's ₹999 ACT Fibernet Wi-Fi (paid on 5th) = ${formatInr(net)} net.`,
        hasOffset: true,
      };
      draftedMessage = `Hey Ananya! Quick math for tonight's ${formatInr(detectedAmount)} dinner (${formatInr(grossShare)} each) 🍜\n\nI already subtracted my ₹250 share of your ₹999 ACT Wi-Fi bill from the 5th:\n• Dinner split: ${formatInr(grossShare)}\n• Wi-Fi offset: −₹250\n• Net to GPay: ${formatInr(net)}\n\nGPay link: upi://pay?pa=velachery@okhdfcbank&am=${net} — thanks as always for covering Wi-Fi!`;
    } else if (person === "Karthik") {
      bestSendTime = "7:15 PM Today (Weekday post-7:00 PM preference)";
      toneStrategy = "Direct + One-Tap UPI Link";
      channelHint = "Scheduled WhatsApp @ 7:15 PM + GPay Deep Link";
      predictedSettleHours = "~4 mins";
      offsetMath = {
        grossAmount: detectedAmount,
        offsetAmount: 0,
        netAmount: detectedAmount,
        explanation: `Monthly ACT Fibernet ₹999 ÷ 4 flatmates = ₹250 each (collected for Ananya's 5th-of-month bill).`,
        hasOffset: false,
      };
      draftedMessage = `Hey Karthik! Waiting till after 7 PM so I don't ping during work — here's your ${formatInr(detectedAmount)} share for this month's ACT Wi-Fi (₹999 ÷ 4).\n\nOne-tap GPay link (${formatInr(detectedAmount)}): upi://pay?pa=velachery@okicici&am=${detectedAmount}&tn=ACT-WiFi\nCheers!`;
    } else if (person === "Vikram") {
      const baseFare = Math.round(detectedAmount * 0.78);
      const toll = Math.round(detectedAmount * 0.14);
      const gst = detectedAmount - baseFare - toll;
      bestSendTime = "6:45 PM (Before evening commute)";
      toneStrategy = "Receipt-First + Itemized Transparency";
      channelHint = "WhatsApp + Uber/Ola Receipt Card";
      predictedSettleHours = "~15 mins";
      offsetMath = {
        grossAmount: detectedAmount,
        offsetAmount: 0,
        netAmount: detectedAmount,
        explanation: `No offsets. Pre-attached full receipt breakdown to prevent repeat of Oct ₹620 cab dispute.`,
        hasOffset: false,
      };
      draftedMessage = `Hey Vikram, sharing the itemized cab receipt first so everything's crystal clear before we close it 🚕\n\n• Base fare share: ${formatInr(baseFare)}\n• Toll / airport fee share: ${formatInr(toll)}\n• Taxes & platform fee: ${formatInr(gst)}\n• Total your share: ${formatInr(detectedAmount)}\n\n[Receipt Screenshot Attached]\nGPay whenever you verify: velachery@okicici`;
    } else if (person === "Meera" && bankId === "goa-trip-2026") {
      const grossShare = Math.round(detectedAmount / 2);
      const villaCredit = 720;
      const net = Math.max(0, grossShare - villaCredit);
      bestSendTime = "8:30 PM (Post-dinner recap)";
      toneStrategy = "Credit-First + Friendly";
      channelHint = "WhatsApp + Offset Summary";
      predictedSettleHours = "~10 mins";
      offsetMath = {
        grossAmount: grossShare,
        offsetAmount: villaCredit,
        netAmount: net,
        explanation: `Dinner share (${formatInr(grossShare)}) − ₹720 Assagao villa deposit credit = ${formatInr(net)} net.`,
        hasOffset: true,
      };
      draftedMessage = `Hey Meera! For the ${formatInr(detectedAmount)} seafood dinner (${formatInr(grossShare)} share), I netted your ₹720 Assagao villa deposit credit first:\n\n• Dinner share: ${formatInr(grossShare)}\n• Villa credit offset: −₹720\n• Net due: ${formatInr(net)}\n\nUPI: goasplit@okaxis (${formatInr(net)}) — thank you for booking the villa!`;
    } else {
      const hasReceiptHint = recalledText.includes("receipt") || recalledText.includes("fastag");
      const hasLateHint = recalledText.includes("10:30") || recalledText.includes("9:00 pm");
      bestSendTime = hasLateHint ? "8:30 PM–9:00 PM (Evening batch)" : "7:30 PM (Post-work UPI window)";
      toneStrategy = hasReceiptHint ? "Itemized + Proof Attached" : "Friendly + Direct UPI";
      draftedMessage = `Hey ${displayName}! Dropping a quick note for the ${formatInr(splitShare)} split (${query}).${
        hasReceiptHint ? "\n\n[Itemized bill photo attached for quick verification]" : ""
      }\n\nDirect UPI link: upi://pay?pa=ghostpayback@okicici&am=${splitShare} — no rush, whenever you're free tonight!`;
    }

    // Live adaptation based on newly logged outcomes in this session!
    if (hasRecentDispute) {
      toneStrategy = `${toneStrategy} + Extra Dispute Guardrail`;
      adaptationNote = `Live Hindsight adaptation: A recent dispute was retained for ${displayName}, so GhostPayback automatically added line-item verification language and lowered urgency.`;
      if (!draftedMessage.includes("verify")) {
        draftedMessage += `\n\nPS: Attached the exact bill breakdown — let me know if any line item looks off before paying!`;
      }
    } else if (hasRecentDelay) {
      bestSendTime = `${bestSendTime} (+ Auto-nudge follow-up in 24h)`;
      adaptationNote = `Live Hindsight adaptation: A recent delay/excuse was retained for ${displayName}; GhostPayback shortened friction with an upfront UPI handle and scheduled a light 24h follow-up.`;
    } else if (hasRecentPaidOnTime) {
      predictedSettleHours = "< 8 mins (Verified fast payer)";
      adaptationNote = `Live Hindsight adaptation: ${displayName} paid on time in your latest retained outcome — tone & timing confidence boosted to 98%.`;
    }

    return {
      query,
      targetPerson: person,
      detectedAmount,
      stateless: {
        message: statelessMessage,
        blindSpots: statelessBlindSpots,
        predictedSettleHours: "2.5 – 4 days (High ghost risk)",
        toneLabel: "Robotic · Cold Prompt",
      },
      hindsight: {
        recalled: recallRes.memories,
        draftedMessage,
        bestSendTime,
        toneStrategy,
        channelHint,
        offsetMath,
        predictedSettleHours,
        adaptationNote,
      },
      telemetry: recallRes.telemetry,
    };
  }
}

export const hindsight = new HindsightEngine();

// ---------------------------------------------------------------------------
// Learning Curve Data (Interaction 1 -> 5 -> 20)
// ---------------------------------------------------------------------------
export interface LearningMilestone {
  interaction: number;
  stage: "Cold" | "Warming" | "Calibrated";
  badge: string;
  toneAccuracy: number;
  delayPrediction: number;
  reminderEffectiveness: number;
  memoriesRetained: number;
  activeLayers: string[];
  avgSettleTime: string;
  sampleScenario: string;
  sampleDraft: string;
  whatChanged: string;
}

export const LEARNING_MILESTONES: LearningMilestone[] = [
  {
    interaction: 1,
    stage: "Cold",
    badge: "Interaction 1 · Cold Start",
    toneAccuracy: 34,
    delayPrediction: 22,
    reminderEffectiveness: 28,
    memoriesRetained: 0,
    activeLayers: ["Base LLM Prompt Only (0 Bank Memories)"],
    avgSettleTime: "64 hrs",
    sampleScenario: "Split ₹1,200 Friday dinner with Ananya & remind Rohan about ₹450 pizza",
    sampleDraft:
      "Hi Ananya, please pay ₹600 for dinner. Hi Rohan, please transfer ₹450 for Friday pizza as soon as possible. Thank you.",
    whatChanged:
      "No behavioral history exists yet. The agent misses Ananya's ₹999 Wi-Fi credit, sends a stiff message Rohan ignores, and triggers reminders at random daytime hours.",
  },
  {
    interaction: 5,
    stage: "Warming",
    badge: "Interaction 5 · Pattern Formation",
    toneAccuracy: 76,
    delayPrediction: 71,
    reminderEffectiveness: 68,
    memoriesRetained: 9,
    activeLayers: ["Episodic retain()", "Entity recall()", "Initial Timing Rules"],
    avgSettleTime: "11 hrs",
    sampleScenario: "Split ₹1,200 Friday dinner with Ananya & remind Rohan about ₹450 pizza",
    sampleDraft:
      "Hey Ananya! Dinner was ₹600 each — subtracting ₹250 for your Wi-Fi bill, so ₹350 net. Yo Rohan, quick ₹450 ping for Friday pizza before we forget, GPay whenever you're free!",
    whatChanged:
      "After 5 logged settlements, Hindsight recalls Ananya's recurring Wi-Fi credit and switches Rohan to a casual tone, cutting average settlement lag from 64 hours to 11 hours.",
  },
  {
    interaction: 20,
    stage: "Calibrated",
    badge: "Interaction 20 · Fully Calibrated",
    toneAccuracy: 96,
    delayPrediction: 94,
    reminderEffectiveness: 92,
    memoriesRetained: 34,
    activeLayers: [
      "Episodic retain()",
      "Multi-hop recall()",
      "Group reflect() Mental Models",
      "Auto-Offset + Pre-Dispute Guardrails",
    ],
    avgSettleTime: "18 mins",
    sampleScenario: "Split ₹1,200 Friday dinner with Ananya & remind Rohan about ₹450 pizza",
    sampleDraft:
      "Ananya (8:00 PM): Dinner ₹600 − ₹250 ACT Wi-Fi credit (5th) = ₹350 net · [upi://pay?am=350].\nRohan (Within 1 hr of 10:30 PM order): Yo macha 🍕 Friday pizza ₹450 before Swiggy amnesia hits 😂 [CSK meme sticker] + GPay link.",
    whatChanged:
      "With 20 interactions and Hindsight reflect() active, GhostPayback predicts late-night lag, auto-nets monthly utility offsets, pre-attaches receipts for Vikram, and schedules Karthik's links after 7:00 PM.",
  },
];

export function interpolateLearningMetrics(interaction: number) {
  const clamped = Math.max(1, Math.min(20, interaction));
  const lerp = (a: number, b: number, t: number) => Math.round(a + (b - a) * t);

  if (clamped <= 5) {
    const t = (clamped - 1) / 4;
    return {
      interaction: clamped,
      stage: clamped <= 2 ? ("Cold" as const) : ("Warming" as const),
      milestone: clamped <= 2 ? LEARNING_MILESTONES[0] : LEARNING_MILESTONES[1],
      toneAccuracy: lerp(34, 76, t),
      delayPrediction: lerp(22, 71, t),
      reminderEffectiveness: lerp(28, 68, t),
      memoriesRetained: lerp(0, 9, t),
      avgSettleLabel: clamped === 1 ? "64 hrs" : clamped <= 3 ? "32 hrs" : "11 hrs",
    };
  }

  const t = (clamped - 5) / 15;
  return {
    interaction: clamped,
    stage: clamped >= 14 ? ("Calibrated" as const) : ("Warming" as const),
    milestone: clamped >= 12 ? LEARNING_MILESTONES[2] : LEARNING_MILESTONES[1],
    toneAccuracy: lerp(76, 96, t),
    delayPrediction: lerp(71, 94, t),
    reminderEffectiveness: lerp(68, 92, t),
    memoriesRetained: lerp(9, 34, t),
    avgSettleLabel: clamped >= 16 ? "18 mins" : clamped >= 10 ? "1.4 hrs" : "6 hrs",
  };
}
