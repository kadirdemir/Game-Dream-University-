import { ROLE_CONFIGS, type Kpis, type ProfileId, type RoleId } from "../data/schema";

export type ScenarioId = "yeniKurulan" | "tarihi" | "denizKenari";

export interface ScenarioDef {
  id: ScenarioId;
  name: string;
  tagline: string;
  emoji: string;
  cashBonus: number;
  kpiBonus: Partial<Kpis>;
  upkeepMult: number;
  coastalRowBlocked?: boolean;
}

export const SCENARIO_DEFS: Record<ScenarioId, ScenarioDef> = {
  yeniKurulan: {
    id: "yeniKurulan",
    name: "Yeni Kurulan Kampüs",
    tagline: "Kompakt başlangıç, +25 MB ekstra kasa ve hızlı büyüme esnekliği.",
    emoji: "🌱",
    cashBonus: 25,
    kpiBonus: { MS: 4 },
    upkeepMult: 0.96,
  },
  tarihi: {
    id: "tarihi",
    name: "Tarihî Kampüs",
    tagline: "Cam Saat Kulesi, Kütüphane ve Avlu hazır; yüksek İtibar (+12) & Akreditasyon (+10).",
    emoji: "🏛️",
    cashBonus: 0,
    kpiBonus: { AI: 12, AK: 10 },
    upkeepMult: 1.08,
  },
  denizKenari: {
    id: "denizKenari",
    name: "Deniz Kenarı Kampüs",
    tagline: "Turkuaz sahil şeridi ve yüksek Öğrenci Memnuniyeti (+12) & İtibar (+6); kıyı sırası doğal alan.",
    emoji: "🌊",
    cashBonus: 5,
    kpiBonus: { OM: 12, AI: 6 },
    upkeepMult: 1.0,
    coastalRowBlocked: true,
  },
};

export type ComboId = "projeHatti" | "akreditasyonHatti" | "kampusYasamiHatti" | "hizliYatirimHatti";

export interface ComboDef {
  id: ComboId;
  name: string;
  emoji: string;
  roles: RoleId[];
  minRoles: number;
  bonusText: string;
}

export const COMBO_DEFS: ComboDef[] = [
  {
    id: "projeHatti",
    name: "Proje Hattı",
    emoji: "🔬",
    roles: ["profesor", "strateji"],
    minRoles: 2,
    bonusText: "Araştırma ×1,25 · +15 KP",
  },
  {
    id: "akreditasyonHatti",
    name: "Akreditasyon Hattı",
    emoji: "🏅",
    roles: ["dekan", "bolum", "oidb"],
    minRoles: 2,
    bonusText: "Akreditasyon ×1,30 (3 rolde tam) · +15 KP",
  },
  {
    id: "kampusYasamiHatti",
    name: "Kampüs Yaşamı Hattı",
    emoji: "🎉",
    roles: ["sks", "ogrenci", "yapi"],
    minRoles: 2,
    bonusText: "Memnuniyet & İtibar ×1,25 · +15 KP",
  },
  {
    id: "hizliYatirimHatti",
    name: "Hızlı Yatırım Hattı",
    emoji: "⚡",
    roles: ["rektor", "genelsekreter", "yapi"],
    minRoles: 2,
    bonusText: "Sonraki inşaat -%8 · PM +2 · +15 KP",
  },
];

export interface CharacterProgress {
  kp: number;
  level: number; // 1..10
  badges: string[];
  actionCount: number;
  comboCount: number;
}

export interface ActionPreview {
  summary: string;
  successPct: number;
}

