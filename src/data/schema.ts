// hayalindeki-universite/src/sim/schema.ts
export type ProfileId = 'devlet' | 'vakif';
export type Season = 'guz' | 'bahar' | 'yaz';
export type BuildSpeed = 'yavas' | 'normal' | 'hizli';
export type BuildingId = 'derslik' | 'laboratuvar' | 'kutuphane' | 'yurt' | 'kafe' | 'kule' | 'avlu' | 'amfi' | 'spor';
export type KpiKey = 'MS' | 'AI' | 'AK' | 'AC' | 'OM' | 'PM';
export type RoleId = 'rektor' | 'dekan' | 'bolum' | 'profesor' | 'ogrenci' | 'genelsekreter' | 'oidb' | 'sks' | 'strateji' | 'yapi';
export type Kpis = Record<KpiKey, number>; // her biri 0..100

export interface BuildingInstance { uid: string; type: BuildingId; x: number; z: number; builtAtTick: number }
export interface ConstructionJob { type: BuildingId; x: number; z: number; finishTick: number; cost: number }

export interface GameState {
  version: 1;
  profile: ProfileId;
  tick: number;            // 1'den başlar; season = ['guz','bahar','yaz'][(tick-1) % 3]
  year: number;            // Math.floor((tick-1)/3) + 1
  level: 1 | 2 | 3 | 4 | 5;
  activeRole: RoleId;
  quota: number;
  enrolled: number;
  faculty: number;
  adminStaff: number;
  cash: number;            // MB
  treasury: number;        // Mütevelli sermayesi (vakıf), MB
  rdShare: number;         // 0..0.25
  bursShare: number;       // 0..0.50
  buildSpeed: BuildSpeed;
  kpis: Kpis;
  capacityScore: number;   // 7. gösterge: Öğrenci / Akademisyen Kapasitesi
  buildings: BuildingInstance[];
  constructionQueue: ConstructionJob[];
  activeSynergies: Record<string, number>;
  consecutiveDeficit: number;
  negativeCashTerms: number;
  supervision: boolean;
  lastRescueTick: number;
  hiringFreezeUntilTick: number;
  roleProgress: Partial<Record<RoleId, { completedGoals: string[]; points: number }>>;
  log: { tick: number; text: string }[];
}

export interface BuildingDef {
  id: BuildingId; name: string;
  cost: number;            // MB
  upkeep: number;          // MB / dönem
  studentCap: number; dormCap: number; facultyCap: number;
  footprint: [number, number];
  buildableBy: RoleId[];
}

export interface SynergyRule {
  id: string; name: string;
  requires: [BuildingId, BuildingId];
  adjacency: 'orthogonal' | 'radius1';
  maxActive: number;
  incomeMultipliers: Partial<Record<'project' | 'sks' | 'industry', number>>;
  kpiBonus: Partial<Kpis>;  // hedef değere eklenir
}

export interface RoleConfig {
  id: RoleId; name: string;
  group: 'akademik' | 'idari' | 'ogrenci';
  optional?: boolean;
  canBuild: BuildingId[];
  canRequest: BuildingId[];
  actions: { id: string; label: string; period: 'anlik' | 'donemlik' | 'yillik'; cooldownTerms: number }[];
  approvals: string[];
  goals: { id: string; label: string; kpi?: KpiKey | 'KAP'; target?: number; reward: number }[];
  affects: (KpiKey | 'KAP')[];
  aiPolicy: 'balancedGrowth' | 'facultyBalance' | 'scheduleBalance' | 'researchSeeking' | 'studentVoice' | 'processCoordinator' | 'enrollmentBalance' | 'campusLife' | 'fiscalWatch' | 'campusPlanner';
}

export interface TermBalanceConstants {
  inflationPerYear: number;
  summer: Record<string, number>;
  crisis: { debtLimitTerms: number; supervisionTerms: number; bankruptcyTerms: number; bankruptcyCashFactor: number; supervisionPenalty: number };
  kpiAlpha: Kpis;
  ratioWarn: number; ratioCrisis: number; idealLoad: number;
  profiles: Record<ProfileId, Record<string, unknown>>;
}

