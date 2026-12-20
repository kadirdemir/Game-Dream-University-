// Kademe 5 — Global Leaderboard Client + "Şampiyonun Kampüsünü Gez" Offline/Cloudflare Bridge
import type { ProfileId } from "../data/schema";
import type { GameMode, SprintMedal } from "./Competition";
import type { ScenarioId } from "./Gamification";
import { SimulationEngine } from "./SimulationEngine";
import type { ReplayBundle } from "./ReplayVerifier";

export interface GlobalChampionEntry {
  id: string;
  playerName: string;
  universityName: string;
  profile: ProfileId;
  scenario: ScenarioId;
  mode: GameMode;
  seed: number;
  tp: number;
  kp: number;
  tier: number;
  medal: SprintMedal;
  term: number;
  verified: boolean;
  checksum: string;
  campusHash: string;
  createdAt: string;
  isCurated?: boolean;
}

const GLOBAL_BOARD_STORAGE_KEY = "hu_global_board_v1";

function isLocalStaticHost(): boolean {
  if (typeof window === "undefined") return true;
  const customApi = (window as unknown as Record<string, unknown>).__HU_API_BASE__;
  if (typeof customApi === "string" && customApi.length > 0) return false;
  const h = window.location.hostname;
  return h === "localhost" || h === "127.0.0.1" || h === "" || h === "[::1]";
}

function getApiBase(): string {
  const customApi = typeof window !== "undefined" ? (window as unknown as Record<string, unknown>).__HU_API_BASE__ : undefined;
  return typeof customApi === "string" && customApi.length > 0 ? customApi.replace(/\/+$/, "") : "";
}

let cachedCurated: GlobalChampionEntry[] | null = null;

/** Deterministically builds 5 curated Turkish collegiate champion campuses with valid compact snapshots. */
export async function getCuratedChampions(): Promise<GlobalChampionEntry[]> {
  if (cachedCurated) return cachedCurated;
  const specs: Array<{
    id: string;
    playerName: string;
    universityName: string;
    profile: ProfileId;
    scenario: ScenarioId;
    seed: number;
    turns: number;
    extraBuildings: Array<{ type: "kutuphane" | "laboratuvar" | "spor" | "amfi" | "derslik"; x: number; z: number }>;
  }> = [
    {
      id: "champ_bogaz_bilim",
      playerName: "Prof. Dr. Deniz Kaya",
      universityName: "Boğaziçi Bilim ve Kültür Üniv.",
      profile: "devlet",
      scenario: "denizKenari",
      seed: 20261201,
      turns: 6,
      extraBuildings: [
        { type: "kutuphane", x: -5, z: -2 },
        { type: "laboratuvar", x: 5, z: -2 },
        { type: "amfi", x: -5, z: 2 },
      ],
    },
    {
      id: "champ_anadolu_teknik",
      playerName: "Doç. Dr. Mert Arslan",
      universityName: "Anadolu İleri Teknoloji Üniv.",
      profile: "devlet",
      scenario: "yeniKurulan",
      seed: 20261202,
      turns: 5,
      extraBuildings: [
        { type: "laboratuvar", x: -5, z: -3 },
        { type: "spor", x: 5, z: 2 },
      ],
    },
    {
      id: "champ_ege_vakif",
      playerName: "Dr. Selin Demir",
      universityName: "İzmir Yenilikçi Vakıf Üniv.",
      profile: "vakif",
      scenario: "tarihi",
      seed: 20261203,
      turns: 5,
      extraBuildings: [
        { type: "kutuphane", x: -5, z: -4 },
        { type: "amfi", x: 5, z: -4 },
      ],
    },
    {
      id: "champ_marmara_ekol",
      playerName: "Prof. Dr. Emre Aydın",
      universityName: "Marmara Tarihî Kampüs Üniv.",
      profile: "devlet",
      scenario: "tarihi",
      seed: 20261204,
      turns: 4,
      extraBuildings: [{ type: "derslik", x: -5, z: 3 }],
    },
    {
      id: "champ_akdeniz_kampus",
      playerName: "Zeynep Çelik",
      universityName: "Akdeniz Sahil Üniversitesi",
      profile: "vakif",
      scenario: "denizKenari",
      seed: 20261205,
      turns: 4,
      extraBuildings: [{ type: "spor", x: -5, z: -3 }],
    },
  ];

  const out: GlobalChampionEntry[] = [];
  for (const sp of specs) {
    const sim = new SimulationEngine();
    sim.sessionOrigin = "shared";
    sim.startNewCampus({
      playerName: sp.playerName,
      universityName: sp.universityName,
      profile: sp.profile,
      scenario: sp.scenario,
      mode: "sprint",
      seed: sp.seed,
      sessionOrigin: "shared",
      legacyGrowth: true, // curated champion campuses keep their original multi-building layout
    });
    for (const eb of sp.extraBuildings) sim.placeBuilding(eb.type, eb.x, eb.z, 0);
    for (let t = 0; t < sp.turns; t++) {
      sim.setActiveRole("rektor");
      sim.performRoleAction("butce");
      sim.setActiveRole("dekan");
      sim.performRoleAction("akred");
      sim.advanceTerm();
    }
    const campusHash = await sim.encodeShareHash();
    const kp = Object.values(sim.characterProgress).reduce((acc, p) => acc + p.kp, 0);
    out.push({
      id: sp.id,
      playerName: sp.playerName,
      universityName: sp.universityName,
      profile: sp.profile,
      scenario: sp.scenario,
      mode: "sprint",
      seed: sp.seed,
      tp: sim.scoreBreakdown.totalScore,
      kp,
      tier: sim.state.level,
      medal: sim.scoreBreakdown.totalScore >= 1100 ? "gold" : sim.scoreBreakdown.totalScore >= 850 ? "silver" : "bronze",
      term: sim.state.tick,
      verified: true,
      checksum: "curated_" + sp.seed.toString(16),
      campusHash,
      createdAt: "2026-12-19",
      isCurated: true,
    });
  }
  cachedCurated = out.sort((a, b) => b.tp - a.tp);
  return cachedCurated;
}


