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
  derslik:     { id: 'derslik', name: 'Derslik', cost: 12, upkeep: 0.5, studentCap: 600, dormCap: 0, facultyCap: 20, footprint: [2, 2], buildableBy: ['rektor', 'yapi'] },
  laboratuvar: { id: 'laboratuvar', name: 'Laboratuvar', cost: 18, upkeep: 1.0, studentCap: 120, dormCap: 0, facultyCap: 10, footprint: [2, 2], buildableBy: ['rektor', 'yapi'] },
  kutuphane:   { id: 'kutuphane', name: 'Kütüphane', cost: 20, upkeep: 0.8, studentCap: 300, dormCap: 0, facultyCap: 0, footprint: [3, 2], buildableBy: ['rektor', 'yapi'] },
  yurt:        { id: 'yurt', name: 'Yurt', cost: 25, upkeep: 1.2, studentCap: 0, dormCap: 600, facultyCap: 0, footprint: [2, 3], buildableBy: ['rektor', 'yapi'] },
  kafe:        { id: 'kafe', name: 'Kafe / Yemekhane', cost: 8, upkeep: 0.4, studentCap: 400, dormCap: 0, facultyCap: 0, footprint: [2, 1], buildableBy: ['rektor', 'yapi'] },
  kule:        { id: 'kule', name: 'Kule / İdari Bina', cost: 15, upkeep: 0.6, studentCap: 0, dormCap: 0, facultyCap: 40, footprint: [1, 1], buildableBy: ['rektor', 'yapi'] },
  avlu:        { id: 'avlu', name: 'Avlu / Meydan', cost: 3, upkeep: 0.1, studentCap: 800, dormCap: 0, facultyCap: 0, footprint: [2, 2], buildableBy: ['rektor', 'yapi'] },
  amfi:        { id: 'amfi', name: 'Amfi', cost: 14, upkeep: 0.6, studentCap: 500, dormCap: 0, facultyCap: 0, footprint: [2, 2], buildableBy: ['rektor', 'yapi'] },
  spor:        { id: 'spor', name: 'Spor / Sosyal Tesis', cost: 16, upkeep: 0.9, studentCap: 300, dormCap: 0, facultyCap: 0, footprint: [3, 2], buildableBy: ['rektor', 'yapi'] },
};

export const SYNERGY_RULES: SynergyRule[] = [
  { id: 'saatKulesi', name: 'Saat Kulesi / Rektörlük', requires: ['derslik', 'kule'], adjacency: 'orthogonal', maxActive: 3, incomeMultipliers: { industry: 1.03 }, kpiBonus: { AI: 4, AK: 2 } },
  { id: 'arastirmaEnstitusu', name: 'Araştırma Enstitüsü', requires: ['laboratuvar', 'avlu'], adjacency: 'orthogonal', maxActive: 3, incomeMultipliers: { project: 1.25 }, kpiBonus: { AC: 5 } },
  { id: 'yasamMerkezi', name: 'Öğrenci Yaşam Merkezi', requires: ['yurt', 'kafe'], adjacency: 'orthogonal', maxActive: 3, incomeMultipliers: { sks: 1.15 }, kpiBonus: { OM: 4 } },
  { id: 'senlikAmfisi', name: 'Şenlik Amfisi', requires: ['amfi', 'avlu'], adjacency: 'orthogonal', maxActive: 3, incomeMultipliers: { industry: 1.05 }, kpiBonus: { OM: 3, AI: 2, PM: 1 } },
  { id: 'calismaKompleksi', name: 'Akademik Çalışma Kompleksi', requires: ['kutuphane', 'derslik'], adjacency: 'orthogonal', maxActive: 2, incomeMultipliers: {}, kpiBonus: { AK: 3, AC: 2, OM: 2 } },
];

