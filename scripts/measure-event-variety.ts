/**
 * Headless variety and save/replay checks for the event-variety branch.
 * Not part of the production build.
 */
import { readFileSync } from "node:fs";
import { SimulationEngine } from "../src/sim/SimulationEngine";
import { verifyReplay } from "../src/sim/ReplayVerifier";
import { SWIPE_DECK } from "../src/sim/SwipeDeck";
import type { EventsFile, GameEvent } from "../src/data/events.types";
import type { RoleId } from "../src/data/schema";

const store = new Map<string, string>();
(globalThis as unknown as { localStorage: Storage }).localStorage = {
  getItem: (k) => store.get(k) ?? null,
  setItem: (k, v) => { store.set(k, String(v)); },
  removeItem: (k) => { store.delete(k); },
  clear: () => { store.clear(); },
  key: (i) => [...store.keys()][i] ?? null,
  get length() { return store.size; },
};

const events = (JSON.parse(readFileSync(new URL("../src/data/events.json", import.meta.url), "utf8")) as EventsFile).events;
const ORIGINAL_IDS = new Set(
  events
    .filter((e) => {
      if (e.type === "karar_karti") return /^kk(0[1-9]|1[0-9]|20)$/.test(e.id);
      if (e.type === "senato_gundemi") return /^sg0[1-6]$/.test(e.id);
      if (e.type === "rol_olayi") return /^ro_(rektor|dekan|bolum|profesor|genelsekreter|oidb|sks|yapi)$/.test(e.id);
      return ["buyuk_guz_acilisi", "buyuk_bahar_senligi", "buyuk_mezuniyet", "buyuk_yokak_denetimi", "buyuk_proje_kazanimi", "buyuk_butce_kesintisi", "buyuk_kar_tatili", "buyuk_topluluk_festivali"].includes(e.id);
    })
    .map((e) => e.id),
);

function firstRepeatTerm(ids: string[], perTerm: number): number | null {
  const seen = new Set<string>();
  for (let i = 0; i < ids.length; i++) {
    if (seen.has(ids[i])) return Math.floor(i / perTerm) + 1;
    seen.add(ids[i]);
  }
  return null;
}

function uniqueCount(ids: string[]): number {
  return new Set(ids).size;
}

function legacyPick(poolEvents: GameEvent[], tick: number, role: RoleId, cooldowns: Record<string, number>, rng: () => number): GameEvent | null {
  const season = (["guz", "bahar", "yaz"] as const)[(tick - 1) % 3];
  const eligible = poolEvents.filter((ev) => {
    const cd = cooldowns[ev.id] ?? 0;
    if (tick < cd) return false;
    if (ev.type === "karar_karti" || ev.type === "senato_gundemi") return ev.seasons.includes(season);
    if (ev.type === "rol_olayi") return ev.role === role;
    return false;
  });
  const roleMatched = eligible.filter((ev) => {
    if (ev.type === "rol_olayi") return ev.role === role;
    if (ev.type === "karar_karti" || ev.type === "senato_gundemi") return (ev.roles as string[]).includes(role);
    return false;
  });
  const pool = roleMatched.length > 0 ? roleMatched : eligible.length > 0 ? eligible : poolEvents.filter((e) => e.type === "karar_karti");
  if (pool.length === 0) return null;
  return pool[Math.floor(rng() * pool.length)];
}

