// Types for Hagar Physics Space

export interface Fact {
  id: number;
  title: string;
  category: string;
  text: string;
  isAiGenerated?: boolean;
}

export interface ScriptPart {
  timecode: string;
  narration: string;
  visual: string;
}

export interface CreatorIdeaResult {
  title: string;
  hooks: string[];
  visualSuggestions: string[];
  scriptParts: ScriptPart[];
  subjectExplanation: string;
  hashtags: string[];
}

export type CalculatorType = 'motion-basic' | 'motion-accel' | 'gravity' | 'energy-ke' | 'energy-pe' | 'einstein-relativity' | 'wave-speed';

export interface EquationVariable {
  symbol: string;
  name: string;
  unit: string;
  value: string;
  placeholder: string;
  description: string;
}

export interface SimulatedAd {
  id: string;
  title: string;
  sponsor: string;
  description: string;
  ctaText: string;
  imageUrl: string;
  cpc: number; // Cost Per Click
  clicks: number;
  impressions: number;
  earned: number;
}

export interface SavedIdea {
  id: string;
  topic: string;
  style: string;
  duration: number;
  lang: string;
  savedAt: string;
  idea: CreatorIdeaResult;
}

export interface CalculatorLog {
  id: string;
  calcType: CalculatorType;
  typeName: string;
  solvedVariable: string;
  solvedSymbol: string;
  inputs: { symbol: string; name: string; value: string; unit: string }[];
  result: string;
  unit: string;
  formula: string;
  steps: string[];
  timestamp: string;
}

export interface UserProfile {
  name: string;
  bio: string;
  favoriteField: string;
  creatorLevel: string;
  preferences: {
    language: "en" | "ar";
    autoSave: boolean;
    emailNotify: boolean;
    themeStyle: "cosmic-blue" | "quantum-amber" | "gravity-gray";
  };
  history: {
    totalCalculations: number;
    totalIdeasGenerated: number;
    feedbackSubmitted: number;
  };
}

export interface FeedbackItem {
  id: string;
  type: "calculator" | "bug" | "feature" | "other";
  subject: string;
  message: string;
  category?: string;
  timestamp: string;
}

export interface SpaceNewsItem {
  id: number;
  title: string;
  summary: string;
  category: string;
  date: string;
  source: string;
}

export interface WalletTransaction {
  id: string;
  type: "earn" | "spend";
  amount: number;
  description: string;
  descriptionAr: string;
  timestamp: string;
}

export function logWalletTransaction(
  type: "earn" | "spend",
  amount: number,
  description: string,
  descriptionAr: string
) {
  try {
    const stored = localStorage.getItem("hagar_wallet_transactions");
    const transactions: WalletTransaction[] = stored ? JSON.parse(stored) : [];
    
    const newTx: WalletTransaction = {
      id: "tx-" + Math.random().toString(36).substring(2, 11),
      type,
      amount,
      description,
      descriptionAr,
      timestamp: new Date().toISOString(),
    };
    
    transactions.unshift(newTx);
    const trimmedTxs = transactions.slice(0, 50);
    localStorage.setItem("hagar_wallet_transactions", JSON.stringify(trimmedTxs));
    
    if (type === "earn") {
      const storedEarned = localStorage.getItem("hagar_wallet_total_earned");
      const currentEarned = storedEarned ? parseFloat(storedEarned) : 108.60;
      localStorage.setItem("hagar_wallet_total_earned", (currentEarned + amount).toFixed(2));
    } else {
      const storedSpent = localStorage.getItem("hagar_wallet_total_spent");
      const currentSpent = storedSpent ? parseFloat(storedSpent) : 0;
      localStorage.setItem("hagar_wallet_total_spent", (currentSpent + amount).toFixed(2));
    }
    
    // Always sync the overall ad_simulation_revenue which acts as the active wallet balance
    const currentEarned = parseFloat(localStorage.getItem("hagar_wallet_total_earned") || "108.60");
    const currentSpent = parseFloat(localStorage.getItem("hagar_wallet_total_spent") || "0.00");
    const netBalance = Number((currentEarned - currentSpent).toFixed(2));
    localStorage.setItem("ad_simulation_revenue", netBalance.toString());

    window.dispatchEvent(new Event("hagar_stats_updated"));
  } catch (e) {
    console.error("Error logging wallet transaction", e);
  }
}

