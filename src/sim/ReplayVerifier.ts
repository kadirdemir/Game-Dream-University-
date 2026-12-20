// Kademe 5 — Headless Deterministic Replay Verifier (No DOM / No WebGL)
import type { BuildingId, ProfileId, RoleId } from "../data/schema";
import type { GameMode } from "./Competition";
import type { ScenarioId } from "./Gamification";
import { SimulationEngine } from "./SimulationEngine";
import { SWIPE_DECK } from "./SwipeDeck";

export type ReplayAction =
  | { term: number; type: "place"; b: BuildingId; x: number; z: number; r: number }
  | { term: number; type: "remove"; x: number; z: number }
  | { term: number; type: "roleAction"; role: RoleId; act: string }
  | { term: number; type: "advanceTerm" }
  | { term: number; type: "assignChar"; role: RoleId; charId: string }
  | { term: number; type: "emergencyBailout" }
  | { term: number; type: "quiz"; q: string; choice: number }
  | { term: number; type: "setActiveRole"; role: RoleId }
  | { term: number; type: "toggleSquad"; role: RoleId }
  | { term: number; type: "decision"; id: string; choice: string }
  | { term: number; type: "senate"; id: string; lobby: "ikna" | "taviz" | "oldugu_gibi" }
  | { term: number; type: "dialogue"; id: string; node: string; choice: string }
  | { term: number; type: "celebration"; kind: "graduation" | "festival" }
  | { term: number; type: "swipe"; id: string; dir: "left" | "right" }
  /** Marker written at the start of a campus that began with the growth rules (one building). */
  | { term: number; type: "growthRules"; gv: 2 };

export interface ReplayBundle {
  v: 1;
  seed: number;
  mode: GameMode;
  scenario: ScenarioId;
  profile: ProfileId;
  playerName: string;
  universityName: string;
  claimedTp: number;
  actions: ReplayAction[];
  /** 1 = legacy event picker. Missing on old bundles, which stay on v1. */
  eventRules?: 1 | 2;
  /** 2 = played on a campus that started with the growth rules (one building). Missing = older bundle. */
  gv?: number;
  /** 3 = v3 starting budget. Missing = previous cash values. */
  eco?: 3;
}

export interface ReplayVerifyResult {
  verified: boolean;
  computedTp: number;
  computedTier: number;
  computedKp: number;
  computedTerm: number;
  buildingCount: number;
  checksum: string;
  reason?: string;
}