export const ROLE_CONFIGS: RoleConfig[] = [
  { id: 'rektor', name: 'Rektör', group: 'akademik', canBuild: ['derslik', 'laboratuvar', 'kutuphane', 'yurt', 'kafe', 'kule', 'avlu', 'amfi', 'spor'], canRequest: [],
    actions: [{ id: 'butce', label: 'Yıllık bütçeyi onayla', period: 'yillik', cooldownTerms: 3 }, { id: 'kadro', label: 'Kadro tahsis et', period: 'donemlik', cooldownTerms: 1 }, { id: 'oncelik', label: 'Stratejik öncelik seç', period: 'yillik', cooldownTerms: 3 }, { id: 'kriz', label: 'Kriz paketi başlat', period: 'anlik', cooldownTerms: 2 }],
    approvals: ['Senato', 'ÜYK', 'YÖK / Strateji Bütçe (devlet)', 'Mütevelli Heyeti (vakıf)'],
    goals: [{ id: 'r1', label: '3 yılda üst kademeye çık', reward: 3 }, { id: 'r2', label: 'MS ≥ 55 iken AI +10', kpi: 'AI', target: 10, reward: 2 }],
    affects: ['MS', 'AI', 'PM'], aiPolicy: 'balancedGrowth' },
  { id: 'dekan', name: 'Dekan', group: 'akademik', canBuild: [], canRequest: ['derslik', 'laboratuvar', 'amfi'],
    actions: [{ id: 'pay', label: 'Fakülte bütçe payını dağıt', period: 'yillik', cooldownTerms: 3 }, { id: 'akred', label: 'Program akreditasyonu başvurusu', period: 'donemlik', cooldownTerms: 2 }, { id: 'kadroTalep', label: 'Öğretim üyesi talebi', period: 'donemlik', cooldownTerms: 1 }, { id: 'sektor', label: 'Sektör buluşması', period: 'donemlik', cooldownTerms: 2 }],
    approvals: ['Fakülte Kurulu', 'Fakülte Yönetim Kurulu', 'Senato'],
    goals: [{ id: 'd1', label: 'Bir programı akredite ettir', kpi: 'AK', target: 60, reward: 3 }, { id: 'd2', label: 'Oranı 25 altında tut', reward: 2 }],
    affects: ['AK', 'AC', 'OM'], aiPolicy: 'facultyBalance' },
  { id: 'bolum', name: 'Bölüm Başkanı', group: 'akademik', canBuild: [], canRequest: ['derslik', 'laboratuvar'],
    actions: [{ id: 'yuk', label: 'Ders yükünü dengele', period: 'donemlik', cooldownTerms: 1 }, { id: 'kont', label: 'Kontenjan önerisi', period: 'yillik', cooldownTerms: 3 }, { id: 'mufredat', label: 'Müfredatı güncelle', period: 'yillik', cooldownTerms: 3 }, { id: 'seminer', label: 'Seminer / proje pazarı', period: 'donemlik', cooldownTerms: 1 }],
    approvals: ['Bölüm Kurulu', 'Bölüm Akademik Kurulu', 'Dekan'],
    goals: [{ id: 'b1', label: 'Ders yükü dengesizliği < %10', reward: 2 }, { id: 'b2', label: '2 BAP projesi', kpi: 'AC', reward: 2 }],
    affects: ['AK', 'OM', 'AC'], aiPolicy: 'scheduleBalance' },
  { id: 'profesor', name: 'Profesör / Araştırmacı', group: 'akademik', canBuild: [], canRequest: ['laboratuvar'],
    actions: [{ id: 'bap', label: 'BAP başvurusu', period: 'donemlik', cooldownTerms: 1 }, { id: 'tubitak', label: 'TÜBİTAK / AB başvurusu', period: 'donemlik', cooldownTerms: 2 }, { id: 'yayin', label: 'Yayın / patent üret', period: 'donemlik', cooldownTerms: 1 }, { id: 'lisansustu', label: 'Lisansüstü öğrenci al', period: 'yillik', cooldownTerms: 3 }],
    approvals: ['BAP Komisyonu', 'Etik Kurul', 'TÜBİTAK / AB'],
    goals: [{ id: 'p1', label: '2 yılda 4 nitelikli yayın', reward: 3 }, { id: 'p2', label: 'Dış fonlu proje kazan', reward: 2 }],
    affects: ['AC', 'AI', 'PM'], aiPolicy: 'researchSeeking' },
  { id: 'ogrenci', name: 'Öğrenci (Temsilci)', group: 'ogrenci', optional: true, canBuild: [], canRequest: ['avlu', 'kafe', 'spor'],
    actions: [{ id: 'talep', label: 'Talep gündemi oluştur', period: 'anlik', cooldownTerms: 1 }, { id: 'kulup', label: 'Kulüp / şenlik öner', period: 'donemlik', cooldownTerms: 1 }, { id: 'anket', label: 'Geri bildirim topla', period: 'donemlik', cooldownTerms: 1 }, { id: 'mentor', label: 'Akran mentorluğu', period: 'donemlik', cooldownTerms: 2 }],
    approvals: ['Öğrenci Konseyi', 'Senato (temsilci katılımı)', 'SKS'],
    goals: [{ id: 'o1', label: 'OM +5', kpi: 'OM', target: 5, reward: 2 }, { id: 'o2', label: 'Şenlik Amfisi sinerjisini etkinleştir', reward: 2 }],
    affects: ['OM', 'AK'], aiPolicy: 'studentVoice' },
  { id: 'genelsekreter', name: 'Genel Sekreter', group: 'idari', canBuild: [], canRequest: ['kule'],
    actions: [{ id: 'idari', label: 'İdari personeli dağıt', period: 'donemlik', cooldownTerms: 1 }, { id: 'gundem', label: 'Kurul gündemi ve uygulama', period: 'anlik', cooldownTerms: 0 }, { id: 'satin', label: 'Satın alma süreçleri', period: 'anlik', cooldownTerms: 0 }, { id: 'surec', label: 'Süreç iyileştirme', period: 'donemlik', cooldownTerms: 2 }],
    approvals: ['ÜYK', 'Rektör'],
    goals: [{ id: 'g1', label: 'İşlem süresini kısalt (PM +3)', kpi: 'PM', target: 3, reward: 2 }],
    affects: ['PM', 'MS'], aiPolicy: 'processCoordinator' },
  { id: 'oidb', name: 'ÖİDB', group: 'idari', canBuild: [], canRequest: ['kule'],
    actions: [{ id: 'doluluk', label: 'Kontenjan ve doluluk analizi', period: 'yillik', cooldownTerms: 3 }, { id: 'takvim', label: 'Akademik takvim', period: 'donemlik', cooldownTerms: 1 }, { id: 'yos', label: 'Uluslararası öğrenci kampanyası', period: 'yillik', cooldownTerms: 3 }, { id: 'mezun', label: 'Mezun takip sistemi', period: 'donemlik', cooldownTerms: 2 }],
    approvals: ['Senato', 'YÖK'],
    goals: [{ id: 's1', label: 'Doluluk > %90', reward: 2 }, { id: 's2', label: 'Uluslararası öğrenci payı +3 puan', reward: 2 }],
    affects: ['KAP', 'OM', 'MS'], aiPolicy: 'enrollmentBalance' },
  { id: 'sks', name: 'SKS', group: 'idari', canBuild: [], canRequest: ['yurt', 'kafe', 'spor'],
    actions: [{ id: 'yemek', label: 'Yemek / yurt dengesi', period: 'donemlik', cooldownTerms: 1 }, { id: 'burs', label: 'Burs dağıtımı', period: 'donemlik', cooldownTerms: 1 }, { id: 'senlik', label: 'Şenlik ve spor etkinliği', period: 'donemlik', cooldownTerms: 2 }, { id: 'topluluk', label: 'Topluluk desteği', period: 'donemlik', cooldownTerms: 1 }],
    approvals: ['SKS Yönetim Kurulu', 'Rektör', 'Strateji Geliştirme'],
    goals: [{ id: 'k1', label: 'OM ≥ 70', kpi: 'OM', target: 70, reward: 3 }, { id: 'k2', label: 'Yurt karşılama > %80', reward: 2 }],
    affects: ['OM', 'MS'], aiPolicy: 'campusLife' },
  { id: 'strateji', name: 'Strateji Geliştirme', group: 'idari', canBuild: [], canRequest: [],
    actions: [{ id: 'rapor', label: 'Bütçe gerçekleşme raporu', period: 'donemlik', cooldownTerms: 1 }, { id: 'aktarim', label: 'Ödenek aktarımı öner', period: 'donemlik', cooldownTerms: 1 }, { id: 'uygunluk', label: 'Yatırım uygunluk kontrolü', period: 'anlik', cooldownTerms: 0 }, { id: 'uyari', label: 'Mali risk erken uyarısı', period: 'anlik', cooldownTerms: 0 }],
    approvals: ['Rektör', 'ÜYK', 'Strateji ve Bütçe Başkanlığı (devlet)', 'Mütevelli Heyeti (vakıf)'],
    goals: [{ id: 'm1', label: 'MS ≥ 60', kpi: 'MS', target: 60, reward: 3 }, { id: 'm2', label: 'Sapma < %5', reward: 2 }],
    affects: ['MS'], aiPolicy: 'fiscalWatch' },
  { id: 'yapi', name: 'Yapı İşleri ve Teknik', group: 'idari', canBuild: ['derslik', 'laboratuvar', 'kutuphane', 'yurt', 'kafe', 'kule', 'avlu', 'amfi', 'spor'], canRequest: [],
    actions: [{ id: 'insaat', label: 'İnşaat başlat', period: 'anlik', cooldownTerms: 0 }, { id: 'bakim', label: 'Bakım-onarım programı', period: 'donemlik', cooldownTerms: 1 }, { id: 'enerji', label: 'Enerji verimliliği (−%8 bakım)', period: 'yillik', cooldownTerms: 6 }, { id: 'sinerji', label: 'Sinerji yerleşimi planla', period: 'anlik', cooldownTerms: 0 }],
    approvals: ['İhale Komisyonu', 'Rektör', 'Mütevelli Heyeti (vakıf)'],
    goals: [{ id: 'y1', label: 'Yük 0,75–0,95', kpi: 'KAP', reward: 2 }, { id: 'y2', label: '3 sinerji etkinleştir', reward: 3 }],
    affects: ['KAP', 'MS', 'OM'], aiPolicy: 'campusPlanner' },
];

