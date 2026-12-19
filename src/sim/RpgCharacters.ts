// Kademe 4 — İsimli RPG Akademik & İdari Karakter Kadrosu (10 Rol × 2 Aday = 20 Karakter)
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
  // 1. Rektör
  {
    id: "char_rektor_selin",
    roleId: "rektor",
    name: "Prof. Dr. Selin Aksoy",
    title: "Vizyoner Rektör",
    specialty: "Stratejik Yönetim & Uluslararasılaşma",
    avatarColor: "#1d4ed8",
    initials: "SA",
    traitName: "Vizyoner Lider",
    traitDesc: "Rektör aksiyonlarında +1 AI · +%10 KP",
    perk: { kpiBonus: { AI: 1 }, kpBonusPct: 0.1 },
  },
  {
    id: "char_rektor_murat",
    roleId: "rektor",
    name: "Prof. Dr. Murat Demirtaş",
    title: "Kriz & Maliye Rektörü",
    specialty: "Kamu Maliyesi & Kurumsal Dayanıklılık",
    avatarColor: "#0f766e",
    initials: "MD",
    traitName: "Kriz Yöneticisi",
    traitDesc: "Rektör aksiyonlarında +1 MS · Kriz cezalarında -%25",
    perk: { kpiBonus: { MS: 1 }, crisisShieldPct: 0.25 },
  },
  // 2. Dekan
  {
    id: "char_dekan_kerem",
    roleId: "dekan",
    name: "Prof. Dr. Kerem Yalçın",
    title: "Akreditasyon Mimarı",
    specialty: "Mühendislik & Kalite Güvencesi",
    avatarColor: "#7c3aed",
    initials: "KY",
    traitName: "Kalite Öncüsü",
    traitDesc: "Dekan aksiyonlarında +1 AK · +%10 KP",
    perk: { kpiBonus: { AK: 1 }, kpBonusPct: 0.1 },
  },
  {
    id: "char_dekan_elif",
    roleId: "dekan",
    name: "Prof. Dr. Elif Çetinkaya",
    title: "Disiplinlerarası Dekan",
    specialty: "Sosyal Bilimler & Müfredat Yeniliği",
    avatarColor: "#be185d",
    initials: "EÇ",
    traitName: "Akademik Uyum",
    traitDesc: "Dekan aksiyonlarında +1 PM & +1 OM",
    perk: { kpiBonus: { PM: 1, OM: 1 } },
  },
  // 3. Profesör
  {
    id: "char_prof_zeynep",
    roleId: "profesor",
    name: "Doç. Dr. Zeynep Karahan",
    title: "Ar-Ge Öncüsü",
    specialty: "Yapay Zekâ & Q1 Yayın Stratejisi",
    avatarColor: "#0284c7",
    initials: "ZK",
    traitName: "Ar-Ge Öncüsü",
    traitDesc: "Araştırma aksiyonlarında +1 AC & +1 AK",
    perk: { kpiBonus: { AC: 1, AK: 1 } },
  },
  {
    id: "char_prof_hakan",
    roleId: "profesor",
    name: "Prof. Dr. Hakan Öztürk",
    title: "Proje Koordinatörü",
    specialty: "TÜBİTAK & AB Ufuk Fonları",
    avatarColor: "#0369a1",
    initials: "HÖ",
    traitName: "Hızlı Proje",
    traitDesc: "Proje aksiyonlarında +1 AI · +%12 KP",
    perk: { kpiBonus: { AI: 1 }, kpBonusPct: 0.12 },
  },
  // 4. Genel Sekreter
  {
    id: "char_gs_aylin",
    roleId: "genelsekreter",
    name: "Dr. Aylin Arslan",
    title: "İdari Koordinatör",
    specialty: "Kurumsal Yönetişim & EBYS",
    avatarColor: "#475569",
    initials: "AA",
    traitName: "Süreç Ustası",
    traitDesc: "İdari aksiyonlarda +1 PM · +%10 KP",
    perk: { kpiBonus: { PM: 1 }, kpBonusPct: 0.1 },
  },
  {
    id: "char_gs_tamer",
    roleId: "genelsekreter",
    name: "Tamer Koçak",
    title: "Bürokrasi Çözen",
    specialty: "Satın Alma & İhale Optimizasyonu",
    avatarColor: "#334155",
    initials: "TK",
    traitName: "Bütçe Disiplini",
    traitDesc: "Aktif roldeyken bina maliyetinde -%6 indirim",
    perk: { buildDiscountPct: 0.06, kpiBonus: { MS: 1 } },
  },
  // 5. SKS
  {
    id: "char_sks_deniz",
    roleId: "sks",
    name: "Deniz Yıldırım",
    title: "Kampüs Yaşam Lideri",
    specialty: "Öğrenci Kulüpleri & Beslenme",
    avatarColor: "#059669",
    initials: "DY",
    traitName: "Öğrenci Dostu",
    traitDesc: "SKS aksiyonlarında +1 OM · +%10 KP",
    perk: { kpiBonus: { OM: 1 }, kpBonusPct: 0.1 },
  },
  {
    id: "char_sks_emre",
    roleId: "sks",
    name: "Emre Şahin",
    title: "Spor & Şenlik Direktörü",
    specialty: "Sosyal Tesisler & Burs Yönetimi",
    avatarColor: "#16a34a",
    initials: "EŞ",
    traitName: "Canlı Kampüs",
    traitDesc: "SKS aksiyonlarında +1 OM & +1 AI",
    perk: { kpiBonus: { OM: 1, AI: 1 } },
  },
  // 6. Bölüm Başkanı
  {
    id: "char_bolum_canan",
    roleId: "bolum",
    name: "Doç. Dr. Canan Aydın",
    title: "Bölüm Başkanı",
    specialty: "Ders Yükü Dengesi & Akreditasyon",
    avatarColor: "#9333ea",
    initials: "CA",
    traitName: "Dengeli Müfredat",
    traitDesc: "Bölüm aksiyonlarında +1 AK & +1 PM",
    perk: { kpiBonus: { AK: 1, PM: 1 } },
  },
  {
    id: "char_bolum_burak",
    roleId: "bolum",
    name: "Dr. Öğr. Üyesi Burak Kaya",
    title: "Yenilikçi Bölüm Başkanı",
    specialty: "Laboratuvar & Uygulamalı Eğitim",
    avatarColor: "#6d28d9",
    initials: "BK",
    traitName: "Uygulama Lideri",
    traitDesc: "Bölüm aksiyonlarında +1 AC · +%10 KP",
    perk: { kpiBonus: { AC: 1 }, kpBonusPct: 0.1 },
  },
  // 7. ÖİDB
  {
    id: "char_oidb_melis",
    roleId: "oidb",
    name: "Melis Erdem",
    title: "ÖİDB Daire Başkanı",
    specialty: "Akademik Takvim & Bologna AKTS",
    avatarColor: "#0d9488",
    initials: "ME",
    traitName: "Kusursuz Takvim",
    traitDesc: "ÖİDB aksiyonlarında +1 OM · +%10 KP",
    perk: { kpiBonus: { OM: 1 }, kpBonusPct: 0.1 },
  },
  {
    id: "char_oidb_onur",
    roleId: "oidb",
    name: "Onur Polat",
    title: "Uluslararası Kayıt Uzmanı",
    specialty: "Erasmus+ & Uluslararası Hareketlilik",
    avatarColor: "#0f766e",
    initials: "OP",
    traitName: "Küresel Köprü",
    traitDesc: "ÖİDB aksiyonlarında +1 AI",
    perk: { kpiBonus: { AI: 1 } },
  },
  // 8. Strateji Geliştirme
  {
    id: "char_strat_serkan",
    roleId: "strateji",
    name: "Serkan Güneş",
    title: "Strateji & Bütçe Başkanı",
    specialty: "Mali Sürdürülebilirlik & Şeffaflık",
    avatarColor: "#b45309",
    initials: "SG",
    traitName: "Bütçe Disiplini",
    traitDesc: "Aktif roldeyken bina maliyetinde -%8 indirim",
    perk: { buildDiscountPct: 0.08, kpiBonus: { MS: 1 } },
  },
  {
    id: "char_strat_neslihan",
    roleId: "strateji",
    name: "Neslihan Doğan",
    title: "Performans Analisti",
    specialty: "KPI İzleme & Risk Yönetimi",
    avatarColor: "#d97706",
    initials: "ND",
    traitName: "Kriz Kalkanı",
    traitDesc: "Kriz cezalarında -%20 · +%10 KP",
    perk: { crisisShieldPct: 0.2, kpBonusPct: 0.1 },
  },
  // 9. Yapı İşleri
  {
    id: "char_yapi_kemal",
    roleId: "yapi",
    name: "Yük. Müh. Kemal Taş",
    title: "Baş Mimar",
    specialty: "Yeşil Kampüs & Altyapı",
    avatarColor: "#b91c1c",
    initials: "KT",
    traitName: "Hızlı Şantiye",
    traitDesc: "Aktif roldeyken bina maliyetinde -%8 indirim",
    perk: { buildDiscountPct: 0.08, kpiBonus: { OM: 1 } },
  },
  {
    id: "char_yapi_seda",
    roleId: "yapi",
    name: "Mimar Seda Kılıç",
    title: "Sürdürülebilirlik Uzmanı",
    specialty: "Enerji Verimliliği & Erişilebilirlik",
    avatarColor: "#dc2626",
    initials: "SK",
    traitName: "Yeşil Tasarım",
    traitDesc: "Yapı aksiyonlarında +1 PM & +1 OM",
    perk: { kpiBonus: { PM: 1, OM: 1 } },
  },
  // 10. Öğrenci Temsilcisi
  {
    id: "char_ogr_arda",
    roleId: "ogrenci",
    name: "Arda Çelik",
    title: "Öğrenci Konseyi Başkanı",
    specialty: "Katılımcı Senato & Sosyal Etkinlik",
    avatarColor: "#ea580c",
    initials: "AÇ",
    traitName: "Öğrenci Sesi",
    traitDesc: "Öğrenci aksiyonlarında +1 OM · +%10 KP",
    perk: { kpiBonus: { OM: 1 }, kpBonusPct: 0.1 },
  },
  {
    id: "char_ogr_defne",
    roleId: "ogrenci",
    name: "Defne Yılmaz",
    title: "Topluluklar Koordinatörü",
    specialty: "Girişimcilik & Akran Mentorluğu",
    avatarColor: "#f97316",
    initials: "DY",
    traitName: "Girişimci Ruh",
    traitDesc: "Öğrenci aksiyonlarında +1 AI & +1 OM",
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
