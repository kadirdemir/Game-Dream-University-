import type { KpiKey, Kpis, ProfileId, Season } from "../data/schema";
import type { ScenarioId } from "./Gamification";
import { SCENARIO_DEFS } from "./Gamification";
import { hashStringToSeed, SeededRng } from "./prng";

export type GameMode = "free" | "sprint" | "years4";
export type SprintMedal = "none" | "bronze" | "silver" | "gold" | "platinum";

export const SPRINT_MAX_TERMS = 10;
export const YEARS4_MAX_TERMS = 8;

export function maxTermsForMode(mode: GameMode): number | null {
  if (mode === "sprint") return SPRINT_MAX_TERMS;
  if (mode === "years4") return YEARS4_MAX_TERMS;
  return null;
}

export function isLimitedMode(mode: GameMode): boolean {
  return mode === "sprint" || mode === "years4";
}
export const GHOST_STORAGE_KEY = "hu_ghost_best_v1";

export interface RivalGrowthCurve {
  baseGrowthPerTerm: number;
  momentumPerTerm: number;
  volatility: number;
  seasonBonus: Record<Season, number>;
  softCap: number;
  ceiling: number;
  noiseSalt: number;
}

export interface AiRivalDef {
  id: string;
  name: string;
  shortName: string;
  profile: ProfileId;
  personality: string;
  focusKpis: [KpiKey, KpiKey];
  startingTp: number;
  growthCurve: RivalGrowthCurve;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  shortName: string;
  profile: ProfileId;
  personality: string;
  focusKpis: KpiKey[];
  tp: number;
  tier: number;
  isPlayer: boolean;
  rank: number;
  gapToAbove: number;
}

export interface GhostTermSnapshot {
  tp: number;
  kpis: Kpis;
}

export type GhostStore = Record<string, GhostTermSnapshot>;

export interface ChallengePayload {
  v: 1;
  seed: number;
  scenario: ScenarioId;
  profile: ProfileId;
  challengerName: string;
  challengerUni: string;
  targetTp: number;
  mode: "sprint";
  /** 2 = created by the growth version (campus starts with one building). Missing = older challenge link. */
  gv?: 2;
}

export interface SprintPreset {
  id: string;
  title: string;
  seedCode: string;
  seed: number;
  scenario: ScenarioId;
  profile: ProfileId;
}

/** 5 Turkish collegiate AI rivals aligned with kademe2-3-content.json */
export const AI_RIVALS: AiRivalDef[] = [
  {
    id: "rakip_anadolu_teknik",
    name: "Anatolian Technical and Research University",
    shortName: "ATRU",
    profile: "devlet",
    personality: "Research Fortress",
    focusKpis: ["AC", "AI"],
    startingTp: 560,
    growthCurve: {
      baseGrowthPerTerm: 62,
      momentumPerTerm: 2.5,
      volatility: 0.06,
      seasonBonus: { guz: 14, bahar: 4, yaz: -8 },
      softCap: 1250,
      ceiling: 1500,
      noiseSalt: 101,
    },
  },
  {
    id: "rakip_nova_girisim",
    name: "Nova Venture University",
    shortName: "NVU",
    profile: "vakif",
    personality: "Fast Entrepreneur",
    focusKpis: ["MS", "AC"],
    startingTp: 470,
    growthCurve: {
      baseGrowthPerTerm: 92,
      momentumPerTerm: -3.5,
      volatility: 0.2,
      seasonBonus: { guz: 8, bahar: 6, yaz: -22 },
      softCap: 1200,
      ceiling: 1420,
      noiseSalt: 202,
    },
  },
  {
    id: "rakip_ege_kiyi",
    name: "Aegean Coast University",
    shortName: "ACU",
    profile: "devlet",
    personality: "Student Friendly",
    focusKpis: ["OM", "PM"],
    startingTp: 500,
    growthCurve: {
      baseGrowthPerTerm: 66,
      momentumPerTerm: 1.5,
      volatility: 0.1,
      seasonBonus: { guz: 2, bahar: 20, yaz: -4 },
      softCap: 1220,
      ceiling: 1450,
      noiseSalt: 303,
    },
  },
  {
    id: "rakip_sifa_yasam",
    name: "Vita Life Sciences University",
    shortName: "VLSU",
    profile: "vakif",
    personality: "Health & Life",
    focusKpis: ["AK", "AC"],
    startingTp: 520,
    growthCurve: {
      baseGrowthPerTerm: 64,
      momentumPerTerm: 2.0,
      volatility: 0.09,
      seasonBonus: { guz: 6, bahar: 12, yaz: 2 },
      softCap: 1260,
      ceiling: 1500,
      noiseSalt: 404,
    },
  },
  {
    id: "rakip_toros_bolge",
    name: "Taurus Regional Development University",
    shortName: "TRDU",
    profile: "devlet",
    personality: "Regional & Global",
    focusKpis: ["AI", "MS"],
    startingTp: 450,
    growthCurve: {
      baseGrowthPerTerm: 48,
      momentumPerTerm: 6.0,
      volatility: 0.12,
      seasonBonus: { guz: 10, bahar: 6, yaz: 4 },
      softCap: 1240,
      ceiling: 1480,
      noiseSalt: 505,
    },
  },
];