export const TERM_BALANCE: TermBalanceConstants = {
  inflationPerYear: 0.02,
  summer: { centralState: 0.95, tuitionState: 0.40, tuitionVakif: 0.20, revolving: 0.70, project: 0.50, sks: 0.50, industry: 0.60, personnel: 1.00, maintenance: 1.15, labLibrary: 0.60, scholarshipSks: 0.50, rdCofinance: 0.60, construction: 1.20 },
  crisis: { debtLimitTerms: 2, supervisionTerms: 3, bankruptcyTerms: 5, bankruptcyCashFactor: 2, supervisionPenalty: 0.05 },
  kpiAlpha: { MS: 0.50, AI: 0.15, AK: 0.30, AC: 0.30, OM: 0.35, PM: 0.35 },
  ratioWarn: 25, ratioCrisis: 35, idealLoad: 0.85,
  profiles: {
    devlet: { startQuota: 3000, startFaculty: 130, startCash: 100, startTreasury: 0, rdShare: 0.08, bursShare: 0.06, scholarshipSensitivity: 0.5,
      revenue: { centralFixed: 12, centralPerStudent: 0.0065, centralPerFaculty: 0.13, tuitionPerStudent: 0.0025, revolvingPerStudent: 0.0015, projectPerFaculty: 0.05, sksDormShare: 0.15, sksPerStudent: 0.0006, industryPerFaculty: 0.012 },
      expense: { facultySalary: 0.28, adminSalary: 0.14, adminPerFaculty: 0.6, incentiveRate: 0.04 },
      construction: { yavas: { mult: 1.0, lag: 2 }, normal: { mult: 1.0, lag: 1 }, hizli: { mult: 1.12, lag: 1 } },
      rescue: { fraction: 0.75, cap: 30, cooldown: 4, kpiPenalty: 2 }, maxHireRate: 0.08,
      startCounts: { derslik: 3, laboratuvar: 1, kutuphane: 1, yurt: 1, kafe: 1, kule: 1, avlu: 1, amfi: 0, spor: 0 },
      startKpis: { MS: 60, AI: 35, AK: 40, AC: 25, OM: 55, PM: 55 } },
    vakif: { startQuota: 2000, startFaculty: 90, startCash: 85, startTreasury: 150, rdShare: 0.06, bursShare: 0.20, scholarshipSensitivity: 1.0, treasuryAccrualPerSummer: 12,
      revenue: { centralFixed: 0, centralPerStudent: 0, centralPerFaculty: 0, tuitionPerStudent: 0.045, revolvingPerStudent: 0.0008, projectPerFaculty: 0.03, sksDormShare: 0.20, sksPerStudent: 0.0006, industryPerFaculty: 0.010 },
      expense: { facultySalary: 0.30, adminSalary: 0.15, adminPerFaculty: 0.5, incentiveRate: 0.03 },
      construction: { yavas: { mult: 1.0, lag: 1 }, normal: { mult: 1.0, lag: 1 }, hizli: { mult: 1.10, lag: 0 } },
      rescue: { fraction: 0.15, cap: 45, cooldown: 4, kpiPenalty: 3 }, maxHireRate: 0.12,
      startCounts: { derslik: 2, laboratuvar: 1, kutuphane: 1, yurt: 0, kafe: 1, kule: 1, avlu: 1, amfi: 0, spor: 0 },
      startKpis: { MS: 50, AI: 30, AK: 35, AC: 20, OM: 55, PM: 55 } },
  },
};