export const ROLE_ACTION_PREVIEWS: Record<string, ActionPreview> = {
  "rektor:butce": { summary: "MS +4 · PM +1", successPct: 95 },
  "rektor:kadro": { summary: "+6 Akad. · AK +3 · -4 MB", successPct: 92 },
  "rektor:oncelik": { summary: "AI +4 · AC +2 · -2 MB", successPct: 90 },
  "rektor:kriz": { summary: "+12 MB · PM -2 · OM -1", successPct: 98 },
  "dekan:pay": { summary: "PM +4 · AK +2 · -3 MB", successPct: 93 },
  "dekan:akred": { summary: "AK +5 · AI +2 · -2.5 MB", successPct: 88 },
  "dekan:kadroTalep": { summary: "+3 Akad. · AK +2 · -2 MB", successPct: 90 },
  "dekan:sektor": { summary: "AI +3 · AC +2 · +1.5 MB", successPct: 86 },
  "bolum:yuk": { summary: "PM +4 · AK +1", successPct: 94 },
  "bolum:kont": { summary: "+120 Kont. · MS +2 · OM -1", successPct: 90 },
  "bolum:mufredat": { summary: "AK +3 · AC +2 · -1 MB", successPct: 92 },
  "profesor:bap": { summary: "+3.0 MB · AC +3", successPct: 88 },
  "profesor:tubitak": { summary: "+5.5 MB · AC +5 · AI +2", successPct: 78 },
  "profesor:yayin": { summary: "AI +4 · AK +2", successPct: 86 },
  "ogrenci:talep": { summary: "OM +4 · PM -1", successPct: 92 },
  "ogrenci:kulup": { summary: "OM +5 · AI +1 · -1.5 MB", successPct: 94 },
  "ogrenci:anket": { summary: "AK +3 · OM +2", successPct: 95 },
  "genelsekreter:idari": { summary: "PM +4 · -1 MB", successPct: 94 },
  "genelsekreter:gundem": { summary: "AK +2 · AI +2", successPct: 96 },
  "genelsekreter:satin": { summary: "+3.5 MB · MS +3", successPct: 91 },
  "oidb:doluluk": { summary: "+110 Öğr. · MS +2", successPct: 90 },
  "oidb:takvim": { summary: "OM +3 · PM +2", successPct: 96 },
  "oidb:yos": { summary: "+60 Öğr. · AI +3 · +2 MB", successPct: 84 },
  "sks:yemek": { summary: "OM +5 · -2 MB", successPct: 95 },
  "sks:burs": { summary: "OM +4 · AI +2 · -3 MB", successPct: 94 },
  "sks:senlik": { summary: "OM +5 · PM +2 · -2.5 MB", successPct: 93 },
  "strateji:rapor": { summary: "MS +4 · AK +1", successPct: 96 },
  "strateji:aktarim": { summary: "+6.0 MB · MS +3 · PM -1", successPct: 90 },
  "strateji:uygunluk": { summary: "+2.5 MB · MS +3", successPct: 93 },
  "yapi:insaat": { summary: "OM +3 · -1.5 MB", successPct: 92 },
  "yapi:bakim": { summary: "OM +3 · PM +3 · -2 MB", successPct: 94 },
  "yapi:enerji": { summary: "+4.0 MB · MS +4 · AI +1", successPct: 89 },
};

export function requiredKpForLevel(level: number): number {
  if (level <= 1) return 0;
  return Math.round(50 * Math.pow(level, 1.45));
}

export function computeLevelFromKp(kp: number): number {
  let lvl = 1;
  for (let l = 2; l <= 10; l++) {
    if (kp >= requiredKpForLevel(l)) lvl = l;
    else break;
  }
  return lvl;
}

export function getLevelEffectMultiplier(level: number): number {
  return 1 + Math.min(0.36, Math.max(0, level - 1) * 0.04);
}

export function getRoleTitle(roleId: RoleId, level: number): string {
  const cfg = ROLE_CONFIGS.find((r) => r.id === roleId);
  const group = cfg?.group ?? "akademik";
  if (group === "ogrenci") {
    if (level >= 10) return "Kampüs Lideri";
    if (level >= 7) return "Konsey Başkanı";
    if (level >= 4) return "Konsey Üyesi";
    return "Temsilci";
  }
  if (group === "idari") {
    if (level >= 10) return "Kurumsal Mimar";
    if (level >= 7) return "Daire Başkanı";
    if (level >= 4) return "Müdür";
    return "Uzman";
  }
  if (level >= 10) return "Kürsü Efsanesi";
  if (level >= 7) return "Profesör";
  if (level >= 4) return "Doçent";
  return "Dr. Öğr. Üyesi";
}

const ROLE_BADGE_POOL: Record<RoleId, [string, string, string]> = {
  rektor: ["Vizyoner Lider", "Kriz Yönetmeni", "Küresel Rektör"],
  dekan: ["Fakülte Mimarı", "YÖKAK Mimarı", "Akademik Çınar"],
  bolum: ["Dengeli Programcı", "Bölüm Lideri", "Müfredat Ustası"],
  profesor: ["BAP Öncüsü", "TÜBİTAK Mıknatısı", "Bilim Ödüllü"],
  ogrenci: ["Öğrenci Sesi", "Kampüs Dostu", "Gençlik Önderi"],
  genelsekreter: ["Süreç Ustası", "Kurul Koordinatörü", "Kurumsal Hafıza"],
  oidb: ["Doluluk Stratejisti", "Uluslararası Elçi", "Kayıt Mimarı"],
  sks: ["Kampüs Dostu", "Şenlik Ruhu", "Yaşam Mimarı"],
  strateji: ["Bütçe Bekçisi", "Kriz Yönetmeni", "Mali Stratejist"],
  yapi: ["Yeşil Kampüs", "Sinerji Planlayıcı", "Kampüs Mimarı"],
};

