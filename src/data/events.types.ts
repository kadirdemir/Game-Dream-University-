/**
 * Hayalindeki Üniversite — Olay sistemi tip tanımları (v1)
 * events.json bu dosyadaki EventsFile tipine uyar.
 *
 * KPI anahtarları Mekanik ve Ekonomi modelindeki anahtarlarla aynıdır:
 *   MS = Bütçe (Mali Sürdürülebilirlik), AI = Akademik İtibar, AC = Araştırma,
 *   OM = Öğrenci Memnuniyeti, PM = Personel Memnuniyeti, AK = Akreditasyon
 */

export type KpiKey = "MS" | "AI" | "AC" | "OM" | "PM" | "AK";

/** 0–100 ölçeğinde KPI puan değişimleri (ör. { OM: 3, MS: -2 }). */
export type KpiEffects = Partial<Record<KpiKey, number>>;

export type Season = "guz" | "bahar" | "yaz";

export type RoleId =
  | "rektor"
  | "dekan"
  | "bolum"
  | "profesor"
  | "genelsekreter"
  | "oidb"
  | "sks"
  | "yapi";

export type BuildingId =
  | "derslik" | "laboratuvar" | "kutuphane" | "yurt" | "kafe"
  | "kule" | "avlu" | "amfi" | "spor";

export type SynergyId =
  | "saatKulesi" | "arastirmaEnstitusu" | "yasamMerkezi" | "senlikAmfisi" | "calismaKompleksi";

export type EventType = "karar_karti" | "senato_gundemi" | "rol_olayi" | "buyuk_olay";

export type CardTone = "kriz" | "firsat" | "kutlama" | "denetim" | "etkinlik" | "yonetim";

export type Board = "senato" | "yonetim_kurulu";

/** Bir olayın çıkması için gereken koşullar. Tüm alanlar isteğe bağlıdır; verilenlerin hepsi sağlanmalıdır. */
export interface TriggerCondition {
  season?: Season | "her_donem";
  seasons?: Season[];
  phase?: "donem_basi" | "donem_ortasi" | "donem_sonu_oncesi" | "donem_sonu";
  termMin?: number;
  minLevel?: number; // 1–5 ilerleme kademesi
  cashBelow?: number;
  cashAbove?: number;
  kpiMin?: KpiEffects;
  kpiMax?: KpiEffects;
  buildings?: Partial<Record<BuildingId, number>>;
  requiresSynergy?: SynergyId;
  roleActive?: RoleId;
  afterEvent?: string; // başka bir olay/kart daha önce yaşandıysa
  chance?: number; // 0–1, koşullar sağlandıktan sonraki olasılık
}

/** Gecikmeli zincir sonucu: afterTerms dönem sonra uygulanır. */
export interface DelayedEffect {
  afterTerms: number;
  effects: KpiEffects;
  cashDelta?: number;
  note: string;
  triggerEventId?: string;
}

export interface CardChoice {
  id: string;
  label: string;
  description: string;
  effects: KpiEffects;
  cashDelta?: number;
  outcome: string;
  delayed?: DelayedEffect[];
  requiresFlag?: string;
}

export interface DecisionCard {
  id: string;
  type: "karar_karti";
  title: string;
  board: Board;
  category: string;
  tone?: CardTone;
  seasons: Season[];
  roles: RoleId[];
  trigger: TriggerCondition;
  cooldownTerms: number;
  weight: number; // çekiliş ağırlığı
  situation: string;
  choices: CardChoice[]; // 2–3 seçenek
  chainTo?: string; // seçim sonrası tetiklenebilecek büyük olay
  visualTriggerId?: string;
}

export type StakeholderBlockId = "yonetim" | "fenMuh" | "sosyal" | "ogrenci" | "idari";

/** Blok tutumu: -2 (kesin karşı) … +2 (kesin destek). */
export type Stance = -2 | -1 | 0 | 1 | 2;

export type SenateOutcome = "kabul" | "ret" | "erteleme";

export interface LobbyOption {
  id: "ikna" | "taviz" | "oldugu_gibi";
  label: string;
  description: string;
  cost: { cash?: number };
  supportShift: number; // ağırlıklı destek oranına eklenen kayma (blok puanı)
  effectScale?: number; // kabul etkilerinin çarpanı (taviz için 0.7)
}