export const SPRINT_PRESETS: SprintPreset[] = [
  { id: "dengeli", title: "Balanced Campus", seedCode: "DENGELI-2026", seed: hashStringToSeed("DENGELI-2026"), scenario: "tarihi", profile: "devlet" },
  { id: "arastirma", title: "Research Push", seedCode: "ARGE-2026", seed: hashStringToSeed("ARGE-2026"), scenario: "yeniKurulan", profile: "devlet" },
  { id: "ogrenci", title: "Student-Friendly Coast", seedCode: "KIYI-2026", seed: hashStringToSeed("KIYI-2026"), scenario: "denizKenari", profile: "vakif" },
];

function seasonAtTick(tick: number): Season {
  const order: Season[] = ["guz", "bahar", "yaz"];
  return order[Math.max(0, tick - 1) % 3];
}

/** Deterministic AI rival TP calculation using Mulberry32(seed XOR noiseSalt). */
export function computeRivalTpAtTick(rival: AiRivalDef, seed: number, tick: number): number {
  const g = rival.growthCurve;
  const rng = new SeededRng((seed ^ g.noiseSalt) >>> 0);
  let tp = rival.startingTp;
  const steps = Math.max(0, Math.min(200, tick - 1));
  for (let t = 1; t <= steps; t++) {
    const season = seasonAtTick(t);
    const u = rng.nextSigned();
    const soft = tp > g.softCap ? Math.max(0.2, 1 - (tp - g.softCap) / Math.max(1, g.ceiling - g.softCap)) : 1;
    const rawGain = (g.baseGrowthPerTerm + g.momentumPerTerm * (t - 1) + g.seasonBonus[season]) * (1 + u * g.volatility) * soft;
    tp = Math.min(g.ceiling, Math.max(200, tp + rawGain));
  }
  return Math.round(tp);
}

export function computeSprintMedal(tp: number): { tier: SprintMedal; label: string; emoji: string } {
  if (tp >= 1320) return { tier: "platinum", label: "Platinum Senate", emoji: "💎" };
  if (tp >= 1160) return { tier: "gold", label: "Gold Campus", emoji: "🥇" };
  if (tp >= 960) return { tier: "silver", label: "Silver Faculty", emoji: "🥈" };
  if (tp >= 760) return { tier: "bronze", label: "Bronze Campus", emoji: "🥉" };
  return { tier: "none", label: "Participation", emoji: "🎓" };
}

/** 8-term medals, scaled from the 10-term Sprint bands using the review's term-8 score range. */
export function computeYears4Medal(tp: number): { tier: SprintMedal; label: string; emoji: string } {
  if (tp >= 1050) return { tier: "platinum", label: "Platinum Senate", emoji: "💎" };
  if (tp >= 900) return { tier: "gold", label: "Gold Campus", emoji: "🥇" };
  if (tp >= 720) return { tier: "silver", label: "Silver Faculty", emoji: "🥈" };
  if (tp >= 520) return { tier: "bronze", label: "Bronze Campus", emoji: "🥉" };
  return { tier: "none", label: "Participation", emoji: "🎓" };
}

export function computeModeMedal(tp: number, mode: GameMode): { tier: SprintMedal; label: string; emoji: string } {
  return mode === "years4" ? computeYears4Medal(tp) : computeSprintMedal(tp);
}

/** Deterministic fallback Ghost KPI benchmark when the user has no personal best for a term yet. */
export function getFallbackGhostKpis(tick: number): Kpis {
  const progress = Math.min(1, Math.max(0, (tick - 1) / 9));
  const bump = Math.round(progress * 26);
  return {
    MS: Math.min(90, 58 + bump),
    AI: Math.min(90, 44 + bump),
    AK: Math.min(90, 48 + bump),
    AC: Math.min(90, 36 + bump),
    OM: Math.min(90, 56 + Math.round(bump * 0.9)),
    PM: Math.min(90, 55 + Math.round(bump * 0.85)),
  };
}

