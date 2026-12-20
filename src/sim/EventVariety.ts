/**
 * Event and card variety rules (selection v2).
 * Old sprint replays keep selection v1; new games use these rules.
 */
import type { BuildingId, KpiKey, Kpis, Season } from "../data/schema";
import type { BigCampusEvent, GameEvent, TriggerCondition } from "../data/events.types";
import { swipeCardRole, type SwipeCard, type SwipeCategory } from "./SwipeDeck";
import type { RoleId } from "../data/schema";
import type { SeededRng } from "./prng";

export const EVENT_RULES_V1 = 1;
export const EVENT_RULES_V2 = 2;
export const RECENT_SHOW_WINDOW = 12;
export const SWIPE_RECENT_WINDOW = 12;

export interface EventDecisionRecord {
  id: string;
  choice: string;
  tick: number;
}

export interface FollowUpRule {
  eventId: string;
  choiceIds: string[];
  delayMin: number;
  delayMax: number;
  requiresWonProject?: boolean;
}

export interface QueuedFollowUp {
  id: string;
  dueTick: number;
  fromId: string;
}

export interface EventShowRecord {
  id: string;
  tick: number;
  category: string;
  tone: string;
}

export interface VarietyCampusView {
  tick: number;
  season: Season;
  level: number;
  cash: number;
  kpis: Kpis;
  buildings: { type: BuildingId }[];
  activeSynergies: Record<string, number>;
  activeRole: RoleId;
}

export const FOLLOW_UP_RULES: Record<string, FollowUpRule> = {
  kk41: { eventId: "kk04", choiceIds: ["a", "b", "c"], delayMin: 1, delayMax: 2 },
  kk42: { eventId: "kk02", choiceIds: ["a"], delayMin: 1, delayMax: 2 },
  kk43: { eventId: "kk06", choiceIds: ["a", "b", "c"], delayMin: 1, delayMax: 2 },
  kk44: { eventId: "kk11", choiceIds: ["b"], delayMin: 1, delayMax: 2 },
  kk45: { eventId: "kk13", choiceIds: ["a"], delayMin: 3, delayMax: 3 },
  kk46: { eventId: "kk01", choiceIds: ["a", "b", "c"], delayMin: 1, delayMax: 2 },
  kk47: { eventId: "kk01", choiceIds: ["b", "c"], delayMin: 1, delayMax: 2 },
  kk48: { eventId: "kk03", choiceIds: ["a", "b"], delayMin: 1, delayMax: 2, requiresWonProject: true },
  buyuk_cocuk_universitesi: { eventId: "kk39", choiceIds: ["a", "b"], delayMin: 1, delayMax: 2 },
};

export const TEXT_VARIANTS: Record<string, Record<string, string>> = {
  kk41: {
    a: "The famous artist's manager is asking for an extra fee that was not in the contract.",
    b: "A local group was chosen; students are collecting signatures for a bigger stage next year.",
    c: "The festival stayed small; the council complains that there was no concert this year.",
  },
};

const ANNUAL_BIG_EVENTS = new Set(["buyuk_guz_acilisi", "buyuk_bahar_senligi", "buyuk_mezuniyet"]);

export function eventCategory(ev: GameEvent): string {
  if (ev.type === "karar_karti") return ev.category;
  if (ev.type === "senato_gundemi") return "senato";
  if (ev.type === "rol_olayi") return "rol";
  return ev.category;
}

export function eventTone(ev: GameEvent): string {
  if (ev.type === "karar_karti") return ev.tone ?? "yonetim";
  if (ev.type === "senato_gundemi") return "yonetim";
  if (ev.type === "rol_olayi") return "yonetim";
  return ev.kind;
}

export function eventWeight(ev: GameEvent): number {
  if (ev.type === "karar_karti") return Math.max(1, ev.weight || 1);
  if (ev.type === "senato_gundemi") return 5;
  if (ev.type === "rol_olayi") return 6;
  return 4;
}