export const BUILDING_DEFS: Record<BuildingId, BuildingDef> = {
  derslik:     { id: 'derslik', name: 'Classroom', cost: 12, upkeep: 0.5, studentCap: 600, dormCap: 0, facultyCap: 20, footprint: [2, 2], buildableBy: ['rektor', 'yapi'] },
  laboratuvar: { id: 'laboratuvar', name: 'Laboratory', cost: 18, upkeep: 1.0, studentCap: 120, dormCap: 0, facultyCap: 10, footprint: [2, 2], buildableBy: ['rektor', 'yapi'] },
  kutuphane:   { id: 'kutuphane', name: 'Library', cost: 20, upkeep: 0.8, studentCap: 300, dormCap: 0, facultyCap: 0, footprint: [3, 2], buildableBy: ['rektor', 'yapi'] },
  yurt:        { id: 'yurt', name: 'Dormitory', cost: 25, upkeep: 1.2, studentCap: 0, dormCap: 600, facultyCap: 0, footprint: [2, 3], buildableBy: ['rektor', 'yapi'] },
  kafe:        { id: 'kafe', name: 'Cafe / Dining Hall', cost: 8, upkeep: 0.4, studentCap: 400, dormCap: 0, facultyCap: 0, footprint: [2, 1], buildableBy: ['rektor', 'yapi'] },
  kule:        { id: 'kule', name: 'Tower / Admin Building', cost: 15, upkeep: 0.6, studentCap: 0, dormCap: 0, facultyCap: 40, footprint: [1, 1], buildableBy: ['rektor', 'yapi'] },
  avlu:        { id: 'avlu', name: 'Courtyard / Plaza', cost: 3, upkeep: 0.1, studentCap: 800, dormCap: 0, facultyCap: 0, footprint: [2, 2], buildableBy: ['rektor', 'yapi'] },
  amfi:        { id: 'amfi', name: 'Amphitheater', cost: 14, upkeep: 0.6, studentCap: 500, dormCap: 0, facultyCap: 0, footprint: [2, 2], buildableBy: ['rektor', 'yapi'] },
  spor:        { id: 'spor', name: 'Sports / Social Center', cost: 16, upkeep: 0.9, studentCap: 300, dormCap: 0, facultyCap: 0, footprint: [3, 2], buildableBy: ['rektor', 'yapi'] },
};

export const SYNERGY_RULES: SynergyRule[] = [
  { id: 'saatKulesi', name: 'Clock Tower / Rectorate', requires: ['derslik', 'kule'], adjacency: 'orthogonal', maxActive: 3, incomeMultipliers: { industry: 1.03 }, kpiBonus: { AI: 4, AK: 2 } },
  { id: 'arastirmaEnstitusu', name: 'Research Institute', requires: ['laboratuvar', 'avlu'], adjacency: 'orthogonal', maxActive: 3, incomeMultipliers: { project: 1.25 }, kpiBonus: { AC: 5 } },
  { id: 'yasamMerkezi', name: 'Student Life Center', requires: ['yurt', 'kafe'], adjacency: 'orthogonal', maxActive: 3, incomeMultipliers: { sks: 1.15 }, kpiBonus: { OM: 4 } },
  { id: 'senlikAmfisi', name: 'Festival Amphitheater', requires: ['amfi', 'avlu'], adjacency: 'orthogonal', maxActive: 3, incomeMultipliers: { industry: 1.05 }, kpiBonus: { OM: 3, AI: 2, PM: 1 } },
  { id: 'calismaKompleksi', name: 'Academic Study Complex', requires: ['kutuphane', 'derslik'], adjacency: 'orthogonal', maxActive: 2, incomeMultipliers: {}, kpiBonus: { AK: 3, AC: 2, OM: 2 } },
];