export interface SenateAgenda {
  id: string;
  type: "senato_gundemi";
  title: string;
  board: "senato";
  category: "senato";
  seasons: Season[];
  roles: RoleId[];
  situation: string;
  threshold: "basit_cogunluk" | "ucte_iki";
  thresholdRule: string;
  stakeholders: Record<StakeholderBlockId, Stance>;
  lobbyOptions: LobbyOption[];
  outcomes: Record<SenateOutcome, string>;
  outcomeEffects: Record<SenateOutcome, KpiEffects>;
  cost?: { cash: number };
  cooldownTerms: number;
}

export interface DialogueChoice {
  id: string;
  label: string;
  next: string | null; // sonraki düğüm; null ise olay biter
  effects?: KpiEffects;
  cashDelta?: number;
  outcome?: string;
}

export interface DialogueNode {
  id: string;
  speaker: string;
  text: string;
  choices: DialogueChoice[];
}

export interface RoleEvent {
  id: string;
  type: "rol_olayi";
  role: RoleId;
  title: string;
  category: "rol";
  seasons: Season[];
  startNode: string;
  trigger: TriggerCondition;
  cooldownTerms: number;
  nodes: Record<string, DialogueNode>;
}

export type NpcDensity = "dusuk" | "orta" | "yuksek" | "cok_yuksek";

/** 3D sahnede tetiklenecek görsel/atmosferik ipuçları. */
export interface VisualTrigger {
  location: string; // kampüs mekanı kimliği (ör. "senlik_amfisi_meydan")
  camera: string;
  particles: string[];
  npcDensity: NpcDensity;
  npcMood: string;
  lighting: string;
  weather: string;
  props: string[];
  soundCue: string; // Ses ve Atmosfer botunun eşleyeceği ses kimliği
  durationSec: number;
}

export interface BigCampusEvent {
  id: string;
  type: "buyuk_olay";
  title: string;
  season: Season | "her_donem";
  kind: "kutlama" | "denetim" | "firsat" | "kriz" | "hava" | "etkinlik";
  category: string;
  trigger: TriggerCondition;
  description: string;
  effects: KpiEffects;
  cashDelta?: number;
  visualTrigger: VisualTrigger;
  relatedCards: string[];
}

export type GameEvent = DecisionCard | SenateAgenda | RoleEvent | BigCampusEvent;

export interface Pacing {
  decisionCardsPerTerm: { min: number; max: number };
  senateAgendasPerTerm: { min: number; max: number; summerMax: number };
  roleEventsPerTerm: { max: number; note: string };
  bigEventsPerTerm: { max: number };
  rules: string[];
}

export interface EventsFile {
  schemaVersion: string;
  locale: "tr-TR";
  kpiKeys: Record<KpiKey, string>;
  seasons: Season[];
  roles: RoleId[];
  pacing: Pacing;
  events: GameEvent[];
}

/* ---------- Örnek kullanım (prototip için yardımcı fonksiyonlar) ---------- */

export function applyEffects(kpi: Record<KpiKey, number>, effects: KpiEffects): Record<KpiKey, number> {
  const next = { ...kpi };
  for (const key of Object.keys(effects) as KpiKey[]) {
    next[key] = Math.min(100, Math.max(0, next[key] + (effects[key] ?? 0)));
  }
  return next;
}

export const STAKEHOLDER_WEIGHTS: Record<StakeholderBlockId, number> = {
  yonetim: 3, fenMuh: 2, sosyal: 2, ogrenci: 1, idari: 1,
};

/** Senato oylaması: blok tutumu > 0 destek, < 0 ret; 0 olan bloklar çekimser sayılır. */
export function resolveSenateVote(agenda: SenateAgenda, lobbyShift = 0): SenateOutcome {
  let support = 0;
  let total = 0;
  for (const block of Object.keys(STAKEHOLDER_WEIGHTS) as StakeholderBlockId[]) {
    const w = STAKEHOLDER_WEIGHTS[block];
    total += w;
    if (agenda.stakeholders[block] > 0) support += w;
  }
  const ratio = support / total + lobbyShift / total;
  const needed = agenda.threshold === "ucte_iki" ? 2 / 3 : 0.5;
  if (ratio > needed) return "kabul";
  if (ratio >= needed - 0.15) return "erteleme";
  return "ret";
}
