
import type { ReplayAction, ReplayBundle } from "./ReplayVerifier";
import { VALID_CHARACTER_IDS, characterLevelFromXp, getCharacterById, getDefaultCharacterForRole, type RpgCharacter, type WeatherKind } from "./RpgCharacters";
import { ENCYCLOPEDIA_QUIZ, GARDEN_MILESTONES, QUIZ_KP_REWARD, type GardenMilestone } from "./Kademe3Content";
import {
  BUILDING_DEFS,
  ROLE_CONFIGS,
  SYNERGY_RULES,
  STARTING_POPULATION,
  V3_STUDENT_GROWTH,
  TERM_BALANCE,
  type BuildingId,
  type BuildingInstance,
  type GameState,
  type KpiKey,
  type Kpis,
  type ProfileId,
  type RoleConfig,
  type RoleId,
  type Season,
  type SynergyRule,
} from "../data/schema";
import {
  applyEffects,
  resolveSenateVote,
  type DecisionCard,
  type EventsFile,
  type GameEvent,
  type RoleEvent,
  type SenateAgenda,
  type BigCampusEvent,
} from "../data/events.types";
import {
  EVENT_RULES_V1,
  EVENT_RULES_V2,
  FOLLOW_UP_RULES,
  eventCooldownTerms,
  pickBigCampusEvents,
  pickVariedEvent,
  pickVariedSwipeCard,
  queueFollowUpsForDecision,
  rememberShow,
  visualKindForBigEvent,
  type EventDecisionRecord,
  type EventShowRecord,
  type QueuedFollowUp,
} from "./EventVariety";
import { swipeCardRole, type SwipeCategory } from "./SwipeDeck";
import { CAMPUS_PLAYER_PLACEHOLDER, pickForeignUniversityName } from "./UniversityCatalog";
import eventsData from "../data/events.json";
import {
  COMBO_DEFS,
  SCENARIO_DEFS,
  computeLevelFromKp,
  computeTotalScore,
  getLevelEffectMultiplier,
  getMaxSlotsForTier,
  getUnlockedBadges,
  type CharacterProgress,
  type ComboId,
  type ScenarioId,
  type ScoreBreakdown,
} from "./Gamification";
import { getDailySprintSeed, SeededRng } from "./prng";
import {
  AGE_REQUIREMENTS,
  AGES,
  REKTORLUK_LOT,
  TYPE_TR,
  ageName,
  lotIdAtCell,
  lotsForAge,
  typesForAge,
  unlockAgeOfLot,
  unlockAgeOfType,
  type Kademe,
  type AgeAdvanceInfo,
} from "./CampusGrowth";
import {
  AI_RIVALS,
  SPRINT_MAX_TERMS,
  YEARS4_MAX_TERMS,
  isLimitedMode,
  maxTermsForMode,
  computeRivalTpAtTick,
  computeModeMedal,
  computeSprintMedal,
  decodeChallengeHash,
  encodeChallengeHash,
  getFallbackGhostKpis,
  loadGhostStore,
  saveGhostStore,
  type ChallengePayload,
  type GameMode,
  type GhostStore,
  type LeaderboardEntry,
  type SprintMedal,
} from "./Competition";

export const GRID_SIZE = 16; // -8 .. +7
export const GRID_MIN = -8;
export const GRID_MAX = 7;

export interface ExtendedBuilding extends BuildingInstance {
  rotation: number; // 0, 1, 2, 3 (90-degree steps)
  synergyId?: string;
  paidCost?: number;
}

export interface ActiveSynergyInstance {
  ruleId: string;
  name: string;
  buildingUids: [string, string];
  centerX: number;
  centerZ: number;
}

export interface TermSummary {
  revenue: number;
  expense: number;
  net: number;
  ratio: number;
  load: number;
}

export interface CampusSavePayload {
  v: 1;
  name: string;
  profile: ProfileId;
  tick: number;
  cash: number;
  enrolled: number;
  faculty: number;
  activeRole: RoleId;
  kpis: Kpis;
  discovered: string[];
  buildings: { t: BuildingId; x: number; z: number; r: number; p?: number }[];
  celebrationCooldowns?: { graduation: number; festival: number };
  roleActionCooldowns?: Record<string, number>;
  lastInvestmentTick?: number;
  deepDeficitTerms?: number;
  bankrupt?: boolean;
  playerName?: string;
  scenario?: ScenarioId;
  slots?: RoleId[];
  ap?: Partial<Record<RoleId, number>>;
  rp?: Partial<Record<RoleId, [number, number, number]>>; // [kp, actionCount, comboCount]
  combos?: ComboId[];
  msHist?: number[];
  repeats?: Record<string, [number, number]>; // [lastTick, streak]
  tp?: number;
  rescueUntil?: number;
  aps?: Partial<Record<RoleId, number>>;
  seed?: number;
  rngState?: number;
  mode?: GameMode;
  sprintDone?: boolean;
  quizIds?: string[];
  gardenIds?: string[];
  chars?: Partial<Record<RoleId, string>>;
  charXp?: Record<string, number>;
  weather?: WeatherKind;
  eventRules?: 1 | 2;
  eventCds?: Record<string, number>;
  eventShows?: EventShowRecord[];
  eventDecisions?: EventDecisionRecord[];
  followUps?: QueuedFollowUp[];
  shownThisTerm?: string[];
  roleEvTerm?: number;
  bigShownYear?: string[];
  lastBig?: string;
  chanceCache?: Record<string, boolean>;
  eventRngState?: number;
  swipeRecent?: string[];
  swipeCount?: number;
  swipeLastCats?: string[];
  swipeCardId?: string;
  swipeShownTerm?: string[];
  curEv?: string;
  /** 2 = campus started with the Age-of-Empires growth rules (missing on older saves = legacy campus). */
  gv?: number;
  /** Current age (kademe) under the growth rules. */
  age?: number;
  /** 3 = v3 starting budget. Missing on older saves. */
  eco?: 3;
}

export interface VisualEventTrigger {
  kind: "graduation" | "festival" | "bell" | "synergy" | "crisis";
  label: string;
}

export const ROLE_META: Record<RoleId, { accent: string; cameraTier: 1 | 2 | 3; shortLabel: string; emoji: string }> = {
  rektor: { accent: "#2c5f8a", cameraTier: 1, shortLabel: "Rector", emoji: "🎓" },
  dekan: { accent: "#7b4b94", cameraTier: 2, shortLabel: "Dean", emoji: "🏛️" },
  bolum: { accent: "#4a7c59", cameraTier: 2, shortLabel: "Dept. Head", emoji: "📚" },
  profesor: { accent: "#b85d3b", cameraTier: 3, shortLabel: "Professor", emoji: "🔬" },
  ogrenci: { accent: "#d97706", cameraTier: 3, shortLabel: "Student", emoji: "🎒" },
  genelsekreter: { accent: "#3b526b", cameraTier: 2, shortLabel: "Secretary", emoji: "📋" },
  oidb: { accent: "#0f766e", cameraTier: 2, shortLabel: "Student Affairs", emoji: "🗂️" },
  sks: { accent: "#c2415c", cameraTier: 2, shortLabel: "Student Life", emoji: "☕" },
  strateji: { accent: "#4d6b3c", cameraTier: 2, shortLabel: "Strategy", emoji: "📊" },
  yapi: { accent: "#8c5a2b", cameraTier: 2, shortLabel: "Facilities", emoji: "🏗️" },
};

export const SYNERGY_LORE: Record<string, { title: string; comboText: string; bonusText: string; hint: string; icon: string }> = {
  saatKulesi: {
    title: "Clock Tower & Rectorate",
    comboText: "Classroom + Tower",
    bonusText: "Academic Reputation +4, Accreditation +2, Industry income ×1.03",
    hint: "Place a Tower directly beside a Classroom block.",
    icon: "🕰️",
  },
  arastirmaEnstitusu: {
    title: "Central Research Institute",
    comboText: "Laboratory + Courtyard",
    bonusText: "Project income ×1.25, Research Output +5",
    hint: "Place a Laboratory block adjacent to a Courtyard / Plaza.",
    icon: "🧪",
  },
  yasamMerkezi: {
    title: "Student Life Center",
    comboText: "Dormitory + Cafe",
    bonusText: "Student Life income ×1.15, Student Satisfaction +4",
    hint: "Place a Student Dormitory next to a Cafe / Dining Hall block.",
    icon: "🏮",
  },
  senlikAmfisi: {
    title: "Spring Festival & Graduation Grounds",
    comboText: "Amphitheater + Courtyard",
    bonusText: "Student Satisfaction +3, Reputation +2, Staff +1, festival effects",
    hint: "Build an Amphitheater block beside a Courtyard / Plaza.",
    icon: "🎉",
  },
  calismaKompleksi: {
    title: "Academic Study Complex",
    comboText: "Library + Classroom",
    bonusText: "Accreditation +3, Research +2, Student Satisfaction +2",
    hint: "Place Library and Classroom blocks next to each other.",
    icon: "📖",
  },
};

const STORAGE_KEY = "hayalindeki_universite_save_v1";
const STORAGE_BACKUP_KEY = "hayalindeki_universite_save_v1_backup";
const CHALLENGE_STORAGE_KEY = "hayalindeki_universite_challenge_v1";
const ALL_EVENTS = (eventsData as unknown as EventsFile).events;
const MAX_HASH_LEN = 4096;
const MAX_DECOMPRESSED_BYTES = 65536;
const MAX_BUILDINGS = 200;
const VALID_ROLE_IDS = new Set<string>(ROLE_CONFIGS.map((r) => r.id));
const VALID_COMBO_IDS = new Set<string>(COMBO_DEFS.map((c) => c.id));
const VALID_SYNERGY_IDS = new Set<string>(SYNERGY_RULES.map((r) => r.id));
const VALID_QUIZ_IDS = new Set<string>(ENCYCLOPEDIA_QUIZ.map((q) => q.id));
const VALID_GARDEN_IDS = new Set<string>(GARDEN_MILESTONES.map((g) => g.id));
const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);

function isSafeKey(k: string): boolean {
  return typeof k === "string" && k.length > 0 && k.length <= 64 && !FORBIDDEN_KEYS.has(k);
}

function safeStr(val: unknown, fallback: string, maxLen: number): string {
  if (typeof val !== "string") return fallback;
  const cleaned = val.replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, maxLen);
  return cleaned || fallback;
}