export function getUnlockedBadges(roleId: RoleId, level: number): string[] {
  const pool = ROLE_BADGE_POOL[roleId];
  const res: string[] = [];
  if (level >= 3) res.push(pool[0]);
  if (level >= 6) res.push(pool[1]);
  if (level >= 9) res.push(pool[2]);
  return res;
}

export function getMaxSlotsForTier(tier: 1 | 2 | 3 | 4 | 5): number {
  if (tier <= 1) return 2;
  if (tier === 2) return 3;
  if (tier === 3) return 4;
  return 5;
}

export interface ScoreBreakdown {
  totalScore: number;
  pKampus: number;
  pKadro: number;
  pSinerji: number;
  mDenge: number;
  mProfil: number;
  msAvg3: number;
  disqualified: boolean;
  hasAcademicAndAdmin: boolean;
}

export function computeTotalScore(params: {
  kpis: Kpis;
  msHistory: number[];
  capacityScore: number;
  characterProgress: Record<RoleId, CharacterProgress>;
  activeSynergies: Record<string, number>;
  uniqueCombosTriggered: string[];
  level: 1 | 2 | 3 | 4 | 5;
  cash: number;
  supervision: boolean;
  bankrupt: boolean;
  profile: ProfileId;
}): ScoreBreakdown {
  const {
    kpis,
    msHistory,
    capacityScore,
    characterProgress,
    activeSynergies,
    uniqueCombosTriggered,
    level,
    cash,
    supervision,
    bankrupt,
    profile,
  } = params;

  // 3-term moving average for MS (Anti-Exploit #3)
  const hist = msHistory.length > 0 ? msHistory.slice(-3) : [kpis.MS];
  const msAvg3 = hist.reduce((a, b) => a + b, 0) / hist.length;

  // P_Kampus (0..1000)
  const weightedKpi =
    0.18 * kpis.AI +
    0.18 * kpis.AK +
    0.18 * kpis.AC +
    0.16 * msAvg3 +
    0.15 * kpis.OM +
    0.15 * kpis.PM;
  const pKampus = Math.round(Math.min(1000, weightedKpi * 8 + capacityScore * 2));

  // P_Kadro (0..600, capped at 450 unless >=1 Academic + >=1 Admin role earned KP)
  let rawKadro = 0;
  let distinctRolesWithKp = 0;
  let hasAcademic = false;
  let hasAdmin = false;
  let totalBadges = 0;

  for (const cfg of ROLE_CONFIGS) {
    const prog = characterProgress[cfg.id];
    if (!prog) continue;
    totalBadges += prog.badges.length;
    if (prog.kp > 0) {
      distinctRolesWithKp++;
      rawKadro += 22 * Math.sqrt(prog.kp);
      if (cfg.group === "akademik") hasAcademic = true;
      if (cfg.group === "idari") hasAdmin = true;
    }
  }
  const hasAcademicAndAdmin = hasAcademic && hasAdmin;
  const kadroCap = hasAcademicAndAdmin ? 600 : 450;
  const pKadro = Math.round(Math.min(kadroCap, rawKadro * (1 + 0.05 * distinctRolesWithKp)));

  // P_Sinerji (0..400)
  const uniqueSynCount = Object.values(activeSynergies).filter((c) => c > 0).length;
  const synPts = Math.min(150, uniqueSynCount * 30);
  const comboPts = Math.min(100, uniqueCombosTriggered.length * 25);
  const tierAndBadgePts = Math.min(150, (level - 1) * 20 + totalBadges * 12);
  const pSinerji = Math.round(Math.min(400, synPts + comboPts + tierAndBadgePts));

  // M_Denge (0.55..1.10, or 0 if bankrupt)
  let mDenge = 1.0;
  const effectiveKpis: number[] = [kpis.AI, kpis.AK, kpis.AC, msAvg3, kpis.OM, kpis.PM];
  if (effectiveKpis.every((v) => v >= 70)) {
    mDenge = 1.1;
  } else {
    let deficitPts = 0;
    for (const v of effectiveKpis) {
      if (v < 40) deficitPts += 40 - v;
    }
    mDenge = Math.max(0.55, 1.0 - deficitPts * 0.005);
  }
  if (cash < 0 || supervision) {
    mDenge = Math.min(mDenge, 0.8);
  }
  if (bankrupt) {
    mDenge = 0;
  }

  const mProfil = profile === "devlet" ? 1.04 : 1.0;
  const totalScore = bankrupt ? 0 : Math.round((pKampus + pKadro + pSinerji) * mDenge * mProfil);

  return {
    totalScore,
    pKampus,
    pKadro,
    pSinerji,
    mDenge: Math.round(mDenge * 100) / 100,
    mProfil,
    msAvg3: Math.round(msAvg3 * 10) / 10,
    disqualified: bankrupt,
    hasAcademicAndAdmin,
  };
}