export function eventCooldownTerms(ev: GameEvent): number {
  if (ev.type === "karar_karti") return Math.max(3, ev.cooldownTerms || 3);
  if (ev.type === "senato_gundemi") return Math.max(4, ev.cooldownTerms || 4);
  if (ev.type === "rol_olayi") return Math.max(3, ev.cooldownTerms || 2);
  return 3;
}

export function eventMatchesRole(ev: GameEvent, role: RoleId): boolean {
  if (ev.type === "rol_olayi") return ev.role === role;
  if (ev.type === "karar_karti" || ev.type === "senato_gundemi") {
    return (ev.roles as string[]).includes(role);
  }
  return false;
}

export function seasonsOf(ev: GameEvent): Season[] | null {
  if (ev.type === "buyuk_olay") {
    if (ev.season === "her_donem") return null;
    return [ev.season];
  }
  return ev.seasons;
}

export function matchesSeason(ev: GameEvent, season: Season): boolean {
  const seasons = seasonsOf(ev);
  if (!seasons || seasons.length === 0) return true;
  return seasons.includes(season);
}

function kpiSatisfies(kpis: Kpis, bound: Partial<Record<KpiKey, number>> | undefined, mode: "min" | "max"): boolean {
  if (!bound) return true;
  for (const [key, raw] of Object.entries(bound)) {
    if (typeof raw !== "number") continue;
    const value = kpis[key as KpiKey];
    if (mode === "min" && value < raw) return false;
    if (mode === "max" && value > raw) return false;
  }
  return true;
}

export function triggerSatisfied(
  trigger: TriggerCondition | undefined,
  campus: VarietyCampusView,
  historyIds: Set<string>,
  opts?: { ignoreChance?: boolean; ignoreAfterEvent?: boolean; ignorePhase?: boolean },
): boolean {
  if (!trigger) return true;
  if (trigger.season && trigger.season !== "her_donem" && trigger.season !== campus.season) return false;
  if (trigger.seasons && trigger.seasons.length > 0 && !trigger.seasons.includes(campus.season)) return false;
  if (!opts?.ignorePhase && trigger.phase && trigger.phase !== "donem_basi") {
    // Intra-term phases are not tracked; treat later phases as season-gated only.
  }
  if (typeof trigger.termMin === "number" && campus.tick < trigger.termMin) return false;
  if (typeof trigger.minLevel === "number" && campus.level < trigger.minLevel) return false;
  if (typeof trigger.cashBelow === "number" && !(campus.cash < trigger.cashBelow)) return false;
  if (typeof trigger.cashAbove === "number" && !(campus.cash > trigger.cashAbove)) return false;
  if (!kpiSatisfies(campus.kpis, trigger.kpiMin, "min")) return false;
  if (!kpiSatisfies(campus.kpis, trigger.kpiMax, "max")) return false;
  if (trigger.buildings) {
    for (const [building, need] of Object.entries(trigger.buildings)) {
      if (typeof need !== "number") continue;
      const count = campus.buildings.filter((b) => b.type === building).length;
      if (count < need) return false;
    }
  }
  if (trigger.requiresSynergy && !(campus.activeSynergies[trigger.requiresSynergy] > 0)) return false;
  if (trigger.roleActive && trigger.roleActive !== campus.activeRole) return false;
  if (!opts?.ignoreAfterEvent && trigger.afterEvent && !historyIds.has(trigger.afterEvent)) return false;
  return true;
}

export function applyTextVariant(ev: GameEvent, decisions: EventDecisionRecord[]): GameEvent {
  if (ev.type !== "karar_karti") return ev;
  const variants = TEXT_VARIANTS[ev.id];
  if (!variants) return ev;
  const rule = FOLLOW_UP_RULES[ev.id];
  const sourceId = rule?.eventId ?? ev.trigger.afterEvent;
  if (!sourceId) return ev;
  const prior = [...decisions].reverse().find((d) => d.id === sourceId);
  const variant = prior ? variants[prior.choice] : undefined;
  if (!variant) return ev;
  return { ...ev, situation: variant + " " + ev.situation };
}