function safeNum(val: unknown, fallback: number, min: number, max: number): number {
  if (typeof val !== "number" || !Number.isFinite(val)) return fallback;
  return clamp(val, min, max);
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

import { SWIPE_DECK, type SwipeCard } from "./SwipeDeck";

export class SimulationEngine {
  public state: GameState;
  public playerName = CAMPUS_PLAYER_PLACEHOLDER;
  public universityName: string;
  public scenario: ScenarioId = "tarihi";
  public activeRoleSlots: RoleId[] = ["rektor", "dekan"];
  public roleAP: Partial<Record<RoleId, number>> = { rektor: 2, dekan: 2 };
  public apSpentByRole: Partial<Record<RoleId, number>> = {};
  public characterProgress: Record<RoleId, CharacterProgress> = {} as Record<RoleId, CharacterProgress>;
  public termRolesActed: Set<RoleId> = new Set();
  public termCombosTriggered: Set<ComboId> = new Set();
  public termComboLevel: Partial<Record<ComboId, number>> = {};
  public seed: number = getDailySprintSeed();
  public rng: SeededRng = new SeededRng(this.seed);
  private uidCounter = 1;
  public mode: GameMode = "free";
  public sprintFinished = false;
  /** 3 = v3 starting budget. Missing on old replays and challenge links, which keep the previous cash. */
  public ecoVersion: 2 | 3 = 3;
  private pendingSprintFinish: { medal: SprintMedal; rank: number } | null = null;
  public activeChallenge: ChallengePayload | null = null;
  public sessionOrigin: "own" | "shared" | "challenge" | "champion" = "own";
  public visitingChampionName: string | null = null;
  private ownCampusBackup: CampusSavePayload | null = null;
  private previousSessionOrigin: "own" | "shared" | "challenge" | "champion" = "own";
  public actionLog: ReplayAction[] = [];
  /** True while ReplayVerifier replays a log, so replayed actions are not recorded again. */
  public replaying = false;
  public replayingSwipe = false;
  public ghostStore: GhostStore = loadGhostStore();
  private lastPlayerRank = 6;
  public combosTriggered: Set<ComboId> = new Set();
  public nextBuildDiscount = 0;
  public msHistory: number[] = [60];
  public actionRepeatCounts: Record<string, { lastTick: number; streak: number }> = {};
  public scoreBreakdown: ScoreBreakdown = {
    totalScore: 0,
    pKampus: 0,
    pKadro: 0,
    pSinerji: 0,
    mDenge: 1,
    mProfil: 1.04,
    msAvg3: 60,
    disqualified: false,
    hasAcademicAndAdmin: false,
  };
  public buildings: ExtendedBuilding[] = [];
  public synergyInstances: ActiveSynergyInstance[] = [];
  public discoveredSynergies: Set<string> = new Set();
  public lastTermSummary: TermSummary = { revenue: 0, expense: 0, net: 0, ratio: 23.1, load: 0.85 };
  public currentEvent: GameEvent | null = null;
  public roleDialogueNodeId: string | null = null;
  public roleActionCooldowns: Record<string, number> = {};
  public celebrationCooldowns: Record<"graduation" | "festival", number> = { graduation: 0, festival: 0 };
  public lastInvestmentTick = 1;
  public deepDeficitTerms = 0;
  public bankrupt = false;
  public delayedQueue: { dueTick: number; effects: Partial<Kpis>; cashDelta?: number; note: string }[] = [];
  private usedEventCooldowns: Record<string, number> = {};
  public eventRulesVersion: 1 | 2 = EVENT_RULES_V2;
  private eventShows: EventShowRecord[] = [];
  private eventDecisions: EventDecisionRecord[] = [];
  private followUpQueue: QueuedFollowUp[] = [];
  private shownThisTerm: Set<string> = new Set();
  private roleEventsThisTerm = 0;
  private bigShownYear: Set<string> = new Set();
  public lastBigCampusEvent: BigCampusEvent | null = null;
  private chanceCache: Record<string, boolean> = {};
  private eventRng: SeededRng = new SeededRng(this.seed ^ 0x51ed7a11);
  private pendingSwipeCardId: string | null = null;
  private swipeShownThisTerm: Set<string> = new Set();
  private swipeLastCategories: SwipeCategory[] = [];
  private swipeLastRole: RoleId | null = null;

  private undoStack: { buildings: ExtendedBuilding[]; cash: number }[] = [];
  private redoStack: { buildings: ExtendedBuilding[]; cash: number }[] = [];
  /** Polish wave: Command-pattern log of placements in the current term (non-sprint) for exact-refund quick Undo. */
  private buildCmdStack: { uid: string; x: number; z: number; paidCost: number; termTick: number }[] = [];

  public onStateChange?: () => void;
  public onSynergyDiscovered?: (rule: SynergyRule, isFirstEver: boolean) => void;
  public onToast?: (message: string, tone?: "info" | "success" | "warn") => void;
  public onVisualEvent?: (evt: VisualEventTrigger) => void;
  public onRankUp?: (newRank: number) => void;
  /** Age-of-Empires growth: fired when the campus advances to a new kademe (age). */
  public onAgeAdvance?: (info: AgeAdvanceInfo) => void;
  public onSprintFinish?: (tp: number, medal: SprintMedal, rank: number) => void;
  public onComboAudio?: (step: 2 | 3) => void;
  public onGardenUnlock?: (milestone: GardenMilestone) => void;
  public quizAnsweredIds: Set<string> = new Set();
  public unlockedGardenIds: Set<string> = new Set();
  // Kademe 4: Named RPG Characters & Deterministic Weather
  public assignedCharacters: Record<RoleId, string> = {} as Record<RoleId, string>;
  public characterXp: Record<string, number> = Object.create(null) as Record<string, number>;
  public weather: WeatherKind = "acik";
  public onWeatherChange?: (weather: WeatherKind) => void;

  constructor() {
    this.universityName = pickForeignUniversityName();
    this.characterProgress = this.createEmptyCharacterProgress();
    this.assignedCharacters = this.createDefaultAssignedCharacters();
    this.state = this.createInitialState("devlet");
    this.msHistory = [this.state.kpis.MS];
    this.loadStarterCampus("devlet", this.scenario);
    this.recomputeSynergies(false);
    this.recomputeDerivedMetrics();
    this.pickNextEvent();
  }

  private createEmptyCharacterProgress(): Record<RoleId, CharacterProgress> {
    const out = {} as Record<RoleId, CharacterProgress>;
    for (const cfg of ROLE_CONFIGS) {
      out[cfg.id] = { kp: 0, level: 1, badges: [], actionCount: 0, comboCount: 0 };
    }
    return out;
  }

  private createDefaultAssignedCharacters(): Record<RoleId, string> {
    const out = {} as Record<RoleId, string>;
    for (const cfg of ROLE_CONFIGS) {
      out[cfg.id] = getDefaultCharacterForRole(cfg.id).id;
    }
    return out;
  }

  public getAssignedCharacter(roleId: RoleId = this.state.activeRole): RpgCharacter {
    const id = this.assignedCharacters[roleId];
    const found = id ? getCharacterById(id) : undefined;
    if (found && found.roleId === roleId) return found;
    return getDefaultCharacterForRole(roleId);
  }

  public getCharacterXp(charId: string): number {
    return this.characterXp[charId] ?? 0;
  }

  public getCharacterLevel(charId: string): number {
    return characterLevelFromXp(this.getCharacterXp(charId));
  }

  /** Swaps the named RPG candidate for a role. Strictly preserves apSpentByRole so AP never resets! */
  public assignCharacter(roleId: RoleId, charId: string): { ok: boolean; message: string } {
    if (this.sessionOrigin === "champion") return { ok: false, message: "Champion preview is read-only." };
    if (!VALID_ROLE_IDS.has(roleId) || !VALID_CHARACTER_IDS.has(charId)) {
      return { ok: false, message: "Invalid character or role." };
    }
    const char = getCharacterById(charId);
    if (!char || char.roleId !== roleId) {
      return { ok: false, message: "This candidate cannot be assigned to this role." };
    }
    this.assignedCharacters[roleId] = char.id;
    this.recordAction({ term: this.state.tick, type: "assignChar", role: roleId, charId: char.id });
    const msg = `👤 ${ROLE_CONFIGS.find((r) => r.id === roleId)?.name ?? "New candidate"} candidate assigned.`;
    this.addLog(msg);
    this.onToast?.(msg, "info");
    this.saveToLocalStorage();
    this.onStateChange?.();
    return { ok: true, message: msg };
  }

  public setWeather(w: WeatherKind): void {
    if (this.sessionOrigin === "champion") return;
    if (w !== "acik" && w !== "bulutlu" && w !== "yagmurlu") return;
    if (this.weather === w) return;
    this.weather = w;
    this.onWeatherChange?.(w);
    this.saveToLocalStorage();
    this.onStateChange?.();
  }

  public cycleWeather(): WeatherKind {
    const order: WeatherKind[] = ["acik", "bulutlu", "yagmurlu"];
    const next = order[(order.indexOf(this.weather) + 1) % order.length];
    this.setWeather(next);
    return next;
  }

  public getMaxSlots(): number {
    return getMaxSlotsForTier(this.state.level);
  }

  public isRoleInSquad(roleId: RoleId): boolean {
    return this.activeRoleSlots.includes(roleId);
  }

  private nextUid(): string {
    const n = this.uidCounter++;
    return `b_${this.state?.tick ?? 1}_${n}`;
  }

  public getRoleAP(roleId: RoleId): number {
    if (!this.isRoleInSquad(roleId)) return 0;
    const spent = this.apSpentByRole[roleId] ?? 0;
    return Math.max(0, 2 - spent);
  }

  public isOvercrowdingLocked(): boolean {
    const ratio = this.state.enrolled / Math.max(1, this.state.faculty);
    return ratio > TERM_BALANCE.ratioCrisis;
  }

  public isActionLockedByOvercrowding(roleId: RoleId, actionId: string): boolean {
    if (!this.isOvercrowdingLocked()) return false;
    return (roleId === "bolum" && actionId === "kont") || (roleId === "oidb" && (actionId === "doluluk" || actionId === "yos" || actionId === "ulus"));
  }

  public toggleRoleInSquad(roleId: RoleId): { ok: boolean; message: string } {
    const res = this.toggleRoleInSquadInner(roleId);
    if (res.ok) this.recordAction({ term: this.state.tick, type: "toggleSquad", role: roleId });
    return res;
  }

  private toggleRoleInSquadInner(roleId: RoleId): { ok: boolean; message: string } {
    if (!VALID_ROLE_IDS.has(roleId)) return { ok: false, message: "Invalid role." };
    const idx = this.activeRoleSlots.indexOf(roleId);
    if (idx !== -1) {
      if (this.activeRoleSlots.length <= 1) {
        return { ok: false, message: "The squad must keep at least 1 active role." };
      }
      this.activeRoleSlots.splice(idx, 1);
      delete this.roleAP[roleId];
      if (this.state.activeRole === roleId) {
        this.state.activeRole = this.activeRoleSlots[0];
      }
      this.saveToLocalStorage();
      this.onStateChange?.();
      return { ok: true, message: `${ROLE_META[roleId].shortLabel} left the active squad (switched to autonomous mode).` };
    }
    const maxSlots = this.getMaxSlots();
    const remainingAp = Math.max(0, 2 - (this.apSpentByRole[roleId] ?? 0));
    if (this.activeRoleSlots.length >= maxSlots) {
      const swapIdx = this.activeRoleSlots.findIndex((r, i) => i === this.activeRoleSlots.length - 1 && r !== "rektor");
      const targetIdx = swapIdx !== -1 ? swapIdx : this.activeRoleSlots.length - 1;
      const removed = this.activeRoleSlots[targetIdx];
      this.activeRoleSlots[targetIdx] = roleId;
      delete this.roleAP[removed];
      this.roleAP[roleId] = remainingAp;
      this.state.activeRole = roleId;
      this.saveToLocalStorage();
      this.onStateChange?.();
      return { ok: true, message: `${ROLE_META[roleId].shortLabel} joined the squad in place of ${ROLE_META[removed].shortLabel} (AP left: ${remainingAp}/2).` };
    }
    this.activeRoleSlots.push(roleId);
    this.roleAP[roleId] = remainingAp;
    this.state.activeRole = roleId;
    this.saveToLocalStorage();
    this.onStateChange?.();
    return { ok: true, message: `${ROLE_META[roleId].shortLabel} joined the active squad (${this.activeRoleSlots.length}/${maxSlots}, AP: ${remainingAp}/2).` };
  }

  public getSeason(tick = this.state.tick): Season {
    const order: Season[] = ["guz", "bahar", "yaz"];
    return order[(tick - 1) % 3];
  }

  public getSeasonLabel(season = this.getSeason()): string {
    return season === "guz" ? "Fall" : season === "bahar" ? "Spring" : "Summer";
  }

  public getRoleConfig(roleId = this.state.activeRole): RoleConfig {
    return ROLE_CONFIGS.find((r) => r.id === roleId) ?? ROLE_CONFIGS[0];
  }

  private createInitialState(profile: ProfileId): GameState {
    const p = TERM_BALANCE.profiles[profile] as {
      startQuota: number;
      startFaculty: number;
      startCash: number;
      startTreasury: number;
      rdShare: number;
      bursShare: number;
      startKpis: Kpis;
    };
    const pop = STARTING_POPULATION[profile];
    // v3 campuses open small. Old Sprint replays and old saves keep the legacy headcount.
    const v3Start = this.ecoVersion >= 3;
    const faculty = v3Start ? pop.v3Faculty : pop.startFaculty;
    return {
      version: 1,
      profile,
      tick: 1,
      year: 1,
      level: 1,
      activeRole: "rektor",
      quota: pop.startQuota,
      enrolled: v3Start ? pop.v3Enrolled : Math.round(pop.startQuota * pop.enrolledRatio),
      faculty,
      adminStaff: Math.round(faculty * pop.adminRatio),
      cash: p.startCash,
      treasury: p.startTreasury,
      rdShare: p.rdShare,
      bursShare: p.bursShare,
      buildSpeed: "normal",
      kpis: { ...p.startKpis },
      capacityScore: 86,
      buildings: [],
      constructionQueue: [],
      activeSynergies: {},
      consecutiveDeficit: 0,
      negativeCashTerms: 0,
      supervision: false,
      lastRescueTick: -10,
      hiringFreezeUntilTick: 0,
      roleProgress: {},
      log: [{ tick: 1, text: "A new academic year has begun. Your campus is waiting for its students!" }],
    };
  }

  public startNewCampus(opts: {
    playerName?: string;
    universityName?: string;
    profile: ProfileId;
    scenario: ScenarioId;
    mode?: GameMode;
    seed?: number;
    challenge?: ChallengePayload | null;
    sessionOrigin?: "own" | "shared" | "challenge" | "champion";
    /** Replay of an older Sprint bundle: use the old multi-building starter and old level rule. */
    legacyGrowth?: boolean;
    /** Old Sprint replays and challenge links keep the previous starting budget. */
    legacyEco?: boolean;
  }): void {
    this.growthLegacy = Boolean(opts.legacyGrowth);
    this.legacyStarterForReplay = Boolean(opts.legacyGrowth);
    this.ecoVersion = opts.legacyEco ? 2 : 3;
    this.persistEnabled = true;
    this.playerName = safeStr(opts.playerName, CAMPUS_PLAYER_PLACEHOLDER, 40);
    this.scenario = Object.prototype.hasOwnProperty.call(SCENARIO_DEFS, opts.scenario) ? opts.scenario : "tarihi";
    this.mode = opts.mode === "sprint" ? "sprint" : opts.mode === "years4" ? "years4" : "free";
    this.seed = typeof opts.seed === "number" && Number.isFinite(opts.seed) && opts.seed > 0 ? (opts.seed >>> 0) : getDailySprintSeed();
    this.rng = new SeededRng(this.seed);
    this.uidCounter = 1;
    this.sprintFinished = false;
    this.activeChallenge = opts.challenge ?? null;
    this.sessionOrigin = opts.sessionOrigin ?? (this.activeChallenge ? "challenge" : "own");
    if (this.sessionOrigin !== "shared") this.eventRulesVersion = EVENT_RULES_V2;
    this.resetWithProfile(opts.profile, opts.universityName ? safeStr(opts.universityName, pickForeignUniversityName(), 64) : undefined);
  }

  public resetWithProfile(profile: ProfileId, customName?: string): void {
    this.universityName = customName ?? pickForeignUniversityName();
    this.state = this.createInitialState(profile);
    const sc = SCENARIO_DEFS[this.scenario];
    this.state.cash = Math.round((this.state.cash + sc.cashBonus) * 10) / 10;
    if (this.ecoVersion >= 3) {
      // v3: public 100 → 150, private 85 → 120. Old Sprint replays keep the previous cash.
      this.state.cash = Math.round((this.state.cash + (profile === "vakif" ? 35 : 50)) * 10) / 10;
    }
    for (const [k, v] of Object.entries(sc.kpiBonus)) {
      const key = k as KpiKey;
      this.state.kpis[key] = Math.round(clamp(this.state.kpis[key] + (v ?? 0), 0, 100));
    }
    this.discoveredSynergies.clear();
    this.quizAnsweredIds.clear();
    this.unlockedGardenIds.clear();
    this.actionLog = [];
    if (!this.growthLegacy && !this.replaying) this.actionLog.push({ term: this.state.tick, type: "growthRules", gv: 2 });
    this.undoStack = [];
    this.redoStack = [];
    this.buildCmdStack = [];
    this.roleActionCooldowns = {};
    this.celebrationCooldowns = { graduation: 0, festival: 0 };
    this.lastInvestmentTick = 1;
    this.deepDeficitTerms = 0;
    this.bankrupt = false;
    this.emergencyRescueCooldownUntil = 0;
    this.delayedQueue = [];
    this.usedEventCooldowns = {};
    this.resetVarietyState();
    this.characterProgress = this.createEmptyCharacterProgress();
    this.assignedCharacters = this.createDefaultAssignedCharacters();
    this.characterXp = Object.create(null) as Record<string, number>;
    this.weather = "acik";
    this.activeRoleSlots = ["rektor", "dekan"];
    this.roleAP = { rektor: 2, dekan: 2 };
    this.apSpentByRole = {};
    this.termRolesActed.clear();
    this.termCombosTriggered.clear();
    this.termComboLevel = {};
    this.combosTriggered.clear();
    this.sprintFinished = false;
    this.rng = new SeededRng(this.seed);
    this.uidCounter = 1;
    this.lastPlayerRank = AI_RIVALS.length + 1;
    this.nextBuildDiscount = 0;
    this.msHistory = [this.state.kpis.MS];
    this.actionRepeatCounts = {};
    this.loadStarterCampus(profile, this.scenario);
    this.recomputeSynergies(false);
    this.recomputeDerivedMetrics();
    this.evaluateGardenUnlocks(false);
    this.maybeTriggerBigCampusEvents();
    this.pickNextEvent();
    this.saveToLocalStorage();
    this.onStateChange?.();
  }

  private resetVarietyState(): void {
    this.eventShows = [];
    this.eventDecisions = [];
    this.followUpQueue = [];
    this.shownThisTerm = new Set();
    this.roleEventsThisTerm = 0;
    this.bigShownYear = new Set();
    this.lastBigCampusEvent = null;
    this.chanceCache = {};
    this.eventRng = new SeededRng((this.seed ^ 0x51ed7a11) >>> 0 || 1);
    this.pendingSwipeCardId = null;
    this.swipeShownThisTerm = new Set();
    this.swipeLastCategories = [];
    this.swipeRecent = [];
    this.swipeLastCategory = null;
    this.swipeLastRole = null;
    this.swipeCount = 0;
  }

  private campusVarietyView() {
    return {
      tick: this.state.tick,
      season: this.getSeason(),
      level: this.state.level,
      cash: this.state.cash,
      kpis: this.state.kpis,
      buildings: this.buildings,
      activeSynergies: this.state.activeSynergies,
      activeRole: this.state.activeRole,
    };
  }

  private historyIds(): Set<string> {
    const ids = new Set<string>();
    for (const d of this.eventDecisions) ids.add(d.id);
    for (const s of this.eventShows) ids.add(s.id);
    return ids;
  }

  private recordDecision(eventId: string, choiceId: string): void {
    this.eventDecisions.push({ id: eventId, choice: choiceId, tick: this.state.tick });
    if (this.eventDecisions.length > 60) this.eventDecisions = this.eventDecisions.slice(-60);
    const resolved = new Set(this.eventDecisions.map((d) => d.id));
    const queued = new Set(this.followUpQueue.map((q) => q.id));
    const added = queueFollowUpsForDecision(eventId, choiceId, this.state.tick, this.eventRng, queued, resolved);
    this.followUpQueue.push(...added);
    const source = ALL_EVENTS.find((e) => e.id === eventId);
    if (source && source.type === "karar_karti" && source.chainTo) {
      this.tryTriggerBigEventById(source.chainTo);
    }
    if (eventId === "kk03" && (choiceId === "a" || choiceId === "b")) {
      this.tryTriggerBigEventById("buyuk_proje_kazanimi");
    }
  }

  private applyBigCampusEvent(ev: BigCampusEvent): void {
    this.state.kpis = applyEffects(this.state.kpis, ev.effects);
    if (ev.cashDelta) this.state.cash = Math.round((this.state.cash + ev.cashDelta) * 10) / 10;
    this.shownThisTerm.add(ev.id);
    this.bigShownYear.add(ev.id);
    this.eventShows = rememberShow(this.eventShows, ev, this.state.tick);
    this.lastBigCampusEvent = ev;
    this.addLog(`${ev.title}: ${ev.description}`);
    this.onToast?.(`📣 ${ev.title}`, ev.kind === "kriz" || ev.kind === "hava" ? "warn" : "info");
    this.onVisualEvent?.({ kind: visualKindForBigEvent(ev), label: ev.title });
    this.recomputeDerivedMetrics();
  }

  private tryTriggerBigEventById(id: string): void {
    if (this.eventRulesVersion !== EVENT_RULES_V2) return;
    const ev = ALL_EVENTS.find((e): e is BigCampusEvent => e.type === "buyuk_olay" && e.id === id);
    if (!ev || this.shownThisTerm.has(ev.id)) return;
    const picked = pickBigCampusEvents(
      [ev],
      this.campusVarietyView(),
      this.historyIds(),
      this.shownThisTerm,
      this.bigShownYear,
      this.followUpQueue,
      this.chanceCache,
      this.eventRng,
      1,
    );
    if (picked[0]) this.applyBigCampusEvent(picked[0]);
  }

  private maybeTriggerBigCampusEvents(): void {
    if (this.eventRulesVersion !== EVENT_RULES_V2) return;
    if (this.getSeason() === "guz" && ((this.state.tick - 1) % 3 === 0) && this.state.tick > 1) {
      this.bigShownYear = new Set();
    }
    const history = this.historyIds();
    const picked = pickBigCampusEvents(
      ALL_EVENTS,
      this.campusVarietyView(),
      history,
      this.shownThisTerm,
      this.bigShownYear,
      this.followUpQueue,
      this.chanceCache,
      this.eventRng,
      2,
    );
    for (const ev of picked) this.applyBigCampusEvent(ev);
  }

  /** Budget guard floors (MB): buildings never push cash below 0; paid role actions may use a small -10 overdraft. */
  public static readonly BUILD_CASH_FLOOR = 0;
  public static readonly ACTION_CASH_FLOOR = -10;
  public emergencyRescueCooldownUntil = 0;

  private static readonly ROLE_ACTION_COSTS: Record<string, number> = {
    "rektor:kadro": 4, "rektor:oncelik": 2,
    "dekan:pay": 3, "dekan:akred": 2.5, "dekan:kadroTalep": 2,
    "ogrenci:kulup": 1.5,
    "genelsekreter:idari": 1,
    "sks:yemek": 2, "sks:burs": 3,
    "yapi:insaat": 1.5, "yapi:bakim": 2,
  };

  public getRoleActionCost(roleId: RoleId, actionId: string): number {
    const fixed = SimulationEngine.ROLE_ACTION_COSTS[roleId + ":" + actionId];
    if (fixed !== undefined) return fixed;
    // Bölüm actions: the first two branches are free, the rest cost 1
    if (roleId === "bolum") return actionId === "yuk" || actionId === "kont" ? 0 : 1;
    // SKS: the third branch (şenlik) costs 2.5
    if (roleId === "sks") return actionId === "yemek" || actionId === "burs" ? 0 : 2.5;
    return 0;
  }

  private insufficientBudgetMessage(cost: number): string {
    const f = (n: number) => (Math.round(n * 10) / 10).toLocaleString("en-US");
    return "Insufficient budget! Needed: " + f(cost) + ", Cash: " + f(this.state.cash) + " — Advance the term to collect income or use a budget action.";
  }

  /**
   * Growth rules (gv 2): a new campus starts with exactly one building, the Rektörlük, on AIDA lot 0.
   * Legacy (gv 1): the old multi-building starter campus, kept so old Sprint replays verify unchanged.
   */
  public growthLegacy = false;
  /** Current age under the growth rules (1..5). Legacy campuses mirror the old automatic level. */
  public age: Kademe = 1;
  /** Lots that hold a building of a loaded campus (old saves never lose their land). */
  private keptLots: Set<number> = new Set();
  private legacyStarterForReplay = false;

  private loadStarterCampus(profile: ProfileId, scenario: ScenarioId = "tarihi"): void {
    this.buildings = [];
    this.keptLots = new Set();
    if (!this.growthLegacy) {
      // Rektörlük (AIDA lot 0, block x -4..-1, z -2..2): one 1x1 building in the middle of the lot.
      this.buildings.push({ uid: this.nextUid(), type: "kule", x: -3, z: 0, rotation: 0, builtAtTick: 1 });
      this.age = 1;
      this.syncStateBuildings();
      return;
    }
    // Carefully arranged living starter campus around central plaza (0, 0)
    // Leaves room for players to immediately discover Araştırma Enstitüsü, Öğrenci Yaşam Merkezi, Bahar Şenliği Alanı, etc.
    let starter: { type: BuildingId; x: number; z: number; rot: number }[];
    if (scenario === "yeniKurulan") {
      starter = [
        { type: "avlu", x: 0, z: 0, rot: 0 },
        { type: "derslik", x: -2, z: -2, rot: 0 },
        { type: "derslik", x: 2, z: -2, rot: 0 },
        { type: "kafe", x: -2, z: 2, rot: 0 },
        { type: "laboratuvar", x: 2, z: 2, rot: 0 },
      ];
    } else if (scenario === "denizKenari") {
      starter = [
        { type: "avlu", x: 0, z: 0, rot: 0 },
        { type: "derslik", x: -2, z: -2, rot: 0 },
        { type: "kule", x: 0, z: -2, rot: 0 },
        { type: "kutuphane", x: 2, z: -2, rot: 0 },
        { type: "kafe", x: -2, z: 2, rot: 0 },
        { type: "yurt", x: -4, z: 2, rot: 0 },
        { type: "laboratuvar", x: 3, z: 0, rot: 0 },
      ];
    } else {
      starter =
        profile === "devlet"
          ? [
              { type: "avlu", x: 0, z: 0, rot: 0 },
              { type: "derslik", x: -2, z: -2, rot: 0 },
              { type: "kule", x: 0, z: -2, rot: 0 },
              { type: "derslik", x: 2, z: -2, rot: 0 },
              { type: "kutuphane", x: -3, z: 1, rot: 0 },
              { type: "laboratuvar", x: 3, z: 0, rot: 0 },
              { type: "kafe", x: -1, z: 3, rot: 0 },
              { type: "yurt", x: -4, z: 4, rot: 0 },
              { type: "derslik", x: 3, z: 3, rot: 1 },
            ]
          : [
              { type: "avlu", x: 0, z: 0, rot: 0 },
              { type: "derslik", x: -2, z: -2, rot: 0 },
              { type: "kule", x: 0, z: -2, rot: 0 },
              { type: "kutuphane", x: 2, z: -2, rot: 0 },
              { type: "laboratuvar", x: 3, z: 1, rot: 0 },
              { type: "kafe", x: -2, z: 2, rot: 0 },
              { type: "derslik", x: 1, z: 3, rot: 0 },
            ];
    }

    for (const st of starter) {
      this.buildings.push({
        uid: this.nextUid(),
        type: st.type,
        x: st.x,
        z: st.z,
        rotation: st.rot,
        builtAtTick: 1,
      });
    }
    this.syncStateBuildings();
  }

  private syncStateBuildings(): void {
    this.state.buildings = this.buildings.map((b) => ({
      uid: b.uid,
      type: b.type,
      x: b.x,
      z: b.z,
      builtAtTick: b.builtAtTick,
    }));
  }

  public getFootprint(type: BuildingId, rotation: number): [number, number] {
    // Keep 3D grid crisp: 1x1 for kule, 2x1 for kafe, 2x2 for most, 3x2 for kutuphane/yurt/spor -> scale to compact 1..2 cells for intuitive placement
    const [w, d] = BUILDING_DEFS[type].footprint;
    const cw = Math.min(2, w);
    const cd = Math.min(2, d);
    return rotation % 2 === 1 ? [cd, cw] : [cw, cd];
  }

  public getOccupiedCells(x: number, z: number, type: BuildingId, rotation: number): [number, number][] {
    const [w, d] = this.getFootprint(type, rotation);
    const cells: [number, number][] = [];
    for (let dx = 0; dx < w; dx++) {
      for (let dz = 0; dz < d; dz++) {
        cells.push([x + dx, z + dz]);
      }
    }
    return cells;
  }

  /** Returns effective building cost applying nextBuildDiscount + best active/squad character buildDiscountPct (capped at 22%). */
  public getEffectiveBuildingCost(type: BuildingId): number {
    let charDisc = this.getAssignedCharacter(this.state.activeRole).perk.buildDiscountPct ?? 0;
    for (const rid of this.activeRoleSlots) {
      const p = this.getAssignedCharacter(rid).perk.buildDiscountPct ?? 0;
      if (p > charDisc) charDisc = p;
    }
    const totalDisc = Math.min(0.22, Math.max(0, this.nextBuildDiscount + charDisc));
    return Math.round(BUILDING_DEFS[type].cost * (1 - totalDisc) * 10) / 10;
  }

  /** Returns best crisisShieldPct (0..0.35) among active role & squad roles (e.g. Prof. Dr. Murat Demirtaş -25%). */
  public getActiveCrisisShieldPct(): number {
    let best = this.getAssignedCharacter(this.state.activeRole).perk.crisisShieldPct ?? 0;
    for (const rid of this.activeRoleSlots) {
      const p = this.getAssignedCharacter(rid).perk.crisisShieldPct ?? 0;
      if (p > best) best = p;
    }
    return Math.min(0.35, Math.max(0, best));
  }

  /** Applies KPI effects while attenuating negative crisis penalties by active character's crisisShieldPct. */
  public applyShieldedKpiEffects(effects: Partial<Kpis>): Kpis {
    const shield = this.getActiveCrisisShieldPct();
    if (shield <= 0) return applyEffects(this.state.kpis, effects);
    const adjusted: Partial<Kpis> = {};
    for (const [k, v] of Object.entries(effects)) {
      if (typeof v !== "number") continue;
      adjusted[k as KpiKey] = v < 0 ? Math.round(v * (1 - shield) * 10) / 10 : v;
    }
    return applyEffects(this.state.kpis, adjusted);
  }

  public canPlace(type: BuildingId, x: number, z: number, rotation: number): { ok: boolean; reason?: string } {
    const cells = this.getOccupiedCells(x, z, type, rotation);
    for (const [cx, cz] of cells) {
      if (cx < GRID_MIN || cx > GRID_MAX || cz < GRID_MIN || cz > GRID_MAX) {
        return { ok: false, reason: "Outside island bounds" };
      }
      if (SCENARIO_DEFS[this.scenario].coastalRowBlocked && cz >= GRID_MAX) {
        return { ok: false, reason: "Buildings cannot be placed on the shoreline" };
      }
    }
    const occupied = new Set<string>();
    for (const b of this.buildings) {
      for (const [bx, bz] of this.getOccupiedCells(b.x, b.z, b.type, b.rotation)) {
        occupied.add(`${bx},${bz}`);
      }
    }
    for (const [cx, cz] of cells) {
      if (occupied.has(`${cx},${cz}`)) {
        return { ok: false, reason: "This space is occupied" };
      }
    }
    if (!this.growthLegacy) {
      if (!this.isBuildingTypeUnlocked(type)) {
        return { ok: false, reason: `🔒 ${TYPE_TR[type]} unlocks at Age ${unlockAgeOfType(type)} (${ageName(unlockAgeOfType(type))}).` };
      }
      const unlocked = this.getUnlockedLots();
      for (const [cx, cz] of cells) {
        const lot = lotIdAtCell(cx, cz);
        if (lot === null || !unlocked.has(lot)) {
          return { ok: false, reason: lot === null ? "Outside island bounds" : `🔒 This land is not open yet (Age ${unlockAgeOfLot(lot)}: ${ageName(unlockAgeOfLot(lot))}).` };
        }
      }
    }
    const cost = this.getEffectiveBuildingCost(type);
    if (Math.round((this.state.cash - cost) * 10) / 10 < SimulationEngine.BUILD_CASH_FLOOR) {
      return { ok: false, reason: this.insufficientBudgetMessage(cost) };
    }
    return { ok: true };
  }

  public static readonly FOUNDING_STUDENTS = 650;

  /** Lots where building is allowed. Legacy campuses: the whole island. */
  public getUnlockedLots(): Set<number> {
    if (this.growthLegacy) return new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
    const s = lotsForAge(this.age);
    for (const l of this.keptLots) s.add(l);
    for (const l of this.lotsWithBuildings()) s.add(l);
    s.add(REKTORLUK_LOT);
    return s;
  }

  public isLotUnlocked(lotId: number): boolean {
    return this.getUnlockedLots().has(lotId);
  }

  public cellOnUnlockedLand(x: number, z: number): boolean {
    if (this.growthLegacy) return true;
    const l = lotIdAtCell(x, z);
    return l !== null && this.getUnlockedLots().has(l);
  }

  public lockedLotMessage(lotId: number): string {
    const ua = unlockAgeOfLot(lotId);
    return "🔒 This land is not open yet. It unlocks at Age " + ua + " (" + ageName(ua) + ").";
  }

  public isBuildingTypeUnlocked(type: BuildingId): boolean {
    if (this.growthLegacy) return true;
    if (typesForAge(this.age).has(type)) return true;
    // Types already standing on a loaded campus stay buildable.
    return this.buildings.some((b) => b.type === type);
  }

  private lotsWithBuildings(): Set<number> {
    const out = new Set<number>();
    for (const b of this.buildings) {
      for (const [cx, cz] of this.getOccupiedCells(b.x, b.z, b.type, b.rotation)) {
        const l = lotIdAtCell(cx, cz);
        if (l !== null) out.add(l);
      }
    }
    return out;
  }

  /** Progress toward the next kademe (null at Kademe 5 or for legacy campuses). */
  public getAgeProgress(): { current: Kademe; next: Kademe; name: string; items: { label: string; have: number; need: number; ok: boolean }[]; ready: boolean } | null {
    if (this.growthLegacy || this.age >= 5) return null;
    const req = AGE_REQUIREMENTS.find((r) => r.to === this.age + 1)!;
    const avg = (this.state.kpis.AI + this.state.kpis.AK + this.state.kpis.AC + this.state.kpis.OM) / 4;
    const items = [
      { label: "Students", have: this.state.enrolled, need: req.students },
      { label: "Prestige (Reputation)", have: this.state.kpis.AI, need: req.prestige },
      { label: "Buildings", have: this.buildings.length, need: req.buildings },
      { label: "KPI average", have: Math.round(avg), need: req.avgKpi },
    ].map((i) => ({ ...i, ok: i.have >= i.need }));
    return { current: this.age, next: req.to, name: ageName(req.to), items, ready: items.every((i) => i.ok) };
  }

  private pendingAgeAdvance: AgeAdvanceInfo | null = null;

  /** Advances the age while every condition of the next kademe is met. */
  private checkAgeAdvance(): void {
    if (this.growthLegacy) return;
    let guard = 0;
    while (this.age < 5 && guard++ < 5) {
      const p = this.getAgeProgress();
      if (!p || !p.ready) break;
      const from = this.age;
      this.age = p.next;
      this.state.level = this.age;
      const def = AGES.find((a) => a.level === this.age)!;
      const info: AgeAdvanceInfo = {
        from,
        to: this.age,
        name: def.name,
        newLots: [...def.newLots],
        newTypes: [...def.newTypes],
        upgrades: [...def.upgrades],
      };
      this.addLog(`🏛️ Age ${this.age} · ${def.name}: a new age has begun.`);
      this.pendingAgeAdvance = info;
    }
  }

  private ageFlushScheduled = false;
  private flushAgeAdvance(): void {
    if (!this.pendingAgeAdvance || this.ageFlushScheduled) return;
    this.ageFlushScheduled = true;
    const run = () => {
      this.ageFlushScheduled = false;
      const info = this.pendingAgeAdvance;
      this.pendingAgeAdvance = null;
      if (info) this.onAgeAdvance?.(info);
    };
    if (typeof queueMicrotask === "function") queueMicrotask(run);
    else setTimeout(run, 0);
  }

  public previewSynergyAt(type: BuildingId, x: number, z: number, rotation: number): SynergyRule | null {
    const candidateCells = this.getOccupiedCells(x, z, type, rotation);
    for (const rule of SYNERGY_RULES) {
      const [reqA, reqB] = rule.requires;
      if (type !== reqA && type !== reqB) continue;
      const partnerType = type === reqA ? reqB : reqA;
      for (const b of this.buildings) {
        if (b.type !== partnerType) continue;
        const bCells = this.getOccupiedCells(b.x, b.z, b.type, b.rotation);
        if (this.areCellSetsAdjacent(candidateCells, bCells)) {
          return rule;
        }
      }
    }
    return null;
  }

  private areCellSetsAdjacent(a: [number, number][], b: [number, number][]): boolean {
    for (const [ax, az] of a) {
      for (const [bx, bz] of b) {
        const dist = Math.abs(ax - bx) + Math.abs(az - bz);
        if (dist <= 1) return true;
      }
    }
    return false;
  }

  private pushUndo(): void {
    this.undoStack.push({
      buildings: this.buildings.map((b) => ({ ...b })),
      cash: this.state.cash,
    });
    if (this.undoStack.length > 200) this.undoStack.shift();
    this.redoStack = [];
  }

  public placeBuilding(type: BuildingId, x: number, z: number, rotation: number): { ok: boolean; building?: ExtendedBuilding; reason?: string } {
    if (this.sessionOrigin === "champion") return { ok: false, reason: "Champion preview is read-only." };
    if (this.bankrupt) return { ok: false, reason: "New buildings cannot be placed during fiscal receivership — restore cash with the 🛟 Emergency Grant on the red banner." };
    const check = this.canPlace(type, x, z, rotation);
    if (!check.ok) return { ok: false, reason: check.reason };

    this.pushUndo();
    const cost = this.getEffectiveBuildingCost(type);
    this.nextBuildDiscount = 0;
    this.state.cash = Math.round((this.state.cash - cost) * 10) / 10;

    const nb: ExtendedBuilding = {
      uid: this.nextUid(),
      type,
      x,
      z,
      rotation,
      builtAtTick: this.state.tick,
      paidCost: cost,
    };
    this.buildings.push(nb);
    if (this.mode !== "sprint") {
      this.buildCmdStack.push({ uid: nb.uid, x, z, paidCost: cost, termTick: this.state.tick });
      if (this.buildCmdStack.length > 200) this.buildCmdStack.shift();
    }
    this.lastInvestmentTick = this.state.tick;
    this.syncStateBuildings();
    this.recordAction({ term: this.state.tick, type: "place", b: type, x, z, r: rotation });
    this.recomputeSynergies(true);
    this.recomputeDerivedMetrics();
    this.evaluateGardenUnlocks(true);
    this.saveToLocalStorage();
    this.onStateChange?.();
    return { ok: true, building: nb };
  }

  public removeBuildingAt(gx: number, gz: number): boolean {
    if (this.sessionOrigin === "champion") return false;
    const idx = this.buildings.findIndex((b) =>
      this.getOccupiedCells(b.x, b.z, b.type, b.rotation).some(([cx, cz]) => cx === gx && cz === gz),
    );
    if (idx === -1) return false;
    this.pushUndo();
    const removed = this.buildings[idx];
    const basis = typeof removed.paidCost === "number" && Number.isFinite(removed.paidCost) ? removed.paidCost : BUILDING_DEFS[removed.type].cost;
    const refund = Math.round(basis * 0.4 * 10) / 10;
    this.state.cash = Math.round((this.state.cash + refund) * 10) / 10;
    this.buildings.splice(idx, 1);
    this.syncStateBuildings();
    this.recordAction({ term: this.state.tick, type: "remove", x: gx, z: gz });
    this.recomputeSynergies(false);
    this.recomputeDerivedMetrics();
    this.evaluateGardenUnlocks(true);
    this.saveToLocalStorage();
    this.onStateChange?.();
    return true;
  }

  public undo(): boolean {
    if (this.sessionOrigin === "champion") return false;
    const prev = this.undoStack.pop();
    if (!prev) return false;
    this.redoStack.push({
      buildings: this.buildings.map((b) => ({ ...b })),
      cash: this.state.cash,
    });
    this.buildings = prev.buildings;
    this.state.cash = prev.cash;
    this.syncStateBuildings();
    this.recomputeSynergies(false);
    this.recomputeDerivedMetrics();
    this.saveToLocalStorage();
    this.onStateChange?.();
    return true;
  }

  public redo(): boolean {
    if (this.sessionOrigin === "champion") return false;
    const next = this.redoStack.pop();
    if (!next) return false;
    this.undoStack.push({
      buildings: this.buildings.map((b) => ({ ...b })),
      cash: this.state.cash,
    });
    this.buildings = next.buildings;
    this.state.cash = next.cash;
    this.syncStateBuildings();
    this.recomputeSynergies(false);
    this.recomputeDerivedMetrics();
    this.saveToLocalStorage();
    this.onStateChange?.();
    return true;
  }

  /** Quick Undo availability: last placement of the current term, never in Sprint (keeps ReplayVerifier deterministic). */
  public canUndoLastBuild(): boolean {
    if (this.mode === "sprint" || this.sessionOrigin === "champion") return false;
    const cmd = this.buildCmdStack[this.buildCmdStack.length - 1];
    return Boolean(cmd && cmd.termTick === this.state.tick && this.buildings.some((b) => b.uid === cmd.uid));
  }

  /** Removes the most recent placement made in the current term and refunds exactly what was paid. */
  public undoLastBuild(): { ok: boolean; buildingName?: string; refunded?: number } {
    if (!this.canUndoLastBuild()) return { ok: false };
    const cmd = this.buildCmdStack.pop()!;
    const idx = this.buildings.findIndex((b) => b.uid === cmd.uid);
    if (idx < 0) return { ok: false };
    const removed = this.buildings[idx];
    this.buildings.splice(idx, 1);
    this.state.cash = Math.round((this.state.cash + cmd.paidCost) * 10) / 10;
    // Keep the replay log consistent: drop the matching recorded placement.
    for (let i = this.actionLog.length - 1; i >= 0; i--) {
      const a = this.actionLog[i];
      if (a.type === "place" && a.b === removed.type && a.x === removed.x && a.z === removed.z && a.term === cmd.termTick) {
        this.actionLog.splice(i, 1);
        break;
      }
    }
    // Drop the snapshot entries that referenced this placement so generic undo/redo cannot resurrect it for free.
    this.undoStack = [];
    this.redoStack = [];
    this.buildCmdStack = [];
    this.syncStateBuildings();
    this.recomputeSynergies(false);
    this.recomputeDerivedMetrics();
    this.evaluateGardenUnlocks(true);
    this.saveToLocalStorage();
    this.onStateChange?.();
    return { ok: true, buildingName: BUILDING_DEFS[removed.type].name, refunded: cmd.paidCost };
  }

  // ------------------------------------------------------------------ Kart Modu (swipe cards)
  public swipeCount = 0;
  private swipeRecent: string[] = [];
  private swipeLastCategory: string | null = null;

  /** Finds the best empty tile for an automatic placement, preferring adjacency to existing buildings / avenues (x=1, z=1). */
  public findBestAutoBuildTile(buildingId: BuildingId): { x: number; z: number; rotation: number } | null {
    let best: { x: number; z: number; rotation: number } | null = null;
    let bestScore = -Infinity;
    for (const rotation of [0, 1]) {
      const [fw, fd] = this.getFootprint(buildingId, rotation);
      for (let x = GRID_MIN; x <= GRID_MAX; x++) {
        for (let z = GRID_MIN; z <= GRID_MAX; z++) {
          if (!this.canPlace(buildingId, x, z, rotation).ok) continue;
          const cells = this.getOccupiedCells(x, z, buildingId, rotation);
          let adjacent = 0;
          for (const b of this.buildings) {
            const occ = this.getOccupiedCells(b.x, b.z, b.type, b.rotation);
            if (cells.some(([cx, cz]) => occ.some(([bx, bz]) => Math.abs(cx - bx) + Math.abs(cz - bz) === 1))) adjacent++;
          }
          const cxw = (x + fw * 0.5) * 2;
          const czw = (z + fd * 0.5) * 2;
          const avenueDist = Math.min(Math.abs(cxw - 1), Math.abs(czw - 1));
          const centerDist = Math.hypot(cxw, czw);
          const score = adjacent * 6 - avenueDist * 0.8 - centerDist * 0.35 + (rotation === 0 ? 0.01 : 0);
          if (score > bestScore) {
            bestScore = score;
            best = { x, z, rotation };
          }
        }
      }
    }
    return best;
  }

  /**
   * Kart Modu growth rule: build proposals for building types that the current kademe has not
   * unlocked yet are not offered (they would fail). Legacy campuses use the full deck.
   */
  private growthDeck(): SwipeCard[] {
    if (this.growthLegacy) return SWIPE_DECK;
    const ok = SWIPE_DECK.filter((c) => {
      const ids = [c.left.buildId, c.right.buildId].filter((b): b is BuildingId => !!b);
      return ids.every((b) => this.isBuildingTypeUnlocked(b));
    });
    return ok.length ? ok : SWIPE_DECK;
  }

  /** Picks the next swipe card: rescue when cash is critical, a building proposal in the first two cards, no immediate repeats. */
  public drawSwipeCard(): SwipeCard {
    if (this.pendingSwipeCardId) {
      const pending = SWIPE_DECK.find((c) => c.id === this.pendingSwipeCardId);
      if (pending) return pending;
    }
    const deck = this.growthDeck();
    const card = this.eventRulesVersion === EVENT_RULES_V1
      ? this.drawSwipeCardLegacy()
      : pickVariedSwipeCard({
          deck,
          cash: this.state.cash,
          swipeCount: this.swipeCount,
          recent: this.swipeRecent,
          lastCategories: this.swipeLastCategories,
          shownThisTerm: this.swipeShownThisTerm,
          rng: this.eventRng,
          lastRole: this.swipeLastRole,
        });
    this.swipeRecent.push(card.id);
    if (this.swipeRecent.length > 24) this.swipeRecent.shift();
    this.swipeLastCategory = card.category;
    this.swipeLastCategories.push(card.category);
    if (this.swipeLastCategories.length > 4) this.swipeLastCategories.shift();
    this.swipeLastRole = swipeCardRole(card);
    this.swipeShownThisTerm.add(card.id);
    this.pendingSwipeCardId = card.id;
    return card;
  }

  private drawSwipeCardLegacy(): SwipeCard {
    const recent = new Set(this.swipeRecent.slice(-6));
    let pool: SwipeCard[];
    if (this.state.cash < 12) {
      pool = this.growthDeck().filter((c) => c.rescue);
    } else if (this.swipeCount < 2) {
      pool = this.growthDeck().filter((c) => c.category === "insa" && !recent.has(c.id));
    } else {
      pool = this.growthDeck().filter((c) => !c.rescue && !recent.has(c.id));
      const varied = pool.filter((c) => c.category !== this.swipeLastCategory);
      if (varied.length > 0) pool = varied;
    }
    // Rescue cards stay available even when the previous card was also Strategy.
    if (this.swipeLastRole && this.state.cash >= 12) {
      const rotated = pool.filter((c) => swipeCardRole(c) !== this.swipeLastRole);
      if (rotated.length > 0) pool = rotated;
    }
    if (pool.length === 0) pool = this.growthDeck().filter((c) => !c.rescue);
    return pool[Math.floor(Math.random() * pool.length)];
  }

  /** Applies a swipe choice: KPI/cash deltas, optional auto-build, counters, and advances the term every 3 cards. */
  public applySwipeDecision(card: SwipeCard, dir: "left" | "right"): {
    ok: boolean;
    summary: string;
    built: BuildingId | null;
    buildFailed?: string;
    termAdvanced: boolean;
  } {
    if (this.sessionOrigin === "champion" || (this.sessionOrigin === "shared" && !this.replayingSwipe)) {
      return { ok: false, summary: "Cards cannot be played on a preview campus.", built: null, termAdvanced: false };
    }
    this.swipeDepth++;
    try {
      return this.applySwipeDecisionInner(card, dir);
    } finally {
      this.swipeDepth--;
    }
  }

  private applySwipeDecisionInner(card: SwipeCard, dir: "left" | "right"): {
    ok: boolean;
    summary: string;
    built: BuildingId | null;
    buildFailed?: string;
    termAdvanced: boolean;
  } {
    const choice = dir === "left" ? card.left : card.right;
    const e = choice.effects;
    const parts: string[] = [];
    let built: BuildingId | null = null;
    let buildFailed: string | undefined;

    if (choice.buildId && !this.isBuildingTypeUnlocked(choice.buildId)) {
      const ua = unlockAgeOfType(choice.buildId);
      buildFailed = "🔒 " + TYPE_TR[choice.buildId] + " unlocks at Age " + ua + " (" + ageName(ua) + "); the building was not placed";
    } else if (choice.buildId) {
      const tile = this.findBestAutoBuildTile(choice.buildId);
      if (tile) {
        const res = this.placeBuilding(choice.buildId, tile.x, tile.z, tile.rotation);
        if (res.ok) {
          built = choice.buildId;
          parts.push("🏗️ " + (built === "kule" ? "Rectorate (Admin Building)" : BUILDING_DEFS[built].name) + " built");
          parts.push("-" + BUILDING_DEFS[built].cost + "");
        } else {
          buildFailed = res.reason;
        }
      } else {
        buildFailed = "No suitable empty space on campus";
      }
      if (!built && buildFailed) parts.push("⚠️ " + buildFailed);
    }

    const cashDelta = e.budget ?? 0;
    if (cashDelta !== 0) {
      this.state.cash = Math.round((this.state.cash + cashDelta) * 10) / 10;
      parts.push((cashDelta > 0 ? "+" : "") + cashDelta + "");
    }
    const applyKpi = (key: KpiKey, v: number | undefined, label: string) => {
      if (!v) return;
      this.state.kpis[key] = Math.round(clamp(this.state.kpis[key] + v, 0, 100));
      parts.push((v > 0 ? "+" : "") + v + " " + label);
    };
    applyKpi("AK", e.academic, "Academic");
    applyKpi("OM", e.satisfaction, "Satisfaction");
    applyKpi("AI", e.reputation, "Reputation");
    applyKpi("AC", e.research, "Research");

    this.swipeCount++;
    this.pendingSwipeCardId = null;
    let termAdvanced = false;
    this.recomputeDerivedMetrics();
    this.evaluateGardenUnlocks(true);
    if (this.swipeCount % 3 === 0) {
      this.advanceTerm();
      termAdvanced = true;
    }
    this.recordAction({ term: this.state.tick, type: "swipe", id: card.id, dir });
    this.saveToLocalStorage();
    this.onStateChange?.();
    return { ok: true, summary: parts.join(" · ") || choice.label, built, buildFailed, termAdvanced };
  }

  public canUndo(): boolean {
    return this.undoStack.length > 0;
  }

  public canRedo(): boolean {
    return this.redoStack.length > 0;
  }

  private recomputeSynergies(notifyNew: boolean): void {
    const prevCounts = { ...this.state.activeSynergies };
    this.synergyInstances = [];
    const counts: Record<string, number> = {};
    for (const b of this.buildings) b.synergyId = undefined;

    for (const rule of SYNERGY_RULES) {
      const [reqA, reqB] = rule.requires;
      const usedA = new Set<string>();
      const usedB = new Set<string>();
      let found = 0;

      for (const a of this.buildings) {
        if (a.type !== reqA || usedA.has(a.uid)) continue;
        const aCells = this.getOccupiedCells(a.x, a.z, a.type, a.rotation);
        for (const b of this.buildings) {
          if (b.type !== reqB || usedB.has(b.uid)) continue;
          const bCells = this.getOccupiedCells(b.x, b.z, b.type, b.rotation);
          if (this.areCellSetsAdjacent(aCells, bCells)) {
            usedA.add(a.uid);
            usedB.add(b.uid);
            a.synergyId = rule.id;
            b.synergyId = rule.id;
            found++;
            this.synergyInstances.push({
              ruleId: rule.id,
              name: rule.name,
              buildingUids: [a.uid, b.uid],
              centerX: (a.x + b.x) * 0.5 + 0.5,
              centerZ: (a.z + b.z) * 0.5 + 0.5,
            });
            if (found >= rule.maxActive) break;
          }
        }
        if (found >= rule.maxActive) break;
      }

      if (found > 0) {
        counts[rule.id] = found;
        const isFirstEver = !this.discoveredSynergies.has(rule.id);
        this.discoveredSynergies.add(rule.id);
        if (notifyNew && found > (prevCounts[rule.id] ?? 0)) {
          this.onSynergyDiscovered?.(rule, isFirstEver);
          this.onVisualEvent?.({ kind: "synergy", label: rule.name });
        }
      }
    }

    this.state.activeSynergies = counts;
  }

  public recomputeDerivedMetrics(): void {
    let studentCap = 0;
    let facultyCap = 0;
    for (const b of this.buildings) {
      const def = BUILDING_DEFS[b.type];
      studentCap += def.studentCap;
      facultyCap += def.facultyCap;
    }
    const effectiveCap = Math.max(600, studentCap);
    const load = this.state.enrolled / effectiveCap;
    const ratio = this.state.enrolled / Math.max(1, this.state.faculty);

    let capScore = 100 - 120 * Math.abs(load - TERM_BALANCE.idealLoad);
    if (ratio > TERM_BALANCE.ratioCrisis) capScore -= 20;
    else if (ratio > TERM_BALANCE.ratioWarn) capScore -= (ratio - TERM_BALANCE.ratioWarn) * 1.2;
    this.state.capacityScore = Math.round(clamp(capScore, 5, 100));

    // Update progression level (1..5)
    const synCount = Object.values(this.state.activeSynergies).reduce((s, n) => s + n, 0);
    const avgKpi = (this.state.kpis.AI + this.state.kpis.AK + this.state.kpis.AC + this.state.kpis.OM) / 4;
    let lvl: 1 | 2 | 3 | 4 | 5 = 1;
    if (this.buildings.length >= 10 && avgKpi >= 48) lvl = 2;
    if (this.buildings.length >= 13 && synCount >= 2 && avgKpi >= 58) lvl = 3;
    if (this.buildings.length >= 16 && synCount >= 3 && avgKpi >= 68) lvl = 4;
    if (this.buildings.length >= 20 && synCount >= 4 && avgKpi >= 78) lvl = 5;
    if (this.growthLegacy) {
      this.state.level = lvl;
    } else {
      this.state.level = this.age;
      this.checkAgeAdvance();
    }
    this.flushAgeAdvance();

    // Preview term financial estimate
    const fin = this.estimateTermFinance(this.getSeason());
    this.lastTermSummary = { ...fin, ratio, load };
    this.scoreBreakdown = computeTotalScore({
      kpis: this.state.kpis,
      msHistory: this.msHistory,
      capacityScore: this.state.capacityScore,
      characterProgress: this.characterProgress,
      activeSynergies: this.state.activeSynergies,
      uniqueCombosTriggered: [...this.combosTriggered],
      level: this.state.level,
      cash: this.state.cash,
      supervision: this.state.supervision,
      bankrupt: this.bankrupt,
      profile: this.state.profile,
    });
    void facultyCap;
  }

  private estimateTermFinance(season: Season): { revenue: number; expense: number; net: number } {
    const isSummer = season === "yaz";
    const p = TERM_BALANCE.profiles[this.state.profile] as {
      revenue: Record<string, number>;
      expense: Record<string, number>;
    };
    const rev = p.revenue;
    const exp = p.expense;
    const sum = TERM_BALANCE.summer;

    let projectMult = 1;
    let sksMult = 1;
    let industryMult = 1;
    let studentCap = 0;
    for (const b of this.buildings) {
      studentCap += BUILDING_DEFS[b.type].studentCap;
    }
    const effectiveCap = Math.max(600, studentCap);
    const load = this.state.enrolled / effectiveCap;

    for (const rule of SYNERGY_RULES) {
      const cnt = this.state.activeSynergies[rule.id] ?? 0;
      if (cnt > 0) {
        if (rule.incomeMultipliers.project) projectMult *= Math.pow(rule.incomeMultipliers.project, Math.min(2, cnt));
        if (rule.incomeMultipliers.sks) sksMult *= Math.pow(rule.incomeMultipliers.sks, Math.min(2, cnt));
        if (rule.incomeMultipliers.industry) industryMult *= Math.pow(rule.incomeMultipliers.industry, Math.min(2, cnt));
      }
    }

    const enrolled = this.state.enrolled;
    const faculty = this.state.faculty;
    // Overcrowding penalty on tuition & revolving revenue (P1 #2)
    const crowdRevFactor = load > 1.15 ? Math.max(0.55, 1 - (load - 1.15) * 0.45) : 1.0;

    const central =
      (rev.centralFixed + Math.min(enrolled, effectiveCap * 1.1) * rev.centralPerStudent + faculty * rev.centralPerFaculty) *
      (isSummer ? sum.centralState : 1);
    const tuition =
      enrolled *
      rev.tuitionPerStudent *
      crowdRevFactor *
      (1 - this.state.bursShare * 0.45) *
      (isSummer ? (this.state.profile === "devlet" ? sum.tuitionState : sum.tuitionVakif) : 1);
    const revolving = enrolled * rev.revolvingPerStudent * crowdRevFactor * (isSummer ? sum.revolving : 1);
    const project = faculty * rev.projectPerFaculty * projectMult * (0.7 + this.state.kpis.AC / 150) * (isSummer ? sum.project : 1);
    const sks = enrolled * rev.sksPerStudent * sksMult * (isSummer ? sum.sks : 1);
    const industry = faculty * rev.industryPerFaculty * industryMult * (isSummer ? sum.industry : 1);

    let totalRev = central + tuition + revolving + project + sks + industry;
    if (this.state.supervision) totalRev *= 1 - TERM_BALANCE.crisis.supervisionPenalty;

    // Zero-investment stagnation: grant/tuition/enrollment revenue decays while the campus is neglected
    const idleTerms = Math.max(0, this.state.tick - this.lastInvestmentTick);
    if (idleTerms >= 2) {
      const revenueDecay = Math.min(0.22, (idleTerms - 1) * 0.028);
      totalRev *= 1 - revenueDecay;
    }

    // Annual inflation applied to operational & salary expenses (P1 #3)
    const inflationMult = Math.pow(1 + TERM_BALANCE.inflationPerYear, Math.max(0, this.state.year - 1));
    const personnel = (faculty * exp.facultySalary + this.state.adminStaff * exp.adminSalary) * inflationMult * (isSummer ? sum.personnel : 1);
    let upkeep = 0;
    for (const b of this.buildings) upkeep += BUILDING_DEFS[b.type].upkeep;
    const crowdStressCost = load > 1.1 ? (load - 1.1) * 14 : 0;
    upkeep = (upkeep + crowdStressCost) * SCENARIO_DEFS[this.scenario].upkeepMult * inflationMult * (isSummer ? sum.maintenance : 1);
    // Escalating deferred-maintenance cost for neglected buildings
    const deferredMaintenance =
      idleTerms >= 2 ? (idleTerms - 1) * (idleTerms - 1) * 0.38 * (0.6 + this.buildings.length * 0.08) * inflationMult : 0;
    const rdAndBurs = totalRev * (this.state.rdShare * 0.45 + this.state.bursShare * 0.25) * (isSummer ? sum.rdCofinance : 1);

    const totalExp = personnel + upkeep + deferredMaintenance + rdAndBurs;
    return {
      revenue: Math.round(totalRev * 10) / 10,
      expense: Math.round(totalExp * 10) / 10,
      net: Math.round((totalRev - totalExp) * 10) / 10,
    };
  }

  public advanceTerm(): void {
    if (this.sessionOrigin === "champion") return;
    this.recordAction({ term: this.state.tick, type: "advanceTerm" });
    // Clear undo/redo history on term boundary so Undo cannot wipe term income (P1 #4)
    this.undoStack = [];
    this.redoStack = [];
    this.buildCmdStack = [];

    const season = this.getSeason();
    const fin = this.estimateTermFinance(season);
    this.state.cash = Math.round((this.state.cash + fin.net) * 10) / 10;

    // Crisis tracking
    if (season !== "yaz" && fin.net < 0) this.state.consecutiveDeficit++;
    else if (fin.net >= 0) this.state.consecutiveDeficit = 0;

    if (this.state.cash < 0) this.state.negativeCashTerms++;
    else this.state.negativeCashTerms = 0;
    this.state.supervision = this.state.negativeCashTerms >= TERM_BALANCE.crisis.supervisionTerms;

    // Rapid-expansion / deep-debt bankruptcy: cash < -20 for 3 consecutive terms, or cash <= -45
    if (this.state.cash < -20) this.deepDeficitTerms++;
    else this.deepDeficitTerms = 0;
    if (!this.bankrupt && (this.deepDeficitTerms >= 3 || this.state.cash <= -45)) {
      this.bankrupt = true;
      this.state.supervision = true;
      this.state.kpis.MS = Math.round(clamp(this.state.kpis.MS - 15, 0, 100));
      this.state.kpis.AI = Math.round(clamp(this.state.kpis.AI - 8, 0, 100));
      this.addLog("Fiscal receivership: the university crossed the bankruptcy threshold. New investments are restricted; recovery needs fiscal discipline.");
      this.onToast?.("⚠️ Fiscal receivership / Bankruptcy: cash is deeply negative. Investments are restricted.", "warn");
      this.onVisualEvent?.({ kind: "crisis", label: "Fiscal receivership" });
    } else if (this.bankrupt && this.state.cash >= 0) {
      this.bankrupt = false;
      this.deepDeficitTerms = 0;
      this.addLog("Fiscal receivership lifted: cash is positive again.");
      this.onToast?.("✅ Fiscal receivership lifted: cash is positive again.", "success");
    }

    let studentCap = 0;
    for (const b of this.buildings) studentCap += BUILDING_DEFS[b.type].studentCap;
    const effectiveCap = Math.max(600, studentCap);
    const load = this.state.enrolled / effectiveCap;
    const ratio = this.state.enrolled / Math.max(1, this.state.faculty);

    // Apply synergy KPI drift gently toward targets
    const synBonus: Partial<Kpis> = {};
    for (const rule of SYNERGY_RULES) {
      const cnt = this.state.activeSynergies[rule.id] ?? 0;
      if (cnt > 0) {
        for (const [k, v] of Object.entries(rule.kpiBonus)) {
          const key = k as KpiKey;
          synBonus[key] = (synBonus[key] ?? 0) + (v ?? 0) * Math.min(2, cnt);
        }
      }
    }

    // Overcrowding & high student/faculty ratio penalties (P1 #2)
    const isOverloaded = load > 1.0 || ratio > TERM_BALANCE.ratioWarn;
    const isSevereCrowd = load > 1.15 || ratio > TERM_BALANCE.ratioCrisis;
    const crowdMsPenalty = isSevereCrowd ? -18 : isOverloaded ? -8 : 0;

    const msTarget = clamp(52 + fin.net * 1.15 + (this.state.cash > 20 ? 8 : -12) + crowdMsPenalty, 10, 92);
    this.state.kpis.MS = Math.round(clamp(this.state.kpis.MS + (msTarget - this.state.kpis.MS) * 0.35, 0, 100));

    // Zero-investment stagnation decay (P1 #3)
    const idleTerms = this.state.tick - this.lastInvestmentTick;
    const stagnationDecay = idleTerms >= 3 ? -1.6 : 0;

    for (const key of ["AI", "AK", "AC", "OM", "PM"] as KpiKey[]) {
      const bonus = synBonus[key] ?? 0;
      const drift = bonus > 0 ? Math.min(2.0, bonus * 0.22) : 0;
      let penalty = 0;

      if (key === "AK") {
        if (ratio > TERM_BALANCE.ratioCrisis) penalty -= 4;
        else if (ratio > TERM_BALANCE.ratioWarn) penalty -= 2;
      } else if (key === "OM") {
        if (isSevereCrowd) penalty -= 6;
        else if (isOverloaded) penalty -= 3;
      } else if (key === "AI") {
        if (isSevereCrowd) penalty -= 4;
        else if (isOverloaded) penalty -= 1.5;
      }

      const stag = (key === "AI" || key === "AC" || key === "OM") ? stagnationDecay : 0;
      this.state.kpis[key] = Math.round(clamp(this.state.kpis[key] + drift + penalty + stag, 0, 100));
    }

    // Enrollment dynamics: capped by studentCap/quota, attrition under overcrowding (P1 #2)
    if (isSevereCrowd) {
      this.state.enrolled = Math.max(400, Math.round(this.state.enrolled * 0.93));
    } else if (season === "guz") {
      const attr = (this.state.kpis.AI + this.state.kpis.OM) / 200;
      const capLimit = Math.round(Math.max(this.state.quota, effectiveCap * 1.05));
      this.state.enrolled = Math.min(capLimit, Math.round(this.state.enrolled * (0.985 + attr * 0.055)));
      if (this.state.cash > 15 && ratio > 22) {
        this.state.faculty = Math.min(this.state.faculty + Math.max(2, Math.round(this.state.faculty * 0.04)), 600);
        this.state.adminStaff = Math.round(this.state.faculty * 0.55);
      }
    }

    // v3: every term, if the campus is not overcrowded, close 25% of the gap toward
    // min(quota, capacity × 1.05). Applied after the existing fall intake so the
    // approved measurement still holds. Old saves (eco 2) skip this.
    if (this.ecoVersion >= 3 && !isSevereCrowd) {
      const loadNow = this.state.enrolled / effectiveCap;
      const ratioNow = this.state.enrolled / Math.max(1, this.state.faculty);
      const overcrowded = loadNow > 1.15 || ratioNow > TERM_BALANCE.ratioCrisis;
      if (!overcrowded) {
        const target = Math.min(this.state.quota, effectiveCap * 1.05);
        const gap = target - this.state.enrolled;
        if (gap > 0) this.state.enrolled += Math.round(gap * V3_STUDENT_GROWTH);
      }
    }

    // Process delayed event effects
    const due = this.delayedQueue.filter((d) => d.dueTick <= this.state.tick + 1);
    this.delayedQueue = this.delayedQueue.filter((d) => d.dueTick > this.state.tick + 1);
    for (const d of due) {
      this.state.kpis = this.applyShieldedKpiEffects(d.effects);
      if (d.cashDelta) this.state.cash = Math.round((this.state.cash + d.cashDelta) * 10) / 10;
      this.addLog(d.note);
    }

    // Light autonomous background policy for unassigned roles
    for (const cfg of ROLE_CONFIGS) {
      if (this.isRoleInSquad(cfg.id)) continue;
      const primary = cfg.affects[0];
      if (primary && primary !== "KAP" && this.state.kpis[primary] < 58) {
        this.state.kpis[primary] = Math.round(clamp(this.state.kpis[primary] + 0.5, 0, 100));
      }
    }

    // Track 3-term moving average MS history (Anti-Exploit #3)
    this.msHistory.push(this.state.kpis.MS);
    if (this.msHistory.length > 3) this.msHistory.shift();

    // Record Ghost KPI personal best for the term just completed (only for own/challenge runs)
    if (this.sessionOrigin === "own" || this.sessionOrigin === "challenge") {
      const termKey = String(this.state.tick);
      const curTp = this.scoreBreakdown.totalScore;
      const existing = this.ghostStore[termKey];
      if (!existing || curTp > existing.tp) {
        this.ghostStore[termKey] = { tp: curTp, kpis: { ...this.state.kpis } };
        saveGhostStore(this.ghostStore);
      }
    }

    // Advance tick & reset AP / term combos
    this.state.tick += 1;
    this.state.year = Math.floor((this.state.tick - 1) / 3) + 1;
    this.termRolesActed.clear();
    this.termCombosTriggered.clear();
    this.termComboLevel = {};
    this.apSpentByRole = {};
    this.nextBuildDiscount = 0;
    for (const rid of this.activeRoleSlots) {
      this.roleAP[rid] = 2;
    }
    const newSeason = this.getSeason();
    this.recomputeDerivedMetrics();

    // Check live leaderboard rank up
    const board = this.getLeaderboardEntries();
    const playerEntry = board.find((e) => e.isPlayer);
    if (playerEntry && playerEntry.rank < this.lastPlayerRank) {
      this.onRankUp?.(playerEntry.rank);
    }
    if (playerEntry) this.lastPlayerRank = playerEntry.rank;

    // Limited-run completion: old 10-term Sprint links, and the new 4-year (8-term) mode.
    const termCap = maxTermsForMode(this.mode);
    if (termCap && !this.sprintFinished && this.state.tick > termCap) {
      this.sprintFinished = true;
      const medal = computeModeMedal(this.scoreBreakdown.totalScore, this.mode);
      const finalRank = playerEntry?.rank ?? 1;
      const label = this.mode === "years4" ? "4-year program" : "10-term Sprint";
      this.addLog(`🏁 ${label} complete. Final: ${this.scoreBreakdown.totalScore} TP (${medal.emoji} ${medal.label}, #${finalRank}/${board.length}).`);
      // Notify after the term is fully processed (big campus events of the new term can still
      // change the score), so the auto-submitted sprint score matches the replayed score.
      this.pendingSprintFinish = { medal: medal.tier, rank: finalRank };
    }

    this.addLog(`Year ${this.state.year} ${this.getSeasonLabel(newSeason)} term began (Net: ${fin.net >= 0 ? "+" : ""}${fin.net}).`);

    if (newSeason === "bahar" && this.state.activeSynergies["senlikAmfisi"]) {
      this.onVisualEvent?.({ kind: "festival", label: "Spring Festival has begun!" });
    } else if (newSeason === "yaz") {
      this.onVisualEvent?.({ kind: "graduation", label: "Graduation Ceremony — Cap Toss!" });
    } else {
      this.onVisualEvent?.({ kind: "bell", label: "The new-term class bell rang" });
    }

    const wRoll = this.rng.next();
    const rainChance = newSeason === "yaz" ? 0.14 : 0.34;
    const nextWeather: WeatherKind = wRoll < rainChance ? "yagmurlu" : wRoll < rainChance + 0.32 ? "bulutlu" : "acik";
    if (nextWeather !== this.weather) {
      this.weather = nextWeather;
      this.onWeatherChange?.(nextWeather);
    }
    this.evaluateGardenUnlocks(true);
    this.shownThisTerm = new Set();
    this.roleEventsThisTerm = 0;
    this.chanceCache = {};
    this.swipeShownThisTerm = new Set();
    this.maybeTriggerBigCampusEvents();
    this.pickNextEvent();
    if (this.pendingSprintFinish) {
      const fin = this.pendingSprintFinish;
      this.pendingSprintFinish = null;
      this.recomputeDerivedMetrics();
      // Card swipes record their replay action after advanceTerm returns. Submitting in a
      // microtask lets that last swipe land in the replay log before the score is sent.
      const tp = this.scoreBreakdown.totalScore;
      queueMicrotask(() => this.onSprintFinish?.(tp, fin.medal, fin.rank));
    }
    this.saveToLocalStorage();
    this.onStateChange?.();
  }

  public getEmergencyRescueCooldown(): number {
    return Math.max(0, this.emergencyRescueCooldownUntil - this.state.tick);
  }

  /** YÖK / Mütevelli emergency rescue package: +50 (at least back to +5), clears Mali Kayyum, MS -8 / AI -5, 4-term cooldown. */
  public requestEmergencyRescue(): { ok: boolean; message: string } {
    if (this.sessionOrigin === "champion") return { ok: false, message: "Champion preview is read-only." };
    if (!this.bankrupt) return { ok: false, message: "The emergency grant is available only during fiscal receivership." };
    const cd = this.getEmergencyRescueCooldown();
    if (cd > 0) return { ok: false, message: "The emergency grant can be used again in " + cd + " terms." };
    const before = this.state.cash;
    let after = Math.round((before + 50) * 10) / 10;
    if (after < 5) after = 5;
    this.state.cash = after;
    this.bankrupt = false;
    this.deepDeficitTerms = 0;
    this.state.negativeCashTerms = 0;
    this.state.supervision = false;
    this.emergencyRescueCooldownUntil = this.state.tick + 4;
    this.state.kpis.MS = Math.round(clamp(this.state.kpis.MS - 8, 0, 100));
    this.state.kpis.AI = Math.round(clamp(this.state.kpis.AI - 5, 0, 100));
    this.recordAction({ term: this.state.tick, type: "emergencyBailout" });
    const granted = Math.round((after - before) * 10) / 10;
    const msg = "🛟 Emergency grant received (+" + granted.toLocaleString("en-US") + "). Fiscal receivership lifted; MS -8, AI -5. Keep recovering with next term's income.";
    this.addLog(msg);
    this.recomputeDerivedMetrics();
    this.saveToLocalStorage();
    this.onStateChange?.();
    return { ok: true, message: msg };
  }

  public setActiveRole(roleId: RoleId): void {
    if (!VALID_ROLE_IDS.has(roleId) || this.sessionOrigin === "champion") return;
    const alreadyActive = this.state.activeRole === roleId;
    let squadNotice: string | null = null;
    if (!this.isRoleInSquad(roleId)) {
      const maxSlots = this.getMaxSlots();
      const spent = this.apSpentByRole[roleId] ?? 0;
      const remAp = Math.max(0, 2 - spent);
      const cfg = this.getRoleConfig(roleId);
      if (this.activeRoleSlots.length < maxSlots) {
        this.activeRoleSlots.push(roleId);
        this.roleAP[roleId] = remAp;
        squadNotice = `✅ ${cfg.name} joined the squad.`;
      } else {
        // Auto-swap out the least-useful non-Rector role (prefer 0 AP remaining, else oldest non-Rector)
        const nonRector = this.activeRoleSlots.filter((r) => r !== "rektor");
        const evict =
          nonRector.find((r) => this.getRoleAP(r) <= 0) ??
          nonRector[0] ??
          this.activeRoleSlots[0];
        const evictIdx = this.activeRoleSlots.indexOf(evict);
        if (evictIdx !== -1) {
          this.activeRoleSlots.splice(evictIdx, 1);
          delete this.roleAP[evict];
        }
        this.activeRoleSlots.push(roleId);
        this.roleAP[roleId] = remAp;
        squadNotice = `🔄 ${cfg.name} joined the squad.`;
      }
    }
    if (alreadyActive && !squadNotice) return;
    this.recordAction({ term: this.state.tick, type: "setActiveRole", role: roleId });
    this.state.activeRole = roleId;
    this.pickNextEvent(roleId);
    if (squadNotice) this.onToast?.(squadNotice, "info");
    this.saveToLocalStorage();
    this.onStateChange?.();
  }

  public performRoleAction(actionId: string): { ok: boolean; message: string } {
    if (this.sessionOrigin === "champion") return { ok: false, message: "Champion preview is read-only." };
    const role = this.getRoleConfig();
    const action = role.actions.find((a) => a.id === actionId);
    if (!action) return { ok: false, message: "Action not found" };

    const key = `${role.id}:${action.id}`;
    const readyAt = this.roleActionCooldowns[key] ?? 0;
    if (this.state.tick < readyAt) {
      return { ok: false, message: `This action is ready again in ${readyAt - this.state.tick} terms.` };
    }

    if (!this.isRoleInSquad(role.id)) {
      return { ok: false, message: `${role.name} is not in the active squad. Add them to a slot with "Add to Squad" first.` };
    }
    const apLeft = this.getRoleAP(role.id);
    if (apLeft <= 0) {
      return { ok: false, message: `${role.name} has used all Action Points this term (2/2 AP).` };
    }
    if (this.isActionLockedByOvercrowding(role.id, action.id)) {
      const ratio = (this.state.enrolled / Math.max(1, this.state.faculty)).toFixed(1);
      return {
        ok: false,
        message: `⚠️ Overcrowding lock (${ratio}:1 > 35:1)! Quota and enrollment actions are locked; increase faculty first.`,
      };
    }
    const actionCost = this.getRoleActionCost(role.id, action.id);
    if (actionCost > 0 && Math.round((this.state.cash - actionCost) * 10) / 10 < SimulationEngine.ACTION_CASH_FLOOR) {
      return { ok: false, message: this.insufficientBudgetMessage(actionCost) };
    }

    // Anti-Exploit #1: Repeat action diminishing returns (3rd consecutive repeat = 50%, 4th+ = 15%)
    const repEntry = this.actionRepeatCounts[key];
    const streak = repEntry && this.state.tick - repEntry.lastTick <= 2 ? repEntry.streak + 1 : 1;
    this.actionRepeatCounts[key] = { lastTick: this.state.tick, streak };
    const repeatFactor = streak >= 4 ? 0.15 : streak === 3 ? 0.5 : 1.0;

    // Level effectiveness bonus (+4% per level above 1, cap +36%)
    const prog = this.characterProgress[role.id];
    const levelMult = getLevelEffectMultiplier(prog.level);
    const totalMult = levelMult * repeatFactor;

    this.apSpentByRole[role.id] = (this.apSpentByRole[role.id] ?? 0) + 1;
    this.roleAP[role.id] = Math.max(0, 2 - this.apSpentByRole[role.id]!);
    this.roleActionCooldowns[key] = this.state.tick + Math.max(1, action.cooldownTerms);
    this.lastInvestmentTick = this.state.tick;
    this.termRolesActed.add(role.id);

    let msg = `${role.name}: ${action.label} applied.`;
    let positiveKpiGain = 0;
    const addCash = (d: number) => {
      const scaled = d > 0 ? d * totalMult : d;
      this.state.cash = Math.round((this.state.cash + scaled) * 10) / 10;
    };
    const addKpi = (k: KpiKey, d: number) => {
      const scaled = d > 0 ? Math.max(1, Math.round(d * totalMult)) : d;
      if (scaled > 0) positiveKpiGain += scaled;
      this.state.kpis[k] = Math.round(clamp(this.state.kpis[k] + scaled, 0, 100));
    };

    switch (role.id) {
      case "rektor":
        if (action.id === "butce") { addKpi("MS", 4); addKpi("PM", 1); msg = "Annual budget approved (MS +4, PM +1)."; }
        else if (action.id === "kadro") { this.state.faculty += 6; this.state.adminStaff = Math.round(this.state.faculty * 0.55); addCash(-4); addKpi("AK", 3); msg = "New faculty posts allocated (+6 Faculty, -4, AK +3)."; }
        else if (action.id === "oncelik") { addKpi("AI", 4); addKpi("AC", 2); addCash(-2); msg = "Strategic priority package announced (AI +4, AC +2, -2)."; }
        else { addCash(12); addKpi("PM", -2); addKpi("OM", -1); msg = "Emergency crisis package opened (+12, PM -2, OM -1)."; }
        break;
      case "dekan":
        if (action.id === "pay") { addCash(-3); addKpi("PM", 4); addKpi("AK", 2); msg = "Faculty budget share distributed to departments (-3, PM +4, AK +2)."; }
        else if (action.id === "akred") { addCash(-2.5); addKpi("AK", 5); addKpi("AI", 2); msg = "Program accreditation application submitted (-2.5, AK +5, AI +2)."; }
        else if (action.id === "kadroTalep") { this.state.faculty += 3; this.state.adminStaff = Math.round(this.state.faculty * 0.55); addCash(-2); addKpi("AK", 2); addKpi("OM", 1); msg = "Teaching-staff request fulfilled (+3 Faculty, -2, AK +2, OM +1)."; }
        else { addCash(1.5); addKpi("AI", 3); addKpi("AC", 2); msg = `Dean's office: ${action.label} (AI +3, AC +2, +1.5).`; }
        break;
      case "bolum":
        if (action.id === "yuk") { addKpi("PM", 4); addKpi("AK", 1); msg = "Teaching load balanced (PM +4, AK +1)."; }
        else if (action.id === "kont") { this.state.quota += 120; addKpi("MS", 2); addKpi("OM", -1); msg = "Department quota proposal submitted (+120 Quota, MS +2, OM -1)."; }
        else { addKpi("AK", 3); addKpi("AC", 2); addCash(-1); msg = `Department initiative: ${action.label} (AK +3, AC +2, -1).`; }
        break;
      case "profesor":
        if (action.id === "bap") { addCash(3.0); addKpi("AC", 3); msg = "Internal research project accepted (+3.0, AC +3)."; }
        else if (action.id === "tubitak") { addCash(5.5); addKpi("AC", 5); addKpi("AI", 2); addKpi("PM", -1); msg = "National / EU externally funded project won (+5.5, AC +5, AI +2, PM -1)."; }
        else { addKpi("AI", 4); addKpi("AK", 2); msg = "Quality paper published in a Q1 journal (AI +4, AK +2)."; }
        break;
      case "ogrenci":
        if (action.id === "talep") { addKpi("OM", 4); addKpi("PM", -1); msg = "Student request agenda taken to the Senate (OM +4, PM -1)."; }
        else if (action.id === "kulup") { addCash(-1.5); addKpi("OM", 5); addKpi("AI", 1); msg = "Club and campus event held (OM +5, AI +1, -1.5)."; }
        else { addKpi("AK", 3); addKpi("OM", 2); msg = "Student feedback survey reported (AK +3, OM +2)."; }
        break;
      case "genelsekreter":
        if (action.id === "idari") { addKpi("PM", 4); addCash(-1); msg = "Administrative staff rebalanced across units (PM +4, -1)."; }
        else if (action.id === "gundem") { addKpi("AK", 2); addKpi("AI", 2); msg = "Board agenda put into effect quickly (AK +2, AI +2)."; }
        else { addCash(3.5); addKpi("MS", 3); msg = "Procurement and tender processes optimized (+3.5, MS +3)."; }
        break;
      case "oidb":
        if (action.id === "doluluk") { this.state.enrolled += 110; addKpi("MS", 2); msg = "Quota occupancy campaign completed (+110 Students, MS +2)."; }
        else if (action.id === "takvim") { addKpi("OM", 3); addKpi("PM", 2); msg = "Academic calendar arranged to suit students and faculty (OM +3, PM +2)."; }
        else { this.state.enrolled += 60; addKpi("AI", 3); addCash(2.0); msg = "International student enrollment increased (+60 Students, AI +3, +2.0)."; }
        break;
      case "sks":
        if (action.id === "yemek") { addCash(-2.0); addKpi("OM", 5); msg = "Dining hall and dorm quality improved (-2.0, OM +5)."; }
        else if (action.id === "burs") { addCash(-3.0); addKpi("OM", 4); addKpi("AI", 2); msg = "Need-based and merit scholarships distributed (-3.0, OM +4, AI +2)."; }
        else { addCash(-2.5); addKpi("OM", 5); addKpi("PM", 2); this.onVisualEvent?.({ kind: "festival", label: "Student Life Campus Festival!" }); msg = "Student Life festival and sports event held (-2.5, OM +5, PM +2)."; }
        break;
      case "strateji":
        if (action.id === "rapor") { addKpi("MS", 4); addKpi("AK", 1); msg = "Budget execution report and transparency summary published (MS +4, AK +1)."; }
        else if (action.id === "aktarim") { addCash(6.0); addKpi("MS", 3); addKpi("PM", -1); msg = "Budget transfer and savings completed (+6.0, MS +3, PM -1)."; }
        else { addCash(2.5); addKpi("MS", 3); msg = "Investment eligibility review prevented unnecessary spending (+2.5, MS +3)."; }
        break;
      case "yapi":
        if (action.id === "insaat") { addKpi("OM", 3); addCash(-1.5); msg = "Campus infrastructure upgrade accelerated (-1.5, OM +3)."; }
        else if (action.id === "bakim") { addCash(-2.0); addKpi("OM", 3); addKpi("PM", 3); msg = "Campus maintenance program completed (-2.0, OM +3, PM +3)."; }
        else { addCash(4.0); addKpi("MS", 4); addKpi("AI", 1); msg = "Energy-efficiency project reduced maintenance costs (+4.0, MS +4, AI +1)."; }
        break;
    }

    // Award Character KP: ΔKP = (actionSuccess*10) + (miniGoal*25) + (combo*15) + (kpiGain*4)
    const miniGoalBonus = prog.actionCount > 0 && (prog.actionCount + 1) % 3 === 0 ? 25 : 0;
    const activeChar = this.getAssignedCharacter(role.id);
    if (activeChar.perk.kpiBonus) {
      for (const [k, bonus] of Object.entries(activeChar.perk.kpiBonus)) {
        if (bonus && bonus > 0) addKpi(k as KpiKey, bonus);
      }
    }
    const charKpMult = 1 + (activeChar.perk.kpBonusPct ?? 0);
    const deltaKp = Math.max(2, Math.round((10 + miniGoalBonus + positiveKpiGain * 4) * repeatFactor * charKpMult));
    this.characterXp[activeChar.id] = (this.characterXp[activeChar.id] ?? 0) + deltaKp;
    prog.actionCount += 1;
    this.awardCharacterKp(role.id, deltaKp);

    if (repeatFactor < 1) {
      msg += ` (Repeat dampening ${Math.round(repeatFactor * 100)}%)`;
    }
    this.addLog(msg);

    // Evaluate 4 Karar Zinciri Komboları
    const triggeredCombo = this.evaluateDecisionChainCombos();
    this.recordAction({ term: this.state.tick, type: "roleAction", role: role.id, act: action.id });
    this.recomputeDerivedMetrics();
    this.evaluateGardenUnlocks(true);
    this.onToast?.(triggeredCombo ? `${triggeredCombo} · ${msg}` : msg, "success");
    this.saveToLocalStorage();
    this.onStateChange?.();
    return { ok: true, message: msg };
  }

  private awardCharacterKp(roleId: RoleId, deltaKp: number): void {
    const prog = this.characterProgress[roleId];
    if (!prog) return;
    const prevLvl = prog.level;
    prog.kp += Math.max(0, Math.round(deltaKp));
    prog.level = computeLevelFromKp(prog.kp);
    prog.badges = getUnlockedBadges(roleId, prog.level);
    if (prog.level > prevLvl) {
      const lvlMsg = `⬆️ ${ROLE_META[roleId].shortLabel} reached Lv. ${prog.level}!`;
      this.addLog(lvlMsg);
    }
  }

  private evaluateDecisionChainCombos(): string | null {
    for (const combo of COMBO_DEFS) {
      const acted = combo.roles.filter((r) => this.termRolesActed.has(r));
      if (acted.length < combo.minRoles) continue;
      const prevLevel = this.termComboLevel[combo.id] ?? 0;
      if (acted.length <= prevLevel) continue;

      this.termComboLevel[combo.id] = acted.length;
      this.termCombosTriggered.add(combo.id);
      this.combosTriggered.add(combo.id);
      const isFull = acted.length === combo.roles.length;
      const isUpgradeToFull = prevLevel >= combo.minRoles && isFull;

      if (combo.id === "projeHatti") {
        if (prevLevel === 0) this.state.kpis.AC = Math.round(clamp(this.state.kpis.AC + 4, 0, 100));
      } else if (combo.id === "akreditasyonHatti") {
        const deltaAk = isUpgradeToFull ? 2 : isFull ? 5 : 3;
        this.state.kpis.AK = Math.round(clamp(this.state.kpis.AK + deltaAk, 0, 100));
      } else if (combo.id === "kampusYasamiHatti") {
        if (isUpgradeToFull) {
          this.state.kpis.OM = Math.round(clamp(this.state.kpis.OM + 1, 0, 100));
        } else {
          this.state.kpis.OM = Math.round(clamp(this.state.kpis.OM + (isFull ? 4 : 3), 0, 100));
          this.state.kpis.AI = Math.round(clamp(this.state.kpis.AI + 2, 0, 100));
        }
      } else if (combo.id === "hizliYatirimHatti") {
        this.nextBuildDiscount = 0.08;
        if (prevLevel === 0) this.state.kpis.PM = Math.round(clamp(this.state.kpis.PM + 2, 0, 100));
        else if (isUpgradeToFull) this.state.kpis.PM = Math.round(clamp(this.state.kpis.PM + 1, 0, 100));
      }

      if (isUpgradeToFull) {
        for (const r of acted) {
          if (this.characterProgress[r].comboCount === 0 || r === this.state.activeRole) {
            this.characterProgress[r].comboCount += 1;
            this.awardCharacterKp(r, 15);
          }
        }
        this.onComboAudio?.(3);
        const banner = `${combo.emoji} FULL COMBO (3/3): ${combo.name} (${combo.bonusText})`;
        this.addLog(banner);
        return banner;
      }

      for (const r of acted) {
        this.characterProgress[r].comboCount += 1;
        this.awardCharacterKp(r, 15);
      }
      this.onComboAudio?.(isFull ? 3 : 2);
      const banner = `${combo.emoji} Combo: ${combo.name} (${combo.bonusText})`;
      this.addLog(banner);
      return banner;
    }
    return null;
  }

  public pickNextEvent(preferRole?: RoleId): void {
    if (this.eventRulesVersion === EVENT_RULES_V1) {
      this.pickNextEventLegacy(preferRole);
      return;
    }
    // One main-RNG draw keeps term weather aligned with the old picker's nextInt call.
    this.rng.next();
    const chosen = pickVariedEvent({
      events: ALL_EVENTS,
      campus: this.campusVarietyView(),
      preferRole,
      cooldowns: this.usedEventCooldowns,
      shows: this.eventShows,
      shownThisTerm: this.shownThisTerm,
      decisions: this.eventDecisions,
      historyIds: this.historyIds(),
      followUps: this.followUpQueue,
      roleEventsThisTerm: this.roleEventsThisTerm,
      chanceCache: this.chanceCache,
      rng: this.eventRng,
    });
    this.currentEvent = chosen;
    this.roleDialogueNodeId = chosen?.type === "rol_olayi" ? chosen.startNode : null;
    if (chosen) {
      this.shownThisTerm.add(chosen.id);
      this.eventShows = rememberShow(this.eventShows, chosen, this.state.tick);
      if (chosen.type === "rol_olayi") this.roleEventsThisTerm += 1;
      this.followUpQueue = this.followUpQueue.filter((q) => q.id !== chosen.id);
    }
  }

  private pickNextEventLegacy(preferRole?: RoleId): void {
    const season = this.getSeason();
    const role = preferRole ?? this.state.activeRole;

    const eligible = ALL_EVENTS.filter((ev) => {
      const cd = this.usedEventCooldowns[ev.id] ?? 0;
      if (this.state.tick < cd) return false;
      if (ev.type === "karar_karti") {
        return ev.seasons.includes(season);
      }
      if (ev.type === "senato_gundemi") {
        return ev.seasons.includes(season);
      }
      if (ev.type === "rol_olayi") {
        return ev.role === role;
      }
      return false;
    });

    const roleMatched = eligible.filter((ev) => {
      if (ev.type === "rol_olayi") return ev.role === role;
      if (ev.type === "karar_karti" || ev.type === "senato_gundemi") {
        return (ev.roles as string[]).includes(role);
      }
      return false;
    });

    const pool = roleMatched.length > 0 ? roleMatched : eligible.length > 0 ? eligible : ALL_EVENTS.filter((e) => e.type === "karar_karti");
    const chosen = pool.length > 0 ? pool[this.rng.nextInt(pool.length)] : null;
    this.currentEvent = chosen;
    this.roleDialogueNodeId = chosen?.type === "rol_olayi" ? chosen.startNode : null;
  }

  public checkPaidChoice(cost: number): string | null {
    if (cost > 0 && Math.round((this.state.cash - cost) * 10) / 10 < SimulationEngine.ACTION_CASH_FLOOR) {
      return this.insufficientBudgetMessage(cost);
    }
    return null;
  }

  public resolveDecisionChoice(card: DecisionCard, choiceId: string): string {
    if (this.sessionOrigin === "champion") return "Champion preview is read-only.";
    const choice = card.choices.find((c) => c.id === choiceId);
    if (!choice) return "";
    if (choice.cashDelta && choice.cashDelta < 0) {
      const refusal = this.checkPaidChoice(-choice.cashDelta);
      if (refusal) { this.onToast?.(refusal, "warn"); return refusal; }
    }
    this.state.kpis = this.applyShieldedKpiEffects(choice.effects);
    if (choice.cashDelta) {
      this.state.cash = Math.round((this.state.cash + choice.cashDelta) * 10) / 10;
    }
    if (choice.delayed) {
      for (const d of choice.delayed) {
        this.delayedQueue.push({
          dueTick: this.state.tick + d.afterTerms,
          effects: d.effects,
          cashDelta: d.cashDelta,
          note: d.note,
        });
      }
    }
    this.recordAction({ term: this.state.tick, type: "decision", id: card.id, choice: choiceId });
    this.lastInvestmentTick = this.state.tick;
    this.usedEventCooldowns[card.id] = this.state.tick + (this.eventRulesVersion === EVENT_RULES_V2 ? eventCooldownTerms(card) : Math.max(2, card.cooldownTerms));
    this.recordDecision(card.id, choiceId);
    this.addLog(`${card.title}: ${choice.outcome}`);
    this.recomputeDerivedMetrics();
    this.pickNextEvent();
    this.saveToLocalStorage();
    this.onStateChange?.();
    return choice.outcome;
  }

  public resolveSenateOption(agenda: SenateAgenda, lobbyId: "ikna" | "taviz" | "oldugu_gibi"): { outcome: string; text: string } {
    if (this.sessionOrigin === "champion") return { outcome: "salt_okunur", text: "Champion preview is read-only." };
    const opt = agenda.lobbyOptions.find((l) => l.id === lobbyId) ?? agenda.lobbyOptions[0];
    if (opt.cost?.cash) {
      const refusal = this.checkPaidChoice(opt.cost.cash);
      if (refusal) { this.onToast?.(refusal, "warn"); return { outcome: "yetersiz", text: refusal }; }
    }
    if (opt.cost?.cash) {
      this.state.cash = Math.round((this.state.cash - opt.cost.cash) * 10) / 10;
    }
    const result = resolveSenateVote(agenda, opt.supportShift);
    const effects = agenda.outcomeEffects[result] ?? {};
    const scaled: Partial<Kpis> = {};
    const scale = result === "kabul" && opt.effectScale ? opt.effectScale : 1;
    for (const [k, v] of Object.entries(effects)) {
      scaled[k as KpiKey] = Math.round((v ?? 0) * scale);
    }
    this.state.kpis = applyEffects(this.state.kpis, scaled);
    this.recordAction({ term: this.state.tick, type: "senate", id: agenda.id, lobby: lobbyId });
    this.lastInvestmentTick = this.state.tick;
    this.usedEventCooldowns[agenda.id] = this.state.tick + (this.eventRulesVersion === EVENT_RULES_V2 ? eventCooldownTerms(agenda) : Math.max(3, agenda.cooldownTerms));
    this.recordDecision(agenda.id, lobbyId);
    const text = agenda.outcomes[result];
    this.addLog(`Senate (${result === "kabul" ? "accepted" : result === "ret" ? "rejected" : "postponed"}): ${agenda.title} — ${text}`);
    this.recomputeDerivedMetrics();
    this.pickNextEvent();
    this.saveToLocalStorage();
    this.onStateChange?.();
    return { outcome: result, text };
  }

  public advanceRoleDialogue(ev: RoleEvent, choiceId: string): { finished: boolean; outcome?: string } {
    const node = ev.nodes[this.roleDialogueNodeId ?? ev.startNode];
    if (!node) return { finished: true };
    const choice = node.choices.find((c) => c.id === choiceId);
    if (!choice) return { finished: true };
    if (choice.cashDelta && choice.cashDelta < 0) {
      const refusal = this.checkPaidChoice(-choice.cashDelta);
      if (refusal) { this.onToast?.(refusal, "warn"); return { finished: false }; }
    }

    if (choice.effects) {
      this.state.kpis = applyEffects(this.state.kpis, choice.effects);
    }
    if (choice.cashDelta) {
      this.state.cash = Math.round((this.state.cash + choice.cashDelta) * 10) / 10;
    }
    if (choice.next) {
      this.recordAction({ term: this.state.tick, type: "dialogue", id: ev.id, node: node.id, choice: choiceId });
      this.roleDialogueNodeId = choice.next;
      this.onStateChange?.();
      return { finished: false };
    }
    const outcome = choice.outcome ?? "Your decision was recorded.";
    this.recordAction({ term: this.state.tick, type: "dialogue", id: ev.id, node: node.id, choice: choiceId });
    this.usedEventCooldowns[ev.id] = this.state.tick + (this.eventRulesVersion === EVENT_RULES_V2 ? eventCooldownTerms(ev) : 3);
    this.recordDecision(ev.id, choiceId);
    this.addLog(`${ev.title}: ${outcome}`);
    this.recomputeDerivedMetrics();
    this.pickNextEvent();
    this.saveToLocalStorage();
    this.onStateChange?.();
    return { finished: true, outcome };
  }

  public getBigCampusEvents(): BigCampusEvent[] {
    return ALL_EVENTS.filter((e): e is BigCampusEvent => e.type === "buyuk_olay");
  }

  public getCelebrationStatus(kind: "graduation" | "festival"): { ready: boolean; remainingTerms: number; cost: number } {
    const cost = kind === "graduation" ? 2.0 : 2.5;
    const readyAt = this.celebrationCooldowns[kind] ?? 0;
    const remainingTerms = Math.max(0, readyAt - this.state.tick);
    return { ready: remainingTerms === 0 && this.state.cash >= cost, remainingTerms, cost };
  }

  public triggerCelebration(kind: "graduation" | "festival"): { ok: boolean; message: string } {
    const status = this.getCelebrationStatus(kind);
    if (status.remainingTerms > 0) {
      const msg = `This ceremony can be held again in ${status.remainingTerms} terms (once per year).`;
      this.onToast?.(msg, "warn");
      return { ok: false, message: msg };
    }
    if (this.state.cash < status.cost) {
      const msg = `The ceremony needs at least ${status.cost} of budget.`;
      this.onToast?.(msg, "warn");
      return { ok: false, message: msg };
    }

    this.recordAction({ term: this.state.tick, type: "celebration", kind });
    this.state.cash = Math.round((this.state.cash - status.cost) * 10) / 10;
    this.celebrationCooldowns[kind] = this.state.tick + 3;
    this.lastInvestmentTick = this.state.tick;

    if (kind === "graduation") {
      this.state.kpis.AI = clamp(this.state.kpis.AI + 2, 0, 100);
      this.state.kpis.OM = clamp(this.state.kpis.OM + 3, 0, 100);
      this.onVisualEvent?.({ kind: "graduation", label: "Graduation Ceremony — Cap Toss!" });
      const msg = "🎓 Graduation ceremony has begun (-2.0, AI +2, OM +3)!";
      this.onToast?.(msg, "success");
      this.saveToLocalStorage();
      this.onStateChange?.();
      return { ok: true, message: msg };
    } else {
      this.state.kpis.OM = clamp(this.state.kpis.OM + 4, 0, 100);
      this.onVisualEvent?.({ kind: "festival", label: "Spring Festival!" });
      const msg = "🎉 Spring Festival has begun (-2.5, OM +4)!";
      this.onToast?.(msg, "success");
      this.saveToLocalStorage();
      this.onStateChange?.();
      return { ok: true, message: msg };
    }
  }

  private addLog(text: string): void {
    this.state.log.unshift({ tick: this.state.tick, text });
    if (this.state.log.length > 30) this.state.log.pop();
  }

  public getLeaderboardEntries(): LeaderboardEntry[] {
    const raw: Omit<LeaderboardEntry, "rank" | "gapToAbove">[] = [
      {
        id: "player",
        name: this.universityName,
        shortName: this.state.profile === "vakif" ? "Foundation" : "Public",
        profile: this.state.profile,
        personality: this.mode === "sprint"
          ? (this.sprintFinished || this.state.tick > SPRINT_MAX_TERMS
            ? (this.state.tick > SPRINT_MAX_TERMS ? `Sprint finished · Term ${this.state.tick}` : `Term ${SPRINT_MAX_TERMS}/${SPRINT_MAX_TERMS} (done)`)
            : `10-term Sprint · T${this.state.tick}/${SPRINT_MAX_TERMS}`)
          : this.mode === "years4"
            ? (this.sprintFinished || this.state.tick > YEARS4_MAX_TERMS
              ? `4 years complete · Term ${Math.min(this.state.tick, YEARS4_MAX_TERMS)}/${YEARS4_MAX_TERMS}`
              : `4 years · Term ${this.state.tick}/${YEARS4_MAX_TERMS}`)
            : "Free mode",
        focusKpis: ["AI", "AK"],
        tp: this.scoreBreakdown.totalScore,
        tier: this.state.level,
        isPlayer: true,
      },
      ...AI_RIVALS.map((r) => {
        const tp = computeRivalTpAtTick(r, this.seed, this.state.tick);
        const tier = tp >= 1200 ? 5 : tp >= 980 ? 4 : tp >= 780 ? 3 : tp >= 620 ? 2 : 1;
        return {
          id: r.id,
          name: r.name,
          shortName: r.shortName,
          profile: r.profile,
          personality: r.personality,
          focusKpis: [...r.focusKpis],
          tp,
          tier,
          isPlayer: false,
        };
      }),
    ];
    raw.sort((a, b) => b.tp - a.tp || (a.isPlayer ? -1 : 1));
    return raw.map((e, i) => ({
      ...e,
      rank: i + 1,
      gapToAbove: i === 0 ? 0 : Math.max(0, raw[i - 1].tp - e.tp),
    }));
  }

  public getGhostKpisForCurrentTerm(): { kpis: Kpis; sourceLabel: string } {
    const stored = this.ghostStore[String(this.state.tick)];
    if (stored) return { kpis: stored.kpis, sourceLabel: "Your Best Run" };
    return { kpis: getFallbackGhostKpis(this.state.tick), sourceLabel: "Reference Target" };
  }

  public encodeCurrentChallengeHash(): string {
    return encodeChallengeHash({
      v: 1,
      seed: this.seed,
      scenario: this.scenario,
      profile: this.state.profile,
      challengerName: this.playerName,
      challengerUni: this.universityName,
      targetTp: this.scoreBreakdown.totalScore,
      mode: "sprint",
      ...(this.growthLegacy ? {} : { gv: 2 as const }),
    });
  }

  /** Kademe 3: Answer an Encyclopedia Quiz question with anti-exploit once-per-question KP cap. */
  public answerQuizQuestion(
    questionId: string,
    choiceIndex: number,
  ): { correct: boolean; kpAwarded: number; alreadyAnswered: boolean; explanation: string } {
    if (this.sessionOrigin === "champion") return { correct: false, kpAwarded: 0, alreadyAnswered: false, explanation: "Champion preview is read-only." };
    const q = ENCYCLOPEDIA_QUIZ.find((item) => item.id === questionId);
    if (!q) {
      return { correct: false, kpAwarded: 0, alreadyAnswered: false, explanation: "Question not found." };
    }
    const correct = choiceIndex === q.correctIndex;
    const alreadyAnswered = this.quizAnsweredIds.has(q.id);
    let kpAwarded = 0;
    if (correct && !alreadyAnswered) {
      this.quizAnsweredIds.add(q.id);
      this.recordAction({ term: this.state.tick, type: "quiz", q: q.id, choice: choiceIndex });
      kpAwarded = QUIZ_KP_REWARD;
      this.awardCharacterKp(this.state.activeRole, kpAwarded);
      this.recomputeDerivedMetrics();
      this.evaluateGardenUnlocks(true);
      this.saveToLocalStorage();
      this.onStateChange?.();
    }
    return { correct, kpAwarded, alreadyAnswered, explanation: q.explanation };
  }

  /** Kademe 3: Evaluates all 12 Achievement Garden milestones against live campus progress. */
  public evaluateGardenUnlocks(notify = true): GardenMilestone[] {
    const s = this.state;
    const k = s.kpis;
    const bTypes = new Set(this.buildings.map((b) => b.type));
    const totalActions = Object.values(this.characterProgress).reduce((acc, p) => acc + p.actionCount, 0);
    const rules: Record<string, boolean> = {
      bahce_bilgelik_cinari: k.AC >= 58 || totalActions >= 2,
      bahce_mezunlar_banki: s.tick >= 2 || this.buildings.length >= 6,
      bahce_proje_heykeli: k.AC >= 64 || bTypes.has("laboratuvar"),
      bahce_akreditasyon_plaket_duvari: k.AK >= 60 || this.combosTriggered.has("akreditasyonHatti"),
      bahce_acik_hava_laboratuvari: this.discoveredSynergies.size >= 2 || this.buildings.filter((b) => b.type === "laboratuvar").length >= 2,
      bahce_gunes_paneli_cardagi: bTypes.has("avlu") && bTypes.has("kafe"),
      bahce_mezunlar_cesmesi: s.cash >= 115 || s.level >= 2,
      bahce_odul_kuresi: k.AI >= 70 && k.AC >= 65,
      bahce_ogrenci_dostu_salincak: k.OM >= 65 || bTypes.has("spor"),
      bahce_erasmus_dunya_kuresi: this.quizAnsweredIds.size >= 3 || k.AI >= 62,
      bahce_dayanisma_taslari: k.MS >= 65 && k.PM >= 60,
      bahce_sprint_sampiyon_kubbesi: this.sprintFinished && this.scoreBreakdown.totalScore >= 900,
    };

    const newlyUnlocked: GardenMilestone[] = [];
    for (const m of GARDEN_MILESTONES) {
      if (!this.unlockedGardenIds.has(m.id) && rules[m.id]) {
        this.unlockedGardenIds.add(m.id);
        newlyUnlocked.push(m);
        if (notify) {
          this.onGardenUnlock?.(m);
          this.onToast?.(`🌳 Achievement Garden: "${m.name}" unlocked!`, "success");
        }
      }
    }
    return newlyUnlocked;
  }

  public getGardenStatus(): { unlockedCount: number; total: number; items: Array<GardenMilestone & { unlocked: boolean }> } {
    const newly = this.evaluateGardenUnlocks(false);
    if (newly.length > 0) {
      this.onGardenUnlock?.(newly[0]);
      this.onStateChange?.();
    }
    const items = GARDEN_MILESTONES.map((m) => ({
      ...m,
      unlocked: this.unlockedGardenIds.has(m.id),
    }));
    return { unlockedCount: this.unlockedGardenIds.size, total: GARDEN_MILESTONES.length, items };
  }

  private swipeDepth = 0;
  private recordAction(act: ReplayAction): void {
    if (this.replaying) return;
    // Placements and term advances caused by a card swipe are replayed by the swipe action itself.
    if (this.swipeDepth > 0 && (act.type === "place" || act.type === "advanceTerm")) return;
    if (this.actionLog.length < 500) this.actionLog.push(act);
  }

  public exportReplayBundle(): ReplayBundle {
    return {
      v: 1,
      seed: this.seed,
      mode: this.mode,
      scenario: this.scenario,
      profile: this.state.profile,
      playerName: this.playerName,
      universityName: this.universityName,
      claimedTp: this.scoreBreakdown.totalScore,
      actions: this.actionLog.slice(0, 500),
      eventRules: this.eventRulesVersion,
      ...(this.growthLegacy ? {} : { gv: 2 }),
      ...(this.ecoVersion >= 3 ? { eco: 3 as const } : {}),
    };
  }

  /** Kademe 5: Enter read-only Champion Campus preview without overwriting primary localStorage. */
  public async enterChampionVisit(universityName: string, campusHash: string): Promise<boolean> {
    if (this.sessionOrigin !== "champion") {
      this.previousSessionOrigin = this.sessionOrigin;
      this.ownCampusBackup = this.exportSavePayload();
    }
    const payload = await this.decodeShareHash(campusHash);
    if (!payload) return false;
    this.sessionOrigin = "champion";
    this.visitingChampionName = universityName;
    const ok = this.applySavePayload(payload);
    if (ok) {
      this.onToast?.(`🏛️ Champion visit: previewing ${universityName}.`, "info");
    }
    return ok;
  }

  /** Kademe 5: Exit Champion Campus visit and restore player's own campus cleanly. */
  public exitChampionVisit(): boolean {
    if (this.sessionOrigin !== "champion") return false;
    this.sessionOrigin = this.previousSessionOrigin === "champion" ? "own" : this.previousSessionOrigin;
    this.visitingChampionName = null;
    if (this.ownCampusBackup) {
      const backup = this.ownCampusBackup;
      this.ownCampusBackup = null;
      const ok = this.applySavePayload(backup);
      if (ok) this.onToast?.("🎓 You are back on your own campus!", "success");
      return ok;
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CampusSavePayload;
        const ok = this.applySavePayload(parsed);
        if (ok) this.onToast?.("🎓 You are back on your own campus!", "success");
        return ok;
      }
    } catch {
      // ignore
    }
    return false;
  }

  public adoptSharedSessionAsOwn(): void {
    this.sessionOrigin = "own";
    this.saveToLocalStorage();
    this.onStateChange?.();
  }

  public exportSavePayload(): CampusSavePayload {
    return {
      v: 1,
      name: this.universityName,
      profile: this.state.profile,
      tick: this.state.tick,
      cash: this.state.cash,
      enrolled: this.state.enrolled,
      faculty: this.state.faculty,
      activeRole: this.state.activeRole,
      kpis: { ...this.state.kpis },
      discovered: [...this.discoveredSynergies],
      buildings: this.buildings.map((b) => ({
        t: b.type,
        x: b.x,
        z: b.z,
        r: b.rotation,
        ...(typeof b.paidCost === "number" && b.paidCost !== BUILDING_DEFS[b.type].cost ? { p: b.paidCost } : {}),
      })),
      celebrationCooldowns: { ...this.celebrationCooldowns },
      roleActionCooldowns: { ...this.roleActionCooldowns },
      lastInvestmentTick: this.lastInvestmentTick,
      deepDeficitTerms: this.deepDeficitTerms,
      bankrupt: this.bankrupt,
      rescueUntil: this.emergencyRescueCooldownUntil,
      playerName: this.playerName,
      scenario: this.scenario,
      slots: [...this.activeRoleSlots],
      ap: { ...this.roleAP },
      aps: { ...this.apSpentByRole },
      rp: Object.fromEntries(
        Object.entries(this.characterProgress)
          .filter(([, p]) => p.kp > 0 || p.actionCount > 0)
          .map(([k, p]) => [k, [p.kp, p.actionCount, p.comboCount]]),
      ) as Partial<Record<RoleId, [number, number, number]>>,
      combos: [...this.combosTriggered],
      msHist: [...this.msHistory],
      repeats: Object.fromEntries(
        Object.entries(this.actionRepeatCounts).map(([k, v]) => [k, [v.lastTick, v.streak]]),
      ),
      tp: this.scoreBreakdown.totalScore,
      seed: this.seed,
      rngState: this.rng.state,
      mode: this.mode,
      sprintDone: this.sprintFinished,
      quizIds: [...this.quizAnsweredIds],
      gardenIds: [...this.unlockedGardenIds],
      chars: { ...this.assignedCharacters },
      charXp: { ...this.characterXp },
      weather: this.weather,
      eventRules: this.eventRulesVersion,
      eventCds: { ...this.usedEventCooldowns },
      eventShows: this.eventShows.slice(-48),
      eventDecisions: this.eventDecisions.slice(-60),
      followUps: this.followUpQueue.slice(-16),
      shownThisTerm: [...this.shownThisTerm],
      roleEvTerm: this.roleEventsThisTerm,
      bigShownYear: [...this.bigShownYear],
      lastBig: this.lastBigCampusEvent?.id,
      chanceCache: { ...this.chanceCache },
      eventRngState: this.eventRng.state,
      swipeRecent: [...this.swipeRecent],
      swipeCount: this.swipeCount,
      ...(this.playStyleTag ? { play: this.playStyleTag } : {}),
      gv: this.growthLegacy ? 1 : 2,
      ...(this.growthLegacy ? {} : { age: this.age }),
      ...(this.ecoVersion >= 3 ? { eco: 3 as const } : {}),
      swipeLastCats: [...this.swipeLastCategories],
      swipeCardId: this.pendingSwipeCardId ?? undefined,
      swipeShownTerm: [...this.swipeShownThisTerm],
      curEv: this.currentEvent?.id,
    };
  }

  public applySavePayload(data: CampusSavePayload): boolean {
    this.persistEnabled = true;
    if (!data || typeof data !== "object" || Array.isArray(data)) return false;
    // Saves written by the growth version carry gv: 2. Older saves (and older #s= links) keep the legacy rules:
    // the whole island stays open and the kademe keeps the old automatic rule, so nothing shrinks.
    this.growthLegacy = (data as { gv?: unknown }).gv !== 2;
    this.pendingAgeAdvance = null;
    if (!this.growthLegacy) {
      const a = (data as { age?: unknown }).age;
      this.age = (typeof a === "number" && a >= 1 && a <= 5 ? Math.round(a) : 1) as Kademe;
    }
    if (data.v !== 1 || !Array.isArray(data.buildings)) return false;
    if (data.buildings.length > MAX_BUILDINGS) return false;

    const cleanBuildings: ExtendedBuilding[] = [];
    for (let i = 0; i < data.buildings.length; i++) {
      const b = data.buildings[i] as unknown as Record<string, unknown>;
      if (!b || typeof b !== "object") continue;
      const bType = b.t;
      if (typeof bType !== "string" || !isSafeKey(bType) || !Object.prototype.hasOwnProperty.call(BUILDING_DEFS, bType)) {
        continue;
      }
      const bx = typeof b.x === "number" && Number.isFinite(b.x) ? Math.round(b.x) : NaN;
      const bz = typeof b.z === "number" && Number.isFinite(b.z) ? Math.round(b.z) : NaN;
      if (Number.isNaN(bx) || Number.isNaN(bz) || bx < GRID_MIN || bx > GRID_MAX || bz < GRID_MIN || bz > GRID_MAX) {
        continue;
      }
      const rot = typeof b.r === "number" && Number.isFinite(b.r) ? ((Math.round(b.r) % 4) + 4) % 4 : 0;
      const def = BUILDING_DEFS[bType as BuildingId];
      const paidCost = typeof b.p === "number" && Number.isFinite(b.p) ? clamp(b.p, 0, def.cost * 2) : undefined;
      cleanBuildings.push({
        uid: `b_load_${i + 1}`,
        type: bType as BuildingId,
        x: bx,
        z: bz,
        rotation: rot,
        builtAtTick: 1,
        paidCost,
      });
    }

    const profile: ProfileId = data.profile === "vakif" ? "vakif" : "devlet";
    this.universityName = safeStr(data.name, "Dream University", 64);
    this.buildCmdStack = [];
    this.ecoVersion = (data as { eco?: unknown }).eco === 3 ? 3 : 2;
    this.state = this.createInitialState(profile);
    this.state.tick = Math.round(safeNum(data.tick, 1, 1, 9999));
    this.state.year = Math.floor((this.state.tick - 1) / 3) + 1;
    this.state.cash = Math.round(safeNum(data.cash, this.state.cash, -500, 100000) * 10) / 10;
    this.state.enrolled = Math.round(safeNum(data.enrolled, this.state.enrolled, 100, 100000));
    this.state.faculty = Math.round(safeNum(data.faculty, this.state.faculty, 10, 5000));
    this.state.adminStaff = Math.round(this.state.faculty * 0.55);

    const rawActiveRole = typeof data.activeRole === "string" && VALID_ROLE_IDS.has(data.activeRole) ? (data.activeRole as RoleId) : "rektor";
    this.state.activeRole = rawActiveRole;

    if (data.kpis && typeof data.kpis === "object") {
      const srcKpis = data.kpis as unknown as Record<string, unknown>;
      for (const key of ["MS", "AI", "AK", "AC", "OM", "PM"] as KpiKey[]) {
        this.state.kpis[key] = Math.round(safeNum(srcKpis[key], this.state.kpis[key], 0, 100));
      }
    }

    this.discoveredSynergies = new Set(
      Array.isArray(data.discovered) ? data.discovered.filter((d): d is string => typeof d === "string" && VALID_SYNERGY_IDS.has(d)) : [],
    );

    const rawCel = data.celebrationCooldowns as unknown as Record<string, unknown> | undefined;
    this.celebrationCooldowns = {
      graduation: Math.round(safeNum(rawCel?.graduation, 0, 0, 9999)),
      festival: Math.round(safeNum(rawCel?.festival, 0, 0, 9999)),
    };

    this.roleActionCooldowns = Object.create(null) as Record<string, number>;
    if (data.roleActionCooldowns && typeof data.roleActionCooldowns === "object") {
      for (const [k, v] of Object.entries(data.roleActionCooldowns)) {
        if (!isSafeKey(k)) continue;
        this.roleActionCooldowns[k] = Math.round(safeNum(v, 0, 0, 9999));
      }
    }

    this.lastInvestmentTick = Math.round(safeNum(data.lastInvestmentTick, this.state.tick, 1, 9999));
    this.deepDeficitTerms = Math.round(safeNum(data.deepDeficitTerms, 0, 0, 100));
    this.emergencyRescueCooldownUntil = Math.round(safeNum(data.rescueUntil, 0, 0, 9999));
    this.bankrupt = Boolean(data.bankrupt);
    this.playerName = safeStr(data.playerName, "Kadir", 40);
    this.scenario =
      typeof data.scenario === "string" && isSafeKey(data.scenario) && Object.prototype.hasOwnProperty.call(SCENARIO_DEFS, data.scenario)
        ? (data.scenario as ScenarioId)
        : "tarihi";

    const cleanSlots: RoleId[] = [];
    if (Array.isArray(data.slots)) {
      for (const r of data.slots) {
        if (typeof r === "string" && VALID_ROLE_IDS.has(r) && !cleanSlots.includes(r as RoleId) && cleanSlots.length < 5) {
          cleanSlots.push(r as RoleId);
        }
      }
    }
    this.activeRoleSlots = cleanSlots.length > 0 ? cleanSlots : ["rektor", "dekan"];

    this.apSpentByRole = Object.create(null) as Partial<Record<RoleId, number>>;
    if (data.aps && typeof data.aps === "object") {
      for (const [k, v] of Object.entries(data.aps)) {
        if (!isSafeKey(k) || !VALID_ROLE_IDS.has(k)) continue;
        this.apSpentByRole[k as RoleId] = Math.round(safeNum(v, 0, 0, 2));
      }
    } else if (data.ap && typeof data.ap === "object") {
      for (const [k, v] of Object.entries(data.ap)) {
        if (!isSafeKey(k) || !VALID_ROLE_IDS.has(k)) continue;
        const left = Math.round(safeNum(v, 2, 0, 2));
        this.apSpentByRole[k as RoleId] = Math.max(0, 2 - left);
      }
    }
    this.roleAP = Object.create(null) as Partial<Record<RoleId, number>>;
    for (const rid of this.activeRoleSlots) {
      this.roleAP[rid] = Math.max(0, 2 - (this.apSpentByRole[rid] ?? 0));
    }

    this.characterProgress = this.createEmptyCharacterProgress();
    if (data.rp && typeof data.rp === "object") {
      for (const [k, tup] of Object.entries(data.rp)) {
        if (!isSafeKey(k) || !VALID_ROLE_IDS.has(k) || !Array.isArray(tup)) continue;
        const rid = k as RoleId;
        const kp = Math.round(safeNum(tup[0], 0, 0, 100000));
        const lvl = computeLevelFromKp(kp);
        this.characterProgress[rid] = {
          kp,
          level: lvl,
          badges: getUnlockedBadges(rid, lvl),
          actionCount: Math.round(safeNum(tup[1], 0, 0, 10000)),
          comboCount: Math.round(safeNum(tup[2], 0, 0, 10000)),
        };
      }
    }

    this.combosTriggered = new Set(
      Array.isArray(data.combos) ? data.combos.filter((c): c is ComboId => typeof c === "string" && VALID_COMBO_IDS.has(c)) : [],
    );
    this.termCombosTriggered.clear();
    this.termComboLevel = {};
    this.termRolesActed.clear();

    if (Array.isArray(data.msHist) && data.msHist.length > 0) {
      this.msHistory = data.msHist.slice(-3).map((v) => Math.round(safeNum(v, this.state.kpis.MS, 0, 100)));
    } else {
      this.msHistory = [this.state.kpis.MS];
    }

    this.actionRepeatCounts = Object.create(null) as Record<string, { lastTick: number; streak: number }>;
    if (data.repeats && typeof data.repeats === "object") {
      for (const [k, tup] of Object.entries(data.repeats)) {
        if (!isSafeKey(k) || !Array.isArray(tup)) continue;
        this.actionRepeatCounts[k] = {
          lastTick: Math.round(safeNum(tup[0], 1, 1, 9999)),
          streak: Math.round(safeNum(tup[1], 1, 1, 100)),
        };
      }
    }

    this.seed = typeof data.seed === "number" && Number.isFinite(data.seed) && data.seed > 0 ? (data.seed >>> 0) : getDailySprintSeed();
    const rngState = typeof data.rngState === "number" && Number.isFinite(data.rngState) ? (data.rngState >>> 0) : this.seed;
    this.rng = new SeededRng(this.seed, rngState);
    this.mode = data.mode === "sprint" ? "sprint" : data.mode === "years4" ? "years4" : "free";
    this.sprintFinished = Boolean(data.sprintDone);
    this.quizAnsweredIds.clear();
    if (Array.isArray(data.quizIds)) {
      for (const qid of data.quizIds) {
        if (typeof qid === "string" && isSafeKey(qid) && VALID_QUIZ_IDS.has(qid)) this.quizAnsweredIds.add(qid);
      }
    }
    this.unlockedGardenIds.clear();
    if (Array.isArray(data.gardenIds)) {
      for (const gid of data.gardenIds) {
        if (typeof gid === "string" && isSafeKey(gid) && VALID_GARDEN_IDS.has(gid)) this.unlockedGardenIds.add(gid);
      }
    }

    this.assignedCharacters = this.createDefaultAssignedCharacters();
    if (data.chars && typeof data.chars === "object") {
      for (const [rk, cid] of Object.entries(data.chars)) {
        if (!isSafeKey(rk) || !VALID_ROLE_IDS.has(rk) || typeof cid !== "string" || !VALID_CHARACTER_IDS.has(cid)) continue;
        const c = getCharacterById(cid);
        if (c && c.roleId === rk) this.assignedCharacters[rk as RoleId] = cid;
      }
    }
    this.characterXp = Object.create(null) as Record<string, number>;
    if (data.charXp && typeof data.charXp === "object") {
      for (const [cid, xp] of Object.entries(data.charXp)) {
        if (!isSafeKey(cid) || !VALID_CHARACTER_IDS.has(cid)) continue;
        this.characterXp[cid] = Math.round(safeNum(xp, 0, 0, 100000));
      }
    }
    this.weather = data.weather === "yagmurlu" || data.weather === "bulutlu" ? data.weather : "acik";
    this.loadedPlayStyle = (data as { play?: unknown }).play === "classic" ? "classic" : (data as { play?: unknown }).play === "cards" ? "cards" : null;
    this.restoreVarietyFromSave(data);

    this.buildings = cleanBuildings;
    this.uidCounter = cleanBuildings.length + 1;
    this.syncStateBuildings();
    this.recomputeSynergies(false);
    this.recomputeDerivedMetrics();
    this.evaluateGardenUnlocks(false);
    this.restoreCurrentEventFromSave(data);
    this.onStateChange?.();
    return true;
  }

  /** False until the player starts, continues or loads a campus; prevents saving the untouched default campus. */
  public persistEnabled = false;
  /** UI play style ("cards" | "classic") saved with the campus and carried in #s= links. */
  public playStyleTag: "cards" | "classic" | null = null;
  /** Play style read from the last applied save/#s= payload (null when the save has none). */
  public loadedPlayStyle: "cards" | "classic" | null = null;
  private restoreVarietyFromSave(data: CampusSavePayload): void {
    this.eventRulesVersion = data.eventRules === 1 ? 1 : EVENT_RULES_V2;
    this.usedEventCooldowns = Object.create(null) as Record<string, number>;
    if (data.eventCds && typeof data.eventCds === "object") {
      for (const [k, v] of Object.entries(data.eventCds)) {
        if (!isSafeKey(k)) continue;
        this.usedEventCooldowns[k] = Math.round(safeNum(v, 0, 0, 9999));
      }
    }
    this.eventShows = [];
    if (Array.isArray(data.eventShows)) {
      for (const row of data.eventShows.slice(-48)) {
        if (!row || typeof row !== "object") continue;
        const id = typeof row.id === "string" && isSafeKey(row.id) ? row.id : "";
        if (!id) continue;
        this.eventShows.push({
          id,
          tick: Math.round(safeNum(row.tick, 1, 1, 9999)),
          category: typeof row.category === "string" ? row.category.slice(0, 32) : "yonetim",
          tone: typeof row.tone === "string" ? row.tone.slice(0, 32) : "yonetim",
        });
      }
    }
    this.eventDecisions = [];
    if (Array.isArray(data.eventDecisions)) {
      for (const row of data.eventDecisions.slice(-60)) {
        if (!row || typeof row !== "object") continue;
        const id = typeof row.id === "string" && isSafeKey(row.id) ? row.id : "";
        const choice = typeof row.choice === "string" ? row.choice.slice(0, 32) : "";
        if (!id || !choice) continue;
        this.eventDecisions.push({ id, choice, tick: Math.round(safeNum(row.tick, 1, 1, 9999)) });
      }
    }
    this.followUpQueue = [];
    if (Array.isArray(data.followUps)) {
      for (const row of data.followUps.slice(-16)) {
        if (!row || typeof row !== "object") continue;
        const id = typeof row.id === "string" && isSafeKey(row.id) ? row.id : "";
        const fromId = typeof row.fromId === "string" && isSafeKey(row.fromId) ? row.fromId : "";
        if (!id || !fromId || !FOLLOW_UP_RULES[id]) continue;
        this.followUpQueue.push({ id, fromId, dueTick: Math.round(safeNum(row.dueTick, 1, 1, 9999)) });
      }
    }
    this.shownThisTerm = new Set(Array.isArray(data.shownThisTerm) ? data.shownThisTerm.filter((id): id is string => typeof id === "string" && isSafeKey(id)).slice(0, 24) : []);
    this.roleEventsThisTerm = Math.round(safeNum(data.roleEvTerm, 0, 0, 8));
    this.bigShownYear = new Set(Array.isArray(data.bigShownYear) ? data.bigShownYear.filter((id): id is string => typeof id === "string" && isSafeKey(id)).slice(0, 16) : []);
    this.lastBigCampusEvent = typeof data.lastBig === "string"
      ? ALL_EVENTS.find((e): e is BigCampusEvent => e.type === "buyuk_olay" && e.id === data.lastBig) ?? null
      : null;
    this.chanceCache = Object.create(null) as Record<string, boolean>;
    if (data.chanceCache && typeof data.chanceCache === "object") {
      for (const [k, v] of Object.entries(data.chanceCache)) {
        if (!isSafeKey(k)) continue;
        this.chanceCache[k] = Boolean(v);
      }
    }
    const eventSeed = (this.seed ^ 0x51ed7a11) >>> 0 || 1;
    const eventRngState = typeof data.eventRngState === "number" && Number.isFinite(data.eventRngState) ? (data.eventRngState >>> 0) : eventSeed;
    this.eventRng = new SeededRng(eventSeed, eventRngState);
    this.swipeRecent = Array.isArray(data.swipeRecent) ? data.swipeRecent.filter((id): id is string => typeof id === "string" && isSafeKey(id)).slice(-24) : [];
    this.swipeCount = Math.round(safeNum(data.swipeCount, 0, 0, 100000));
    this.swipeLastCategories = Array.isArray(data.swipeLastCats)
      ? data.swipeLastCats.filter((c): c is SwipeCategory => c === "insa" || c === "akademik" || c === "ogrenci" || c === "butce").slice(-4)
      : [];
    this.swipeLastCategory = this.swipeLastCategories[this.swipeLastCategories.length - 1] ?? null;
    this.pendingSwipeCardId = typeof data.swipeCardId === "string" && isSafeKey(data.swipeCardId) ? data.swipeCardId : null;
    const pendingCard = this.pendingSwipeCardId ? SWIPE_DECK.find((c) => c.id === this.pendingSwipeCardId) : undefined;
    this.swipeLastRole = pendingCard ? swipeCardRole(pendingCard) : null;
    this.swipeShownThisTerm = new Set(Array.isArray(data.swipeShownTerm) ? data.swipeShownTerm.filter((id): id is string => typeof id === "string" && isSafeKey(id)).slice(0, 24) : []);
  }

  private restoreCurrentEventFromSave(data: CampusSavePayload): void {
    if (typeof data.curEv === "string" && isSafeKey(data.curEv)) {
      const found = ALL_EVENTS.find((e) => e.id === data.curEv) ?? null;
      if (found && found.type !== "buyuk_olay") {
        this.currentEvent = found;
        this.roleDialogueNodeId = found.type === "rol_olayi" ? found.startNode : null;
        return;
      }
    }
    this.pickNextEvent();
  }

  public saveToLocalStorage(): void {
    if (!this.persistEnabled) return;
    if (this.sessionOrigin === "shared" || this.sessionOrigin === "champion") return;
    const key = this.sessionOrigin === "challenge" ? CHALLENGE_STORAGE_KEY : STORAGE_KEY;
    try {
      localStorage.setItem(key, JSON.stringify(this.exportSavePayload()));
    } catch {
      // ignore quota errors
    }
  }

  public async loadFromUrlOrStorage(): Promise<boolean> {
    const hash = window.location.hash;
    if (hash.startsWith("#c=")) {
      const ch = decodeChallengeHash(hash.slice(3));
      if (ch) {
        this.startNewCampus({
          playerName: this.playerName,
          universityName: this.universityName,
          profile: ch.profile,
          scenario: ch.scenario,
          mode: "sprint",
          seed: ch.seed,
          challenge: ch,
          // Older #c= links (no gv) were played on the old multi-building starter campus.
          legacyGrowth: ch.gv !== 2,
          legacyEco: true,
          sessionOrigin: "challenge",
        });
        this.onToast?.(`⚔️ ${ch.challengerName} issued a challenge! Target: ${ch.targetTp} TP (10-term Sprint)`, "info");
        return true;
      } else {
        this.onToast?.("⚠️ Invalid challenge link ignored.", "warn");
      }
    }

    if (hash.startsWith("#s=")) {
      try {
        const encoded = hash.slice(3);
        const decoded = await this.decodeShareHash(encoded);
        if (decoded) {
          this.sessionOrigin = "shared";
          const applied = this.applySavePayload(decoded);
          if (applied) {
            this.onToast?.("🔗 Shared campus preview loaded (your save is preserved).", "info");
            return true;
          }
          this.sessionOrigin = "own";
        }
        this.onToast?.("⚠️ Invalid or broken share link ignored.", "warn");
      } catch {
        this.sessionOrigin = "own";
        this.onToast?.("⚠️ Share link exceeded the safety limit and was ignored.", "warn");
      }
    }

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw && raw.length <= MAX_DECOMPRESSED_BYTES) {
        const parsed = JSON.parse(raw) as CampusSavePayload;
        this.sessionOrigin = "own";
        if (this.applySavePayload(parsed)) return true;
      }
    } catch {
      // ignore corrupted localStorage and start fresh cleanly
    }
    return false;
  }

  /** Copy the current local campus aside before a new game overwrites it. */
  public backupSavedCampus(): void {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw && raw.length <= MAX_DECOMPRESSED_BYTES) localStorage.setItem(STORAGE_BACKUP_KEY, raw);
    } catch {
      // ignore quota errors
    }
  }

  /** True when a readable local save exists (does not change the current session). */
  public hasSavedCampus(): boolean {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw || raw.length > MAX_DECOMPRESSED_BYTES) return false;
      const parsed = JSON.parse(raw) as CampusSavePayload;
      return !!parsed && typeof parsed === "object";
    } catch {
      return false;
    }
  }

  public savedCampusSummary(): { playerName: string; universityName: string; buildings: number } | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const p = JSON.parse(raw) as Record<string, unknown>;
      const st = (p.state ?? p) as Record<string, unknown>;
      const b = Array.isArray(p.buildings) ? p.buildings.length : Array.isArray(st.buildings) ? (st.buildings as unknown[]).length : 0;
      return { playerName: String(p.playerName ?? ""), universityName: String(p.name ?? ""), buildings: b };
    } catch {
      return null;
    }
  }

  /** Loads the local save only (ignores #s= / #c= in the address). */
  public loadSavedCampusFromStorage(): boolean {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw && raw.length <= MAX_DECOMPRESSED_BYTES) {
        const parsed = JSON.parse(raw) as CampusSavePayload;
        this.sessionOrigin = "own";
        if (this.applySavePayload(parsed)) return true;
      }
    } catch {
      // ignore corrupted localStorage
    }
    return false;
  }

  public async encodeShareHash(): Promise<string> {
    const json = JSON.stringify(this.exportSavePayload());
    const bytes = new TextEncoder().encode(json);
    let outBytes = bytes;
    if (typeof CompressionStream !== "undefined") {
      try {
        const cs = new CompressionStream("deflate-raw");
        const writer = cs.writable.getWriter();
        void writer.write(bytes);
        void writer.close();
        const buf = await new Response(cs.readable).arrayBuffer();
        outBytes = new Uint8Array(buf);
      } catch {
        outBytes = bytes;
      }
    }
    let bin = "";
    for (let i = 0; i < outBytes.length; i++) bin += String.fromCharCode(outBytes[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  public async decodeShareHash(b64url: string): Promise<CampusSavePayload | null> {
    if (typeof b64url !== "string" || b64url.length === 0 || b64url.length > MAX_HASH_LEN) {
      throw new Error("Hash length exceeds limit");
    }
    if (!/^[A-Za-z0-9_-]+$/.test(b64url)) {
      throw new Error("Invalid base64url characters");
    }
    const b64 = b64url.replace(/-/g, "+").replace(/_/g, "/");
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);

    let text: string;
    if (typeof DecompressionStream !== "undefined") {
      try {
        const ds = new DecompressionStream("deflate-raw");
        const writer = ds.writable.getWriter();
        const writePromise = writer.write(bytes).then(() => writer.close()).catch(() => {});
        const reader = ds.readable.getReader();
        const chunks: Uint8Array[] = [];
        let total = 0;
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (!value) continue;
          total += value.byteLength;
          if (total > MAX_DECOMPRESSED_BYTES) {
            await reader.cancel().catch(() => {});
            throw new Error("Decompressed payload exceeds safety limit");
          }
          chunks.push(value);
        }
        await writePromise;
        const merged = new Uint8Array(total);
        let offset = 0;
        for (const ch of chunks) {
          merged.set(ch, offset);
          offset += ch.byteLength;
        }
        text = new TextDecoder().decode(merged);
      } catch (err) {
        if (err instanceof Error && err.message.includes("safety limit")) throw err;
        if (bytes.byteLength > MAX_DECOMPRESSED_BYTES) throw new Error("Payload exceeds safety limit");
        text = new TextDecoder().decode(bytes);
      }
    } else {
      if (bytes.byteLength > MAX_DECOMPRESSED_BYTES) throw new Error("Payload exceeds safety limit");
      text = new TextDecoder().decode(bytes);
    }

    const parsed = JSON.parse(text) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    return parsed as CampusSavePayload;
  }
}