function mulberry32(seed: number): () => number {
  let state = seed >>> 0 || 1;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function simulateLegacy(role: RoleId, games: number, terms: number, perTerm: number) {
  const pool = events.filter((e) => ORIGINAL_IDS.has(e.id));
  const firsts: number[] = [];
  let repeats = 0;
  let unique = 0;
  for (let g = 0; g < games; g++) {
    const rng = mulberry32(1000 + g * 17 + role.length);
    const cooldowns: Record<string, number> = {};
    const shown: string[] = [];
    for (let tick = 1; tick <= terms; tick++) {
      for (let n = 0; n < perTerm; n++) {
        const ev = legacyPick(pool, tick, role, cooldowns, rng);
        if (!ev) continue;
        shown.push(ev.id);
        const cd = ev.type === "senato_gundemi" ? Math.max(3, ev.cooldownTerms) : ev.type === "rol_olayi" ? 3 : Math.max(2, (ev as { cooldownTerms: number }).cooldownTerms);
        cooldowns[ev.id] = tick + cd;
      }
    }
    const fr = firstRepeatTerm(shown, perTerm);
    if (fr) firsts.push(fr);
    const uniq = uniqueCount(shown);
    unique += uniq;
    repeats += shown.length - uniq;
  }
  return {
    firstRepeat: firsts.length ? firsts.reduce((a, b) => a + b, 0) / firsts.length : terms + 1,
    repeats: repeats / games,
    unique: unique / games,
    neverRepeated: (games - firsts.length) / games,
  };
}

function simulateBranch(role: RoleId, games: number, terms: number, perTerm: number) {
  const firsts: number[] = [];
  let repeats = 0;
  let unique = 0;
  for (let g = 0; g < games; g++) {
    const engine = new SimulationEngine();
    engine.sessionOrigin = "shared";
    engine.startNewCampus({
      playerName: "Olcum",
      universityName: "Olcum Universitesi",
      profile: "devlet",
      scenario: "tarihi",
      mode: "free",
      seed: 4000 + g * 13,
      sessionOrigin: "shared",
    });
    engine.setActiveRole(role);
    const shown: string[] = [];
    for (let tick = 1; tick <= terms; tick++) {
      for (let n = 0; n < perTerm; n++) {
        const ev = engine.currentEvent;
        if (!ev) break;
        shown.push(ev.id);
        if (ev.type === "karar_karti") engine.resolveDecisionChoice(ev, ev.choices[0].id);
        else if (ev.type === "senato_gundemi") engine.resolveSenateOption(ev, "oldugu_gibi");
        else if (ev.type === "rol_olayi") {
          let guard = 0;
          while (engine.currentEvent?.id === ev.id && guard++ < 12) {
            const node = ev.nodes[engine.roleDialogueNodeId ?? ev.startNode];
            const choice = node?.choices[0];
            if (!choice) break;
            engine.advanceRoleDialogue(ev, choice.id);
          }
        }
      }
      if (tick < terms) engine.advanceTerm();
    }
    const fr = firstRepeatTerm(shown, perTerm);
    if (fr) firsts.push(fr);
    const uniq = uniqueCount(shown);
    unique += uniq;
    repeats += shown.length - uniq;
  }
  return {
    firstRepeat: firsts.length ? firsts.reduce((a, b) => a + b, 0) / firsts.length : terms + 1,
    repeats: repeats / games,
    unique: unique / games,
    neverRepeated: (games - firsts.length) / games,
  };
}

function simulateCards(legacy: boolean, games: number, cards: number) {
  const firsts: number[] = [];
  let repeats = 0;
  let unique = 0;
  const originalDeck = SWIPE_DECK.filter((c) => !c.id.startsWith("s_"));
  for (let g = 0; g < games; g++) {
    const shown: string[] = [];
    if (legacy) {
      const recent: string[] = [];
      let lastCat: string | null = null;
      let swipeCount = 0;
      const rng = mulberry32(9000 + g);
      for (let i = 0; i < cards; i++) {
        const recentSet = new Set(recent);
        let pool = swipeCount < 2
          ? originalDeck.filter((c) => c.category === "insa" && !c.rescue && !recentSet.has(c.id))
          : originalDeck.filter((c) => !c.rescue && !recentSet.has(c.id));
        if (swipeCount >= 2) {
          const varied = pool.filter((c) => c.category !== lastCat);
          if (varied.length) pool = varied;
        }
        if (!pool.length) pool = originalDeck.filter((c) => !c.rescue);
        const card = pool[Math.floor(rng() * pool.length)];
        shown.push(card.id);
        recent.push(card.id);
        if (recent.length > 6) recent.shift();
        lastCat = card.category;
        swipeCount++;
      }
    } else {
      const engine = new SimulationEngine();
      engine.sessionOrigin = "shared";
      engine.startNewCampus({
        playerName: "Olcum",
        universityName: "Olcum Universitesi",
        profile: "devlet",
        scenario: "tarihi",
        mode: "free",
        seed: 8000 + g,
        sessionOrigin: "shared",
      });
      engine.sessionOrigin = "own";
      for (let i = 0; i < cards; i++) {
        const card = engine.drawSwipeCard();
        shown.push(card.id);
        engine.applySwipeDecision(card, "left");
      }
    }
    const fr = firstRepeatTerm(shown, 3);
    if (fr) firsts.push(fr);
    const uniq = uniqueCount(shown);
    unique += uniq;
    repeats += shown.length - uniq;
  }
  return {
    firstRepeat: firsts.length ? firsts.reduce((a, b) => a + b, 0) / firsts.length : 13,
    repeats: repeats / games,
    unique: unique / games,
    neverRepeated: (games - firsts.length) / games,
  };
}

function testOldSaveLoads(): boolean {
  const engine = new SimulationEngine();
  engine.sessionOrigin = "shared";
  engine.startNewCampus({
    playerName: "Eski",
    universityName: "Eski Kayit Universitesi",
    profile: "devlet",
    scenario: "tarihi",
    seed: 12345,
    sessionOrigin: "shared",
  });
  const payload = engine.exportSavePayload();
  const old = { ...payload } as Record<string, unknown>;
  for (const key of ["eventRules", "eventCds", "eventShows", "eventDecisions", "followUps", "shownThisTerm", "roleEvTerm", "bigShownYear", "lastBig", "chanceCache", "eventRngState", "swipeRecent", "swipeCount", "swipeLastCats", "swipeCardId", "swipeShownTerm", "curEv"]) {
    delete old[key];
  }
  const loader = new SimulationEngine();
  loader.sessionOrigin = "shared";
  const ok = loader.applySavePayload(old as typeof payload);
  return ok && loader.universityName === "Eski Kayit Universitesi" && loader.state.tick === payload.tick;
}

function testReloadKeepsHistory(): boolean {
  const engine = new SimulationEngine();
  engine.sessionOrigin = "own";
  engine.startNewCampus({
    playerName: "Kayit",
    universityName: "Kayit Universitesi",
    profile: "devlet",
    scenario: "tarihi",
    seed: 222,
    sessionOrigin: "own",
  });
  const first = engine.currentEvent;
  if (first?.type === "karar_karti") engine.resolveDecisionChoice(first, first.choices[0].id);
  const saved = engine.exportSavePayload();
  const loader = new SimulationEngine();
  loader.sessionOrigin = "own";
  const ok = loader.applySavePayload(saved);
  return Boolean(ok && saved.eventShows && saved.eventShows.length > 0 && loader.currentEvent?.id === saved.curEv);
}

function testReplayVersioning(): { oldOk: boolean; newOk: boolean } {
  const mk = (rules: 1 | 2) => {
    const engine = new SimulationEngine();
    engine.eventRulesVersion = rules;
    engine.sessionOrigin = "shared";
    engine.startNewCampus({
      playerName: "Sprint",
      universityName: "Sprint Uni",
      profile: "devlet",
      scenario: "tarihi",
      mode: "sprint",
      seed: 777,
      sessionOrigin: "shared",
    });
    engine.placeBuilding("derslik", 0, 0, 0);
    engine.advanceTerm();
    engine.advanceTerm();
    const bundle = engine.exportReplayBundle();
    if (rules === 1) delete bundle.eventRules;
    const result = verifyReplay(bundle);
    return result.verified && result.computedTp === bundle.claimedTp;
  };
  return { oldOk: mk(1), newOk: mk(2) };
}

const roles: RoleId[] = ["rektor", "dekan", "bolum", "profesor", "genelsekreter", "oidb", "sks", "yapi"];
const GAMES = 40;
console.log(JSON.stringify({
  counts: {
    events: events.length,
    originalEvents: ORIGINAL_IDS.size,
    swipe: SWIPE_DECK.length,
    swipeNormal: SWIPE_DECK.filter((c) => !c.rescue).length,
  },
  fullManagement: Object.fromEntries(roles.map((role) => [role, {
    mainLegacy: simulateLegacy(role, GAMES, 12, 3),
    branch: simulateBranch(role, GAMES, 12, 3),
  }])),
  cards: {
    mainLegacy: simulateCards(true, GAMES, 36),
    branch: simulateCards(false, GAMES, 36),
  },
  oldSaveLoads: testOldSaveLoads(),
  reloadKeepsHistory: testReloadKeepsHistory(),
  replay: testReplayVersioning(),
}, null, 2));