export function queueFollowUpsForDecision(
  sourceId: string,
  choiceId: string,
  tick: number,
  rng: SeededRng,
  alreadyQueued: Set<string>,
  resolvedIds: Set<string>,
): QueuedFollowUp[] {
  const queued: QueuedFollowUp[] = [];
  for (const [followId, rule] of Object.entries(FOLLOW_UP_RULES)) {
    if (rule.eventId !== sourceId) continue;
    if (!rule.choiceIds.includes(choiceId)) continue;
    if (alreadyQueued.has(followId) || resolvedIds.has(followId)) continue;
    const span = Math.max(0, rule.delayMax - rule.delayMin);
    const delay = rule.delayMin + (span > 0 ? rng.nextInt(span + 1) : 0);
    queued.push({ id: followId, dueTick: tick + delay, fromId: sourceId });
  }
  return queued;
}

function lastSeenTick(id: string, shows: EventShowRecord[]): number {
  for (let i = shows.length - 1; i >= 0; i--) {
    if (shows[i].id === id) return shows[i].tick;
  }
  return -1;
}

function timesSeen(id: string, shows: EventShowRecord[]): number {
  let n = 0;
  for (const s of shows) if (s.id === id) n++;
  return n;
}

export function weightedPick<T>(items: T[], weightOf: (item: T) => number, rng: SeededRng): T | null {
  if (items.length === 0) return null;
  let total = 0;
  const weights = items.map((item) => {
    const w = Math.max(0.01, weightOf(item));
    total += w;
    return w;
  });
  let roll = rng.next() * total;
  for (let i = 0; i < items.length; i++) {
    roll -= weights[i];
    if (roll <= 0) return items[i];
  }
  return items[items.length - 1];
}

export interface PickEventContext {
  events: GameEvent[];
  campus: VarietyCampusView;
  preferRole?: RoleId;
  cooldowns: Record<string, number>;
  shows: EventShowRecord[];
  shownThisTerm: Set<string>;
  decisions: EventDecisionRecord[];
  historyIds: Set<string>;
  followUps: QueuedFollowUp[];
  roleEventsThisTerm: number;
  chanceCache: Record<string, boolean>;
  rng: SeededRng;
}