const VALID_MODES = new Set(["free", "sprint"]);
const VALID_SCENARIOS = new Set(["tarihi", "yeniKurulan", "denizKenari"]);
const VALID_MEDALS = new Set(["none", "bronze", "silver", "gold", "platinum"]);

function sanitizeChampionEntry(raw: unknown): GlobalChampionEntry | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const e = raw as Record<string, unknown>;
  if (typeof e.id !== "string" || e.id.length === 0 || e.id.length > 64) return null;
  if (typeof e.universityName !== "string" || typeof e.playerName !== "string") return null;
  const tp = typeof e.tp === "number" && Number.isFinite(e.tp) ? Math.max(0, Math.min(10000, Math.round(e.tp))) : NaN;
  if (Number.isNaN(tp)) return null;
  const kp = typeof e.kp === "number" && Number.isFinite(e.kp) ? Math.max(0, Math.min(100000, Math.round(e.kp))) : 0;
  const tier = typeof e.tier === "number" && Number.isFinite(e.tier) ? Math.max(1, Math.min(5, Math.round(e.tier))) : 1;
  const term = typeof e.term === "number" && Number.isFinite(e.term) ? Math.max(1, Math.min(999, Math.round(e.term))) : 1;
  const seed = typeof e.seed === "number" && Number.isFinite(e.seed) ? Math.max(1, Math.round(e.seed) >>> 0) : 1;
  const campusHash = typeof e.campusHash === "string" && e.campusHash.length <= 4096 ? e.campusHash : "";
  return {
    id: e.id.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 64),
    playerName: e.playerName.replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, 40) || "Oyuncu",
    universityName: e.universityName.replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, 60) || "Üniversite",
    profile: e.profile === "vakif" ? "vakif" : "devlet",
    scenario: typeof e.scenario === "string" && VALID_SCENARIOS.has(e.scenario) ? (e.scenario as ScenarioId) : "tarihi",
    mode: typeof e.mode === "string" && VALID_MODES.has(e.mode) ? (e.mode as GameMode) : "sprint",
    seed,
    tp,
    kp,
    tier,
    medal: typeof e.medal === "string" && VALID_MEDALS.has(e.medal) ? (e.medal as SprintMedal) : "none",
    term,
    verified: Boolean(e.verified),
    checksum: typeof e.checksum === "string" ? e.checksum.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 64) : "",
    campusHash,
    createdAt: typeof e.createdAt === "string" ? e.createdAt.slice(0, 32) : "",
    isCurated: Boolean(e.isCurated),
  };
}