export const ROLE_CONFIGS: RoleConfig[] = [
  { id: 'rektor', name: 'Rector', group: 'akademik', canBuild: ['derslik', 'laboratuvar', 'kutuphane', 'yurt', 'kafe', 'kule', 'avlu', 'amfi', 'spor'], canRequest: [],
    actions: [{ id: 'butce', label: 'Approve the annual budget', period: 'yillik', cooldownTerms: 3 }, { id: 'kadro', label: 'Allocate faculty posts', period: 'donemlik', cooldownTerms: 1 }, { id: 'oncelik', label: 'Set a strategic priority', period: 'yillik', cooldownTerms: 3 }, { id: 'kriz', label: 'Launch a crisis package', period: 'anlik', cooldownTerms: 2 }],
    approvals: ['Senate', 'Executive Board', 'Higher Education Council / Strategy Budget (public)', 'Board of Trustees (foundation)'],
    goals: [{ id: 'r1', label: 'Reach the next age within 3 years', reward: 3 }, { id: 'r2', label: 'Raise AI by 10 while MS ≥ 55', kpi: 'AI', target: 10, reward: 2 }],
    affects: ['MS', 'AI', 'PM'], aiPolicy: 'balancedGrowth' },
  { id: 'dekan', name: 'Dean', group: 'akademik', canBuild: [], canRequest: ['derslik', 'laboratuvar', 'amfi'],
    actions: [{ id: 'pay', label: 'Allocate the faculty budget share', period: 'yillik', cooldownTerms: 3 }, { id: 'akred', label: 'Apply for program accreditation', period: 'donemlik', cooldownTerms: 2 }, { id: 'kadroTalep', label: 'Request teaching staff', period: 'donemlik', cooldownTerms: 1 }, { id: 'sektor', label: 'Host an industry meetup', period: 'donemlik', cooldownTerms: 2 }],
    approvals: ['Faculty Board', 'Faculty Executive Board', 'Senate'],
    goals: [{ id: 'd1', label: 'Accredit one program', kpi: 'AK', target: 60, reward: 3 }, { id: 'd2', label: 'Keep the ratio under 25', reward: 2 }],
    affects: ['AK', 'AC', 'OM'], aiPolicy: 'facultyBalance' },
  { id: 'bolum', name: 'Department Head', group: 'akademik', canBuild: [], canRequest: ['derslik', 'laboratuvar'],
    actions: [{ id: 'yuk', label: 'Balance teaching load', period: 'donemlik', cooldownTerms: 1 }, { id: 'kont', label: 'Propose enrollment quota', period: 'yillik', cooldownTerms: 3 }, { id: 'mufredat', label: 'Update the curriculum', period: 'yillik', cooldownTerms: 3 }, { id: 'seminer', label: 'Seminar / project fair', period: 'donemlik', cooldownTerms: 1 }],
    approvals: ['Department Board', 'Department Academic Board', 'Dean'],
    goals: [{ id: 'b1', label: 'Teaching-load imbalance < 10%', reward: 2 }, { id: 'b2', label: 'Complete 2 internal research projects', kpi: 'AC', reward: 2 }],
    affects: ['AK', 'OM', 'AC'], aiPolicy: 'scheduleBalance' },
  { id: 'profesor', name: 'Professor / Researcher', group: 'akademik', canBuild: [], canRequest: ['laboratuvar'],
    actions: [{ id: 'bap', label: 'Apply for internal research funding', period: 'donemlik', cooldownTerms: 1 }, { id: 'tubitak', label: 'Apply for national / EU funding', period: 'donemlik', cooldownTerms: 2 }, { id: 'yayin', label: 'Produce a paper / patent', period: 'donemlik', cooldownTerms: 1 }, { id: 'lisansustu', label: 'Admit graduate students', period: 'yillik', cooldownTerms: 3 }],
    approvals: ['Research Funding Committee', 'Ethics Board', 'National / EU Funders'],
    goals: [{ id: 'p1', label: 'Publish 4 quality papers in 2 years', reward: 3 }, { id: 'p2', label: 'Win an externally funded project', reward: 2 }],
    affects: ['AC', 'AI', 'PM'], aiPolicy: 'researchSeeking' },
  { id: 'ogrenci', name: 'Student (Representative)', group: 'ogrenci', optional: true, canBuild: [], canRequest: ['avlu', 'kafe', 'spor'],
    actions: [{ id: 'talep', label: 'Build a request agenda', period: 'anlik', cooldownTerms: 1 }, { id: 'kulup', label: 'Propose a club / festival', period: 'donemlik', cooldownTerms: 1 }, { id: 'anket', label: 'Collect feedback', period: 'donemlik', cooldownTerms: 1 }, { id: 'mentor', label: 'Peer mentoring', period: 'donemlik', cooldownTerms: 2 }],
    approvals: ['Student Council', 'Senate (representative seat)', 'Student Life'],
    goals: [{ id: 'o1', label: 'OM +5', kpi: 'OM', target: 5, reward: 2 }, { id: 'o2', label: 'Activate the Festival Amphitheater synergy', reward: 2 }],
    affects: ['OM', 'AK'], aiPolicy: 'studentVoice' },
  { id: 'genelsekreter', name: 'Secretary', group: 'idari', canBuild: [], canRequest: ['kule'],
    actions: [{ id: 'idari', label: 'Assign administrative staff', period: 'donemlik', cooldownTerms: 1 }, { id: 'gundem', label: 'Set the board agenda and follow through', period: 'anlik', cooldownTerms: 0 }, { id: 'satin', label: 'Run procurement', period: 'anlik', cooldownTerms: 0 }, { id: 'surec', label: 'Improve processes', period: 'donemlik', cooldownTerms: 2 }],
    approvals: ['Executive Board', 'Rector'],
    goals: [{ id: 'g1', label: 'Shorten processing time (PM +3)', kpi: 'PM', target: 3, reward: 2 }],
    affects: ['PM', 'MS'], aiPolicy: 'processCoordinator' },
  { id: 'oidb', name: 'Student Affairs', group: 'idari', canBuild: [], canRequest: ['kule'],
    actions: [{ id: 'doluluk', label: 'Analyze quota and occupancy', period: 'yillik', cooldownTerms: 3 }, { id: 'takvim', label: 'Publish the academic calendar', period: 'donemlik', cooldownTerms: 1 }, { id: 'yos', label: 'Run an international student campaign', period: 'yillik', cooldownTerms: 3 }, { id: 'mezun', label: 'Track alumni outcomes', period: 'donemlik', cooldownTerms: 2 }],
    approvals: ['Senate', 'Higher Education Council'],
    goals: [{ id: 's1', label: 'Occupancy > 90%', reward: 2 }, { id: 's2', label: 'Raise international student share by 3 points', reward: 2 }],
    affects: ['KAP', 'OM', 'MS'], aiPolicy: 'enrollmentBalance' },
  { id: 'sks', name: 'Student Life', group: 'idari', canBuild: [], canRequest: ['yurt', 'kafe', 'spor'],
    actions: [{ id: 'yemek', label: 'Balance dining and housing', period: 'donemlik', cooldownTerms: 1 }, { id: 'burs', label: 'Distribute scholarships', period: 'donemlik', cooldownTerms: 1 }, { id: 'senlik', label: 'Host a festival and sports event', period: 'donemlik', cooldownTerms: 2 }, { id: 'topluluk', label: 'Support student clubs', period: 'donemlik', cooldownTerms: 1 }],
    approvals: ['Student Life Board', 'Rector', 'Strategy'],
    goals: [{ id: 'k1', label: 'OM ≥ 70', kpi: 'OM', target: 70, reward: 3 }, { id: 'k2', label: 'Dorm coverage > 80%', reward: 2 }],
    affects: ['OM', 'MS'], aiPolicy: 'campusLife' },
  { id: 'strateji', name: 'Strategy', group: 'idari', canBuild: [], canRequest: [],
    actions: [{ id: 'rapor', label: 'Publish a budget execution report', period: 'donemlik', cooldownTerms: 1 }, { id: 'aktarim', label: 'Propose a budget transfer', period: 'donemlik', cooldownTerms: 1 }, { id: 'uygunluk', label: 'Check investment eligibility', period: 'anlik', cooldownTerms: 0 }, { id: 'uyari', label: 'Issue an early fiscal-risk warning', period: 'anlik', cooldownTerms: 0 }],
    approvals: ['Rector', 'Executive Board', 'Strategy and Budget Office (public)', 'Board of Trustees (foundation)'],
    goals: [{ id: 'm1', label: 'MS ≥ 60', kpi: 'MS', target: 60, reward: 3 }, { id: 'm2', label: 'Variance < 5%', reward: 2 }],
    affects: ['MS'], aiPolicy: 'fiscalWatch' },
  { id: 'yapi', name: 'Facilities', group: 'idari', canBuild: ['derslik', 'laboratuvar', 'kutuphane', 'yurt', 'kafe', 'kule', 'avlu', 'amfi', 'spor'], canRequest: [],
    actions: [{ id: 'insaat', label: 'Start construction', period: 'anlik', cooldownTerms: 0 }, { id: 'bakim', label: 'Run a maintenance program', period: 'donemlik', cooldownTerms: 1 }, { id: 'enerji', label: 'Improve energy efficiency (−8% upkeep)', period: 'yillik', cooldownTerms: 6 }, { id: 'sinerji', label: 'Plan synergy placement', period: 'anlik', cooldownTerms: 0 }],
    approvals: ['Tender Committee', 'Rector', 'Board of Trustees (foundation)'],
    goals: [{ id: 'y1', label: 'Load 0.75–0.95', kpi: 'KAP', reward: 2 }, { id: 'y2', label: 'Activate 3 synergies', reward: 3 }],
    affects: ['KAP', 'MS', 'OM'], aiPolicy: 'campusPlanner' },
];