export function loadGhostStore(): GhostStore {
  try {
    const raw = localStorage.getItem(GHOST_STORAGE_KEY);
    if (!raw || raw.length > 32768) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const out: GhostStore = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (k === "__proto__" || k === "constructor" || k === "prototype") continue;
      if (!/^\d{1,3}$/.test(k) || !v || typeof v !== "object") continue;
      const obj = v as Record<string, unknown>;
      const tp = typeof obj.tp === "number" && Number.isFinite(obj.tp) ? Math.max(0, Math.min(5000, Math.round(obj.tp))) : 0;
      const kpisObj = obj.kpis as Record<string, unknown> | undefined;
      if (!kpisObj || typeof kpisObj !== "object") continue;
      const clampKpi = (val: unknown, fb: number) =>
        typeof val === "number" && Number.isFinite(val) ? Math.max(0, Math.min(100, Math.round(val))) : fb;
      out[k] = {
        tp,
        kpis: {
          MS: clampKpi(kpisObj.MS, 55),
          AI: clampKpi(kpisObj.AI, 45),
          AK: clampKpi(kpisObj.AK, 45),
          AC: clampKpi(kpisObj.AC, 35),
          OM: clampKpi(kpisObj.OM, 55),
          PM: clampKpi(kpisObj.PM, 55),
        },
      };
    }
    return out;
  } catch {
    return {};
  }
}

export function saveGhostStore(store: GhostStore): void {
  try {
    localStorage.setItem(GHOST_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // ignore quota errors
  }
}

function sanitizeLabel(input: unknown, fallback: string, maxLen: number): string {
  if (typeof input !== "string") return fallback;
  const cleaned = input.replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, maxLen);
  return cleaned || fallback;
}

const MAX_CHALLENGE_HASH_LEN = 1024;

export function encodeChallengeHash(payload: ChallengePayload): string {
  const safe: ChallengePayload = {
    v: 1,
    seed: (payload.seed >>> 0) || 1,
    scenario: Object.prototype.hasOwnProperty.call(SCENARIO_DEFS, payload.scenario) ? payload.scenario : "tarihi",
    profile: payload.profile === "vakif" ? "vakif" : "devlet",
    challengerName: sanitizeLabel(payload.challengerName, "Player", 40),
    challengerUni: sanitizeLabel(payload.challengerUni, "Aegean Science University", 50),
    targetTp: Number.isFinite(payload.targetTp) ? Math.max(0, Math.min(5000, Math.round(payload.targetTp))) : 800,
    mode: "sprint",
    ...(payload.gv === 2 ? { gv: 2 as const } : {}),
  };
  const bytes = new TextEncoder().encode(JSON.stringify(safe));
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeChallengeHash(b64url: string): ChallengePayload | null {
  try {
    if (typeof b64url !== "string" || b64url.length === 0 || b64url.length > MAX_CHALLENGE_HASH_LEN) return null;
    if (!/^[A-Za-z0-9_-]+$/.test(b64url)) return null;
    const b64 = b64url.replace(/-/g, "+").replace(/_/g, "/");
    const bin = atob(b64);
    if (bin.length > 1024) return null;
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const parsed = JSON.parse(new TextDecoder().decode(bytes)) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    const o = parsed as Record<string, unknown>;
    if (o.v !== 1) return null;
    const rawSeed = typeof o.seed === "number" && Number.isFinite(o.seed) ? (o.seed >>> 0) : 0;
    if (!rawSeed) return null;
    const scenario: ScenarioId =
      typeof o.scenario === "string" && Object.prototype.hasOwnProperty.call(SCENARIO_DEFS, o.scenario)
        ? (o.scenario as ScenarioId)
        : "tarihi";
    const profile: ProfileId = o.profile === "vakif" ? "vakif" : "devlet";
    const targetTp =
      typeof o.targetTp === "number" && Number.isFinite(o.targetTp)
        ? Math.max(0, Math.min(5000, Math.round(o.targetTp)))
        : 800;
    return {
      v: 1,
      seed: rawSeed,
      scenario,
      profile,
      challengerName: sanitizeLabel(o.challengerName, "Rival", 40),
      challengerUni: sanitizeLabel(o.challengerUni, "Rival University", 50),
      targetTp,
      mode: "sprint",
      ...(o.gv === 2 ? { gv: 2 as const } : {}),
    };
  } catch {
    return null;
  }
}