/** Deterministic FNV-1a 64-bit-like hex digest (2×32-bit) — works synchronously in browser & Worker. */
export function computeReplayChecksum(bundle: ReplayBundle, computedTp: number, computedTerm: number): string {
  const payload = JSON.stringify({
    s: bundle.seed,
    m: bundle.mode,
    sc: bundle.scenario,
    p: bundle.profile,
    tp: computedTp,
    t: computedTerm,
    n: bundle.actions.length,
    a: bundle.actions.slice(0, 500),
  });
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;
  for (let i = 0; i < payload.length; i++) {
    const c = payload.charCodeAt(i);
    h1 ^= c;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= (c + i) & 0xff;
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  return ((h1 >>> 0).toString(16).padStart(8, "0") + (h2 >>> 0).toString(16).padStart(8, "0"));
}

/** Replays a player's bounded action log on a fresh headless SimulationEngine to verify TP & integrity. */
export function verifyReplay(bundle: ReplayBundle): ReplayVerifyResult {
  if (!bundle || bundle.v !== 1 || !Array.isArray(bundle.actions)) {
    return { verified: false, computedTp: 0, computedTier: 1, computedKp: 0, computedTerm: 1, buildingCount: 0, checksum: "", reason: "Invalid replay bundle." };
  }
  if (bundle.actions.length > 500) {
    return { verified: false, computedTp: 0, computedTier: 1, computedKp: 0, computedTerm: 1, buildingCount: 0, checksum: "", reason: "Action log limit (500) exceeded." };
  }

  const engine = new SimulationEngine();
  let swipeMismatch = false;
  // Headless replay: never clobber localStorage
  engine.sessionOrigin = "shared";
  engine.replaying = true;
  engine.eventRulesVersion = bundle.eventRules === 2 ? 2 : 1;
  // Growth rules (one starting building) apply when the bundle says gv 2 or carries the growth marker action.
  // Stripping only gv, or only the marker, therefore does not switch the rules.
  const hasGrowthMarker = bundle.actions.some((a) => a && typeof a === "object" && (a as { type?: unknown }).type === "growthRules");
  const growth = bundle.gv === 2 || hasGrowthMarker;
  engine.startNewCampus({
    playerName: bundle.playerName,
    universityName: bundle.universityName,
    profile: bundle.profile,
    scenario: bundle.scenario,
    mode: bundle.mode,
    seed: bundle.seed,
    sessionOrigin: "shared",
    legacyGrowth: !growth,
    legacyEco: bundle.eco !== 3,
  });

  for (const act of bundle.actions) {
    if (!act || typeof act !== "object") continue;
    switch (act.type) {
      case "place":
        engine.placeBuilding(act.b, act.x, act.z, act.r);
        break;
      case "remove":
        engine.removeBuildingAt(act.x, act.z);
        break;
      case "roleAction":
        engine.setActiveRole(act.role);
        engine.performRoleAction(act.act);
        break;
      case "assignChar":
        engine.assignCharacter(act.role, act.charId);
        break;
      case "advanceTerm":
        engine.advanceTerm();
        break;
      case "emergencyBailout":
        engine.requestEmergencyRescue();
        break;
      case "quiz":
        engine.answerQuizQuestion(act.q, act.choice);
        break;
      case "growthRules":
        break;
      case "setActiveRole":
        engine.setActiveRole(act.role);
        break;
      case "toggleSquad":
        engine.toggleRoleInSquad(act.role);
        break;
      case "decision": {
        const ev = engine.currentEvent;
        if (ev && ev.type === "karar_karti" && ev.id === act.id) engine.resolveDecisionChoice(ev, act.choice);
        break;
      }
      case "senate": {
        const ev = engine.currentEvent;
        if (ev && ev.type === "senato_gundemi" && ev.id === act.id) engine.resolveSenateOption(ev, act.lobby);
        break;
      }
      case "dialogue": {
        const ev = engine.currentEvent;
        if (ev && ev.type === "rol_olayi" && ev.id === act.id) engine.advanceRoleDialogue(ev, act.choice);
        break;
      }
      case "celebration":
        if (act.kind === "graduation" || act.kind === "festival") engine.triggerCelebration(act.kind);
        break;
      case "swipe": {
        // Drawing the card advances the card RNG/history exactly as the live game did.
        const drawn = engine.drawSwipeCard();
        if (drawn.id !== act.id) swipeMismatch = true;
        const card = SWIPE_DECK.find((c) => c.id === act.id);
        if (card && (act.dir === "left" || act.dir === "right")) {
          engine.replayingSwipe = true;
          engine.applySwipeDecision(card, act.dir);
          engine.replayingSwipe = false;
        }
        break;
      }
    }
  }

  const computedTp = engine.scoreBreakdown.totalScore;
  const computedTier = engine.state.level;
  const computedKp = Object.values(engine.characterProgress).reduce((sum, p) => sum + p.kp, 0);
  const computedTerm = engine.state.tick;
  const buildingCount = engine.buildings.length;
  const checksum = computeReplayChecksum(bundle, computedTp, computedTerm);
  const tpDiff = Math.abs(computedTp - Math.round(bundle.claimedTp));
  const verified = !engine.scoreBreakdown.disqualified && tpDiff === 0;

  return {
    verified,
    computedTp,
    computedTier,
    computedKp,
    computedTerm,
    buildingCount,
    checksum,
    reason: verified ? undefined : `Computed TP (${computedTp}) does not match claimed TP (${bundle.claimedTp}).`,
  };
}