/**
 * Starting population.
 * Legacy starts (old saves and old Sprint replays): public 3,000 quota / 130 faculty, private 2,000 / 90.
 * Enrolled students are 94% of quota. Admin staff are 55% of faculty.
 * v3 starts (approved 20 Dec 2026): both profiles open with 650 students.
 * Public faculty 40, private faculty 35. Quota stays at the legacy figure so growth has room.
 */
export const STARTING_POPULATION: Record<ProfileId, {
  startQuota: number;
  startFaculty: number;
  enrolledRatio: number;
  adminRatio: number;
  v3Enrolled: number;
  v3Faculty: number;
}> = {
  devlet: { startQuota: 3000, startFaculty: 130, enrolledRatio: 0.94, adminRatio: 0.55, v3Enrolled: 650, v3Faculty: 40 },
  vakif: { startQuota: 2000, startFaculty: 90, enrolledRatio: 0.94, adminRatio: 0.55, v3Enrolled: 650, v3Faculty: 35 },
};

/** v3 term growth: close 25% of the gap toward min(quota, capacity × 1.05) when not overcrowded. */
export const V3_STUDENT_GROWTH = 0.25;

export const TERM_BALANCE: TermBalanceConstants = {
  inflationPerYear: 0.02,
  summer: { centralState: 0.95, tuitionState: 0.40, tuitionVakif: 0.20, revolving: 0.70, project: 0.50, sks: 0.50, industry: 0.60, personnel: 1.00, maintenance: 1.15, labLibrary: 0.60, scholarshipSks: 0.50, rdCofinance: 0.60, construction: 1.20 },
  crisis: { debtLimitTerms: 2, supervisionTerms: 3, bankruptcyTerms: 5, bankruptcyCashFactor: 2, supervisionPenalty: 0.05 },
  kpiAlpha: { MS: 0.50, AI: 0.15, AK: 0.30, AC: 0.30, OM: 0.35, PM: 0.35 },
  ratioWarn: 25, ratioCrisis: 35, idealLoad: 0.85,
  profiles: {
    devlet: { startQuota: STARTING_POPULATION.devlet.startQuota, startFaculty: STARTING_POPULATION.devlet.startFaculty, startCash: 100, startTreasury: 0, rdShare: 0.08, bursShare: 0.06, scholarshipSensitivity: 0.5,
      revenue: { centralFixed: 12, centralPerStudent: 0.0065, centralPerFaculty: 0.13, tuitionPerStudent: 0.0025, revolvingPerStudent: 0.0015, projectPerFaculty: 0.05, sksDormShare: 0.15, sksPerStudent: 0.0006, industryPerFaculty: 0.012 },
      expense: { facultySalary: 0.28, adminSalary: 0.14, adminPerFaculty: 0.6, incentiveRate: 0.04 },
      construction: { yavas: { mult: 1.0, lag: 2 }, normal: { mult: 1.0, lag: 1 }, hizli: { mult: 1.12, lag: 1 } },
      rescue: { fraction: 0.75, cap: 30, cooldown: 4, kpiPenalty: 2 }, maxHireRate: 0.08,
      startCounts: { derslik: 3, laboratuvar: 1, kutuphane: 1, yurt: 1, kafe: 1, kule: 1, avlu: 1, amfi: 0, spor: 0 },
      startKpis: { MS: 60, AI: 35, AK: 40, AC: 25, OM: 55, PM: 55 } },
    vakif: { startQuota: STARTING_POPULATION.vakif.startQuota, startFaculty: STARTING_POPULATION.vakif.startFaculty, startCash: 85, startTreasury: 150, rdShare: 0.06, bursShare: 0.20, scholarshipSensitivity: 1.0, treasuryAccrualPerSummer: 12,
      revenue: { centralFixed: 0, centralPerStudent: 0, centralPerFaculty: 0, tuitionPerStudent: 0.045, revolvingPerStudent: 0.0008, projectPerFaculty: 0.03, sksDormShare: 0.20, sksPerStudent: 0.0006, industryPerFaculty: 0.010 },
      expense: { facultySalary: 0.30, adminSalary: 0.15, adminPerFaculty: 0.5, incentiveRate: 0.03 },
      construction: { yavas: { mult: 1.0, lag: 1 }, normal: { mult: 1.0, lag: 1 }, hizli: { mult: 1.10, lag: 0 } },
      rescue: { fraction: 0.15, cap: 45, cooldown: 4, kpiPenalty: 3 }, maxHireRate: 0.12,
      startCounts: { derslik: 2, laboratuvar: 1, kutuphane: 1, yurt: 0, kafe: 1, kule: 1, avlu: 1, amfi: 0, spor: 0 },
      startKpis: { MS: 50, AI: 30, AK: 35, AC: 20, OM: 55, PM: 55 } },
  },
};