export function pickVariedEvent(ctx: PickEventContext): GameEvent | null {
  const role = ctx.preferRole ?? ctx.campus.activeRole;
  const lastTwo = ctx.shows.slice(-2);

  const dueFollow = ctx.followUps.find((q) => q.dueTick <= ctx.campus.tick);
  if (dueFollow && ctx.rng.next() < 0.8) {
    const followEv = ctx.events.find((e) => e.id === dueFollow.id);
    if (followEv && followEv.type !== "buyuk_olay" && !ctx.shownThisTerm.has(followEv.id)) {
      if (matchesSeason(followEv, ctx.campus.season) && triggerSatisfied(baseTrigger(followEv), ctx.campus, ctx.historyIds, { ignoreAfterEvent: true, ignoreChance: true })) {
        return applyTextVariant(followEv, ctx.decisions);
      }
    }
  }

  const baseEligible = ctx.events.filter((ev) => {
    if (ev.type === "buyuk_olay") return false;
    if (ctx.shownThisTerm.has(ev.id)) return false;
    if ((ctx.cooldowns[ev.id] ?? 0) > ctx.campus.tick) return false;
    if (!matchesSeason(ev, ctx.campus.season)) return false;
    if (ev.type === "rol_olayi") {
      if (ev.role !== role) return false;
      if (ctx.roleEventsThisTerm >= 1) return false;
    }
    const trigger = baseTrigger(ev);
    if (!triggerSatisfied(trigger, ctx.campus, ctx.historyIds)) return false;
    if (FOLLOW_UP_RULES[ev.id] && !ctx.followUps.some((q) => q.id === ev.id && q.dueTick <= ctx.campus.tick)) {
      return false;
    }
    if (typeof trigger?.chance === "number") {
      const cached = ctx.chanceCache[ev.id];
      const passed = cached ?? ctx.rng.next() < trigger.chance;
      ctx.chanceCache[ev.id] = passed;
      if (!passed) return false;
    }
    return true;
  });

  const window = Math.min(RECENT_SHOW_WINDOW, Math.max(0, Math.floor(baseEligible.length / 2)));
  const recentWindow = new Set(ctx.shows.slice(-window).map((s) => s.id));

  const filterRecent = (pool: GameEvent[]) => pool.filter((ev) => !recentWindow.has(ev.id));
  const filterTone = (pool: GameEvent[]) => {
    if (lastTwo.length === 0) return pool;
    const cats = new Set(lastTwo.map((s) => s.category));
    const tones = new Set(lastTwo.map((s) => s.tone));
    const varied = pool.filter((ev) => !cats.has(eventCategory(ev)) && !tones.has(eventTone(ev)));
    return varied.length > 0 ? varied : pool;
  };

  let pool = filterTone(filterRecent(baseEligible));
  if (pool.length === 0) pool = filterRecent(baseEligible);
  if (pool.length === 0) pool = baseEligible;

  if (pool.length === 0) {
    const fallback = ctx.events
      .filter((ev) => ev.type !== "buyuk_olay" && !ctx.shownThisTerm.has(ev.id) && matchesSeason(ev, ctx.campus.season))
      .filter((ev) => ev.type !== "rol_olayi" || ev.role === role)
      .sort((a, b) => lastSeenTick(a.id, ctx.shows) - lastSeenTick(b.id, ctx.shows));
    if (fallback.length === 0) return null;
    const oldestTick = lastSeenTick(fallback[0].id, ctx.shows);
    const oldest = fallback.filter((ev) => lastSeenTick(ev.id, ctx.shows) === oldestTick);
    return applyTextVariant(oldest[0], ctx.decisions);
  }

  const chosen = weightedPick(pool, (ev) => {
    let w = eventWeight(ev);
    if (eventMatchesRole(ev, role)) w *= 1.5;
    const seen = timesSeen(ev.id, ctx.shows);
    if (seen > 0) w /= 1 + seen;
    if (dueFollow && ev.id === dueFollow.id) w *= 4;
    return w;
  }, ctx.rng);

  return chosen ? applyTextVariant(chosen, ctx.decisions) : null;
}

function baseTrigger(ev: GameEvent): TriggerCondition | undefined {
  if (ev.type === "karar_karti" || ev.type === "rol_olayi" || ev.type === "buyuk_olay") return ev.trigger;
  return undefined;
}

export function pickBigCampusEvents(
  events: GameEvent[],
  campus: VarietyCampusView,
  historyIds: Set<string>,
  shownThisTerm: Set<string>,
  shownThisYear: Set<string>,
  followUps: QueuedFollowUp[],
  chanceCache: Record<string, boolean>,
  rng: SeededRng,
  maxCount: number,
): BigCampusEvent[] {
  const picked: BigCampusEvent[] = [];
  const candidates = events.filter((ev): ev is BigCampusEvent => ev.type === "buyuk_olay");
  for (const ev of candidates) {
    if (picked.length >= maxCount) break;
    if (shownThisTerm.has(ev.id)) continue;
    if (ANNUAL_BIG_EVENTS.has(ev.id) && shownThisYear.has(ev.id)) continue;
    if (!matchesSeason(ev, campus.season)) continue;
    const follow = FOLLOW_UP_RULES[ev.id];
    if (follow) {
      const queued = followUps.find((q) => q.id === ev.id && q.dueTick <= campus.tick);
      if (!queued) continue;
    }
    if (!triggerSatisfied(ev.trigger, campus, historyIds, { ignorePhase: true })) continue;
    if (typeof ev.trigger.chance === "number") {
      const cached = chanceCache[ev.id];
      const passed = cached ?? rng.next() < ev.trigger.chance;
      chanceCache[ev.id] = passed;
      if (!passed) continue;
    }
    picked.push(ev);
  }
  return picked;
}

