// Kademe 5 — Headless Deterministic Replay Verifier (No DOM / No WebGL)
import type { BuildingId, ProfileId, RoleId } from "../data/schema";
import type { GameMode } from "./Competition";
import type { ScenarioId } from "./Gamification";
import { SimulationEngine } from "./SimulationEngine";

export type ReplayAction =
  | { term: number; type: "place"; b: BuildingId; x: number; z: number; r: number }
  | { term: number; type: "remove"; x: number; z: number }
  | { term: number; type: "roleAction"; role: RoleId; act: string }
  | { term: number; type: "advanceTerm" }
  | { term: number; type: "assignChar"; role: RoleId; charId: string }
  | { term: number; type: "emergencyBailout" }
  | { term: number; type: "quiz"; q: string; choice: number };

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
    return { verified: false, computedTp: 0, computedTier: 1, computedKp: 0, computedTerm: 1, buildingCount: 0, checksum: "", reason: "Geçersiz tekrar paketi." };
  }
  if (bundle.actions.length > 500) {
    return { verified: false, computedTp: 0, computedTier: 1, computedKp: 0, computedTerm: 1, buildingCount: 0, checksum: "", reason: "Aksiyon günlüğü sınırı (500) aşıldı." };
  }

  const engine = new SimulationEngine();
  // Headless replay: never clobber localStorage
  engine.sessionOrigin = "shared";
  engine.eventRulesVersion = bundle.eventRules === 2 ? 2 : 1;
  engine.startNewCampus({
    playerName: bundle.playerName,
    universityName: bundle.universityName,
    profile: bundle.profile,
    scenario: bundle.scenario,
    mode: bundle.mode,
    seed: bundle.seed,
    sessionOrigin: "shared",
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
    reason: verified ? undefined : `Hesaplanan TP (${computedTp}) ile iddia edilen TP (${bundle.claimedTp}) uyuşmuyor.`,
  };
}