export async function fetchChampionCampusHash(entry: GlobalChampionEntry): Promise<string | null> {
  if (entry.campusHash && entry.campusHash.length > 0) return entry.campusHash;
  if (isLocalStaticHost()) return null;
  try {
    const res = await fetch(`${getApiBase()}/api/campus/${encodeURIComponent(entry.id)}`, { headers: { Accept: "application/json" } });
    if (!res.ok) return null;
    const data = (await res.json()) as { campus?: { campusHash?: unknown } };
    const hash = data?.campus?.campusHash;
    return typeof hash === "string" && hash.length > 0 && hash.length <= 4096 ? hash : null;
  } catch {
    return null;
  }
}

function loadLocalSubmitted(): GlobalChampionEntry[] {
  try {
    const raw = localStorage.getItem(GLOBAL_BOARD_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(sanitizeChampionEntry).filter((x): x is GlobalChampionEntry => x !== null);
  } catch {
    return [];
  }
}

function saveLocalSubmitted(entries: GlobalChampionEntry[]): void {
  try {
    localStorage.setItem(GLOBAL_BOARD_STORAGE_KEY, JSON.stringify(entries.slice(0, 30)));
  } catch {
    // ignore quota
  }
}

export async function fetchGlobalLeaderboard(): Promise<{ entries: GlobalChampionEntry[]; source: "cloud" | "local" }> {
  const curated = await getCuratedChampions();
  const local = loadLocalSubmitted();

  if (!isLocalStaticHost()) {
    try {
      const res = await fetch(`${getApiBase()}/api/leaderboard`, { headers: { Accept: "application/json" } });
      if (res.ok) {
        const data = (await res.json()) as { entries?: GlobalChampionEntry[] };
        if (Array.isArray(data.entries) && data.entries.length > 0) {
          const clean = data.entries.map(sanitizeChampionEntry).filter((x): x is GlobalChampionEntry => x !== null);
          return { entries: clean.sort((a, b) => b.tp - a.tp), source: "cloud" };
        }
      }
    } catch {
      // Fall back gracefully to local champion board
    }
  }

  const merged = [...local, ...curated].sort((a, b) => b.tp - a.tp);
  return { entries: merged, source: "local" };
}

export async function submitGlobalScore(entry: Omit<GlobalChampionEntry, "id" | "createdAt">, replay?: ReplayBundle, turnstileToken?: string): Promise<{ ok: boolean; saved: GlobalChampionEntry; source: "cloud" | "local" }> {
  const saved: GlobalChampionEntry = {
    ...entry,
    id: "run_" + Date.now().toString(36) + "_" + Math.abs(entry.seed).toString(36),
    createdAt: new Date().toISOString().slice(0, 10),
  };

  if (!isLocalStaticHost()) {
    try {
      const res = await fetch(`${getApiBase()}/api/scores`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ replay, campusHash: saved.campusHash, turnstileToken: turnstileToken ?? "" }),
      });
      if (res.ok) {
        const body = (await res.json()) as { id?: string };
        if (body.id) saved.id = body.id;
        return { ok: true, saved, source: "cloud" };
      }
    } catch {
      // Fall back to local persistence
    }
  }

  const existing = loadLocalSubmitted().filter((e) => e.checksum !== saved.checksum);
  existing.unshift(saved);
  saveLocalSubmitted(existing);
  return { ok: true, saved, source: "local" };
}
