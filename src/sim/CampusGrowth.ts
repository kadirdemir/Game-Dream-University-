import type { BuildingId } from "../data/schema";

/**
 * Age of Empires style campus growth.
 * The university kademe (1..5) is the "age". A new campus starts in Kademe 1 with only the
 * Rektörlük on a small plot. Advancing a kademe needs development conditions (students,
 * prestige = Akademik İtibar AI, buildings, and the average of the other core indicators)
 * and unlocks new building types, upgrades and more land (AIDA lots).
 *
 * AIDA lots, 4 columns (x) x 3 rows (z), engine grid -8..7:
 *   row z=-11: 6 Yurt | 10 Akad. Ofis | 4 Arş. Lab | 11 Proje Merk.
 *   row z=  0: 1 Kütüphane | 0 Rektörlük | 9 Park | 2 YZ Merk.
 *   row z=+11: 8 Kulüp | 5 Kafeterya | 3 Derslik | 7 Bilg. Lab.
 */

export type Kademe = 1 | 2 | 3 | 4 | 5;

export interface LotRect { id: number; x0: number; x1: number; z0: number; z1: number }

const COL_RANGE: [number, number][] = [[-8, -5], [-4, -1], [0, 3], [4, 7]];
const ROW_RANGE: [number, number][] = [[-8, -3], [-2, 2], [3, 7]];
// lot id -> [col, row]
const LOT_CR: Record<number, [number, number]> = {
  6: [0, 0], 10: [1, 0], 4: [2, 0], 11: [3, 0],
  1: [0, 1], 0: [1, 1], 9: [2, 1], 2: [3, 1],
  8: [0, 2], 5: [1, 2], 3: [2, 2], 7: [3, 2],
};

export const LOT_RECTS: LotRect[] = Object.keys(LOT_CR).map(Number).sort((a, b) => a - b).map((id) => {
  const [c, r] = LOT_CR[id];
  return { id, x0: COL_RANGE[c][0], x1: COL_RANGE[c][1], z0: ROW_RANGE[r][0], z1: ROW_RANGE[r][1] };
});

/** Lot that contains an engine cell, or null. */
export function lotIdAtCell(x: number, z: number): number | null {
  for (const l of LOT_RECTS) if (x >= l.x0 && x <= l.x1 && z >= l.z0 && z <= l.z1) return l.id;
  return null;
}

export const REKTORLUK_LOT = 0;

export interface AgeDef {
  level: Kademe;
  name: string;
  /** Lots added to the unlocked land when this age is reached. */
  newLots: number[];
  /** Building types that become buildable in this age. */
  newTypes: BuildingId[];
  upgrades: string[];
}

export const AGES: AgeDef[] = [
  { level: 1, name: "Founding Age", newLots: [0, 9, 3, 5], newTypes: ["derslik", "kafe", "avlu"], upgrades: ["2 role slots"] },
  { level: 2, name: "Growth Age", newLots: [1, 10, 4], newTypes: ["kutuphane", "laboratuvar", "kule"], upgrades: ["3rd role slot", "Admin building card"] },
  { level: 3, name: "Campus Age", newLots: [6, 8], newTypes: ["yurt"], upgrades: ["4th role slot", "Effect multiplier increases"] },
  { level: 4, name: "Research Age", newLots: [2, 7], newTypes: ["spor"], upgrades: ["5th role slot"] },
  { level: 5, name: "Prestige Age", newLots: [11], newTypes: ["amfi"], upgrades: ["Entire island open", "Highest effect multiplier"] },
];

export interface AgeRequirement {
  to: Kademe;
  students: number;
  prestige: number; // AI
  buildings: number;
  avgKpi: number; // (AI + AK + AC + OM) / 4
}

/** Conditions to advance INTO each kademe. All four must be met. */
export const AGE_REQUIREMENTS: AgeRequirement[] = [
  { to: 2, students: 1300, prestige: 42, buildings: 4, avgKpi: 42 },
  { to: 3, students: 1900, prestige: 50, buildings: 7, avgKpi: 48 },
  { to: 4, students: 2400, prestige: 56, buildings: 10, avgKpi: 55 },
  { to: 5, students: 2800, prestige: 62, buildings: 13, avgKpi: 62 },
];

export function lotsForAge(age: number): Set<number> {
  const s = new Set<number>();
  for (const a of AGES) if (a.level <= age) for (const l of a.newLots) s.add(l);
  return s;
}

export function typesForAge(age: number): Set<BuildingId> {
  const s = new Set<BuildingId>();
  for (const a of AGES) if (a.level <= age) for (const t of a.newTypes) s.add(t);
  return s;
}

export function unlockAgeOfLot(lotId: number): Kademe {
  for (const a of AGES) if (a.newLots.includes(lotId)) return a.level;
  return 5;
}

export function unlockAgeOfType(t: BuildingId): Kademe {
  for (const a of AGES) if (a.newTypes.includes(t)) return a.level;
  return 1;
}

export const TYPE_TR: Record<BuildingId, string> = {
  derslik: "Classroom", laboratuvar: "Laboratory", kutuphane: "Library", yurt: "Dormitory", kafe: "Cafe / Dining Hall",
  kule: "Admin Building", avlu: "Courtyard / Plaza", amfi: "Amphitheater", spor: "Sports / Social Center",
};

export function ageName(level: number): string {
  return AGES.find((a) => a.level === level)?.name ?? "Founding Age";
}

export interface AgeAdvanceInfo {
  from: Kademe;
  to: Kademe;
  name: string;
  newLots: number[];
  newTypes: BuildingId[];
  upgrades: string[];
}

export const LOT_SHORT_TR: Record<number, string> = {
  0: "Rectorate", 1: "Library", 2: "AI Center", 3: "Classroom", 4: "Res. Lab", 5: "Cafeteria",
  6: "Dormitory", 7: "Comp. Lab", 8: "Club", 9: "Park", 10: "Faculty Office", 11: "Project Center",
};
