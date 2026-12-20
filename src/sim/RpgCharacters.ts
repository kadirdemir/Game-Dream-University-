// Kademe 4 — Named RPG academic and administrative roster (10 roles × 2 candidates = 20 characters)
import type { KpiKey, RoleId } from "../data/schema";

export type WeatherKind = "acik" | "bulutlu" | "yagmurlu";

export interface RpgCharacter {
  id: string;
  roleId: RoleId;
  name: string;
  title: string;
  specialty: string;
  avatarColor: string;
  initials: string;
  traitName: string;
  traitDesc: string;
  /** Modest, anti-exploit balanced passive perks */
  perk: {
    kpiBonus?: Partial<Record<KpiKey, number>>;
    buildDiscountPct?: number; // e.g. 0.08 = -8% building cost
    kpBonusPct?: number; // e.g. 0.1 = +10% KP on role actions
    crisisShieldPct?: number; // e.g. 0.25 = -25% negative KPI/cash penalty
  };
}

export const RPG_CHARACTERS: readonly RpgCharacter[] = [
  // 1. Rector
  {
    id: "char_rektor_selin",
    roleId: "rektor",
    name: "Candidate A",
    title: "Strategic Rector",
    specialty: "Strategic Management & Internationalization",
    avatarColor: "#1d4ed8",
    initials: "CA",
    traitName: "Strategic Planner",
    traitDesc: "Rector actions: +1 AI · +10% KP",
    perk: { kpiBonus: { AI: 1 }, kpBonusPct: 0.1 },
  },
  {
    id: "char_rektor_murat",
    roleId: "rektor",
    name: "Candidate B",
    title: "Crisis & Finance Rector",
    specialty: "Public Finance & Institutional Resilience",
    avatarColor: "#0f766e",
    initials: "CB",
    traitName: "Crisis Manager",
    traitDesc: "Rector actions: +1 MS · Crisis penalties −25%",
    perk: { kpiBonus: { MS: 1 }, crisisShieldPct: 0.25 },
  },
  // 2. Dean
  {
    id: "char_dekan_kerem",
    roleId: "dekan",
    name: "Candidate A",
    title: "Accreditation Architect",
    specialty: "Engineering & Quality Assurance",
    avatarColor: "#7c3aed",
    initials: "CA",
    traitName: "Quality Pioneer",
    traitDesc: "Dean actions: +1 AK · +10% KP",
    perk: { kpiBonus: { AK: 1 }, kpBonusPct: 0.1 },
  },
  {
    id: "char_dekan_elif",
    roleId: "dekan",
    name: "Candidate B",
    title: "Interdisciplinary Dean",
    specialty: "Social Sciences & Curriculum Innovation",
    avatarColor: "#be185d",
    initials: "CB",
    traitName: "Academic Alignment",
    traitDesc: "Dean actions: +1 PM & +1 OM",
    perk: { kpiBonus: { PM: 1, OM: 1 } },
  },
  // 3. Professor
  {
    id: "char_prof_zeynep",
    roleId: "profesor",
    name: "Candidate A",
    title: "R&D Pioneer",
    specialty: "Artificial Intelligence & Q1 Publication Strategy",
    avatarColor: "#0284c7",
    initials: "CA",
    traitName: "R&D Pioneer",
    traitDesc: "Research actions: +1 AC & +1 AK",
    perk: { kpiBonus: { AC: 1, AK: 1 } },
  },
  {
    id: "char_prof_hakan",
    roleId: "profesor",
    name: "Candidate B",
    title: "Project Coordinator",
    specialty: "National Science & EU Horizon Funds",
    avatarColor: "#0369a1",
    initials: "CB",
    traitName: "Fast Project",
    traitDesc: "Project actions: +1 AI · +12% KP",
    perk: { kpiBonus: { AI: 1 }, kpBonusPct: 0.12 },
  },
  // 4. Secretary
  {
    id: "char_gs_aylin",
    roleId: "genelsekreter",
    name: "Candidate A",
    title: "Administrative Coordinator",
    specialty: "Institutional Governance & Records Systems",
    avatarColor: "#475569",
    initials: "CA",
    traitName: "Process Craft",
    traitDesc: "Admin actions: +1 PM · +10% KP",
    perk: { kpiBonus: { PM: 1 }, kpBonusPct: 0.1 },
  },
  {
    id: "char_gs_tamer",
    roleId: "genelsekreter",
    name: "Candidate B",
    title: "Process Unblocker",
    specialty: "Procurement & Tender Optimization",
    avatarColor: "#334155",
    initials: "CB",
    traitName: "Budget Discipline",
    traitDesc: "While this role is active, building cost −6%",
    perk: { buildDiscountPct: 0.06, kpiBonus: { MS: 1 } },
  },
  // 5. Student Life
  {
    id: "char_sks_deniz",
    roleId: "sks",
    name: "Candidate A",
    title: "Campus Life Lead",
    specialty: "Student Clubs & Dining",
    avatarColor: "#059669",
    initials: "CA",
    traitName: "Student Friendly",
    traitDesc: "Student Life actions: +1 OM · +10% KP",
    perk: { kpiBonus: { OM: 1 }, kpBonusPct: 0.1 },
  },
  {
    id: "char_sks_emre",
    roleId: "sks",
    name: "Candidate B",
    title: "Sports & Festival Director",
    specialty: "Social Facilities & Scholarship Management",
    avatarColor: "#16a34a",
    initials: "CB",
    traitName: "Lively Campus",
    traitDesc: "Student Life actions: +1 OM & +1 AI",
    perk: { kpiBonus: { OM: 1, AI: 1 } },
  },
  // 6. Department Head
  {
    id: "char_bolum_canan",
    roleId: "bolum",
    name: "Candidate A",
    title: "Department Head",
    specialty: "Teaching-Load Balance & Accreditation",
    avatarColor: "#9333ea",
    initials: "CA",
    traitName: "Balanced Curriculum",
    traitDesc: "Department actions: +1 AK & +1 PM",
    perk: { kpiBonus: { AK: 1, PM: 1 } },
  },
  {
    id: "char_bolum_burak",
    roleId: "bolum",
    name: "Candidate B",
    title: "Innovative Department Head",
    specialty: "Laboratories & Applied Teaching",
    avatarColor: "#6d28d9",
    initials: "CB",
    traitName: "Applied Lead",
    traitDesc: "Department actions: +1 AC · +10% KP",
    perk: { kpiBonus: { AC: 1 }, kpBonusPct: 0.1 },
  },
  // 7. Student Affairs
  {
    id: "char_oidb_melis",
    roleId: "oidb",
    name: "Candidate A",
    title: "Student Affairs Director",
    specialty: "Academic Calendar & Bologna ECTS",
    avatarColor: "#0d9488",
    initials: "CA",
    traitName: "Perfect Calendar",
    traitDesc: "Student Affairs actions: +1 OM · +10% KP",
    perk: { kpiBonus: { OM: 1 }, kpBonusPct: 0.1 },
  },
  {
    id: "char_oidb_onur",
    roleId: "oidb",
    name: "Candidate B",
    title: "International Records Specialist",
    specialty: "Erasmus+ & International Mobility",
    avatarColor: "#0f766e",
    initials: "CB",
    traitName: "Global Bridge",
    traitDesc: "Student Affairs actions: +1 AI",
    perk: { kpiBonus: { AI: 1 } },
  },
  // 8. Strategy
  {
    id: "char_strat_serkan",
    roleId: "strateji",
    name: "Candidate A",
    title: "Strategy & Budget Lead",
    specialty: "Fiscal Sustainability & Transparency",
    avatarColor: "#b45309",
    initials: "CA",
    traitName: "Budget Discipline",
    traitDesc: "While this role is active, building cost −8%",
    perk: { buildDiscountPct: 0.08, kpiBonus: { MS: 1 } },
  },
  {
    id: "char_strat_neslihan",
    roleId: "strateji",
    name: "Candidate B",
    title: "Performance Analyst",
    specialty: "KPI Monitoring & Risk Management",
    avatarColor: "#d97706",
    initials: "CB",
    traitName: "Crisis Shield",
    traitDesc: "Crisis penalties −20% · +10% KP",
    perk: { crisisShieldPct: 0.2, kpBonusPct: 0.1 },
  },
  // 9. Facilities
  {
    id: "char_yapi_kemal",
    roleId: "yapi",
    name: "Candidate A",
    title: "Lead Architect",
    specialty: "Green Campus & Infrastructure",
    avatarColor: "#b91c1c",
    initials: "CA",
    traitName: "Fast Site",
    traitDesc: "While this role is active, building cost −8%",
    perk: { buildDiscountPct: 0.08, kpiBonus: { OM: 1 } },
  },
  {
    id: "char_yapi_seda",
    roleId: "yapi",
    name: "Candidate B",
    title: "Sustainability Specialist",
    specialty: "Energy Efficiency & Accessibility",
    avatarColor: "#dc2626",
    initials: "CB",
    traitName: "Green Design",
    traitDesc: "Facilities actions: +1 PM & +1 OM",
    perk: { kpiBonus: { PM: 1, OM: 1 } },
  },
  // 10. Student Representative
  {
    id: "char_ogr_arda",
    roleId: "ogrenci",
    name: "Candidate A",
    title: "Student Council Chair",
    specialty: "Participatory Senate & Social Events",
    avatarColor: "#ea580c",
    initials: "CA",
    traitName: "Student Voice",
    traitDesc: "Student actions: +1 OM · +10% KP",
    perk: { kpiBonus: { OM: 1 }, kpBonusPct: 0.1 },
  },
  {
    id: "char_ogr_defne",
    roleId: "ogrenci",
    name: "Candidate B",
    title: "Club Coordinator",
    specialty: "Entrepreneurship & Peer Mentoring",
    avatarColor: "#f97316",
    initials: "CB",
    traitName: "Entrepreneurial Spirit",
    traitDesc: "Student actions: +1 AI & +1 OM",
    perk: { kpiBonus: { AI: 1, OM: 1 } },
  },
];

export const VALID_CHARACTER_IDS = new Set<string>(RPG_CHARACTERS.map((c) => c.id));

export function getCharactersForRole(roleId: RoleId): RpgCharacter[] {
  return RPG_CHARACTERS.filter((c) => c.roleId === roleId);
}

export function getCharacterById(charId: string): RpgCharacter | undefined {
  return RPG_CHARACTERS.find((c) => c.id === charId);
}

export function getDefaultCharacterForRole(roleId: RoleId): RpgCharacter {
  return RPG_CHARACTERS.find((c) => c.roleId === roleId) ?? RPG_CHARACTERS[0];
}

export function characterLevelFromXp(xp: number): number {
  const safe = Math.max(0, Math.floor(xp));
  let lvl = 1;
  while (lvl < 10 && safe >= lvl * lvl * 20) lvl++;
  return lvl;
}