export function getWalletTransactions(): WalletTransaction[] {
  try {
    const stored = localStorage.getItem("hagar_wallet_transactions");
    if (stored) {
      return JSON.parse(stored);
    }
    
    const seeded: WalletTransaction[] = [
      {
        id: "tx-init-1",
        type: "earn",
        amount: 60.00,
        description: "Initial Channel Sponsor Milestone Bonus",
        descriptionAr: "مكافأة راعي القناة الأولية",
        timestamp: new Date(Date.now() - 3600000 * 24 * 3).toISOString()
      },
      {
        id: "tx-init-2",
        type: "earn",
        amount: 32.40,
        description: "Simulated Ad Campaign Revenue - Hagar Masters Course",
        descriptionAr: "أرباح حملة إعلانية - كورس ماسترز أكاديمية هاجر",
        timestamp: new Date(Date.now() - 3600000 * 24 * 2).toISOString()
      },
      {
        id: "tx-init-3",
        type: "earn",
        amount: 16.20,
        description: "Simulated Ad Traffic Impressions Yield",
        descriptionAr: "عائد مشاهدات حركة مرور الإعلانات المحاكاة",
        timestamp: new Date(Date.now() - 3600000 * 4).toISOString()
      }
    ];
    localStorage.setItem("hagar_wallet_transactions", JSON.stringify(seeded));
    localStorage.setItem("hagar_wallet_total_earned", "108.60");
    localStorage.setItem("hagar_wallet_total_spent", "0.00");
    localStorage.setItem("ad_simulation_revenue", "108.60");
    return seeded;
  } catch {
    return [];
  }
}

export function getLocalDateString(d: Date = new Date()): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getYesterdayDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getLocalDateString(d);
}

export interface PhysicsStreak {
  count: number;
  lastSolvedDate: string;
}

export function getPhysicsStreak(): number {
  try {
    const stored = localStorage.getItem("hagar_physics_streak");
    if (!stored) return 0;
    const parsed: PhysicsStreak = JSON.parse(stored);
    const today = getLocalDateString();
    const yesterday = getYesterdayDateString();
    
    // Check if streak was broken (last solved date is older than yesterday)
    if (parsed.lastSolvedDate && parsed.lastSolvedDate !== today && parsed.lastSolvedDate !== yesterday) {
      return 0;
    }
    return parsed.count || 0;
  } catch {
    return 0;
  }
}

export function incrementPhysicsStreak(): number {
  try {
    const today = getLocalDateString();
    const yesterday = getYesterdayDateString();
    const stored = localStorage.getItem("hagar_physics_streak");
    
    let currentStreak: PhysicsStreak = { count: 0, lastSolvedDate: "" };
    if (stored) {
      currentStreak = JSON.parse(stored);
    }
    
    // If already solved today, preserve the streak count but don't increment
    if (currentStreak.lastSolvedDate === today) {
      return currentStreak.count;
    }
    
    let newCount = 1;
    if (currentStreak.lastSolvedDate === yesterday) {
      newCount = (currentStreak.count || 0) + 1;
    }
    
    const newStreak: PhysicsStreak = {
      count: newCount,
      lastSolvedDate: today
    };
    
    localStorage.setItem("hagar_physics_streak", JSON.stringify(newStreak));
    window.dispatchEvent(new Event("hagar_streak_updated"));
    // Dispatch physics confetti event
    window.dispatchEvent(new CustomEvent("hagar_physics_confetti", { detail: { type: "streak", count: newCount } }));
    return newCount;
  } catch (e) {
    console.error("Error updating streak", e);
    return 0;
  }
}

export interface Advertiser {
  id: string;
  name: string;
  nameAr: string;
  logoUrl?: string;
  website?: string;
  createdAt: string;
}

export interface GuestOfHonor {
  id: string;
  name: string;
  nameAr: string;
  title: string;
  titleAr: string;
  avatarUrl?: string;
  profileUrl?: string;
  rank?: string;
  rankAr?: string;
  createdAt: string;
  scanCount?: number;
  isHighlighted?: boolean;
}

export interface HonorsData {
  advertisers: Advertiser[];
  guestsOfHonor: GuestOfHonor[];
}