export function visualKindForBigEvent(ev: BigCampusEvent): "graduation" | "festival" | "bell" | "crisis" {
  if (ev.id === "buyuk_mezuniyet" || ev.kind === "kutlama" && ev.id.includes("mezun")) return "graduation";
  if (ev.kind === "kutlama" || ev.kind === "etkinlik" || ev.kind === "firsat") return "festival";
  if (ev.kind === "kriz" || ev.kind === "hava") return "crisis";
  return "bell";
}

export interface SwipePickContext {
  deck: SwipeCard[];
  cash: number;
  swipeCount: number;
  recent: string[];
  lastCategories: SwipeCategory[];
  shownThisTerm: Set<string>;
  rng: SeededRng;
  lastRole?: RoleId | null;
}

function cardsOfOtherTitle(pool: SwipeCard[], lastRole: RoleId | null | undefined): SwipeCard[] {
  if (!lastRole || pool.length === 0) return pool;
  return pool.filter((c) => swipeCardRole(c) !== lastRole);
}

/**
 * Next Card Mode card.
 * Rescue is exempt: while cash is under 12 the Strategy rescue card is drawn every time,
 * even if the previous card was also Strategy.
 * Otherwise the previous card's title is excluded. If that leaves no card, constraints
 * are dropped in this order: category variety, recent-card window, cards already shown
 * this term, and only then the same title. A repeated card is preferred over nothing,
 * but a different card of the same title is preferred over repeating the same card.
 */
export function pickVariedSwipeCard(ctx: SwipePickContext): SwipeCard {
  if (ctx.cash < 12) {
    const rescue = ctx.deck.find((c) => c.rescue);
    if (rescue) return rescue;
  }

  const normal = ctx.deck.filter((c) => !c.rescue);
  const window = Math.min(SWIPE_RECENT_WINDOW, Math.max(3, Math.floor(normal.length / 2)));
  const recent = new Set(ctx.recent.slice(-window));
  const lastTwo = ctx.lastCategories.slice(-2);
  const stages: SwipeCard[][] = [];

  if (ctx.swipeCount < 2) {
    const opening = normal.filter((c) => c.category === "insa");
    const fresh = opening.filter((c) => !ctx.recent.includes(c.id) && !ctx.shownThisTerm.has(c.id));
    stages.push(fresh.length > 0 ? fresh : opening.filter((c) => !ctx.shownThisTerm.has(c.id)));
    stages.push(opening);
    stages.push(normal.filter((c) => !ctx.shownThisTerm.has(c.id)));
    stages.push(normal);
  } else {
    const unseen = normal.filter((c) => !recent.has(c.id) && !ctx.shownThisTerm.has(c.id));
    const varied = lastTwo.length > 0 ? unseen.filter((c) => !lastTwo.includes(c.category)) : unseen;
    // Keep the current first choice when it already has a card, so ordinary draws stay stable.
    stages.push(varied.length > 0 ? varied : unseen);
    stages.push(unseen);
    stages.push(normal.filter((c) => !ctx.shownThisTerm.has(c.id)));
    stages.push(normal);
  }

  for (const stage of stages) {
    const rotated = cardsOfOtherTitle(stage, ctx.lastRole);
    if (rotated.length > 0) return rotated[ctx.rng.nextInt(rotated.length)] ?? rotated[0];
  }

  const lastId = ctx.recent[ctx.recent.length - 1];
  const notSameCard = normal.filter((c) => c.id !== lastId);
  const fallback = notSameCard.length > 0 ? notSameCard : normal;
  return fallback[ctx.rng.nextInt(fallback.length)] ?? normal[0];
}

export function rememberShow(shows: EventShowRecord[], ev: GameEvent, tick: number, cap = 48): EventShowRecord[] {
  const next = [...shows, { id: ev.id, tick, category: eventCategory(ev), tone: eventTone(ev) }];
  return next.length > cap ? next.slice(-cap) : next;
}
