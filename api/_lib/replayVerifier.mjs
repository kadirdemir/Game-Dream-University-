// src/sim/RpgCharacters.ts
var RPG_CHARACTERS = [
  // 1. Rektör
  {
    id: "char_rektor_selin",
    roleId: "rektor",
    name: "Prof. Dr. Selin Aksoy",
    title: "Vizyoner Rekt\xF6r",
    specialty: "Stratejik Y\xF6netim & Uluslararas\u0131la\u015Fma",
    avatarColor: "#1d4ed8",
    initials: "SA",
    traitName: "Vizyoner Lider",
    traitDesc: "Rekt\xF6r aksiyonlar\u0131nda +1 AI \xB7 +%10 KP",
    perk: { kpiBonus: { AI: 1 }, kpBonusPct: 0.1 }
  },
  {
    id: "char_rektor_murat",
    roleId: "rektor",
    name: "Prof. Dr. Murat Demirta\u015F",
    title: "Kriz & Maliye Rekt\xF6r\xFC",
    specialty: "Kamu Maliyesi & Kurumsal Dayan\u0131kl\u0131l\u0131k",
    avatarColor: "#0f766e",
    initials: "MD",
    traitName: "Kriz Y\xF6neticisi",
    traitDesc: "Rekt\xF6r aksiyonlar\u0131nda +1 MS \xB7 Kriz cezalar\u0131nda -%25",
    perk: { kpiBonus: { MS: 1 }, crisisShieldPct: 0.25 }
  },
  // 2. Dekan
  {
    id: "char_dekan_kerem",
    roleId: "dekan",
    name: "Prof. Dr. Kerem Yal\xE7\u0131n",
    title: "Akreditasyon Mimar\u0131",
    specialty: "M\xFChendislik & Kalite G\xFCvencesi",
    avatarColor: "#7c3aed",
    initials: "KY",
    traitName: "Kalite \xD6nc\xFCs\xFC",
    traitDesc: "Dekan aksiyonlar\u0131nda +1 AK \xB7 +%10 KP",
    perk: { kpiBonus: { AK: 1 }, kpBonusPct: 0.1 }
  },
  {
    id: "char_dekan_elif",
    roleId: "dekan",
    name: "Prof. Dr. Elif \xC7etinkaya",
    title: "Disiplinleraras\u0131 Dekan",
    specialty: "Sosyal Bilimler & M\xFCfredat Yenili\u011Fi",
    avatarColor: "#be185d",
    initials: "E\xC7",
    traitName: "Akademik Uyum",
    traitDesc: "Dekan aksiyonlar\u0131nda +1 PM & +1 OM",
    perk: { kpiBonus: { PM: 1, OM: 1 } }
  },
  // 3. Profesör
  {
    id: "char_prof_zeynep",
    roleId: "profesor",
    name: "Do\xE7. Dr. Zeynep Karahan",
    title: "Ar-Ge \xD6nc\xFCs\xFC",
    specialty: "Yapay Zek\xE2 & Q1 Yay\u0131n Stratejisi",
    avatarColor: "#0284c7",
    initials: "ZK",
    traitName: "Ar-Ge \xD6nc\xFCs\xFC",
    traitDesc: "Ara\u015Ft\u0131rma aksiyonlar\u0131nda +1 AC & +1 AK",
    perk: { kpiBonus: { AC: 1, AK: 1 } }
  },
  {
    id: "char_prof_hakan",
    roleId: "profesor",
    name: "Prof. Dr. Hakan \xD6zt\xFCrk",
    title: "Proje Koordinat\xF6r\xFC",
    specialty: "T\xDCB\u0130TAK & AB Ufuk Fonlar\u0131",
    avatarColor: "#0369a1",
    initials: "H\xD6",
    traitName: "H\u0131zl\u0131 Proje",
    traitDesc: "Proje aksiyonlar\u0131nda +1 AI \xB7 +%12 KP",
    perk: { kpiBonus: { AI: 1 }, kpBonusPct: 0.12 }
  },
  // 4. Genel Sekreter
  {
    id: "char_gs_aylin",
    roleId: "genelsekreter",
    name: "Dr. Aylin Arslan",
    title: "\u0130dari Koordinat\xF6r",
    specialty: "Kurumsal Y\xF6neti\u015Fim & EBYS",
    avatarColor: "#475569",
    initials: "AA",
    traitName: "S\xFCre\xE7 Ustas\u0131",
    traitDesc: "\u0130dari aksiyonlarda +1 PM \xB7 +%10 KP",
    perk: { kpiBonus: { PM: 1 }, kpBonusPct: 0.1 }
  },
  {
    id: "char_gs_tamer",
    roleId: "genelsekreter",
    name: "Tamer Ko\xE7ak",
    title: "B\xFCrokrasi \xC7\xF6zen",
    specialty: "Sat\u0131n Alma & \u0130hale Optimizasyonu",
    avatarColor: "#334155",
    initials: "TK",
    traitName: "B\xFCt\xE7e Disiplini",
    traitDesc: "Aktif roldeyken bina maliyetinde -%6 indirim",
    perk: { buildDiscountPct: 0.06, kpiBonus: { MS: 1 } }
  },
  // 5. SKS
  {
    id: "char_sks_deniz",
    roleId: "sks",
    name: "Deniz Y\u0131ld\u0131r\u0131m",
    title: "Kamp\xFCs Ya\u015Fam Lideri",
    specialty: "\xD6\u011Frenci Kul\xFCpleri & Beslenme",
    avatarColor: "#059669",
    initials: "DY",
    traitName: "\xD6\u011Frenci Dostu",
    traitDesc: "SKS aksiyonlar\u0131nda +1 OM \xB7 +%10 KP",
    perk: { kpiBonus: { OM: 1 }, kpBonusPct: 0.1 }
  },
  {
    id: "char_sks_emre",
    roleId: "sks",
    name: "Emre \u015Eahin",
    title: "Spor & \u015Eenlik Direkt\xF6r\xFC",
    specialty: "Sosyal Tesisler & Burs Y\xF6netimi",
    avatarColor: "#16a34a",
    initials: "E\u015E",
    traitName: "Canl\u0131 Kamp\xFCs",
    traitDesc: "SKS aksiyonlar\u0131nda +1 OM & +1 AI",
    perk: { kpiBonus: { OM: 1, AI: 1 } }
  },
  // 6. Bölüm Başkanı
  {
    id: "char_bolum_canan",
    roleId: "bolum",
    name: "Do\xE7. Dr. Canan Ayd\u0131n",
    title: "B\xF6l\xFCm Ba\u015Fkan\u0131",
    specialty: "Ders Y\xFCk\xFC Dengesi & Akreditasyon",
    avatarColor: "#9333ea",
    initials: "CA",
    traitName: "Dengeli M\xFCfredat",
    traitDesc: "B\xF6l\xFCm aksiyonlar\u0131nda +1 AK & +1 PM",
    perk: { kpiBonus: { AK: 1, PM: 1 } }
  },
  {
    id: "char_bolum_burak",
    roleId: "bolum",
    name: "Dr. \xD6\u011Fr. \xDCyesi Burak Kaya",
    title: "Yenilik\xE7i B\xF6l\xFCm Ba\u015Fkan\u0131",
    specialty: "Laboratuvar & Uygulamal\u0131 E\u011Fitim",
    avatarColor: "#6d28d9",
    initials: "BK",
    traitName: "Uygulama Lideri",
    traitDesc: "B\xF6l\xFCm aksiyonlar\u0131nda +1 AC \xB7 +%10 KP",
    perk: { kpiBonus: { AC: 1 }, kpBonusPct: 0.1 }
  },
  // 7. ÖİDB
  {
    id: "char_oidb_melis",
    roleId: "oidb",
    name: "Melis Erdem",
    title: "\xD6\u0130DB Daire Ba\u015Fkan\u0131",
    specialty: "Akademik Takvim & Bologna AKTS",
    avatarColor: "#0d9488",
    initials: "ME",
    traitName: "Kusursuz Takvim",
    traitDesc: "\xD6\u0130DB aksiyonlar\u0131nda +1 OM \xB7 +%10 KP",
    perk: { kpiBonus: { OM: 1 }, kpBonusPct: 0.1 }
  },
  {
    id: "char_oidb_onur",
    roleId: "oidb",
    name: "Onur Polat",
    title: "Uluslararas\u0131 Kay\u0131t Uzman\u0131",
    specialty: "Erasmus+ & Uluslararas\u0131 Hareketlilik",
    avatarColor: "#0f766e",
    initials: "OP",
    traitName: "K\xFCresel K\xF6pr\xFC",
    traitDesc: "\xD6\u0130DB aksiyonlar\u0131nda +1 AI",
    perk: { kpiBonus: { AI: 1 } }
  },
  // 8. Strateji Geliştirme
  {
    id: "char_strat_serkan",
    roleId: "strateji",
    name: "Serkan G\xFCne\u015F",
    title: "Strateji & B\xFCt\xE7e Ba\u015Fkan\u0131",
    specialty: "Mali S\xFCrd\xFCr\xFClebilirlik & \u015Eeffafl\u0131k",
    avatarColor: "#b45309",
    initials: "SG",
    traitName: "B\xFCt\xE7e Disiplini",
    traitDesc: "Aktif roldeyken bina maliyetinde -%8 indirim",
    perk: { buildDiscountPct: 0.08, kpiBonus: { MS: 1 } }
  },
  {
    id: "char_strat_neslihan",
    roleId: "strateji",
    name: "Neslihan Do\u011Fan",
    title: "Performans Analisti",
    specialty: "KPI \u0130zleme & Risk Y\xF6netimi",
    avatarColor: "#d97706",
    initials: "ND",
    traitName: "Kriz Kalkan\u0131",
    traitDesc: "Kriz cezalar\u0131nda -%20 \xB7 +%10 KP",
    perk: { crisisShieldPct: 0.2, kpBonusPct: 0.1 }
  },
  // 9. Yapı İşleri
  {
    id: "char_yapi_kemal",
    roleId: "yapi",
    name: "Y\xFCk. M\xFCh. Kemal Ta\u015F",
    title: "Ba\u015F Mimar",
    specialty: "Ye\u015Fil Kamp\xFCs & Altyap\u0131",
    avatarColor: "#b91c1c",
    initials: "KT",
    traitName: "H\u0131zl\u0131 \u015Eantiye",
    traitDesc: "Aktif roldeyken bina maliyetinde -%8 indirim",
    perk: { buildDiscountPct: 0.08, kpiBonus: { OM: 1 } }
  },
  {
    id: "char_yapi_seda",
    roleId: "yapi",
    name: "Mimar Seda K\u0131l\u0131\xE7",
    title: "S\xFCrd\xFCr\xFClebilirlik Uzman\u0131",
    specialty: "Enerji Verimlili\u011Fi & Eri\u015Filebilirlik",
    avatarColor: "#dc2626",
    initials: "SK",
    traitName: "Ye\u015Fil Tasar\u0131m",
    traitDesc: "Yap\u0131 aksiyonlar\u0131nda +1 PM & +1 OM",
    perk: { kpiBonus: { PM: 1, OM: 1 } }
  },
  // 10. Öğrenci Temsilcisi
  {
    id: "char_ogr_arda",
    roleId: "ogrenci",
    name: "Arda \xC7elik",
    title: "\xD6\u011Frenci Konseyi Ba\u015Fkan\u0131",
    specialty: "Kat\u0131l\u0131mc\u0131 Senato & Sosyal Etkinlik",
    avatarColor: "#ea580c",
    initials: "A\xC7",
    traitName: "\xD6\u011Frenci Sesi",
    traitDesc: "\xD6\u011Frenci aksiyonlar\u0131nda +1 OM \xB7 +%10 KP",
    perk: { kpiBonus: { OM: 1 }, kpBonusPct: 0.1 }
  },
  {
    id: "char_ogr_defne",
    roleId: "ogrenci",
    name: "Defne Y\u0131lmaz",
    title: "Topluluklar Koordinat\xF6r\xFC",
    specialty: "Giri\u015Fimcilik & Akran Mentorlu\u011Fu",
    avatarColor: "#f97316",
    initials: "DY",
    traitName: "Giri\u015Fimci Ruh",
    traitDesc: "\xD6\u011Frenci aksiyonlar\u0131nda +1 AI & +1 OM",
    perk: { kpiBonus: { AI: 1, OM: 1 } }
  }
];
var VALID_CHARACTER_IDS = new Set(RPG_CHARACTERS.map((c) => c.id));
function getCharacterById(charId) {
  return RPG_CHARACTERS.find((c) => c.id === charId);
}
function getDefaultCharacterForRole(roleId) {
  return RPG_CHARACTERS.find((c) => c.roleId === roleId) ?? RPG_CHARACTERS[0];
}
function characterLevelFromXp(xp) {
  const safe = Math.max(0, Math.floor(xp));
  let lvl = 1;
  while (lvl < 10 && safe >= lvl * lvl * 20) lvl++;
  return lvl;
}

// src/sim/Kademe3Content.ts
var GARDEN_MILESTONES = [
  {
    "id": "bahce_bilgelik_cinari",
    "name": "Bilgelik \xC7\u0131nar\u0131",
    "category": "agac",
    "description": "Ara\u015Ft\u0131rma (AC) \u2265 58 veya en az 2 rol aksiyonu tamamland\u0131\u011F\u0131nda a\xE7\u0131l\u0131r.",
    "flavor": "'Akademik Te\u015Fvik ve Q1 Yay\u0131n Yar\u0131\u015F\u0131' kart\u0131nda 'Q1 yay\u0131nlara ek BAP deste\u011Fi' se\xE7ildiyse.",
    "slotIndex": 0
  },
  {
    "id": "bahce_mezunlar_banki",
    "name": "Mezunlar Bank\u0131",
    "category": "bank",
    "description": "D\xF6nem 2'ye ula\u015F\u0131ld\u0131\u011F\u0131nda veya kamp\xFCste en az 6 bina bulundu\u011Funda a\xE7\u0131l\u0131r.",
    "flavor": "'Mezuniyet ve Kariyer Fuar\u0131' kart\u0131nda 'B\xFCy\xFCk fuar ve mezun bulu\u015Fmas\u0131' se\xE7ildiyse.",
    "slotIndex": 1
  },
  {
    "id": "bahce_proje_heykeli",
    "name": "Proje Me\u015Falesi Heykeli",
    "category": "heykel",
    "description": "Ara\u015Ft\u0131rma (AC) \u2265 64 veya kamp\xFCste bir Laboratuvar kuruldu\u011Funda a\xE7\u0131l\u0131r.",
    "flavor": "'B\xFCy\xFCk T\xDCB\u0130TAK / AB Projesi Kazan\u0131m\u0131' olay\u0131 ya\u015Fand\u0131ysa.",
    "slotIndex": 2
  },
  {
    "id": "bahce_akreditasyon_plaket_duvari",
    "name": "Akreditasyon Plaket Duvar\u0131",
    "category": "plaket",
    "description": "Akreditasyon (AK) \u2265 60 veya Akreditasyon Hatt\u0131 kombosu tetiklendi\u011Finde a\xE7\u0131l\u0131r.",
    "flavor": "'Y\xD6KAK Kurumsal Akreditasyon Denetimi' kart\u0131nda 'Kan\u0131t ve iyile\u015Ftirme seferberli\u011Fi' se\xE7ildiyse ve AK \u2265 70 ise.",
    "slotIndex": 3
  },
  {
    "id": "bahce_acik_hava_laboratuvari",
    "name": "A\xE7\u0131k Hava Laboratuvar\u0131",
    "category": "yapi",
    "description": "En az 2 bina sinerjisi ke\u015Ffedildi\u011Finde veya 2 Laboratuvar kuruldu\u011Funda a\xE7\u0131l\u0131r.",
    "flavor": "'Teknokent ve Sekt\xF6r \u0130\u015F Birli\u011Fi' kart\u0131nda 'Ortak laboratuvar\u0131 kur' se\xE7ildiyse.",
    "slotIndex": 4
  },
  {
    "id": "bahce_gunes_paneli_cardagi",
    "name": "G\xFCne\u015F Paneli \xC7arda\u011F\u0131",
    "category": "yapi",
    "description": "Kamp\xFCste hem Avlu hem Kafe birlikte bulundu\u011Funda a\xE7\u0131l\u0131r.",
    "flavor": "'Ye\u015Fil ve Yaya Kamp\xFCs D\xF6n\xFC\u015F\xFCm\xFC' senato g\xFCndemi kabul edildiyse.",
    "slotIndex": 5
  },
  {
    "id": "bahce_mezunlar_cesmesi",
    "name": "Mezunlar \xC7e\u015Fmesi",
    "category": "su_ogesi",
    "description": "Kasa \u2265 115 MB oldu\u011Funda veya \xDCniversite Kademe 2'ye y\xFCkseldi\u011Finde a\xE7\u0131l\u0131r.",
    "flavor": "'Mezun Ba\u011F\u0131\u015F Kampanyas\u0131' kart\u0131nda 'Kampanyay\u0131 ba\u015Flat, isim hakk\u0131n\u0131 ver' se\xE7ildiyse.",
    "slotIndex": 6
  },
  {
    "id": "bahce_odul_kuresi",
    "name": "\xD6d\xFCl K\xFCresi",
    "category": "anit",
    "description": "Akademik \u0130tibar (AI) \u2265 70 ve Ara\u015Ft\u0131rma (AC) \u2265 65 oldu\u011Funda a\xE7\u0131l\u0131r.",
    "flavor": "Akademik \u0130tibar \u2265 75 ve Ara\u015Ft\u0131rma \u2265 70 oldu\u011Funda.",
    "slotIndex": 7
  },
  {
    "id": "bahce_ogrenci_dostu_salincak",
    "name": "\xD6\u011Frenci Dostu Sal\u0131ncak K\xF6\u015Fesi",
    "category": "yapi",
    "description": "\xD6\u011Frenci Memnuniyeti (OM) \u2265 65 veya Spor Tesisi kuruldu\u011Funda a\xE7\u0131l\u0131r.",
    "flavor": "'Yemekhane ve Yurt Memnuniyet Krizi' kart\u0131nda 'Yemek ihalesini yenile, porsiyonu art\u0131r' se\xE7ildiyse.",
    "slotIndex": 8
  },
  {
    "id": "bahce_erasmus_dunya_kuresi",
    "name": "D\xFCnya Dostluk K\xFCresi",
    "category": "heykel",
    "description": "Ansiklopedi Quiz'de en az 3 soru \xE7\xF6z\xFCld\xFC\u011F\xFCnde veya \u0130tibar (AI) \u2265 62 oldu\u011Funda a\xE7\u0131l\u0131r.",
    "flavor": "'Erasmus+ \u0130kili Anla\u015Fma Teklifi' kart\u0131nda '\xDC\xE7 anla\u015Fmay\u0131 da imzala' se\xE7ildiyse.",
    "slotIndex": 9
  },
  {
    "id": "bahce_dayanisma_taslari",
    "name": "Dayan\u0131\u015Fma Ta\u015Flar\u0131",
    "category": "anit",
    "description": "Mali S\xFCrd\xFCr\xFClebilirlik (MS) \u2265 65 ve Personel Memnuniyeti (PM) \u2265 60 oldu\u011Funda a\xE7\u0131l\u0131r.",
    "flavor": "'B\xFCt\xE7e Kesintisi ve \xD6denek Krizi' kart\u0131nda 'Yat\u0131r\u0131mlar\u0131 dondur, hizmeti koru' se\xE7ildiyse.",
    "slotIndex": 10
  },
  {
    "id": "bahce_sprint_sampiyon_kubbesi",
    "name": "Sprint \u015Eampiyonlar\u0131 Kubbesi",
    "category": "anit",
    "description": "10 D\xF6nemlik Sprint 900+ TP ile tamamland\u0131\u011F\u0131nda a\xE7\u0131l\u0131r.",
    "flavor": "Herhangi bir haftal\u0131k 10 d\xF6nem sprintte Alt\u0131n madalya kazan\u0131ld\u0131ysa.",
    "slotIndex": 11
  }
];
var ENCYCLOPEDIA_QUIZ = [
  {
    "id": "q_senato_yk",
    "question": "2547 say\u0131l\u0131 Y\xFCksek\xF6\u011Fretim Kanunu'na g\xF6re \xFCniversitenin e\u011Fitim-\xF6\u011Fretim, bilimsel ara\u015Ft\u0131rma ve yay\u0131n faaliyetlerinde en \xFCst akademik karar organ\u0131 hangisidir?",
    "options": [
      "\xDCniversite Senatosu",
      "\xDCniversite Y\xF6netim Kurulu",
      "Genel Sekreterlik",
      "Strateji Geli\u015Ftirme Daire Ba\u015Fkanl\u0131\u011F\u0131"
    ],
    "correctIndex": 0,
    "explanation": "\xDCniversite Senatosu akademik konularda en \xFCst karar organ\u0131d\u0131r; Y\xF6netim Kurulu ise idari ve mali uygulamalarda Rekt\xF6re yard\u0131mc\u0131 olur."
  },
  {
    "id": "q_yokak",
    "question": "T\xFCrkiye'de y\xFCksek\xF6\u011Fretim kurumlar\u0131n\u0131n kurumsal d\u0131\u015F de\u011Ferlendirme ve akreditasyon s\xFCre\xE7lerini y\xFCr\xFCten ba\u011F\u0131ms\u0131z kamu kurumu hangisidir?",
    "options": [
      "\xD6SYM",
      "Y\xD6KAK",
      "T\xDCB\u0130TAK",
      "KPSS Merkezi"
    ],
    "correctIndex": 1,
    "explanation": "Y\xFCksek\xF6\u011Fretim Kalite Kurulu (Y\xD6KAK), \xFCniversitelerin kalite g\xFCvence sistemlerini ve kurumsal akreditasyonlar\u0131n\u0131 de\u011Ferlendirir."
  },
  {
    "id": "q_akts",
    "question": "Bologna S\xFCreci kapsam\u0131nda bir akademik y\u0131lda tam zamanl\u0131 bir lisans \xF6\u011Frencisinin standart i\u015F y\xFCk\xFC ka\xE7 AKTS (ECTS) kredisine kar\u015F\u0131l\u0131k gelir?",
    "options": [
      "30 AKTS",
      "45 AKTS",
      "60 AKTS",
      "90 AKTS"
    ],
    "correctIndex": 2,
    "explanation": "Bir akademik y\u0131l (G\xFCz + Bahar) 60 AKTS, d\xF6rt y\u0131ll\u0131k bir lisans program\u0131 ise toplam 240 AKTS kredisinden olu\u015Fur."
  },
  {
    "id": "q_bap",
    "question": "\xDCniversite b\xFCnyesinde \xF6\u011Fretim \xFCyelerinin bilimsel ara\u015Ft\u0131rma projelerini \xF6z kaynaklarla destekleyen birim k\u0131saca nas\u0131l adland\u0131r\u0131l\u0131r?",
    "options": [
      "\xD6\u0130DB",
      "SKS",
      "BAP",
      "EBYS"
    ],
    "correctIndex": 2,
    "explanation": "Bilimsel Ara\u015Ft\u0131rma Projeleri (BAP) Koordinasyon Birimi, \xFCniversite i\xE7i ara\u015Ft\u0131rma fonlar\u0131n\u0131 ve proje desteklerini y\xF6netir."
  },
  {
    "id": "q_sks",
    "question": "Kamp\xFCste beslenme, bar\u0131nma, sa\u011Fl\u0131k, spor ve \xF6\u011Frenci topluluklar\u0131 hizmetlerinden sorumlu daire ba\u015Fkanl\u0131\u011F\u0131 hangisidir?",
    "options": [
      "Sa\u011Fl\u0131k, K\xFClt\xFCr ve Spor (SKS)",
      "\xD6\u011Frenci \u0130\u015Fleri (\xD6\u0130DB)",
      "Yap\u0131 \u0130\u015Fleri ve Teknik",
      "Bilgi \u0130\u015Flem"
    ],
    "correctIndex": 0,
    "explanation": "SKS Daire Ba\u015Fkanl\u0131\u011F\u0131 yemekhane, yurt/sosyal tesis, kul\xFCp etkinlikleri ve kamp\xFCs ya\u015Fam kalitesini y\xFCr\xFCt\xFCr."
  },
  {
    "id": "q_oidb",
    "question": "Akademik takvim, ders kay\u0131tlar\u0131, kontenjan/doluluk takibi ve diploma i\u015Flemlerini y\xFCr\xFCten temel idari birim hangisidir?",
    "options": [
      "Strateji Geli\u015Ftirme",
      "\xD6\u011Frenci \u0130\u015Fleri Daire Ba\u015Fkanl\u0131\u011F\u0131 (\xD6\u0130DB)",
      "K\xFCt\xFCphane ve Dok\xFCmantasyon",
      "Personel Daire Ba\u015Fkanl\u0131\u011F\u0131"
    ],
    "correctIndex": 1,
    "explanation": "\xD6\u0130DB \xF6\u011Frencinin \xFCniversiteye giri\u015Finden mezuniyetine kadar t\xFCm kay\u0131t, takvim ve mezuniyet s\xFCre\xE7lerini y\xF6netir."
  },
  {
    "id": "q_oran",
    "question": "\xD6\u011Frenci / Akademisyen oran\u0131n\u0131n a\u015F\u0131r\u0131 y\xFCkselmesi (\xF6r. 35:1 \xFCst\xFC) \xFCniversite y\xF6netiminde \xF6ncelikle hangi riski tetikler?",
    "options": [
      "Ara\u015Ft\u0131rma fonlar\u0131n\u0131n otomatik ikiye katlanmas\u0131",
      "E\u011Fitim kalitesi ve \xF6\u011Frenci memnuniyetinde d\xFC\u015F\xFC\u015F",
      "Bina bak\u0131m giderlerinin s\u0131f\u0131rlanmas\u0131",
      "K\xFCt\xFCphane kapasitesinin artmas\u0131"
    ],
    "correctIndex": 1,
    "explanation": "A\u015F\u0131r\u0131 kalabal\u0131k s\u0131n\u0131flar ve y\xFCksek dan\u0131\u015Fmanl\u0131k y\xFCk\xFC hem akademik kaliteyi hem de \xF6\u011Frenci ve personel memnuniyetini h\u0131zla d\xFC\u015F\xFCr\xFCr."
  },
  {
    "id": "q_vakif_devlet",
    "question": "T\xFCrkiye'de vak\u0131f \xFCniversitelerinin mali yap\u0131s\u0131n\u0131 devlet \xFCniversitelerinden ay\u0131ran temel gelir unsuru hangisidir?",
    "options": [
      "Merkezi b\xFCt\xE7eden tam hazine \xF6dene\u011Fi",
      "\xD6\u011Frenim \xFCcretleri, burs dengesi ve vak\u0131f katk\u0131lar\u0131",
      "Belediye vergileri",
      "Sadece yemekhane gelirleri"
    ],
    "correctIndex": 1,
    "explanation": "Vak\u0131f \xFCniversiteleri \xF6\u011Frenim \xFCcreti ve burs dengesiyle finanse edilirken, devlet \xFCniversitelerinin ana kayna\u011F\u0131 merkezi b\xFCt\xE7e \xF6denekleridir."
  },
  {
    "id": "q_q1",
    "question": "Akademik yay\u0131nc\u0131l\u0131kta bir derginin kendi alan\u0131ndaki etki fakt\xF6r\xFC s\u0131ralamas\u0131nda en \xFCst %25'lik dilimde yer almas\u0131 nas\u0131l ifade edilir?",
    "options": [
      "Q1",
      "Q4",
      "TR-100",
      "B-S\u0131n\u0131f\u0131"
    ],
    "correctIndex": 0,
    "explanation": "Q1 (Quartile 1), alan\u0131ndaki en y\xFCksek etki de\u011Ferine sahip ilk %25'lik uluslararas\u0131 hakemli dergi grubunu ifade eder."
  },
  {
    "id": "q_teknokent",
    "question": "\xDCniversite laboratuvarlar\u0131 ile sanayi kurulu\u015Flar\u0131n\u0131n ortak Ar-Ge ve giri\u015Fimcilik y\xFCr\xFCtt\xFC\u011F\xFC b\xF6lgeye ne ad verilir?",
    "options": [
      "Teknoloji Geli\u015Ftirme B\xF6lgesi (Teknokent)",
      "A\xE7\u0131k\xF6\u011Fretim Merkezi",
      "Genel Evrak Ar\u015Fivi",
      "Rekt\xF6rl\xFCk Protokol Alan\u0131"
    ],
    "correctIndex": 0,
    "explanation": "Teknokentler \xFCniversite-sanayi i\u015F birli\u011Fini, patent \xFCretimini ve \xF6\u011Frenci/akademisyen giri\u015Fimcili\u011Fini destekler."
  },
  {
    "id": "q_genel_sekreter",
    "question": "\xDCniversitenin t\xFCm idari te\u015Fkilat\u0131n\u0131n (daire ba\u015Fkanl\u0131klar\u0131n\u0131n) e\u015Fg\xFCd\xFCm\xFCnden ve Senato/Y\xF6netim Kurulu raport\xF6rl\xFC\u011F\xFCnden kim sorumludur?",
    "options": [
      "Dekan",
      "Genel Sekreter",
      "B\xF6l\xFCm Ba\u015Fkan\u0131",
      "\xD6\u011Frenci Temsilcisi"
    ],
    "correctIndex": 1,
    "explanation": "Genel Sekreter, \xFCniversite idari te\u015Fkilat\u0131n\u0131n ba\u015F\u0131d\u0131r ve \xFCst kurullarda oy hakk\u0131 olmaks\u0131z\u0131n raport\xF6rl\xFCk yapar."
  },
  {
    "id": "q_erasmus",
    "question": "Avrupa y\xFCksek\xF6\u011Fretim alan\u0131nda \xF6\u011Frenci ve akademisyen hareketlili\u011Fini destekleyen uluslararas\u0131 de\u011Fi\u015Fim program\u0131 hangisidir?",
    "options": [
      "Erasmus+",
      "KPSS+",
      "YKS-Global",
      "BAP-EU"
    ],
    "correctIndex": 0,
    "explanation": "Erasmus+ program\u0131 ikili anla\u015Fmalarla \xF6\u011Frenci ve \xF6\u011Fretim elemanlar\u0131n\u0131n yurtd\u0131\u015F\u0131nda e\u011Fitim, staj ve ders verme hareketlili\u011Fini sa\u011Flar."
  }
];
var QUIZ_KP_REWARD = 15;

// src/data/schema.ts
var BUILDING_DEFS = {
  derslik: { id: "derslik", name: "Derslik", cost: 12, upkeep: 0.5, studentCap: 600, dormCap: 0, facultyCap: 20, footprint: [2, 2], buildableBy: ["rektor", "yapi"] },
  laboratuvar: { id: "laboratuvar", name: "Laboratuvar", cost: 18, upkeep: 1, studentCap: 120, dormCap: 0, facultyCap: 10, footprint: [2, 2], buildableBy: ["rektor", "yapi"] },
  kutuphane: { id: "kutuphane", name: "K\xFCt\xFCphane", cost: 20, upkeep: 0.8, studentCap: 300, dormCap: 0, facultyCap: 0, footprint: [3, 2], buildableBy: ["rektor", "yapi"] },
  yurt: { id: "yurt", name: "Yurt", cost: 25, upkeep: 1.2, studentCap: 0, dormCap: 600, facultyCap: 0, footprint: [2, 3], buildableBy: ["rektor", "yapi"] },
  kafe: { id: "kafe", name: "Kafe / Yemekhane", cost: 8, upkeep: 0.4, studentCap: 400, dormCap: 0, facultyCap: 0, footprint: [2, 1], buildableBy: ["rektor", "yapi"] },
  kule: { id: "kule", name: "Kule / \u0130dari Bina", cost: 15, upkeep: 0.6, studentCap: 0, dormCap: 0, facultyCap: 40, footprint: [1, 1], buildableBy: ["rektor", "yapi"] },
  avlu: { id: "avlu", name: "Avlu / Meydan", cost: 3, upkeep: 0.1, studentCap: 800, dormCap: 0, facultyCap: 0, footprint: [2, 2], buildableBy: ["rektor", "yapi"] },
  amfi: { id: "amfi", name: "Amfi", cost: 14, upkeep: 0.6, studentCap: 500, dormCap: 0, facultyCap: 0, footprint: [2, 2], buildableBy: ["rektor", "yapi"] },
  spor: { id: "spor", name: "Spor / Sosyal Tesis", cost: 16, upkeep: 0.9, studentCap: 300, dormCap: 0, facultyCap: 0, footprint: [3, 2], buildableBy: ["rektor", "yapi"] }
};
var SYNERGY_RULES = [
  { id: "saatKulesi", name: "Saat Kulesi / Rekt\xF6rl\xFCk", requires: ["derslik", "kule"], adjacency: "orthogonal", maxActive: 3, incomeMultipliers: { industry: 1.03 }, kpiBonus: { AI: 4, AK: 2 } },
  { id: "arastirmaEnstitusu", name: "Ara\u015Ft\u0131rma Enstit\xFCs\xFC", requires: ["laboratuvar", "avlu"], adjacency: "orthogonal", maxActive: 3, incomeMultipliers: { project: 1.25 }, kpiBonus: { AC: 5 } },
  { id: "yasamMerkezi", name: "\xD6\u011Frenci Ya\u015Fam Merkezi", requires: ["yurt", "kafe"], adjacency: "orthogonal", maxActive: 3, incomeMultipliers: { sks: 1.15 }, kpiBonus: { OM: 4 } },
  { id: "senlikAmfisi", name: "\u015Eenlik Amfisi", requires: ["amfi", "avlu"], adjacency: "orthogonal", maxActive: 3, incomeMultipliers: { industry: 1.05 }, kpiBonus: { OM: 3, AI: 2, PM: 1 } },
  { id: "calismaKompleksi", name: "Akademik \xC7al\u0131\u015Fma Kompleksi", requires: ["kutuphane", "derslik"], adjacency: "orthogonal", maxActive: 2, incomeMultipliers: {}, kpiBonus: { AK: 3, AC: 2, OM: 2 } }
];
var ROLE_CONFIGS = [
  {
    id: "rektor",
    name: "Rekt\xF6r",
    group: "akademik",
    canBuild: ["derslik", "laboratuvar", "kutuphane", "yurt", "kafe", "kule", "avlu", "amfi", "spor"],
    canRequest: [],
    actions: [{ id: "butce", label: "Y\u0131ll\u0131k b\xFCt\xE7eyi onayla", period: "yillik", cooldownTerms: 3 }, { id: "kadro", label: "Kadro tahsis et", period: "donemlik", cooldownTerms: 1 }, { id: "oncelik", label: "Stratejik \xF6ncelik se\xE7", period: "yillik", cooldownTerms: 3 }, { id: "kriz", label: "Kriz paketi ba\u015Flat", period: "anlik", cooldownTerms: 2 }],
    approvals: ["Senato", "\xDCYK", "Y\xD6K / Strateji B\xFCt\xE7e (devlet)", "M\xFCtevelli Heyeti (vak\u0131f)"],
    goals: [{ id: "r1", label: "3 y\u0131lda \xFCst kademeye \xE7\u0131k", reward: 3 }, { id: "r2", label: "MS \u2265 55 iken AI +10", kpi: "AI", target: 10, reward: 2 }],
    affects: ["MS", "AI", "PM"],
    aiPolicy: "balancedGrowth"
  },
  {
    id: "dekan",
    name: "Dekan",
    group: "akademik",
    canBuild: [],
    canRequest: ["derslik", "laboratuvar", "amfi"],
    actions: [{ id: "pay", label: "Fak\xFClte b\xFCt\xE7e pay\u0131n\u0131 da\u011F\u0131t", period: "yillik", cooldownTerms: 3 }, { id: "akred", label: "Program akreditasyonu ba\u015Fvurusu", period: "donemlik", cooldownTerms: 2 }, { id: "kadroTalep", label: "\xD6\u011Fretim \xFCyesi talebi", period: "donemlik", cooldownTerms: 1 }, { id: "sektor", label: "Sekt\xF6r bulu\u015Fmas\u0131", period: "donemlik", cooldownTerms: 2 }],
    approvals: ["Fak\xFClte Kurulu", "Fak\xFClte Y\xF6netim Kurulu", "Senato"],
    goals: [{ id: "d1", label: "Bir program\u0131 akredite ettir", kpi: "AK", target: 60, reward: 3 }, { id: "d2", label: "Oran\u0131 25 alt\u0131nda tut", reward: 2 }],
    affects: ["AK", "AC", "OM"],
    aiPolicy: "facultyBalance"
  },
  {
    id: "bolum",
    name: "B\xF6l\xFCm Ba\u015Fkan\u0131",
    group: "akademik",
    canBuild: [],
    canRequest: ["derslik", "laboratuvar"],
    actions: [{ id: "yuk", label: "Ders y\xFCk\xFCn\xFC dengele", period: "donemlik", cooldownTerms: 1 }, { id: "kont", label: "Kontenjan \xF6nerisi", period: "yillik", cooldownTerms: 3 }, { id: "mufredat", label: "M\xFCfredat\u0131 g\xFCncelle", period: "yillik", cooldownTerms: 3 }, { id: "seminer", label: "Seminer / proje pazar\u0131", period: "donemlik", cooldownTerms: 1 }],
    approvals: ["B\xF6l\xFCm Kurulu", "B\xF6l\xFCm Akademik Kurulu", "Dekan"],
    goals: [{ id: "b1", label: "Ders y\xFCk\xFC dengesizli\u011Fi < %10", reward: 2 }, { id: "b2", label: "2 BAP projesi", kpi: "AC", reward: 2 }],
    affects: ["AK", "OM", "AC"],
    aiPolicy: "scheduleBalance"
  },
  {
    id: "profesor",
    name: "Profes\xF6r / Ara\u015Ft\u0131rmac\u0131",
    group: "akademik",
    canBuild: [],
    canRequest: ["laboratuvar"],
    actions: [{ id: "bap", label: "BAP ba\u015Fvurusu", period: "donemlik", cooldownTerms: 1 }, { id: "tubitak", label: "T\xDCB\u0130TAK / AB ba\u015Fvurusu", period: "donemlik", cooldownTerms: 2 }, { id: "yayin", label: "Yay\u0131n / patent \xFCret", period: "donemlik", cooldownTerms: 1 }, { id: "lisansustu", label: "Lisans\xFCst\xFC \xF6\u011Frenci al", period: "yillik", cooldownTerms: 3 }],
    approvals: ["BAP Komisyonu", "Etik Kurul", "T\xDCB\u0130TAK / AB"],
    goals: [{ id: "p1", label: "2 y\u0131lda 4 nitelikli yay\u0131n", reward: 3 }, { id: "p2", label: "D\u0131\u015F fonlu proje kazan", reward: 2 }],
    affects: ["AC", "AI", "PM"],
    aiPolicy: "researchSeeking"
  },
  {
    id: "ogrenci",
    name: "\xD6\u011Frenci (Temsilci)",
    group: "ogrenci",
    optional: true,
    canBuild: [],
    canRequest: ["avlu", "kafe", "spor"],
    actions: [{ id: "talep", label: "Talep g\xFCndemi olu\u015Ftur", period: "anlik", cooldownTerms: 1 }, { id: "kulup", label: "Kul\xFCp / \u015Fenlik \xF6ner", period: "donemlik", cooldownTerms: 1 }, { id: "anket", label: "Geri bildirim topla", period: "donemlik", cooldownTerms: 1 }, { id: "mentor", label: "Akran mentorlu\u011Fu", period: "donemlik", cooldownTerms: 2 }],
    approvals: ["\xD6\u011Frenci Konseyi", "Senato (temsilci kat\u0131l\u0131m\u0131)", "SKS"],
    goals: [{ id: "o1", label: "OM +5", kpi: "OM", target: 5, reward: 2 }, { id: "o2", label: "\u015Eenlik Amfisi sinerjisini etkinle\u015Ftir", reward: 2 }],
    affects: ["OM", "AK"],
    aiPolicy: "studentVoice"
  },
  {
    id: "genelsekreter",
    name: "Genel Sekreter",
    group: "idari",
    canBuild: [],
    canRequest: ["kule"],
    actions: [{ id: "idari", label: "\u0130dari personeli da\u011F\u0131t", period: "donemlik", cooldownTerms: 1 }, { id: "gundem", label: "Kurul g\xFCndemi ve uygulama", period: "anlik", cooldownTerms: 0 }, { id: "satin", label: "Sat\u0131n alma s\xFCre\xE7leri", period: "anlik", cooldownTerms: 0 }, { id: "surec", label: "S\xFCre\xE7 iyile\u015Ftirme", period: "donemlik", cooldownTerms: 2 }],
    approvals: ["\xDCYK", "Rekt\xF6r"],
    goals: [{ id: "g1", label: "\u0130\u015Flem s\xFCresini k\u0131salt (PM +3)", kpi: "PM", target: 3, reward: 2 }],
    affects: ["PM", "MS"],
    aiPolicy: "processCoordinator"
  },
  {
    id: "oidb",
    name: "\xD6\u0130DB",
    group: "idari",
    canBuild: [],
    canRequest: ["kule"],
    actions: [{ id: "doluluk", label: "Kontenjan ve doluluk analizi", period: "yillik", cooldownTerms: 3 }, { id: "takvim", label: "Akademik takvim", period: "donemlik", cooldownTerms: 1 }, { id: "yos", label: "Uluslararas\u0131 \xF6\u011Frenci kampanyas\u0131", period: "yillik", cooldownTerms: 3 }, { id: "mezun", label: "Mezun takip sistemi", period: "donemlik", cooldownTerms: 2 }],
    approvals: ["Senato", "Y\xD6K"],
    goals: [{ id: "s1", label: "Doluluk > %90", reward: 2 }, { id: "s2", label: "Uluslararas\u0131 \xF6\u011Frenci pay\u0131 +3 puan", reward: 2 }],
    affects: ["KAP", "OM", "MS"],
    aiPolicy: "enrollmentBalance"
  },
  {
    id: "sks",
    name: "SKS",
    group: "idari",
    canBuild: [],
    canRequest: ["yurt", "kafe", "spor"],
    actions: [{ id: "yemek", label: "Yemek / yurt dengesi", period: "donemlik", cooldownTerms: 1 }, { id: "burs", label: "Burs da\u011F\u0131t\u0131m\u0131", period: "donemlik", cooldownTerms: 1 }, { id: "senlik", label: "\u015Eenlik ve spor etkinli\u011Fi", period: "donemlik", cooldownTerms: 2 }, { id: "topluluk", label: "Topluluk deste\u011Fi", period: "donemlik", cooldownTerms: 1 }],
    approvals: ["SKS Y\xF6netim Kurulu", "Rekt\xF6r", "Strateji Geli\u015Ftirme"],
    goals: [{ id: "k1", label: "OM \u2265 70", kpi: "OM", target: 70, reward: 3 }, { id: "k2", label: "Yurt kar\u015F\u0131lama > %80", reward: 2 }],
    affects: ["OM", "MS"],
    aiPolicy: "campusLife"
  },
  {
    id: "strateji",
    name: "Strateji Geli\u015Ftirme",
    group: "idari",
    canBuild: [],
    canRequest: [],
    actions: [{ id: "rapor", label: "B\xFCt\xE7e ger\xE7ekle\u015Fme raporu", period: "donemlik", cooldownTerms: 1 }, { id: "aktarim", label: "\xD6denek aktar\u0131m\u0131 \xF6ner", period: "donemlik", cooldownTerms: 1 }, { id: "uygunluk", label: "Yat\u0131r\u0131m uygunluk kontrol\xFC", period: "anlik", cooldownTerms: 0 }, { id: "uyari", label: "Mali risk erken uyar\u0131s\u0131", period: "anlik", cooldownTerms: 0 }],
    approvals: ["Rekt\xF6r", "\xDCYK", "Strateji ve B\xFCt\xE7e Ba\u015Fkanl\u0131\u011F\u0131 (devlet)", "M\xFCtevelli Heyeti (vak\u0131f)"],
    goals: [{ id: "m1", label: "MS \u2265 60", kpi: "MS", target: 60, reward: 3 }, { id: "m2", label: "Sapma < %5", reward: 2 }],
    affects: ["MS"],
    aiPolicy: "fiscalWatch"
  },
  {
    id: "yapi",
    name: "Yap\u0131 \u0130\u015Fleri ve Teknik",
    group: "idari",
    canBuild: ["derslik", "laboratuvar", "kutuphane", "yurt", "kafe", "kule", "avlu", "amfi", "spor"],
    canRequest: [],
    actions: [{ id: "insaat", label: "\u0130n\u015Faat ba\u015Flat", period: "anlik", cooldownTerms: 0 }, { id: "bakim", label: "Bak\u0131m-onar\u0131m program\u0131", period: "donemlik", cooldownTerms: 1 }, { id: "enerji", label: "Enerji verimlili\u011Fi (\u2212%8 bak\u0131m)", period: "yillik", cooldownTerms: 6 }, { id: "sinerji", label: "Sinerji yerle\u015Fimi planla", period: "anlik", cooldownTerms: 0 }],
    approvals: ["\u0130hale Komisyonu", "Rekt\xF6r", "M\xFCtevelli Heyeti (vak\u0131f)"],
    goals: [{ id: "y1", label: "Y\xFCk 0,75\u20130,95", kpi: "KAP", reward: 2 }, { id: "y2", label: "3 sinerji etkinle\u015Ftir", reward: 3 }],
    affects: ["KAP", "MS", "OM"],
    aiPolicy: "campusPlanner"
  }
];
var TERM_BALANCE = {
  inflationPerYear: 0.02,
  summer: { centralState: 0.95, tuitionState: 0.4, tuitionVakif: 0.2, revolving: 0.7, project: 0.5, sks: 0.5, industry: 0.6, personnel: 1, maintenance: 1.15, labLibrary: 0.6, scholarshipSks: 0.5, rdCofinance: 0.6, construction: 1.2 },
  crisis: { debtLimitTerms: 2, supervisionTerms: 3, bankruptcyTerms: 5, bankruptcyCashFactor: 2, supervisionPenalty: 0.05 },
  kpiAlpha: { MS: 0.5, AI: 0.15, AK: 0.3, AC: 0.3, OM: 0.35, PM: 0.35 },
  ratioWarn: 25,
  ratioCrisis: 35,
  idealLoad: 0.85,
  profiles: {
    devlet: {
      startQuota: 3e3,
      startFaculty: 130,
      startCash: 100,
      startTreasury: 0,
      rdShare: 0.08,
      bursShare: 0.06,
      scholarshipSensitivity: 0.5,
      revenue: { centralFixed: 12, centralPerStudent: 65e-4, centralPerFaculty: 0.13, tuitionPerStudent: 25e-4, revolvingPerStudent: 15e-4, projectPerFaculty: 0.05, sksDormShare: 0.15, sksPerStudent: 6e-4, industryPerFaculty: 0.012 },
      expense: { facultySalary: 0.28, adminSalary: 0.14, adminPerFaculty: 0.6, incentiveRate: 0.04 },
      construction: { yavas: { mult: 1, lag: 2 }, normal: { mult: 1, lag: 1 }, hizli: { mult: 1.12, lag: 1 } },
      rescue: { fraction: 0.75, cap: 30, cooldown: 4, kpiPenalty: 2 },
      maxHireRate: 0.08,
      startCounts: { derslik: 3, laboratuvar: 1, kutuphane: 1, yurt: 1, kafe: 1, kule: 1, avlu: 1, amfi: 0, spor: 0 },
      startKpis: { MS: 60, AI: 35, AK: 40, AC: 25, OM: 55, PM: 55 }
    },
    vakif: {
      startQuota: 2e3,
      startFaculty: 90,
      startCash: 85,
      startTreasury: 150,
      rdShare: 0.06,
      bursShare: 0.2,
      scholarshipSensitivity: 1,
      treasuryAccrualPerSummer: 12,
      revenue: { centralFixed: 0, centralPerStudent: 0, centralPerFaculty: 0, tuitionPerStudent: 0.045, revolvingPerStudent: 8e-4, projectPerFaculty: 0.03, sksDormShare: 0.2, sksPerStudent: 6e-4, industryPerFaculty: 0.01 },
      expense: { facultySalary: 0.3, adminSalary: 0.15, adminPerFaculty: 0.5, incentiveRate: 0.03 },
      construction: { yavas: { mult: 1, lag: 1 }, normal: { mult: 1, lag: 1 }, hizli: { mult: 1.1, lag: 0 } },
      rescue: { fraction: 0.15, cap: 45, cooldown: 4, kpiPenalty: 3 },
      maxHireRate: 0.12,
      startCounts: { derslik: 2, laboratuvar: 1, kutuphane: 1, yurt: 0, kafe: 1, kule: 1, avlu: 1, amfi: 0, spor: 0 },
      startKpis: { MS: 50, AI: 30, AK: 35, AC: 20, OM: 55, PM: 55 }
    }
  }
};

// src/data/events.types.ts
function applyEffects(kpi, effects) {
  const next = { ...kpi };
  for (const key of Object.keys(effects)) {
    next[key] = Math.min(100, Math.max(0, next[key] + (effects[key] ?? 0)));
  }
  return next;
}
var STAKEHOLDER_WEIGHTS = {
  yonetim: 3,
  fenMuh: 2,
  sosyal: 2,
  ogrenci: 1,
  idari: 1
};
function resolveSenateVote(agenda, lobbyShift = 0) {
  let support = 0;
  let total = 0;
  for (const block of Object.keys(STAKEHOLDER_WEIGHTS)) {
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

// src/sim/EventVariety.ts
var EVENT_RULES_V1 = 1;
var EVENT_RULES_V2 = 2;
var RECENT_SHOW_WINDOW = 12;
var SWIPE_RECENT_WINDOW = 12;
var FOLLOW_UP_RULES = {
  kk41: { eventId: "kk04", choiceIds: ["a", "b", "c"], delayMin: 1, delayMax: 2 },
  kk42: { eventId: "kk02", choiceIds: ["a"], delayMin: 1, delayMax: 2 },
  kk43: { eventId: "kk06", choiceIds: ["a", "b", "c"], delayMin: 1, delayMax: 2 },
  kk44: { eventId: "kk11", choiceIds: ["b"], delayMin: 1, delayMax: 2 },
  kk45: { eventId: "kk13", choiceIds: ["a"], delayMin: 3, delayMax: 3 },
  kk46: { eventId: "kk01", choiceIds: ["a", "b", "c"], delayMin: 1, delayMax: 2 },
  kk47: { eventId: "kk01", choiceIds: ["b", "c"], delayMin: 1, delayMax: 2 },
  kk48: { eventId: "kk03", choiceIds: ["a", "b"], delayMin: 1, delayMax: 2, requiresWonProject: true },
  buyuk_cocuk_universitesi: { eventId: "kk39", choiceIds: ["a", "b"], delayMin: 1, delayMax: 2 }
};
var TEXT_VARIANTS = {
  kk41: {
    a: "\xDCnl\xFC sanat\xE7\u0131n\u0131n menajeri s\xF6zle\u015Fmede olmayan ek \xFCcret talep ediyor.",
    b: "Yerel grup se\xE7ilmi\u015Fti; \xF6\u011Frenciler gelecek y\u0131l daha b\xFCy\xFCk bir sahne i\xE7in imza topluyor.",
    c: "\u015Eenlik k\xFC\xE7\xFCk \xF6l\xE7ekli yap\u0131lm\u0131\u015Ft\u0131; konsey 'bu y\u0131l hi\xE7 konser yoktu' diye tepkili."
  }
};
var ANNUAL_BIG_EVENTS = /* @__PURE__ */ new Set(["buyuk_guz_acilisi", "buyuk_bahar_senligi", "buyuk_mezuniyet"]);
function eventCategory(ev) {
  if (ev.type === "karar_karti") return ev.category;
  if (ev.type === "senato_gundemi") return "senato";
  if (ev.type === "rol_olayi") return "rol";
  return ev.category;
}
function eventTone(ev) {
  if (ev.type === "karar_karti") return ev.tone ?? "yonetim";
  if (ev.type === "senato_gundemi") return "yonetim";
  if (ev.type === "rol_olayi") return "yonetim";
  return ev.kind;
}
function eventWeight(ev) {
  if (ev.type === "karar_karti") return Math.max(1, ev.weight || 1);
  if (ev.type === "senato_gundemi") return 5;
  if (ev.type === "rol_olayi") return 6;
  return 4;
}
function eventCooldownTerms(ev) {
  if (ev.type === "karar_karti") return Math.max(3, ev.cooldownTerms || 3);
  if (ev.type === "senato_gundemi") return Math.max(4, ev.cooldownTerms || 4);
  if (ev.type === "rol_olayi") return Math.max(3, ev.cooldownTerms || 2);
  return 3;
}
function eventMatchesRole(ev, role) {
  if (ev.type === "rol_olayi") return ev.role === role;
  if (ev.type === "karar_karti" || ev.type === "senato_gundemi") {
    return ev.roles.includes(role);
  }
  return false;
}
function seasonsOf(ev) {
  if (ev.type === "buyuk_olay") {
    if (ev.season === "her_donem") return null;
    return [ev.season];
  }
  return ev.seasons;
}
function matchesSeason(ev, season) {
  const seasons = seasonsOf(ev);
  if (!seasons || seasons.length === 0) return true;
  return seasons.includes(season);
}
function kpiSatisfies(kpis, bound, mode) {
  if (!bound) return true;
  for (const [key, raw] of Object.entries(bound)) {
    if (typeof raw !== "number") continue;
    const value = kpis[key];
    if (mode === "min" && value < raw) return false;
    if (mode === "max" && value > raw) return false;
  }
  return true;
}
function triggerSatisfied(trigger, campus, historyIds, opts) {
  if (!trigger) return true;
  if (trigger.season && trigger.season !== "her_donem" && trigger.season !== campus.season) return false;
  if (trigger.seasons && trigger.seasons.length > 0 && !trigger.seasons.includes(campus.season)) return false;
  if (!opts?.ignorePhase && trigger.phase && trigger.phase !== "donem_basi") {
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
function applyTextVariant(ev, decisions) {
  if (ev.type !== "karar_karti") return ev;
  const variants = TEXT_VARIANTS[ev.id];
  if (!variants) return ev;
  const rule = FOLLOW_UP_RULES[ev.id];
  const sourceId = rule?.eventId ?? ev.trigger.afterEvent;
  if (!sourceId) return ev;
  const prior = [...decisions].reverse().find((d) => d.id === sourceId);
  const variant = prior ? variants[prior.choice] : void 0;
  if (!variant) return ev;
  return { ...ev, situation: variant + " " + ev.situation };
}
function queueFollowUpsForDecision(sourceId, choiceId, tick, rng, alreadyQueued, resolvedIds) {
  const queued = [];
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
function lastSeenTick(id, shows) {
  for (let i = shows.length - 1; i >= 0; i--) {
    if (shows[i].id === id) return shows[i].tick;
  }
  return -1;
}
function timesSeen(id, shows) {
  let n = 0;
  for (const s of shows) if (s.id === id) n++;
  return n;
}
function weightedPick(items, weightOf, rng) {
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
function pickVariedEvent(ctx) {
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
  const window2 = Math.min(RECENT_SHOW_WINDOW, Math.max(0, Math.floor(baseEligible.length / 2)));
  const recentWindow = new Set(ctx.shows.slice(-window2).map((s) => s.id));
  const filterRecent = (pool2) => pool2.filter((ev) => !recentWindow.has(ev.id));
  const filterTone = (pool2) => {
    if (lastTwo.length === 0) return pool2;
    const cats = new Set(lastTwo.map((s) => s.category));
    const tones = new Set(lastTwo.map((s) => s.tone));
    const varied = pool2.filter((ev) => !cats.has(eventCategory(ev)) && !tones.has(eventTone(ev)));
    return varied.length > 0 ? varied : pool2;
  };
  let pool = filterTone(filterRecent(baseEligible));
  if (pool.length === 0) pool = filterRecent(baseEligible);
  if (pool.length === 0) pool = baseEligible;
  if (pool.length === 0) {
    const fallback = ctx.events.filter((ev) => ev.type !== "buyuk_olay" && !ctx.shownThisTerm.has(ev.id) && matchesSeason(ev, ctx.campus.season)).filter((ev) => ev.type !== "rol_olayi" || ev.role === role).sort((a, b) => lastSeenTick(a.id, ctx.shows) - lastSeenTick(b.id, ctx.shows));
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
function baseTrigger(ev) {
  if (ev.type === "karar_karti" || ev.type === "rol_olayi" || ev.type === "buyuk_olay") return ev.trigger;
  return void 0;
}
function pickBigCampusEvents(events, campus, historyIds, shownThisTerm, shownThisYear, followUps, chanceCache, rng, maxCount) {
  const picked = [];
  const candidates = events.filter((ev) => ev.type === "buyuk_olay");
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
function visualKindForBigEvent(ev) {
  if (ev.id === "buyuk_mezuniyet" || ev.kind === "kutlama" && ev.id.includes("mezun")) return "graduation";
  if (ev.kind === "kutlama" || ev.kind === "etkinlik" || ev.kind === "firsat") return "festival";
  if (ev.kind === "kriz" || ev.kind === "hava") return "crisis";
  return "bell";
}
function pickVariedSwipeCard(ctx) {
  if (ctx.cash < 12) {
    const rescue = ctx.deck.find((c) => c.rescue);
    if (rescue) return rescue;
  }
  const normal = ctx.deck.filter((c) => !c.rescue);
  let pool;
  if (ctx.swipeCount < 2) {
    pool = normal.filter((c) => c.category === "insa" && !ctx.recent.includes(c.id) && !ctx.shownThisTerm.has(c.id));
    if (pool.length === 0) pool = normal.filter((c) => c.category === "insa" && !ctx.shownThisTerm.has(c.id));
  } else {
    const window2 = Math.min(SWIPE_RECENT_WINDOW, Math.max(3, Math.floor(normal.length / 2)));
    const recent = new Set(ctx.recent.slice(-window2));
    pool = normal.filter((c) => !recent.has(c.id) && !ctx.shownThisTerm.has(c.id));
    const lastTwo = ctx.lastCategories.slice(-2);
    if (lastTwo.length > 0) {
      const varied = pool.filter((c) => !lastTwo.includes(c.category));
      if (varied.length > 0) pool = varied;
    }
    if (pool.length === 0) {
      pool = normal.filter((c) => !ctx.shownThisTerm.has(c.id));
    }
    if (pool.length === 0) {
      const oldest = [...normal].sort((a, b) => ctx.recent.lastIndexOf(a.id) - ctx.recent.lastIndexOf(b.id));
      return oldest[0] ?? normal[0];
    }
  }
  if (pool.length === 0) pool = normal.filter((c) => !c.rescue);
  return pool[ctx.rng.nextInt(pool.length)] ?? normal[0];
}
function rememberShow(shows, ev, tick, cap = 48) {
  const next = [...shows, { id: ev.id, tick, category: eventCategory(ev), tone: eventTone(ev) }];
  return next.length > cap ? next.slice(-cap) : next;
}

// src/data/events.json
var events_default = {
  schemaVersion: "1.0.0",
  locale: "tr-TR",
  kpiKeys: {
    MS: "B\xFCt\xE7e",
    AI: "Akademik \u0130tibar",
    AC: "Ara\u015Ft\u0131rma",
    OM: "\xD6\u011Frenci Memnuniyeti",
    PM: "Personel Memnuniyeti",
    AK: "Akreditasyon"
  },
  seasons: [
    "guz",
    "bahar",
    "yaz"
  ],
  roles: [
    "rektor",
    "dekan",
    "bolum",
    "profesor",
    "genelsekreter",
    "oidb",
    "sks",
    "yapi"
  ],
  pacing: {
    decisionCardsPerTerm: {
      min: 2,
      max: 3
    },
    senateAgendasPerTerm: {
      min: 1,
      max: 1,
      summerMax: 1
    },
    roleEventsPerTerm: {
      max: 1,
      note: "Yaln\u0131zca aktif rol i\xE7in"
    },
    bigEventsPerTerm: {
      max: 2
    },
    rules: [
      "Ayn\u0131 kart cooldownTerms dolmadan yeniden gelmez.",
      "Kriz kartlar\u0131 tetik ko\u015Fulu sa\u011Fland\u0131\u011F\u0131nda \xF6ncelik kazan\u0131r.",
      "Zincir: karar kart\u0131 chainTo ile b\xFCy\xFCk olay\u0131 tetikleyebilir; delayed etkiler afterTerms d\xF6nem sonra uygulan\u0131r.",
      "Yaz d\xF6neminde ders yoktur; b\xFCt\xE7e, kadro ve bak\u0131m kartlar\u0131 a\u011F\u0131rl\u0131k kazan\u0131r."
    ]
  },
  events: [
    {
      id: "kk01",
      type: "karar_karti",
      title: "Y\xD6KAK Kurumsal Akreditasyon Denetimi",
      board: "senato",
      category: "akreditasyon",
      seasons: [
        "bahar"
      ],
      roles: [
        "rektor",
        "genelsekreter"
      ],
      trigger: {
        minLevel: 2,
        kpiMax: {
          AK: 70
        }
      },
      cooldownTerms: 4,
      weight: 8,
      situation: "Kurumsal D\u0131\u015F De\u011Ferlendirme tak\u0131m\u0131 gelecek ay kamp\xFCste. K\u0130DR dosyas\u0131nda \xF6\u011Frenci geri bildirimlerinin 'iyile\u015Ftirmeye yans\u0131t\u0131ld\u0131\u011F\u0131na' dair kan\u0131t zay\u0131f; kalite komisyonu koridorda dosya ta\u015F\u0131yor.",
      choices: [
        {
          id: "a",
          label: "Kan\u0131t ve iyile\u015Ftirme seferberli\u011Fi",
          description: "T\xFCm birimler iki hafta i\xE7inde PUK\xD6 d\xF6ng\xFCs\xFC kan\u0131tlar\u0131n\u0131 tamamlar; ders programlar\u0131 aksar.",
          effects: {
            AK: 6,
            PM: -3,
            OM: -1
          },
          outcome: "Denetim ekibi 's\xFCrekli iyile\u015Ftirme k\xFClt\xFCr\xFC'n\xFC olumlu buldu; iki geli\u015Fmeye a\xE7\u0131k y\xF6n yaz\u0131ld\u0131.",
          cashDelta: -4
        },
        {
          id: "b",
          label: "G\xFC\xE7l\xFC y\xF6nlere odaklan, zay\u0131f alan\u0131 ertele",
          description: "Sunum ara\u015Ft\u0131rma ve topluma katk\u0131 \xFCzerine kurulur; geri bildirim eksi\u011Fi 'planland\u0131' diye ge\xE7er.",
          effects: {
            AK: 2,
            AI: 1
          },
          outcome: "Rapor nazik ama net: geri bildirim eksikli\u011Fi ko\u015Fullu izleme maddesi oldu.",
          cashDelta: -1,
          delayed: [
            {
              afterTerms: 2,
              effects: {
                AK: -4
              },
              note: "\u0130zleme ziyaretinde ayn\u0131 eksik yeniden soruldu; akreditasyon puan\u0131 geriledi."
            }
          ]
        },
        {
          id: "c",
          label: "\xD6\u011Frencileri s\xFCrece kat",
          description: "\xD6\u011Frenci temsilcileri odak gruplarda konu\u015Fur; haz\u0131rl\u0131k uzar ama ger\xE7ek veri \xE7\u0131kar.",
          effects: {
            AK: 4,
            OM: 3,
            PM: -1
          },
          outcome: "De\u011Ferlendiriciler \xF6\u011Frencilerle yap\u0131lan g\xF6r\xFC\u015Fmeyi raporun en g\xFC\xE7l\xFC b\xF6l\xFCm\xFC olarak yazd\u0131.",
          cashDelta: -3
        }
      ],
      tone: "denetim",
      chainTo: "buyuk_yokak_denetimi",
      visualTriggerId: "buyuk_yokak_denetimi"
    },
    {
      id: "kk02",
      type: "karar_karti",
      title: "B\xFCt\xE7e Kesintisi ve \xD6denek Krizi",
      board: "yonetim_kurulu",
      category: "butce",
      seasons: [
        "guz",
        "yaz"
      ],
      roles: [
        "rektor",
        "genelsekreter"
      ],
      trigger: {
        cashBelow: 15
      },
      cooldownTerms: 3,
      weight: 9,
      situation: "Y\u0131l\u0131n ikinci yar\u0131s\u0131nda serbest b\u0131rak\u0131lan \xF6denek beklenenin alt\u0131nda geldi. Strateji Geli\u015Ftirme'nin tablosunda k\u0131rm\u0131z\u0131 h\xFCcreler \xE7o\u011Fal\u0131yor; laboratuvar sarf\u0131 ve k\u0131smi zamanl\u0131 \xF6\u011Frenci \xF6demeleri s\u0131rada.",
      choices: [
        {
          id: "a",
          label: "Yat\u0131r\u0131mlar\u0131 dondur, hizmeti koru",
          description: "Yeni bina ihaleleri ertelenir; yemekhane ve k\xFCt\xFCphane saatleri ayn\u0131 kal\u0131r.",
          effects: {
            MS: 4,
            OM: 1,
            AI: -1
          },
          outcome: "\xD6\u011Frenciler kesintiyi pek hissetmedi; in\u015Faat sahas\u0131ndaki vin\xE7 bir d\xF6nem daha bekledi.",
          cashDelta: 6
        },
        {
          id: "b",
          label: "Her kalemden e\u015Fit kesinti",
          description: "Adil g\xF6r\xFCn\xFCr ama ara\u015Ft\u0131rma ve \xF6\u011Frenci hizmetleri de pay\u0131n\u0131 al\u0131r.",
          effects: {
            MS: 3,
            AC: -3,
            OM: -3,
            PM: -2
          },
          outcome: "Kimse ayr\u0131cal\u0131kl\u0131 hissetmedi; laboratuvar sipari\u015Fleri ve topluluk b\xFCt\xE7eleri ayn\u0131 anda inceldi.",
          cashDelta: 8
        },
        {
          id: "c",
          label: "Proje ve d\xF6ner sermaye gelirini art\u0131r",
          description: "\xD6\u011Fretim \xFCyelerinden dan\u0131\u015Fmanl\u0131k ve proje geliri beklenir; i\u015F y\xFCk\xFC artar.",
          effects: {
            MS: 2,
            AC: 3,
            PM: -4
          },
          outcome: "D\xF6ner sermaye giri\u015Fi artt\u0131; baz\u0131 hocalar 'biz akademisyen miyiz, pazarlamac\u0131 m\u0131' diye sordu.",
          cashDelta: 5,
          delayed: [
            {
              afterTerms: 2,
              effects: {
                AC: 2,
                PM: -2
              },
              note: "Proje temposu s\xFCrd\xFC; yorgunluk da."
            }
          ]
        }
      ],
      tone: "kriz",
      chainTo: "buyuk_butce_kesintisi",
      visualTriggerId: "buyuk_butce_kesintisi"
    },
    {
      id: "kk03",
      type: "karar_karti",
      title: "T\xDCB\u0130TAK 1001 / Ufuk Avrupa \xC7a\u011Fr\u0131s\u0131",
      board: "yonetim_kurulu",
      category: "arastirma",
      seasons: [
        "guz",
        "bahar"
      ],
      roles: [
        "rektor",
        "profesor"
      ],
      trigger: {
        buildings: {
          laboratuvar: 1
        }
      },
      cooldownTerms: 3,
      weight: 7,
      situation: "\xC7a\u011Fr\u0131 takvimi a\xE7\u0131ld\u0131; son ba\u015Fvuruya alt\u0131 hafta var. \xDC\xE7 ara\u015Ft\u0131rma grubu ayn\u0131 laboratuvar\u0131 ve ayn\u0131 iki doktora \xF6\u011Frencisini istiyor; Teknoloji Transfer Ofisi 'ortak ba\u015Fvuru yap\u0131n' diyor.",
      choices: [
        {
          id: "a",
          label: "Ortak konsorsiyum ba\u015Fvurusu",
          description: "Gruplar tek b\xFCy\xFCk projede birle\u015Fir; koordinasyon y\xFCk\xFC BAP birimine d\xFC\u015Fer.",
          effects: {
            AC: 5,
            PM: 1,
            AI: 2
          },
          outcome: "Ba\u015Fvuru g\xFC\xE7l\xFC bir konsorsiyumla gitti; sonu\xE7 bir sonraki d\xF6nemde a\xE7\u0131klanacak.",
          cashDelta: -3,
          delayed: [
            {
              afterTerms: 1,
              effects: {
                AC: 3,
                MS: 2
              },
              cashDelta: 4,
              note: "Konsorsiyum desteklendi; proje ofisi kamp\xFCste yeni bir oda istedi."
            }
          ]
        },
        {
          id: "b",
          label: "Ayr\u0131 ayr\u0131 ba\u015Fvursunlar",
          description: "Her grup kendi projesini yazar; rekabet artar, kabul \u015Fans\u0131 da\u011F\u0131l\u0131r.",
          effects: {
            AC: 3,
            PM: -1
          },
          outcome: "\xDC\xE7 ba\u015Fvuru gitti; biri desteklendi, ikisi 'b\xFCt\xE7e yetersiz' gerek\xE7esiyle d\xF6nd\xFC.",
          cashDelta: -1
        },
        {
          id: "c",
          label: "Bu \xE7a\u011Fr\u0131y\u0131 pas ge\xE7, altyap\u0131ya yat\u0131r",
          description: "Ekip yorgun; \xF6nce cihaz altyap\u0131s\u0131 tamamlan\u0131r.",
          effects: {
            MS: 2,
            AC: -2,
            PM: 2
          },
          outcome: "Hocalar dinlendi ama bir sonraki \xE7a\u011Fr\u0131da rakip \xFCniversiteler \xF6ne ge\xE7ti.",
          cashDelta: -2
        }
      ],
      tone: "firsat",
      chainTo: "buyuk_proje_kazanimi",
      visualTriggerId: "buyuk_proje_kazanimi"
    },
    {
      id: "kk04",
      type: "karar_karti",
      title: "Bahar \u015Eenli\u011Fi Konser Tart\u0131\u015Fmas\u0131",
      board: "yonetim_kurulu",
      category: "kampus_yasami",
      seasons: [
        "bahar"
      ],
      roles: [
        "sks",
        "rektor"
      ],
      trigger: {},
      cooldownTerms: 2,
      weight: 8,
      situation: "\xD6\u011Frenci konseyi \u015Fenlik i\xE7in \xFCnl\xFC bir sanat\xE7\u0131 istiyor; maliyeci 'bu b\xFCt\xE7eyle ancak yerel grup' diyor. Sosyal medyada #\u015Eenlik\u0130stiyoruz etiketi kamp\xFCs hesab\u0131n\u0131 ge\xE7ti.",
      choices: [
        {
          id: "a",
          label: "B\xFCy\xFCk konser, b\xFCy\xFCk b\xFCt\xE7e",
          description: "Sahne, g\xFCvenlik ve sanat\xE7\u0131 \xFCcreti kar\u015F\u0131lan\u0131r; topluluk b\xFCt\xE7eleri k\u0131s\u0131l\u0131r.",
          effects: {
            OM: 6,
            AI: 2,
            MS: -3
          },
          outcome: "Meydan doldu, konser videolar\u0131 milyonlarca izlendi; topluluklar b\xFCt\xE7e kesintisine i\xE7erledi.",
          cashDelta: -8
        },
        {
          id: "b",
          label: "\xD6\u011Frenci gruplar\u0131 ve yerel sanat\xE7\u0131lar",
          description: "Sahne \xF6\u011Frenci topluluklar\u0131na ve \u015Fehirdeki gen\xE7 m\xFCzisyenlere a\xE7\u0131l\u0131r.",
          effects: {
            OM: 3,
            PM: 1,
            AC: 0
          },
          outcome: "Samimi bir \u015Fenlik oldu; 'bizim \u015Fenli\u011Fimiz' havas\u0131 sosyal medyada tuttu.",
          cashDelta: -3
        },
        {
          id: "c",
          label: "\u015Eenli\u011Fi k\xFC\xE7\xFClt, akademik takvime sayg\u0131",
          description: "Final haftas\u0131na yak\u0131n oldu\u011Fu i\xE7in \u015Fenlik iki g\xFCne iner.",
          effects: {
            OM: -4,
            PM: 2,
            MS: 2
          },
          outcome: "Finaller sakindi ama \xF6\u011Frenci konseyi karar\u0131 '\u015Fenliksiz bahar' diye duyurdu.",
          cashDelta: 2,
          delayed: [
            {
              afterTerms: 1,
              effects: {
                OM: -2
              },
              note: "Bir sonraki d\xF6nem topluluk kat\u0131l\u0131m\u0131 d\xFC\u015Ft\xFC."
            }
          ]
        }
      ],
      tone: "kutlama",
      chainTo: "buyuk_bahar_senligi",
      visualTriggerId: "buyuk_bahar_senligi"
    },
    {
      id: "kk05",
      type: "karar_karti",
      title: "\xD6\u011Frenci Toplulu\u011Fu Etkinlik \u0130zni",
      board: "yonetim_kurulu",
      category: "kampus_yasami",
      seasons: [
        "guz",
        "bahar"
      ],
      roles: [
        "sks"
      ],
      trigger: {},
      cooldownTerms: 2,
      weight: 5,
      situation: "Yapay Zek\xE2 ve Oyun Geli\u015Ftirme Toplulu\u011Fu, meydanda 48 saatlik 'hackathon' yapmak istiyor. G\xFCvenlik gece kamp\xFCste kalma iznine, SKS ise elektrik ve internet y\xFCk\xFCne itiraz ediyor.",
      choices: [
        {
          id: "a",
          label: "\u0130zin ver, altyap\u0131y\u0131 destekle",
          description: "Gece a\xE7\u0131k laboratuvar, jenerat\xF6r ve ment\xF6r deste\u011Fi sa\u011Flan\u0131r.",
          effects: {
            OM: 4,
            AC: 2,
            MS: -1
          },
          outcome: "Hackathon kamp\xFCs\xFCn en \xE7ok konu\u015Fulan etkinli\u011Fi oldu; iki proje Teknokent'e ta\u015F\u0131nd\u0131.",
          cashDelta: -3
        },
        {
          id: "b",
          label: "G\xFCnd\xFCz saatleriyle s\u0131n\u0131rla",
          description: "Etkinlik yap\u0131l\u0131r ama gece kamp\xFCs kapan\u0131r.",
          effects: {
            OM: 1,
            PM: 1
          },
          outcome: "Etkinlik yap\u0131ld\u0131; \xF6\u011Frenciler '48 saat dedik, 16 saat oldu' diye tak\u0131ld\u0131.",
          cashDelta: -1
        },
        {
          id: "c",
          label: "Reddet",
          description: "G\xFCvenlik gerek\xE7esiyle izin verilmez.",
          effects: {
            OM: -4,
            AI: -1
          },
          outcome: "Topluluk etkinli\u011Fi \u015Fehirdeki bir kafeye ta\u015F\u0131d\u0131; foto\u011Fraflarda \xFCniversitenin logosu yoktu."
        }
      ],
      tone: "etkinlik",
      chainTo: "buyuk_topluluk_festivali",
      visualTriggerId: "buyuk_topluluk_festivali"
    },
    {
      id: "kk06",
      type: "karar_karti",
      title: "Yemekhane ve Yurt Memnuniyet Krizi",
      board: "yonetim_kurulu",
      category: "ogrenci_hizmetleri",
      seasons: [
        "guz",
        "bahar"
      ],
      roles: [
        "sks",
        "genelsekreter"
      ],
      trigger: {
        kpiMax: {
          OM: 50
        }
      },
      cooldownTerms: 3,
      weight: 8,
      situation: "Yemekhane s\u0131ras\u0131nda \xE7ekilen tepsi foto\u011Fraf\u0131 viral oldu. Yurtta s\u0131cak su saatleri de \u015Fik\xE2yet listesinde; \xF6\u011Frenci konseyi rekt\xF6rl\xFC\u011Fe dilek\xE7e verdi.",
      choices: [
        {
          id: "a",
          label: "Yemek ihalesini yenile, porsiyonu art\u0131r",
          description: "Yeni men\xFC ve denetim; maliyet y\xFCkselir.",
          effects: {
            OM: 6,
            MS: -3
          },
          outcome: "Tepsiler doldu, foto\u011Fraflar bu kez olumlu y\xF6nde yay\u0131ld\u0131.",
          cashDelta: -6
        },
        {
          id: "b",
          label: "\xD6\u011Frenci denetim komisyonu kur",
          description: "\xD6\u011Frenciler mutfa\u011F\u0131 ve yurdu d\xFCzenli denetler; iyile\u015Fme yava\u015F ama kal\u0131c\u0131.",
          effects: {
            OM: 3,
            AK: 2,
            PM: -1
          },
          outcome: "Komisyon ilk raporunu yay\u0131nlad\u0131; k\xFC\xE7\xFCk sorunlar h\u0131zla \xE7\xF6z\xFCld\xFC.",
          cashDelta: -2
        },
        {
          id: "c",
          label: "\u015Eik\xE2yetleri zamana b\u0131rak",
          description: "G\xFCndem de\u011Fi\u015Fir beklentisiyle beklenir.",
          effects: {
            OM: -5,
            AI: -2
          },
          outcome: "\u015Eik\xE2yetler dinmedi; yerel bas\u0131n 'yurt krizi' haberi yapt\u0131.",
          delayed: [
            {
              afterTerms: 1,
              effects: {
                OM: -3
              },
              note: "Yurt kay\u0131t d\xF6neminde doluluk d\xFC\u015Ft\xFC."
            }
          ]
        }
      ],
      tone: "kriz"
    },
    {
      id: "kk07",
      type: "karar_karti",
      title: "Mezuniyet ve Kariyer Fuar\u0131",
      board: "yonetim_kurulu",
      category: "ogrenci_hizmetleri",
      seasons: [
        "bahar"
      ],
      roles: [
        "oidb",
        "sks"
      ],
      trigger: {},
      cooldownTerms: 2,
      weight: 6,
      situation: "Mezuniyet haftas\u0131 yakla\u015F\u0131yor. Kariyer Merkezi 40 firma \xE7a\u011F\u0131rd\u0131 ama firmalar 'stajyer havuzu ne kadar g\xFC\xE7l\xFC?' diye soruyor; mezunlar derne\u011Fi kendi stand\u0131n\u0131 istiyor.",
      choices: [
        {
          id: "a",
          label: "B\xFCy\xFCk fuar ve mezun bulu\u015Fmas\u0131",
          description: "Firma stantlar\u0131, mezun panelleri ve t\xF6ren ayn\u0131 haftada.",
          effects: {
            OM: 4,
            AI: 3,
            MS: -1
          },
          outcome: "Firmalar staj anla\u015Fmalar\u0131 imzalad\u0131; mezunlar kamp\xFCse geri d\xF6nd\xFC.",
          cashDelta: -4
        },
        {
          id: "b",
          label: "\xC7evrim i\xE7i kariyer platformu",
          description: "D\xFC\u015F\xFCk maliyetli dijital fuar; y\xFCz y\xFCze etkile\u015Fim az.",
          effects: {
            OM: 1,
            MS: 1,
            AK: 1
          },
          outcome: "Kat\u0131l\u0131m y\xFCksek oldu ama 'y\xFCz y\xFCze olsa daha iyiydi' yorumlar\u0131 geldi.",
          cashDelta: -1
        },
        {
          id: "c",
          label: "Sadece t\xF6ren",
          description: "Kaynaklar mezuniyet t\xF6renine ayr\u0131l\u0131r.",
          effects: {
            OM: -1,
            MS: 2
          },
          outcome: "T\xF6ren g\xFCzeldi; kariyer fuar\u0131n\u0131 bekleyen son s\u0131n\u0131flar hayal k\u0131r\u0131kl\u0131\u011F\u0131na u\u011Frad\u0131.",
          cashDelta: 1
        }
      ],
      tone: "kutlama",
      chainTo: "buyuk_mezuniyet",
      visualTriggerId: "buyuk_mezuniyet"
    },
    {
      id: "kk08",
      type: "karar_karti",
      title: "Akademik Te\u015Fvik ve Q1 Yay\u0131n Yar\u0131\u015F\u0131",
      board: "senato",
      category: "personel",
      seasons: [
        "guz"
      ],
      roles: [
        "rektor",
        "profesor",
        "dekan"
      ],
      trigger: {},
      cooldownTerms: 3,
      weight: 6,
      situation: "Akademik te\u015Fvik ba\u015Fvurular\u0131 ba\u015Flad\u0131. Baz\u0131 b\xF6l\xFCmler 'Q1 d\u0131\u015F\u0131nda yay\u0131n say\u0131lmas\u0131n' derken gen\xE7 ara\u015Ft\u0131rmac\u0131lar 'ilk yay\u0131n\u0131m\u0131z nerede yay\u0131mlanacak?' diye soruyor.",
      choices: [
        {
          id: "a",
          label: "Q1 yay\u0131nlara ek BAP deste\u011Fi",
          description: "Y\xFCksek etkili yay\u0131nlara a\xE7\u0131k eri\u015Fim ve dil d\xFCzenleme deste\u011Fi verilir.",
          effects: {
            AC: 5,
            AI: 3,
            PM: -2
          },
          outcome: "Q1 yay\u0131n say\u0131s\u0131 artt\u0131; gen\xE7 ara\u015Ft\u0131rmac\u0131lar destek d\u0131\u015F\u0131nda kald\u0131klar\u0131n\u0131 hissetti.",
          cashDelta: -4
        },
        {
          id: "b",
          label: "Kademeli te\u015Fvik: her nitelikli yay\u0131n",
          description: "Ulusal ve uluslararas\u0131 nitelikli yay\u0131nlar kademeli desteklenir.",
          effects: {
            AC: 3,
            PM: 3
          },
          outcome: "Te\u015Fvik adil bulundu; yay\u0131n say\u0131s\u0131 istikrarl\u0131 artt\u0131.",
          cashDelta: -3
        },
        {
          id: "c",
          label: "Te\u015Fviki dondur, kayna\u011F\u0131 laboratuvara aktar",
          description: "Te\u015Fvik \xF6demesi yerine ortak cihaz al\u0131m\u0131 yap\u0131l\u0131r.",
          effects: {
            AC: 1,
            MS: 2,
            PM: -4
          },
          outcome: "Cihaz geldi ama te\u015Fvik listesini bekleyen hocalar k\u0131r\u0131ld\u0131.",
          cashDelta: 2
        }
      ],
      tone: "firsat"
    },
    {
      id: "kk09",
      type: "karar_karti",
      title: "Dekanl\u0131k G\xF6revlendirmesi",
      board: "yonetim_kurulu",
      category: "yonetim",
      seasons: [
        "guz",
        "bahar",
        "yaz"
      ],
      roles: [
        "rektor",
        "dekan"
      ],
      trigger: {
        termMin: 2
      },
      cooldownTerms: 4,
      weight: 5,
      situation: "M\xFChendislik Fak\xFCltesi dekan\u0131n\u0131n g\xF6rev s\xFCresi doldu. \xDC\xE7 aday var: k\u0131demli bir profes\xF6r, gen\xE7 ve proje odakl\u0131 bir do\xE7ent, bir de d\u0131\u015Far\u0131dan tan\u0131nm\u0131\u015F bir isim.",
      choices: [
        {
          id: "a",
          label: "K\u0131demli profes\xF6r",
          description: "Deneyim ve denge; de\u011Fi\u015Fim yava\u015F olur.",
          effects: {
            PM: 2,
            AI: 1,
            AC: -1
          },
          outcome: "Fak\xFClte sakin bir ge\xE7i\u015F ya\u015Fad\u0131; yenilik bekleyenler sab\u0131rs\u0131z."
        },
        {
          id: "b",
          label: "Gen\xE7 ve proje odakl\u0131 do\xE7ent",
          description: "Enerji ve d\u0131\u015F fon; k\u0131demliler temkinli.",
          effects: {
            AC: 3,
            PM: -1,
            AI: 1
          },
          outcome: "Yeni dekan ilk ay\u0131nda iki proje ba\u015Fvurusu ba\u015Flatt\u0131."
        },
        {
          id: "c",
          label: "D\u0131\u015Far\u0131dan isim",
          description: "Taze bak\u0131\u015F ve itibar; kurum k\xFClt\xFCr\xFC uyumu riski.",
          effects: {
            AI: 3,
            PM: -3
          },
          outcome: "Atama bas\u0131nda yer buldu; fak\xFClte kurulunda ilk toplant\u0131 gergin ge\xE7ti.",
          cashDelta: -1,
          delayed: [
            {
              afterTerms: 2,
              effects: {
                PM: 2
              },
              note: "Yeni dekan ekiple uyum sa\u011Flad\u0131."
            }
          ]
        }
      ],
      tone: "yonetim"
    },
    {
      id: "kk10",
      type: "karar_karti",
      title: "Erasmus+ \u0130kili Anla\u015Fma Teklifi",
      board: "yonetim_kurulu",
      category: "uluslararasi",
      seasons: [
        "guz",
        "bahar"
      ],
      roles: [
        "oidb",
        "rektor"
      ],
      trigger: {},
      cooldownTerms: 3,
      weight: 6,
      situation: "Avrupa'dan \xFC\xE7 \xFCniversite ikili anla\u015Fma \xF6nerdi. D\u0131\u015F \u0130li\u015Fkiler Ofisi kontenjan ve dil yeterli\u011Fi konusunda haz\u0131r; ama giden \xF6\u011Frenci hibeleri i\xE7in e\u015F finansman gerekiyor.",
      choices: [
        {
          id: "a",
          label: "\xDC\xE7 anla\u015Fmay\u0131 da imzala",
          description: "Geni\u015F hareketlilik; e\u015F finansman y\xFCk\xFC artar.",
          effects: {
            AI: 4,
            OM: 3,
            MS: -2
          },
          outcome: "Giden \xF6\u011Frenci say\u0131s\u0131 iki kat\u0131na \xE7\u0131kt\u0131; gelen \xF6\u011Frenciler kamp\xFCse renk katt\u0131.",
          cashDelta: -4
        },
        {
          id: "b",
          label: "En g\xFC\xE7l\xFC ortakla ba\u015Fla",
          description: "Tek anla\u015Fma, kontroll\xFC b\xFCy\xFCme.",
          effects: {
            AI: 2,
            OM: 1
          },
          outcome: "\u0130lk de\u011Fi\u015Fim d\xF6nemi sorunsuz ge\xE7ti; yeni ortakl\u0131klar i\xE7in referans oldu.",
          cashDelta: -1
        },
        {
          id: "c",
          label: "\u015Eimdilik bekle",
          description: "B\xFCt\xE7e toparlanana kadar anla\u015Fmalar bekletilir.",
          effects: {
            MS: 1,
            AI: -2
          },
          outcome: "Ortak \xFCniversiteler ba\u015Fka kurumlarla anla\u015Ft\u0131."
        }
      ],
      tone: "firsat"
    },
    {
      id: "kk11",
      type: "karar_karti",
      title: "Kamp\xFCs Elektrik ve \u0130nternet Kesintisi",
      board: "yonetim_kurulu",
      category: "altyapi",
      seasons: [
        "guz",
        "bahar"
      ],
      roles: [
        "yapi"
      ],
      trigger: {},
      cooldownTerms: 2,
      weight: 7,
      situation: "Sa\u011Fanak sonras\u0131 ana trafo ar\u0131zaland\u0131; \xF6\u011Frenci bilgi sistemi ve uzaktan e\u011Fitim platformu \xFC\xE7 saattir kapal\u0131. S\u0131nav haftas\u0131 olmas\u0131 i\u015Fleri zorla\u015Ft\u0131r\u0131yor.",
      choices: [
        {
          id: "a",
          label: "Acil jenerat\xF6r ve yedek hat yat\u0131r\u0131m\u0131",
          description: "Kal\u0131c\u0131 \xE7\xF6z\xFCm; maliyeti y\xFCksek.",
          effects: {
            OM: 3,
            PM: 3,
            AK: 1,
            MS: -3
          },
          outcome: "Bir sonraki kesinti fark edilmeden atlat\u0131ld\u0131.",
          cashDelta: -7
        },
        {
          id: "b",
          label: "Ge\xE7ici onar\u0131m ve s\u0131navlar\u0131 ertele",
          description: "H\u0131zl\u0131 ve ucuz; s\u0131nav takvimi kayar.",
          effects: {
            OM: -2,
            PM: -1,
            MS: 1
          },
          outcome: "S\u0131navlar iki g\xFCn ertelendi; \xF6\u011Frenciler takvim karma\u015Fas\u0131ndan yak\u0131nd\u0131.",
          cashDelta: -2
        },
        {
          id: "c",
          label: "Bulut yedekleme ve mobil eri\u015Fim plan\u0131",
          description: "Sistemler yedek sunucuya ta\u015F\u0131n\u0131r; ge\xE7i\u015F birka\xE7 hafta s\xFCrer.",
          effects: {
            AK: 2,
            OM: 1,
            PM: 1
          },
          outcome: "Bir sonraki kesintide sistemler ayakta kald\u0131.",
          cashDelta: -4
        }
      ],
      tone: "kriz"
    },
    {
      id: "kk12",
      type: "karar_karti",
      title: "Teknokent ve Sekt\xF6r \u0130\u015F Birli\u011Fi",
      board: "yonetim_kurulu",
      category: "arastirma",
      seasons: [
        "guz",
        "bahar"
      ],
      roles: [
        "rektor",
        "profesor"
      ],
      trigger: {
        minLevel: 2
      },
      cooldownTerms: 3,
      weight: 6,
      situation: "\u015Eehirdeki bir yaz\u0131l\u0131m firmas\u0131 Teknokent'te ortak Ar-Ge laboratuvar\u0131 kurmay\u0131 \xF6neriyor. Kar\u015F\u0131l\u0131\u011F\u0131nda staj kontenjan\u0131 ve fikri m\xFClkiyet payla\u015F\u0131m\u0131 istiyor.",
      choices: [
        {
          id: "a",
          label: "Ortak laboratuvar\u0131 kur",
          description: "Firma cihaz sa\u011Flar, \xFCniversite ara\u015Ft\u0131rmac\u0131; fikri m\xFClkiyet ortak.",
          effects: {
            AC: 5,
            AI: 3,
            MS: 2
          },
          outcome: "Laboratuvar a\xE7\u0131ld\u0131; \xF6\u011Frenciler ger\xE7ek projelerde \xE7al\u0131\u015Fmaya ba\u015Flad\u0131.",
          cashDelta: 3
        },
        {
          id: "b",
          label: "Sadece staj protokol\xFC",
          description: "D\xFC\u015F\xFCk ba\u011Fl\u0131l\u0131k, d\xFC\u015F\xFCk risk.",
          effects: {
            OM: 3,
            AC: 1
          },
          outcome: "Staj kontenjan\u0131 artt\u0131; ara\u015Ft\u0131rma taraf\u0131 s\u0131n\u0131rl\u0131 kald\u0131."
        },
        {
          id: "c",
          label: "Fikri m\xFClkiyet \u015Fartlar\u0131 nedeniyle reddet",
          description: "\xDCniversitenin haklar\u0131 korunur; f\u0131rsat ka\xE7ar.",
          effects: {
            PM: 1,
            AC: -2,
            AI: -1
          },
          outcome: "Firma ba\u015Fka bir \xFCniversiteyle anla\u015Ft\u0131."
        }
      ],
      tone: "firsat"
    },
    {
      id: "kk13",
      type: "karar_karti",
      title: "Kontenjan Art\u0131\u015F\u0131 Talebi",
      board: "senato",
      category: "egitim",
      seasons: [
        "yaz",
        "guz"
      ],
      roles: [
        "rektor",
        "oidb",
        "bolum"
      ],
      trigger: {},
      cooldownTerms: 3,
      weight: 6,
      situation: "Tercih d\xF6nemi \xF6ncesi baz\u0131 programlar\u0131n kontenjan\u0131n\u0131n art\u0131r\u0131lmas\u0131 g\xFCndemde. B\xF6l\xFCm ba\u015Fkanlar\u0131 'derslik ve hoca yetmez' diyor; mali i\u015Fler '\xF6\u011Frenci ba\u015F\u0131na gelir' diye bak\u0131yor.",
      choices: [
        {
          id: "a",
          label: "Kontenjan\u0131 art\u0131r",
          description: "Daha \xE7ok \xF6\u011Frenci; s\u0131n\u0131f mevcutlar\u0131 b\xFCy\xFCr.",
          effects: {
            MS: 4,
            OM: -3,
            AK: -3
          },
          outcome: "Kay\u0131tlar doldu; amfiler ayakta \xF6\u011Frenci ald\u0131.",
          cashDelta: 5
        },
        {
          id: "b",
          label: "Kontenjan\u0131 koru, niteli\u011Fe odaklan",
          description: "Mevcut kapasite korunur.",
          effects: {
            AK: 2,
            OM: 1,
            MS: -1
          },
          outcome: "S\u0131n\u0131flar dengeli kald\u0131; kalite g\xF6stergeleri iyile\u015Fti.",
          cashDelta: -1
        },
        {
          id: "c",
          label: "Kontenjan\u0131 azalt, bursla nitelikli \xF6\u011Frenci \xE7ek",
          description: "Az ama motive \xF6\u011Frenci; gelir d\xFC\u015Fer.",
          effects: {
            AI: 3,
            AK: 2,
            MS: -3
          },
          outcome: "Yerle\u015Fen \xF6\u011Frencilerin ba\u015Far\u0131 s\u0131ralamas\u0131 y\xFCkseldi.",
          cashDelta: -4
        }
      ],
      tone: "yonetim"
    },
    {
      id: "kk14",
      type: "karar_karti",
      title: "Yeni Ara\u015Ft\u0131rma G\xF6revlisi Kadrolar\u0131",
      board: "yonetim_kurulu",
      category: "personel",
      seasons: [
        "guz",
        "bahar"
      ],
      roles: [
        "bolum",
        "genelsekreter"
      ],
      trigger: {},
      cooldownTerms: 3,
      weight: 5,
      situation: "B\xF6l\xFCmler toplam 18 ara\u015Ft\u0131rma g\xF6revlisi kadrosu istiyor. Kadro izni s\u0131n\u0131rl\u0131; baz\u0131 b\xF6l\xFCmlerde ders y\xFCk\xFC \xF6\u011Fretim \xFCyesi ba\u015F\u0131na 20 saati a\u015Fm\u0131\u015F durumda.",
      choices: [
        {
          id: "a",
          label: "\xD6ncelikli b\xF6l\xFCmlere kadro a\xE7",
          description: "Y\xFCk\xFC en a\u011F\u0131r b\xF6l\xFCmlere kadro verilir.",
          effects: {
            PM: 3,
            AK: 2,
            MS: -2
          },
          outcome: "Ders y\xFCk\xFC dengelendi; kadro alamayan b\xF6l\xFCmler itiraz etti.",
          cashDelta: -4
        },
        {
          id: "b",
          label: "Ders y\xFCk\xFCn\xFC yeniden da\u011F\u0131t",
          description: "Kadro yerine mevcut kadro aras\u0131nda dengeleme.",
          effects: {
            PM: -3,
            MS: 1
          },
          outcome: "Baz\u0131 hocalar yeni dersler \xFCstlendi; memnuniyet d\xFC\u015Ft\xFC."
        },
        {
          id: "c",
          label: "Doktora \xF6\u011Frencilerine ders asistanl\u0131\u011F\u0131",
          description: "Ge\xE7ici \xE7\xF6z\xFCm; ara\u015Ft\u0131rma s\xFCreleri uzayabilir.",
          effects: {
            PM: 1,
            AC: -1,
            OM: -1
          },
          outcome: "Asistanlar ders y\xFCk\xFCn\xFC hafifletti; tez s\xFCre\xE7leri yava\u015Flad\u0131.",
          cashDelta: -1
        }
      ],
      tone: "yonetim"
    },
    {
      id: "kk15",
      type: "karar_karti",
      title: "K\xFCt\xFCphane Veri Taban\u0131 Abonelikleri",
      board: "yonetim_kurulu",
      category: "arastirma",
      seasons: [
        "guz"
      ],
      roles: [
        "profesor",
        "genelsekreter"
      ],
      trigger: {},
      cooldownTerms: 3,
      weight: 5,
      situation: "Uluslararas\u0131 veri taban\u0131 aboneliklerinin yenileme fiyat\u0131 artt\u0131. K\xFCt\xFCphane 'paket daral\u0131rsa yay\u0131n performans\u0131 d\xFC\u015Fer' uyar\u0131s\u0131 yap\u0131yor.",
      choices: [
        {
          id: "a",
          label: "T\xFCm abonelikleri yenile",
          description: "Eri\u015Fim korunur; maliyet y\xFCksek.",
          effects: {
            AC: 3,
            PM: 2,
            MS: -2
          },
          outcome: "Ara\u015Ft\u0131rmac\u0131lar kesintisiz eri\u015Fime devam etti.",
          cashDelta: -5
        },
        {
          id: "b",
          label: "Konsorsiyum anla\u015Fmas\u0131na ge\xE7",
          description: "Di\u011Fer \xFCniversitelerle ortak al\u0131m; kapsam biraz daral\u0131r.",
          effects: {
            AC: 1,
            MS: 1,
            AI: 1
          },
          outcome: "Maliyet d\xFC\u015Ft\xFC; birka\xE7 dergiye eri\u015Fim kapand\u0131.",
          cashDelta: -2
        },
        {
          id: "c",
          label: "A\xE7\u0131k eri\u015Fim kaynaklar\u0131na y\xF6nel",
          description: "Abonelik iptal edilir; ara\u015Ft\u0131rmac\u0131lar alternatif arar.",
          effects: {
            MS: 2,
            AC: -3,
            PM: -2
          },
          outcome: "Ara\u015Ft\u0131rmac\u0131lar veri bulmakta zorland\u0131.",
          cashDelta: 3
        }
      ],
      tone: "firsat"
    },
    {
      id: "kk16",
      type: "karar_karti",
      title: "Zorunlu Staj Yerleri Krizi",
      board: "senato",
      category: "egitim",
      seasons: [
        "bahar",
        "yaz"
      ],
      roles: [
        "bolum",
        "oidb"
      ],
      trigger: {},
      cooldownTerms: 3,
      weight: 5,
      situation: "Yaz staj\u0131 i\xE7in \xF6\u011Frencilerin \xFC\xE7te biri h\xE2l\xE2 yer bulamad\u0131. Kariyer Merkezi firmalarla g\xF6r\xFC\u015F\xFCyor; baz\u0131 b\xF6l\xFCmler staj\u0131 proje dersiyle de\u011Fi\u015Ftirmeyi \xF6neriyor.",
      choices: [
        {
          id: "a",
          label: "Firma protokollerini geni\u015Flet",
          description: "Yeni sekt\xF6r anla\u015Fmalar\u0131 yap\u0131l\u0131r.",
          effects: {
            OM: 4,
            AI: 2,
            MS: -1
          },
          outcome: "Staj yeri a\xE7\u0131\u011F\u0131 kapand\u0131.",
          cashDelta: -2
        },
        {
          id: "b",
          label: "Kamp\xFCs i\xE7i proje staj\u0131",
          description: "Uygulamal\u0131 projeler staj yerine say\u0131l\u0131r.",
          effects: {
            OM: 1,
            AC: 2,
            AK: -1
          },
          outcome: "Projeler ba\u015Far\u0131l\u0131yd\u0131 ama sekt\xF6r deneyimi eksik kald\u0131.",
          cashDelta: -1
        },
        {
          id: "c",
          label: "\xD6\u011Frenciler kendi yerini bulsun",
          description: "Mevcut uygulama s\xFCrer.",
          effects: {
            OM: -4
          },
          outcome: "Staj bulamayan \xF6\u011Frenciler mezuniyetlerini ertelemek zorunda kald\u0131."
        }
      ],
      tone: "kriz"
    },
    {
      id: "kk17",
      type: "karar_karti",
      title: "Mezun Ba\u011F\u0131\u015F Kampanyas\u0131",
      board: "yonetim_kurulu",
      category: "butce",
      seasons: [
        "bahar",
        "yaz"
      ],
      roles: [
        "rektor",
        "genelsekreter"
      ],
      trigger: {
        kpiMin: {
          AI: 40
        }
      },
      cooldownTerms: 4,
      weight: 5,
      situation: "Mezunlar derne\u011Fi, k\xFCt\xFCphaneye \xE7al\u0131\u015Fma alan\u0131 ve burs fonu i\xE7in ba\u011F\u0131\u015F kampanyas\u0131 \xF6neriyor; kar\u015F\u0131l\u0131\u011F\u0131nda k\xFCt\xFCphaneye bir mezunun ad\u0131n\u0131n verilmesini istiyor.",
      choices: [
        {
          id: "a",
          label: "Kampanyay\u0131 ba\u015Flat, isim hakk\u0131n\u0131 ver",
          description: "Ba\u011F\u0131\u015F gelir; isim tart\u0131\u015Fmas\u0131 \xE7\u0131kabilir.",
          effects: {
            MS: 4,
            AI: 2,
            PM: -1
          },
          outcome: "Kampanya hedefini a\u015Ft\u0131; yeni \xE7al\u0131\u015Fma salonu a\xE7\u0131ld\u0131.",
          cashDelta: 8
        },
        {
          id: "b",
          label: "Ba\u011F\u0131\u015F\u0131 kabul et, isim yerine te\u015Fekk\xFCr plaketi",
          description: "Daha m\xFCtevaz\u0131 ba\u011F\u0131\u015F, tart\u0131\u015Fma yok.",
          effects: {
            MS: 2,
            PM: 1
          },
          outcome: "Mezunlar kampanyaya destek verdi.",
          cashDelta: 4
        },
        {
          id: "c",
          label: "Kampanyay\u0131 ertele",
          description: "Haz\u0131rl\u0131k i\xE7in zaman kazan\u0131l\u0131r.",
          effects: {
            MS: -1
          },
          outcome: "Mezunlar derne\u011Fi ba\u015Fka projelere y\xF6neldi."
        }
      ],
      tone: "firsat"
    },
    {
      id: "kk18",
      type: "karar_karti",
      title: "Laboratuvar G\xFCvenli\u011Fi Denetimi",
      board: "yonetim_kurulu",
      category: "altyapi",
      seasons: [
        "guz",
        "bahar"
      ],
      roles: [
        "yapi",
        "dekan"
      ],
      trigger: {
        buildings: {
          laboratuvar: 1
        }
      },
      cooldownTerms: 3,
      weight: 6,
      situation: "Kimya laboratuvar\u0131nda k\xFC\xE7\xFCk bir \xE7eker ocak ar\u0131zas\u0131 ya\u015Fand\u0131; kimse yaralanmad\u0131 ama i\u015F sa\u011Fl\u0131\u011F\u0131 ve g\xFCvenli\u011Fi denetimi eksikleri listeledi.",
      choices: [
        {
          id: "a",
          label: "T\xFCm laboratuvarlar\u0131 yenile ve e\u011Fitim ver",
          description: "Kapsaml\u0131 g\xFCvenlik yat\u0131r\u0131m\u0131.",
          effects: {
            AK: 3,
            PM: 3,
            OM: 1,
            MS: -3
          },
          outcome: "Denetim '\xF6rnek uygulama' notu verdi.",
          cashDelta: -6
        },
        {
          id: "b",
          label: "Sadece ar\u0131zal\u0131 laboratuvar\u0131 onar",
          description: "H\u0131zl\u0131 ve ucuz.",
          effects: {
            PM: 1,
            MS: -1
          },
          outcome: "Ar\u0131za giderildi; di\u011Fer laboratuvarlar s\u0131ras\u0131n\u0131 bekliyor.",
          cashDelta: -2,
          delayed: [
            {
              afterTerms: 2,
              effects: {
                PM: -2
              },
              note: "Ba\u015Fka bir laboratuvarda benzer ar\u0131za \xE7\u0131kt\u0131."
            }
          ]
        },
        {
          id: "c",
          label: "Laboratuvar kullan\u0131m\u0131n\u0131 k\u0131s\u0131tla",
          description: "Risk azal\u0131r; uygulama dersleri aksar.",
          effects: {
            OM: -2,
            AC: -2,
            PM: 1
          },
          outcome: "Uygulama dersleri seyreldi."
        }
      ],
      tone: "kriz"
    },
    {
      id: "kk19",
      type: "karar_karti",
      title: "Uluslararas\u0131 \xD6\u011Frenci Ba\u015Fvuru Dalgas\u0131",
      board: "yonetim_kurulu",
      category: "uluslararasi",
      seasons: [
        "yaz"
      ],
      roles: [
        "oidb",
        "rektor"
      ],
      trigger: {},
      cooldownTerms: 3,
      weight: 5,
      situation: "Uluslararas\u0131 \xF6\u011Frenci ba\u015Fvurular\u0131 ge\xE7en y\u0131la g\xF6re y\xFCzde 40 artt\u0131. Yurt kapasitesi ve T\xFCrk\xE7e haz\u0131rl\u0131k s\u0131n\u0131flar\u0131 s\u0131n\u0131rl\u0131.",
      choices: [
        {
          id: "a",
          label: "Kontenjan\u0131 art\u0131r, haz\u0131rl\u0131k s\u0131n\u0131f\u0131 a\xE7",
          description: "Yeni haz\u0131rl\u0131k \u015Fubesi ve yurt d\xFCzenlemesi.",
          effects: {
            AI: 4,
            MS: 3,
            OM: -2
          },
          outcome: "Uluslararas\u0131 \xF6\u011Frenci oran\u0131 y\xFCkseldi; haz\u0131rl\u0131k s\u0131n\u0131flar\u0131 doldu.",
          cashDelta: 2
        },
        {
          id: "b",
          label: "Kontenjan\u0131 sabit tut",
          description: "Mevcut kapasite korunur.",
          effects: {
            OM: 1,
            AI: -1
          },
          outcome: "Ba\u015Fvuranlar\u0131n bir k\u0131sm\u0131 ba\u015Fka \xFCniversitelere y\xF6neldi."
        },
        {
          id: "c",
          label: "\xC7evrim i\xE7i T\xFCrk\xE7e haz\u0131rl\u0131k program\u0131",
          description: "Esnek ve d\xFC\u015F\xFCk maliyetli; uyum s\xFCreci zorla\u015Fabilir.",
          effects: {
            AI: 2,
            MS: 1,
            AK: -1
          },
          outcome: "Program ilgi g\xF6rd\xFC; y\xFCz y\xFCze uyum etkinlikleri azald\u0131.",
          cashDelta: -1
        }
      ],
      tone: "firsat"
    },
    {
      id: "kk20",
      type: "karar_karti",
      title: "G\xFCz A\xE7\u0131l\u0131\u015F T\xF6reni ve Oryantasyon",
      board: "senato",
      category: "kampus_yasami",
      seasons: [
        "guz"
      ],
      roles: [
        "rektor",
        "sks",
        "oidb"
      ],
      trigger: {},
      cooldownTerms: 2,
      weight: 5,
      situation: "Yeni akademik y\u0131l ba\u015Fl\u0131yor. A\xE7\u0131l\u0131\u015F t\xF6reni i\xE7in konu\u015Fmac\u0131, oryantasyon program\u0131 ve kamp\xFCs kar\u015F\u0131lama stantlar\u0131 planlan\u0131yor.",
      choices: [
        {
          id: "a",
          label: "B\xFCy\xFCk a\xE7\u0131l\u0131\u015F ve \xFC\xE7 g\xFCnl\xFCk oryantasyon",
          description: "Tan\u0131nm\u0131\u015F mezun konu\u015Fmac\u0131, kamp\xFCs turlar\u0131 ve topluluk tan\u0131t\u0131mlar\u0131.",
          effects: {
            OM: 4,
            AI: 2,
            MS: -1
          },
          outcome: "Yeni \xF6\u011Frenciler kamp\xFCse h\u0131zl\u0131 uyum sa\u011Flad\u0131.",
          cashDelta: -3
        },
        {
          id: "b",
          label: "B\xF6l\xFCm bazl\u0131 sade oryantasyon",
          description: "Her b\xF6l\xFCm kendi tan\u0131t\u0131m\u0131n\u0131 yapar.",
          effects: {
            OM: 2,
            PM: -1
          },
          outcome: "Samimi ama da\u011F\u0131n\u0131k bir ba\u015Flang\u0131\xE7 oldu.",
          cashDelta: -1
        },
        {
          id: "c",
          label: "T\xF6reni \xE7evrim i\xE7i yap",
          description: "Maliyet d\xFC\u015Fer; heyecan azal\u0131r.",
          effects: {
            MS: 1,
            OM: -2
          },
          outcome: "Kat\u0131l\u0131m d\xFC\u015F\xFCk kald\u0131.",
          cashDelta: 1
        }
      ],
      tone: "kutlama",
      chainTo: "buyuk_guz_acilisi",
      visualTriggerId: "buyuk_guz_acilisi"
    },
    {
      id: "sg01",
      type: "senato_gundemi",
      title: "Yapay Zek\xE2 ve Akademik D\xFCr\xFCstl\xFCk Y\xF6nergesi",
      board: "senato",
      category: "senato",
      seasons: [
        "bahar"
      ],
      roles: [
        "rektor",
        "dekan",
        "genelsekreter"
      ],
      situation: "\xDCretken yapay zek\xE2 ara\xE7lar\u0131yla yaz\u0131lm\u0131\u015F \xF6devler art\u0131nca bir y\xF6nerge tasla\u011F\u0131 senatoya geldi: kaynak g\xF6stererek kullan\u0131m serbest, s\u0131navlarda yasak, ihlalde disiplin s\xFCreci.",
      threshold: "basit_cogunluk",
      thresholdRule: "A\u011F\u0131rl\u0131kl\u0131 deste\u011Fin yar\u0131s\u0131ndan fazlas\u0131",
      stakeholders: {
        yonetim: 1,
        fenMuh: 1,
        sosyal: -1,
        ogrenci: -1,
        idari: 0
      },
      lobbyOptions: [
        {
          id: "ikna",
          label: "Kulis yap ve ikna et",
          description: "Karars\u0131z bloklarla g\xF6r\xFC\u015F\xFCl\xFCr; bir sonraki oylamada destek artar.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Taviz vererek uzla\u015F",
          description: "Metin yumu\u015Fat\u0131l\u0131r; kar\u015F\u0131 bloklar yumu\u015Far, etkinin bir k\u0131sm\u0131 azal\u0131r.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Metni oldu\u011Fu gibi oyla",
          description: "Ek destek aranmaz.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "Y\xF6nerge y\xFCr\xFCrl\xFC\u011Fe girdi; ders izlencelerine yapay zek\xE2 kullan\u0131m beyan\u0131 eklendi.",
        ret: "Taslak reddedildi; b\xF6l\xFCmler kendi kurallar\u0131n\u0131 uygulamaya devam etti, \xF6\u011Frenciler tutars\u0131zl\u0131ktan yak\u0131nd\u0131.",
        erteleme: "Konu komisyona havale edildi; bir sonraki senatoda yeniden g\xF6r\xFC\u015F\xFClecek."
      },
      outcomeEffects: {
        kabul: {
          AK: 4,
          AI: 2,
          PM: 1
        },
        ret: {
          AK: -2,
          OM: 1
        },
        erteleme: {
          PM: -1
        }
      },
      cooldownTerms: 4
    },
    {
      id: "sg02",
      type: "senato_gundemi",
      title: "Yeni Fak\xFClte A\xE7\u0131l\u0131\u015F\u0131: Sa\u011Fl\u0131k Bilimleri Fak\xFCltesi",
      board: "senato",
      category: "senato",
      seasons: [
        "guz",
        "bahar"
      ],
      roles: [
        "rektor",
        "dekan",
        "genelsekreter"
      ],
      situation: "Sa\u011Fl\u0131k bilimleri alan\u0131nda yeni bir fak\xFClte kurulmas\u0131 \xF6neriliyor. Kadro, bina ve uygulama hastanesi i\u015F birli\u011Fi gerekiyor.",
      threshold: "ucte_iki",
      thresholdRule: "A\u011F\u0131rl\u0131kl\u0131 deste\u011Fin \xFC\xE7te ikisi",
      stakeholders: {
        yonetim: 2,
        fenMuh: 0,
        sosyal: -1,
        ogrenci: 1,
        idari: -1
      },
      lobbyOptions: [
        {
          id: "ikna",
          label: "Kulis yap ve ikna et",
          description: "Karars\u0131z bloklarla g\xF6r\xFC\u015F\xFCl\xFCr; bir sonraki oylamada destek artar.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Taviz vererek uzla\u015F",
          description: "Metin yumu\u015Fat\u0131l\u0131r; kar\u015F\u0131 bloklar yumu\u015Far, etkinin bir k\u0131sm\u0131 azal\u0131r.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Metni oldu\u011Fu gibi oyla",
          description: "Ek destek aranmaz.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "Fak\xFClte kurulu\u015F dosyas\u0131 Y\xD6K'e g\xF6nderilmek \xFCzere kabul edildi.",
        ret: "\xD6neri reddedildi; mevcut y\xFCksekokul yap\u0131s\u0131yla devam karar\u0131 al\u0131nd\u0131.",
        erteleme: "Fizibilite raporu istenerek karar ertelendi."
      },
      outcomeEffects: {
        kabul: {
          AI: 4,
          OM: 2,
          MS: -4,
          PM: -1
        },
        ret: {
          MS: 1,
          AI: -1
        },
        erteleme: {
          PM: 1
        }
      },
      cost: {
        cash: -10
      },
      cooldownTerms: 4
    },
    {
      id: "sg03",
      type: "senato_gundemi",
      title: "Zorunlu Yabanc\u0131 Dil Haz\u0131rl\u0131k ve M\xFCfredat Reformu",
      board: "senato",
      category: "senato",
      seasons: [
        "bahar"
      ],
      roles: [
        "rektor",
        "dekan",
        "genelsekreter"
      ],
      situation: "Baz\u0131 programlarda zorunlu haz\u0131rl\u0131k s\u0131n\u0131f\u0131 kald\u0131r\u0131l\u0131p mesleki dil derslerinin m\xFCfredata yay\u0131lmas\u0131 \xF6neriliyor.",
      threshold: "basit_cogunluk",
      thresholdRule: "A\u011F\u0131rl\u0131kl\u0131 deste\u011Fin yar\u0131s\u0131ndan fazlas\u0131",
      stakeholders: {
        yonetim: 0,
        fenMuh: 1,
        sosyal: -2,
        ogrenci: 1,
        idari: 0
      },
      lobbyOptions: [
        {
          id: "ikna",
          label: "Kulis yap ve ikna et",
          description: "Karars\u0131z bloklarla g\xF6r\xFC\u015F\xFCl\xFCr; bir sonraki oylamada destek artar.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Taviz vererek uzla\u015F",
          description: "Metin yumu\u015Fat\u0131l\u0131r; kar\u015F\u0131 bloklar yumu\u015Far, etkinin bir k\u0131sm\u0131 azal\u0131r.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Metni oldu\u011Fu gibi oyla",
          description: "Ek destek aranmaz.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "Reform kabul edildi; yeni m\xFCfredat gelecek g\xFCz uygulanacak.",
        ret: "Zorunlu haz\u0131rl\u0131k korundu.",
        erteleme: "Pilot uygulama i\xE7in bir y\u0131l beklenecek."
      },
      outcomeEffects: {
        kabul: {
          OM: 3,
          AK: 1,
          PM: -2
        },
        ret: {
          PM: 1,
          OM: -1
        },
        erteleme: {
          AK: 1
        }
      },
      cooldownTerms: 4
    },
    {
      id: "sg04",
      type: "senato_gundemi",
      title: "Hibrit Ders Politikas\u0131",
      board: "senato",
      category: "senato",
      seasons: [
        "guz"
      ],
      roles: [
        "rektor",
        "dekan",
        "genelsekreter"
      ],
      situation: "Teorik derslerin y\xFCzde 30'una kadar\u0131n\u0131n \xE7evrim i\xE7i yap\u0131labilmesi \xF6neriliyor. Derslik s\u0131k\u0131\u015F\u0131kl\u0131\u011F\u0131 azalacak ama devam ve etkile\u015Fim tart\u0131\u015F\u0131l\u0131yor.",
      threshold: "basit_cogunluk",
      thresholdRule: "A\u011F\u0131rl\u0131kl\u0131 deste\u011Fin yar\u0131s\u0131ndan fazlas\u0131",
      stakeholders: {
        yonetim: 1,
        fenMuh: 1,
        sosyal: 0,
        ogrenci: 2,
        idari: 1
      },
      lobbyOptions: [
        {
          id: "ikna",
          label: "Kulis yap ve ikna et",
          description: "Karars\u0131z bloklarla g\xF6r\xFC\u015F\xFCl\xFCr; bir sonraki oylamada destek artar.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Taviz vererek uzla\u015F",
          description: "Metin yumu\u015Fat\u0131l\u0131r; kar\u015F\u0131 bloklar yumu\u015Far, etkinin bir k\u0131sm\u0131 azal\u0131r.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Metni oldu\u011Fu gibi oyla",
          description: "Ek destek aranmaz.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "Hibrit ders politikas\u0131 kabul edildi; \xE7evrim i\xE7i ders kay\u0131t altyap\u0131s\u0131 g\xFC\xE7lendirildi.",
        ret: "T\xFCm dersler y\xFCz y\xFCze kalmaya devam etti.",
        erteleme: "Bir d\xF6nemlik pilot i\xE7in karar sonraya b\u0131rak\u0131ld\u0131."
      },
      outcomeEffects: {
        kabul: {
          OM: 3,
          MS: 1,
          AK: -1
        },
        ret: {
          AK: 1,
          OM: -2
        },
        erteleme: {
          OM: 1
        }
      },
      cooldownTerms: 4
    },
    {
      id: "sg05",
      type: "senato_gundemi",
      title: "Ye\u015Fil ve Yaya Kamp\xFCs D\xF6n\xFC\u015F\xFCm\xFC",
      board: "senato",
      category: "senato",
      seasons: [
        "bahar",
        "yaz"
      ],
      roles: [
        "rektor",
        "dekan",
        "genelsekreter"
      ],
      situation: "Kamp\xFCs merkezindeki otoparklar\u0131n ta\u015F\u0131narak yaya yollar\u0131, bisiklet \u015Feritleri ve g\xFCne\u015F panelleri kurulmas\u0131 \xF6neriliyor.",
      threshold: "basit_cogunluk",
      thresholdRule: "A\u011F\u0131rl\u0131kl\u0131 deste\u011Fin yar\u0131s\u0131ndan fazlas\u0131",
      stakeholders: {
        yonetim: 1,
        fenMuh: 1,
        sosyal: 1,
        ogrenci: 2,
        idari: -2
      },
      lobbyOptions: [
        {
          id: "ikna",
          label: "Kulis yap ve ikna et",
          description: "Karars\u0131z bloklarla g\xF6r\xFC\u015F\xFCl\xFCr; bir sonraki oylamada destek artar.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Taviz vererek uzla\u015F",
          description: "Metin yumu\u015Fat\u0131l\u0131r; kar\u015F\u0131 bloklar yumu\u015Far, etkinin bir k\u0131sm\u0131 azal\u0131r.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Metni oldu\u011Fu gibi oyla",
          description: "Ek destek aranmaz.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "D\xF6n\xFC\u015F\xFCm plan\u0131 kabul edildi; ilk etap yaz d\xF6neminde ba\u015Flayacak.",
        ret: "Plan reddedildi; otopark d\xFCzeni korundu.",
        erteleme: "Ula\u015F\u0131m anketi yap\u0131lmas\u0131na karar verildi."
      },
      outcomeEffects: {
        kabul: {
          OM: 3,
          AI: 3,
          PM: -2,
          MS: -2
        },
        ret: {
          PM: 1,
          OM: -1
        },
        erteleme: {
          OM: 0
        }
      },
      cost: {
        cash: -6
      },
      cooldownTerms: 4
    },
    {
      id: "sg06",
      type: "senato_gundemi",
      title: "\xD6l\xE7me-De\u011Ferlendirme ve B\xFCt\xFCnleme Hakk\u0131",
      board: "senato",
      category: "senato",
      seasons: [
        "guz",
        "bahar"
      ],
      roles: [
        "rektor",
        "dekan",
        "genelsekreter"
      ],
      situation: "Ba\u011F\u0131l de\u011Ferlendirme s\u0131n\u0131rlar\u0131 ve b\xFCt\xFCnleme s\u0131nav\u0131 hakk\u0131 yeniden d\xFCzenlenmek isteniyor.",
      threshold: "basit_cogunluk",
      thresholdRule: "A\u011F\u0131rl\u0131kl\u0131 deste\u011Fin yar\u0131s\u0131ndan fazlas\u0131",
      stakeholders: {
        yonetim: 0,
        fenMuh: -1,
        sosyal: 1,
        ogrenci: 2,
        idari: 0
      },
      lobbyOptions: [
        {
          id: "ikna",
          label: "Kulis yap ve ikna et",
          description: "Karars\u0131z bloklarla g\xF6r\xFC\u015F\xFCl\xFCr; bir sonraki oylamada destek artar.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Taviz vererek uzla\u015F",
          description: "Metin yumu\u015Fat\u0131l\u0131r; kar\u015F\u0131 bloklar yumu\u015Far, etkinin bir k\u0131sm\u0131 azal\u0131r.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Metni oldu\u011Fu gibi oyla",
          description: "Ek destek aranmaz.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "B\xFCt\xFCnleme hakk\u0131 geni\u015Fletildi; de\u011Ferlendirme ilkeleri standartla\u015Ft\u0131.",
        ret: "Mevcut sistem korundu.",
        erteleme: "\xD6\u011Frenci g\xF6r\xFC\u015Fleri toplanarak yeniden g\xFCndeme al\u0131nacak."
      },
      outcomeEffects: {
        kabul: {
          OM: 4,
          PM: -2,
          AK: -1
        },
        ret: {
          PM: 1,
          OM: -2
        },
        erteleme: {
          OM: -1
        }
      },
      cooldownTerms: 4
    },
    {
      id: "ro_rektor",
      type: "rol_olayi",
      role: "rektor",
      title: "Bakanl\u0131ktan S\xFCrpriz Ziyaret",
      seasons: [
        "guz",
        "bahar"
      ],
      category: "rol",
      startNode: "n1",
      trigger: {
        roleActive: "rektor",
        chance: 0.35
      },
      cooldownTerms: 2,
      nodes: {
        n1: {
          id: "n1",
          speaker: "Rekt\xF6r \xD6zel Kalemi",
          text: "Hocam, yar\u0131n \xF6\u011Fleden sonra \xFCst d\xFCzey bir heyet kamp\xFCs\xFC ziyaret edecek. Program hen\xFCz belli de\u011Fil; heyete neyi g\xF6stermek istersiniz?",
          choices: [
            {
              id: "n1_s1",
              label: "Ara\u015Ft\u0131rma laboratuvarlar\u0131n\u0131 g\xF6ster",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "\xD6\u011Frenci meydan\u0131 ve topluluklar\u0131 g\xF6ster",
              next: "n2b"
            },
            {
              id: "n1_s3",
              label: "Stratejik plan sunumu yap",
              next: "n2c"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Profes\xF6r (Laboratuvar Sorumlusu)",
          text: "Hocam, laboratuvar haz\u0131r ama cihaz\u0131n biri bak\u0131mda. Yine de gururla g\xF6sterebiliriz; \xF6\u011Frenciler posterlerini haz\u0131rlad\u0131.",
          choices: [
            {
              id: "n2a_s1",
              label: "Poster sunumunu \xF6ne \xE7\u0131kar",
              next: null,
              effects: {
                AC: 3,
                AI: 3
              },
              outcome: "Heyet \xF6\u011Frenci posterlerinden etkilendi; ara\u015Ft\u0131rma i\u015F birli\u011Fi daveti geldi."
            },
            {
              id: "n2a_s2",
              label: "Bak\u0131mdaki cihaz i\xE7in ek b\xFCt\xE7e talep et",
              next: null,
              effects: {
                MS: 2,
                AI: 1
              },
              cashDelta: 6,
              outcome: "Bak\u0131m \xF6dene\u011Fi h\u0131zland\u0131r\u0131ld\u0131."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "SKS Daire Ba\u015Fkan\u0131",
          text: "Meydan haz\u0131r hocam, topluluklar stant a\xE7mak i\xE7in can at\u0131yor. Yaln\u0131z ses sistemi biraz eski.",
          choices: [
            {
              id: "n2b_s1",
              label: "Topluluklara sahne ver",
              next: null,
              effects: {
                OM: 4,
                AI: 2
              },
              cashDelta: -2,
              outcome: "Heyet kamp\xFCs ya\u015Fam\u0131n\u0131 canl\u0131 buldu."
            },
            {
              id: "n2b_s2",
              label: "K\u0131sa bir kar\u015F\u0131lama ile yetin",
              next: null,
              effects: {
                OM: 1
              },
              outcome: "Ziyaret sorunsuz ama s\u0131radan ge\xE7ti."
            }
          ]
        },
        n2c: {
          id: "n2c",
          speaker: "Genel Sekreter",
          text: "Sunum haz\u0131r hocam, ama son iki d\xF6nemin g\xF6stergelerinde \xF6\u011Frenci memnuniyeti d\xFC\u015F\xFC\u015Fte. Grafi\u011Fi oldu\u011Fu gibi mi b\u0131rakal\u0131m?",
          choices: [
            {
              id: "n2c_s1",
              label: "Verileri \u015Feffaf sun, iyile\u015Ftirme plan\u0131n\u0131 anlat",
              next: null,
              effects: {
                AK: 3,
                AI: 2
              },
              outcome: "\u015Eeffafl\u0131k takdir edildi; iyile\u015Ftirme plan\u0131 destek g\xF6rd\xFC."
            },
            {
              id: "n2c_s2",
              label: "Grafi\u011Fi sunumdan \xE7\u0131kar",
              next: null,
              effects: {
                AI: -2,
                AK: -2
              },
              outcome: "Heyet eksik veriyi fark etti; sorular sertle\u015Fti."
            }
          ]
        }
      }
    },
    {
      id: "ro_dekan",
      type: "rol_olayi",
      role: "dekan",
      title: "Fak\xFClte Kurulunda Ders Program\u0131 Krizi",
      seasons: [
        "guz"
      ],
      category: "rol",
      startNode: "n1",
      trigger: {
        roleActive: "dekan",
        chance: 0.35
      },
      cooldownTerms: 2,
      nodes: {
        n1: {
          id: "n1",
          speaker: "Fak\xFClte Sekreteri",
          text: "Say\u0131n Dekan\u0131m, \xFC\xE7 b\xF6l\xFCm ayn\u0131 amfiyi sal\u0131 sabah\u0131 i\xE7in istemi\u015F. B\xF6l\xFCm ba\u015Fkanlar\u0131 kap\u0131da bekliyor.",
          choices: [
            {
              id: "n1_s1",
              label: "B\xF6l\xFCm ba\u015Fkanlar\u0131n\u0131 birlikte dinle",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Program\u0131 derslik kapasitesine g\xF6re kendin yap",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "B\xF6l\xFCm Ba\u015Fkan\u0131",
          text: "Hocam, bizim \xFC\xE7\xFCnc\xFC s\u0131n\u0131flar laboratuvardan \xE7\u0131k\u0131p hemen bu derse giriyor; saat de\u011Fi\u015Firse zincir bozulur.",
          choices: [
            {
              id: "n2a_s1",
              label: "Ortak bir uzla\u015Fma \xF6ner",
              next: null,
              effects: {
                PM: 3,
                OM: 1
              },
              outcome: "B\xF6l\xFCmler uzla\u015Ft\u0131; biri dersi \xF6\u011Fleden sonraya ald\u0131."
            },
            {
              id: "n2a_s2",
              label: "K\u0131demli b\xF6l\xFCme \xF6ncelik ver",
              next: null,
              effects: {
                PM: -2,
                OM: -1
              },
              outcome: "Karar h\u0131zl\u0131 \xE7\u0131kt\u0131 ama di\u011Fer b\xF6l\xFCm k\u0131r\u0131ld\u0131."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "\xD6\u011Frenci Temsilcisi",
          text: "Hocam, yeni programda iki dersimiz \xFCst \xFCste \xE7ak\u0131\u015F\u0131yor, haberimiz olmadan de\u011Fi\u015Fmi\u015F.",
          choices: [
            {
              id: "n2b_s1",
              label: "Program\u0131 \xF6\u011Frencilerle g\xF6zden ge\xE7ir",
              next: null,
              effects: {
                OM: 3,
                PM: 1
              },
              outcome: "\xC7ak\u0131\u015Fmalar giderildi."
            },
            {
              id: "n2b_s2",
              label: "Program kesinle\u015Fti de",
              next: null,
              effects: {
                OM: -3
              },
              outcome: "\xC7ak\u0131\u015Fma d\xF6nem boyunca s\xFCrd\xFC."
            }
          ]
        }
      }
    },
    {
      id: "ro_bolum",
      type: "rol_olayi",
      role: "bolum",
      title: "Ders De\u011Ferlendirme Anketi Sonu\xE7lar\u0131",
      seasons: [
        "guz",
        "bahar"
      ],
      category: "rol",
      startNode: "n1",
      trigger: {
        roleActive: "bolum",
        chance: 0.35
      },
      cooldownTerms: 2,
      nodes: {
        n1: {
          id: "n1",
          speaker: "B\xF6l\xFCm Sekreteri",
          text: "Hocam, d\xF6nem sonu ders de\u011Ferlendirme anketleri geldi. Bir dersin puan\u0131 \xE7ok d\xFC\u015F\xFCk; hocas\u0131 da sonu\xE7lar\u0131 g\xF6rmek istiyor.",
          choices: [
            {
              id: "n1_s1",
              label: "Hocayla ba\u015F ba\u015Fa konu\u015F",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Sonu\xE7lar\u0131 b\xF6l\xFCm kurulunda payla\u015F",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "\xD6\u011Fretim \xDCyesi",
          text: "\xD6\u011Frenciler dersi zor bulmu\u015F. Ben standard\u0131 d\xFC\u015F\xFCrmem ama belki anlat\u0131m y\xF6ntemini de\u011Fi\u015Ftirebilirim.",
          choices: [
            {
              id: "n2a_s1",
              label: "Ment\xF6rl\xFCk ve ders tasar\u0131m deste\u011Fi \xF6ner",
              next: null,
              effects: {
                AK: 3,
                PM: 2
              },
              cashDelta: -1,
              outcome: "Hoca yeni y\xF6ntemler denedi; sonraki d\xF6nem puanlar y\xFCkseldi."
            },
            {
              id: "n2a_s2",
              label: "Dersi ba\u015Fka hocaya ver",
              next: null,
              effects: {
                PM: -3,
                AK: 1
              },
              outcome: "Ders de\u011Fi\u015Fti ama hoca motivasyonunu kaybetti."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "\xD6\u011Fretim \xDCyesi",
          text: "Sonu\xE7lar\u0131 herkesin \xF6n\xFCnde konu\u015Fmak do\u011Fru mu? Bu bir yarg\u0131lama gibi olur.",
          choices: [
            {
              id: "n2b_s1",
              label: "Sonu\xE7lar\u0131 anonim \xF6zet olarak sun",
              next: null,
              effects: {
                AK: 2,
                PM: 1
              },
              outcome: "B\xF6l\xFCm genel iyile\u015Ftirme kararlar\u0131 ald\u0131."
            },
            {
              id: "n2b_s2",
              label: "\u0130simleri a\xE7\u0131k\xE7a payla\u015F",
              next: null,
              effects: {
                PM: -4,
                AK: 1
              },
              outcome: "Toplant\u0131 gergin bitti."
            }
          ]
        }
      }
    },
    {
      id: "ro_profesor",
      type: "rol_olayi",
      role: "profesor",
      title: "Doktora \xD6\u011Frencisinin Makale \u0130kilemi",
      seasons: [
        "guz",
        "bahar"
      ],
      category: "rol",
      startNode: "n1",
      trigger: {
        roleActive: "profesor",
        chance: 0.35
      },
      cooldownTerms: 2,
      nodes: {
        n1: {
          id: "n1",
          speaker: "Doktora \xD6\u011Frencisi",
          text: "Hocam, makalemiz ikinci kez 'min\xF6r revizyon' ald\u0131. Ama bir dergi bize h\u0131zl\u0131 yay\u0131n i\xE7in \xFCcretli se\xE7enek \xF6nerdi; biraz \u015F\xFCpheli g\xF6r\xFCn\xFCyor.",
          choices: [
            {
              id: "n1_s1",
              label: "Revizyonu birlikte yap\u0131p ayn\u0131 dergiye d\xF6n",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "H\u0131zl\u0131 yay\u0131n se\xE7ene\u011Fini ara\u015Ft\u0131r",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Doktora \xD6\u011Frencisi",
          text: "Hakemlerin istedi\u011Fi ek analiz iki hafta s\xFCrer hocam, ama yap\u0131labilir.",
          choices: [
            {
              id: "n2a_s1",
              label: "Ek analizi birlikte planla",
              next: null,
              effects: {
                AC: 4,
                PM: 1
              },
              outcome: "Makale kabul edildi; \xF6\u011Frenci ilk yay\u0131n\u0131n\u0131n sevincini ya\u015Fad\u0131."
            },
            {
              id: "n2a_s2",
              label: "Revizyonu \xF6\u011Frenciye b\u0131rak",
              next: null,
              effects: {
                AC: 1,
                PM: -1
              },
              outcome: "Revizyon gecikti; s\xFCre\xE7 uzad\u0131."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Doktora \xD6\u011Frencisi",
          text: "Derginin edit\xF6r kurulunu bulamad\u0131m hocam, ama kabul s\xF6z\xFC veriyorlar.",
          choices: [
            {
              id: "n2b_s1",
              label: "\u015E\xFCpheli dergilerden uzak dur, ba\u015Fka nitelikli dergi dene",
              next: null,
              effects: {
                AC: 2,
                AI: 2,
                AK: 1
              },
              outcome: "Makale nitelikli ba\u015Fka bir dergiye g\xF6nderildi."
            },
            {
              id: "n2b_s2",
              label: "H\u0131zl\u0131 yay\u0131n\u0131 kabul et",
              next: null,
              effects: {
                AC: 1,
                AI: -3,
                AK: -2
              },
              cashDelta: -2,
              outcome: "Yay\u0131n \xE7\u0131kt\u0131 ama b\xF6l\xFCmde 'bu dergi g\xFCvenilir mi' tart\u0131\u015Fmas\u0131 ba\u015Flad\u0131."
            }
          ]
        }
      }
    },
    {
      id: "ro_genelsekreter",
      type: "rol_olayi",
      role: "genelsekreter",
      title: "EBYS'de Kaybolan Evrak",
      seasons: [
        "guz",
        "bahar",
        "yaz"
      ],
      category: "rol",
      startNode: "n1",
      trigger: {
        roleActive: "genelsekreter",
        chance: 0.35
      },
      cooldownTerms: 2,
      nodes: {
        n1: {
          id: "n1",
          speaker: "Yaz\u0131 \u0130\u015Fleri \u015Eefi",
          text: "Genel Sekreterim, senatoya gidecek \xFC\xE7 dosya elektronik belge sisteminde 'beklemede' g\xF6r\xFCn\xFCyor, ama kimse kimde oldu\u011Funu bilmiyor. Toplant\u0131 yar\u0131n.",
          choices: [
            {
              id: "n1_s1",
              label: "Dosyalar\u0131n izini s\xFCr",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Birimleri telefonla tek tek ara",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Bilgi \u0130\u015Flem Uzman\u0131",
          text: "Efendim, dosyalar bir paraf ad\u0131m\u0131nda tak\u0131lm\u0131\u015F; paraf yetkisi izinde olan bir personelde.",
          choices: [
            {
              id: "n2a_s1",
              label: "Vek\xE2let tan\u0131mlay\u0131p s\xFCreci a\xE7",
              next: null,
              effects: {
                PM: 2,
                AK: 1
              },
              outcome: "Dosyalar zaman\u0131nda senatoya ula\u015Ft\u0131."
            },
            {
              id: "n2a_s2",
              label: "\u0130zin d\xF6n\xFC\u015F\xFCn\xFC bekle",
              next: null,
              effects: {
                PM: -1,
                AK: -2
              },
              outcome: "G\xFCndem bir sonraki toplant\u0131ya kald\u0131."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Dekan Sekreteri",
          text: "Biz dosyay\u0131 ge\xE7en hafta g\xF6nderdik efendim, \xE7\u0131kt\u0131s\u0131 da bizde var.",
          choices: [
            {
              id: "n2b_s1",
              label: "\xC7\u0131kt\u0131 \xFCzerinden s\xFCreci ilerlet",
              next: null,
              effects: {
                PM: 1
              },
              outcome: "Toplant\u0131 planland\u0131\u011F\u0131 gibi yap\u0131ld\u0131."
            },
            {
              id: "n2b_s2",
              label: "S\xFCreci yeniden ba\u015Flat",
              next: null,
              effects: {
                PM: -2
              },
              outcome: "Herkes ayn\u0131 evrak\u0131 ikinci kez haz\u0131rlad\u0131."
            }
          ]
        }
      }
    },
    {
      id: "ro_oidb",
      type: "rol_olayi",
      role: "oidb",
      title: "Ders Kay\u0131t Haftas\u0131nda Sistem Yo\u011Funlu\u011Fu",
      seasons: [
        "guz",
        "bahar"
      ],
      category: "rol",
      startNode: "n1",
      trigger: {
        roleActive: "oidb",
        chance: 0.35
      },
      cooldownTerms: 2,
      nodes: {
        n1: {
          id: "n1",
          speaker: "\xD6\u011Frenci \u0130\u015Fleri Memuru",
          text: "Ba\u015Fkan\u0131m, ders kay\u0131t sistemi ilk saatte yo\u011Funluktan yava\u015Flad\u0131; kap\u0131da 40 \xF6\u011Frenci s\u0131ra bekliyor, baz\u0131lar\u0131 'dersler doluyor' diye endi\u015Feli.",
          choices: [
            {
              id: "n1_s1",
              label: "Kay\u0131tlar\u0131 s\u0131n\u0131f d\xFCzeyine g\xF6re saatlere b\xF6l",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Ek kontenjan a\xE7\u0131p sistemi rahatlat",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "\xD6\u011Frenci",
          text: "Ba\u015Fkan\u0131m, benim saatim ak\u015Fam; ama o saate kadar istedi\u011Fim se\xE7meli dolar m\u0131?",
          choices: [
            {
              id: "n2a_s1",
              label: "Pop\xFCler se\xE7melilere yedek kontenjan ay\u0131r",
              next: null,
              effects: {
                OM: 3,
                AK: 1
              },
              outcome: "Kay\u0131tlar d\xFCzenli tamamland\u0131."
            },
            {
              id: "n2a_s2",
              label: "Saat plan\u0131n\u0131 de\u011Fi\u015Ftirme",
              next: null,
              effects: {
                OM: -1
              },
              outcome: "Ak\u015Fam kay\u0131t olanlar baz\u0131 se\xE7melileri ka\xE7\u0131rd\u0131."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "B\xF6l\xFCm Ba\u015Fkan\u0131",
          text: "Ek kontenjan a\xE7arsan\u0131z s\u0131n\u0131f mevcudu 80'i ge\xE7er, uygulama imk\xE2ns\u0131z olur.",
          choices: [
            {
              id: "n2b_s1",
              label: "\u0130kinci \u015Fube a\xE7",
              next: null,
              effects: {
                OM: 2,
                PM: -2,
                MS: -1
              },
              cashDelta: -2,
              outcome: "Yeni \u015Fube a\xE7\u0131ld\u0131; ders y\xFCk\xFC biraz artt\u0131."
            },
            {
              id: "n2b_s2",
              label: "Kontenjan\u0131 koru",
              next: null,
              effects: {
                OM: -2,
                AK: 1
              },
              outcome: "Baz\u0131 \xF6\u011Frenciler se\xE7meli dersini de\u011Fi\u015Ftirdi."
            }
          ]
        }
      }
    },
    {
      id: "ro_sks",
      type: "rol_olayi",
      role: "sks",
      title: "Topluluklar Aras\u0131 Stand Kavgas\u0131",
      seasons: [
        "bahar"
      ],
      category: "rol",
      startNode: "n1",
      trigger: {
        roleActive: "sks",
        chance: 0.35
      },
      cooldownTerms: 2,
      nodes: {
        n1: {
          id: "n1",
          speaker: "Topluluk Dan\u0131\u015Fman\u0131",
          text: "Ba\u015Fkan\u0131m, iki topluluk \u015Fenlik alan\u0131nda ayn\u0131 k\xF6\u015Fe stand\u0131 i\xE7in anla\u015Fam\u0131yor; biri 'biz ge\xE7en y\u0131l da buradayd\u0131k' diyor.",
          choices: [
            {
              id: "n1_s1",
              label: "Topluluk ba\u015Fkanlar\u0131n\u0131 bir araya getir",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Kura \xE7ek",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "\xD6\u011Frenci Toplulu\u011Fu Ba\u015Fkan\u0131",
          text: "Biz ge\xE7en y\u0131l \xE7ok emek verdik, yerimizi kaybetmek istemiyoruz.",
          choices: [
            {
              id: "n2a_s1",
              label: "Ortak etkinlik alan\u0131 \xF6ner",
              next: null,
              effects: {
                OM: 3,
                PM: 1
              },
              cashDelta: -1,
              outcome: "\u0130ki topluluk ortak bir at\xF6lye d\xFCzenledi."
            },
            {
              id: "n2a_s2",
              label: "Ge\xE7en y\u0131lkine \xF6ncelik ver",
              next: null,
              effects: {
                OM: -1
              },
              outcome: "Di\u011Fer topluluk karar\u0131 adil bulmad\u0131."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "\xD6\u011Frenci Toplulu\u011Fu Ba\u015Fkan\u0131",
          text: "Kura m\u0131? Peki, ama kazanan k\xF6\u015Fe de\u011Filse sahneye yak\u0131n ba\u015Fka yer isteriz.",
          choices: [
            {
              id: "n2b_s1",
              label: "Kuray\u0131 kabul ettir, sahne program\u0131nda dengele",
              next: null,
              effects: {
                OM: 2
              },
              outcome: "Kura \xE7ekildi; sahne s\u0131ras\u0131 ile denge sa\u011Fland\u0131."
            },
            {
              id: "n2b_s2",
              label: "Tart\u0131\u015Fmay\u0131 ertele",
              next: null,
              effects: {
                OM: -2
              },
              outcome: "\u015Eenlik g\xFCn\xFC stand tart\u0131\u015Fmas\u0131 yeniden alevlendi."
            }
          ]
        }
      }
    },
    {
      id: "ro_yapi",
      type: "rol_olayi",
      role: "yapi",
      title: "K\xFCt\xFCphane \xC7at\u0131s\u0131nda Su S\u0131z\u0131nt\u0131s\u0131",
      seasons: [
        "guz"
      ],
      category: "rol",
      startNode: "n1",
      trigger: {
        roleActive: "yapi",
        chance: 0.35
      },
      cooldownTerms: 2,
      nodes: {
        n1: {
          id: "n1",
          speaker: "Bak\u0131m Onar\u0131m Teknisyeni",
          text: "M\xFCd\xFCr\xFCm, k\xFCt\xFCphane \xE7at\u0131s\u0131ndan su s\u0131z\u0131yor; s\xFCreli yay\u0131nlar b\xF6l\xFCm\xFCne daml\u0131yor. S\u0131nav d\xF6nemi yakla\u015F\u0131yor.",
          choices: [
            {
              id: "n1_s1",
              label: "B\xF6l\xFCm\xFC hemen kapat\u0131p onar",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Ge\xE7ici branda ile idare et",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "K\xFCt\xFCphane Daire Ba\u015Fkan\u0131",
          text: "B\xF6l\xFCm kapan\u0131rsa \xF6\u011Frenciler nereye \xE7al\u0131\u015Facak? S\u0131nav haftas\u0131 k\xFCt\xFCphane dolup ta\u015F\u0131yor.",
          choices: [
            {
              id: "n2a_s1",
              label: "Ge\xE7ici \xE7al\u0131\u015Fma alan\u0131 olarak amfiyi a\xE7",
              next: null,
              effects: {
                OM: 1,
                MS: -2,
                AK: 1
              },
              cashDelta: -4,
              outcome: "Onar\u0131m tamamland\u0131; \xF6\u011Frenciler amfide \xE7al\u0131\u015Ft\u0131."
            },
            {
              id: "n2a_s2",
              label: "Sadece b\xF6l\xFCm\xFC kapat",
              next: null,
              effects: {
                OM: -2,
                MS: -1
              },
              cashDelta: -3,
              outcome: "Onar\u0131m bitti ama s\u0131nav haftas\u0131nda yer s\u0131k\u0131nt\u0131s\u0131 oldu."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Bak\u0131m Onar\u0131m Teknisyeni",
          text: "Branda bir s\xFCre tutar ama ilk b\xFCy\xFCk ya\u011Fmurda yine akar.",
          choices: [
            {
              id: "n2b_s1",
              label: "Yaz tatilinde kal\u0131c\u0131 onar\u0131m planla",
              next: null,
              effects: {
                MS: 1,
                OM: -1
              },
              cashDelta: -1,
              outcome: "S\u0131z\u0131nt\u0131 ge\xE7ici olarak durdu."
            },
            {
              id: "n2b_s2",
              label: "Brandayla b\u0131rak",
              next: null,
              effects: {
                OM: -3,
                AK: -1
              },
              outcome: "Ya\u011Fmurda s\u0131z\u0131nt\u0131 geri d\xF6nd\xFC; kitaplar zarar g\xF6rd\xFC."
            }
          ]
        }
      }
    },
    {
      id: "buyuk_guz_acilisi",
      type: "buyuk_olay",
      title: "G\xFCz A\xE7\u0131l\u0131\u015F\u0131",
      season: "guz",
      kind: "kutlama",
      category: "kutlama",
      trigger: {
        season: "guz",
        phase: "donem_basi"
      },
      description: "Yeni akademik y\u0131l a\xE7\u0131l\u0131\u015F t\xF6reni: rekt\xF6rl\xFCk \xF6n\xFCnde bayraklar, meydanda yeni \xF6\u011Frenciler ve topluluk tan\u0131t\u0131m stantlar\u0131.",
      effects: {
        OM: 3,
        AI: 1
      },
      cashDelta: -2,
      visualTrigger: {
        location: "rektorluk_meydani",
        camera: "meydan_genis",
        particles: [
          "konfeti",
          "balon"
        ],
        npcDensity: "yuksek",
        npcMood: "heyecanli",
        lighting: "sabah_gunesli",
        weather: "acik",
        props: [
          "acilis_sahnesi",
          "topluluk_stantlari",
          "bayraklar"
        ],
        soundCue: "acilis_fanfar_ve_kalabalik_ugultusu",
        durationSec: 20
      },
      relatedCards: [
        "kk20"
      ]
    },
    {
      id: "buyuk_bahar_senligi",
      type: "buyuk_olay",
      title: "Bahar \u015Eenli\u011Fi",
      season: "bahar",
      kind: "kutlama",
      category: "kutlama",
      trigger: {
        season: "bahar",
        phase: "donem_sonu_oncesi",
        requiresSynergy: "senlikAmfisi"
      },
      description: "Amfi ve meydanda sahne kurulur, topluluk g\xF6sterileri ve ak\u015Fam konseri kamp\xFCs\xFC doldurur.",
      effects: {
        OM: 5,
        AI: 2
      },
      cashDelta: -4,
      visualTrigger: {
        location: "senlik_amfisi_meydan",
        camera: "sahne_ustu",
        particles: [
          "konfeti",
          "sahne_isiklari",
          "lazer"
        ],
        npcDensity: "cok_yuksek",
        npcMood: "coskulu",
        lighting: "aksam_renkli_sahne",
        weather: "acik_ilkbahar",
        props: [
          "konser_sahnesi",
          "yemek_stantlari",
          "isik_zincirleri"
        ],
        soundCue: "konser_muzigi_ve_alkis",
        durationSec: 30
      },
      relatedCards: [
        "kk04",
        "kk05"
      ]
    },
    {
      id: "buyuk_mezuniyet",
      type: "buyuk_olay",
      title: "Mezuniyet T\xF6reni",
      season: "bahar",
      kind: "kutlama",
      category: "kutlama",
      trigger: {
        season: "bahar",
        phase: "donem_sonu"
      },
      description: "Meydanda mezuniyet t\xF6reni: c\xFCbbeler, aileler ve finalde hep birlikte havaya at\u0131lan kepler.",
      effects: {
        OM: 4,
        AI: 3
      },
      cashDelta: -2,
      visualTrigger: {
        location: "senlik_amfisi_meydan",
        camera: "meydan_alcak_aci",
        particles: [
          "havaya_atilan_kepler",
          "konfeti",
          "kurdele"
        ],
        npcDensity: "cok_yuksek",
        npcMood: "gururlu",
        lighting: "ogle_gunesli",
        weather: "acik",
        props: [
          "mezuniyet_sahnesi",
          "cubbe_kep_kalabaligi",
          "fotograf_panosu"
        ],
        soundCue: "mezuniyet_marsi_ve_kep_atma_tezahurati",
        durationSec: 25
      },
      relatedCards: [
        "kk07"
      ]
    },
    {
      id: "buyuk_yokak_denetimi",
      type: "buyuk_olay",
      title: "Y\xD6KAK Akreditasyon Denetimi",
      season: "bahar",
      kind: "denetim",
      category: "denetim",
      trigger: {
        kpiMax: {
          AK: 70
        },
        minLevel: 2
      },
      description: "De\u011Ferlendirme tak\u0131m\u0131 kamp\xFCse gelir; toplant\u0131 salonlar\u0131, derslik ziyaretleri ve panolarda kalite afi\u015Fleri.",
      effects: {
        AK: 2
      },
      cashDelta: -2,
      visualTrigger: {
        location: "senato_salonu",
        camera: "ic_mekan_toplanti",
        particles: [
          "belge_yiginlari"
        ],
        npcDensity: "orta",
        npcMood: "tedirgin_duzenli",
        lighting: "notr_ic_mekan",
        weather: "degismez",
        props: [
          "toplanti_masasi",
          "kalite_afisleri",
          "sunum_ekrani"
        ],
        soundCue: "sessiz_koridor_ve_klavye_sesleri",
        durationSec: 15
      },
      relatedCards: [
        "kk01"
      ]
    },
    {
      id: "buyuk_proje_kazanimi",
      type: "buyuk_olay",
      title: "B\xFCy\xFCk T\xDCB\u0130TAK / AB Projesi Kazan\u0131m\u0131",
      season: "her_donem",
      kind: "firsat",
      category: "firsat",
      trigger: {
        afterEvent: "kk03",
        chance: 0.6
      },
      description: "B\xFCy\xFCk bir proje deste\u011Fi a\xE7\u0131kland\u0131; ara\u015Ft\u0131rma enstit\xFCs\xFCnde kutlama, laboratuvarlara yeni cihazlar gelir.",
      effects: {
        AC: 6,
        AI: 4,
        MS: 3
      },
      cashDelta: 6,
      visualTrigger: {
        location: "arastirma_enstitusu",
        camera: "enstitu_avlu",
        particles: [
          "isilti",
          "konfeti_mavi"
        ],
        npcDensity: "orta",
        npcMood: "gururlu",
        lighting: "aksam_sicak",
        weather: "acik",
        props: [
          "proje_pankarti",
          "yeni_cihaz_kasalari"
        ],
        soundCue: "alkis_ve_basari_jingle",
        durationSec: 15
      },
      relatedCards: []
    },
    {
      id: "buyuk_butce_kesintisi",
      type: "buyuk_olay",
      title: "B\xFCt\xE7e Kesintisi",
      season: "guz",
      kind: "kriz",
      category: "kriz",
      trigger: {
        cashBelow: 15,
        chance: 0.5
      },
      description: "\xD6denek k\u0131s\u0131nt\u0131s\u0131 kamp\xFCse yans\u0131r: baz\u0131 binalar\u0131n \u0131\u015F\u0131klar\u0131 erken s\xF6ner, in\u015Faat sahalar\u0131 bekler.",
      effects: {
        MS: -4,
        PM: -2,
        OM: -1
      },
      cashDelta: -5,
      visualTrigger: {
        location: "kampus_geneli",
        camera: "genel_bakis",
        particles: [
          "sonuk_isiklar"
        ],
        npcDensity: "dusuk",
        npcMood: "kaygili",
        lighting: "aksam_lo\u015F",
        weather: "kapali",
        props: [
          "duran_vinc",
          "kapali_isiklar"
        ],
        soundCue: "ruzgar_ve_sessiz_kampus",
        durationSec: 15
      },
      relatedCards: [
        "kk02"
      ]
    },
    {
      id: "buyuk_kar_tatili",
      type: "buyuk_olay",
      title: "Kar Tatili / Hava Olay\u0131",
      season: "guz",
      kind: "hava",
      category: "hava",
      trigger: {
        season: "guz",
        chance: 0.25
      },
      description: "Gece ya\u011Fan kar kamp\xFCs\xFC beyaza boyar; dersler \xE7evrim i\xE7ine al\u0131n\u0131r, \xF6\u011Frenciler meydanda kardan adam yapar.",
      effects: {
        OM: 2,
        PM: -1
      },
      cashDelta: -1,
      visualTrigger: {
        location: "kampus_geneli",
        camera: "genel_bakis",
        particles: [
          "kar_taneleri"
        ],
        npcDensity: "dusuk",
        npcMood: "neseli",
        lighting: "kis_sabahi_beyaz",
        weather: "kar",
        props: [
          "kardan_adam",
          "karla_kapli_catilar",
          "kar_kureyen_gorevli"
        ],
        soundCue: "boguk_kis_sessizligi_ve_kar_citirtisi",
        durationSec: 20
      },
      relatedCards: []
    },
    {
      id: "buyuk_topluluk_festivali",
      type: "buyuk_olay",
      title: "\xD6\u011Frenci Toplulu\u011Fu Festivali",
      season: "bahar",
      kind: "etkinlik",
      category: "etkinlik",
      trigger: {
        season: "bahar",
        kpiMin: {
          OM: 45
        }
      },
      description: "Topluluklar meydanda festival d\xFCzenler: m\xFCzik, dans g\xF6sterileri, oyun turnuvas\u0131 ve el yap\u0131m\u0131 stantlar.",
      effects: {
        OM: 4,
        PM: 1
      },
      cashDelta: -2,
      visualTrigger: {
        location: "ogrenci_yasam_merkezi_meydan",
        camera: "meydan_sokak_seviyesi",
        particles: [
          "renkli_bayraklar",
          "balon"
        ],
        npcDensity: "yuksek",
        npcMood: "eglenceli",
        lighting: "ikindi_sicak",
        weather: "acik",
        props: [
          "topluluk_stantlari",
          "kucuk_sahne",
          "oyun_turnuvasi_masalari"
        ],
        soundCue: "festival_muzigi_ve_tezahurat",
        durationSec: 20
      },
      relatedCards: [
        "kk05"
      ]
    },
    {
      id: "kk21",
      type: "karar_karti",
      title: "Kamp\xFCs\xFCn Sessiz Sakinleri: Kedi Evi Tart\u0131\u015Fmas\u0131",
      board: "yonetim_kurulu",
      category: "kampus_yasami",
      tone: "etkinlik",
      seasons: [
        "guz",
        "bahar"
      ],
      roles: [
        "sks",
        "yapi"
      ],
      trigger: {},
      cooldownTerms: 4,
      weight: 5,
      situation: "Kamp\xFCsteki yakla\u015F\u0131k k\u0131rk kedi i\xE7in \xF6\u011Frenciler karton kutulardan bar\u0131nak yapm\u0131\u015F. Veterinerlik kul\xFCb\xFC k\u0131s\u0131rla\u015Ft\u0131rma kampanyas\u0131 istiyor; baz\u0131 personel 'kediler yemekhaneye giriyor' diye \u015Fik\xE2yet\xE7i. Sosyal medyada #Kamp\xFCs\xFCnKedileri etiketi g\xFCndemde.",
      choices: [
        {
          id: "a",
          label: "Kedi evleri ve k\u0131s\u0131rla\u015Ft\u0131rma program\u0131",
          description: "Belediye veterinerli\u011Fiyle protokol yap\u0131l\u0131r; d\xFCzenli beslenme noktalar\u0131 kurulur.",
          effects: {
            OM: 3,
            PM: 1,
            AI: 1
          },
          outcome: "Kamp\xFCs 'hayvan dostu \xFCniversite' olarak an\u0131lmaya ba\u015Flad\u0131.",
          cashDelta: -2
        },
        {
          id: "b",
          label: "Beslemeyi \xF6\u011Frenci kul\xFCb\xFCne b\u0131rak",
          description: "Maliyet yok; kul\xFCp g\xF6n\xFCll\xFCleri kendi imk\xE2nlar\u0131yla devam eder.",
          effects: {
            OM: 1,
            PM: -1
          },
          outcome: "G\xF6n\xFCll\xFCler devam etti ama k\u0131\u015F\u0131n iki bar\u0131nak ya\u011Fmurda da\u011F\u0131ld\u0131."
        },
        {
          id: "c",
          label: "Bar\u0131naklar\u0131 kald\u0131r, kedileri bar\u0131na\u011Fa g\xF6nder",
          description: "\u015Eik\xE2yetler biter; \xF6\u011Frenci tepkisi b\xFCy\xFCk olur.",
          effects: {
            OM: -4,
            PM: 2
          },
          outcome: "Bar\u0131naklar kald\u0131r\u0131ld\u0131; \xF6\u011Frenciler imza kampanyas\u0131 ba\u015Flatt\u0131.",
          delayed: [
            {
              afterTerms: 1,
              effects: {
                AI: -2
              },
              note: "Yerel bas\u0131nda 'kedileri kovdular' haberi \xE7\u0131kt\u0131."
            }
          ]
        }
      ]
    },
    {
      id: "kk22",
      type: "karar_karti",
      title: "Kamp\xFCs Maskotu Oylamas\u0131",
      board: "yonetim_kurulu",
      category: "kampus_yasami",
      tone: "etkinlik",
      seasons: [
        "bahar"
      ],
      roles: [
        "sks",
        "rektor"
      ],
      trigger: {},
      cooldownTerms: 4,
      weight: 4,
      situation: "\xD6\u011Frenci konseyi \xFCniversiteye bir maskot se\xE7mek istiyor. \xDC\xE7 aday finale kald\u0131: mart\u0131 'Mart\u0131 Bey', zeytin a\u011Fac\u0131 'Zeytin Dede' ve bir robot 'Robo-Asistan'. Oylama kamp\xFCs uygulamas\u0131nda rekor kat\u0131l\u0131mla s\xFCr\xFCyor; bir grup 'mart\u0131 simit \xE7alar' diye itiraz ediyor.",
      choices: [
        {
          id: "a",
          label: "Oylamay\u0131 tan\u0131, kazanan\u0131 sahneye \xE7\u0131kar",
          description: "\u015Eenlikte maskot kost\xFCm\xFCyle tan\u0131t\u0131m yap\u0131l\u0131r.",
          effects: {
            OM: 4,
            AI: 1
          },
          outcome: "Kazanan maskot \u015Fenlikte sahneye \xE7\u0131kt\u0131; kost\xFCm k\u0131sa s\xFCrede \xF6\u011Frencilerin foto\u011Fraf noktas\u0131 oldu.",
          cashDelta: -1.5
        },
        {
          id: "b",
          label: "\xDC\xE7\xFCn\xFC de kullan: maskot ekibi",
          description: "Herkes memnun; ama \xFC\xE7 kost\xFCm ve \xFC\xE7 ayr\u0131 lisans i\u015Fi demek.",
          effects: {
            OM: 3,
            MS: -1
          },
          outcome: "\xDC\xE7 maskotlu 'kamp\xFCs ekibi' kuruldu; b\xFCt\xE7e biraz zorland\u0131.",
          cashDelta: -3
        },
        {
          id: "c",
          label: "Maskot konusunu ertele",
          description: "\xD6ncelik de\u011Fil; konsey hayal k\u0131r\u0131kl\u0131\u011F\u0131na u\u011Frar.",
          effects: {
            OM: -2
          },
          outcome: "Konsey sonucu beklerken oylama unutuldu; 'y\xF6netim mart\u0131dan korktu' esprisi yay\u0131ld\u0131."
        }
      ]
    },
    {
      id: "kk23",
      type: "karar_karti",
      title: "D\xF6ner Sermaye ve Dan\u0131\u015Fmanl\u0131k Geliri",
      board: "yonetim_kurulu",
      category: "butce",
      tone: "yonetim",
      seasons: [
        "guz",
        "yaz"
      ],
      roles: [
        "rektor",
        "genelsekreter",
        "profesor"
      ],
      trigger: {},
      cooldownTerms: 4,
      weight: 5,
      situation: "\u015Eehirdeki iki kurum \xFCniversiteden \xFCcretli dan\u0131\u015Fmanl\u0131k ve laboratuvar analizi istiyor. D\xF6ner sermaye geliri b\xF6l\xFCm b\xFCt\xE7elerine katk\u0131 sa\u011Flayabilir; ancak hocalar\u0131n ders y\xFCk\xFC zaten y\xFCksek ve '\xFCniversite \u015Firkete mi d\xF6n\xFC\u015F\xFCyor?' ele\u015Ftirisi var.",
      choices: [
        {
          id: "a",
          label: "Dan\u0131\u015Fmanl\u0131klar\u0131 kabul et, gelirin yar\u0131s\u0131 b\xF6l\xFCmlere",
          description: "Gelir artar; proje y\xFCr\xFCten hocalar\u0131n y\xFCk\xFC artar.",
          effects: {
            MS: 3,
            AC: 2,
            PM: -2
          },
          outcome: "\u0130lk s\xF6zle\u015Fmeler imzaland\u0131; d\xF6ner sermaye hesab\u0131na gelir girdi.",
          cashDelta: 6
        },
        {
          id: "b",
          label: "Yaln\u0131zca ara\u015Ft\u0131rma altyap\u0131s\u0131n\u0131 g\xFC\xE7lendiren i\u015Fleri al",
          description: "Se\xE7ici davran\u0131l\u0131r; gelir daha az ama ara\u015Ft\u0131rma \xE7\u0131kt\u0131s\u0131 korunur.",
          effects: {
            MS: 1,
            AC: 3,
            PM: 1
          },
          outcome: "Yaln\u0131zca ortak yay\u0131n \xFCretecek i\u015Fler al\u0131nd\u0131.",
          cashDelta: 2
        },
        {
          id: "c",
          label: "Dan\u0131\u015Fmanl\u0131\u011F\u0131 reddet, ders y\xFCk\xFCn\xFC koru",
          description: "Hocalar rahatlar; ek gelir f\u0131rsat\u0131 ka\xE7ar.",
          effects: {
            PM: 2,
            MS: -1
          },
          outcome: "Talepler geri \xE7evrildi; kurumlar ba\u015Fka \xFCniversiteyle anla\u015Ft\u0131."
        }
      ]
    },
    {
      id: "kk24",
      type: "karar_karti",
      title: "Ders Kitaplar\u0131 Yerine A\xE7\u0131k Ders Malzemesi",
      board: "senato",
      category: "egitim",
      tone: "firsat",
      seasons: [
        "guz",
        "bahar"
      ],
      roles: [
        "dekan",
        "profesor",
        "bolum"
      ],
      trigger: {},
      cooldownTerms: 4,
      weight: 5,
      situation: "\xD6\u011Frenciler ders kitaplar\u0131n\u0131n pahal\u0131la\u015Ft\u0131\u011F\u0131ndan \u015Fik\xE2yet\xE7i. K\xFCt\xFCphane, hocalar\u0131n kendi a\xE7\u0131k ders notlar\u0131n\u0131 haz\u0131rlay\u0131p Creative Commons lisans\u0131yla payla\u015Fmas\u0131n\u0131 \xF6neriyor. Baz\u0131 hocalar 'haz\u0131rlamak i\xE7in zaman yok' diyor.",
      choices: [
        {
          id: "a",
          label: "A\xE7\u0131k ders malzemesi te\u015Fviki ver",
          description: "Not haz\u0131rlayan hocalara k\xFC\xE7\xFCk te\u015Fvik ve tasar\u0131m deste\u011Fi.",
          effects: {
            AK: 3,
            OM: 3,
            PM: -1
          },
          outcome: "\u0130lk d\xF6nem on iki ders a\xE7\u0131k notlar\u0131n\u0131 yay\u0131nlad\u0131.",
          cashDelta: -3,
          delayed: [
            {
              afterTerms: 2,
              effects: {
                AI: 2,
                OM: 2
              },
              note: "A\xE7\u0131k notlar ba\u015Fka \xFCniversitelerden de indirildi; g\xF6r\xFCn\xFCrl\xFCk artt\u0131."
            }
          ]
        },
        {
          id: "b",
          label: "K\xFCt\xFCphaneye ek ders kitab\u0131 kopyas\u0131 al",
          description: "H\u0131zl\u0131 \xE7\xF6z\xFCm; maliyet her y\u0131l tekrarlar.",
          effects: {
            OM: 2
          },
          outcome: "Rezerv raf\u0131na yeni kopyalar eklendi; kuyruk k\u0131sald\u0131.",
          cashDelta: -2
        },
        {
          id: "c",
          label: "\xD6\u011Frenciler kendi aras\u0131n",
          description: "M\xFCdahale yok; memnuniyetsizlik s\xFCrer.",
          effects: {
            OM: -2,
            AK: -1
          },
          outcome: "\u015Eik\xE2yetler \xF6\u011Frenci temsilcileri arac\u0131l\u0131\u011F\u0131yla senatoya ta\u015F\u0131nd\u0131."
        }
      ]
    },
    {
      id: "kk25",
      type: "karar_karti",
      title: "Deprem ve Afet Toplanma Plan\u0131",
      board: "yonetim_kurulu",
      category: "altyapi",
      tone: "denetim",
      seasons: [
        "guz",
        "bahar",
        "yaz"
      ],
      roles: [
        "yapi",
        "genelsekreter"
      ],
      trigger: {},
      cooldownTerms: 5,
      weight: 6,
      situation: "\u0130l AFAD m\xFCd\xFCrl\xFC\u011F\xFC \xFCniversitelerden g\xFCncel afet toplanma plan\u0131 ve tahliye tatbikat\u0131 istedi. Yap\u0131 \u0130\u015Fleri baz\u0131 eski binalar\u0131n tabelalar\u0131n\u0131n eksik oldu\u011Funu, toplanma alan\u0131n\u0131n ise otopark olarak kullan\u0131ld\u0131\u011F\u0131n\u0131 bildirdi.",
      choices: [
        {
          id: "a",
          label: "Plan\u0131 yenile ve tam \xF6l\xE7ekli tatbikat yap",
          description: "Tabelalar, y\xF6nlendirme ve t\xFCm kamp\xFCs\xFCn kat\u0131ld\u0131\u011F\u0131 tatbikat.",
          effects: {
            AK: 3,
            PM: 2,
            OM: 1
          },
          outcome: "Tatbikat 11 dakikada tamamland\u0131; eksikler raporland\u0131 ve giderildi.",
          cashDelta: -3
        },
        {
          id: "b",
          label: "Yaln\u0131zca belgeleri g\xFCncelle",
          description: "Plan k\xE2\u011F\u0131t \xFCzerinde haz\u0131r olur; sahada denenmez.",
          effects: {
            AK: 1
          },
          outcome: "Dosya AFAD'a g\xF6nderildi; sahadaki eksikler yerinde kald\u0131.",
          cashDelta: -0.5,
          delayed: [
            {
              afterTerms: 2,
              effects: {
                AK: -2
              },
              note: "Sonraki denetimde toplanma alan\u0131 yine otopark olarak kullan\u0131l\u0131yordu."
            }
          ]
        },
        {
          id: "c",
          label: "Gelecek y\u0131la b\u0131rak",
          description: "B\xFCt\xE7e korunur; risk ve denetim sorunu b\xFCy\xFCr.",
          effects: {
            MS: 1,
            AK: -3,
            PM: -1
          },
          outcome: "Plan ertelendi; personel 'bir \u015Fey olursa ne yapaca\u011F\u0131z?' diye sordu."
        }
      ]
    },
    {
      id: "kk26",
      type: "karar_karti",
      title: "Yurt Ba\u015Fvurular\u0131nda Rekor Art\u0131\u015F",
      board: "yonetim_kurulu",
      category: "ogrenci_hizmetleri",
      tone: "kriz",
      seasons: [
        "yaz",
        "guz"
      ],
      roles: [
        "sks",
        "genelsekreter",
        "oidb"
      ],
      trigger: {},
      cooldownTerms: 4,
      weight: 6,
      situation: "Yurt ba\u015Fvurular\u0131 kontenjan\u0131n iki kat\u0131na \xE7\u0131kt\u0131. \u015Eehirdeki kira fiyatlar\u0131 artt\u0131\u011F\u0131 i\xE7in \xF6\u011Frenciler kamp\xFCs yurdunu tercih ediyor. Yurt m\xFCd\xFCrl\xFC\u011F\xFC \xFC\xE7 ki\u015Filik odalara d\xF6rd\xFCnc\xFC yatak eklemeyi \xF6neriyor; \xF6\u011Frenci konseyi buna kar\u015F\u0131.",
      choices: [
        {
          id: "a",
          label: "\xD6zel yurtlarla indirimli anla\u015Fma yap",
          description: "Kontenjan d\u0131\u015Far\u0131dan tamamlan\u0131r; \xFCniversite fark\u0131n bir k\u0131sm\u0131n\u0131 \xF6der.",
          effects: {
            OM: 3,
            MS: -2
          },
          outcome: "Anla\u015Fmal\u0131 yurtlarda 200 ki\u015Filik indirimli kontenjan a\xE7\u0131ld\u0131.",
          cashDelta: -4
        },
        {
          id: "b",
          label: "Odalara d\xF6rd\xFCnc\xFC yatak ekle",
          description: "Kapasite artar ama ya\u015Fam kalitesi d\xFC\u015Fer.",
          effects: {
            OM: -3,
            MS: 1
          },
          outcome: "Odalar kalabal\u0131kla\u015Ft\u0131; yurt \u015Fik\xE2yetleri artt\u0131."
        },
        {
          id: "c",
          label: "Ba\u015Far\u0131 ve gelir durumuna g\xF6re \xF6nceliklendir",
          description: "Yer de\u011Fi\u015Fmez; yerle\u015Femeyenler tepki g\xF6sterir.",
          effects: {
            OM: -1,
            AI: 1
          },
          outcome: "\u015Eeffaf bir puanlama ile yerle\u015Ftirme yap\u0131ld\u0131; yerle\u015Femeyenler i\xE7in kiral\u0131k ev ilan panosu a\xE7\u0131ld\u0131."
        }
      ]
    },
    {
      id: "kk27",
      type: "karar_karti",
      title: "Yemekhanede Vegan ve Vejetaryen Men\xFC Talebi",
      board: "yonetim_kurulu",
      category: "ogrenci_hizmetleri",
      tone: "etkinlik",
      seasons: [
        "guz",
        "bahar"
      ],
      roles: [
        "sks"
      ],
      trigger: {},
      cooldownTerms: 4,
      weight: 4,
      situation: "Bir grup \xF6\u011Frenci yemekhanede her g\xFCn en az bir vegan se\xE7enek olmas\u0131n\u0131 istiyor; 1.800 imza toplad\u0131lar. Y\xFCklenici firma 'ayr\u0131 \xFCretim hatt\u0131 gerekir, maliyet artar' diyor. Diyetisyen ise bakliyat a\u011F\u0131rl\u0131kl\u0131 men\xFCn\xFCn herkese iyi gelece\u011Fini s\xF6yl\xFCyor.",
      choices: [
        {
          id: "a",
          label: "Her g\xFCn bir vegan se\xE7enek",
          description: "Y\xFCkleniciyle ek protokol yap\u0131l\u0131r.",
          effects: {
            OM: 3,
            PM: 1
          },
          outcome: "Vegan se\xE7enek men\xFCye girdi; ilk hafta tahmin edilenden \xE7ok talep g\xF6rd\xFC.",
          cashDelta: -2
        },
        {
          id: "b",
          label: "Haftada iki g\xFCn alternatif men\xFC",
          description: "Uzla\u015Fma; talep k\u0131smen kar\u015F\u0131lan\u0131r.",
          effects: {
            OM: 1
          },
          outcome: "Sal\u0131 ve per\u015Fembe g\xFCnleri alternatif men\xFC ba\u015Flad\u0131."
        },
        {
          id: "c",
          label: "Talebi reddet",
          description: "Maliyet korunur; imza kampanyas\u0131 b\xFCy\xFCr.",
          effects: {
            OM: -2,
            MS: 1
          },
          outcome: "Talep reddedildi; \xF6\u011Frenciler kamp\xFCs giri\u015Finde kendi yemek stand\u0131n\u0131 kurdu."
        }
      ]
    },
    {
      id: "kk28",
      type: "karar_karti",
      title: "Kamp\xFCs Radyosu Kurulsun mu?",
      board: "yonetim_kurulu",
      category: "kampus_yasami",
      tone: "etkinlik",
      seasons: [
        "guz",
        "bahar"
      ],
      roles: [
        "sks",
        "oidb"
      ],
      trigger: {},
      cooldownTerms: 4,
      weight: 4,
      situation: "\u0130leti\u015Fim toplulu\u011Fu, eski g\xFCvenlik kul\xFCbesini st\xFCdyoya \xE7evirip internet \xFCzerinden yay\u0131n yapan bir kamp\xFCs radyosu kurmak istiyor. \u0130lk program \xF6nerileri: 'Hocan\u0131n Kap\u0131s\u0131 Kapal\u0131' (dan\u0131\u015Fma saatleri) ve 'Yemekhane G\xFCndemi'. Dekanl\u0131k 'i\xE7erik denetimi kimde olacak?' diye soruyor.",
      choices: [
        {
          id: "a",
          label: "St\xFCdyoyu kur, yay\u0131n kurulunu \xF6\u011Frenciler y\xF6netsin",
          description: "K\xFC\xE7\xFCk bir ekipman b\xFCt\xE7esi ve \xF6\u011Frenci yay\u0131n kurulu.",
          effects: {
            OM: 4,
            AI: 2
          },
          outcome: "Kamp\xFCs radyosu ilk yay\u0131n\u0131n\u0131 a\xE7\u0131l\u0131\u015F ziliyle yapt\u0131; 'Yemekhane G\xFCndemi' en \xE7ok dinlenen program oldu.",
          cashDelta: -2.5
        },
        {
          id: "b",
          label: "Duyuru sistemi \xFCzerinden haftal\u0131k podcast",
          description: "Daha ucuz; canl\u0131 yay\u0131n yok.",
          effects: {
            OM: 2
          },
          outcome: "Haftal\u0131k podcast ba\u015Flad\u0131; dinleyici az ama d\xFCzenli.",
          cashDelta: -0.5
        },
        {
          id: "c",
          label: "\u015Eimdilik izin verme",
          description: "Talep kapan\u0131r; topluluk ba\u015Fka \xFCniversitenin radyosuna konuk olur.",
          effects: {
            OM: -2
          },
          outcome: "Topluluk kom\u015Fu \xFCniversitenin radyosunda program yapmaya ba\u015Flad\u0131."
        }
      ]
    },
    {
      id: "kk29",
      type: "karar_karti",
      title: "Fahri Doktora ve Onursal Unvan Teklifi",
      board: "senato",
      category: "yonetim",
      tone: "yonetim",
      seasons: [
        "bahar",
        "yaz"
      ],
      roles: [
        "rektor",
        "dekan"
      ],
      trigger: {},
      cooldownTerms: 5,
      weight: 5,
      situation: "\u015Eehrin tan\u0131nm\u0131\u015F bir sanayicisi ve Nobel adayl\u0131\u011F\u0131yla an\u0131lan bir bilim insan\u0131 i\xE7in fahri doktora \xF6nerileri geldi. Sanayici \xFCniversiteye laboratuvar ba\u011F\u0131\u015F\u0131 s\xF6z\xFC veriyor; baz\u0131 senato \xFCyeleri 'ba\u011F\u0131\u015F kar\u015F\u0131l\u0131\u011F\u0131 unvan' g\xF6r\xFCnt\xFCs\xFCnden rahats\u0131z.",
      choices: [
        {
          id: "a",
          label: "Yaln\u0131zca bilim insan\u0131na ver",
          description: "Akademik \xF6l\xE7\xFCt \xF6ne \xE7\u0131kar; ba\u011F\u0131\u015F beklentisi riske girer.",
          effects: {
            AI: 3,
            AK: 2,
            MS: -1
          },
          outcome: "Fahri doktora bilim insan\u0131na verildi; t\xF6ren akademik \xE7evrelerde olumlu kar\u015F\u0131land\u0131."
        },
        {
          id: "b",
          label: "\u0130kisine de ver, \xF6l\xE7\xFCtleri a\xE7\u0131kla",
          description: "\u0130ki t\xF6ren; ba\u011F\u0131\u015F gelir, tart\u0131\u015Fma da.",
          effects: {
            AI: 1,
            MS: 3,
            PM: -1
          },
          outcome: "\u0130ki unvan da verildi; laboratuvar ba\u011F\u0131\u015F\u0131 geldi ama kamp\xFCste tart\u0131\u015Fma s\xFCrd\xFC.",
          cashDelta: 7
        },
        {
          id: "c",
          label: "Bu y\u0131l fahri doktora verme",
          description: "Tart\u0131\u015Fma biter; ba\u011F\u0131\u015F f\u0131rsat\u0131 ka\xE7ar.",
          effects: {
            PM: 1,
            AI: -1
          },
          outcome: "\xD6neriler gelecek y\u0131la b\u0131rak\u0131ld\u0131."
        }
      ]
    },
    {
      id: "kk30",
      type: "karar_karti",
      title: "Siber G\xFCvenlik Olay\u0131: Oltalama E-postalar\u0131",
      board: "yonetim_kurulu",
      category: "altyapi",
      tone: "kriz",
      seasons: [
        "guz",
        "bahar",
        "yaz"
      ],
      roles: [
        "yapi",
        "genelsekreter",
        "oidb"
      ],
      trigger: {},
      cooldownTerms: 4,
      weight: 6,
      situation: "'Burs \xF6demeniz i\xE7in \u015Fifrenizi g\xFCncelleyin' ba\u015Fl\u0131kl\u0131 e-postalar t\xFCm \xF6\u011Frencilere ula\u015Ft\u0131. Bilgi \u0130\u015Flem, 60 kadar hesab\u0131n ele ge\xE7irildi\u011Fini ve baz\u0131 not giri\u015Flerinin de\u011Fi\u015Ftirilmi\u015F olabilece\u011Fini bildirdi.",
      choices: [
        {
          id: "a",
          label: "Sistemleri ge\xE7ici kapat, t\xFCm \u015Fifreleri s\u0131f\u0131rla",
          description: "G\xFCvenli ama kay\u0131t ve s\u0131nav i\u015Fleri birka\xE7 g\xFCn aksar.",
          effects: {
            AK: 2,
            OM: -2,
            PM: -1
          },
          outcome: "Sistemler iki g\xFCn kapal\u0131 kald\u0131; t\xFCm hesaplar g\xFCvenli \u015Fekilde yenilendi.",
          cashDelta: -2
        },
        {
          id: "b",
          label: "Yaln\u0131zca etkilenen hesaplar\u0131 kilitle ve e\u011Fitim ver",
          description: "Daha az aksama; risk tamamen kapanmayabilir.",
          effects: {
            OM: 1,
            AK: -1
          },
          outcome: "Etkilenen hesaplar kilitlendi; fark\u0131ndal\u0131k e\u011Fitimi yap\u0131ld\u0131.",
          delayed: [
            {
              afterTerms: 1,
              effects: {
                AK: -2,
                AI: -1
              },
              note: "Yeni bir oltalama dalgas\u0131 geldi; bu kez personel hesaplar\u0131 hedef al\u0131nd\u0131."
            }
          ]
        },
        {
          id: "c",
          label: "D\u0131\u015F g\xFCvenlik firmas\u0131ndan destek al",
          description: "H\u0131zl\u0131 ve uzman \xE7\xF6z\xFCm; maliyeti y\xFCksek.",
          effects: {
            AK: 3,
            AI: 1
          },
          outcome: "Firma 24 saatte a\xE7\u0131klar\u0131 kapatt\u0131 ve kay\u0131tlar\u0131 do\u011Frulad\u0131.",
          cashDelta: -6
        }
      ]
    },
    {
      id: "kk31",
      type: "karar_karti",
      title: "Misafir Ara\u015Ft\u0131rmac\u0131 Program\u0131",
      board: "yonetim_kurulu",
      category: "uluslararasi",
      tone: "firsat",
      seasons: [
        "guz",
        "bahar"
      ],
      roles: [
        "profesor",
        "rektor",
        "dekan"
      ],
      trigger: {},
      cooldownTerms: 4,
      weight: 5,
      situation: "Yurt d\u0131\u015F\u0131ndaki \xFC\xE7 ara\u015Ft\u0131rmac\u0131 bir d\xF6nem i\xE7in kamp\xFCste \xE7al\u0131\u015Fmak istiyor. Biri alan\u0131nda \xE7ok tan\u0131nm\u0131\u015F; ama lojman yok ve ders verme beklentisi konusunda belirsizlik var.",
      choices: [
        {
          id: "a",
          label: "Konaklama deste\u011Fi ve seminer dizisi",
          description: "Misafirler haftal\u0131k a\xE7\u0131k seminer verir.",
          effects: {
            AC: 4,
            AI: 3,
            PM: 1
          },
          outcome: "Seminer dizisi dolu salonlarda yap\u0131ld\u0131; ortak makale planlar\u0131 ba\u015Flad\u0131.",
          cashDelta: -5
        },
        {
          id: "b",
          label: "Yaln\u0131zca \xE7al\u0131\u015Fma alan\u0131 sa\u011Fla",
          description: "D\xFC\u015F\xFCk maliyet; etkile\u015Fim s\u0131n\u0131rl\u0131.",
          effects: {
            AC: 2
          },
          outcome: "Misafirler laboratuvarlarda \xE7al\u0131\u015Ft\u0131; kamp\xFCs onlar\u0131 pek tan\u0131mad\u0131.",
          cashDelta: -1
        },
        {
          id: "c",
          label: "Daveti gelecek y\u0131la ertele",
          description: "B\xFCt\xE7e korunur; ara\u015Ft\u0131rmac\u0131lar ba\u015Fka daveti kabul eder.",
          effects: {
            MS: 1,
            AC: -2,
            AI: -1
          },
          outcome: "\u0130ki ara\u015Ft\u0131rmac\u0131 ba\u015Fka bir \xFCniversitenin davetini kabul etti."
        }
      ]
    },
    {
      id: "kk32",
      type: "karar_karti",
      title: "Engelsiz Kamp\xFCs \xD6d\xFCl\xFC Ba\u015Fvurusu",
      board: "yonetim_kurulu",
      category: "altyapi",
      tone: "denetim",
      seasons: [
        "bahar"
      ],
      roles: [
        "yapi",
        "oidb",
        "sks"
      ],
      trigger: {},
      cooldownTerms: 5,
      weight: 5,
      situation: "Y\xD6K Engelsiz \xDCniversite \xF6d\xFClleri i\xE7in ba\u015Fvuru a\xE7\u0131ld\u0131. Eri\u015Filebilirlik komisyonu rampalar\u0131n \xE7o\u011Funun uygun oldu\u011Funu, ancak iki binada asans\xF6r bulunmad\u0131\u011F\u0131n\u0131 ve k\xFCt\xFCphane giri\u015Findeki kap\u0131n\u0131n a\u011F\u0131r oldu\u011Funu bildirdi.",
      choices: [
        {
          id: "a",
          label: "Eksikleri gider ve ba\u015Fvur",
          description: "\u0130ki asans\xF6r ve otomatik kap\u0131 yat\u0131r\u0131m\u0131 yap\u0131l\u0131r.",
          effects: {
            OM: 3,
            AK: 3,
            AI: 2
          },
          outcome: "Eksikler giderildi; ba\u015Fvuru g\xFC\xE7l\xFC bir dosyayla yap\u0131ld\u0131.",
          cashDelta: -8,
          delayed: [
            {
              afterTerms: 2,
              effects: {
                AI: 3,
                OM: 2
              },
              note: "\xDCniversite Engelsiz Kamp\xFCs kategorisinde \xF6d\xFCle de\u011Fer g\xF6r\xFCld\xFC."
            }
          ]
        },
        {
          id: "b",
          label: "K\xFC\xE7\xFCk d\xFCzenlemelerle ba\u015Fvur",
          description: "Y\xF6nlendirme ve ta\u015F\u0131nabilir rampa; asans\xF6r yok.",
          effects: {
            OM: 1,
            AK: 1
          },
          outcome: "Ba\u015Fvuru yap\u0131ld\u0131; de\u011Ferlendirmede asans\xF6r eksikli\u011Fi belirtildi.",
          cashDelta: -1.5
        },
        {
          id: "c",
          label: "Bu y\u0131l ba\u015Fvurma",
          description: "Kaynak ba\u015Fka i\u015Flere kal\u0131r; engelsiz \xF6\u011Frenciler hayal k\u0131r\u0131kl\u0131\u011F\u0131 ya\u015Far.",
          effects: {
            OM: -2
          },
          outcome: "Ba\u015Fvuru yap\u0131lmad\u0131; engelsiz \xF6\u011Frenci birimi durumu raporlad\u0131."
        }
      ]
    },
    {
      id: "kk33",
      type: "karar_karti",
      title: "K\u0131smi Zamanl\u0131 \xD6\u011Frenci \xC7al\u0131\u015Fma Program\u0131",
      board: "yonetim_kurulu",
      category: "personel",
      tone: "etkinlik",
      seasons: [
        "guz",
        "bahar"
      ],
      roles: [
        "sks",
        "genelsekreter",
        "oidb"
      ],
      trigger: {},
      cooldownTerms: 4,
      weight: 5,
      situation: "K\xFCt\xFCphane, laboratuvarlar ve \xF6\u011Frenci i\u015Fleri k\u0131smi zamanl\u0131 \xE7al\u0131\u015Facak \xF6\u011Frenci istiyor. Program hem \xF6\u011Frencilere gelir hem birimlere destek sa\u011Flar; ancak sendika temsilcisi 'kadrolu i\u015Flerin \xF6\u011Frencilere yapt\u0131r\u0131lmas\u0131' endi\u015Fesini dile getirdi.",
      choices: [
        {
          id: "a",
          label: "Program\u0131 ba\u015Flat, g\xF6revleri a\xE7\u0131k\xE7a tan\u0131mla",
          description: "\xD6\u011Frenciler destek i\u015Flerinde \xE7al\u0131\u015F\u0131r; kadrolu i\u015Fler korunur.",
          effects: {
            OM: 3,
            PM: 1
          },
          outcome: "40 \xF6\u011Frenci k\xFCt\xFCphane ve laboratuvarlarda k\u0131smi zamanl\u0131 \xE7al\u0131\u015Fmaya ba\u015Flad\u0131.",
          cashDelta: -3
        },
        {
          id: "b",
          label: "Yaln\u0131zca k\xFCt\xFCphanede k\xFC\xE7\xFCk bir pilot",
          description: "S\u0131n\u0131rl\u0131 ba\u015Flang\u0131\xE7; sonu\xE7lar izlenir.",
          effects: {
            OM: 1
          },
          outcome: "K\xFCt\xFCphanede 10 \xF6\u011Frencilik pilot ba\u015Flad\u0131.",
          cashDelta: -1
        },
        {
          id: "c",
          label: "Program\u0131 a\xE7ma",
          description: "Sendika rahatlar; \xF6\u011Frenciler ek gelir f\u0131rsat\u0131n\u0131 ka\xE7\u0131r\u0131r.",
          effects: {
            PM: 1,
            OM: -2
          },
          outcome: "Program a\xE7\u0131lmad\u0131; \xF6\u011Frenci konseyi konuyu yeniden g\xFCndeme getirece\u011Fini a\xE7\u0131klad\u0131."
        }
      ]
    },
    {
      id: "kk34",
      type: "karar_karti",
      title: "Kamp\xFCste Arkeolojik Kal\u0131nt\u0131 Bulundu",
      board: "yonetim_kurulu",
      category: "altyapi",
      tone: "etkinlik",
      seasons: [
        "guz",
        "bahar",
        "yaz"
      ],
      roles: [
        "yapi",
        "rektor"
      ],
      trigger: {},
      cooldownTerms: 6,
      weight: 4,
      situation: "Yeni derslik blo\u011Funun temel kaz\u0131s\u0131nda ta\u015F duvar kal\u0131nt\u0131lar\u0131 \xE7\u0131kt\u0131. M\xFCze m\xFCd\xFCrl\xFC\u011F\xFC inceleme ba\u015Flatt\u0131; in\u015Faat en az iki ay duracak. Tarih b\xF6l\xFCm\xFC \xE7ok heyecanl\u0131, y\xFCklenici ise gecikme tazminat\u0131 konu\u015Fuyor. \xD6\u011Frenciler alana 'Kamp\xFCs Antik Kenti' ad\u0131n\u0131 verdi bile.",
      choices: [
        {
          id: "a",
          label: "Kaz\u0131y\u0131 destekle, alan\u0131 a\xE7\u0131k hava sergisine \xE7evir",
          description: "\u0130n\u015Faat ba\u015Fka parsele ta\u015F\u0131n\u0131r; kal\u0131nt\u0131lar korunur.",
          effects: {
            AI: 4,
            AC: 2,
            OM: 2
          },
          outcome: "Kal\u0131nt\u0131lar koruma alt\u0131na al\u0131nd\u0131; tarih b\xF6l\xFCm\xFC alan derslerini burada yapmaya ba\u015Flad\u0131.",
          cashDelta: -5,
          delayed: [
            {
              afterTerms: 2,
              effects: {
                AI: 2
              },
              note: "A\xE7\u0131k hava sergisi \u015Fehir turlar\u0131na eklendi."
            }
          ]
        },
        {
          id: "b",
          label: "M\xFCze incelemesini h\u0131zland\u0131rmak i\xE7in destek iste",
          description: "\u0130n\u015Faat k\u0131sa s\xFCrede devam eder; sergi f\u0131rsat\u0131 ka\xE7ar.",
          effects: {
            MS: -1,
            AI: 1
          },
          outcome: "\u0130nceleme h\u0131zland\u0131; in\u015Faat bir ay gecikmeyle s\xFCrd\xFC.",
          cashDelta: -2
        },
        {
          id: "c",
          label: "Kal\u0131nt\u0131y\u0131 kapat\u0131p in\u015Faata devam etmeye \xE7al\u0131\u015F",
          description: "Hukuki risk b\xFCy\xFCk; kamuoyu tepkisi olas\u0131.",
          effects: {
            AI: -4,
            AK: -2,
            MS: 1
          },
          outcome: "Giri\u015Fim m\xFCze m\xFCd\xFCrl\xFC\u011F\xFCnce durduruldu; \xFCniversite uyar\u0131 ald\u0131."
        }
      ]
    },
    {
      id: "kk35",
      type: "karar_karti",
      title: "Mezun \u0130stihdam Anketi Sonu\xE7lar\u0131",
      board: "yonetim_kurulu",
      category: "egitim",
      tone: "denetim",
      seasons: [
        "yaz",
        "guz"
      ],
      roles: [
        "oidb",
        "dekan",
        "bolum"
      ],
      trigger: {},
      cooldownTerms: 4,
      weight: 5,
      situation: "Kariyer merkezi mezunlar\u0131n y\xFCzde 38'inin ilk y\u0131l i\xE7inde kendi alan\u0131nda i\u015F bulamad\u0131\u011F\u0131n\u0131 a\xE7\u0131klad\u0131. Program akreditasyonlar\u0131nda bu veri sorulacak. B\xF6l\xFCmler 'm\xFCfredata sekt\xF6r dersleri ekleyelim' diyor; baz\u0131 hocalar '\xFCniversite meslek kursu de\u011Fil' g\xF6r\xFC\u015F\xFCnde.",
      choices: [
        {
          id: "a",
          label: "M\xFCfredata sekt\xF6r projesi ve kariyer dersi ekle",
          description: "Son s\u0131n\u0131f \xF6\u011Frencileri firma projelerinde \xE7al\u0131\u015F\u0131r.",
          effects: {
            AK: 3,
            OM: 2,
            PM: -1
          },
          outcome: "Sekt\xF6r projesi dersi pilot olarak iki b\xF6l\xFCmde ba\u015Flad\u0131.",
          cashDelta: -2,
          delayed: [
            {
              afterTerms: 2,
              effects: {
                AK: 2,
                AI: 2
              },
              note: "Pilot b\xF6l\xFCmlerin mezun istihdam oran\u0131 y\xFCkseldi."
            }
          ]
        },
        {
          id: "b",
          label: "Mezun mentorluk a\u011F\u0131 kur",
          description: "Mezunlar \xF6\u011Frencilere mentorluk yapar; maliyeti d\xFC\u015F\xFCk.",
          effects: {
            OM: 2,
            AI: 1
          },
          outcome: "120 mezun mentorluk a\u011F\u0131na kat\u0131ld\u0131.",
          cashDelta: -0.5
        },
        {
          id: "c",
          label: "Sonu\xE7lar\u0131 yay\u0131nlama, i\xE7 de\u011Ferlendirme yap",
          description: "Kamuoyu bask\u0131s\u0131 olmaz; \u015Feffafl\u0131k ele\u015Ftirisi gelebilir.",
          effects: {
            AK: -2
          },
          outcome: "Sonu\xE7lar yay\u0131nlanmad\u0131; akreditasyon ziyaretinde veri eksikli\u011Fi soruldu."
        }
      ]
    },
    {
      id: "kk36",
      type: "karar_karti",
      title: "Yaz Okulu A\xE7\u0131lmas\u0131 Talebi",
      board: "senato",
      category: "egitim",
      tone: "yonetim",
      seasons: [
        "bahar",
        "yaz"
      ],
      roles: [
        "oidb",
        "dekan",
        "bolum"
      ],
      trigger: {},
      cooldownTerms: 4,
      weight: 5,
      situation: "Alttan dersi olan \xF6\u011Frenciler yaz okulu istiyor. Yaz okulu gelir getirebilir; ancak hocalar\u0131n \xE7o\u011Fu yaz\u0131n ara\u015Ft\u0131rma ve kongre planlam\u0131\u015F durumda. Kom\u015Fu \xFCniversite yaz okulu a\xE7aca\u011F\u0131n\u0131 duyurdu ve bizim \xF6\u011Frenciler oraya ba\u015Fvurabilir.",
      choices: [
        {
          id: "a",
          label: "Yaz okulu a\xE7, ders verenlere ek ders \xFCcreti",
          description: "Gelir ve \xF6\u011Frenci memnuniyeti; hocalara ek \xF6deme.",
          effects: {
            OM: 3,
            MS: 2,
            PM: -1
          },
          outcome: "Yaz okulu 18 dersle a\xE7\u0131ld\u0131; kontenjanlar\u0131n \xE7o\u011Fu doldu.",
          cashDelta: 4
        },
        {
          id: "b",
          label: "Yaln\u0131zca \xE7evrim i\xE7i yaz dersleri",
          description: "Daha az y\xFCk; uygulamal\u0131 dersler kapsam d\u0131\u015F\u0131 kal\u0131r.",
          effects: {
            OM: 1,
            MS: 1
          },
          outcome: "\xC7evrim i\xE7i yaz dersleri a\xE7\u0131ld\u0131; laboratuvar dersleri beklemeye al\u0131nd\u0131.",
          cashDelta: 2
        },
        {
          id: "c",
          label: "Yaz okulu a\xE7ma",
          description: "Hocalar dinlenir; \xF6\u011Frenciler ba\u015Fka \xFCniversitenin yaz okuluna gider.",
          effects: {
            PM: 2,
            OM: -3,
            MS: -1
          },
          outcome: "\xD6\u011Frenciler kom\u015Fu \xFCniversitenin yaz okuluna ba\u015Fvurdu."
        }
      ]
    },
    {
      id: "kk37",
      type: "karar_karti",
      title: "Kamp\xFCs \u0130\xE7i Giri\u015Fimcilik Yar\u0131\u015Fmas\u0131 ve \xD6n Kulu\xE7ka",
      board: "yonetim_kurulu",
      category: "arastirma",
      tone: "firsat",
      seasons: [
        "bahar"
      ],
      roles: [
        "profesor",
        "sks",
        "rektor"
      ],
      trigger: {},
      cooldownTerms: 4,
      weight: 5,
      situation: "Teknokent, \xF6\u011Frenci ve mezunlar i\xE7in \xF6d\xFCll\xFC bir giri\u015Fimcilik yar\u0131\u015Fmas\u0131 ve alt\u0131 ayl\u0131k \xF6n kulu\xE7ka program\u0131 \xF6neriyor. 70'ten fazla tak\u0131m ba\u015Fvurdu; j\xFCri i\xE7in sekt\xF6r temsilcileri gerekiyor.",
      choices: [
        {
          id: "a",
          label: "Yar\u0131\u015Fmay\u0131 ve \xF6n kulu\xE7kay\u0131 birlikte destekle",
          description: "\xD6d\xFCl havuzu ve mentorluk sa\u011Flan\u0131r.",
          effects: {
            AC: 3,
            AI: 3,
            OM: 3
          },
          outcome: "Final gecesi amfide yap\u0131ld\u0131; \xFC\xE7 tak\u0131m \xF6n kulu\xE7kaya kabul edildi.",
          cashDelta: -4
        },
        {
          id: "b",
          label: "Yaln\u0131zca yar\u0131\u015Fmay\u0131 yap",
          description: "Daha ucuz; kulu\xE7ka deste\u011Fi yok.",
          effects: {
            OM: 2,
            AI: 1
          },
          outcome: "Yar\u0131\u015Fma yap\u0131ld\u0131; kazanan tak\u0131m destek bulamay\u0131nca projesini ask\u0131ya ald\u0131.",
          cashDelta: -1.5
        },
        {
          id: "c",
          label: "Teknokent kendi yaps\u0131n",
          description: "\xDCniversite ad\u0131 ge\xE7er ama sahiplenme zay\u0131f kal\u0131r.",
          effects: {
            AI: -1
          },
          outcome: "Yar\u0131\u015Fma teknokent taraf\u0131ndan yap\u0131ld\u0131; \xFCniversitenin katk\u0131s\u0131 g\xF6r\xFCnmedi."
        }
      ]
    },
    {
      id: "kk38",
      type: "karar_karti",
      title: "Servis G\xFCzerg\xE2h\u0131 ve Ula\u015F\u0131m Zamm\u0131",
      board: "yonetim_kurulu",
      category: "kampus_yasami",
      tone: "kriz",
      seasons: [
        "guz"
      ],
      roles: [
        "genelsekreter",
        "sks"
      ],
      trigger: {},
      cooldownTerms: 4,
      weight: 5,
      situation: "Servis firmas\u0131 yak\u0131t maliyetlerini gerek\xE7e g\xF6stererek s\xF6zle\u015Fmenin yeniden fiyatlanmas\u0131n\u0131 istedi. Ayn\u0131 hafta belediye otob\xFCs seferleri azalt\u0131ld\u0131. \xD6\u011Frenciler sabah derslerine ge\xE7 kal\u0131yor; personel servisinin kald\u0131r\u0131lmas\u0131 g\xFCndeme geldi.",
      choices: [
        {
          id: "a",
          label: "Yeni fiyat\u0131 kabul et, seferleri koru",
          description: "Ula\u015F\u0131m aksamamas\u0131 i\xE7in maliyet \xFCstlenilir.",
          effects: {
            OM: 2,
            PM: 2,
            MS: -3
          },
          outcome: "Seferler korundu; sabah gecikmeleri azald\u0131.",
          cashDelta: -6
        },
        {
          id: "b",
          label: "Personel servisini kald\u0131r, \xF6\u011Frenci seferlerini koru",
          description: "Tasarruf; personel tepkisi.",
          effects: {
            MS: 1,
            PM: -3,
            OM: 1
          },
          outcome: "Personel servisi kald\u0131r\u0131ld\u0131; personel aras\u0131nda ortak ara\xE7 gruplar\u0131 kuruldu.",
          cashDelta: -2
        },
        {
          id: "c",
          label: "Belediyeyle ek sefer i\xE7in g\xF6r\xFC\u015F",
          description: "Uzun vadeli \xE7\xF6z\xFCm; sonu\xE7 hemen gelmez.",
          effects: {
            OM: -1,
            AI: 1
          },
          outcome: "Belediye g\xF6r\xFC\u015Fmeleri ba\u015Flad\u0131; ilk haftalar gecikmeler s\xFCrd\xFC.",
          delayed: [
            {
              afterTerms: 1,
              effects: {
                OM: 3
              },
              note: "Belediye sabah saatlerine iki ek sefer koydu."
            }
          ]
        }
      ]
    },
    {
      id: "kk39",
      type: "karar_karti",
      title: "Bilim \u0130leti\u015Fimi: Kamp\xFCste \xC7ocuk \xDCniversitesi",
      board: "yonetim_kurulu",
      category: "kampus_yasami",
      tone: "kutlama",
      seasons: [
        "yaz"
      ],
      roles: [
        "sks",
        "dekan",
        "profesor"
      ],
      trigger: {},
      cooldownTerms: 5,
      weight: 4,
      situation: "Yaz tatilinde 8\u201314 ya\u015F \xE7ocuklar i\xE7in bir haftal\u0131k '\xC7ocuk \xDCniversitesi' d\xFCzenlenmesi \xF6neriliyor. B\xF6l\xFCmler at\xF6lye a\xE7abilir; veliler \u015Fehirde b\xF6yle bir etkinlik olmad\u0131\u011F\u0131n\u0131 s\xF6yl\xFCyor. G\xFCvenlik ve sigorta konular\u0131 planlanmal\u0131.",
      choices: [
        {
          id: "a",
          label: "\xC7ocuk \xDCniversitesi'ni d\xFCzenle",
          description: "At\xF6lyeler, planetaryum benzeri g\xF6steriler ve sertifika t\xF6reni.",
          effects: {
            AI: 3,
            OM: 2,
            PM: 1
          },
          outcome: "300 \xE7ocuk kamp\xFCste bilim at\xF6lyelerine kat\u0131ld\u0131; kapan\u0131\u015Fta minik kep t\xF6reni yap\u0131ld\u0131.",
          cashDelta: -3
        },
        {
          id: "b",
          label: "Belediye ile ortakla\u015Fa d\xFCzenle",
          description: "Maliyet payla\u015F\u0131l\u0131r; program belediyeyle birlikte belirlenir.",
          effects: {
            AI: 2,
            OM: 1
          },
          outcome: "Ortak program d\xFCzenlendi; kat\u0131l\u0131m y\xFCksek, \xFCniversitenin g\xF6r\xFCn\xFCrl\xFC\u011F\xFC orta d\xFCzeyde kald\u0131.",
          cashDelta: -1
        },
        {
          id: "c",
          label: "Bu yaz d\xFCzenleme",
          description: "Yaz d\xF6nemi sakin ge\xE7er; f\u0131rsat ka\xE7ar.",
          effects: {
            PM: 1,
            AI: -1
          },
          outcome: "Etkinlik yap\u0131lmad\u0131; veliler sosyal medyada gelecek yaz i\xE7in talep b\u0131rakt\u0131."
        }
      ]
    },
    {
      id: "kk40",
      type: "karar_karti",
      title: "Dersliklerde \u0130klimlendirme Ar\u0131zas\u0131 ve S\u0131cak Hava",
      board: "yonetim_kurulu",
      category: "altyapi",
      tone: "kriz",
      seasons: [
        "yaz",
        "bahar"
      ],
      roles: [
        "yapi"
      ],
      trigger: {},
      cooldownTerms: 4,
      weight: 5,
      situation: "Haziran s\u0131caklar\u0131 erken geldi; g\xFCney cepheli dersliklerde s\u0131cakl\u0131k 34 dereceyi buldu. \u0130klimlendirme sisteminin iki kompres\xF6r\xFC ar\u0131zal\u0131. Yaz okulu ve b\xFCt\xFCnleme s\u0131navlar\u0131 yakla\u015F\u0131rken \xF6\u011Frenciler s\u0131navlar\u0131n ertelenmesini istiyor.",
      choices: [
        {
          id: "a",
          label: "Kompres\xF6rleri hemen de\u011Fi\u015Ftir",
          description: "H\u0131zl\u0131 onar\u0131m; maliyet y\xFCksek.",
          effects: {
            OM: 3,
            AK: 1
          },
          outcome: "Onar\u0131m \xFC\xE7 g\xFCnde bitti; s\u0131navlar normal dersliklerde yap\u0131ld\u0131.",
          cashDelta: -5
        },
        {
          id: "b",
          label: "S\u0131navlar\u0131 sabah erken saatlere ve b\xFCy\xFCk amfiye ta\u015F\u0131",
          description: "Ge\xE7ici \xE7\xF6z\xFCm; program karma\u015Fas\u0131.",
          effects: {
            OM: -1,
            PM: -1
          },
          outcome: "S\u0131navlar sabah 08.00'e al\u0131nd\u0131; \xF6\u011Frenciler erken saatten yak\u0131nd\u0131."
        },
        {
          id: "c",
          label: "Ta\u015F\u0131nabilir vantilat\xF6r ve g\xF6lgelik kullan",
          description: "Ucuz; konfor s\u0131n\u0131rl\u0131.",
          effects: {
            OM: 1
          },
          outcome: "Dersliklere vantilat\xF6r yerle\u015Ftirildi; s\u0131cakl\u0131k biraz d\xFC\u015Ft\xFC.",
          cashDelta: -1,
          delayed: [
            {
              afterTerms: 1,
              effects: {
                OM: -2
              },
              note: "Kompres\xF6rler tamamen durdu; bir s\u0131nav ertelenmek zorunda kald\u0131."
            }
          ]
        }
      ]
    },
    {
      id: "kk41",
      type: "karar_karti",
      title: "\u015Eenlik Sonras\u0131 Hesap: Sahne Faturas\u0131",
      board: "yonetim_kurulu",
      category: "kampus_yasami",
      tone: "yonetim",
      seasons: [
        "bahar",
        "yaz"
      ],
      roles: [
        "sks",
        "genelsekreter",
        "rektor"
      ],
      trigger: {
        afterEvent: "kk04"
      },
      cooldownTerms: 5,
      weight: 6,
      situation: "Bahar \u015Fenli\u011Finde \xFCnl\xFC sanat\xE7\u0131 sahne ald\u0131ysa menajer ek \xFCcret talep ediyor; yerel grup se\xE7ildiyse \xF6\u011Frenciler 'gelecek y\u0131l daha b\xFCy\xFCk sahne' i\xE7in imza topluyor. SKS, \u015Fenlik b\xFCt\xE7esinin nas\u0131l kapand\u0131\u011F\u0131n\u0131 y\xF6netim kuruluna sunmak zorunda.",
      choices: [
        {
          id: "a",
          label: "Ek \xFCcreti \xF6de ve \u015Fenli\u011Fi gelenek h\xE2line getir",
          description: "B\xFCt\xE7e zorlan\u0131r; \u015Fenlik markas\u0131 g\xFC\xE7lenir.",
          effects: {
            OM: 3,
            AI: 2,
            MS: -2
          },
          outcome: "Fatura kapand\u0131; gelecek y\u0131l\u0131n \u015Fenli\u011Fi i\xE7in sponsor g\xF6r\xFC\u015Fmeleri ba\u015Flad\u0131.",
          cashDelta: -4
        },
        {
          id: "b",
          label: "\xD6\u011Frenci konseyiyle ortak b\xFCt\xE7e komisyonu kur",
          description: "\u015Eeffaf planlama; gelecek y\u0131l daha \xF6ng\xF6r\xFClebilir.",
          effects: {
            OM: 2,
            PM: 1
          },
          outcome: "Komisyon kuruldu; \u015Fenlik harcamalar\u0131 d\xF6nem ba\u015F\u0131nda planlanacak.",
          cashDelta: -1
        },
        {
          id: "c",
          label: "Ek talepleri reddet",
          description: "Maliyet yok; menajer ve \xF6\u011Frenciler tepkili.",
          effects: {
            MS: 1,
            OM: -2,
            AI: -1
          },
          outcome: "Ek talepler reddedildi; menajerlik firmas\u0131 gelecek y\u0131l i\xE7in teklif vermeyece\u011Fini bildirdi."
        }
      ]
    },
    {
      id: "kk42",
      type: "karar_karti",
      title: "Kesinti Sonras\u0131: Ertelenen Bak\u0131mlar\u0131n Faturas\u0131",
      board: "yonetim_kurulu",
      category: "butce",
      tone: "kriz",
      seasons: [
        "guz",
        "bahar"
      ],
      roles: [
        "genelsekreter",
        "yapi",
        "rektor"
      ],
      trigger: {
        afterEvent: "kk02"
      },
      cooldownTerms: 5,
      weight: 6,
      situation: "\xD6denek krizinde bak\u0131m i\u015Fleri ertelenmi\u015Fti. \u015Eimdi iki binan\u0131n \u0131s\u0131tma sistemi ar\u0131zal\u0131, \xE7at\u0131 onar\u0131m\u0131 bekliyor ve tedarik\xE7iler \xF6demelerin gecikti\u011Fini s\xF6yl\xFCyor. Strateji Geli\u015Ftirme 'acil onar\u0131m listesi' haz\u0131rlad\u0131.",
      choices: [
        {
          id: "a",
          label: "Acil onar\u0131mlar\u0131 hemen yap",
          description: "Ar\u0131zalar giderilir; kasa zorlan\u0131r.",
          effects: {
            PM: 2,
            OM: 2,
            MS: -2
          },
          outcome: "Is\u0131tma ve \xE7at\u0131 onar\u0131mlar\u0131 tamamland\u0131.",
          cashDelta: -6
        },
        {
          id: "b",
          label: "Tedarik\xE7ilerle taksitli \xF6deme plan\u0131 yap",
          description: "Nakit ak\u0131\u015F\u0131 korunur; baz\u0131 i\u015Fler yava\u015F ilerler.",
          effects: {
            MS: 1,
            PM: -1
          },
          outcome: "Tedarik\xE7ilerle taksit plan\u0131 yap\u0131ld\u0131; onar\u0131mlar iki d\xF6neme yay\u0131ld\u0131.",
          cashDelta: -2
        },
        {
          id: "c",
          label: "Onar\u0131mlar\u0131 bir d\xF6nem daha ertele",
          description: "Kasa korunur; ar\u0131zalar b\xFCy\xFCr.",
          effects: {
            MS: 1,
            PM: -2,
            OM: -2
          },
          outcome: "Onar\u0131mlar ertelendi; k\u0131\u015F\u0131n iki derslik \u0131s\u0131t\u0131lamad\u0131.",
          delayed: [
            {
              afterTerms: 1,
              effects: {
                AK: -2
              },
              note: "Derslik ko\u015Fullar\u0131 \xF6\u011Frenci anketlerinde en d\xFC\u015F\xFCk puan\u0131 ald\u0131."
            }
          ]
        }
      ]
    },
    {
      id: "kk43",
      type: "karar_karti",
      title: "Yemekhane Krizinden Sonra: Y\xFCklenici S\xF6zle\u015Fmesi",
      board: "yonetim_kurulu",
      category: "ogrenci_hizmetleri",
      tone: "yonetim",
      seasons: [
        "guz",
        "bahar"
      ],
      roles: [
        "sks",
        "genelsekreter"
      ],
      trigger: {
        afterEvent: "kk06"
      },
      cooldownTerms: 5,
      weight: 5,
      situation: "Yemekhane krizi yat\u0131\u015Ft\u0131 ama y\xFCklenici s\xF6zle\u015Fmesi d\xF6nem sonunda bitiyor. \xD6\u011Frenci konseyi tad\u0131m komisyonunda yer istiyor; mali i\u015Fler ise en d\xFC\u015F\xFCk teklifi savunan yeni firmalarla g\xF6r\xFC\u015F\xFCyor.",
      choices: [
        {
          id: "a",
          label: "\xD6\u011Frenci tad\u0131m komisyonuyla yeni ihale",
          description: "Kalite \xF6l\xE7\xFCtleri ihaleye yaz\u0131l\u0131r.",
          effects: {
            OM: 3,
            AK: 1
          },
          outcome: "Yeni s\xF6zle\u015Fme kalite \xF6l\xE7\xFCtleriyle imzaland\u0131; tad\u0131m komisyonu ayl\u0131k denetim yapacak.",
          cashDelta: -2
        },
        {
          id: "b",
          label: "Mevcut y\xFCkleniciyle iyile\u015Ftirme \u015Fart\u0131yla uzat",
          description: "Ge\xE7i\u015F sorunsuz; ayn\u0131 sorunlar geri d\xF6nebilir.",
          effects: {
            OM: -1,
            MS: 1
          },
          outcome: "S\xF6zle\u015Fme uzat\u0131ld\u0131; ilk haftalarda iyile\u015Fme g\xF6r\xFCld\xFC.",
          delayed: [
            {
              afterTerms: 2,
              effects: {
                OM: -2
              },
              note: "Benzer \u015Fik\xE2yetler yeniden ba\u015Flad\u0131."
            }
          ]
        },
        {
          id: "c",
          label: "Yemekhaneyi \xFCniversite kendi i\u015Fletsin",
          description: "Kontrol artar; personel ve i\u015Fletme y\xFCk\xFC b\xFCy\xFCr.",
          effects: {
            OM: 2,
            PM: -2,
            MS: -1
          },
          outcome: "Yemekhane \xFCniversite i\u015Fletmesine ge\xE7ti; ilk ay men\xFC \xE7e\u015Fitlendi ama personel yoruldu.",
          cashDelta: -4
        }
      ]
    },
    {
      id: "kk44",
      type: "karar_karti",
      title: "Kesintiden Sonra: Jenerat\xF6r ve Yedek Hat Teklifi",
      board: "yonetim_kurulu",
      category: "altyapi",
      tone: "firsat",
      seasons: [
        "guz",
        "bahar"
      ],
      roles: [
        "yapi"
      ],
      trigger: {
        afterEvent: "kk11"
      },
      cooldownTerms: 5,
      weight: 5,
      situation: "Trafo ar\u0131zas\u0131ndan sonra Yap\u0131 \u0130\u015Fleri jenerat\xF6r ve yedek internet hatt\u0131 i\xE7in teklif toplad\u0131. Bilgi \u0130\u015Flem 'bir daha s\u0131nav haftas\u0131nda sistem kapanmas\u0131n' diyor; mali i\u015Fler yat\u0131r\u0131m\u0131n geri d\xF6n\xFC\u015F\xFCn\xFC soruyor.",
      choices: [
        {
          id: "a",
          label: "Jenerat\xF6r ve yedek internet hatt\u0131 kur",
          description: "Kesintilere kar\u015F\u0131 kal\u0131c\u0131 \xF6nlem.",
          effects: {
            AK: 3,
            PM: 2,
            OM: 1
          },
          outcome: "Jenerat\xF6r ve yedek hat devreye al\u0131nd\u0131; sonraki k\u0131sa kesinti fark edilmedi bile.",
          cashDelta: -7
        },
        {
          id: "b",
          label: "Yaln\u0131zca yedek internet hatt\u0131",
          description: "Daha ucuz; elektrik kesintisi riski kal\u0131r.",
          effects: {
            AK: 1
          },
          outcome: "Yedek hat kuruldu; elektrik kesintisinde sistem yine etkilenebilir.",
          cashDelta: -2
        },
        {
          id: "c",
          label: "Yat\u0131r\u0131m yapma",
          description: "B\xFCt\xE7e korunur; risk s\xFCrer.",
          effects: {
            MS: 1,
            AK: -1
          },
          outcome: "Teklifler rafa kald\u0131r\u0131ld\u0131.",
          delayed: [
            {
              afterTerms: 2,
              effects: {
                OM: -2,
                AK: -1
              },
              note: "Yeni bir kesinti kay\u0131t haftas\u0131na denk geldi."
            }
          ]
        }
      ]
    },
    {
      id: "kk45",
      type: "karar_karti",
      title: "Kontenjan Art\u0131\u015F\u0131n\u0131n \u0130kinci Y\u0131l\u0131: Derslik S\u0131k\u0131\u015F\u0131kl\u0131\u011F\u0131",
      board: "senato",
      category: "egitim",
      tone: "kriz",
      seasons: [
        "guz"
      ],
      roles: [
        "bolum",
        "oidb",
        "dekan"
      ],
      trigger: {
        afterEvent: "kk13"
      },
      cooldownTerms: 5,
      weight: 6,
      situation: "Ge\xE7en y\u0131l art\u0131r\u0131lan kontenjanlar yeni kay\u0131tlarla s\u0131n\u0131flara yans\u0131d\u0131. Baz\u0131 derslerde 120 \xF6\u011Frenci 80 ki\u015Filik salonda oturuyor; b\xF6l\xFCm ba\u015Fkanlar\u0131 \u015Fube a\xE7mak i\xE7in ek ders g\xF6revlendirmesi istiyor.",
      choices: [
        {
          id: "a",
          label: "Ek \u015Fube a\xE7 ve g\xF6revlendirme yap",
          description: "S\u0131k\u0131\u015F\u0131kl\u0131k azal\u0131r; ders y\xFCk\xFC ve maliyet artar.",
          effects: {
            AK: 3,
            PM: -1,
            OM: 2
          },
          outcome: "Kalabal\u0131k dersler iki \u015Fubeye ayr\u0131ld\u0131.",
          cashDelta: -4
        },
        {
          id: "b",
          label: "Dersleri hibrit yap, bir k\u0131sm\u0131 \xE7evrim i\xE7i",
          description: "Maliyet d\xFC\u015F\xFCk; etkile\u015Fim azal\u0131r.",
          effects: {
            AK: -1,
            OM: -1,
            MS: 1
          },
          outcome: "Baz\u0131 dersler hibrit yap\u0131ld\u0131; \xF6\u011Frenciler uygulamal\u0131 saatlerin azald\u0131\u011F\u0131n\u0131 s\xF6yledi."
        },
        {
          id: "c",
          label: "Gelecek y\u0131l kontenjan\u0131 geri d\xFC\u015F\xFCr",
          description: "Uzun vadeli \xE7\xF6z\xFCm; bu y\u0131l\u0131n s\u0131k\u0131\u015F\u0131kl\u0131\u011F\u0131 s\xFCrer.",
          effects: {
            AK: 1,
            OM: -2,
            AI: 1
          },
          outcome: "Gelecek y\u0131l i\xE7in kontenjan azaltma \xF6nerisi senatoya sunuldu."
        }
      ]
    },
    {
      id: "kk46",
      type: "karar_karti",
      title: "Y\xD6KAK \u0130zleme Ziyareti: Verilen S\xF6zler",
      board: "yonetim_kurulu",
      category: "akreditasyon",
      tone: "denetim",
      seasons: [
        "bahar"
      ],
      roles: [
        "rektor",
        "genelsekreter",
        "dekan"
      ],
      trigger: {
        afterEvent: "kk01"
      },
      cooldownTerms: 5,
      weight: 6,
      situation: "Y\xD6KAK izleme tak\u0131m\u0131, \xF6nceki denetimde verilen iyile\u015Ftirme s\xF6zlerinin ne kadar\u0131n\u0131n tutuldu\u011Funu soruyor. Kalite komisyonu baz\u0131 maddelerin tamamland\u0131\u011F\u0131n\u0131, baz\u0131lar\u0131n\u0131n ise yaln\u0131zca plan a\u015Famas\u0131nda oldu\u011Funu raporlad\u0131.",
      choices: [
        {
          id: "a",
          label: "Eksik maddeleri ziyaret \xF6ncesi tamamla",
          description: "Yo\u011Fun \xE7al\u0131\u015Fma; g\xFC\xE7l\xFC izleme raporu.",
          effects: {
            AK: 4,
            AI: 2,
            PM: -2
          },
          outcome: "Eksik maddeler tamamland\u0131; izleme raporu olumlu geldi.",
          cashDelta: -3
        },
        {
          id: "b",
          label: "Ger\xE7ek\xE7i bir takvim sun",
          description: "D\xFCr\xFCst rapor; baz\u0131 maddeler i\xE7in ek s\xFCre istenir.",
          effects: {
            AK: 1,
            PM: 1
          },
          outcome: "Takvim sunuldu; tak\u0131m ek s\xFCre verdi ama ilerleme kan\u0131t\u0131 istedi."
        },
        {
          id: "c",
          label: "Tamamland\u0131 raporlar\u0131n\u0131 \xF6ne \xE7\u0131kar",
          description: "K\u0131sa vadede iyi g\xF6r\xFCn\xFCr; eksikler fark edilirse g\xFCven kayb\u0131.",
          effects: {
            AK: -3,
            AI: -2
          },
          outcome: "Eksikler izleme s\u0131ras\u0131nda ortaya \xE7\u0131kt\u0131; ko\u015Fullu izleme karar\u0131 verildi."
        }
      ]
    },
    {
      id: "kk47",
      type: "karar_karti",
      title: "Akreditasyon Sonras\u0131 Ko\u015Fullu Rapor",
      board: "senato",
      category: "akreditasyon",
      tone: "denetim",
      seasons: [
        "guz",
        "bahar"
      ],
      roles: [
        "dekan",
        "rektor",
        "bolum"
      ],
      trigger: {
        afterEvent: "kk01"
      },
      cooldownTerms: 5,
      weight: 5,
      situation: "Program akreditasyonu ko\u015Fullu geldi: \xF6l\xE7me-de\u011Ferlendirme kan\u0131tlar\u0131 ve mezun izleme sistemi eksik bulundu. Dekanl\u0131k iki y\u0131l i\xE7inde yeniden de\u011Ferlendirme yap\u0131laca\u011F\u0131n\u0131 bildirdi.",
      choices: [
        {
          id: "a",
          label: "Program iyile\u015Ftirme ekibi kur ve kan\u0131t sistemi kur",
          description: "\xD6l\xE7me kan\u0131tlar\u0131 dijital ortamda toplan\u0131r.",
          effects: {
            AK: 4,
            PM: -1
          },
          outcome: "\u0130yile\u015Ftirme ekibi kuruldu; ders dosyalar\u0131 standart \u015Fablona ge\xE7ti.",
          cashDelta: -3
        },
        {
          id: "b",
          label: "Yaln\u0131zca eksik belgeleri tamamla",
          description: "Asgari \xE7\xF6z\xFCm; sistem de\u011Fi\u015Fmez.",
          effects: {
            AK: 1
          },
          outcome: "Belgeler tamamland\u0131; sistematik izleme kurulmad\u0131.",
          delayed: [
            {
              afterTerms: 2,
              effects: {
                AK: -2
              },
              note: "Yeniden de\u011Ferlendirmede ayn\u0131 eksikler tekrar soruldu."
            }
          ]
        },
        {
          id: "c",
          label: "Akreditasyonu b\u0131rak",
          description: "Y\xFCk kalkar; program\u0131n g\xF6r\xFCn\xFCrl\xFC\u011F\xFC azal\u0131r.",
          effects: {
            AK: -3,
            AI: -2,
            PM: 1
          },
          outcome: "Program akreditasyon s\xFCrecinden \xE7ekildi."
        }
      ]
    },
    {
      id: "kk48",
      type: "karar_karti",
      title: "Proje Sonras\u0131: Yeni Doktora \xD6\u011Frencileri ve Laboratuvar Yeri",
      board: "yonetim_kurulu",
      category: "arastirma",
      tone: "firsat",
      seasons: [
        "guz",
        "bahar"
      ],
      roles: [
        "profesor",
        "rektor"
      ],
      trigger: {
        afterEvent: "kk03"
      },
      cooldownTerms: 5,
      weight: 5,
      situation: "Kazan\u0131lan b\xFCy\xFCk projeyle d\xF6rt yeni doktora \xF6\u011Frencisi ve iki doktora sonras\u0131 ara\u015Ft\u0131rmac\u0131 geliyor. Laboratuvar dolu; proje ekibi eski seminer odas\u0131n\u0131n laboratuvara \xE7evrilmesini istiyor. Seminer odas\u0131n\u0131 kullanan b\xF6l\xFCm ise itiraz ediyor.",
      choices: [
        {
          id: "a",
          label: "Seminer odas\u0131n\u0131 laboratuvara \xE7evir",
          description: "Proje ekibi yerle\u015Fir; b\xF6l\xFCm ba\u015Fka salon arar.",
          effects: {
            AC: 4,
            PM: -1
          },
          outcome: "Oda laboratuvara d\xF6n\xFC\u015Ft\xFCr\xFCld\xFC; yeni ara\u015Ft\u0131rmac\u0131lar \xE7al\u0131\u015Fmaya ba\u015Flad\u0131.",
          cashDelta: -4
        },
        {
          id: "b",
          label: "Ortak kullan\u0131m takvimi yap",
          description: "Kimse yerinden olmaz; planlama y\xFCk\xFC artar.",
          effects: {
            AC: 2,
            PM: 1
          },
          outcome: "Ortak kullan\u0131m takvimi haz\u0131rland\u0131; s\u0131k\u0131\u015F\u0131kl\u0131k k\u0131smen azald\u0131.",
          cashDelta: -1
        },
        {
          id: "c",
          label: "Ekibi ge\xE7ici olarak teknokente yerle\u015Ftir",
          description: "Kamp\xFCs i\xE7i denge korunur; ekip da\u011F\u0131n\u0131k \xE7al\u0131\u015F\u0131r.",
          effects: {
            AC: 1,
            MS: -1
          },
          outcome: "Ekip teknokente yerle\u015Fti; ortak toplant\u0131lar seyrekle\u015Fti.",
          cashDelta: -2
        }
      ]
    },
    {
      id: "sg07",
      type: "senato_gundemi",
      title: "Ders Devam Zorunlulu\u011Fu Oranlar\u0131",
      board: "senato",
      category: "senato",
      seasons: [
        "guz"
      ],
      roles: [
        "rektor",
        "dekan",
        "genelsekreter"
      ],
      situation: "Baz\u0131 fak\xFClteler teorik derslerde devam zorunlulu\u011Funun y\xFCzde 70'ten y\xFCzde 80'e \xE7\u0131kar\u0131lmas\u0131n\u0131, \xF6\u011Frenci konseyi ise \xE7al\u0131\u015Fan \xF6\u011Frenciler i\xE7in esneklik istiyor.",
      threshold: "basit_cogunluk",
      thresholdRule: "A\u011F\u0131rl\u0131kl\u0131 deste\u011Fin yar\u0131s\u0131ndan fazlas\u0131",
      stakeholders: {
        yonetim: 0,
        fenMuh: 1,
        sosyal: -1,
        ogrenci: -2,
        idari: 1
      },
      lobbyOptions: [
        {
          id: "ikna",
          label: "Kulis yap ve ikna et",
          description: "Karars\u0131z bloklarla g\xF6r\xFC\u015F\xFCl\xFCr; bir sonraki oylamada destek artar.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Taviz vererek uzla\u015F",
          description: "Metin yumu\u015Fat\u0131l\u0131r; kar\u015F\u0131 bloklar yumu\u015Far, etkinin bir k\u0131sm\u0131 azal\u0131r.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Metni oldu\u011Fu gibi oyla",
          description: "Ek destek aranmaz.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "Devam zorunlulu\u011Fu art\u0131r\u0131ld\u0131; \xE7al\u0131\u015Fan \xF6\u011Frenciler i\xE7in mazeret listesi geni\u015Fletildi.",
        ret: "Mevcut oranlar korundu; fak\xFClteler kendi uygulamalar\u0131n\u0131 s\xFCrd\xFCrd\xFC.",
        erteleme: "Konu e\u011Fitim komisyonuna g\xF6nderildi."
      },
      outcomeEffects: {
        kabul: {
          AK: 2,
          OM: -2
        },
        ret: {
          OM: 1,
          AK: -1
        },
        erteleme: {
          PM: -1
        }
      },
      cooldownTerms: 4
    },
    {
      id: "sg08",
      type: "senato_gundemi",
      title: "Akademik Y\xFCkseltme ve Atama \xD6l\xE7\xFCtleri",
      board: "senato",
      category: "senato",
      seasons: [
        "bahar",
        "yaz"
      ],
      roles: [
        "rektor",
        "dekan",
        "genelsekreter"
      ],
      situation: "Do\xE7entlik ve profes\xF6rl\xFCk ba\u015Fvurular\u0131nda yay\u0131n puan\u0131na ek olarak ders kalitesi, toplumsal katk\u0131 ve proje y\xFCr\xFCt\xFCc\xFCl\xFC\u011F\xFCn\xFCn de de\u011Ferlendirilmesi \xF6neriliyor. K\u0131demli hocalar\u0131n bir k\u0131sm\u0131 \xF6l\xE7\xFCtlerin s\u0131kla\u015Fmas\u0131na kar\u015F\u0131.",
      threshold: "ucte_iki",
      thresholdRule: "A\u011F\u0131rl\u0131kl\u0131 deste\u011Fin \xFC\xE7te ikisi",
      stakeholders: {
        yonetim: 1,
        fenMuh: -1,
        sosyal: 1,
        ogrenci: 1,
        idari: 0
      },
      lobbyOptions: [
        {
          id: "ikna",
          label: "Kulis yap ve ikna et",
          description: "Karars\u0131z bloklarla g\xF6r\xFC\u015F\xFCl\xFCr; bir sonraki oylamada destek artar.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Taviz vererek uzla\u015F",
          description: "Metin yumu\u015Fat\u0131l\u0131r; kar\u015F\u0131 bloklar yumu\u015Far, etkinin bir k\u0131sm\u0131 azal\u0131r.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Metni oldu\u011Fu gibi oyla",
          description: "Ek destek aranmaz.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "Yeni \xF6l\xE7\xFCtler kabul edildi; atama dosyalar\u0131na ders de\u011Ferlendirme sonu\xE7lar\u0131 eklendi.",
        ret: "\xD6neri \xFC\xE7te iki \xE7o\u011Funlu\u011Fa ula\u015Famad\u0131; mevcut \xF6l\xE7\xFCtler s\xFCrd\xFC.",
        erteleme: "\xD6l\xE7\xFCtler yeniden d\xFCzenlenmek \xFCzere komisyona havale edildi."
      },
      outcomeEffects: {
        kabul: {
          AK: 3,
          AI: 2,
          PM: -1
        },
        ret: {
          PM: 1,
          AK: -1
        },
        erteleme: {
          PM: -1
        }
      },
      cooldownTerms: 5
    },
    {
      id: "sg09",
      type: "senato_gundemi",
      title: "Mikro-Yeterlilik ve Sertifika Programlar\u0131",
      board: "senato",
      category: "senato",
      seasons: [
        "bahar"
      ],
      roles: [
        "rektor",
        "dekan",
        "genelsekreter"
      ],
      situation: "Sekt\xF6r\xFCn istedi\u011Fi k\u0131sa s\xFCreli sertifika programlar\u0131n\u0131n (veri analizi, siber g\xFCvenlik, proje y\xF6netimi) AKTS'ye say\u0131lmas\u0131 ve ya\u015Fam boyu \xF6\u011Frenme merkezi kurulmas\u0131 \xF6neriliyor.",
      threshold: "basit_cogunluk",
      thresholdRule: "A\u011F\u0131rl\u0131kl\u0131 deste\u011Fin yar\u0131s\u0131ndan fazlas\u0131",
      stakeholders: {
        yonetim: 1,
        fenMuh: 1,
        sosyal: 0,
        ogrenci: 2,
        idari: -1
      },
      lobbyOptions: [
        {
          id: "ikna",
          label: "Kulis yap ve ikna et",
          description: "Karars\u0131z bloklarla g\xF6r\xFC\u015F\xFCl\xFCr; bir sonraki oylamada destek artar.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Taviz vererek uzla\u015F",
          description: "Metin yumu\u015Fat\u0131l\u0131r; kar\u015F\u0131 bloklar yumu\u015Far, etkinin bir k\u0131sm\u0131 azal\u0131r.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Metni oldu\u011Fu gibi oyla",
          description: "Ek destek aranmaz.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "Sertifika programlar\u0131 a\xE7\u0131ld\u0131; \xF6\u011Frenciler bunlar\u0131 se\xE7meli ders olarak sayd\u0131rabildi.",
        ret: "\xD6neri reddedildi; sertifikalar yaln\u0131zca s\xFCrekli e\u011Fitim merkezi \xFCzerinden \xFCcretli kald\u0131.",
        erteleme: "Programlar\u0131n AKTS kar\u015F\u0131l\u0131\u011F\u0131 i\xE7in \xE7al\u0131\u015Fma grubu kuruldu."
      },
      outcomeEffects: {
        kabul: {
          OM: 3,
          AI: 2,
          MS: 1
        },
        ret: {
          OM: -1
        },
        erteleme: {}
      },
      cooldownTerms: 4,
      cost: {
        cash: -3
      }
    },
    {
      id: "sg10",
      type: "senato_gundemi",
      title: "\xD6\u011Frenci Temsilcisinin Senatoda Oy Hakk\u0131",
      board: "senato",
      category: "senato",
      seasons: [
        "guz",
        "bahar"
      ],
      roles: [
        "rektor",
        "dekan",
        "genelsekreter"
      ],
      situation: "\xD6\u011Frenci konseyi, \xF6\u011Frenci temsilcisinin senatoda \xF6\u011Frencileri ilgilendiren maddelerde oy kullanabilmesini istiyor. \u015Eu an temsilci yaln\u0131zca g\xF6r\xFC\u015F bildiriyor.",
      threshold: "ucte_iki",
      thresholdRule: "A\u011F\u0131rl\u0131kl\u0131 deste\u011Fin \xFC\xE7te ikisi",
      stakeholders: {
        yonetim: -1,
        fenMuh: 0,
        sosyal: 1,
        ogrenci: 2,
        idari: 0
      },
      lobbyOptions: [
        {
          id: "ikna",
          label: "Kulis yap ve ikna et",
          description: "Karars\u0131z bloklarla g\xF6r\xFC\u015F\xFCl\xFCr; bir sonraki oylamada destek artar.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Taviz vererek uzla\u015F",
          description: "Metin yumu\u015Fat\u0131l\u0131r; kar\u015F\u0131 bloklar yumu\u015Far, etkinin bir k\u0131sm\u0131 azal\u0131r.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Metni oldu\u011Fu gibi oyla",
          description: "Ek destek aranmaz.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "\xD6\u011Frenci temsilcisi ilgili maddelerde oy hakk\u0131 kazand\u0131; kat\u0131l\u0131m artt\u0131.",
        ret: "Oy hakk\u0131 \xF6nerisi reddedildi; temsilci g\xF6r\xFC\u015F bildirmeye devam etti.",
        erteleme: "Konu y\xF6netmelik de\u011Fi\u015Fikli\u011Fi gerekti\u011Fi i\xE7in ertelendi."
      },
      outcomeEffects: {
        kabul: {
          OM: 4,
          PM: -1
        },
        ret: {
          OM: -3
        },
        erteleme: {
          OM: -1
        }
      },
      cooldownTerms: 5
    },
    {
      id: "sg11",
      type: "senato_gundemi",
      title: "Ortak Zorunlu Dersler ve Servis Dersleri Havuzu",
      board: "senato",
      category: "senato",
      seasons: [
        "guz"
      ],
      roles: [
        "rektor",
        "dekan",
        "genelsekreter"
      ],
      situation: "Farkl\u0131 fak\xFCltelerde ayn\u0131 i\xE7erikle a\xE7\u0131lan ortak zorunlu derslerin tek havuzda birle\u015Ftirilmesi \xF6neriliyor. B\xF6l\xFCmler kendi ders i\xE7eriklerini korumak istiyor; \xF6\u011Frenci i\u015Fleri kay\u0131t y\xFCk\xFCn\xFCn azalaca\u011F\u0131n\u0131 s\xF6yl\xFCyor.",
      threshold: "basit_cogunluk",
      thresholdRule: "A\u011F\u0131rl\u0131kl\u0131 deste\u011Fin yar\u0131s\u0131ndan fazlas\u0131",
      stakeholders: {
        yonetim: 1,
        fenMuh: -1,
        sosyal: -1,
        ogrenci: 0,
        idari: 2
      },
      lobbyOptions: [
        {
          id: "ikna",
          label: "Kulis yap ve ikna et",
          description: "Karars\u0131z bloklarla g\xF6r\xFC\u015F\xFCl\xFCr; bir sonraki oylamada destek artar.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Taviz vererek uzla\u015F",
          description: "Metin yumu\u015Fat\u0131l\u0131r; kar\u015F\u0131 bloklar yumu\u015Far, etkinin bir k\u0131sm\u0131 azal\u0131r.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Metni oldu\u011Fu gibi oyla",
          description: "Ek destek aranmaz.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "Ortak ders havuzu kuruldu; derslik ve \xF6\u011Fretim eleman\u0131 planlamas\u0131 kolayla\u015Ft\u0131.",
        ret: "B\xF6l\xFCmler kendi derslerini korudu; planlama y\xFCk\xFC s\xFCrd\xFC.",
        erteleme: "Pilot uygulama i\xE7in iki fak\xFClte se\xE7ilmesi kararla\u015Ft\u0131r\u0131ld\u0131."
      },
      outcomeEffects: {
        kabul: {
          MS: 2,
          PM: -1,
          AK: 1
        },
        ret: {
          PM: 1
        },
        erteleme: {}
      },
      cooldownTerms: 4
    },
    {
      id: "sg12",
      type: "senato_gundemi",
      title: "Ara\u015Ft\u0131rma Eti\u011Fi ve Benzerlik Raporu Politikas\u0131",
      board: "senato",
      category: "senato",
      seasons: [
        "bahar"
      ],
      roles: [
        "rektor",
        "dekan",
        "genelsekreter"
      ],
      situation: "Lisans\xFCst\xFC tezlerde benzerlik raporu s\u0131n\u0131r\u0131 ve yapay zek\xE2 ile \xFCretilmi\u015F metinlerin beyan\u0131 i\xE7in ortak bir politika \xF6neriliyor. Enstit\xFC, farkl\u0131 dan\u0131\u015Fmanlar\u0131n farkl\u0131 s\u0131n\u0131rlar uygulad\u0131\u011F\u0131n\u0131 bildirdi.",
      threshold: "basit_cogunluk",
      thresholdRule: "A\u011F\u0131rl\u0131kl\u0131 deste\u011Fin yar\u0131s\u0131ndan fazlas\u0131",
      stakeholders: {
        yonetim: 1,
        fenMuh: 1,
        sosyal: 1,
        ogrenci: -1,
        idari: 1
      },
      lobbyOptions: [
        {
          id: "ikna",
          label: "Kulis yap ve ikna et",
          description: "Karars\u0131z bloklarla g\xF6r\xFC\u015F\xFCl\xFCr; bir sonraki oylamada destek artar.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Taviz vererek uzla\u015F",
          description: "Metin yumu\u015Fat\u0131l\u0131r; kar\u015F\u0131 bloklar yumu\u015Far, etkinin bir k\u0131sm\u0131 azal\u0131r.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Metni oldu\u011Fu gibi oyla",
          description: "Ek destek aranmaz.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "Ortak benzerlik s\u0131n\u0131r\u0131 ve yapay zek\xE2 beyan formu y\xFCr\xFCrl\xFC\u011Fe girdi.",
        ret: "Politika reddedildi; enstit\xFCler kendi kurallar\u0131n\u0131 uygulamaya devam etti.",
        erteleme: "Etik kuruldan g\xF6r\xFC\u015F istenmesine karar verildi."
      },
      outcomeEffects: {
        kabul: {
          AC: 2,
          AK: 3,
          AI: 1
        },
        ret: {
          AK: -2
        },
        erteleme: {
          PM: -1
        }
      },
      cooldownTerms: 4
    },
    {
      id: "sg13",
      type: "senato_gundemi",
      title: "Toplumsal Katk\u0131 Dersi ve G\xF6n\xFCll\xFCl\xFCk Kredisi",
      board: "senato",
      category: "senato",
      seasons: [
        "bahar",
        "yaz"
      ],
      roles: [
        "rektor",
        "dekan",
        "genelsekreter"
      ],
      situation: "\xD6\u011Frencilerin sivil toplum kurulu\u015Flar\u0131nda yapaca\u011F\u0131 g\xF6n\xFCll\xFC \xE7al\u0131\u015Fmalar\u0131n se\xE7meli ders kredisi say\u0131lmas\u0131 \xF6neriliyor. Baz\u0131 \xFCyeler g\xF6n\xFCll\xFCl\xFC\u011F\xFCn denetlenmesinin zor oldu\u011Funu d\xFC\u015F\xFCn\xFCyor.",
      threshold: "basit_cogunluk",
      thresholdRule: "A\u011F\u0131rl\u0131kl\u0131 deste\u011Fin yar\u0131s\u0131ndan fazlas\u0131",
      stakeholders: {
        yonetim: 0,
        fenMuh: -1,
        sosyal: 2,
        ogrenci: 2,
        idari: -1
      },
      lobbyOptions: [
        {
          id: "ikna",
          label: "Kulis yap ve ikna et",
          description: "Karars\u0131z bloklarla g\xF6r\xFC\u015F\xFCl\xFCr; bir sonraki oylamada destek artar.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Taviz vererek uzla\u015F",
          description: "Metin yumu\u015Fat\u0131l\u0131r; kar\u015F\u0131 bloklar yumu\u015Far, etkinin bir k\u0131sm\u0131 azal\u0131r.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Metni oldu\u011Fu gibi oyla",
          description: "Ek destek aranmaz.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "G\xF6n\xFCll\xFCl\xFCk \xE7al\u0131\u015Fmalar\u0131 se\xE7meli kredi olarak say\u0131lmaya ba\u015Flad\u0131; \u015Fehirdeki kurumlarla i\u015F birlikleri artt\u0131.",
        ret: "\xD6neri reddedildi; g\xF6n\xFCll\xFCl\xFCk topluluk etkinli\u011Fi olarak kald\u0131.",
        erteleme: "Pilot olarak bir fak\xFCltede denenmesi \xF6nerildi."
      },
      outcomeEffects: {
        kabul: {
          OM: 3,
          AI: 2,
          PM: -1
        },
        ret: {
          OM: -1
        },
        erteleme: {}
      },
      cooldownTerms: 4
    },
    {
      id: "sg14",
      type: "senato_gundemi",
      title: "A\xE7\u0131k Eri\u015Fim Tez ve Yay\u0131n Politikas\u0131",
      board: "senato",
      category: "senato",
      seasons: [
        "guz",
        "yaz"
      ],
      roles: [
        "rektor",
        "dekan",
        "genelsekreter"
      ],
      situation: "\xDCniversitede \xFCretilen tezlerin ve yay\u0131nlar\u0131n kurumsal a\xE7\u0131k ar\u015Fivde payla\u015F\u0131lmas\u0131 \xF6neriliyor. K\xFCt\xFCphane g\xF6r\xFCn\xFCrl\xFC\u011F\xFCn artaca\u011F\u0131n\u0131 s\xF6yl\xFCyor; baz\u0131 ara\u015Ft\u0131rmac\u0131lar ambargo s\xFCresi istiyor.",
      threshold: "basit_cogunluk",
      thresholdRule: "A\u011F\u0131rl\u0131kl\u0131 deste\u011Fin yar\u0131s\u0131ndan fazlas\u0131",
      stakeholders: {
        yonetim: 1,
        fenMuh: 0,
        sosyal: 1,
        ogrenci: 1,
        idari: 1
      },
      lobbyOptions: [
        {
          id: "ikna",
          label: "Kulis yap ve ikna et",
          description: "Karars\u0131z bloklarla g\xF6r\xFC\u015F\xFCl\xFCr; bir sonraki oylamada destek artar.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Taviz vererek uzla\u015F",
          description: "Metin yumu\u015Fat\u0131l\u0131r; kar\u015F\u0131 bloklar yumu\u015Far, etkinin bir k\u0131sm\u0131 azal\u0131r.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Metni oldu\u011Fu gibi oyla",
          description: "Ek destek aranmaz.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "A\xE7\u0131k ar\u015Fiv politikas\u0131 kabul edildi; tezler bir y\u0131ll\u0131k ambargo sonras\u0131 payla\u015F\u0131lacak.",
        ret: "Politika reddedildi; tezler yaln\u0131zca k\xFCt\xFCphane i\xE7inden eri\u015Filebilir kald\u0131.",
        erteleme: "Ambargo s\xFCreleri i\xE7in k\xFCt\xFCphaneden rapor istendi."
      },
      outcomeEffects: {
        kabul: {
          AI: 3,
          AC: 2
        },
        ret: {
          AI: -1
        },
        erteleme: {}
      },
      cooldownTerms: 4,
      cost: {
        cash: -1
      }
    },
    {
      id: "ro_rektor_2",
      type: "rol_olayi",
      role: "rektor",
      title: "S\u0131ralama Kurulu\u015Fundan Anket Daveti",
      category: "rol",
      seasons: [
        "guz",
        "bahar"
      ],
      startNode: "n1",
      trigger: {
        roleActive: "rektor"
      },
      cooldownTerms: 4,
      nodes: {
        n1: {
          id: "n1",
          speaker: "Rekt\xF6r Dan\u0131\u015Fman\u0131",
          text: "Hocam, uluslararas\u0131 bir s\u0131ralama kurulu\u015Fu bizi 'geli\u015Fmekte olan \xFCniversiteler' listesine almak i\xE7in veri istiyor. Veri haz\u0131rl\u0131\u011F\u0131 iki ay s\xFCrer; baz\u0131 g\xF6stergelerimiz zay\u0131f.",
          choices: [
            {
              id: "n1_s1",
              label: "Verileri haz\u0131rlay\u0131p ba\u015Fvural\u0131m",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Bu y\u0131l ba\u015Fvurmayal\u0131m",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Strateji Geli\u015Ftirme Daire Ba\u015Fkan\u0131",
          text: "Verileri toplad\u0131k. Uluslararas\u0131 \xF6\u011Frenci oran\u0131 d\xFC\u015F\xFCk; bu g\xF6sterge i\xE7in k\u0131sa vadede bir \u015Fey yapabilir miyiz?",
          choices: [
            {
              id: "n2a_s1",
              label: "Uluslararas\u0131 tan\u0131t\u0131m kampanyas\u0131 ba\u015Flat",
              next: "n3",
              cashDelta: -3
            },
            {
              id: "n2a_s2",
              label: "G\xF6stergeleri oldu\u011Fu gibi g\xF6nder",
              next: null,
              effects: {
                AI: 1
              },
              outcome: "Ba\u015Fvuru g\xF6nderildi; sonu\xE7 gelecek y\u0131l a\xE7\u0131klanacak."
            }
          ]
        },
        n3: {
          id: "n3",
          speaker: "D\u0131\u015F \u0130li\u015Fkiler Koordinat\xF6r\xFC",
          text: "Kampanya i\xE7in \xFC\xE7 \xFClkede e\u011Fitim fuar\u0131na kat\u0131lmam\u0131z gerekiyor. B\xFCt\xE7e haz\u0131rsa ekip haz\u0131r.",
          choices: [
            {
              id: "n3_s1",
              label: "Fuarlara kat\u0131l",
              next: null,
              effects: {
                AI: 3,
                AC: 1
              },
              cashDelta: -3,
              outcome: "\xDCniversite listede yer ald\u0131; uluslararas\u0131 ba\u015Fvurular artt\u0131."
            },
            {
              id: "n3_s2",
              label: "Yaln\u0131zca \xE7evrim i\xE7i tan\u0131t\u0131m yap",
              next: null,
              effects: {
                AI: 1
              },
              cashDelta: -1,
              outcome: "\xC7evrim i\xE7i tan\u0131t\u0131m yap\u0131ld\u0131; etki s\u0131n\u0131rl\u0131 kald\u0131."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Rekt\xF6r Dan\u0131\u015Fman\u0131",
          text: "Anlad\u0131m hocam. Yaln\u0131z kom\u015Fu \xFCniversite bu y\u0131l listeye girerse g\xF6r\xFCn\xFCrl\xFCk fark\u0131 a\xE7\u0131l\u0131r.",
          choices: [
            {
              id: "n2b_s1",
              label: "Karar\u0131 koru",
              next: null,
              effects: {
                PM: 1,
                AI: -1
              },
              outcome: "Ba\u015Fvuru yap\u0131lmad\u0131; ekip veri altyap\u0131s\u0131n\u0131 gelecek y\u0131l i\xE7in haz\u0131rlamaya ba\u015Flad\u0131."
            },
            {
              id: "n2b_s2",
              label: "Fikrini de\u011Fi\u015Ftir, ba\u015Fvur",
              next: null,
              effects: {
                AI: 2
              },
              cashDelta: -2,
              outcome: "Ge\xE7 de olsa ba\u015Fvuru yap\u0131ld\u0131."
            }
          ]
        }
      }
    },
    {
      id: "ro_rektor_3",
      type: "rol_olayi",
      role: "rektor",
      title: "\u015Eehir Protokol\xFCnden Ortak Proje Daveti",
      category: "rol",
      seasons: [
        "guz",
        "bahar",
        "yaz"
      ],
      startNode: "n1",
      trigger: {
        roleActive: "rektor"
      },
      cooldownTerms: 4,
      nodes: {
        n1: {
          id: "n1",
          speaker: "\xD6zel Kalem",
          text: "Say\u0131n Rekt\xF6r\xFCm, valilik \u015Fehirdeki gen\xE7 i\u015Fsizli\u011Fi i\xE7in \xFCniversiteyle ortak bir meslek edindirme projesi \xF6neriyor. A\xE7\u0131l\u0131\u015Fta konu\u015Fma yapman\u0131z bekleniyor.",
          choices: [
            {
              id: "n1_s1",
              label: "Projeye ortak ol",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Yaln\u0131zca dan\u0131\u015Fmanl\u0131k verelim",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "S\xFCrekli E\u011Fitim Merkezi M\xFCd\xFCr\xFC",
          text: "Program i\xE7in at\xF6lye ve e\u011Fitici gerekiyor. Hafta sonu derslikleri kullanabiliriz ama temizlik ve g\xFCvenlik ekibi laz\u0131m.",
          choices: [
            {
              id: "n2a_s1",
              label: "Hafta sonu program\u0131n\u0131 ba\u015Flat",
              next: null,
              effects: {
                AI: 3,
                OM: 1,
                PM: -1
              },
              cashDelta: -2,
              outcome: "Proje ba\u015Flad\u0131; 150 gen\xE7 sertifika program\u0131na kat\u0131ld\u0131."
            },
            {
              id: "n2a_s2",
              label: "Program\u0131 ak\u015Fam saatlerine al",
              next: null,
              effects: {
                AI: 2,
                PM: 1
              },
              cashDelta: -1,
              outcome: "Ak\u015Fam program\u0131 a\xE7\u0131ld\u0131; kat\u0131l\u0131m orta d\xFCzeyde kald\u0131."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "\xD6zel Kalem",
          text: "Valilik dan\u0131\u015Fmanl\u0131\u011F\u0131 memnuniyetle kabul etti ama a\xE7\u0131l\u0131\u015Fta \xFCniversitenin ad\u0131 k\xFC\xE7\xFCk yaz\u0131ld\u0131.",
          choices: [
            {
              id: "n2b_s1",
              label: "Sorun etme",
              next: null,
              effects: {
                AI: 0,
                PM: 1
              },
              outcome: "Dan\u0131\u015Fmanl\u0131k verildi; g\xF6r\xFCn\xFCrl\xFCk s\u0131n\u0131rl\u0131 kald\u0131."
            },
            {
              id: "n2b_s2",
              label: "G\xF6r\xFCn\xFCrl\xFCk i\xE7in protokol\xFC g\xFCncelle",
              next: null,
              effects: {
                AI: 1
              },
              outcome: "Protokol g\xFCncellendi; sonraki duyurularda \xFCniversite ad\u0131 yer ald\u0131."
            }
          ]
        }
      }
    },
    {
      id: "ro_dekan_2",
      type: "rol_olayi",
      role: "dekan",
      title: "Fak\xFCltede Akreditasyon Haz\u0131rl\u0131k Toplant\u0131s\u0131",
      category: "rol",
      seasons: [
        "bahar"
      ],
      startNode: "n1",
      trigger: {
        roleActive: "dekan"
      },
      cooldownTerms: 4,
      nodes: {
        n1: {
          id: "n1",
          speaker: "Fak\xFClte Sekreteri",
          text: "Say\u0131n Dekan\u0131m, program akreditasyonu i\xE7in \xF6z de\u011Ferlendirme raporlar\u0131 \xFC\xE7 b\xF6l\xFCmden h\xE2l\xE2 gelmedi. B\xF6l\xFCm ba\u015Fkanlar\u0131 '\u015Fablon \xE7ok uzun' diyor.",
          choices: [
            {
              id: "n1_s1",
              label: "B\xF6l\xFCm ba\u015Fkanlar\u0131yla tek tek g\xF6r\xFC\u015F",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "\u015Eablonu k\u0131saltal\u0131m",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "B\xF6l\xFCm Ba\u015Fkan\u0131",
          text: "Hakl\u0131s\u0131n\u0131z dekan\u0131m, ama \xF6\u011Fretim \xFCyeleri ders ve s\u0131nav yo\u011Funlu\u011Funda. Bir hafta ek s\xFCre ve bir raport\xF6r yard\u0131m\u0131 alabilir miyiz?",
          choices: [
            {
              id: "n2a_s1",
              label: "Ek s\xFCre ve raport\xF6r ver",
              next: null,
              effects: {
                AK: 3,
                PM: 1
              },
              cashDelta: -1,
              outcome: "Raporlar zaman\u0131nda tamamland\u0131."
            },
            {
              id: "n2a_s2",
              label: "S\xFCreyi uzatma",
              next: null,
              effects: {
                AK: -1,
                PM: -2
              },
              outcome: "Raporlar eksik teslim edildi; b\xF6l\xFCm ba\u015Fkanlar\u0131 bask\u0131dan yak\u0131nd\u0131."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Kalite Komisyonu \xDCyesi",
          text: "\u015Eablonu k\u0131salt\u0131rsak baz\u0131 zorunlu kan\u0131tlar d\u0131\u015Far\u0131da kalabilir. De\u011Ferlendirici bunlar\u0131 ayr\u0131ca isteyebilir.",
          choices: [
            {
              id: "n2b_s1",
              label: "K\u0131salt ama ekleri zorunlu tut",
              next: null,
              effects: {
                AK: 2
              },
              outcome: "K\u0131salt\u0131lm\u0131\u015F \u015Fablon ekleriyle birlikte i\u015Fe yarad\u0131."
            },
            {
              id: "n2b_s2",
              label: "Tamamen k\u0131salt",
              next: null,
              effects: {
                AK: -2,
                PM: 1
              },
              outcome: "Raporlar h\u0131zl\u0131 geldi ama kan\u0131t eksikleri de\u011Ferlendirmede soruldu."
            }
          ]
        }
      }
    },
    {
      id: "ro_dekan_3",
      type: "rol_olayi",
      role: "dekan",
      title: "Emekli Olacak Hocan\u0131n Veda Dersi",
      category: "rol",
      seasons: [
        "bahar",
        "yaz"
      ],
      startNode: "n1",
      trigger: {
        roleActive: "dekan"
      },
      cooldownTerms: 4,
      nodes: {
        n1: {
          id: "n1",
          speaker: "Fak\xFClte Sekreteri",
          text: "Say\u0131n Dekan\u0131m, 32 y\u0131ld\u0131r fak\xFCltede olan hocam\u0131z emekli oluyor. \xD6\u011Frenciler veda dersi ve k\xFC\xE7\xFCk bir t\xF6ren istiyor; hoca 'abartmay\u0131n' diyor.",
          choices: [
            {
              id: "n1_s1",
              label: "Veda dersi ve t\xF6ren d\xFCzenle",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Hocan\u0131n iste\u011Fine uy, sade bir u\u011Furlama yap",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Emekli Olacak \xD6\u011Fretim \xDCyesi",
          text: "Madem \xF6\u011Frenciler istiyor, son dersimi amfide vereyim. Ama konu\u015Fmalar uzun olmas\u0131n l\xFCtfen.",
          choices: [
            {
              id: "n2a_s1",
              label: "Amfide veda dersi ve mezun bulu\u015Fmas\u0131",
              next: null,
              effects: {
                PM: 3,
                OM: 2,
                AI: 1
              },
              cashDelta: -1,
              outcome: "Amfi doldu; eski mezunlar da geldi, hoca duygusal bir veda dersi verdi."
            },
            {
              id: "n2a_s2",
              label: "Yaln\u0131zca fak\xFClte kurulunda plaket",
              next: null,
              effects: {
                PM: 1
              },
              outcome: "Plaket takdim edildi; \xF6\u011Frenciler t\xF6rene kat\u0131lamad\u0131."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "\xD6\u011Frenci Temsilcisi",
          text: "Hocam\u0131z istemese de biz bir an\u0131 defteri haz\u0131rlad\u0131k. Onu iletebilir miyiz?",
          choices: [
            {
              id: "n2b_s1",
              label: "An\u0131 defterini fak\xFClte ad\u0131na ilet",
              next: null,
              effects: {
                PM: 2,
                OM: 1
              },
              outcome: "An\u0131 defteri hocaya iletildi; sade ama i\xE7ten bir u\u011Furlama oldu."
            },
            {
              id: "n2b_s2",
              label: "\xD6\u011Frenciler kendileri versin",
              next: null,
              effects: {
                OM: -1
              },
              outcome: "\xD6\u011Frenciler defteri kendileri verdi; fak\xFClte y\xF6netimi t\xF6rende g\xF6r\xFCnmedi."
            }
          ]
        }
      }
    },
    {
      id: "ro_bolum_2",
      type: "rol_olayi",
      role: "bolum",
      title: "Se\xE7meli Derslerin A\xE7\u0131lmamas\u0131",
      category: "rol",
      seasons: [
        "guz",
        "bahar"
      ],
      startNode: "n1",
      trigger: {
        roleActive: "bolum"
      },
      cooldownTerms: 4,
      nodes: {
        n1: {
          id: "n1",
          speaker: "B\xF6l\xFCm Sekreteri",
          text: "Hocam, bu d\xF6nem a\xE7\u0131lan se\xE7meli derslerin yar\u0131s\u0131 yeterli \xF6\u011Frenci say\u0131s\u0131na ula\u015Fmad\u0131. \xD6\u011Frenciler 'hep ayn\u0131 dersler a\xE7\u0131l\u0131yor' diye dilek\xE7e verdi.",
          choices: [
            {
              id: "n1_s1",
              label: "\xD6\u011Frencilerle se\xE7meli ders toplant\u0131s\u0131 yap",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Az \xF6\u011Frencili dersleri kapat",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "\xD6\u011Frenci Temsilcisi",
          text: "Biz yeni dersler istiyoruz: veri g\xF6rselle\u015Ftirme ve oyun tasar\u0131m\u0131. Hocalar\u0131m\u0131zdan bu dersleri verebilecek olanlar var.",
          choices: [
            {
              id: "n2a_s1",
              label: "\u0130ki yeni se\xE7meli ders a\xE7",
              next: null,
              effects: {
                OM: 3,
                AK: 2,
                PM: -1
              },
              outcome: "Yeni se\xE7meliler a\xE7\u0131ld\u0131 ve ilk haftada doldu."
            },
            {
              id: "n2a_s2",
              label: "Mevcut dersleri ba\u015Fka saatlere koy",
              next: null,
              effects: {
                OM: 1
              },
              outcome: "Saat \xE7ak\u0131\u015Fmalar\u0131 giderildi; dersler biraz daha doldu."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "\xD6\u011Fretim \xDCyesi",
          text: "Benim dersim kapan\u0131rsa uzmanl\u0131k alan\u0131m programda hi\xE7 g\xF6r\xFCnmeyecek. En az\u0131ndan iki y\u0131lda bir a\xE7\u0131labilir mi?",
          choices: [
            {
              id: "n2b_s1",
              label: "D\xF6n\xFC\u015F\xFCml\xFC a\xE7ma plan\u0131 yap",
              next: null,
              effects: {
                PM: 1,
                AK: 1
              },
              outcome: "Az talep g\xF6ren dersler i\xE7in d\xF6n\xFC\u015F\xFCml\xFC a\xE7ma plan\u0131 yap\u0131ld\u0131."
            },
            {
              id: "n2b_s2",
              label: "Dersi kapat",
              next: null,
              effects: {
                PM: -2,
                OM: -1
              },
              outcome: "Ders kapand\u0131; hocas\u0131 karar\u0131 motivasyon k\u0131r\u0131c\u0131 buldu."
            }
          ]
        }
      }
    },
    {
      id: "ro_bolum_3",
      type: "rol_olayi",
      role: "bolum",
      title: "Bitirme Projesi J\xFCrisinde Anla\u015Fmazl\u0131k",
      category: "rol",
      seasons: [
        "bahar"
      ],
      startNode: "n1",
      trigger: {
        roleActive: "bolum"
      },
      cooldownTerms: 4,
      nodes: {
        n1: {
          id: "n1",
          speaker: "Bitirme Projesi Koordinat\xF6r\xFC",
          text: "Hocam, bir bitirme projesi j\xFCrisinde iki \xFCye not konusunda anla\u015Famad\u0131. \xD6\u011Frenci 'eme\u011Fim g\xF6rmezden gelindi' diye itiraz etti.",
          choices: [
            {
              id: "n1_s1",
              label: "\xDC\xE7\xFCnc\xFC bir j\xFCri \xFCyesi ekle",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "\xD6\u011Frenciden yeniden sunum iste",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "J\xFCri \xDCyesi",
          text: "\xDC\xE7\xFCnc\xFC \xFCye gelirse benim de\u011Ferlendirmem sorgulanm\u0131\u015F gibi olur. \xD6l\xE7\xFCtleri birlikte yeniden mi konu\u015Fsak?",
          choices: [
            {
              id: "n2a_s1",
              label: "De\u011Ferlendirme \xF6l\xE7\xFCtlerini birlikte g\xF6zden ge\xE7ir",
              next: null,
              effects: {
                AK: 2,
                PM: 1
              },
              outcome: "Ortak rubrik haz\u0131rland\u0131; not gerek\xE7eli olarak a\xE7\u0131kland\u0131."
            },
            {
              id: "n2a_s2",
              label: "\xDC\xE7\xFCnc\xFC \xFCyeyi yine de ekle",
              next: null,
              effects: {
                AK: 1,
                PM: -1
              },
              outcome: "\xDC\xE7\xFCnc\xFC \xFCyenin de\u011Ferlendirmesiyle not netle\u015Fti; j\xFCri \xFCyesi k\u0131rg\u0131n kald\u0131."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Bitirme Projesi \xD6\u011Frencisi",
          text: "Projemi yeniden sunabilirim ama mezuniyet belgeleri i\xE7in s\xFCre k\u0131sa. Sunum \xF6n\xFCm\xFCzdeki hafta olabilir mi?",
          choices: [
            {
              id: "n2b_s1",
              label: "Yeniden sunumu \xF6ne al",
              next: null,
              effects: {
                OM: 2,
                AK: 1
              },
              outcome: "\xD6\u011Frenci projesini yeniden sundu ve mezuniyet s\xFCrecine yeti\u015Fti."
            },
            {
              id: "n2b_s2",
              label: "\u0130tiraz\u0131 reddet",
              next: null,
              effects: {
                OM: -2
              },
              outcome: "\u0130tiraz reddedildi; \xF6\u011Frenci durumu \xF6\u011Frenci i\u015Flerine ta\u015F\u0131d\u0131."
            }
          ]
        }
      }
    },
    {
      id: "ro_profesor_2",
      type: "rol_olayi",
      role: "profesor",
      title: "Hakemlik Davetleri Y\u0131\u011F\u0131ld\u0131",
      category: "rol",
      seasons: [
        "guz",
        "bahar",
        "yaz"
      ],
      startNode: "n1",
      trigger: {
        roleActive: "profesor"
      },
      cooldownTerms: 4,
      nodes: {
        n1: {
          id: "n1",
          speaker: "Ara\u015Ft\u0131rma G\xF6revlisi",
          text: "Hocam, bu hafta be\u015F dergiden hakemlik daveti geldi. \u0130kisi \xE7ok ilgili alan\u0131n\u0131zda; ama proje raporunun teslim tarihi de yakla\u015F\u0131yor.",
          choices: [
            {
              id: "n1_s1",
              label: "\u0130lgili iki daveti kabul et",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Hepsini reddet",
              next: "n2b"
            },
            {
              id: "n1_s3",
              label: "Birini ara\u015Ft\u0131rma g\xF6revlisine birlikte de\u011Ferlendirme olarak \xF6ner",
              next: "n2c"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Dergi Edit\xF6r\xFC",
          text: "Te\u015Fekk\xFCrler. De\u011Ferlendirme s\xFCresi \xFC\xE7 hafta; uzatma gerekirse haber verin.",
          choices: [
            {
              id: "n2a_s1",
              label: "S\xFCresinde tamamla",
              next: null,
              effects: {
                AI: 2,
                AC: 1,
                PM: -1
              },
              outcome: "Hakemlikler zaman\u0131nda tamamland\u0131; edit\xF6r tekrar davet edece\u011Fini yazd\u0131."
            },
            {
              id: "n2a_s2",
              label: "S\xFCre uzat\u0131m\u0131 iste",
              next: null,
              effects: {
                AI: 1
              },
              outcome: "Uzat\u0131m al\u0131nd\u0131; rapor da yeti\u015Fti."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Ara\u015Ft\u0131rma G\xF6revlisi",
          text: "Edit\xF6rlerden biri 'alan\u0131n\u0131zda hakem bulmak zor' diye yeniden yazd\u0131. Yine de reddedelim mi?",
          choices: [
            {
              id: "n2b_s1",
              label: "Reddi koru, proje raporuna odaklan",
              next: null,
              effects: {
                AC: 2,
                AI: -1
              },
              outcome: "Proje raporu erken teslim edildi."
            },
            {
              id: "n2b_s2",
              label: "Bir daveti kabul et",
              next: null,
              effects: {
                AI: 1,
                AC: 1
              },
              outcome: "Tek hakemlik kabul edildi; i\u015F y\xFCk\xFC dengelendi."
            }
          ]
        },
        n2c: {
          id: "n2c",
          speaker: "Ara\u015Ft\u0131rma G\xF6revlisi",
          text: "Birlikte de\u011Ferlendirirsek benim i\xE7in \xE7ok \xF6\u011Fretici olur. Ama dergi buna izin veriyor mu?",
          choices: [
            {
              id: "n2c_s1",
              label: "Edit\xF6rden izin iste",
              next: null,
              effects: {
                AC: 2,
                PM: 1
              },
              outcome: "Edit\xF6r ortak de\u011Ferlendirmeye izin verdi; ara\u015Ft\u0131rma g\xF6revlisi ilk hakemlik deneyimini kazand\u0131."
            },
            {
              id: "n2c_s2",
              label: "Daveti geri \xE7evir",
              next: null,
              effects: {
                AC: 1
              },
              outcome: "Davet geri \xE7evrildi; proje raporuna zaman kald\u0131."
            }
          ]
        }
      }
    },
    {
      id: "ro_profesor_3",
      type: "rol_olayi",
      role: "profesor",
      title: "Lisans \xD6\u011Frencisinden Ara\u015Ft\u0131rma Grubuna Kat\u0131lma \u0130ste\u011Fi",
      category: "rol",
      seasons: [
        "guz",
        "bahar"
      ],
      startNode: "n1",
      trigger: {
        roleActive: "profesor"
      },
      cooldownTerms: 4,
      nodes: {
        n1: {
          id: "n1",
          speaker: "\u0130kinci S\u0131n\u0131f \xD6\u011Frencisi",
          text: "Hocam, dersinizi \xE7ok sevdim. Ara\u015Ft\u0131rma grubunuza kat\u0131lmak ve T\xDCB\u0130TAK 2209'a ba\u015Fvurmak istiyorum. Ama hi\xE7 ara\u015Ft\u0131rma deneyimim yok.",
          choices: [
            {
              id: "n1_s1",
              label: "K\xFC\xE7\xFCk bir okuma g\xF6reviyle dene",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "\xD6nce \xFC\xE7\xFCnc\xFC s\u0131n\u0131f\u0131 beklemesini \xF6ner",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "\u0130kinci S\u0131n\u0131f \xD6\u011Frencisi",
          text: "Okumalar\u0131 bitirdim ve kendi soru \xF6nerimi yazd\u0131m. Biraz acemi ama \xE7ok heyecanl\u0131y\u0131m.",
          choices: [
            {
              id: "n2a_s1",
              label: "2209 ba\u015Fvurusunu birlikte haz\u0131rla",
              next: null,
              effects: {
                AC: 3,
                OM: 2
              },
              outcome: "Ba\u015Fvuru birlikte haz\u0131rland\u0131; \xF6\u011Frenci gruba d\xFCzenli kat\u0131lmaya ba\u015Flad\u0131."
            },
            {
              id: "n2a_s2",
              label: "Grubun veri giri\u015F i\u015Flerinde g\xF6revlendir",
              next: null,
              effects: {
                AC: 1,
                OM: -1
              },
              outcome: "\xD6\u011Frenci veri giri\u015Finde \xE7al\u0131\u015Ft\u0131; ara\u015Ft\u0131rma sorusunu geli\u015Ftiremedi."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "\u0130kinci S\u0131n\u0131f \xD6\u011Frencisi",
          text: "Anl\u0131yorum hocam. O zamana kadar alabilece\u011Fim bir y\xF6ntem dersi var m\u0131?",
          choices: [
            {
              id: "n2b_s1",
              label: "Y\xF6ntem dersi ve okuma listesi \xF6ner",
              next: null,
              effects: {
                OM: 1,
                AK: 1
              },
              outcome: "\xD6\u011Frenci y\xF6ntem dersini ald\u0131 ve ertesi y\u0131l gruba kat\u0131ld\u0131."
            },
            {
              id: "n2b_s2",
              label: "K\u0131sa bir yan\u0131tla ge\xE7",
              next: null,
              effects: {
                OM: -1
              },
              outcome: "\xD6\u011Frenci ba\u015Fka bir hocan\u0131n grubuna y\xF6neldi."
            }
          ]
        }
      }
    },
    {
      id: "ro_genelsekreter_2",
      type: "rol_olayi",
      role: "genelsekreter",
      title: "Sat\u0131n Alma \u0130halesinde \u0130tiraz",
      category: "rol",
      seasons: [
        "guz",
        "bahar",
        "yaz"
      ],
      startNode: "n1",
      trigger: {
        roleActive: "genelsekreter"
      },
      cooldownTerms: 4,
      nodes: {
        n1: {
          id: "n1",
          speaker: "\u0130dari ve Mali \u0130\u015Fler \u015Eube M\xFCd\xFCr\xFC",
          text: "Genel Sekreterim, laboratuvar cihaz\u0131 ihalesinde ikinci firma '\u015Fartname belirli bir markay\u0131 tarif ediyor' diye itiraz etti. Teslim tarihi yakla\u015F\u0131yor.",
          choices: [
            {
              id: "n1_s1",
              label: "\u015Eartnameyi teknik ekibe yeniden incelet",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "\u0130tiraz\u0131 reddedip s\xFCreci s\xFCrd\xFCr",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Teknik \u015Eartname Komisyonu",
          text: "Baz\u0131 maddeler ger\xE7ekten tek markaya i\u015Faret ediyor. E\u015F de\u011Fer \xFCr\xFCnlere a\xE7arsak iki hafta gecikiriz ama itiraz d\xFC\u015Fer.",
          choices: [
            {
              id: "n2a_s1",
              label: "\u015Eartnameyi e\u015F de\u011Fer \xFCr\xFCnlere a\xE7",
              next: null,
              effects: {
                AK: 1,
                PM: 1,
                MS: 1
              },
              outcome: "\u015Eartname d\xFCzeltildi; ihaleye daha \xE7ok firma kat\u0131ld\u0131 ve fiyat d\xFC\u015Ft\xFC."
            },
            {
              id: "n2a_s2",
              label: "\u015Eartnameyi koru, gerek\xE7e yaz",
              next: null,
              effects: {
                PM: -1
              },
              outcome: "Gerek\xE7eli yan\u0131t verildi; firma itiraz\u0131n\u0131 \xFCst kuruma ta\u015F\u0131d\u0131."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Hukuk M\xFC\u015Faviri",
          text: "\u0130tiraz reddedilirse s\xFCre\xE7 h\u0131zlan\u0131r; ancak \xFCst kuruma ba\u015Fvuru h\xE2linde ihale iptal edilebilir.",
          choices: [
            {
              id: "n2b_s1",
              label: "Hukuki riski kabul et",
              next: null,
              effects: {
                MS: -1,
                PM: -1
              },
              outcome: "\u0130hale s\xFCrd\xFC ama \xFCst kurum incelemesi nedeniyle teslim gecikti; cihaz ge\xE7 geldi ve proje \xF6l\xE7\xFCmleri ertelendi."
            },
            {
              id: "n2b_s2",
              label: "\u0130haleyi durdur ve \u015Fartnameyi g\xF6zden ge\xE7ir",
              next: null,
              effects: {
                PM: 1
              },
              outcome: "\u0130hale durduruldu; \u015Fartname yeniden yaz\u0131ld\u0131."
            }
          ]
        }
      }
    },
    {
      id: "ro_genelsekreter_3",
      type: "rol_olayi",
      role: "genelsekreter",
      title: "Personel Servisinde \u015Eof\xF6r Eksikli\u011Fi",
      category: "rol",
      seasons: [
        "guz",
        "bahar"
      ],
      startNode: "n1",
      trigger: {
        roleActive: "genelsekreter"
      },
      cooldownTerms: 4,
      nodes: {
        n1: {
          id: "n1",
          speaker: "Destek Hizmetleri \u015Eefi",
          text: "Genel Sekreterim, iki servis \u015Fof\xF6r\xFC ayn\u0131 hafta rapor ald\u0131. Sabah personel servisi yap\u0131lam\u0131yor; personel ge\xE7 kal\u0131yor.",
          choices: [
            {
              id: "n1_s1",
              label: "Ge\xE7ici \u015Fof\xF6r hizmeti sat\u0131n al",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Personeli ring seferlerine y\xF6nlendir",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Destek Hizmetleri \u015Eefi",
          text: "Ge\xE7ici hizmet bir hafta i\xE7in uygun fiyatl\u0131; ama uzarsa maliyeti artar.",
          choices: [
            {
              id: "n2a_s1",
              label: "Bir haftal\u0131k hizmet al",
              next: null,
              effects: {
                PM: 2
              },
              cashDelta: -1.5,
              outcome: "Servisler aksamad\u0131; \u015Fof\xF6rler rapor d\xF6n\xFC\u015F\xFC g\xF6revine ba\u015Flad\u0131."
            },
            {
              id: "n2a_s2",
              label: "Bir ayl\u0131k s\xF6zle\u015Fme yap",
              next: null,
              effects: {
                PM: 2,
                MS: -1
              },
              cashDelta: -3,
              outcome: "Servis g\xFCvenceye al\u0131nd\u0131; b\xFCt\xE7eden beklenenden fazla \xE7\u0131kt\u0131."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "\u0130dari Personel Temsilcisi",
          text: "Ring seferleri fak\xFCltelere u\u011Fram\u0131yor; baz\u0131 arkada\u015Flar iki aktarma yapmak zorunda kalacak.",
          choices: [
            {
              id: "n2b_s1",
              label: "Ring g\xFCzerg\xE2h\u0131n\u0131 ge\xE7ici olarak geni\u015Flet",
              next: null,
              effects: {
                PM: 1,
                OM: 1
              },
              cashDelta: -0.5,
              outcome: "Ring g\xFCzerg\xE2h\u0131 geni\u015Fletildi; aksama s\u0131n\u0131rl\u0131 kald\u0131."
            },
            {
              id: "n2b_s2",
              label: "Personel kendi \xE7\xF6z\xFCm\xFCn\xFC bulsun",
              next: null,
              effects: {
                PM: -3
              },
              outcome: "Personel ge\xE7 kald\u0131; idari birimlerde sabah i\u015Fleri aksad\u0131."
            }
          ]
        }
      }
    },
    {
      id: "ro_oidb_2",
      type: "rol_olayi",
      role: "oidb",
      title: "Yatay Ge\xE7i\u015F Ba\u015Fvurular\u0131nda Belge Eksikleri",
      category: "rol",
      seasons: [
        "yaz",
        "guz"
      ],
      startNode: "n1",
      trigger: {
        roleActive: "oidb"
      },
      cooldownTerms: 4,
      nodes: {
        n1: {
          id: "n1",
          speaker: "\xD6\u011Frenci \u0130\u015Fleri \u015Eefi",
          text: "Ba\u015Fkan\u0131m, yatay ge\xE7i\u015F ba\u015Fvurular\u0131n\u0131n \xFC\xE7te birinde transkript veya ders i\xE7eri\u011Fi eksik. Eksik belgeyle ba\u015Fvuru yapanlar 'sistem y\xFCklememe izin vermedi' diyor.",
          choices: [
            {
              id: "n1_s1",
              label: "Eksik belgeler i\xE7in ek s\xFCre tan\u0131",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Eksik ba\u015Fvurular\u0131 reddet",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Yatay Ge\xE7i\u015F Aday\u0131",
          text: "Te\u015Fekk\xFCr ederim, transkriptimi di\u011Fer \xFCniversiteden \xFC\xE7 g\xFCn i\xE7inde alabilirim. S\xFCre yeterli olur mu?",
          choices: [
            {
              id: "n2a_s1",
              label: "Be\u015F i\u015F g\xFCn\xFC ek s\xFCre ver",
              next: null,
              effects: {
                OM: 2,
                PM: -1
              },
              outcome: "Eksik belgeler tamamland\u0131; ba\u015Fvurular de\u011Ferlendirildi."
            },
            {
              id: "n2a_s2",
              label: "Belgeleri e-posta ile kabul et",
              next: null,
              effects: {
                OM: 1,
                AK: -1
              },
              outcome: "Belgeler e-postayla topland\u0131; dosyalama kar\u0131\u015Ft\u0131."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "\xD6\u011Frenci \u0130\u015Fleri \u015Eefi",
          text: "Reddedersek itirazlar ba\u015Flar; ama k\u0131lavuzda 'eksik belgeyle ba\u015Fvuru ge\xE7ersizdir' yaz\u0131yor.",
          choices: [
            {
              id: "n2b_s1",
              label: "K\u0131lavuza uy, reddet",
              next: null,
              effects: {
                OM: -2,
                AK: 1
              },
              outcome: "Eksik ba\u015Fvurular reddedildi; baz\u0131 adaylar itiraz etti."
            },
            {
              id: "n2b_s2",
              label: "Bir defaya mahsus ek s\xFCre tan\u0131",
              next: null,
              effects: {
                OM: 2
              },
              outcome: "Bir defaya mahsus ek s\xFCre tan\u0131nd\u0131; k\u0131lavuz gelecek y\u0131l i\xE7in netle\u015Ftirildi."
            }
          ]
        }
      }
    },
    {
      id: "ro_oidb_3",
      type: "rol_olayi",
      role: "oidb",
      title: "Diploma Teslim T\xF6reni \xD6ncesi \u0130sim Hatas\u0131",
      category: "rol",
      seasons: [
        "bahar",
        "yaz"
      ],
      startNode: "n1",
      trigger: {
        roleActive: "oidb"
      },
      cooldownTerms: 4,
      nodes: {
        n1: {
          id: "n1",
          speaker: "Diploma Birimi Sorumlusu",
          text: "Ba\u015Fkan\u0131m, bas\u0131lan diplomalar\u0131n on ikisinde isim veya b\xF6l\xFCm ad\u0131 hatal\u0131. Mezuniyet t\xF6reni iki g\xFCn sonra.",
          choices: [
            {
              id: "n1_s1",
              label: "Matbaayla acil yeniden bask\u0131 iste",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "T\xF6rende ge\xE7ici belge ver, diplomay\u0131 sonra teslim et",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Matbaa Yetkilisi",
          text: "Acil bask\u0131 yapabiliriz ama ek \xFCcret ve gece mesaisi gerekir.",
          choices: [
            {
              id: "n2a_s1",
              label: "Acil bask\u0131y\u0131 onayla",
              next: null,
              effects: {
                OM: 2,
                AI: 1
              },
              cashDelta: -1.5,
              outcome: "Diplomalar t\xF6ren \xF6ncesi hatas\u0131z teslim edildi."
            },
            {
              id: "n2a_s2",
              label: "Normal s\xFCrede yeniden bast\u0131r",
              next: null,
              effects: {
                OM: -1
              },
              outcome: "Diplomalar t\xF6renden bir hafta sonra teslim edildi."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Mezun \xD6\u011Frenci",
          text: "T\xF6rende ailemle foto\u011Fraf \xE7ektirece\u011Fim; elimde ge\xE7ici belge olmas\u0131 biraz \xFCz\xFCc\xFC olur.",
          choices: [
            {
              id: "n2b_s1",
              label: "T\xF6ren i\xE7in temsili diploma dosyas\u0131 haz\u0131rla",
              next: null,
              effects: {
                OM: 1
              },
              cashDelta: -0.5,
              outcome: "Temsili dosyalar haz\u0131rland\u0131; mezunlar t\xF6reni sorunsuz ge\xE7irdi."
            },
            {
              id: "n2b_s2",
              label: "Ge\xE7ici belgeyle devam et",
              next: null,
              effects: {
                OM: -2
              },
              outcome: "Mezunlar t\xF6rende ge\xE7ici belge ald\u0131; sosyal medyada \u015Fik\xE2yetler payla\u015F\u0131ld\u0131."
            }
          ]
        }
      }
    },
    {
      id: "ro_sks_2",
      type: "rol_olayi",
      role: "sks",
      title: "Bahar \u015Eenli\u011Fi Sahnesinde Ses Sorunu",
      category: "rol",
      seasons: [
        "bahar"
      ],
      startNode: "n1",
      trigger: {
        roleActive: "sks"
      },
      cooldownTerms: 4,
      nodes: {
        n1: {
          id: "n1",
          speaker: "K\xFClt\xFCr Hizmetleri \u015Eefi",
          text: "Ba\u015Fkan\u0131m, \u015Fenlik sahnesinin ses sistemi prova s\u0131ras\u0131nda c\u0131z\u0131rd\u0131yor. Kiral\u0131k firma 'yedek sistem yok' diyor; ak\u015Fam konser var.",
          choices: [
            {
              id: "n1_s1",
              label: "Ba\u015Fka bir firmadan acil yedek sistem kirala",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Mevcut sistemi teknisyenle onarmay\u0131 dene",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Etkinlik Firmas\u0131 Yetkilisi",
          text: "Yedek sistemi iki saatte kurabiliriz; acil kurulum \xFCcreti biraz y\xFCksek.",
          choices: [
            {
              id: "n2a_s1",
              label: "Yedek sistemi kirala",
              next: null,
              effects: {
                OM: 3
              },
              cashDelta: -2,
              outcome: "Konser sorunsuz ge\xE7ti; \xF6\u011Frenciler ses kalitesini \xF6vd\xFC."
            },
            {
              id: "n2a_s2",
              label: "Akustik, k\xFC\xE7\xFCk bir sahne program\u0131na ge\xE7",
              next: null,
              effects: {
                OM: 1,
                MS: 1
              },
              outcome: "Program akustik performanslarla s\xFCrd\xFC; samimi bir atmosfer olu\u015Ftu."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Teknisyen",
          text: "Kablo ba\u011Flant\u0131s\u0131n\u0131 de\u011Fi\u015Ftirebilirim ama garanti veremem. Konser s\u0131ras\u0131nda yine c\u0131z\u0131rdayabilir.",
          choices: [
            {
              id: "n2b_s1",
              label: "Onar\u0131m\u0131 dene, yedek plan\u0131 haz\u0131r tut",
              next: null,
              effects: {
                OM: 1
              },
              cashDelta: -0.5,
              outcome: "Ses sistemi idare etti; k\xFC\xE7\xFCk kesintiler oldu."
            },
            {
              id: "n2b_s2",
              label: "Onar\u0131ma g\xFCven",
              next: null,
              effects: {
                OM: -2
              },
              outcome: "Konser ortas\u0131nda ses kesildi; \xF6\u011Frenciler \u0131sl\u0131klarla tepki verdi."
            }
          ]
        }
      }
    },
    {
      id: "ro_sks_3",
      type: "rol_olayi",
      role: "sks",
      title: "Psikolojik Dan\u0131\u015Fmanl\u0131kta Randevu Kuyru\u011Fu",
      category: "rol",
      seasons: [
        "guz",
        "bahar"
      ],
      startNode: "n1",
      trigger: {
        roleActive: "sks"
      },
      cooldownTerms: 4,
      nodes: {
        n1: {
          id: "n1",
          speaker: "Psikolojik Dan\u0131\u015Fman",
          text: "Ba\u015Fkan\u0131m, s\u0131nav d\xF6nemi yakla\u015F\u0131rken randevu bekleyen \xF6\u011Frenci say\u0131s\u0131 90'a \xE7\u0131kt\u0131. En erken randevu \xFC\xE7 hafta sonraya verilebiliyor.",
          choices: [
            {
              id: "n1_s1",
              label: "Grup destek oturumlar\u0131 a\xE7",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Yar\u0131 zamanl\u0131 dan\u0131\u015Fman g\xF6revlendir",
              next: "n2b"
            },
            {
              id: "n1_s3",
              label: "\xC7evrim i\xE7i destek hatt\u0131yla y\xF6nlendir",
              next: "n2c"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Psikolojik Dan\u0131\u015Fman",
          text: "S\u0131nav kayg\u0131s\u0131 i\xE7in grup oturumlar\u0131 \xE7ok i\u015Fe yarar; ama bireysel destek gereken \xF6\u011Frenciler i\xE7in ayr\u0131 bir yol laz\u0131m.",
          choices: [
            {
              id: "n2a_s1",
              label: "Grup oturumlar\u0131 ve acil bireysel randevu kotas\u0131",
              next: null,
              effects: {
                OM: 3,
                PM: 1
              },
              outcome: "Grup oturumlar\u0131 doldu; acil durumlar i\xE7in bireysel kota ayr\u0131ld\u0131."
            },
            {
              id: "n2a_s2",
              label: "Yaln\u0131zca grup oturumlar\u0131",
              next: null,
              effects: {
                OM: 1
              },
              outcome: "Grup oturumlar\u0131 yap\u0131ld\u0131; bireysel destek bekleyenler s\u0131rada kald\u0131."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "SKS Mali \u0130\u015Fler Sorumlusu",
          text: "Yar\u0131 zamanl\u0131 dan\u0131\u015Fman i\xE7in d\xF6nemlik b\xFCt\xE7e gerekiyor.",
          choices: [
            {
              id: "n2b_s1",
              label: "Yar\u0131 zamanl\u0131 dan\u0131\u015Fman g\xF6revlendir",
              next: null,
              effects: {
                OM: 3
              },
              cashDelta: -3,
              outcome: "Bekleme s\xFCresi bir haftaya d\xFC\u015Ft\xFC."
            },
            {
              id: "n2b_s2",
              label: "B\xFCt\xE7e ay\u0131rma",
              next: null,
              effects: {
                OM: -2
              },
              outcome: "Kuyruk uzad\u0131; \xF6\u011Frenciler destek alamad\u0131klar\u0131n\u0131 s\xF6yledi."
            }
          ]
        },
        n2c: {
          id: "n2c",
          speaker: "Psikolojik Dan\u0131\u015Fman",
          text: "\xC7evrim i\xE7i hat baz\u0131 \xF6\u011Frenciler i\xE7in iyi; ama y\xFCz y\xFCze g\xF6r\xFC\u015Fmek isteyenler hayal k\u0131r\u0131kl\u0131\u011F\u0131na u\u011Frayabilir.",
          choices: [
            {
              id: "n2c_s1",
              label: "\xC7evrim i\xE7i hatt\u0131 ek destek olarak kullan",
              next: null,
              effects: {
                OM: 2
              },
              cashDelta: -1,
              outcome: "\xC7evrim i\xE7i hat kuyru\u011Fu hafifletti."
            },
            {
              id: "n2c_s2",
              label: "Hatt\u0131 tek \xE7\xF6z\xFCm yap",
              next: null,
              effects: {
                OM: -1
              },
              outcome: "Y\xFCz y\xFCze destek bekleyen \xF6\u011Frenciler memnun kalmad\u0131."
            }
          ]
        }
      }
    },
    {
      id: "ro_yapi_2",
      type: "rol_olayi",
      role: "yapi",
      title: "Asans\xF6rde Mahsur Kalanlar",
      category: "rol",
      seasons: [
        "guz",
        "bahar",
        "yaz"
      ],
      startNode: "n1",
      trigger: {
        roleActive: "yapi"
      },
      cooldownTerms: 4,
      nodes: {
        n1: {
          id: "n1",
          speaker: "Teknik \u0130\u015Fler \u015Eefi",
          text: "M\xFCd\xFCr\xFCm, k\xFCt\xFCphane asans\xF6r\xFCnde d\xF6rt \xF6\u011Frenci mahsur kald\u0131; ekipler onlar\u0131 \xE7\u0131kard\u0131, kimse zarar g\xF6rmedi. Ama asans\xF6r y\u0131l i\xE7inde \xFC\xE7\xFCnc\xFC kez ar\u0131zaland\u0131.",
          choices: [
            {
              id: "n1_s1",
              label: "Asans\xF6r\xFCn komple yenilenmesini \xF6ner",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Bak\u0131m firmas\u0131n\u0131 de\u011Fi\u015Ftir ve s\u0131k\u0131 denetle",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Yap\u0131 \u0130\u015Fleri M\xFChendisi",
          text: "Yenileme iki ay s\xFCrer ve b\xFCt\xE7esi y\xFCksek. Bu s\xFCrede k\xFCt\xFCphanenin \xFCst katlar\u0131na eri\u015Fim zorla\u015F\u0131r.",
          choices: [
            {
              id: "n2a_s1",
              label: "Yenilemeyi ba\u015Flat",
              next: null,
              effects: {
                OM: 2,
                PM: 1,
                AK: 1
              },
              cashDelta: -6,
              outcome: "Asans\xF6r yenilendi; ar\u0131zalar sona erdi."
            },
            {
              id: "n2a_s2",
              label: "Yenilemeyi b\xFCt\xE7e d\xF6nemine b\u0131rak",
              next: null,
              effects: {
                OM: -1
              },
              outcome: "Yenileme ertelendi; \xF6\u011Frenciler merdiven kullanmaya devam etti."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Bak\u0131m Firmas\u0131 Yetkilisi",
          text: "Ar\u0131zalar eski yedek par\xE7alardan kaynaklan\u0131yor. Par\xE7a de\u011Fi\u015Fimi yap\u0131l\u0131rsa sorun azal\u0131r.",
          choices: [
            {
              id: "n2b_s1",
              label: "Par\xE7a de\u011Fi\u015Fimi ve ayl\u0131k denetim",
              next: null,
              effects: {
                OM: 1
              },
              cashDelta: -2,
              outcome: "Par\xE7alar de\u011Fi\u015Fti; ar\u0131za s\u0131kl\u0131\u011F\u0131 azald\u0131."
            },
            {
              id: "n2b_s2",
              label: "Firmay\u0131 de\u011Fi\u015Ftir",
              next: null,
              effects: {
                PM: -1
              },
              cashDelta: -1,
              outcome: "Yeni firma geldi; ilk ay uyum sorunlar\u0131 ya\u015Fand\u0131."
            }
          ]
        }
      }
    },
    {
      id: "ro_yapi_3",
      type: "rol_olayi",
      role: "yapi",
      title: "Kamp\xFCs Ayd\u0131nlatmas\u0131nda Karanl\u0131k Y\xFCr\xFCy\xFC\u015F Yolu",
      category: "rol",
      seasons: [
        "guz"
      ],
      startNode: "n1",
      trigger: {
        roleActive: "yapi"
      },
      cooldownTerms: 4,
      nodes: {
        n1: {
          id: "n1",
          speaker: "G\xFCvenlik Amiri",
          text: "M\xFCd\xFCr\xFCm, yurtlarla k\xFCt\xFCphane aras\u0131ndaki y\xFCr\xFCy\xFC\u015F yolunda alt\u0131 ayd\u0131nlatma dire\u011Fi yanm\u0131yor. Ak\u015Fam et\xFCtten d\xF6nen \xF6\u011Frenciler yolu karanl\u0131k buluyor.",
          choices: [
            {
              id: "n1_s1",
              label: "Direkleri hemen onar",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "G\xFCne\u015F enerjili yeni ayd\u0131nlatmaya ge\xE7",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Elektrik Teknisyeni",
          text: "Direklerin kablolar\u0131 eskimi\u015F; onar\u0131m ge\xE7ici \xE7\xF6z\xFCm olur, k\u0131\u015F ya\u011Fmurlar\u0131nda yine ar\u0131za yapabilir.",
          choices: [
            {
              id: "n2a_s1",
              label: "Onar ve k\u0131\u015F \xF6ncesi kablolar\u0131 kontrol et",
              next: null,
              effects: {
                OM: 2
              },
              cashDelta: -1.5,
              outcome: "Yol yeniden ayd\u0131nland\u0131; k\u0131\u015F kontrol\xFC planland\u0131."
            },
            {
              id: "n2a_s2",
              label: "Yaln\u0131zca ampulleri de\u011Fi\u015Ftir",
              next: null,
              effects: {
                OM: 1
              },
              outcome: "Ampuller de\u011Fi\u015Fti; iki hafta sonra \xFC\xE7 direk yeniden s\xF6nd\xFC."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Enerji Y\xF6netimi Sorumlusu",
          text: "G\xFCne\u015F enerjili direkler ilk maliyeti y\xFCksek ama elektrik giderini d\xFC\u015F\xFCr\xFCr ve ar\u0131za riski azd\u0131r.",
          choices: [
            {
              id: "n2b_s1",
              label: "G\xFCne\u015F enerjili direklere ge\xE7",
              next: null,
              effects: {
                OM: 3,
                AI: 1,
                MS: 1
              },
              cashDelta: -4,
              outcome: "Y\xFCr\xFCy\xFC\u015F yolu g\xFCne\u015F enerjili direklerle ayd\u0131nlat\u0131ld\u0131."
            },
            {
              id: "n2b_s2",
              label: "\u015Eimdilik ge\xE7ici ayd\u0131nlatma kur",
              next: null,
              effects: {
                OM: 1
              },
              cashDelta: -0.5,
              outcome: "Ge\xE7ici projekt\xF6rler kuruldu; kal\u0131c\u0131 \xE7\xF6z\xFCm beklendi."
            }
          ]
        }
      }
    },
    {
      id: "buyuk_deprem_tatbikati",
      type: "buyuk_olay",
      title: "Deprem Tatbikat\u0131 ve Toplanma",
      season: "her_donem",
      kind: "denetim",
      category: "denetim",
      trigger: {
        chance: 0.2
      },
      description: "Siren sesiyle kamp\xFCs bo\u015Fal\u0131r; \xF6\u011Frenciler ve personel belirlenen toplanma alanlar\u0131nda toplan\u0131r, AFAD ekibi \xE7ad\u0131r kurar.",
      effects: {
        AK: 2,
        PM: 1
      },
      cashDelta: -1,
      visualTrigger: {
        location: "toplanma_alani_avlu",
        camera: "genel_bakis",
        particles: [
          "siren_dalgasi"
        ],
        npcDensity: "cok_yuksek",
        npcMood: "dikkatli",
        lighting: "gunduz_notr",
        weather: "acik",
        props: [
          "afad_cadiri",
          "toplanma_tabelasi",
          "yelekli_gorevliler"
        ],
        soundCue: "siren_ve_yonlendirme_anonslari",
        durationSec: 18
      },
      relatedCards: [
        "kk25"
      ]
    },
    {
      id: "buyuk_bilim_senligi_teknofest",
      type: "buyuk_olay",
      title: "Teknofest ve Bilim \u015Eenli\u011Fi Co\u015Fkusu",
      season: "bahar",
      kind: "kutlama",
      category: "kutlama",
      trigger: {
        season: "bahar",
        chance: 0.3
      },
      description: "\xD6\u011Frenci tak\u0131mlar\u0131 yar\u0131\u015Fmadan dereceyle d\xF6ner; meydanda roket maketleri, insans\u0131z ara\xE7lar ve proje stantlar\u0131 sergilenir.",
      effects: {
        AI: 3,
        AC: 2,
        OM: 3
      },
      cashDelta: 0,
      visualTrigger: {
        location: "meydan_ve_amfi",
        camera: "genel_bakis",
        particles: [
          "konfeti",
          "kivilcim"
        ],
        npcDensity: "cok_yuksek",
        npcMood: "coskulu",
        lighting: "aksam_sahne_isiklari",
        weather: "acik",
        props: [
          "roket_maketi",
          "insansiz_arac",
          "kupa_ve_madalya",
          "takim_bayraklari"
        ],
        soundCue: "tezahurat_ve_mars",
        durationSec: 22
      },
      relatedCards: [
        "kk37"
      ]
    },
    {
      id: "buyuk_siddetli_yagis_su_baskini",
      type: "buyuk_olay",
      title: "\u015Eiddetli Ya\u011F\u0131\u015F ve Su Bask\u0131n\u0131",
      season: "guz",
      kind: "hava",
      category: "hava",
      trigger: {
        season: "guz",
        chance: 0.25
      },
      description: "Sa\u011Fanak sonras\u0131 kamp\xFCs yollar\u0131nda su birikir; \xF6\u011Frenciler su birikintilerinin \xFCst\xFCnden atlayarak derslere yeti\u015Fir, ekipler mazgallar\u0131 a\xE7ar.",
      effects: {
        OM: -2,
        PM: -1
      },
      cashDelta: -2,
      visualTrigger: {
        location: "kampus_yollari",
        camera: "genel_bakis",
        particles: [
          "yagmur",
          "su_sicramasi"
        ],
        npcDensity: "orta",
        npcMood: "tela\u015Fl\u0131",
        lighting: "kapali_gri",
        weather: "yagmur",
        props: [
          "su_birikintileri",
          "kum_torbalari",
          "mazgal_temizleyen_ekip",
          "renkli_semsiyeler"
        ],
        soundCue: "saganak_ve_gok_gurultusu",
        durationSec: 18
      },
      relatedCards: []
    },
    {
      id: "buyuk_mezunlar_bulusmasi",
      type: "buyuk_olay",
      title: "Mezunlar Bulu\u015Fmas\u0131: Pilav G\xFCn\xFC",
      season: "yaz",
      kind: "kutlama",
      category: "kutlama",
      trigger: {
        season: "yaz",
        chance: 0.35
      },
      description: "Geleneksel pilav g\xFCn\xFCnde eski mezunlar kamp\xFCse d\xF6ner; \xE7imlerde uzun masalar, eski foto\u011Fraflar ve an\u0131 panosu kurulur.",
      effects: {
        AI: 2,
        OM: 2
      },
      cashDelta: -1.5,
      visualTrigger: {
        location: "avlu_cim_alan",
        camera: "genel_bakis",
        particles: [
          "balon"
        ],
        npcDensity: "yuksek",
        npcMood: "nostaljik",
        lighting: "yaz_ogle",
        weather: "acik",
        props: [
          "uzun_masalar",
          "pilav_kazani",
          "ani_panosu",
          "mezun_yaka_kartlari"
        ],
        soundCue: "samimi_sohbet_ve_eski_kampus_sarkilari",
        durationSec: 20
      },
      relatedCards: [
        "kk17"
      ]
    },
    {
      id: "buyuk_uluslararasi_ogrenci_festivali",
      type: "buyuk_olay",
      title: "Uluslararas\u0131 \xD6\u011Frenci ve K\xFClt\xFCr Festivali",
      season: "guz",
      kind: "etkinlik",
      category: "etkinlik",
      trigger: {
        season: "guz",
        kpiMin: {
          OM: 40
        }
      },
      description: "Uluslararas\u0131 \xF6\u011Frenciler \xFClkelerinin stantlar\u0131n\u0131 kurar; meydanda d\xFCnya mutfa\u011F\u0131, halk danslar\u0131 ve dil at\xF6lyeleri yer al\u0131r.",
      effects: {
        OM: 3,
        AI: 2
      },
      cashDelta: -1,
      visualTrigger: {
        location: "meydan",
        camera: "genel_bakis",
        particles: [
          "renkli_konfeti"
        ],
        npcDensity: "cok_yuksek",
        npcMood: "neseli",
        lighting: "ogle_gunesi",
        weather: "acik",
        props: [
          "ulke_stantlari",
          "bayrak_dizisi",
          "dans_sahnesi",
          "dunya_mutfagi_masalari"
        ],
        soundCue: "dunya_muzikleri",
        durationSec: 20
      },
      relatedCards: [
        "kk19"
      ]
    },
    {
      id: "buyuk_kutuphane_final_gecesi",
      type: "buyuk_olay",
      title: "Final Haftas\u0131: Gece A\xE7\u0131k K\xFCt\xFCphane",
      season: "guz",
      kind: "etkinlik",
      category: "etkinlik",
      trigger: {
        season: "guz",
        buildings: {
          kutuphane: 1
        },
        chance: 0.4
      },
      description: "Final haftas\u0131nda k\xFCt\xFCphane gece boyunca a\xE7\u0131k kal\u0131r; pencereler sabaha kadar ayd\u0131nl\u0131kt\u0131r, SKS gece yar\u0131s\u0131 \xE7orba da\u011F\u0131t\u0131r.",
      effects: {
        AK: 2,
        OM: 2
      },
      cashDelta: -0.5,
      visualTrigger: {
        location: "kutuphane",
        camera: "yakin_plan",
        particles: [
          "sicak_isik_pencereler"
        ],
        npcDensity: "orta",
        npcMood: "odakli",
        lighting: "gece_sicak_ic_isik",
        weather: "acik",
        props: [
          "corba_arabasi",
          "calisma_lambalari",
          "not_yiginlari"
        ],
        soundCue: "sessiz_kutuphane_ve_klavye_sesleri",
        durationSec: 16
      },
      relatedCards: []
    },
    {
      id: "buyuk_enerji_krizi",
      type: "buyuk_olay",
      title: "Enerji Maliyeti \u015Eoku",
      season: "guz",
      kind: "kriz",
      category: "kriz",
      trigger: {
        chance: 0.2,
        cashBelow: 30
      },
      description: "Enerji fiyatlar\u0131ndaki ani art\u0131\u015F kamp\xFCs giderlerini y\xFCkseltir; baz\u0131 binalarda \u0131s\u0131tma saatleri k\u0131s\u0131l\u0131r, koridor \u0131\u015F\u0131klar\u0131 sens\xF6rl\xFC h\xE2le getirilir.",
      effects: {
        MS: -3,
        PM: -1
      },
      cashDelta: -5,
      visualTrigger: {
        location: "kampus_geneli",
        camera: "genel_bakis",
        particles: [],
        npcDensity: "dusuk",
        npcMood: "tedbirli",
        lighting: "kis_aksami_lo\u015F",
        weather: "bulutlu",
        props: [
          "sensorlu_isiklar",
          "isitma_uyari_afisi",
          "kalin_giyinen_ogrenciler"
        ],
        soundCue: "ruzgar_ugultusu",
        durationSec: 16
      },
      relatedCards: [
        "kk23"
      ]
    },
    {
      id: "buyuk_cocuk_universitesi",
      type: "buyuk_olay",
      title: "\xC7ocuk \xDCniversitesi \u015Eenli\u011Fi",
      season: "yaz",
      kind: "kutlama",
      category: "kutlama",
      trigger: {
        season: "yaz",
        afterEvent: "kk39",
        chance: 0.8
      },
      description: "Yaz tatilinde kamp\xFCs \xE7ocuklarla dolar; bilim at\xF6lyeleri, robot g\xF6sterileri ve minik kep t\xF6reni avluda yap\u0131l\u0131r.",
      effects: {
        AI: 2,
        OM: 2
      },
      cashDelta: -1,
      visualTrigger: {
        location: "avlu",
        camera: "genel_bakis",
        particles: [
          "balon",
          "sabun_kopugu"
        ],
        npcDensity: "yuksek",
        npcMood: "neseli",
        lighting: "yaz_ogle",
        weather: "acik",
        props: [
          "bilim_atolyesi_masalari",
          "mini_robotlar",
          "minik_kepler"
        ],
        soundCue: "cocuk_kahkahalari",
        durationSec: 18
      },
      relatedCards: [
        "kk39"
      ]
    }
  ]
};

// src/sim/Gamification.ts
var SCENARIO_DEFS = {
  yeniKurulan: {
    id: "yeniKurulan",
    name: "Yeni Kurulan Kamp\xFCs",
    tagline: "Kompakt ba\u015Flang\u0131\xE7, +25 MB ekstra kasa ve h\u0131zl\u0131 b\xFCy\xFCme esnekli\u011Fi.",
    emoji: "\u{1F331}",
    cashBonus: 25,
    kpiBonus: { MS: 4 },
    upkeepMult: 0.96
  },
  tarihi: {
    id: "tarihi",
    name: "Tarih\xEE Kamp\xFCs",
    tagline: "Cam Saat Kulesi, K\xFCt\xFCphane ve Avlu haz\u0131r; y\xFCksek \u0130tibar (+12) & Akreditasyon (+10).",
    emoji: "\u{1F3DB}\uFE0F",
    cashBonus: 0,
    kpiBonus: { AI: 12, AK: 10 },
    upkeepMult: 1.08
  },
  denizKenari: {
    id: "denizKenari",
    name: "Deniz Kenar\u0131 Kamp\xFCs",
    tagline: "Turkuaz sahil \u015Feridi ve y\xFCksek \xD6\u011Frenci Memnuniyeti (+12) & \u0130tibar (+6); k\u0131y\u0131 s\u0131ras\u0131 do\u011Fal alan.",
    emoji: "\u{1F30A}",
    cashBonus: 5,
    kpiBonus: { OM: 12, AI: 6 },
    upkeepMult: 1,
    coastalRowBlocked: true
  }
};
var COMBO_DEFS = [
  {
    id: "projeHatti",
    name: "Proje Hatt\u0131",
    emoji: "\u{1F52C}",
    roles: ["profesor", "strateji"],
    minRoles: 2,
    bonusText: "Ara\u015Ft\u0131rma \xD71,25 \xB7 +15 KP"
  },
  {
    id: "akreditasyonHatti",
    name: "Akreditasyon Hatt\u0131",
    emoji: "\u{1F3C5}",
    roles: ["dekan", "bolum", "oidb"],
    minRoles: 2,
    bonusText: "Akreditasyon \xD71,30 (3 rolde tam) \xB7 +15 KP"
  },
  {
    id: "kampusYasamiHatti",
    name: "Kamp\xFCs Ya\u015Fam\u0131 Hatt\u0131",
    emoji: "\u{1F389}",
    roles: ["sks", "ogrenci", "yapi"],
    minRoles: 2,
    bonusText: "Memnuniyet & \u0130tibar \xD71,25 \xB7 +15 KP"
  },
  {
    id: "hizliYatirimHatti",
    name: "H\u0131zl\u0131 Yat\u0131r\u0131m Hatt\u0131",
    emoji: "\u26A1",
    roles: ["rektor", "genelsekreter", "yapi"],
    minRoles: 2,
    bonusText: "Sonraki in\u015Faat -%8 \xB7 PM +2 \xB7 +15 KP"
  }
];
function requiredKpForLevel(level) {
  if (level <= 1) return 0;
  return Math.round(50 * Math.pow(level, 1.45));
}
function computeLevelFromKp(kp) {
  let lvl = 1;
  for (let l = 2; l <= 10; l++) {
    if (kp >= requiredKpForLevel(l)) lvl = l;
    else break;
  }
  return lvl;
}
function getLevelEffectMultiplier(level) {
  return 1 + Math.min(0.36, Math.max(0, level - 1) * 0.04);
}
var ROLE_BADGE_POOL = {
  rektor: ["Vizyoner Lider", "Kriz Y\xF6netmeni", "K\xFCresel Rekt\xF6r"],
  dekan: ["Fak\xFClte Mimar\u0131", "Y\xD6KAK Mimar\u0131", "Akademik \xC7\u0131nar"],
  bolum: ["Dengeli Programc\u0131", "B\xF6l\xFCm Lideri", "M\xFCfredat Ustas\u0131"],
  profesor: ["BAP \xD6nc\xFCs\xFC", "T\xDCB\u0130TAK M\u0131knat\u0131s\u0131", "Bilim \xD6d\xFCll\xFC"],
  ogrenci: ["\xD6\u011Frenci Sesi", "Kamp\xFCs Dostu", "Gen\xE7lik \xD6nderi"],
  genelsekreter: ["S\xFCre\xE7 Ustas\u0131", "Kurul Koordinat\xF6r\xFC", "Kurumsal Haf\u0131za"],
  oidb: ["Doluluk Stratejisti", "Uluslararas\u0131 El\xE7i", "Kay\u0131t Mimar\u0131"],
  sks: ["Kamp\xFCs Dostu", "\u015Eenlik Ruhu", "Ya\u015Fam Mimar\u0131"],
  strateji: ["B\xFCt\xE7e Bek\xE7isi", "Kriz Y\xF6netmeni", "Mali Stratejist"],
  yapi: ["Ye\u015Fil Kamp\xFCs", "Sinerji Planlay\u0131c\u0131", "Kamp\xFCs Mimar\u0131"]
};
function getUnlockedBadges(roleId, level) {
  const pool = ROLE_BADGE_POOL[roleId];
  const res = [];
  if (level >= 3) res.push(pool[0]);
  if (level >= 6) res.push(pool[1]);
  if (level >= 9) res.push(pool[2]);
  return res;
}
function getMaxSlotsForTier(tier) {
  if (tier <= 1) return 2;
  if (tier === 2) return 3;
  if (tier === 3) return 4;
  return 5;
}
function computeTotalScore(params) {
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
    profile
  } = params;
  const hist = msHistory.length > 0 ? msHistory.slice(-3) : [kpis.MS];
  const msAvg3 = hist.reduce((a, b) => a + b, 0) / hist.length;
  const weightedKpi = 0.18 * kpis.AI + 0.18 * kpis.AK + 0.18 * kpis.AC + 0.16 * msAvg3 + 0.15 * kpis.OM + 0.15 * kpis.PM;
  const pKampus = Math.round(Math.min(1e3, weightedKpi * 8 + capacityScore * 2));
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
  const uniqueSynCount = Object.values(activeSynergies).filter((c) => c > 0).length;
  const synPts = Math.min(150, uniqueSynCount * 30);
  const comboPts = Math.min(100, uniqueCombosTriggered.length * 25);
  const tierAndBadgePts = Math.min(150, (level - 1) * 20 + totalBadges * 12);
  const pSinerji = Math.round(Math.min(400, synPts + comboPts + tierAndBadgePts));
  let mDenge = 1;
  const effectiveKpis = [kpis.AI, kpis.AK, kpis.AC, msAvg3, kpis.OM, kpis.PM];
  if (effectiveKpis.every((v) => v >= 70)) {
    mDenge = 1.1;
  } else {
    let deficitPts = 0;
    for (const v of effectiveKpis) {
      if (v < 40) deficitPts += 40 - v;
    }
    mDenge = Math.max(0.55, 1 - deficitPts * 5e-3);
  }
  if (cash < 0 || supervision) {
    mDenge = Math.min(mDenge, 0.8);
  }
  if (bankrupt) {
    mDenge = 0;
  }
  const mProfil = profile === "devlet" ? 1.04 : 1;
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
    hasAcademicAndAdmin
  };
}

// src/sim/prng.ts
function hashStringToSeed(input) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0 || 1;
}
function getDailySprintSeed(date = /* @__PURE__ */ new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return hashStringToSeed(`HU-SPRINT-${y}-${m}-${d}`);
}
function mulberry32Next(state) {
  const nextState = state + 1831565813 | 0;
  let t = Math.imul(nextState ^ nextState >>> 15, 1 | nextState);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  const value = ((t ^ t >>> 14) >>> 0) / 4294967296;
  return [nextState >>> 0, value];
}
var SeededRng = class {
  seed;
  state;
  constructor(seed, state) {
    this.seed = seed >>> 0 || 1;
    this.state = state !== void 0 ? state >>> 0 : this.seed;
  }
  next() {
    const [ns, v] = mulberry32Next(this.state);
    this.state = ns;
    return v;
  }
  nextInt(maxExclusive) {
    if (maxExclusive <= 1) return 0;
    return Math.floor(this.next() * maxExclusive);
  }
  nextSigned() {
    return this.next() * 2 - 1;
  }
  pick(arr) {
    if (arr.length === 0) return void 0;
    return arr[this.nextInt(arr.length)];
  }
};

// src/sim/CampusGrowth.ts
var COL_RANGE = [[-8, -5], [-4, -1], [0, 3], [4, 7]];
var ROW_RANGE = [[-8, -3], [-2, 2], [3, 7]];
var LOT_CR = {
  6: [0, 0],
  10: [1, 0],
  4: [2, 0],
  11: [3, 0],
  1: [0, 1],
  0: [1, 1],
  9: [2, 1],
  2: [3, 1],
  8: [0, 2],
  5: [1, 2],
  3: [2, 2],
  7: [3, 2]
};
var LOT_RECTS = Object.keys(LOT_CR).map(Number).sort((a, b) => a - b).map((id) => {
  const [c, r] = LOT_CR[id];
  return { id, x0: COL_RANGE[c][0], x1: COL_RANGE[c][1], z0: ROW_RANGE[r][0], z1: ROW_RANGE[r][1] };
});
function lotIdAtCell(x, z) {
  for (const l of LOT_RECTS) if (x >= l.x0 && x <= l.x1 && z >= l.z0 && z <= l.z1) return l.id;
  return null;
}
var REKTORLUK_LOT = 0;
var AGES = [
  { level: 1, name: "Kurulu\u015F \xC7a\u011F\u0131", newLots: [0, 9, 3, 5], newTypes: ["derslik", "kafe", "avlu"], upgrades: ["2 rol slotu"] },
  { level: 2, name: "Geli\u015Fim \xC7a\u011F\u0131", newLots: [1, 10, 4], newTypes: ["kutuphane", "laboratuvar", "kule"], upgrades: ["3. rol slotu", "\u0130dari bina kart\u0131"] },
  { level: 3, name: "Yerle\u015Fke \xC7a\u011F\u0131", newLots: [6, 8], newTypes: ["yurt"], upgrades: ["4. rol slotu", "Etki \xE7arpan\u0131 artar"] },
  { level: 4, name: "Ara\u015Ft\u0131rma \xC7a\u011F\u0131", newLots: [2, 7], newTypes: ["spor"], upgrades: ["5. rol slotu"] },
  { level: 5, name: "Prestij \xC7a\u011F\u0131", newLots: [11], newTypes: ["amfi"], upgrades: ["T\xFCm ada a\xE7\u0131k", "En y\xFCksek etki \xE7arpan\u0131"] }
];
var AGE_REQUIREMENTS = [
  { to: 2, students: 1300, prestige: 42, buildings: 4, avgKpi: 42 },
  { to: 3, students: 1900, prestige: 50, buildings: 7, avgKpi: 48 },
  { to: 4, students: 2400, prestige: 56, buildings: 10, avgKpi: 55 },
  { to: 5, students: 2800, prestige: 62, buildings: 13, avgKpi: 62 }
];
function lotsForAge(age) {
  const s = /* @__PURE__ */ new Set();
  for (const a of AGES) if (a.level <= age) for (const l of a.newLots) s.add(l);
  return s;
}
function typesForAge(age) {
  const s = /* @__PURE__ */ new Set();
  for (const a of AGES) if (a.level <= age) for (const t of a.newTypes) s.add(t);
  return s;
}
function unlockAgeOfLot(lotId) {
  for (const a of AGES) if (a.newLots.includes(lotId)) return a.level;
  return 5;
}
function unlockAgeOfType(t) {
  for (const a of AGES) if (a.newTypes.includes(t)) return a.level;
  return 1;
}
var TYPE_TR = {
  derslik: "Derslik",
  laboratuvar: "Laboratuvar",
  kutuphane: "K\xFCt\xFCphane",
  yurt: "Yurt",
  kafe: "Kafe / Yemekhane",
  kule: "\u0130dari Bina",
  avlu: "Avlu / Meydan",
  amfi: "Amfi",
  spor: "Spor / Sosyal Tesis"
};
function ageName(level) {
  return AGES.find((a) => a.level === level)?.name ?? "Kurulu\u015F \xC7a\u011F\u0131";
}

// src/sim/Competition.ts
var SPRINT_MAX_TERMS = 10;
var GHOST_STORAGE_KEY = "hu_ghost_best_v1";
var AI_RIVALS = [
  {
    id: "rakip_anadolu_teknik",
    name: "Anadolu Teknik ve Ara\u015Ft\u0131rma \xDCniversitesi",
    shortName: "ATA\xDC",
    profile: "devlet",
    personality: "Ara\u015Ft\u0131rma Kalesi",
    focusKpis: ["AC", "AI"],
    startingTp: 560,
    growthCurve: {
      baseGrowthPerTerm: 62,
      momentumPerTerm: 2.5,
      volatility: 0.06,
      seasonBonus: { guz: 14, bahar: 4, yaz: -8 },
      softCap: 1250,
      ceiling: 1500,
      noiseSalt: 101
    }
  },
  {
    id: "rakip_nova_girisim",
    name: "Nova Giri\u015Fim \xDCniversitesi",
    shortName: "NG\xDC",
    profile: "vakif",
    personality: "H\u0131zl\u0131 Giri\u015Fimci",
    focusKpis: ["MS", "AC"],
    startingTp: 470,
    growthCurve: {
      baseGrowthPerTerm: 92,
      momentumPerTerm: -3.5,
      volatility: 0.2,
      seasonBonus: { guz: 8, bahar: 6, yaz: -22 },
      softCap: 1200,
      ceiling: 1420,
      noiseSalt: 202
    }
  },
  {
    id: "rakip_ege_kiyi",
    name: "Ege K\u0131y\u0131 \xDCniversitesi",
    shortName: "EK\xDC",
    profile: "devlet",
    personality: "\xD6\u011Frenci Dostu",
    focusKpis: ["OM", "PM"],
    startingTp: 500,
    growthCurve: {
      baseGrowthPerTerm: 66,
      momentumPerTerm: 1.5,
      volatility: 0.1,
      seasonBonus: { guz: 2, bahar: 20, yaz: -4 },
      softCap: 1220,
      ceiling: 1450,
      noiseSalt: 303
    }
  },
  {
    id: "rakip_sifa_yasam",
    name: "\u015Eifa Ya\u015Fam Bilimleri \xDCniversitesi",
    shortName: "\u015EYB\xDC",
    profile: "vakif",
    personality: "Sa\u011Fl\u0131k & Ya\u015Fam",
    focusKpis: ["AK", "AC"],
    startingTp: 520,
    growthCurve: {
      baseGrowthPerTerm: 64,
      momentumPerTerm: 2,
      volatility: 0.09,
      seasonBonus: { guz: 6, bahar: 12, yaz: 2 },
      softCap: 1260,
      ceiling: 1500,
      noiseSalt: 404
    }
  },
  {
    id: "rakip_toros_bolge",
    name: "Toros B\xF6lge Kalk\u0131nma \xDCniversitesi",
    shortName: "TBK\xDC",
    profile: "devlet",
    personality: "B\xF6lgesel & K\xFCresel",
    focusKpis: ["AI", "MS"],
    startingTp: 450,
    growthCurve: {
      baseGrowthPerTerm: 48,
      momentumPerTerm: 6,
      volatility: 0.12,
      seasonBonus: { guz: 10, bahar: 6, yaz: 4 },
      softCap: 1240,
      ceiling: 1480,
      noiseSalt: 505
    }
  }
];
var SPRINT_PRESETS = [
  { id: "dengeli", title: "Dengeli Kamp\xFCs", seedCode: "DENGELI-2026", seed: hashStringToSeed("DENGELI-2026"), scenario: "tarihi", profile: "devlet" },
  { id: "arastirma", title: "Ara\u015Ft\u0131rma At\u0131l\u0131m\u0131", seedCode: "ARGE-2026", seed: hashStringToSeed("ARGE-2026"), scenario: "yeniKurulan", profile: "devlet" },
  { id: "ogrenci", title: "\xD6\u011Frenci Dostu K\u0131y\u0131", seedCode: "KIYI-2026", seed: hashStringToSeed("KIYI-2026"), scenario: "denizKenari", profile: "vakif" }
];
function seasonAtTick(tick) {
  const order = ["guz", "bahar", "yaz"];
  return order[Math.max(0, tick - 1) % 3];
}
function computeRivalTpAtTick(rival, seed, tick) {
  const g = rival.growthCurve;
  const rng = new SeededRng((seed ^ g.noiseSalt) >>> 0);
  let tp = rival.startingTp;
  const steps = Math.max(0, Math.min(200, tick - 1));
  for (let t = 1; t <= steps; t++) {
    const season = seasonAtTick(t);
    const u = rng.nextSigned();
    const soft = tp > g.softCap ? Math.max(0.2, 1 - (tp - g.softCap) / Math.max(1, g.ceiling - g.softCap)) : 1;
    const rawGain = (g.baseGrowthPerTerm + g.momentumPerTerm * (t - 1) + g.seasonBonus[season]) * (1 + u * g.volatility) * soft;
    tp = Math.min(g.ceiling, Math.max(200, tp + rawGain));
  }
  return Math.round(tp);
}
function computeSprintMedal(tp) {
  if (tp >= 1320) return { tier: "platinum", label: "Platin Senato", emoji: "\u{1F48E}" };
  if (tp >= 1160) return { tier: "gold", label: "Alt\u0131n Kamp\xFCs", emoji: "\u{1F947}" };
  if (tp >= 960) return { tier: "silver", label: "G\xFCm\xFC\u015F Fak\xFClte", emoji: "\u{1F948}" };
  if (tp >= 760) return { tier: "bronze", label: "Bronz Kamp\xFCs", emoji: "\u{1F949}" };
  return { tier: "none", label: "Kat\u0131l\u0131m", emoji: "\u{1F393}" };
}
function getFallbackGhostKpis(tick) {
  const progress = Math.min(1, Math.max(0, (tick - 1) / 9));
  const bump = Math.round(progress * 26);
  return {
    MS: Math.min(90, 58 + bump),
    AI: Math.min(90, 44 + bump),
    AK: Math.min(90, 48 + bump),
    AC: Math.min(90, 36 + bump),
    OM: Math.min(90, 56 + Math.round(bump * 0.9)),
    PM: Math.min(90, 55 + Math.round(bump * 0.85))
  };
}
function loadGhostStore() {
  try {
    const raw = localStorage.getItem(GHOST_STORAGE_KEY);
    if (!raw || raw.length > 32768) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const out = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (k === "__proto__" || k === "constructor" || k === "prototype") continue;
      if (!/^\d{1,3}$/.test(k) || !v || typeof v !== "object") continue;
      const obj = v;
      const tp = typeof obj.tp === "number" && Number.isFinite(obj.tp) ? Math.max(0, Math.min(5e3, Math.round(obj.tp))) : 0;
      const kpisObj = obj.kpis;
      if (!kpisObj || typeof kpisObj !== "object") continue;
      const clampKpi = (val, fb) => typeof val === "number" && Number.isFinite(val) ? Math.max(0, Math.min(100, Math.round(val))) : fb;
      out[k] = {
        tp,
        kpis: {
          MS: clampKpi(kpisObj.MS, 55),
          AI: clampKpi(kpisObj.AI, 45),
          AK: clampKpi(kpisObj.AK, 45),
          AC: clampKpi(kpisObj.AC, 35),
          OM: clampKpi(kpisObj.OM, 55),
          PM: clampKpi(kpisObj.PM, 55)
        }
      };
    }
    return out;
  } catch {
    return {};
  }
}
function saveGhostStore(store) {
  try {
    localStorage.setItem(GHOST_STORAGE_KEY, JSON.stringify(store));
  } catch {
  }
}
function sanitizeLabel(input, fallback, maxLen) {
  if (typeof input !== "string") return fallback;
  const cleaned = input.replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, maxLen);
  return cleaned || fallback;
}
var MAX_CHALLENGE_HASH_LEN = 1024;
function encodeChallengeHash(payload) {
  const safe = {
    v: 1,
    seed: payload.seed >>> 0 || 1,
    scenario: Object.prototype.hasOwnProperty.call(SCENARIO_DEFS, payload.scenario) ? payload.scenario : "tarihi",
    profile: payload.profile === "vakif" ? "vakif" : "devlet",
    challengerName: sanitizeLabel(payload.challengerName, "Kadir", 40),
    challengerUni: sanitizeLabel(payload.challengerUni, "Ege Bilim \xDCniversitesi", 50),
    targetTp: Number.isFinite(payload.targetTp) ? Math.max(0, Math.min(5e3, Math.round(payload.targetTp))) : 800,
    mode: "sprint",
    ...payload.gv === 2 ? { gv: 2 } : {}
  };
  const bytes = new TextEncoder().encode(JSON.stringify(safe));
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function decodeChallengeHash(b64url) {
  try {
    if (typeof b64url !== "string" || b64url.length === 0 || b64url.length > MAX_CHALLENGE_HASH_LEN) return null;
    if (!/^[A-Za-z0-9_-]+$/.test(b64url)) return null;
    const b64 = b64url.replace(/-/g, "+").replace(/_/g, "/");
    const bin = atob(b64);
    if (bin.length > 1024) return null;
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const parsed = JSON.parse(new TextDecoder().decode(bytes));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    const o = parsed;
    if (o.v !== 1) return null;
    const rawSeed = typeof o.seed === "number" && Number.isFinite(o.seed) ? o.seed >>> 0 : 0;
    if (!rawSeed) return null;
    const scenario = typeof o.scenario === "string" && Object.prototype.hasOwnProperty.call(SCENARIO_DEFS, o.scenario) ? o.scenario : "tarihi";
    const profile = o.profile === "vakif" ? "vakif" : "devlet";
    const targetTp = typeof o.targetTp === "number" && Number.isFinite(o.targetTp) ? Math.max(0, Math.min(5e3, Math.round(o.targetTp))) : 800;
    return {
      v: 1,
      seed: rawSeed,
      scenario,
      profile,
      challengerName: sanitizeLabel(o.challengerName, "Rakip", 40),
      challengerUni: sanitizeLabel(o.challengerUni, "Rakip \xDCniversite", 50),
      targetTp,
      mode: "sprint",
      ...o.gv === 2 ? { gv: 2 } : {}
    };
  } catch {
    return null;
  }
}

// src/sim/SwipeDeck.ts
var approve = (label, effects, buildId) => ({ label, stamp: "\u2713 " + label.toLocaleUpperCase("tr-TR"), effects, buildId });
var decline = (label, effects) => ({ label, stamp: "\u2715 " + label.toLocaleUpperCase("tr-TR"), effects });
var SWIPE_DECK = [
  // ---------------- Kampüs İnşa Teklifleri ----------------
  {
    id: "b_kutuphane",
    category: "insa",
    emoji: "\u{1F4DA}",
    speaker: "K\xFCt\xFCphane Daire Ba\u015Fkan\u0131",
    title: "Yeni Merkez K\xFCt\xFCphane",
    prompt: "\xD6\u011Frenciler sessiz \xE7al\u0131\u015Fma alan\u0131 ve 7/24 a\xE7\u0131k bir merkez k\xFCt\xFCphane istiyor. \u0130n\u015Fa edelim mi?",
    left: decline("\u015Eimdilik ertele", { satisfaction: -3 }),
    right: approve("K\xFCt\xFCphaneyi kur", { academic: 6, satisfaction: 3 }, "kutuphane")
  },
  {
    id: "b_kafe",
    category: "insa",
    emoji: "\u2615",
    speaker: "\xD6\u011Frenci Konseyi",
    title: "Kamp\xFCs Kafesi",
    prompt: "Ders aralar\u0131nda oturulacak uygun fiyatl\u0131 bir kafe / yemekhane a\xE7\u0131ls\u0131n m\u0131?",
    left: decline("Gerek yok", { satisfaction: -2 }),
    right: approve("Kafeyi a\xE7", { satisfaction: 6, budget: 1 }, "kafe")
  },
  {
    id: "b_lab",
    category: "insa",
    emoji: "\u{1F9EA}",
    speaker: "Ara\u015Ft\u0131rma Dekanl\u0131\u011F\u0131",
    title: "Ara\u015Ft\u0131rma Laboratuvar\u0131",
    prompt: "Yeni projeler i\xE7in modern bir ara\u015Ft\u0131rma laboratuvar\u0131 kurma teklifi geldi.",
    left: decline("Beklet", { research: -2 }),
    right: approve("Laboratuvar\u0131 kur", { academic: 4, reputation: 4 }, "laboratuvar")
  },
  {
    id: "b_yurt",
    category: "insa",
    emoji: "\u{1F6CF}\uFE0F",
    speaker: "Sa\u011Fl\u0131k, K\xFClt\xFCr ve Spor",
    title: "\xD6\u011Frenci Yurdu",
    prompt: "\u015Eehir d\u0131\u015F\u0131ndan gelen \xF6\u011Frenciler i\xE7in kamp\xFCs i\xE7i yurt talebi art\u0131yor.",
    left: decline("\xD6zel yurtlara b\u0131rak", { satisfaction: -3, reputation: -1 }),
    right: approve("Yurdu in\u015Fa et", { satisfaction: 7 }, "yurt")
  },
  {
    id: "b_derslik",
    category: "insa",
    emoji: "\u{1F3EB}",
    speaker: "\xD6\u011Frenci \u0130\u015Fleri",
    title: "Yeni Derslik Blo\u011Fu",
    prompt: "Artan kontenjan nedeniyle derslikler dolup ta\u015F\u0131yor. Yeni blok yap\u0131ls\u0131n m\u0131?",
    left: decline("S\u0131k\u0131\u015F\u0131k devam", { academic: -3, satisfaction: -2 }),
    right: approve("Derslik blo\u011Fu yap", { academic: 5 }, "derslik")
  },
  {
    id: "b_spor",
    category: "insa",
    emoji: "\u26BD",
    speaker: "Spor Kul\xFCpleri Birli\u011Fi",
    title: "Spor ve Sosyal Tesis",
    prompt: "Kul\xFCpler kapal\u0131 spor salonu ve sosyal tesis i\xE7in imza toplad\u0131.",
    left: decline("Reddet", { satisfaction: -4 }),
    right: approve("Tesisi kur", { satisfaction: 6, reputation: 2 }, "spor")
  },
  {
    id: "b_amfi",
    category: "insa",
    emoji: "\u{1F3AD}",
    speaker: "K\xFClt\xFCr Sanat Kul\xFCb\xFC",
    title: "A\xE7\u0131k Hava Amfisi",
    prompt: "Konser, s\xF6yle\u015Fi ve mezuniyetler i\xE7in bir amfi yap\u0131lmas\u0131 \xF6neriliyor.",
    left: decline("Salon kirala", { budget: -2, satisfaction: 1 }),
    right: approve("Amfiyi yap", { satisfaction: 4, reputation: 3 }, "amfi")
  },
  {
    id: "b_avlu",
    category: "insa",
    emoji: "\u{1F333}",
    speaker: "Peyzaj Ekibi",
    title: "Kamp\xFCs Avlusu ve Meydan",
    prompt: "Binalar aras\u0131na ye\u015Fil bir avlu / bulu\u015Fma meydan\u0131 kazand\u0131ral\u0131m m\u0131?",
    left: decline("Otopark yap", { budget: 2, satisfaction: -2 }),
    right: approve("Avluyu d\xFCzenle", { satisfaction: 5 }, "avlu")
  },
  {
    id: "b_kule",
    category: "insa",
    emoji: "\u{1F570}\uFE0F",
    speaker: "Genel Sekreterlik",
    title: "Saat Kulesi ve \u0130dari Bina",
    prompt: "Kamp\xFCs\xFCn simgesi olacak saat kulesi ve idari bina i\xE7in proje haz\u0131r.",
    left: decline("Vazge\xE7", {}),
    right: approve("Rekt\xF6rl\xFC\u011F\xFC g\xFC\xE7lendir", { reputation: 6, academic: 1 }, "kule")
  },
  // ---------------- Akademik & Araştırma ----------------
  {
    id: "a_tubitak",
    category: "akademik",
    emoji: "\u{1F52C}",
    speaker: "Profes\xF6rler Kurulu",
    title: "T\xDCB\u0130TAK Proje \xC7a\u011Fr\u0131s\u0131",
    prompt: "B\xFCy\xFCk bir T\xDCB\u0130TAK \xE7a\u011Fr\u0131s\u0131na ba\u015Fvurmak i\xE7in e\u015F finansman gerekiyor.",
    left: decline("Bu y\u0131l ba\u015Fvurma", { research: -2 }),
    right: approve("E\u015F finansman ay\u0131r", { budget: -6, research: 7, reputation: 3 })
  },
  {
    id: "a_degisim",
    category: "akademik",
    emoji: "\u{1F30D}",
    speaker: "Uluslararas\u0131 \u0130li\u015Fkiler",
    title: "Uluslararas\u0131 De\u011Fi\u015Fim",
    prompt: "Avrupa'daki \xFC\xE7 \xFCniversiteyle Erasmus benzeri de\u011Fi\u015Fim anla\u015Fmas\u0131 teklif edildi.",
    left: decline("Ertele", { reputation: -2 }),
    right: approve("Anla\u015Fmay\u0131 imzala", { budget: -4, reputation: 5, satisfaction: 3 })
  },
  {
    id: "a_yz",
    category: "akademik",
    emoji: "\u{1F916}",
    speaker: "Bilgisayar B\xF6l\xFCm\xFC",
    title: "Yapay Zek\xE2 Laboratuvar\u0131",
    prompt: "\xD6\u011Frenciler ve akademisyenler i\xE7in GPU'lu bir yapay zek\xE2 laboratuvar\u0131 isteniyor.",
    left: decline("Bulut kredisi al", { budget: -3, research: 2 }),
    right: approve("Lab\u0131 kur", { academic: 3, research: 5 }, "laboratuvar")
  },
  {
    id: "a_acikders",
    category: "akademik",
    emoji: "\u{1F9D1}\u200D\u{1F3EB}",
    speaker: "Uzaktan E\u011Fitim Merkezi",
    title: "A\xE7\u0131k Ders Ar\u015Fivi",
    prompt: "Ders kay\u0131tlar\u0131n\u0131 herkese a\xE7\u0131k bir ar\u015Fivde yay\u0131nlayal\u0131m m\u0131?",
    left: decline("Kapal\u0131 tut", { reputation: -1 }),
    right: approve("Ar\u015Fivi a\xE7", { budget: -2, reputation: 4, academic: 2 })
  },
  {
    id: "a_doktora",
    category: "akademik",
    emoji: "\u{1F393}",
    speaker: "Lisans\xFCst\xFC Enstit\xFC",
    title: "Doktora Burs Program\u0131",
    prompt: "Nitelikli doktora \xF6\u011Frencisi \xE7ekmek i\xE7in burs program\u0131 ba\u015Flat\u0131ls\u0131n m\u0131?",
    left: decline("B\xFCt\xE7eyi koru", { research: -1 }),
    right: approve("Burslar\u0131 ba\u015Flat", { budget: -7, research: 6, reputation: 2 })
  },
  {
    id: "a_yayin",
    category: "akademik",
    emoji: "\u{1F4F0}",
    speaker: "Yay\u0131n Komisyonu",
    title: "Yay\u0131n Te\u015Fviki",
    prompt: "Uluslararas\u0131 indeksli yay\u0131n yapan akademisyenlere te\u015Fvik verilsin mi?",
    left: decline("Verme", { reputation: -2 }),
    right: approve("Te\u015Fvik ver", { budget: -4, reputation: 5, research: 2 })
  },
  // ---------------- Öğrenci Yaşamı & Kulüpler ----------------
  {
    id: "o_senlik",
    category: "ogrenci",
    emoji: "\u{1F389}",
    speaker: "\xD6\u011Frenci Konseyi",
    title: "Bahar \u015Eenli\u011Fi",
    prompt: "Bu y\u0131l kamp\xFCste b\xFCy\xFCk bir bahar \u015Fenli\u011Fi d\xFCzenlemek istiyoruz!",
    left: decline("B\xFCt\xE7e yok", { satisfaction: -5 }),
    right: approve("\u015Eenli\u011Fi destekle", { budget: -5, satisfaction: 8, reputation: 1 })
  },
  {
    id: "o_724",
    category: "ogrenci",
    emoji: "\u{1F319}",
    speaker: "K\xFCt\xFCphane Personeli",
    title: "7/24 A\xE7\u0131k K\xFCt\xFCphane",
    prompt: "S\u0131nav d\xF6neminde k\xFCt\xFCphane gece boyunca a\xE7\u0131k kals\u0131n m\u0131? Ek personel gerekir.",
    left: decline("Normal saatler", { satisfaction: -2 }),
    right: approve("Gece a\xE7\u0131k tut", { budget: -3, satisfaction: 4, academic: 3 })
  },
  {
    id: "o_ring",
    category: "ogrenci",
    emoji: "\u{1F68C}",
    speaker: "Kamp\xFCs Ula\u015F\u0131m Birimi",
    title: "Ring Otob\xFCsleri",
    prompt: "Yurtlar ve fak\xFClteler aras\u0131nda \xFCcretsiz ring seferleri ba\u015Flat\u0131ls\u0131n m\u0131?",
    left: decline("Gerek yok", { satisfaction: -3 }),
    right: approve("Ringleri ba\u015Flat", { budget: -4, satisfaction: 5 })
  },
  {
    id: "o_menu",
    category: "ogrenci",
    emoji: "\u{1F37D}\uFE0F",
    speaker: "Yemekhane Komisyonu",
    title: "Yemekhane Men\xFCs\xFC",
    prompt: "\xD6\u011Frenciler yemekhane men\xFCs\xFCn\xFCn iyile\u015Ftirilmesini ve fiyatlar\u0131n sabitlenmesini istiyor.",
    left: decline("Fiyat\u0131 art\u0131r", { budget: 4, satisfaction: -5 }),
    right: approve("Men\xFCy\xFC iyile\u015Ftir", { budget: -4, satisfaction: 6 })
  },
  {
    id: "o_robotik",
    category: "ogrenci",
    emoji: "\u{1F579}\uFE0F",
    speaker: "Robotik ve E-Spor Kul\xFCb\xFC",
    title: "Robotik & E-Spor Kul\xFCb\xFC",
    prompt: "Yar\u0131\u015Fmalara kat\u0131lmak i\xE7in kul\xFCbe ekipman ve sponsorluk deste\u011Fi isteniyor.",
    left: decline("Destekleme", { satisfaction: -2, reputation: -1 }),
    right: approve("Destekle", { budget: -3, satisfaction: 4, reputation: 3 })
  },
  {
    id: "o_psikoloji",
    category: "ogrenci",
    emoji: "\u{1F9E0}",
    speaker: "Psikolojik Dan\u0131\u015Fmanl\u0131k",
    title: "Dan\u0131\u015Fmanl\u0131k Merkezi",
    prompt: "\xD6\u011Frencilere \xFCcretsiz psikolojik dan\u0131\u015Fmanl\u0131k i\xE7in ek kadro talep ediliyor.",
    left: decline("Mevcut kadro yeter", { satisfaction: -3 }),
    right: approve("Kadro ekle", { budget: -3, satisfaction: 5 })
  },
  // ---------------- Bütçe, Senato & Krizler ----------------
  {
    id: "k_sponsor",
    category: "butce",
    emoji: "\u{1F91D}",
    speaker: "Strateji Daire Ba\u015Fkan\u0131",
    title: "Sponsorluk Anla\u015Fmas\u0131",
    prompt: "Bir teknoloji \u015Firketi kamp\xFCse sponsor olmak istiyor; kar\u015F\u0131l\u0131\u011F\u0131nda bina isim hakk\u0131 talep ediyor.",
    left: decline("Ba\u011F\u0131ms\u0131z kal", { reputation: 2 }),
    right: approve("Sponsorlu\u011Fu kabul et", { budget: 14, reputation: -2 })
  },
  {
    id: "k_burs",
    category: "butce",
    emoji: "\u{1F393}",
    speaker: "Senato",
    title: "Burs ve \xDCcret Dengesi",
    prompt: "Senato, burs say\u0131s\u0131n\u0131 art\u0131rmak i\xE7in b\xFCt\xE7eden pay ayr\u0131lmas\u0131n\u0131 g\xF6r\xFC\u015F\xFCyor.",
    left: decline("Burslar\u0131 sabit tut", { satisfaction: -2, budget: 2 }),
    right: approve("Burslar\u0131 art\u0131r", { budget: -6, satisfaction: 5, reputation: 2 })
  },
  {
    id: "k_enerji",
    category: "butce",
    emoji: "\u{1F4A1}",
    speaker: "Yap\u0131 \u0130\u015Fleri",
    title: "Enerji Tasarrufu",
    prompt: "LED ayd\u0131nlatma ve g\xFCne\u015F panellerine yat\u0131r\u0131m yaparak enerji giderlerini d\xFC\u015F\xFCrelim mi?",
    left: decline("Sonraya b\u0131rak", { budget: -2 }),
    right: approve("Yat\u0131r\u0131m yap", { budget: -5, reputation: 3 })
  },
  {
    id: "k_yagmur",
    category: "butce",
    emoji: "\u{1F327}\uFE0F",
    speaker: "Yap\u0131 \u0130\u015Fleri",
    title: "Ya\u011Fmur Altyap\u0131s\u0131",
    prompt: "Yo\u011Fun ya\u011F\u0131\u015Flarda kamp\xFCs yollar\u0131 su alt\u0131nda kal\u0131yor. Drenaj yenilensin mi?",
    left: decline("Riski al", { satisfaction: -3, academic: -1 }),
    right: approve("Drenaj\u0131 yenile", { budget: -5, satisfaction: 3 })
  },
  {
    id: "k_yok",
    category: "butce",
    emoji: "\u{1F4CB}",
    speaker: "Akreditasyon Kurulu",
    title: "Y\xD6K Akreditasyon Ziyareti",
    prompt: "Akreditasyon heyeti gelecek ay kamp\xFCste olacak. Haz\u0131rl\u0131k i\xE7in ek kaynak ay\u0131ral\u0131m m\u0131?",
    left: decline("Mevcut h\xE2liyle gir", { academic: -4 }),
    right: approve("Haz\u0131rl\u0131\u011Fa yat\u0131r\u0131m yap", { budget: -5, academic: 7 })
  },
  {
    id: "k_personel",
    category: "butce",
    emoji: "\u{1F469}\u200D\u{1F3EB}",
    speaker: "Personel Daire Ba\u015Fkanl\u0131\u011F\u0131",
    title: "Akademik Kadro Talebi",
    prompt: "B\xF6l\xFCmler ders y\xFCk\xFC i\xE7in yeni \xF6\u011Fretim \xFCyesi kadrosu istiyor.",
    left: decline("Kadroyu dondur", { academic: -3 }),
    right: approve("Kadro a\xE7", { budget: -6, academic: 4, reputation: 2 })
  },
  {
    id: "k_mezun",
    category: "butce",
    emoji: "\u{1F397}\uFE0F",
    speaker: "Mezunlar Derne\u011Fi",
    title: "Mezun Ba\u011F\u0131\u015F Kampanyas\u0131",
    prompt: "Mezunlar derne\u011Fi kamp\xFCs i\xE7in ba\u011F\u0131\u015F kampanyas\u0131 ba\u015Flatmay\u0131 \xF6neriyor.",
    left: decline("Gerek yok", {}),
    right: approve("Kampanyay\u0131 ba\u015Flat", { budget: 9, reputation: 1 })
  },
  // ---------------- Çeşitlilik destesi ----------------
  {
    id: "s_kedi",
    category: "ogrenci",
    emoji: "\u{1F408}",
    speaker: "Veterinerlik Kul\xFCb\xFC",
    title: "Kamp\xFCs Kedileri",
    prompt: "Kamp\xFCs kedileri i\xE7in bar\u0131nak ve k\u0131s\u0131rla\u015Ft\u0131rma program\u0131 ba\u015Flat\u0131ls\u0131n m\u0131?",
    left: decline("Kul\xFCbe b\u0131rak", { satisfaction: 1 }),
    right: approve("Program\u0131 ba\u015Flat", { budget: -2, satisfaction: 3, reputation: 1 })
  },
  {
    id: "s_maskot",
    category: "ogrenci",
    emoji: "\u{1F54A}\uFE0F",
    speaker: "\xD6\u011Frenci Konseyi",
    title: "Kamp\xFCs Maskotu",
    prompt: "Mart\u0131, zeytin a\u011Fac\u0131 ve robot aras\u0131ndan maskot se\xE7imi i\xE7in oylama yap\u0131l\u0131yor. Sonucu tan\u0131yal\u0131m m\u0131?",
    left: decline("Ertele", { satisfaction: -2 }),
    right: approve("Maskotu sahneye \xE7\u0131kar", { budget: -1.5, satisfaction: 4, reputation: 1 })
  },
  {
    id: "s_radyo",
    category: "ogrenci",
    emoji: "\u{1F4FB}",
    speaker: "\u0130leti\u015Fim Toplulu\u011Fu",
    title: "Kamp\xFCs Radyosu",
    prompt: "Eski g\xFCvenlik kul\xFCbesi radyo st\xFCdyosuna \xE7evrilsin mi?",
    left: decline("\u0130zin verme", { satisfaction: -2 }),
    right: approve("St\xFCdyoyu kur", { budget: -2.5, satisfaction: 4, reputation: 2 })
  },
  {
    id: "s_siber",
    category: "butce",
    emoji: "\u{1F6E1}\uFE0F",
    speaker: "Bilgi \u0130\u015Flem",
    title: "Oltalama Sald\u0131r\u0131s\u0131",
    prompt: "Sahte burs e-postalar\u0131yla onlarca hesap ele ge\xE7irildi. D\u0131\u015F g\xFCvenlik deste\u011Fi alal\u0131m m\u0131?",
    left: decline("\u0130\xE7eriden \xE7\xF6z", { academic: -1 }),
    right: approve("Uzman deste\u011Fi al", { budget: -6, academic: 3, reputation: 1 })
  },
  {
    id: "s_afet",
    category: "butce",
    emoji: "\u{1F6A8}",
    speaker: "Yap\u0131 \u0130\u015Fleri",
    title: "Afet Tatbikat\u0131",
    prompt: "AFAD g\xFCncel toplanma plan\u0131 ve tatbikat istiyor. Tam \xF6l\xE7ekli tatbikat yapal\u0131m m\u0131?",
    left: decline("Sadece belgeleri g\xFCncelle", { academic: 1 }),
    right: approve("Tatbikat yap", { budget: -3, academic: 3, satisfaction: 1 })
  },
  {
    id: "s_arkeoloji",
    category: "insa",
    emoji: "\u{1F3FA}",
    speaker: "Tarih B\xF6l\xFCm\xFC",
    title: "Kaz\u0131da Kal\u0131nt\u0131",
    prompt: "Temel kaz\u0131s\u0131nda antik ta\u015F duvarlar \xE7\u0131kt\u0131. Alan\u0131 a\xE7\u0131k hava sergisine \xE7evirelim mi?",
    left: decline("\u0130n\u015Faat\u0131 s\xFCrd\xFCr", { reputation: -2 }),
    right: approve("A\xE7\u0131k hava sergisi", { budget: -5, reputation: 4, research: 2 })
  },
  {
    id: "s_vegan",
    category: "ogrenci",
    emoji: "\u{1F957}",
    speaker: "Yemekhane Komisyonu",
    title: "Vegan Men\xFC",
    prompt: "\xD6\u011Frenciler her g\xFCn bir vegan se\xE7enek istiyor. Ekleyelim mi?",
    left: decline("Gerek yok", { satisfaction: -2, budget: 1 }),
    right: approve("Vegan se\xE7enek ekle", { budget: -2, satisfaction: 3 })
  },
  {
    id: "s_cocuk",
    category: "akademik",
    emoji: "\u{1F9D2}",
    speaker: "S\xFCrekli E\u011Fitim Merkezi",
    title: "\xC7ocuk \xDCniversitesi",
    prompt: "Yaz tatilinde \xE7ocuklar i\xE7in bilim at\xF6lyeleri d\xFCzenleyelim mi?",
    left: decline("Bu yaz olmaz", { reputation: -1 }),
    right: approve("D\xFCzenle", { budget: -3, reputation: 3, satisfaction: 2 })
  },
  {
    id: "s_acikders",
    category: "akademik",
    emoji: "\u{1F4D6}",
    speaker: "K\xFCt\xFCphane",
    title: "A\xE7\u0131k Ders Notlar\u0131",
    prompt: "Pahal\u0131 ders kitaplar\u0131 yerine hocalar\u0131n a\xE7\u0131k ders notlar\u0131 te\u015Fvik edilsin mi?",
    left: decline("Ek kitap kopyas\u0131 al", { budget: -2, satisfaction: 2 }),
    right: approve("A\xE7\u0131k notlar\u0131 te\u015Fvik et", { budget: -3, academic: 3, satisfaction: 3 })
  },
  {
    id: "s_doner",
    category: "butce",
    emoji: "\u{1F9FE}",
    speaker: "D\xF6ner Sermaye",
    title: "Dan\u0131\u015Fmanl\u0131k Geliri",
    prompt: "\u015Eehirdeki kurumlar \xFCcretli dan\u0131\u015Fmanl\u0131k istiyor. Kabul edelim mi?",
    left: decline("Ders y\xFCk\xFCn\xFC koru", { reputation: 0 }),
    right: approve("Dan\u0131\u015Fmanl\u0131\u011F\u0131 kabul et", { budget: 6, research: 2 })
  },
  {
    id: "s_engelsiz",
    category: "insa",
    emoji: "\u267F",
    speaker: "Eri\u015Filebilirlik Komisyonu",
    title: "Engelsiz Kamp\xFCs",
    prompt: "\u0130ki binaya asans\xF6r ve otomatik kap\u0131 yap\u0131ls\u0131n m\u0131?",
    left: decline("K\xFC\xE7\xFCk d\xFCzenleme", { budget: -1.5, satisfaction: 1 }),
    right: approve("Eksikleri gider", { budget: -8, satisfaction: 3, academic: 3, reputation: 2 })
  },
  {
    id: "s_pilav",
    category: "ogrenci",
    emoji: "\u{1F35A}",
    speaker: "Mezunlar Derne\u011Fi",
    title: "Mezunlar Pilav G\xFCn\xFC",
    prompt: "Geleneksel mezunlar bulu\u015Fmas\u0131 kamp\xFCste yap\u0131ls\u0131n m\u0131?",
    left: decline("Bu y\u0131l yapma", { reputation: -1 }),
    right: approve("Pilav g\xFCn\xFC d\xFCzenle", { budget: -1.5, reputation: 2, satisfaction: 2 })
  },
  // ---------------- Rescue ----------------
  {
    id: "r_acil",
    category: "butce",
    emoji: "\u{1F6DF}",
    speaker: "Mali \u0130\u015Fler",
    title: "Acil B\xFCt\xE7e Deste\u011Fi",
    prompt: "Kasa kritik seviyede! Mezun ba\u011F\u0131\u015F\xE7\u0131lar\u0131 acil destek i\xE7in haz\u0131r bekliyor.",
    left: decline("Kemeri s\u0131k", { budget: 4, satisfaction: -3 }),
    right: approve("Acil deste\u011Fi al", { budget: 22, reputation: -2 }),
    rescue: true
  }
];

// src/sim/SimulationEngine.ts
var GRID_MIN = -8;
var GRID_MAX = 7;
var ROLE_META = {
  rektor: { accent: "#2c5f8a", cameraTier: 1, shortLabel: "Rekt\xF6r", emoji: "\u{1F393}" },
  dekan: { accent: "#7b4b94", cameraTier: 2, shortLabel: "Dekan", emoji: "\u{1F3DB}\uFE0F" },
  bolum: { accent: "#4a7c59", cameraTier: 2, shortLabel: "B\xF6l\xFCm B\u015Fk.", emoji: "\u{1F4DA}" },
  profesor: { accent: "#b85d3b", cameraTier: 3, shortLabel: "Profes\xF6r", emoji: "\u{1F52C}" },
  ogrenci: { accent: "#d97706", cameraTier: 3, shortLabel: "\xD6\u011Frenci", emoji: "\u{1F392}" },
  genelsekreter: { accent: "#3b526b", cameraTier: 2, shortLabel: "Genel Sek.", emoji: "\u{1F4CB}" },
  oidb: { accent: "#0f766e", cameraTier: 2, shortLabel: "\xD6\u0130DB", emoji: "\u{1F5C2}\uFE0F" },
  sks: { accent: "#c2415c", cameraTier: 2, shortLabel: "SKS", emoji: "\u2615" },
  strateji: { accent: "#4d6b3c", cameraTier: 2, shortLabel: "Strateji", emoji: "\u{1F4CA}" },
  yapi: { accent: "#8c5a2b", cameraTier: 2, shortLabel: "Yap\u0131 \u0130\u015Fleri", emoji: "\u{1F3D7}\uFE0F" }
};
var STORAGE_KEY = "hayalindeki_universite_save_v1";
var CHALLENGE_STORAGE_KEY = "hayalindeki_universite_challenge_v1";
var ALL_EVENTS = events_default.events;
var MAX_HASH_LEN = 4096;
var MAX_DECOMPRESSED_BYTES = 65536;
var MAX_BUILDINGS = 200;
var VALID_ROLE_IDS = new Set(ROLE_CONFIGS.map((r) => r.id));
var VALID_COMBO_IDS = new Set(COMBO_DEFS.map((c) => c.id));
var VALID_SYNERGY_IDS = new Set(SYNERGY_RULES.map((r) => r.id));
var VALID_QUIZ_IDS = new Set(ENCYCLOPEDIA_QUIZ.map((q) => q.id));
var VALID_GARDEN_IDS = new Set(GARDEN_MILESTONES.map((g) => g.id));
var FORBIDDEN_KEYS = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
function isSafeKey(k) {
  return typeof k === "string" && k.length > 0 && k.length <= 64 && !FORBIDDEN_KEYS.has(k);
}
function safeStr(val, fallback, maxLen) {
  if (typeof val !== "string") return fallback;
  const cleaned = val.replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, maxLen);
  return cleaned || fallback;
}
function safeNum(val, fallback, min, max) {
  if (typeof val !== "number" || !Number.isFinite(val)) return fallback;
  return clamp(val, min, max);
}
function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}
var SimulationEngine = class _SimulationEngine {
  state;
  playerName = "Kadir";
  universityName;
  scenario = "tarihi";
  activeRoleSlots = ["rektor", "dekan"];
  roleAP = { rektor: 2, dekan: 2 };
  apSpentByRole = {};
  characterProgress = {};
  termRolesActed = /* @__PURE__ */ new Set();
  termCombosTriggered = /* @__PURE__ */ new Set();
  termComboLevel = {};
  seed = getDailySprintSeed();
  rng = new SeededRng(this.seed);
  uidCounter = 1;
  mode = "free";
  sprintFinished = false;
  pendingSprintFinish = null;
  activeChallenge = null;
  sessionOrigin = "own";
  visitingChampionName = null;
  ownCampusBackup = null;
  previousSessionOrigin = "own";
  actionLog = [];
  /** True while ReplayVerifier replays a log, so replayed actions are not recorded again. */
  replaying = false;
  replayingSwipe = false;
  ghostStore = loadGhostStore();
  lastPlayerRank = 6;
  combosTriggered = /* @__PURE__ */ new Set();
  nextBuildDiscount = 0;
  msHistory = [60];
  actionRepeatCounts = {};
  scoreBreakdown = {
    totalScore: 0,
    pKampus: 0,
    pKadro: 0,
    pSinerji: 0,
    mDenge: 1,
    mProfil: 1.04,
    msAvg3: 60,
    disqualified: false,
    hasAcademicAndAdmin: false
  };
  buildings = [];
  synergyInstances = [];
  discoveredSynergies = /* @__PURE__ */ new Set();
  lastTermSummary = { revenue: 0, expense: 0, net: 0, ratio: 23.1, load: 0.85 };
  currentEvent = null;
  roleDialogueNodeId = null;
  roleActionCooldowns = {};
  celebrationCooldowns = { graduation: 0, festival: 0 };
  lastInvestmentTick = 1;
  deepDeficitTerms = 0;
  bankrupt = false;
  delayedQueue = [];
  usedEventCooldowns = {};
  eventRulesVersion = EVENT_RULES_V2;
  eventShows = [];
  eventDecisions = [];
  followUpQueue = [];
  shownThisTerm = /* @__PURE__ */ new Set();
  roleEventsThisTerm = 0;
  bigShownYear = /* @__PURE__ */ new Set();
  lastBigCampusEvent = null;
  chanceCache = {};
  eventRng = new SeededRng(this.seed ^ 1374517777);
  pendingSwipeCardId = null;
  swipeShownThisTerm = /* @__PURE__ */ new Set();
  swipeLastCategories = [];
  undoStack = [];
  redoStack = [];
  /** Polish wave: Command-pattern log of placements in the current term (non-sprint) for exact-refund quick Undo. */
  buildCmdStack = [];
  onStateChange;
  onSynergyDiscovered;
  onToast;
  onVisualEvent;
  onRankUp;
  /** Age-of-Empires growth: fired when the campus advances to a new kademe (age). */
  onAgeAdvance;
  onSprintFinish;
  onComboAudio;
  onGardenUnlock;
  quizAnsweredIds = /* @__PURE__ */ new Set();
  unlockedGardenIds = /* @__PURE__ */ new Set();
  // Kademe 4: Named RPG Characters & Deterministic Weather
  assignedCharacters = {};
  characterXp = /* @__PURE__ */ Object.create(null);
  weather = "acik";
  onWeatherChange;
  constructor() {
    this.universityName = "Ege Bilim \xDCniversitesi";
    this.characterProgress = this.createEmptyCharacterProgress();
    this.assignedCharacters = this.createDefaultAssignedCharacters();
    this.state = this.createInitialState("devlet");
    this.msHistory = [this.state.kpis.MS];
    this.loadStarterCampus("devlet", this.scenario);
    this.recomputeSynergies(false);
    this.recomputeDerivedMetrics();
    this.pickNextEvent();
  }
  createEmptyCharacterProgress() {
    const out = {};
    for (const cfg of ROLE_CONFIGS) {
      out[cfg.id] = { kp: 0, level: 1, badges: [], actionCount: 0, comboCount: 0 };
    }
    return out;
  }
  createDefaultAssignedCharacters() {
    const out = {};
    for (const cfg of ROLE_CONFIGS) {
      out[cfg.id] = getDefaultCharacterForRole(cfg.id).id;
    }
    return out;
  }
  getAssignedCharacter(roleId = this.state.activeRole) {
    const id = this.assignedCharacters[roleId];
    const found = id ? getCharacterById(id) : void 0;
    if (found && found.roleId === roleId) return found;
    return getDefaultCharacterForRole(roleId);
  }
  getCharacterXp(charId) {
    return this.characterXp[charId] ?? 0;
  }
  getCharacterLevel(charId) {
    return characterLevelFromXp(this.getCharacterXp(charId));
  }
  /** Swaps the named RPG candidate for a role. Strictly preserves apSpentByRole so AP never resets! */
  assignCharacter(roleId, charId) {
    if (this.sessionOrigin === "champion") return { ok: false, message: "\u015Eampiyon \xF6nizlemesi salt okunurdur." };
    if (!VALID_ROLE_IDS.has(roleId) || !VALID_CHARACTER_IDS.has(charId)) {
      return { ok: false, message: "Ge\xE7ersiz karakter veya rol." };
    }
    const char = getCharacterById(charId);
    if (!char || char.roleId !== roleId) {
      return { ok: false, message: "Bu aday bu role atanamaz." };
    }
    this.assignedCharacters[roleId] = char.id;
    this.recordAction({ term: this.state.tick, type: "assignChar", role: roleId, charId: char.id });
    const msg = `\u{1F464} ${ROLE_CONFIGS.find((r) => r.id === roleId)?.name ?? "Yeni aday"} aday\u0131 g\xF6reve atand\u0131.`;
    this.addLog(msg);
    this.onToast?.(msg, "info");
    this.saveToLocalStorage();
    this.onStateChange?.();
    return { ok: true, message: msg };
  }
  setWeather(w) {
    if (this.sessionOrigin === "champion") return;
    if (w !== "acik" && w !== "bulutlu" && w !== "yagmurlu") return;
    if (this.weather === w) return;
    this.weather = w;
    this.onWeatherChange?.(w);
    this.saveToLocalStorage();
    this.onStateChange?.();
  }
  cycleWeather() {
    const order = ["acik", "bulutlu", "yagmurlu"];
    const next = order[(order.indexOf(this.weather) + 1) % order.length];
    this.setWeather(next);
    return next;
  }
  getMaxSlots() {
    return getMaxSlotsForTier(this.state.level);
  }
  isRoleInSquad(roleId) {
    return this.activeRoleSlots.includes(roleId);
  }
  nextUid() {
    const n = this.uidCounter++;
    return `b_${this.state?.tick ?? 1}_${n}`;
  }
  getRoleAP(roleId) {
    if (!this.isRoleInSquad(roleId)) return 0;
    const spent = this.apSpentByRole[roleId] ?? 0;
    return Math.max(0, 2 - spent);
  }
  isOvercrowdingLocked() {
    const ratio = this.state.enrolled / Math.max(1, this.state.faculty);
    return ratio > TERM_BALANCE.ratioCrisis;
  }
  isActionLockedByOvercrowding(roleId, actionId) {
    if (!this.isOvercrowdingLocked()) return false;
    return roleId === "bolum" && actionId === "kont" || roleId === "oidb" && (actionId === "doluluk" || actionId === "yos" || actionId === "ulus");
  }
  toggleRoleInSquad(roleId) {
    const res = this.toggleRoleInSquadInner(roleId);
    if (res.ok) this.recordAction({ term: this.state.tick, type: "toggleSquad", role: roleId });
    return res;
  }
  toggleRoleInSquadInner(roleId) {
    if (!VALID_ROLE_IDS.has(roleId)) return { ok: false, message: "Ge\xE7ersiz rol." };
    const idx = this.activeRoleSlots.indexOf(roleId);
    if (idx !== -1) {
      if (this.activeRoleSlots.length <= 1) {
        return { ok: false, message: "Kadroda en az 1 aktif rol bulunmal\u0131d\u0131r." };
      }
      this.activeRoleSlots.splice(idx, 1);
      delete this.roleAP[roleId];
      if (this.state.activeRole === roleId) {
        this.state.activeRole = this.activeRoleSlots[0];
      }
      this.saveToLocalStorage();
      this.onStateChange?.();
      return { ok: true, message: `${ROLE_META[roleId].shortLabel} aktif kadrodan \xE7\u0131kar\u0131ld\u0131 (otonom moda ge\xE7ti).` };
    }
    const maxSlots = this.getMaxSlots();
    const remainingAp = Math.max(0, 2 - (this.apSpentByRole[roleId] ?? 0));
    if (this.activeRoleSlots.length >= maxSlots) {
      const swapIdx = this.activeRoleSlots.findIndex((r, i) => i === this.activeRoleSlots.length - 1 && r !== "rektor");
      const targetIdx = swapIdx !== -1 ? swapIdx : this.activeRoleSlots.length - 1;
      const removed = this.activeRoleSlots[targetIdx];
      this.activeRoleSlots[targetIdx] = roleId;
      delete this.roleAP[removed];
      this.roleAP[roleId] = remainingAp;
      this.state.activeRole = roleId;
      this.saveToLocalStorage();
      this.onStateChange?.();
      return { ok: true, message: `${ROLE_META[roleId].shortLabel}, ${ROLE_META[removed].shortLabel} yerine kadroya al\u0131nd\u0131 (Kalan AP: ${remainingAp}/2).` };
    }
    this.activeRoleSlots.push(roleId);
    this.roleAP[roleId] = remainingAp;
    this.state.activeRole = roleId;
    this.saveToLocalStorage();
    this.onStateChange?.();
    return { ok: true, message: `${ROLE_META[roleId].shortLabel} aktif kadroya al\u0131nd\u0131 (${this.activeRoleSlots.length}/${maxSlots}, AP: ${remainingAp}/2).` };
  }
  getSeason(tick = this.state.tick) {
    const order = ["guz", "bahar", "yaz"];
    return order[(tick - 1) % 3];
  }
  getSeasonLabel(season = this.getSeason()) {
    return season === "guz" ? "G\xFCz" : season === "bahar" ? "Bahar" : "Yaz";
  }
  getRoleConfig(roleId = this.state.activeRole) {
    return ROLE_CONFIGS.find((r) => r.id === roleId) ?? ROLE_CONFIGS[0];
  }
  createInitialState(profile) {
    const p = TERM_BALANCE.profiles[profile];
    return {
      version: 1,
      profile,
      tick: 1,
      year: 1,
      level: 1,
      activeRole: "rektor",
      quota: p.startQuota,
      enrolled: Math.round(p.startQuota * 0.94),
      faculty: p.startFaculty,
      adminStaff: Math.round(p.startFaculty * 0.55),
      cash: p.startCash,
      treasury: p.startTreasury,
      rdShare: p.rdShare,
      bursShare: p.bursShare,
      buildSpeed: "normal",
      kpis: { ...p.startKpis },
      capacityScore: 86,
      buildings: [],
      constructionQueue: [],
      activeSynergies: {},
      consecutiveDeficit: 0,
      negativeCashTerms: 0,
      supervision: false,
      lastRescueTick: -10,
      hiringFreezeUntilTick: 0,
      roleProgress: {},
      log: [{ tick: 1, text: "Yeni akademik y\u0131l ba\u015Flad\u0131. Kamp\xFCs\xFCn\xFCz \xF6\u011Frencilerini bekliyor!" }]
    };
  }
  startNewCampus(opts) {
    this.growthLegacy = Boolean(opts.legacyGrowth);
    this.legacyStarterForReplay = Boolean(opts.legacyGrowth);
    this.persistEnabled = true;
    this.playerName = safeStr(opts.playerName, "Kadir", 40);
    this.scenario = Object.prototype.hasOwnProperty.call(SCENARIO_DEFS, opts.scenario) ? opts.scenario : "tarihi";
    this.mode = opts.mode === "sprint" ? "sprint" : "free";
    this.seed = typeof opts.seed === "number" && Number.isFinite(opts.seed) && opts.seed > 0 ? opts.seed >>> 0 : getDailySprintSeed();
    this.rng = new SeededRng(this.seed);
    this.uidCounter = 1;
    this.sprintFinished = false;
    this.activeChallenge = opts.challenge ?? null;
    this.sessionOrigin = opts.sessionOrigin ?? (this.activeChallenge ? "challenge" : "own");
    if (this.sessionOrigin !== "shared") this.eventRulesVersion = EVENT_RULES_V2;
    this.resetWithProfile(opts.profile, opts.universityName ? safeStr(opts.universityName, "Ege Bilim \xDCniversitesi", 60) : void 0);
  }
  resetWithProfile(profile, customName) {
    this.universityName = customName ?? (profile === "devlet" ? "Ege Bilim \xDCniversitesi" : "Anadolu Vak\u0131f \xDCniversitesi");
    this.state = this.createInitialState(profile);
    const sc = SCENARIO_DEFS[this.scenario];
    this.state.cash = Math.round((this.state.cash + sc.cashBonus) * 10) / 10;
    for (const [k, v] of Object.entries(sc.kpiBonus)) {
      const key = k;
      this.state.kpis[key] = Math.round(clamp(this.state.kpis[key] + (v ?? 0), 0, 100));
    }
    this.discoveredSynergies.clear();
    this.quizAnsweredIds.clear();
    this.unlockedGardenIds.clear();
    this.actionLog = [];
    if (!this.growthLegacy && !this.replaying) this.actionLog.push({ term: this.state.tick, type: "growthRules", gv: 2 });
    this.undoStack = [];
    this.redoStack = [];
    this.buildCmdStack = [];
    this.roleActionCooldowns = {};
    this.celebrationCooldowns = { graduation: 0, festival: 0 };
    this.lastInvestmentTick = 1;
    this.deepDeficitTerms = 0;
    this.bankrupt = false;
    this.emergencyRescueCooldownUntil = 0;
    this.delayedQueue = [];
    this.usedEventCooldowns = {};
    this.resetVarietyState();
    this.characterProgress = this.createEmptyCharacterProgress();
    this.assignedCharacters = this.createDefaultAssignedCharacters();
    this.characterXp = /* @__PURE__ */ Object.create(null);
    this.weather = "acik";
    this.activeRoleSlots = ["rektor", "dekan"];
    this.roleAP = { rektor: 2, dekan: 2 };
    this.apSpentByRole = {};
    this.termRolesActed.clear();
    this.termCombosTriggered.clear();
    this.termComboLevel = {};
    this.combosTriggered.clear();
    this.sprintFinished = false;
    this.rng = new SeededRng(this.seed);
    this.uidCounter = 1;
    this.lastPlayerRank = AI_RIVALS.length + 1;
    this.nextBuildDiscount = 0;
    this.msHistory = [this.state.kpis.MS];
    this.actionRepeatCounts = {};
    this.loadStarterCampus(profile, this.scenario);
    this.recomputeSynergies(false);
    this.recomputeDerivedMetrics();
    this.evaluateGardenUnlocks(false);
    this.maybeTriggerBigCampusEvents();
    this.pickNextEvent();
    this.saveToLocalStorage();
    this.onStateChange?.();
  }
  resetVarietyState() {
    this.eventShows = [];
    this.eventDecisions = [];
    this.followUpQueue = [];
    this.shownThisTerm = /* @__PURE__ */ new Set();
    this.roleEventsThisTerm = 0;
    this.bigShownYear = /* @__PURE__ */ new Set();
    this.lastBigCampusEvent = null;
    this.chanceCache = {};
    this.eventRng = new SeededRng((this.seed ^ 1374517777) >>> 0 || 1);
    this.pendingSwipeCardId = null;
    this.swipeShownThisTerm = /* @__PURE__ */ new Set();
    this.swipeLastCategories = [];
    this.swipeRecent = [];
    this.swipeLastCategory = null;
    this.swipeCount = 0;
  }
  campusVarietyView() {
    return {
      tick: this.state.tick,
      season: this.getSeason(),
      level: this.state.level,
      cash: this.state.cash,
      kpis: this.state.kpis,
      buildings: this.buildings,
      activeSynergies: this.state.activeSynergies,
      activeRole: this.state.activeRole
    };
  }
  historyIds() {
    const ids = /* @__PURE__ */ new Set();
    for (const d of this.eventDecisions) ids.add(d.id);
    for (const s of this.eventShows) ids.add(s.id);
    return ids;
  }
  recordDecision(eventId, choiceId) {
    this.eventDecisions.push({ id: eventId, choice: choiceId, tick: this.state.tick });
    if (this.eventDecisions.length > 60) this.eventDecisions = this.eventDecisions.slice(-60);
    const resolved = new Set(this.eventDecisions.map((d) => d.id));
    const queued = new Set(this.followUpQueue.map((q) => q.id));
    const added = queueFollowUpsForDecision(eventId, choiceId, this.state.tick, this.eventRng, queued, resolved);
    this.followUpQueue.push(...added);
    const source = ALL_EVENTS.find((e) => e.id === eventId);
    if (source && source.type === "karar_karti" && source.chainTo) {
      this.tryTriggerBigEventById(source.chainTo);
    }
    if (eventId === "kk03" && (choiceId === "a" || choiceId === "b")) {
      this.tryTriggerBigEventById("buyuk_proje_kazanimi");
    }
  }
  applyBigCampusEvent(ev) {
    this.state.kpis = applyEffects(this.state.kpis, ev.effects);
    if (ev.cashDelta) this.state.cash = Math.round((this.state.cash + ev.cashDelta) * 10) / 10;
    this.shownThisTerm.add(ev.id);
    this.bigShownYear.add(ev.id);
    this.eventShows = rememberShow(this.eventShows, ev, this.state.tick);
    this.lastBigCampusEvent = ev;
    this.addLog(`${ev.title}: ${ev.description}`);
    this.onToast?.(`\u{1F4E3} ${ev.title}`, ev.kind === "kriz" || ev.kind === "hava" ? "warn" : "info");
    this.onVisualEvent?.({ kind: visualKindForBigEvent(ev), label: ev.title });
    this.recomputeDerivedMetrics();
  }
  tryTriggerBigEventById(id) {
    if (this.eventRulesVersion !== EVENT_RULES_V2) return;
    const ev = ALL_EVENTS.find((e) => e.type === "buyuk_olay" && e.id === id);
    if (!ev || this.shownThisTerm.has(ev.id)) return;
    const picked = pickBigCampusEvents(
      [ev],
      this.campusVarietyView(),
      this.historyIds(),
      this.shownThisTerm,
      this.bigShownYear,
      this.followUpQueue,
      this.chanceCache,
      this.eventRng,
      1
    );
    if (picked[0]) this.applyBigCampusEvent(picked[0]);
  }
  maybeTriggerBigCampusEvents() {
    if (this.eventRulesVersion !== EVENT_RULES_V2) return;
    if (this.getSeason() === "guz" && (this.state.tick - 1) % 3 === 0 && this.state.tick > 1) {
      this.bigShownYear = /* @__PURE__ */ new Set();
    }
    const history = this.historyIds();
    const picked = pickBigCampusEvents(
      ALL_EVENTS,
      this.campusVarietyView(),
      history,
      this.shownThisTerm,
      this.bigShownYear,
      this.followUpQueue,
      this.chanceCache,
      this.eventRng,
      2
    );
    for (const ev of picked) this.applyBigCampusEvent(ev);
  }
  /** Budget guard floors (MB): buildings never push cash below 0; paid role actions may use a small -10 MB overdraft. */
  static BUILD_CASH_FLOOR = 0;
  static ACTION_CASH_FLOOR = -10;
  emergencyRescueCooldownUntil = 0;
  static ROLE_ACTION_COSTS = {
    "rektor:kadro": 4,
    "rektor:oncelik": 2,
    "dekan:pay": 3,
    "dekan:akred": 2.5,
    "dekan:kadroTalep": 2,
    "ogrenci:kulup": 1.5,
    "genelsekreter:idari": 1,
    "sks:yemek": 2,
    "sks:burs": 3,
    "yapi:insaat": 1.5,
    "yapi:bakim": 2
  };
  getRoleActionCost(roleId, actionId) {
    const fixed = _SimulationEngine.ROLE_ACTION_COSTS[roleId + ":" + actionId];
    if (fixed !== void 0) return fixed;
    if (roleId === "bolum") return actionId === "yuk" || actionId === "kont" ? 0 : 1;
    if (roleId === "sks") return actionId === "yemek" || actionId === "burs" ? 0 : 2.5;
    return 0;
  }
  insufficientBudgetMessage(cost) {
    const f = (n) => (Math.round(n * 10) / 10).toLocaleString("tr-TR");
    return "Yetersiz b\xFCt\xE7e! Gerekli: " + f(cost) + " MB, Kasa: " + f(this.state.cash) + " MB \u2014 D\xF6nem ilerletip gelir topla veya b\xFCt\xE7e aksiyonu kullan.";
  }
  /**
   * Growth rules (gv 2): a new campus starts with exactly one building, the Rektörlük, on AIDA lot 0.
   * Legacy (gv 1): the old multi-building starter campus, kept so old Sprint replays verify unchanged.
   */
  growthLegacy = false;
  /** Current age under the growth rules (1..5). Legacy campuses mirror the old automatic level. */
  age = 1;
  /** Lots that hold a building of a loaded campus (old saves never lose their land). */
  keptLots = /* @__PURE__ */ new Set();
  legacyStarterForReplay = false;
  loadStarterCampus(profile, scenario = "tarihi") {
    this.buildings = [];
    this.keptLots = /* @__PURE__ */ new Set();
    if (!this.growthLegacy) {
      this.buildings.push({ uid: this.nextUid(), type: "kule", x: -3, z: 0, rotation: 0, builtAtTick: 1 });
      this.age = 1;
      this.syncStateBuildings();
      return;
    }
    let starter;
    if (scenario === "yeniKurulan") {
      starter = [
        { type: "avlu", x: 0, z: 0, rot: 0 },
        { type: "derslik", x: -2, z: -2, rot: 0 },
        { type: "derslik", x: 2, z: -2, rot: 0 },
        { type: "kafe", x: -2, z: 2, rot: 0 },
        { type: "laboratuvar", x: 2, z: 2, rot: 0 }
      ];
    } else if (scenario === "denizKenari") {
      starter = [
        { type: "avlu", x: 0, z: 0, rot: 0 },
        { type: "derslik", x: -2, z: -2, rot: 0 },
        { type: "kule", x: 0, z: -2, rot: 0 },
        { type: "kutuphane", x: 2, z: -2, rot: 0 },
        { type: "kafe", x: -2, z: 2, rot: 0 },
        { type: "yurt", x: -4, z: 2, rot: 0 },
        { type: "laboratuvar", x: 3, z: 0, rot: 0 }
      ];
    } else {
      starter = profile === "devlet" ? [
        { type: "avlu", x: 0, z: 0, rot: 0 },
        { type: "derslik", x: -2, z: -2, rot: 0 },
        { type: "kule", x: 0, z: -2, rot: 0 },
        { type: "derslik", x: 2, z: -2, rot: 0 },
        { type: "kutuphane", x: -3, z: 1, rot: 0 },
        { type: "laboratuvar", x: 3, z: 0, rot: 0 },
        { type: "kafe", x: -1, z: 3, rot: 0 },
        { type: "yurt", x: -4, z: 4, rot: 0 },
        { type: "derslik", x: 3, z: 3, rot: 1 }
      ] : [
        { type: "avlu", x: 0, z: 0, rot: 0 },
        { type: "derslik", x: -2, z: -2, rot: 0 },
        { type: "kule", x: 0, z: -2, rot: 0 },
        { type: "kutuphane", x: 2, z: -2, rot: 0 },
        { type: "laboratuvar", x: 3, z: 1, rot: 0 },
        { type: "kafe", x: -2, z: 2, rot: 0 },
        { type: "derslik", x: 1, z: 3, rot: 0 }
      ];
    }
    for (const st of starter) {
      this.buildings.push({
        uid: this.nextUid(),
        type: st.type,
        x: st.x,
        z: st.z,
        rotation: st.rot,
        builtAtTick: 1
      });
    }
    this.syncStateBuildings();
  }
  syncStateBuildings() {
    this.state.buildings = this.buildings.map((b) => ({
      uid: b.uid,
      type: b.type,
      x: b.x,
      z: b.z,
      builtAtTick: b.builtAtTick
    }));
  }
  getFootprint(type, rotation) {
    const [w, d] = BUILDING_DEFS[type].footprint;
    const cw = Math.min(2, w);
    const cd = Math.min(2, d);
    return rotation % 2 === 1 ? [cd, cw] : [cw, cd];
  }
  getOccupiedCells(x, z, type, rotation) {
    const [w, d] = this.getFootprint(type, rotation);
    const cells = [];
    for (let dx = 0; dx < w; dx++) {
      for (let dz = 0; dz < d; dz++) {
        cells.push([x + dx, z + dz]);
      }
    }
    return cells;
  }
  /** Returns effective building cost applying nextBuildDiscount + best active/squad character buildDiscountPct (capped at 22%). */
  getEffectiveBuildingCost(type) {
    let charDisc = this.getAssignedCharacter(this.state.activeRole).perk.buildDiscountPct ?? 0;
    for (const rid of this.activeRoleSlots) {
      const p = this.getAssignedCharacter(rid).perk.buildDiscountPct ?? 0;
      if (p > charDisc) charDisc = p;
    }
    const totalDisc = Math.min(0.22, Math.max(0, this.nextBuildDiscount + charDisc));
    return Math.round(BUILDING_DEFS[type].cost * (1 - totalDisc) * 10) / 10;
  }
  /** Returns best crisisShieldPct (0..0.35) among active role & squad roles (e.g. Prof. Dr. Murat Demirtaş -25%). */
  getActiveCrisisShieldPct() {
    let best = this.getAssignedCharacter(this.state.activeRole).perk.crisisShieldPct ?? 0;
    for (const rid of this.activeRoleSlots) {
      const p = this.getAssignedCharacter(rid).perk.crisisShieldPct ?? 0;
      if (p > best) best = p;
    }
    return Math.min(0.35, Math.max(0, best));
  }
  /** Applies KPI effects while attenuating negative crisis penalties by active character's crisisShieldPct. */
  applyShieldedKpiEffects(effects) {
    const shield = this.getActiveCrisisShieldPct();
    if (shield <= 0) return applyEffects(this.state.kpis, effects);
    const adjusted = {};
    for (const [k, v] of Object.entries(effects)) {
      if (typeof v !== "number") continue;
      adjusted[k] = v < 0 ? Math.round(v * (1 - shield) * 10) / 10 : v;
    }
    return applyEffects(this.state.kpis, adjusted);
  }
  canPlace(type, x, z, rotation) {
    const cells = this.getOccupiedCells(x, z, type, rotation);
    for (const [cx, cz] of cells) {
      if (cx < GRID_MIN || cx > GRID_MAX || cz < GRID_MIN || cz > GRID_MAX) {
        return { ok: false, reason: "Ada s\u0131n\u0131rlar\u0131 d\u0131\u015F\u0131nda" };
      }
      if (SCENARIO_DEFS[this.scenario].coastalRowBlocked && cz >= GRID_MAX) {
        return { ok: false, reason: "Sahil \u015Feridine bina in\u015Fa edilemez" };
      }
    }
    const occupied = /* @__PURE__ */ new Set();
    for (const b of this.buildings) {
      for (const [bx, bz] of this.getOccupiedCells(b.x, b.z, b.type, b.rotation)) {
        occupied.add(`${bx},${bz}`);
      }
    }
    for (const [cx, cz] of cells) {
      if (occupied.has(`${cx},${cz}`)) {
        return { ok: false, reason: "Bu alan dolu" };
      }
    }
    if (!this.growthLegacy) {
      if (!this.isBuildingTypeUnlocked(type)) {
        return { ok: false, reason: `\u{1F512} ${TYPE_TR[type]} Kademe ${unlockAgeOfType(type)} (${ageName(unlockAgeOfType(type))}) ile a\xE7\u0131l\u0131r.` };
      }
      const unlocked = this.getUnlockedLots();
      for (const [cx, cz] of cells) {
        const lot = lotIdAtCell(cx, cz);
        if (lot === null || !unlocked.has(lot)) {
          return { ok: false, reason: lot === null ? "Ada s\u0131n\u0131rlar\u0131 d\u0131\u015F\u0131nda" : `\u{1F512} Bu arazi hen\xFCz a\xE7\u0131lmad\u0131 (Kademe ${unlockAgeOfLot(lot)}: ${ageName(unlockAgeOfLot(lot))}).` };
        }
      }
    }
    const cost = this.getEffectiveBuildingCost(type);
    if (Math.round((this.state.cash - cost) * 10) / 10 < _SimulationEngine.BUILD_CASH_FLOOR) {
      return { ok: false, reason: this.insufficientBudgetMessage(cost) };
    }
    return { ok: true };
  }
  static FOUNDING_STUDENTS = 650;
  /** Lots where building is allowed. Legacy campuses: the whole island. */
  getUnlockedLots() {
    if (this.growthLegacy) return /* @__PURE__ */ new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
    const s = lotsForAge(this.age);
    for (const l of this.keptLots) s.add(l);
    for (const l of this.lotsWithBuildings()) s.add(l);
    s.add(REKTORLUK_LOT);
    return s;
  }
  isLotUnlocked(lotId) {
    return this.getUnlockedLots().has(lotId);
  }
  cellOnUnlockedLand(x, z) {
    if (this.growthLegacy) return true;
    const l = lotIdAtCell(x, z);
    return l !== null && this.getUnlockedLots().has(l);
  }
  lockedLotMessage(lotId) {
    const ua = unlockAgeOfLot(lotId);
    return "\u{1F512} Bu arazi hen\xFCz a\xE7\u0131lmad\u0131. Kademe " + ua + " (" + ageName(ua) + ") ile a\xE7\u0131l\u0131r.";
  }
  isBuildingTypeUnlocked(type) {
    if (this.growthLegacy) return true;
    if (typesForAge(this.age).has(type)) return true;
    return this.buildings.some((b) => b.type === type);
  }
  lotsWithBuildings() {
    const out = /* @__PURE__ */ new Set();
    for (const b of this.buildings) {
      for (const [cx, cz] of this.getOccupiedCells(b.x, b.z, b.type, b.rotation)) {
        const l = lotIdAtCell(cx, cz);
        if (l !== null) out.add(l);
      }
    }
    return out;
  }
  /** Progress toward the next kademe (null at Kademe 5 or for legacy campuses). */
  getAgeProgress() {
    if (this.growthLegacy || this.age >= 5) return null;
    const req = AGE_REQUIREMENTS.find((r) => r.to === this.age + 1);
    const avg = (this.state.kpis.AI + this.state.kpis.AK + this.state.kpis.AC + this.state.kpis.OM) / 4;
    const items = [
      { label: "\xD6\u011Frenci", have: this.state.enrolled, need: req.students },
      { label: "Prestij (\u0130tibar)", have: this.state.kpis.AI, need: req.prestige },
      { label: "Bina", have: this.buildings.length, need: req.buildings },
      { label: "G\xF6sterge ort.", have: Math.round(avg), need: req.avgKpi }
    ].map((i) => ({ ...i, ok: i.have >= i.need }));
    return { current: this.age, next: req.to, name: ageName(req.to), items, ready: items.every((i) => i.ok) };
  }
  pendingAgeAdvance = null;
  /** Advances the age while every condition of the next kademe is met. */
  checkAgeAdvance() {
    if (this.growthLegacy) return;
    let guard = 0;
    while (this.age < 5 && guard++ < 5) {
      const p = this.getAgeProgress();
      if (!p || !p.ready) break;
      const from = this.age;
      this.age = p.next;
      this.state.level = this.age;
      const def = AGES.find((a) => a.level === this.age);
      const info = {
        from,
        to: this.age,
        name: def.name,
        newLots: [...def.newLots],
        newTypes: [...def.newTypes],
        upgrades: [...def.upgrades]
      };
      this.addLog(`\u{1F3DB}\uFE0F Kademe ${this.age} \xB7 ${def.name}: yeni \xE7a\u011F ba\u015Flad\u0131.`);
      this.pendingAgeAdvance = info;
    }
  }
  ageFlushScheduled = false;
  flushAgeAdvance() {
    if (!this.pendingAgeAdvance || this.ageFlushScheduled) return;
    this.ageFlushScheduled = true;
    const run = () => {
      this.ageFlushScheduled = false;
      const info = this.pendingAgeAdvance;
      this.pendingAgeAdvance = null;
      if (info) this.onAgeAdvance?.(info);
    };
    if (typeof queueMicrotask === "function") queueMicrotask(run);
    else setTimeout(run, 0);
  }
  previewSynergyAt(type, x, z, rotation) {
    const candidateCells = this.getOccupiedCells(x, z, type, rotation);
    for (const rule of SYNERGY_RULES) {
      const [reqA, reqB] = rule.requires;
      if (type !== reqA && type !== reqB) continue;
      const partnerType = type === reqA ? reqB : reqA;
      for (const b of this.buildings) {
        if (b.type !== partnerType) continue;
        const bCells = this.getOccupiedCells(b.x, b.z, b.type, b.rotation);
        if (this.areCellSetsAdjacent(candidateCells, bCells)) {
          return rule;
        }
      }
    }
    return null;
  }
  areCellSetsAdjacent(a, b) {
    for (const [ax, az] of a) {
      for (const [bx, bz] of b) {
        const dist = Math.abs(ax - bx) + Math.abs(az - bz);
        if (dist <= 1) return true;
      }
    }
    return false;
  }
  pushUndo() {
    this.undoStack.push({
      buildings: this.buildings.map((b) => ({ ...b })),
      cash: this.state.cash
    });
    if (this.undoStack.length > 200) this.undoStack.shift();
    this.redoStack = [];
  }
  placeBuilding(type, x, z, rotation) {
    if (this.sessionOrigin === "champion") return { ok: false, reason: "\u015Eampiyon \xF6nizlemesi salt okunurdur." };
    if (this.bankrupt) return { ok: false, reason: "Mali Kayyum d\xF6neminde yeni bina in\u015Fa edilemez \u2014 k\u0131rm\u0131z\u0131 banttaki \u{1F6DF} Acil \xD6denek ile kasay\u0131 toparlay\u0131n." };
    const check = this.canPlace(type, x, z, rotation);
    if (!check.ok) return { ok: false, reason: check.reason };
    this.pushUndo();
    const cost = this.getEffectiveBuildingCost(type);
    this.nextBuildDiscount = 0;
    this.state.cash = Math.round((this.state.cash - cost) * 10) / 10;
    const nb = {
      uid: this.nextUid(),
      type,
      x,
      z,
      rotation,
      builtAtTick: this.state.tick,
      paidCost: cost
    };
    this.buildings.push(nb);
    if (this.mode !== "sprint") {
      this.buildCmdStack.push({ uid: nb.uid, x, z, paidCost: cost, termTick: this.state.tick });
      if (this.buildCmdStack.length > 200) this.buildCmdStack.shift();
    }
    this.lastInvestmentTick = this.state.tick;
    this.syncStateBuildings();
    this.recordAction({ term: this.state.tick, type: "place", b: type, x, z, r: rotation });
    this.recomputeSynergies(true);
    this.recomputeDerivedMetrics();
    this.evaluateGardenUnlocks(true);
    this.saveToLocalStorage();
    this.onStateChange?.();
    return { ok: true, building: nb };
  }
  removeBuildingAt(gx, gz) {
    if (this.sessionOrigin === "champion") return false;
    const idx = this.buildings.findIndex(
      (b) => this.getOccupiedCells(b.x, b.z, b.type, b.rotation).some(([cx, cz]) => cx === gx && cz === gz)
    );
    if (idx === -1) return false;
    this.pushUndo();
    const removed = this.buildings[idx];
    const basis = typeof removed.paidCost === "number" && Number.isFinite(removed.paidCost) ? removed.paidCost : BUILDING_DEFS[removed.type].cost;
    const refund = Math.round(basis * 0.4 * 10) / 10;
    this.state.cash = Math.round((this.state.cash + refund) * 10) / 10;
    this.buildings.splice(idx, 1);
    this.syncStateBuildings();
    this.recordAction({ term: this.state.tick, type: "remove", x: gx, z: gz });
    this.recomputeSynergies(false);
    this.recomputeDerivedMetrics();
    this.evaluateGardenUnlocks(true);
    this.saveToLocalStorage();
    this.onStateChange?.();
    return true;
  }
  undo() {
    if (this.sessionOrigin === "champion") return false;
    const prev = this.undoStack.pop();
    if (!prev) return false;
    this.redoStack.push({
      buildings: this.buildings.map((b) => ({ ...b })),
      cash: this.state.cash
    });
    this.buildings = prev.buildings;
    this.state.cash = prev.cash;
    this.syncStateBuildings();
    this.recomputeSynergies(false);
    this.recomputeDerivedMetrics();
    this.saveToLocalStorage();
    this.onStateChange?.();
    return true;
  }
  redo() {
    if (this.sessionOrigin === "champion") return false;
    const next = this.redoStack.pop();
    if (!next) return false;
    this.undoStack.push({
      buildings: this.buildings.map((b) => ({ ...b })),
      cash: this.state.cash
    });
    this.buildings = next.buildings;
    this.state.cash = next.cash;
    this.syncStateBuildings();
    this.recomputeSynergies(false);
    this.recomputeDerivedMetrics();
    this.saveToLocalStorage();
    this.onStateChange?.();
    return true;
  }
  /** Quick Undo availability: last placement of the current term, never in Sprint (keeps ReplayVerifier deterministic). */
  canUndoLastBuild() {
    if (this.mode === "sprint" || this.sessionOrigin === "champion") return false;
    const cmd = this.buildCmdStack[this.buildCmdStack.length - 1];
    return Boolean(cmd && cmd.termTick === this.state.tick && this.buildings.some((b) => b.uid === cmd.uid));
  }
  /** Removes the most recent placement made in the current term and refunds exactly what was paid. */
  undoLastBuild() {
    if (!this.canUndoLastBuild()) return { ok: false };
    const cmd = this.buildCmdStack.pop();
    const idx = this.buildings.findIndex((b) => b.uid === cmd.uid);
    if (idx < 0) return { ok: false };
    const removed = this.buildings[idx];
    this.buildings.splice(idx, 1);
    this.state.cash = Math.round((this.state.cash + cmd.paidCost) * 10) / 10;
    for (let i = this.actionLog.length - 1; i >= 0; i--) {
      const a = this.actionLog[i];
      if (a.type === "place" && a.b === removed.type && a.x === removed.x && a.z === removed.z && a.term === cmd.termTick) {
        this.actionLog.splice(i, 1);
        break;
      }
    }
    this.undoStack = [];
    this.redoStack = [];
    this.buildCmdStack = [];
    this.syncStateBuildings();
    this.recomputeSynergies(false);
    this.recomputeDerivedMetrics();
    this.evaluateGardenUnlocks(true);
    this.saveToLocalStorage();
    this.onStateChange?.();
    return { ok: true, buildingName: BUILDING_DEFS[removed.type].name, refunded: cmd.paidCost };
  }
  // ------------------------------------------------------------------ Kart Modu (swipe cards)
  swipeCount = 0;
  swipeRecent = [];
  swipeLastCategory = null;
  /** Finds the best empty tile for an automatic placement, preferring adjacency to existing buildings / avenues (x=1, z=1). */
  findBestAutoBuildTile(buildingId) {
    let best = null;
    let bestScore = -Infinity;
    for (const rotation of [0, 1]) {
      const [fw, fd] = this.getFootprint(buildingId, rotation);
      for (let x = GRID_MIN; x <= GRID_MAX; x++) {
        for (let z = GRID_MIN; z <= GRID_MAX; z++) {
          if (!this.canPlace(buildingId, x, z, rotation).ok) continue;
          const cells = this.getOccupiedCells(x, z, buildingId, rotation);
          let adjacent = 0;
          for (const b of this.buildings) {
            const occ = this.getOccupiedCells(b.x, b.z, b.type, b.rotation);
            if (cells.some(([cx, cz]) => occ.some(([bx, bz]) => Math.abs(cx - bx) + Math.abs(cz - bz) === 1))) adjacent++;
          }
          const cxw = (x + fw * 0.5) * 2;
          const czw = (z + fd * 0.5) * 2;
          const avenueDist = Math.min(Math.abs(cxw - 1), Math.abs(czw - 1));
          const centerDist = Math.hypot(cxw, czw);
          const score = adjacent * 6 - avenueDist * 0.8 - centerDist * 0.35 + (rotation === 0 ? 0.01 : 0);
          if (score > bestScore) {
            bestScore = score;
            best = { x, z, rotation };
          }
        }
      }
    }
    return best;
  }
  /**
   * Kart Modu growth rule: build proposals for building types that the current kademe has not
   * unlocked yet are not offered (they would fail). Legacy campuses use the full deck.
   */
  growthDeck() {
    if (this.growthLegacy) return SWIPE_DECK;
    const ok = SWIPE_DECK.filter((c) => {
      const ids = [c.left.buildId, c.right.buildId].filter((b) => !!b);
      return ids.every((b) => this.isBuildingTypeUnlocked(b));
    });
    return ok.length ? ok : SWIPE_DECK;
  }
  /** Picks the next swipe card: rescue when cash is critical, a building proposal in the first two cards, no immediate repeats. */
  drawSwipeCard() {
    if (this.pendingSwipeCardId) {
      const pending = SWIPE_DECK.find((c) => c.id === this.pendingSwipeCardId);
      if (pending) return pending;
    }
    const deck = this.growthDeck();
    const card = this.eventRulesVersion === EVENT_RULES_V1 ? this.drawSwipeCardLegacy() : pickVariedSwipeCard({
      deck,
      cash: this.state.cash,
      swipeCount: this.swipeCount,
      recent: this.swipeRecent,
      lastCategories: this.swipeLastCategories,
      shownThisTerm: this.swipeShownThisTerm,
      rng: this.eventRng
    });
    this.swipeRecent.push(card.id);
    if (this.swipeRecent.length > 24) this.swipeRecent.shift();
    this.swipeLastCategory = card.category;
    this.swipeLastCategories.push(card.category);
    if (this.swipeLastCategories.length > 4) this.swipeLastCategories.shift();
    this.swipeShownThisTerm.add(card.id);
    this.pendingSwipeCardId = card.id;
    return card;
  }
  drawSwipeCardLegacy() {
    const recent = new Set(this.swipeRecent.slice(-6));
    let pool;
    if (this.state.cash < 12) {
      pool = this.growthDeck().filter((c) => c.rescue);
    } else if (this.swipeCount < 2) {
      pool = this.growthDeck().filter((c) => c.category === "insa" && !recent.has(c.id));
    } else {
      pool = this.growthDeck().filter((c) => !c.rescue && !recent.has(c.id));
      const varied = pool.filter((c) => c.category !== this.swipeLastCategory);
      if (varied.length > 0) pool = varied;
    }
    if (pool.length === 0) pool = this.growthDeck().filter((c) => !c.rescue);
    return pool[Math.floor(Math.random() * pool.length)];
  }
  /** Applies a swipe choice: KPI/cash deltas, optional auto-build, counters, and advances the term every 3 cards. */
  applySwipeDecision(card, dir) {
    if (this.sessionOrigin === "champion" || this.sessionOrigin === "shared" && !this.replayingSwipe) {
      return { ok: false, summary: "\xD6nizleme kamp\xFCs\xFCnde kart oynanamaz.", built: null, termAdvanced: false };
    }
    this.swipeDepth++;
    try {
      return this.applySwipeDecisionInner(card, dir);
    } finally {
      this.swipeDepth--;
    }
  }
  applySwipeDecisionInner(card, dir) {
    const choice = dir === "left" ? card.left : card.right;
    const e = choice.effects;
    const parts = [];
    let built = null;
    let buildFailed;
    if (choice.buildId && !this.isBuildingTypeUnlocked(choice.buildId)) {
      const ua = unlockAgeOfType(choice.buildId);
      buildFailed = "\u{1F512} " + TYPE_TR[choice.buildId] + " Kademe " + ua + " (" + ageName(ua) + ") ile a\xE7\u0131l\u0131r; bina kurulmad\u0131";
    } else if (choice.buildId) {
      const tile = this.findBestAutoBuildTile(choice.buildId);
      if (tile) {
        const res = this.placeBuilding(choice.buildId, tile.x, tile.z, tile.rotation);
        if (res.ok) {
          built = choice.buildId;
          parts.push("\u{1F3D7}\uFE0F " + (built === "kule" ? "Rekt\xF6rl\xFCk (\u0130dari Bina)" : BUILDING_DEFS[built].name) + " kuruldu");
          parts.push("-" + BUILDING_DEFS[built].cost + " MB");
        } else {
          buildFailed = res.reason;
        }
      } else {
        buildFailed = "Kamp\xFCste uygun bo\u015F alan yok";
      }
      if (!built && buildFailed) parts.push("\u26A0\uFE0F " + buildFailed);
    }
    const cashDelta = e.budget ?? 0;
    if (cashDelta !== 0) {
      this.state.cash = Math.round((this.state.cash + cashDelta) * 10) / 10;
      parts.push((cashDelta > 0 ? "+" : "") + cashDelta + " MB");
    }
    const applyKpi = (key, v, label) => {
      if (!v) return;
      this.state.kpis[key] = Math.round(clamp(this.state.kpis[key] + v, 0, 100));
      parts.push((v > 0 ? "+" : "") + v + " " + label);
    };
    applyKpi("AK", e.academic, "Akademik");
    applyKpi("OM", e.satisfaction, "Memnuniyet");
    applyKpi("AI", e.reputation, "\u0130tibar");
    applyKpi("AC", e.research, "Ara\u015Ft\u0131rma");
    this.swipeCount++;
    this.pendingSwipeCardId = null;
    let termAdvanced = false;
    this.recomputeDerivedMetrics();
    this.evaluateGardenUnlocks(true);
    if (this.swipeCount % 3 === 0) {
      this.advanceTerm();
      termAdvanced = true;
    }
    this.recordAction({ term: this.state.tick, type: "swipe", id: card.id, dir });
    this.saveToLocalStorage();
    this.onStateChange?.();
    return { ok: true, summary: parts.join(" \xB7 ") || choice.label, built, buildFailed, termAdvanced };
  }
  canUndo() {
    return this.undoStack.length > 0;
  }
  canRedo() {
    return this.redoStack.length > 0;
  }
  recomputeSynergies(notifyNew) {
    const prevCounts = { ...this.state.activeSynergies };
    this.synergyInstances = [];
    const counts = {};
    for (const b of this.buildings) b.synergyId = void 0;
    for (const rule of SYNERGY_RULES) {
      const [reqA, reqB] = rule.requires;
      const usedA = /* @__PURE__ */ new Set();
      const usedB = /* @__PURE__ */ new Set();
      let found = 0;
      for (const a of this.buildings) {
        if (a.type !== reqA || usedA.has(a.uid)) continue;
        const aCells = this.getOccupiedCells(a.x, a.z, a.type, a.rotation);
        for (const b of this.buildings) {
          if (b.type !== reqB || usedB.has(b.uid)) continue;
          const bCells = this.getOccupiedCells(b.x, b.z, b.type, b.rotation);
          if (this.areCellSetsAdjacent(aCells, bCells)) {
            usedA.add(a.uid);
            usedB.add(b.uid);
            a.synergyId = rule.id;
            b.synergyId = rule.id;
            found++;
            this.synergyInstances.push({
              ruleId: rule.id,
              name: rule.name,
              buildingUids: [a.uid, b.uid],
              centerX: (a.x + b.x) * 0.5 + 0.5,
              centerZ: (a.z + b.z) * 0.5 + 0.5
            });
            if (found >= rule.maxActive) break;
          }
        }
        if (found >= rule.maxActive) break;
      }
      if (found > 0) {
        counts[rule.id] = found;
        const isFirstEver = !this.discoveredSynergies.has(rule.id);
        this.discoveredSynergies.add(rule.id);
        if (notifyNew && found > (prevCounts[rule.id] ?? 0)) {
          this.onSynergyDiscovered?.(rule, isFirstEver);
          this.onVisualEvent?.({ kind: "synergy", label: rule.name });
        }
      }
    }
    this.state.activeSynergies = counts;
  }
  recomputeDerivedMetrics() {
    let studentCap = 0;
    let facultyCap = 0;
    for (const b of this.buildings) {
      const def = BUILDING_DEFS[b.type];
      studentCap += def.studentCap;
      facultyCap += def.facultyCap;
    }
    const effectiveCap = Math.max(600, studentCap);
    const load = this.state.enrolled / effectiveCap;
    const ratio = this.state.enrolled / Math.max(1, this.state.faculty);
    let capScore = 100 - 120 * Math.abs(load - TERM_BALANCE.idealLoad);
    if (ratio > TERM_BALANCE.ratioCrisis) capScore -= 20;
    else if (ratio > TERM_BALANCE.ratioWarn) capScore -= (ratio - TERM_BALANCE.ratioWarn) * 1.2;
    this.state.capacityScore = Math.round(clamp(capScore, 5, 100));
    const synCount = Object.values(this.state.activeSynergies).reduce((s, n) => s + n, 0);
    const avgKpi = (this.state.kpis.AI + this.state.kpis.AK + this.state.kpis.AC + this.state.kpis.OM) / 4;
    let lvl = 1;
    if (this.buildings.length >= 10 && avgKpi >= 48) lvl = 2;
    if (this.buildings.length >= 13 && synCount >= 2 && avgKpi >= 58) lvl = 3;
    if (this.buildings.length >= 16 && synCount >= 3 && avgKpi >= 68) lvl = 4;
    if (this.buildings.length >= 20 && synCount >= 4 && avgKpi >= 78) lvl = 5;
    if (this.growthLegacy) {
      this.state.level = lvl;
    } else {
      this.state.level = this.age;
      this.checkAgeAdvance();
    }
    this.flushAgeAdvance();
    const fin = this.estimateTermFinance(this.getSeason());
    this.lastTermSummary = { ...fin, ratio, load };
    this.scoreBreakdown = computeTotalScore({
      kpis: this.state.kpis,
      msHistory: this.msHistory,
      capacityScore: this.state.capacityScore,
      characterProgress: this.characterProgress,
      activeSynergies: this.state.activeSynergies,
      uniqueCombosTriggered: [...this.combosTriggered],
      level: this.state.level,
      cash: this.state.cash,
      supervision: this.state.supervision,
      bankrupt: this.bankrupt,
      profile: this.state.profile
    });
    void facultyCap;
  }
  estimateTermFinance(season) {
    const isSummer = season === "yaz";
    const p = TERM_BALANCE.profiles[this.state.profile];
    const rev = p.revenue;
    const exp = p.expense;
    const sum = TERM_BALANCE.summer;
    let projectMult = 1;
    let sksMult = 1;
    let industryMult = 1;
    let studentCap = 0;
    for (const b of this.buildings) {
      studentCap += BUILDING_DEFS[b.type].studentCap;
    }
    const effectiveCap = Math.max(600, studentCap);
    const load = this.state.enrolled / effectiveCap;
    for (const rule of SYNERGY_RULES) {
      const cnt = this.state.activeSynergies[rule.id] ?? 0;
      if (cnt > 0) {
        if (rule.incomeMultipliers.project) projectMult *= Math.pow(rule.incomeMultipliers.project, Math.min(2, cnt));
        if (rule.incomeMultipliers.sks) sksMult *= Math.pow(rule.incomeMultipliers.sks, Math.min(2, cnt));
        if (rule.incomeMultipliers.industry) industryMult *= Math.pow(rule.incomeMultipliers.industry, Math.min(2, cnt));
      }
    }
    const enrolled = this.state.enrolled;
    const faculty = this.state.faculty;
    const crowdRevFactor = load > 1.15 ? Math.max(0.55, 1 - (load - 1.15) * 0.45) : 1;
    const central = (rev.centralFixed + Math.min(enrolled, effectiveCap * 1.1) * rev.centralPerStudent + faculty * rev.centralPerFaculty) * (isSummer ? sum.centralState : 1);
    const tuition = enrolled * rev.tuitionPerStudent * crowdRevFactor * (1 - this.state.bursShare * 0.45) * (isSummer ? this.state.profile === "devlet" ? sum.tuitionState : sum.tuitionVakif : 1);
    const revolving = enrolled * rev.revolvingPerStudent * crowdRevFactor * (isSummer ? sum.revolving : 1);
    const project = faculty * rev.projectPerFaculty * projectMult * (0.7 + this.state.kpis.AC / 150) * (isSummer ? sum.project : 1);
    const sks = enrolled * rev.sksPerStudent * sksMult * (isSummer ? sum.sks : 1);
    const industry = faculty * rev.industryPerFaculty * industryMult * (isSummer ? sum.industry : 1);
    let totalRev = central + tuition + revolving + project + sks + industry;
    if (this.state.supervision) totalRev *= 1 - TERM_BALANCE.crisis.supervisionPenalty;
    const idleTerms = Math.max(0, this.state.tick - this.lastInvestmentTick);
    if (idleTerms >= 2) {
      const revenueDecay = Math.min(0.22, (idleTerms - 1) * 0.028);
      totalRev *= 1 - revenueDecay;
    }
    const inflationMult = Math.pow(1 + TERM_BALANCE.inflationPerYear, Math.max(0, this.state.year - 1));
    const personnel = (faculty * exp.facultySalary + this.state.adminStaff * exp.adminSalary) * inflationMult * (isSummer ? sum.personnel : 1);
    let upkeep = 0;
    for (const b of this.buildings) upkeep += BUILDING_DEFS[b.type].upkeep;
    const crowdStressCost = load > 1.1 ? (load - 1.1) * 14 : 0;
    upkeep = (upkeep + crowdStressCost) * SCENARIO_DEFS[this.scenario].upkeepMult * inflationMult * (isSummer ? sum.maintenance : 1);
    const deferredMaintenance = idleTerms >= 2 ? (idleTerms - 1) * (idleTerms - 1) * 0.38 * (0.6 + this.buildings.length * 0.08) * inflationMult : 0;
    const rdAndBurs = totalRev * (this.state.rdShare * 0.45 + this.state.bursShare * 0.25) * (isSummer ? sum.rdCofinance : 1);
    const totalExp = personnel + upkeep + deferredMaintenance + rdAndBurs;
    return {
      revenue: Math.round(totalRev * 10) / 10,
      expense: Math.round(totalExp * 10) / 10,
      net: Math.round((totalRev - totalExp) * 10) / 10
    };
  }
  advanceTerm() {
    if (this.sessionOrigin === "champion") return;
    this.recordAction({ term: this.state.tick, type: "advanceTerm" });
    this.undoStack = [];
    this.redoStack = [];
    this.buildCmdStack = [];
    const season = this.getSeason();
    const fin = this.estimateTermFinance(season);
    this.state.cash = Math.round((this.state.cash + fin.net) * 10) / 10;
    if (season !== "yaz" && fin.net < 0) this.state.consecutiveDeficit++;
    else if (fin.net >= 0) this.state.consecutiveDeficit = 0;
    if (this.state.cash < 0) this.state.negativeCashTerms++;
    else this.state.negativeCashTerms = 0;
    this.state.supervision = this.state.negativeCashTerms >= TERM_BALANCE.crisis.supervisionTerms;
    if (this.state.cash < -20) this.deepDeficitTerms++;
    else this.deepDeficitTerms = 0;
    if (!this.bankrupt && (this.deepDeficitTerms >= 3 || this.state.cash <= -45)) {
      this.bankrupt = true;
      this.state.supervision = true;
      this.state.kpis.MS = Math.round(clamp(this.state.kpis.MS - 15, 0, 100));
      this.state.kpis.AI = Math.round(clamp(this.state.kpis.AI - 8, 0, 100));
      this.addLog("Mali Kayyum: \xDCniversite iflas e\u015Fi\u011Fini a\u015Ft\u0131. Yeni yat\u0131r\u0131mlar k\u0131s\u0131tland\u0131; toparlanma i\xE7in mali disiplin gerekiyor.");
      this.onToast?.("\u26A0\uFE0F Mali Kayyum / \u0130flas: kasa derin a\xE7\u0131kta. Yat\u0131r\u0131mlar k\u0131s\u0131tland\u0131.", "warn");
      this.onVisualEvent?.({ kind: "crisis", label: "Mali Kayyum" });
    } else if (this.bankrupt && this.state.cash >= 0) {
      this.bankrupt = false;
      this.deepDeficitTerms = 0;
      this.addLog("Mali Kayyum kalkt\u0131: kasa yeniden pozitif.");
      this.onToast?.("\u2705 Mali Kayyum kalkt\u0131: kasa yeniden pozitif.", "success");
    }
    let studentCap = 0;
    for (const b of this.buildings) studentCap += BUILDING_DEFS[b.type].studentCap;
    const effectiveCap = Math.max(600, studentCap);
    const load = this.state.enrolled / effectiveCap;
    const ratio = this.state.enrolled / Math.max(1, this.state.faculty);
    const synBonus = {};
    for (const rule of SYNERGY_RULES) {
      const cnt = this.state.activeSynergies[rule.id] ?? 0;
      if (cnt > 0) {
        for (const [k, v] of Object.entries(rule.kpiBonus)) {
          const key = k;
          synBonus[key] = (synBonus[key] ?? 0) + (v ?? 0) * Math.min(2, cnt);
        }
      }
    }
    const isOverloaded = load > 1 || ratio > TERM_BALANCE.ratioWarn;
    const isSevereCrowd = load > 1.15 || ratio > TERM_BALANCE.ratioCrisis;
    const crowdMsPenalty = isSevereCrowd ? -18 : isOverloaded ? -8 : 0;
    const msTarget = clamp(52 + fin.net * 1.15 + (this.state.cash > 20 ? 8 : -12) + crowdMsPenalty, 10, 92);
    this.state.kpis.MS = Math.round(clamp(this.state.kpis.MS + (msTarget - this.state.kpis.MS) * 0.35, 0, 100));
    const idleTerms = this.state.tick - this.lastInvestmentTick;
    const stagnationDecay = idleTerms >= 3 ? -1.6 : 0;
    for (const key of ["AI", "AK", "AC", "OM", "PM"]) {
      const bonus = synBonus[key] ?? 0;
      const drift = bonus > 0 ? Math.min(2, bonus * 0.22) : 0;
      let penalty = 0;
      if (key === "AK") {
        if (ratio > TERM_BALANCE.ratioCrisis) penalty -= 4;
        else if (ratio > TERM_BALANCE.ratioWarn) penalty -= 2;
      } else if (key === "OM") {
        if (isSevereCrowd) penalty -= 6;
        else if (isOverloaded) penalty -= 3;
      } else if (key === "AI") {
        if (isSevereCrowd) penalty -= 4;
        else if (isOverloaded) penalty -= 1.5;
      }
      const stag = key === "AI" || key === "AC" || key === "OM" ? stagnationDecay : 0;
      this.state.kpis[key] = Math.round(clamp(this.state.kpis[key] + drift + penalty + stag, 0, 100));
    }
    if (isSevereCrowd) {
      this.state.enrolled = Math.max(400, Math.round(this.state.enrolled * 0.93));
    } else if (season === "guz") {
      const attr = (this.state.kpis.AI + this.state.kpis.OM) / 200;
      const capLimit = Math.round(Math.max(this.state.quota, effectiveCap * 1.05));
      this.state.enrolled = Math.min(capLimit, Math.round(this.state.enrolled * (0.985 + attr * 0.055)));
      if (this.state.cash > 15 && ratio > 22) {
        this.state.faculty = Math.min(this.state.faculty + Math.max(2, Math.round(this.state.faculty * 0.04)), 600);
        this.state.adminStaff = Math.round(this.state.faculty * 0.55);
      }
    }
    const due = this.delayedQueue.filter((d) => d.dueTick <= this.state.tick + 1);
    this.delayedQueue = this.delayedQueue.filter((d) => d.dueTick > this.state.tick + 1);
    for (const d of due) {
      this.state.kpis = this.applyShieldedKpiEffects(d.effects);
      if (d.cashDelta) this.state.cash = Math.round((this.state.cash + d.cashDelta) * 10) / 10;
      this.addLog(d.note);
    }
    for (const cfg of ROLE_CONFIGS) {
      if (this.isRoleInSquad(cfg.id)) continue;
      const primary = cfg.affects[0];
      if (primary && primary !== "KAP" && this.state.kpis[primary] < 58) {
        this.state.kpis[primary] = Math.round(clamp(this.state.kpis[primary] + 0.5, 0, 100));
      }
    }
    this.msHistory.push(this.state.kpis.MS);
    if (this.msHistory.length > 3) this.msHistory.shift();
    if (this.sessionOrigin === "own" || this.sessionOrigin === "challenge") {
      const termKey = String(this.state.tick);
      const curTp = this.scoreBreakdown.totalScore;
      const existing = this.ghostStore[termKey];
      if (!existing || curTp > existing.tp) {
        this.ghostStore[termKey] = { tp: curTp, kpis: { ...this.state.kpis } };
        saveGhostStore(this.ghostStore);
      }
    }
    this.state.tick += 1;
    this.state.year = Math.floor((this.state.tick - 1) / 3) + 1;
    this.termRolesActed.clear();
    this.termCombosTriggered.clear();
    this.termComboLevel = {};
    this.apSpentByRole = {};
    this.nextBuildDiscount = 0;
    for (const rid of this.activeRoleSlots) {
      this.roleAP[rid] = 2;
    }
    const newSeason = this.getSeason();
    this.recomputeDerivedMetrics();
    const board = this.getLeaderboardEntries();
    const playerEntry = board.find((e) => e.isPlayer);
    if (playerEntry && playerEntry.rank < this.lastPlayerRank) {
      this.onRankUp?.(playerEntry.rank);
    }
    if (playerEntry) this.lastPlayerRank = playerEntry.rank;
    if (this.mode === "sprint" && !this.sprintFinished && this.state.tick > SPRINT_MAX_TERMS) {
      this.sprintFinished = true;
      const medal = computeSprintMedal(this.scoreBreakdown.totalScore);
      const finalRank = playerEntry?.rank ?? 1;
      this.addLog(`\u{1F3C1} 10 D\xF6nemlik Sprint tamamland\u0131! Final: ${this.scoreBreakdown.totalScore} TP (${medal.emoji} ${medal.label}, #${finalRank}/${board.length}).`);
      this.pendingSprintFinish = { medal: medal.tier, rank: finalRank };
    }
    this.addLog(`${this.state.year}. Y\u0131l ${this.getSeasonLabel(newSeason)} d\xF6nemi ba\u015Flad\u0131 (Net: ${fin.net >= 0 ? "+" : ""}${fin.net} MB).`);
    if (newSeason === "bahar" && this.state.activeSynergies["senlikAmfisi"]) {
      this.onVisualEvent?.({ kind: "festival", label: "Bahar \u015Eenli\u011Fi ba\u015Flad\u0131!" });
    } else if (newSeason === "yaz") {
      this.onVisualEvent?.({ kind: "graduation", label: "Mezuniyet T\xF6reni \u2014 Kep Atma!" });
    } else {
      this.onVisualEvent?.({ kind: "bell", label: "Yeni d\xF6nem ders zili \xE7ald\u0131" });
    }
    const wRoll = this.rng.next();
    const rainChance = newSeason === "yaz" ? 0.14 : 0.34;
    const nextWeather = wRoll < rainChance ? "yagmurlu" : wRoll < rainChance + 0.32 ? "bulutlu" : "acik";
    if (nextWeather !== this.weather) {
      this.weather = nextWeather;
      this.onWeatherChange?.(nextWeather);
    }
    this.evaluateGardenUnlocks(true);
    this.shownThisTerm = /* @__PURE__ */ new Set();
    this.roleEventsThisTerm = 0;
    this.chanceCache = {};
    this.swipeShownThisTerm = /* @__PURE__ */ new Set();
    this.maybeTriggerBigCampusEvents();
    this.pickNextEvent();
    if (this.pendingSprintFinish) {
      const fin2 = this.pendingSprintFinish;
      this.pendingSprintFinish = null;
      this.recomputeDerivedMetrics();
      this.onSprintFinish?.(this.scoreBreakdown.totalScore, fin2.medal, fin2.rank);
    }
    this.saveToLocalStorage();
    this.onStateChange?.();
  }
  getEmergencyRescueCooldown() {
    return Math.max(0, this.emergencyRescueCooldownUntil - this.state.tick);
  }
  /** YÖK / Mütevelli emergency rescue package: +50 MB (at least back to +5 MB), clears Mali Kayyum, MS -8 / AI -5, 4-term cooldown. */
  requestEmergencyRescue() {
    if (this.sessionOrigin === "champion") return { ok: false, message: "\u015Eampiyon \xF6nizlemesi salt okunurdur." };
    if (!this.bankrupt) return { ok: false, message: "Acil \xF6denek yaln\u0131zca Mali Kayyum d\xF6neminde kullan\u0131labilir." };
    const cd = this.getEmergencyRescueCooldown();
    if (cd > 0) return { ok: false, message: "Acil \xF6denek " + cd + " d\xF6nem sonra tekrar kullan\u0131labilir." };
    const before = this.state.cash;
    let after = Math.round((before + 50) * 10) / 10;
    if (after < 5) after = 5;
    this.state.cash = after;
    this.bankrupt = false;
    this.deepDeficitTerms = 0;
    this.state.negativeCashTerms = 0;
    this.state.supervision = false;
    this.emergencyRescueCooldownUntil = this.state.tick + 4;
    this.state.kpis.MS = Math.round(clamp(this.state.kpis.MS - 8, 0, 100));
    this.state.kpis.AI = Math.round(clamp(this.state.kpis.AI - 5, 0, 100));
    this.recordAction({ term: this.state.tick, type: "emergencyBailout" });
    const granted = Math.round((after - before) * 10) / 10;
    const msg = "\u{1F6DF} Acil \xD6denek al\u0131nd\u0131 (+" + granted.toLocaleString("tr-TR") + " MB). Mali Kayyum kalkt\u0131; MS -8, AI -5. Yeni d\xF6nem gelirleriyle toparlanmaya devam edin.";
    this.addLog(msg);
    this.recomputeDerivedMetrics();
    this.saveToLocalStorage();
    this.onStateChange?.();
    return { ok: true, message: msg };
  }
  setActiveRole(roleId) {
    if (!VALID_ROLE_IDS.has(roleId) || this.sessionOrigin === "champion") return;
    const alreadyActive = this.state.activeRole === roleId;
    let squadNotice = null;
    if (!this.isRoleInSquad(roleId)) {
      const maxSlots = this.getMaxSlots();
      const spent = this.apSpentByRole[roleId] ?? 0;
      const remAp = Math.max(0, 2 - spent);
      const cfg = this.getRoleConfig(roleId);
      if (this.activeRoleSlots.length < maxSlots) {
        this.activeRoleSlots.push(roleId);
        this.roleAP[roleId] = remAp;
        squadNotice = `\u2705 ${cfg.name} kadroya al\u0131nd\u0131.`;
      } else {
        const nonRector = this.activeRoleSlots.filter((r) => r !== "rektor");
        const evict = nonRector.find((r) => this.getRoleAP(r) <= 0) ?? nonRector[0] ?? this.activeRoleSlots[0];
        const evictIdx = this.activeRoleSlots.indexOf(evict);
        if (evictIdx !== -1) {
          this.activeRoleSlots.splice(evictIdx, 1);
          delete this.roleAP[evict];
        }
        this.activeRoleSlots.push(roleId);
        this.roleAP[roleId] = remAp;
        squadNotice = `\u{1F504} ${cfg.name} kadroya al\u0131nd\u0131.`;
      }
    }
    if (alreadyActive && !squadNotice) return;
    this.recordAction({ term: this.state.tick, type: "setActiveRole", role: roleId });
    this.state.activeRole = roleId;
    this.pickNextEvent(roleId);
    if (squadNotice) this.onToast?.(squadNotice, "info");
    this.saveToLocalStorage();
    this.onStateChange?.();
  }
  performRoleAction(actionId) {
    if (this.sessionOrigin === "champion") return { ok: false, message: "\u015Eampiyon \xF6nizlemesi salt okunurdur." };
    const role = this.getRoleConfig();
    const action = role.actions.find((a) => a.id === actionId);
    if (!action) return { ok: false, message: "Aksiyon bulunamad\u0131" };
    const key = `${role.id}:${action.id}`;
    const readyAt = this.roleActionCooldowns[key] ?? 0;
    if (this.state.tick < readyAt) {
      return { ok: false, message: `Bu aksiyon ${readyAt - this.state.tick} d\xF6nem sonra tekrar haz\u0131r.` };
    }
    if (!this.isRoleInSquad(role.id)) {
      return { ok: false, message: `${role.name} aktif kadroda de\u011Fil. \xD6nce "Kadroya Al" ile slota ekleyin.` };
    }
    const apLeft = this.getRoleAP(role.id);
    if (apLeft <= 0) {
      return { ok: false, message: `${role.name} bu d\xF6nem t\xFCm Eylem Puanlar\u0131n\u0131 (2/2 AP) kulland\u0131.` };
    }
    if (this.isActionLockedByOvercrowding(role.id, action.id)) {
      const ratio = (this.state.enrolled / Math.max(1, this.state.faculty)).toFixed(1);
      return {
        ok: false,
        message: `\u26A0\uFE0F A\u015F\u0131r\u0131 kalabal\u0131k kilidi (${ratio}:1 > 35:1)! Kontenjan/kay\u0131t art\u0131ran aksiyonlar kilitli; \xF6nce akademisyen kadrosu art\u0131r\u0131n.`
      };
    }
    const actionCost = this.getRoleActionCost(role.id, action.id);
    if (actionCost > 0 && Math.round((this.state.cash - actionCost) * 10) / 10 < _SimulationEngine.ACTION_CASH_FLOOR) {
      return { ok: false, message: this.insufficientBudgetMessage(actionCost) };
    }
    const repEntry = this.actionRepeatCounts[key];
    const streak = repEntry && this.state.tick - repEntry.lastTick <= 2 ? repEntry.streak + 1 : 1;
    this.actionRepeatCounts[key] = { lastTick: this.state.tick, streak };
    const repeatFactor = streak >= 4 ? 0.15 : streak === 3 ? 0.5 : 1;
    const prog = this.characterProgress[role.id];
    const levelMult = getLevelEffectMultiplier(prog.level);
    const totalMult = levelMult * repeatFactor;
    this.apSpentByRole[role.id] = (this.apSpentByRole[role.id] ?? 0) + 1;
    this.roleAP[role.id] = Math.max(0, 2 - this.apSpentByRole[role.id]);
    this.roleActionCooldowns[key] = this.state.tick + Math.max(1, action.cooldownTerms);
    this.lastInvestmentTick = this.state.tick;
    this.termRolesActed.add(role.id);
    let msg = `${role.name}: ${action.label} uyguland\u0131.`;
    let positiveKpiGain = 0;
    const addCash = (d) => {
      const scaled = d > 0 ? d * totalMult : d;
      this.state.cash = Math.round((this.state.cash + scaled) * 10) / 10;
    };
    const addKpi = (k, d) => {
      const scaled = d > 0 ? Math.max(1, Math.round(d * totalMult)) : d;
      if (scaled > 0) positiveKpiGain += scaled;
      this.state.kpis[k] = Math.round(clamp(this.state.kpis[k] + scaled, 0, 100));
    };
    switch (role.id) {
      case "rektor":
        if (action.id === "butce") {
          addKpi("MS", 4);
          addKpi("PM", 1);
          msg = "Y\u0131ll\u0131k b\xFCt\xE7e onayland\u0131 (MS +4, PM +1).";
        } else if (action.id === "kadro") {
          this.state.faculty += 6;
          this.state.adminStaff = Math.round(this.state.faculty * 0.55);
          addCash(-4);
          addKpi("AK", 3);
          msg = "Yeni akademisyen kadrolar\u0131 tahsis edildi (+6 Akad., -4 MB, AK +3).";
        } else if (action.id === "oncelik") {
          addKpi("AI", 4);
          addKpi("AC", 2);
          addCash(-2);
          msg = "Stratejik \xF6ncelik paketi ilan edildi (AI +4, AC +2, -2 MB).";
        } else {
          addCash(12);
          addKpi("PM", -2);
          addKpi("OM", -1);
          msg = "Acil kriz paketi a\xE7\u0131ld\u0131 (+12 MB, PM -2, OM -1).";
        }
        break;
      case "dekan":
        if (action.id === "pay") {
          addCash(-3);
          addKpi("PM", 4);
          addKpi("AK", 2);
          msg = "Fak\xFClte b\xFCt\xE7e pay\u0131 b\xF6l\xFCmlere da\u011F\u0131t\u0131ld\u0131 (-3 MB, PM +4, AK +2).";
        } else if (action.id === "akred") {
          addCash(-2.5);
          addKpi("AK", 5);
          addKpi("AI", 2);
          msg = "Program akreditasyonu ba\u015Fvurusu yap\u0131ld\u0131 (-2.5 MB, AK +5, AI +2).";
        } else if (action.id === "kadroTalep") {
          this.state.faculty += 3;
          this.state.adminStaff = Math.round(this.state.faculty * 0.55);
          addCash(-2);
          addKpi("AK", 2);
          addKpi("OM", 1);
          msg = "\xD6\u011Fretim \xFCyesi talebi kar\u015F\u0131land\u0131 (+3 Akad., -2 MB, AK +2, OM +1).";
        } else {
          addCash(1.5);
          addKpi("AI", 3);
          addKpi("AC", 2);
          msg = `Dekanl\u0131k: ${action.label} (AI +3, AC +2, +1.5 MB).`;
        }
        break;
      case "bolum":
        if (action.id === "yuk") {
          addKpi("PM", 4);
          addKpi("AK", 1);
          msg = "Ders y\xFCk\xFC dengelendi (PM +4, AK +1).";
        } else if (action.id === "kont") {
          this.state.quota += 120;
          addKpi("MS", 2);
          addKpi("OM", -1);
          msg = "B\xF6l\xFCm kontenjan \xF6nerisi sunuldu (+120 Kontenjan, MS +2, OM -1).";
        } else {
          addKpi("AK", 3);
          addKpi("AC", 2);
          addCash(-1);
          msg = `B\xF6l\xFCm giri\u015Fimi: ${action.label} (AK +3, AC +2, -1 MB).`;
        }
        break;
      case "profesor":
        if (action.id === "bap") {
          addCash(3);
          addKpi("AC", 3);
          msg = "BAP projesi kabul edildi (+3.0 MB, AC +3).";
        } else if (action.id === "tubitak") {
          addCash(5.5);
          addKpi("AC", 5);
          addKpi("AI", 2);
          addKpi("PM", -1);
          msg = "T\xDCB\u0130TAK / AB d\u0131\u015F fonlu proje kazan\u0131ld\u0131 (+5.5 MB, AC +5, AI +2, PM -1).";
        } else {
          addKpi("AI", 4);
          addKpi("AK", 2);
          msg = "Q1 dergide nitelikli yay\u0131n \xFCretildi (AI +4, AK +2).";
        }
        break;
      case "ogrenci":
        if (action.id === "talep") {
          addKpi("OM", 4);
          addKpi("PM", -1);
          msg = "\xD6\u011Frenci talep g\xFCndemi Senato'ya ta\u015F\u0131nd\u0131 (OM +4, PM -1).";
        } else if (action.id === "kulup") {
          addCash(-1.5);
          addKpi("OM", 5);
          addKpi("AI", 1);
          msg = "Kul\xFCp ve kamp\xFCs etkinli\u011Fi d\xFCzenlendi (OM +5, AI +1, -1.5 MB).";
        } else {
          addKpi("AK", 3);
          addKpi("OM", 2);
          msg = "\xD6\u011Frenci geri bildirim anketi raporland\u0131 (AK +3, OM +2).";
        }
        break;
      case "genelsekreter":
        if (action.id === "idari") {
          addKpi("PM", 4);
          addCash(-1);
          msg = "\u0130dari personel birimler aras\u0131 dengelendi (PM +4, -1 MB).";
        } else if (action.id === "gundem") {
          addKpi("AK", 2);
          addKpi("AI", 2);
          msg = "Kurul g\xFCndemi h\u0131zla y\xFCr\xFCrl\xFC\u011Fe al\u0131nd\u0131 (AK +2, AI +2).";
        } else {
          addCash(3.5);
          addKpi("MS", 3);
          msg = "Sat\u0131n alma ve ihale s\xFCre\xE7leri optimize edildi (+3.5 MB, MS +3).";
        }
        break;
      case "oidb":
        if (action.id === "doluluk") {
          this.state.enrolled += 110;
          addKpi("MS", 2);
          msg = "Kontenjan doluluk kampanyas\u0131 tamamland\u0131 (+110 \xD6\u011Frenci, MS +2).";
        } else if (action.id === "takvim") {
          addKpi("OM", 3);
          addKpi("PM", 2);
          msg = "Akademik takvim \xF6\u011Frenci ve akademisyen dostu d\xFCzenlendi (OM +3, PM +2).";
        } else {
          this.state.enrolled += 60;
          addKpi("AI", 3);
          addCash(2);
          msg = "Uluslararas\u0131 \xF6\u011Frenci kayd\u0131 artt\u0131 (+60 \xD6\u011Frenci, AI +3, +2.0 MB).";
        }
        break;
      case "sks":
        if (action.id === "yemek") {
          addCash(-2);
          addKpi("OM", 5);
          msg = "Yemekhane ve yurt kalitesi art\u0131r\u0131ld\u0131 (-2.0 MB, OM +5).";
        } else if (action.id === "burs") {
          addCash(-3);
          addKpi("OM", 4);
          addKpi("AI", 2);
          msg = "\u0130htiya\xE7 ve ba\u015Far\u0131 burslar\u0131 da\u011F\u0131t\u0131ld\u0131 (-3.0 MB, OM +4, AI +2).";
        } else {
          addCash(-2.5);
          addKpi("OM", 5);
          addKpi("PM", 2);
          this.onVisualEvent?.({ kind: "festival", label: "SKS Kamp\xFCs \u015Eenli\u011Fi!" });
          msg = "SKS \u015Eenlik ve spor etkinli\u011Fi d\xFCzenlendi (-2.5 MB, OM +5, PM +2).";
        }
        break;
      case "strateji":
        if (action.id === "rapor") {
          addKpi("MS", 4);
          addKpi("AK", 1);
          msg = "B\xFCt\xE7e ger\xE7ekle\u015Fme raporu ve \u015Feffafl\u0131k \xF6zeti yay\u0131nland\u0131 (MS +4, AK +1).";
        } else if (action.id === "aktarim") {
          addCash(6);
          addKpi("MS", 3);
          addKpi("PM", -1);
          msg = "\xD6denek aktar\u0131m\u0131 ve tasarruf sa\u011Fland\u0131 (+6.0 MB, MS +3, PM -1).";
        } else {
          addCash(2.5);
          addKpi("MS", 3);
          msg = "Yat\u0131r\u0131m uygunluk denetimi gereksiz giderleri \xF6nledi (+2.5 MB, MS +3).";
        }
        break;
      case "yapi":
        if (action.id === "insaat") {
          addKpi("OM", 3);
          addCash(-1.5);
          msg = "Kamp\xFCs altyap\u0131 iyile\u015Ftirmesi h\u0131zland\u0131r\u0131ld\u0131 (-1.5 MB, OM +3).";
        } else if (action.id === "bakim") {
          addCash(-2);
          addKpi("OM", 3);
          addKpi("PM", 3);
          msg = "Kamp\xFCs bak\u0131m-onar\u0131m program\u0131 tamamland\u0131 (-2.0 MB, OM +3, PM +3).";
        } else {
          addCash(4);
          addKpi("MS", 4);
          addKpi("AI", 1);
          msg = "Enerji verimlili\u011Fi projesiyle bak\u0131m gideri d\xFC\u015Ft\xFC (+4.0 MB, MS +4, AI +1).";
        }
        break;
    }
    const miniGoalBonus = prog.actionCount > 0 && (prog.actionCount + 1) % 3 === 0 ? 25 : 0;
    const activeChar = this.getAssignedCharacter(role.id);
    if (activeChar.perk.kpiBonus) {
      for (const [k, bonus] of Object.entries(activeChar.perk.kpiBonus)) {
        if (bonus && bonus > 0) addKpi(k, bonus);
      }
    }
    const charKpMult = 1 + (activeChar.perk.kpBonusPct ?? 0);
    const deltaKp = Math.max(2, Math.round((10 + miniGoalBonus + positiveKpiGain * 4) * repeatFactor * charKpMult));
    this.characterXp[activeChar.id] = (this.characterXp[activeChar.id] ?? 0) + deltaKp;
    prog.actionCount += 1;
    this.awardCharacterKp(role.id, deltaKp);
    if (repeatFactor < 1) {
      msg += ` (Tekrar s\xF6n\xFCmlemesi %${Math.round(repeatFactor * 100)})`;
    }
    this.addLog(msg);
    const triggeredCombo = this.evaluateDecisionChainCombos();
    this.recordAction({ term: this.state.tick, type: "roleAction", role: role.id, act: action.id });
    this.recomputeDerivedMetrics();
    this.evaluateGardenUnlocks(true);
    this.onToast?.(triggeredCombo ? `${triggeredCombo} \xB7 ${msg}` : msg, "success");
    this.saveToLocalStorage();
    this.onStateChange?.();
    return { ok: true, message: msg };
  }
  awardCharacterKp(roleId, deltaKp) {
    const prog = this.characterProgress[roleId];
    if (!prog) return;
    const prevLvl = prog.level;
    prog.kp += Math.max(0, Math.round(deltaKp));
    prog.level = computeLevelFromKp(prog.kp);
    prog.badges = getUnlockedBadges(roleId, prog.level);
    if (prog.level > prevLvl) {
      const lvlMsg = `\u2B06\uFE0F ${ROLE_META[roleId].shortLabel} Sv. ${prog.level} oldu!`;
      this.addLog(lvlMsg);
    }
  }
  evaluateDecisionChainCombos() {
    for (const combo of COMBO_DEFS) {
      const acted = combo.roles.filter((r) => this.termRolesActed.has(r));
      if (acted.length < combo.minRoles) continue;
      const prevLevel = this.termComboLevel[combo.id] ?? 0;
      if (acted.length <= prevLevel) continue;
      this.termComboLevel[combo.id] = acted.length;
      this.termCombosTriggered.add(combo.id);
      this.combosTriggered.add(combo.id);
      const isFull = acted.length === combo.roles.length;
      const isUpgradeToFull = prevLevel >= combo.minRoles && isFull;
      if (combo.id === "projeHatti") {
        if (prevLevel === 0) this.state.kpis.AC = Math.round(clamp(this.state.kpis.AC + 4, 0, 100));
      } else if (combo.id === "akreditasyonHatti") {
        const deltaAk = isUpgradeToFull ? 2 : isFull ? 5 : 3;
        this.state.kpis.AK = Math.round(clamp(this.state.kpis.AK + deltaAk, 0, 100));
      } else if (combo.id === "kampusYasamiHatti") {
        if (isUpgradeToFull) {
          this.state.kpis.OM = Math.round(clamp(this.state.kpis.OM + 1, 0, 100));
        } else {
          this.state.kpis.OM = Math.round(clamp(this.state.kpis.OM + (isFull ? 4 : 3), 0, 100));
          this.state.kpis.AI = Math.round(clamp(this.state.kpis.AI + 2, 0, 100));
        }
      } else if (combo.id === "hizliYatirimHatti") {
        this.nextBuildDiscount = 0.08;
        if (prevLevel === 0) this.state.kpis.PM = Math.round(clamp(this.state.kpis.PM + 2, 0, 100));
        else if (isUpgradeToFull) this.state.kpis.PM = Math.round(clamp(this.state.kpis.PM + 1, 0, 100));
      }
      if (isUpgradeToFull) {
        for (const r of acted) {
          if (this.characterProgress[r].comboCount === 0 || r === this.state.activeRole) {
            this.characterProgress[r].comboCount += 1;
            this.awardCharacterKp(r, 15);
          }
        }
        this.onComboAudio?.(3);
        const banner2 = `${combo.emoji} TAM KOMBO (3/3): ${combo.name} (${combo.bonusText})`;
        this.addLog(banner2);
        return banner2;
      }
      for (const r of acted) {
        this.characterProgress[r].comboCount += 1;
        this.awardCharacterKp(r, 15);
      }
      this.onComboAudio?.(isFull ? 3 : 2);
      const banner = `${combo.emoji} Kombo: ${combo.name} (${combo.bonusText})`;
      this.addLog(banner);
      return banner;
    }
    return null;
  }
  pickNextEvent(preferRole) {
    if (this.eventRulesVersion === EVENT_RULES_V1) {
      this.pickNextEventLegacy(preferRole);
      return;
    }
    this.rng.next();
    const chosen = pickVariedEvent({
      events: ALL_EVENTS,
      campus: this.campusVarietyView(),
      preferRole,
      cooldowns: this.usedEventCooldowns,
      shows: this.eventShows,
      shownThisTerm: this.shownThisTerm,
      decisions: this.eventDecisions,
      historyIds: this.historyIds(),
      followUps: this.followUpQueue,
      roleEventsThisTerm: this.roleEventsThisTerm,
      chanceCache: this.chanceCache,
      rng: this.eventRng
    });
    this.currentEvent = chosen;
    this.roleDialogueNodeId = chosen?.type === "rol_olayi" ? chosen.startNode : null;
    if (chosen) {
      this.shownThisTerm.add(chosen.id);
      this.eventShows = rememberShow(this.eventShows, chosen, this.state.tick);
      if (chosen.type === "rol_olayi") this.roleEventsThisTerm += 1;
      this.followUpQueue = this.followUpQueue.filter((q) => q.id !== chosen.id);
    }
  }
  pickNextEventLegacy(preferRole) {
    const season = this.getSeason();
    const role = preferRole ?? this.state.activeRole;
    const eligible = ALL_EVENTS.filter((ev) => {
      const cd = this.usedEventCooldowns[ev.id] ?? 0;
      if (this.state.tick < cd) return false;
      if (ev.type === "karar_karti") {
        return ev.seasons.includes(season);
      }
      if (ev.type === "senato_gundemi") {
        return ev.seasons.includes(season);
      }
      if (ev.type === "rol_olayi") {
        return ev.role === role;
      }
      return false;
    });
    const roleMatched = eligible.filter((ev) => {
      if (ev.type === "rol_olayi") return ev.role === role;
      if (ev.type === "karar_karti" || ev.type === "senato_gundemi") {
        return ev.roles.includes(role);
      }
      return false;
    });
    const pool = roleMatched.length > 0 ? roleMatched : eligible.length > 0 ? eligible : ALL_EVENTS.filter((e) => e.type === "karar_karti");
    const chosen = pool.length > 0 ? pool[this.rng.nextInt(pool.length)] : null;
    this.currentEvent = chosen;
    this.roleDialogueNodeId = chosen?.type === "rol_olayi" ? chosen.startNode : null;
  }
  checkPaidChoice(cost) {
    if (cost > 0 && Math.round((this.state.cash - cost) * 10) / 10 < _SimulationEngine.ACTION_CASH_FLOOR) {
      return this.insufficientBudgetMessage(cost);
    }
    return null;
  }
  resolveDecisionChoice(card, choiceId) {
    if (this.sessionOrigin === "champion") return "\u015Eampiyon \xF6nizlemesi salt okunurdur.";
    const choice = card.choices.find((c) => c.id === choiceId);
    if (!choice) return "";
    if (choice.cashDelta && choice.cashDelta < 0) {
      const refusal = this.checkPaidChoice(-choice.cashDelta);
      if (refusal) {
        this.onToast?.(refusal, "warn");
        return refusal;
      }
    }
    this.state.kpis = this.applyShieldedKpiEffects(choice.effects);
    if (choice.cashDelta) {
      this.state.cash = Math.round((this.state.cash + choice.cashDelta) * 10) / 10;
    }
    if (choice.delayed) {
      for (const d of choice.delayed) {
        this.delayedQueue.push({
          dueTick: this.state.tick + d.afterTerms,
          effects: d.effects,
          cashDelta: d.cashDelta,
          note: d.note
        });
      }
    }
    this.recordAction({ term: this.state.tick, type: "decision", id: card.id, choice: choiceId });
    this.lastInvestmentTick = this.state.tick;
    this.usedEventCooldowns[card.id] = this.state.tick + (this.eventRulesVersion === EVENT_RULES_V2 ? eventCooldownTerms(card) : Math.max(2, card.cooldownTerms));
    this.recordDecision(card.id, choiceId);
    this.addLog(`${card.title}: ${choice.outcome}`);
    this.recomputeDerivedMetrics();
    this.pickNextEvent();
    this.saveToLocalStorage();
    this.onStateChange?.();
    return choice.outcome;
  }
  resolveSenateOption(agenda, lobbyId) {
    if (this.sessionOrigin === "champion") return { outcome: "salt_okunur", text: "\u015Eampiyon \xF6nizlemesi salt okunurdur." };
    const opt = agenda.lobbyOptions.find((l) => l.id === lobbyId) ?? agenda.lobbyOptions[0];
    if (opt.cost?.cash) {
      const refusal = this.checkPaidChoice(opt.cost.cash);
      if (refusal) {
        this.onToast?.(refusal, "warn");
        return { outcome: "yetersiz", text: refusal };
      }
    }
    if (opt.cost?.cash) {
      this.state.cash = Math.round((this.state.cash - opt.cost.cash) * 10) / 10;
    }
    const result = resolveSenateVote(agenda, opt.supportShift);
    const effects = agenda.outcomeEffects[result] ?? {};
    const scaled = {};
    const scale = result === "kabul" && opt.effectScale ? opt.effectScale : 1;
    for (const [k, v] of Object.entries(effects)) {
      scaled[k] = Math.round((v ?? 0) * scale);
    }
    this.state.kpis = applyEffects(this.state.kpis, scaled);
    this.recordAction({ term: this.state.tick, type: "senate", id: agenda.id, lobby: lobbyId });
    this.lastInvestmentTick = this.state.tick;
    this.usedEventCooldowns[agenda.id] = this.state.tick + (this.eventRulesVersion === EVENT_RULES_V2 ? eventCooldownTerms(agenda) : Math.max(3, agenda.cooldownTerms));
    this.recordDecision(agenda.id, lobbyId);
    const text = agenda.outcomes[result];
    this.addLog(`Senato (${result.toUpperCase()}): ${agenda.title} \u2014 ${text}`);
    this.recomputeDerivedMetrics();
    this.pickNextEvent();
    this.saveToLocalStorage();
    this.onStateChange?.();
    return { outcome: result, text };
  }
  advanceRoleDialogue(ev, choiceId) {
    const node = ev.nodes[this.roleDialogueNodeId ?? ev.startNode];
    if (!node) return { finished: true };
    const choice = node.choices.find((c) => c.id === choiceId);
    if (!choice) return { finished: true };
    if (choice.cashDelta && choice.cashDelta < 0) {
      const refusal = this.checkPaidChoice(-choice.cashDelta);
      if (refusal) {
        this.onToast?.(refusal, "warn");
        return { finished: false };
      }
    }
    if (choice.effects) {
      this.state.kpis = applyEffects(this.state.kpis, choice.effects);
    }
    if (choice.cashDelta) {
      this.state.cash = Math.round((this.state.cash + choice.cashDelta) * 10) / 10;
    }
    if (choice.next) {
      this.recordAction({ term: this.state.tick, type: "dialogue", id: ev.id, node: node.id, choice: choiceId });
      this.roleDialogueNodeId = choice.next;
      this.onStateChange?.();
      return { finished: false };
    }
    const outcome = choice.outcome ?? "Karar\u0131n\u0131z kayda ge\xE7ti.";
    this.recordAction({ term: this.state.tick, type: "dialogue", id: ev.id, node: node.id, choice: choiceId });
    this.usedEventCooldowns[ev.id] = this.state.tick + (this.eventRulesVersion === EVENT_RULES_V2 ? eventCooldownTerms(ev) : 3);
    this.recordDecision(ev.id, choiceId);
    this.addLog(`${ev.title}: ${outcome}`);
    this.recomputeDerivedMetrics();
    this.pickNextEvent();
    this.saveToLocalStorage();
    this.onStateChange?.();
    return { finished: true, outcome };
  }
  getBigCampusEvents() {
    return ALL_EVENTS.filter((e) => e.type === "buyuk_olay");
  }
  getCelebrationStatus(kind) {
    const cost = kind === "graduation" ? 2 : 2.5;
    const readyAt = this.celebrationCooldowns[kind] ?? 0;
    const remainingTerms = Math.max(0, readyAt - this.state.tick);
    return { ready: remainingTerms === 0 && this.state.cash >= cost, remainingTerms, cost };
  }
  triggerCelebration(kind) {
    const status = this.getCelebrationStatus(kind);
    if (status.remainingTerms > 0) {
      const msg = `Bu t\xF6ren ${status.remainingTerms} d\xF6nem sonra tekrar d\xFCzenlenebilir (y\u0131lda 1 kez).`;
      this.onToast?.(msg, "warn");
      return { ok: false, message: msg };
    }
    if (this.state.cash < status.cost) {
      const msg = `T\xF6ren organizasyonu i\xE7in en az ${status.cost} MB b\xFCt\xE7e gerekir.`;
      this.onToast?.(msg, "warn");
      return { ok: false, message: msg };
    }
    this.recordAction({ term: this.state.tick, type: "celebration", kind });
    this.state.cash = Math.round((this.state.cash - status.cost) * 10) / 10;
    this.celebrationCooldowns[kind] = this.state.tick + 3;
    this.lastInvestmentTick = this.state.tick;
    if (kind === "graduation") {
      this.state.kpis.AI = clamp(this.state.kpis.AI + 2, 0, 100);
      this.state.kpis.OM = clamp(this.state.kpis.OM + 3, 0, 100);
      this.onVisualEvent?.({ kind: "graduation", label: "Mezuniyet T\xF6reni \u2014 Kep Atma!" });
      const msg = "\u{1F393} Mezuniyet T\xF6reni ba\u015Flad\u0131 (-2.0 MB, AI +2, OM +3)!";
      this.onToast?.(msg, "success");
      this.saveToLocalStorage();
      this.onStateChange?.();
      return { ok: true, message: msg };
    } else {
      this.state.kpis.OM = clamp(this.state.kpis.OM + 4, 0, 100);
      this.onVisualEvent?.({ kind: "festival", label: "Bahar \u015Eenli\u011Fi!" });
      const msg = "\u{1F389} Bahar \u015Eenli\u011Fi ba\u015Flad\u0131 (-2.5 MB, OM +4)!";
      this.onToast?.(msg, "success");
      this.saveToLocalStorage();
      this.onStateChange?.();
      return { ok: true, message: msg };
    }
  }
  addLog(text) {
    this.state.log.unshift({ tick: this.state.tick, text });
    if (this.state.log.length > 30) this.state.log.pop();
  }
  getLeaderboardEntries() {
    const raw = [
      {
        id: "player",
        name: this.universityName,
        shortName: this.playerName,
        profile: this.state.profile,
        personality: this.mode === "sprint" ? this.sprintFinished || this.state.tick > SPRINT_MAX_TERMS ? this.state.tick > SPRINT_MAX_TERMS ? `Sprint Bitti \xB7 D\xF6nem ${this.state.tick} (Sprint Sonras\u0131)` : `D\xF6nem ${SPRINT_MAX_TERMS}/${SPRINT_MAX_TERMS} (Bitti)` : `10 D\xF6nem Sprint \xB7 D.${this.state.tick}/${SPRINT_MAX_TERMS}` : "Oyuncu",
        focusKpis: ["AI", "AK"],
        tp: this.scoreBreakdown.totalScore,
        tier: this.state.level,
        isPlayer: true
      },
      ...AI_RIVALS.map((r) => {
        const tp = computeRivalTpAtTick(r, this.seed, this.state.tick);
        const tier = tp >= 1200 ? 5 : tp >= 980 ? 4 : tp >= 780 ? 3 : tp >= 620 ? 2 : 1;
        return {
          id: r.id,
          name: r.name,
          shortName: r.shortName,
          profile: r.profile,
          personality: r.personality,
          focusKpis: [...r.focusKpis],
          tp,
          tier,
          isPlayer: false
        };
      })
    ];
    raw.sort((a, b) => b.tp - a.tp || (a.isPlayer ? -1 : 1));
    return raw.map((e, i) => ({
      ...e,
      rank: i + 1,
      gapToAbove: i === 0 ? 0 : Math.max(0, raw[i - 1].tp - e.tp)
    }));
  }
  getGhostKpisForCurrentTerm() {
    const stored = this.ghostStore[String(this.state.tick)];
    if (stored) return { kpis: stored.kpis, sourceLabel: "En \u0130yi Ko\u015Fun" };
    return { kpis: getFallbackGhostKpis(this.state.tick), sourceLabel: "Referans Hedef" };
  }
  encodeCurrentChallengeHash() {
    return encodeChallengeHash({
      v: 1,
      seed: this.seed,
      scenario: this.scenario,
      profile: this.state.profile,
      challengerName: this.playerName,
      challengerUni: this.universityName,
      targetTp: this.scoreBreakdown.totalScore,
      mode: "sprint",
      ...this.growthLegacy ? {} : { gv: 2 }
    });
  }
  /** Kademe 3: Answer an Encyclopedia Quiz question with anti-exploit once-per-question KP cap. */
  answerQuizQuestion(questionId, choiceIndex) {
    if (this.sessionOrigin === "champion") return { correct: false, kpAwarded: 0, alreadyAnswered: false, explanation: "\u015Eampiyon \xF6nizlemesi salt okunurdur." };
    const q = ENCYCLOPEDIA_QUIZ.find((item) => item.id === questionId);
    if (!q) {
      return { correct: false, kpAwarded: 0, alreadyAnswered: false, explanation: "Soru bulunamad\u0131." };
    }
    const correct = choiceIndex === q.correctIndex;
    const alreadyAnswered = this.quizAnsweredIds.has(q.id);
    let kpAwarded = 0;
    if (correct && !alreadyAnswered) {
      this.quizAnsweredIds.add(q.id);
      this.recordAction({ term: this.state.tick, type: "quiz", q: q.id, choice: choiceIndex });
      kpAwarded = QUIZ_KP_REWARD;
      this.awardCharacterKp(this.state.activeRole, kpAwarded);
      this.recomputeDerivedMetrics();
      this.evaluateGardenUnlocks(true);
      this.saveToLocalStorage();
      this.onStateChange?.();
    }
    return { correct, kpAwarded, alreadyAnswered, explanation: q.explanation };
  }
  /** Kademe 3: Evaluates all 12 Achievement Garden milestones against live campus progress. */
  evaluateGardenUnlocks(notify = true) {
    const s = this.state;
    const k = s.kpis;
    const bTypes = new Set(this.buildings.map((b) => b.type));
    const totalActions = Object.values(this.characterProgress).reduce((acc, p) => acc + p.actionCount, 0);
    const rules = {
      bahce_bilgelik_cinari: k.AC >= 58 || totalActions >= 2,
      bahce_mezunlar_banki: s.tick >= 2 || this.buildings.length >= 6,
      bahce_proje_heykeli: k.AC >= 64 || bTypes.has("laboratuvar"),
      bahce_akreditasyon_plaket_duvari: k.AK >= 60 || this.combosTriggered.has("akreditasyonHatti"),
      bahce_acik_hava_laboratuvari: this.discoveredSynergies.size >= 2 || this.buildings.filter((b) => b.type === "laboratuvar").length >= 2,
      bahce_gunes_paneli_cardagi: bTypes.has("avlu") && bTypes.has("kafe"),
      bahce_mezunlar_cesmesi: s.cash >= 115 || s.level >= 2,
      bahce_odul_kuresi: k.AI >= 70 && k.AC >= 65,
      bahce_ogrenci_dostu_salincak: k.OM >= 65 || bTypes.has("spor"),
      bahce_erasmus_dunya_kuresi: this.quizAnsweredIds.size >= 3 || k.AI >= 62,
      bahce_dayanisma_taslari: k.MS >= 65 && k.PM >= 60,
      bahce_sprint_sampiyon_kubbesi: this.sprintFinished && this.scoreBreakdown.totalScore >= 900
    };
    const newlyUnlocked = [];
    for (const m of GARDEN_MILESTONES) {
      if (!this.unlockedGardenIds.has(m.id) && rules[m.id]) {
        this.unlockedGardenIds.add(m.id);
        newlyUnlocked.push(m);
        if (notify) {
          this.onGardenUnlock?.(m);
          this.onToast?.(`\u{1F333} Ba\u015Far\u0131 Bah\xE7esi: "${m.name}" a\xE7\u0131ld\u0131!`, "success");
        }
      }
    }
    return newlyUnlocked;
  }
  getGardenStatus() {
    const newly = this.evaluateGardenUnlocks(false);
    if (newly.length > 0) {
      this.onGardenUnlock?.(newly[0]);
      this.onStateChange?.();
    }
    const items = GARDEN_MILESTONES.map((m) => ({
      ...m,
      unlocked: this.unlockedGardenIds.has(m.id)
    }));
    return { unlockedCount: this.unlockedGardenIds.size, total: GARDEN_MILESTONES.length, items };
  }
  swipeDepth = 0;
  recordAction(act) {
    if (this.replaying) return;
    if (this.swipeDepth > 0 && (act.type === "place" || act.type === "advanceTerm")) return;
    if (this.actionLog.length < 500) this.actionLog.push(act);
  }
  exportReplayBundle() {
    return {
      v: 1,
      seed: this.seed,
      mode: this.mode,
      scenario: this.scenario,
      profile: this.state.profile,
      playerName: this.playerName,
      universityName: this.universityName,
      claimedTp: this.scoreBreakdown.totalScore,
      actions: this.actionLog.slice(0, 500),
      eventRules: this.eventRulesVersion,
      ...this.growthLegacy ? {} : { gv: 2 }
    };
  }
  /** Kademe 5: Enter read-only Champion Campus preview without overwriting primary localStorage. */
  async enterChampionVisit(universityName, campusHash) {
    if (this.sessionOrigin !== "champion") {
      this.previousSessionOrigin = this.sessionOrigin;
      this.ownCampusBackup = this.exportSavePayload();
    }
    const payload = await this.decodeShareHash(campusHash);
    if (!payload) return false;
    this.sessionOrigin = "champion";
    this.visitingChampionName = universityName;
    const ok = this.applySavePayload(payload);
    if (ok) {
      this.onToast?.(`\u{1F3DB}\uFE0F \u015Eampiyon Ziyareti: ${universityName} kamp\xFCs\xFC \xF6nizleniyor.`, "info");
    }
    return ok;
  }
  /** Kademe 5: Exit Champion Campus visit and restore player's own campus cleanly. */
  exitChampionVisit() {
    if (this.sessionOrigin !== "champion") return false;
    this.sessionOrigin = this.previousSessionOrigin === "champion" ? "own" : this.previousSessionOrigin;
    this.visitingChampionName = null;
    if (this.ownCampusBackup) {
      const backup = this.ownCampusBackup;
      this.ownCampusBackup = null;
      const ok = this.applySavePayload(backup);
      if (ok) this.onToast?.("\u{1F393} Kendi kamp\xFCs\xFCne geri d\xF6nd\xFCn!", "success");
      return ok;
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const ok = this.applySavePayload(parsed);
        if (ok) this.onToast?.("\u{1F393} Kendi kamp\xFCs\xFCne geri d\xF6nd\xFCn!", "success");
        return ok;
      }
    } catch {
    }
    return false;
  }
  adoptSharedSessionAsOwn() {
    this.sessionOrigin = "own";
    this.saveToLocalStorage();
    this.onStateChange?.();
  }
  exportSavePayload() {
    return {
      v: 1,
      name: this.universityName,
      profile: this.state.profile,
      tick: this.state.tick,
      cash: this.state.cash,
      enrolled: this.state.enrolled,
      faculty: this.state.faculty,
      activeRole: this.state.activeRole,
      kpis: { ...this.state.kpis },
      discovered: [...this.discoveredSynergies],
      buildings: this.buildings.map((b) => ({
        t: b.type,
        x: b.x,
        z: b.z,
        r: b.rotation,
        ...typeof b.paidCost === "number" && b.paidCost !== BUILDING_DEFS[b.type].cost ? { p: b.paidCost } : {}
      })),
      celebrationCooldowns: { ...this.celebrationCooldowns },
      roleActionCooldowns: { ...this.roleActionCooldowns },
      lastInvestmentTick: this.lastInvestmentTick,
      deepDeficitTerms: this.deepDeficitTerms,
      bankrupt: this.bankrupt,
      rescueUntil: this.emergencyRescueCooldownUntil,
      playerName: this.playerName,
      scenario: this.scenario,
      slots: [...this.activeRoleSlots],
      ap: { ...this.roleAP },
      aps: { ...this.apSpentByRole },
      rp: Object.fromEntries(
        Object.entries(this.characterProgress).filter(([, p]) => p.kp > 0 || p.actionCount > 0).map(([k, p]) => [k, [p.kp, p.actionCount, p.comboCount]])
      ),
      combos: [...this.combosTriggered],
      msHist: [...this.msHistory],
      repeats: Object.fromEntries(
        Object.entries(this.actionRepeatCounts).map(([k, v]) => [k, [v.lastTick, v.streak]])
      ),
      tp: this.scoreBreakdown.totalScore,
      seed: this.seed,
      rngState: this.rng.state,
      mode: this.mode,
      sprintDone: this.sprintFinished,
      quizIds: [...this.quizAnsweredIds],
      gardenIds: [...this.unlockedGardenIds],
      chars: { ...this.assignedCharacters },
      charXp: { ...this.characterXp },
      weather: this.weather,
      eventRules: this.eventRulesVersion,
      eventCds: { ...this.usedEventCooldowns },
      eventShows: this.eventShows.slice(-48),
      eventDecisions: this.eventDecisions.slice(-60),
      followUps: this.followUpQueue.slice(-16),
      shownThisTerm: [...this.shownThisTerm],
      roleEvTerm: this.roleEventsThisTerm,
      bigShownYear: [...this.bigShownYear],
      lastBig: this.lastBigCampusEvent?.id,
      chanceCache: { ...this.chanceCache },
      eventRngState: this.eventRng.state,
      swipeRecent: [...this.swipeRecent],
      swipeCount: this.swipeCount,
      ...this.playStyleTag ? { play: this.playStyleTag } : {},
      gv: this.growthLegacy ? 1 : 2,
      ...this.growthLegacy ? {} : { age: this.age },
      swipeLastCats: [...this.swipeLastCategories],
      swipeCardId: this.pendingSwipeCardId ?? void 0,
      swipeShownTerm: [...this.swipeShownThisTerm],
      curEv: this.currentEvent?.id
    };
  }
  applySavePayload(data) {
    this.persistEnabled = true;
    if (!data || typeof data !== "object" || Array.isArray(data)) return false;
    this.growthLegacy = data.gv !== 2;
    this.pendingAgeAdvance = null;
    if (!this.growthLegacy) {
      const a = data.age;
      this.age = typeof a === "number" && a >= 1 && a <= 5 ? Math.round(a) : 1;
    }
    if (data.v !== 1 || !Array.isArray(data.buildings)) return false;
    if (data.buildings.length > MAX_BUILDINGS) return false;
    const cleanBuildings = [];
    for (let i = 0; i < data.buildings.length; i++) {
      const b = data.buildings[i];
      if (!b || typeof b !== "object") continue;
      const bType = b.t;
      if (typeof bType !== "string" || !isSafeKey(bType) || !Object.prototype.hasOwnProperty.call(BUILDING_DEFS, bType)) {
        continue;
      }
      const bx = typeof b.x === "number" && Number.isFinite(b.x) ? Math.round(b.x) : NaN;
      const bz = typeof b.z === "number" && Number.isFinite(b.z) ? Math.round(b.z) : NaN;
      if (Number.isNaN(bx) || Number.isNaN(bz) || bx < GRID_MIN || bx > GRID_MAX || bz < GRID_MIN || bz > GRID_MAX) {
        continue;
      }
      const rot = typeof b.r === "number" && Number.isFinite(b.r) ? (Math.round(b.r) % 4 + 4) % 4 : 0;
      const def = BUILDING_DEFS[bType];
      const paidCost = typeof b.p === "number" && Number.isFinite(b.p) ? clamp(b.p, 0, def.cost * 2) : void 0;
      cleanBuildings.push({
        uid: `b_load_${i + 1}`,
        type: bType,
        x: bx,
        z: bz,
        rotation: rot,
        builtAtTick: 1,
        paidCost
      });
    }
    const profile = data.profile === "vakif" ? "vakif" : "devlet";
    this.universityName = safeStr(data.name, "Hayalindeki \xDCniversite", 60);
    this.buildCmdStack = [];
    this.state = this.createInitialState(profile);
    this.state.tick = Math.round(safeNum(data.tick, 1, 1, 9999));
    this.state.year = Math.floor((this.state.tick - 1) / 3) + 1;
    this.state.cash = Math.round(safeNum(data.cash, this.state.cash, -500, 1e5) * 10) / 10;
    this.state.enrolled = Math.round(safeNum(data.enrolled, this.state.enrolled, 100, 1e5));
    this.state.faculty = Math.round(safeNum(data.faculty, this.state.faculty, 10, 5e3));
    this.state.adminStaff = Math.round(this.state.faculty * 0.55);
    const rawActiveRole = typeof data.activeRole === "string" && VALID_ROLE_IDS.has(data.activeRole) ? data.activeRole : "rektor";
    this.state.activeRole = rawActiveRole;
    if (data.kpis && typeof data.kpis === "object") {
      const srcKpis = data.kpis;
      for (const key of ["MS", "AI", "AK", "AC", "OM", "PM"]) {
        this.state.kpis[key] = Math.round(safeNum(srcKpis[key], this.state.kpis[key], 0, 100));
      }
    }
    this.discoveredSynergies = new Set(
      Array.isArray(data.discovered) ? data.discovered.filter((d) => typeof d === "string" && VALID_SYNERGY_IDS.has(d)) : []
    );
    const rawCel = data.celebrationCooldowns;
    this.celebrationCooldowns = {
      graduation: Math.round(safeNum(rawCel?.graduation, 0, 0, 9999)),
      festival: Math.round(safeNum(rawCel?.festival, 0, 0, 9999))
    };
    this.roleActionCooldowns = /* @__PURE__ */ Object.create(null);
    if (data.roleActionCooldowns && typeof data.roleActionCooldowns === "object") {
      for (const [k, v] of Object.entries(data.roleActionCooldowns)) {
        if (!isSafeKey(k)) continue;
        this.roleActionCooldowns[k] = Math.round(safeNum(v, 0, 0, 9999));
      }
    }
    this.lastInvestmentTick = Math.round(safeNum(data.lastInvestmentTick, this.state.tick, 1, 9999));
    this.deepDeficitTerms = Math.round(safeNum(data.deepDeficitTerms, 0, 0, 100));
    this.emergencyRescueCooldownUntil = Math.round(safeNum(data.rescueUntil, 0, 0, 9999));
    this.bankrupt = Boolean(data.bankrupt);
    this.playerName = safeStr(data.playerName, "Kadir", 40);
    this.scenario = typeof data.scenario === "string" && isSafeKey(data.scenario) && Object.prototype.hasOwnProperty.call(SCENARIO_DEFS, data.scenario) ? data.scenario : "tarihi";
    const cleanSlots = [];
    if (Array.isArray(data.slots)) {
      for (const r of data.slots) {
        if (typeof r === "string" && VALID_ROLE_IDS.has(r) && !cleanSlots.includes(r) && cleanSlots.length < 5) {
          cleanSlots.push(r);
        }
      }
    }
    this.activeRoleSlots = cleanSlots.length > 0 ? cleanSlots : ["rektor", "dekan"];
    this.apSpentByRole = /* @__PURE__ */ Object.create(null);
    if (data.aps && typeof data.aps === "object") {
      for (const [k, v] of Object.entries(data.aps)) {
        if (!isSafeKey(k) || !VALID_ROLE_IDS.has(k)) continue;
        this.apSpentByRole[k] = Math.round(safeNum(v, 0, 0, 2));
      }
    } else if (data.ap && typeof data.ap === "object") {
      for (const [k, v] of Object.entries(data.ap)) {
        if (!isSafeKey(k) || !VALID_ROLE_IDS.has(k)) continue;
        const left = Math.round(safeNum(v, 2, 0, 2));
        this.apSpentByRole[k] = Math.max(0, 2 - left);
      }
    }
    this.roleAP = /* @__PURE__ */ Object.create(null);
    for (const rid of this.activeRoleSlots) {
      this.roleAP[rid] = Math.max(0, 2 - (this.apSpentByRole[rid] ?? 0));
    }
    this.characterProgress = this.createEmptyCharacterProgress();
    if (data.rp && typeof data.rp === "object") {
      for (const [k, tup] of Object.entries(data.rp)) {
        if (!isSafeKey(k) || !VALID_ROLE_IDS.has(k) || !Array.isArray(tup)) continue;
        const rid = k;
        const kp = Math.round(safeNum(tup[0], 0, 0, 1e5));
        const lvl = computeLevelFromKp(kp);
        this.characterProgress[rid] = {
          kp,
          level: lvl,
          badges: getUnlockedBadges(rid, lvl),
          actionCount: Math.round(safeNum(tup[1], 0, 0, 1e4)),
          comboCount: Math.round(safeNum(tup[2], 0, 0, 1e4))
        };
      }
    }
    this.combosTriggered = new Set(
      Array.isArray(data.combos) ? data.combos.filter((c) => typeof c === "string" && VALID_COMBO_IDS.has(c)) : []
    );
    this.termCombosTriggered.clear();
    this.termComboLevel = {};
    this.termRolesActed.clear();
    if (Array.isArray(data.msHist) && data.msHist.length > 0) {
      this.msHistory = data.msHist.slice(-3).map((v) => Math.round(safeNum(v, this.state.kpis.MS, 0, 100)));
    } else {
      this.msHistory = [this.state.kpis.MS];
    }
    this.actionRepeatCounts = /* @__PURE__ */ Object.create(null);
    if (data.repeats && typeof data.repeats === "object") {
      for (const [k, tup] of Object.entries(data.repeats)) {
        if (!isSafeKey(k) || !Array.isArray(tup)) continue;
        this.actionRepeatCounts[k] = {
          lastTick: Math.round(safeNum(tup[0], 1, 1, 9999)),
          streak: Math.round(safeNum(tup[1], 1, 1, 100))
        };
      }
    }
    this.seed = typeof data.seed === "number" && Number.isFinite(data.seed) && data.seed > 0 ? data.seed >>> 0 : getDailySprintSeed();
    const rngState = typeof data.rngState === "number" && Number.isFinite(data.rngState) ? data.rngState >>> 0 : this.seed;
    this.rng = new SeededRng(this.seed, rngState);
    this.mode = data.mode === "sprint" ? "sprint" : "free";
    this.sprintFinished = Boolean(data.sprintDone);
    this.quizAnsweredIds.clear();
    if (Array.isArray(data.quizIds)) {
      for (const qid of data.quizIds) {
        if (typeof qid === "string" && isSafeKey(qid) && VALID_QUIZ_IDS.has(qid)) this.quizAnsweredIds.add(qid);
      }
    }
    this.unlockedGardenIds.clear();
    if (Array.isArray(data.gardenIds)) {
      for (const gid of data.gardenIds) {
        if (typeof gid === "string" && isSafeKey(gid) && VALID_GARDEN_IDS.has(gid)) this.unlockedGardenIds.add(gid);
      }
    }
    this.assignedCharacters = this.createDefaultAssignedCharacters();
    if (data.chars && typeof data.chars === "object") {
      for (const [rk, cid] of Object.entries(data.chars)) {
        if (!isSafeKey(rk) || !VALID_ROLE_IDS.has(rk) || typeof cid !== "string" || !VALID_CHARACTER_IDS.has(cid)) continue;
        const c = getCharacterById(cid);
        if (c && c.roleId === rk) this.assignedCharacters[rk] = cid;
      }
    }
    this.characterXp = /* @__PURE__ */ Object.create(null);
    if (data.charXp && typeof data.charXp === "object") {
      for (const [cid, xp] of Object.entries(data.charXp)) {
        if (!isSafeKey(cid) || !VALID_CHARACTER_IDS.has(cid)) continue;
        this.characterXp[cid] = Math.round(safeNum(xp, 0, 0, 1e5));
      }
    }
    this.weather = data.weather === "yagmurlu" || data.weather === "bulutlu" ? data.weather : "acik";
    this.loadedPlayStyle = data.play === "classic" ? "classic" : data.play === "cards" ? "cards" : null;
    this.restoreVarietyFromSave(data);
    this.buildings = cleanBuildings;
    this.uidCounter = cleanBuildings.length + 1;
    this.syncStateBuildings();
    this.recomputeSynergies(false);
    this.recomputeDerivedMetrics();
    this.evaluateGardenUnlocks(false);
    this.restoreCurrentEventFromSave(data);
    this.onStateChange?.();
    return true;
  }
  /** False until the player starts, continues or loads a campus; prevents saving the untouched default campus. */
  persistEnabled = false;
  /** UI play style ("cards" | "classic") saved with the campus and carried in #s= links. */
  playStyleTag = null;
  /** Play style read from the last applied save/#s= payload (null when the save has none). */
  loadedPlayStyle = null;
  restoreVarietyFromSave(data) {
    this.eventRulesVersion = data.eventRules === 1 ? 1 : EVENT_RULES_V2;
    this.usedEventCooldowns = /* @__PURE__ */ Object.create(null);
    if (data.eventCds && typeof data.eventCds === "object") {
      for (const [k, v] of Object.entries(data.eventCds)) {
        if (!isSafeKey(k)) continue;
        this.usedEventCooldowns[k] = Math.round(safeNum(v, 0, 0, 9999));
      }
    }
    this.eventShows = [];
    if (Array.isArray(data.eventShows)) {
      for (const row of data.eventShows.slice(-48)) {
        if (!row || typeof row !== "object") continue;
        const id = typeof row.id === "string" && isSafeKey(row.id) ? row.id : "";
        if (!id) continue;
        this.eventShows.push({
          id,
          tick: Math.round(safeNum(row.tick, 1, 1, 9999)),
          category: typeof row.category === "string" ? row.category.slice(0, 32) : "yonetim",
          tone: typeof row.tone === "string" ? row.tone.slice(0, 32) : "yonetim"
        });
      }
    }
    this.eventDecisions = [];
    if (Array.isArray(data.eventDecisions)) {
      for (const row of data.eventDecisions.slice(-60)) {
        if (!row || typeof row !== "object") continue;
        const id = typeof row.id === "string" && isSafeKey(row.id) ? row.id : "";
        const choice = typeof row.choice === "string" ? row.choice.slice(0, 32) : "";
        if (!id || !choice) continue;
        this.eventDecisions.push({ id, choice, tick: Math.round(safeNum(row.tick, 1, 1, 9999)) });
      }
    }
    this.followUpQueue = [];
    if (Array.isArray(data.followUps)) {
      for (const row of data.followUps.slice(-16)) {
        if (!row || typeof row !== "object") continue;
        const id = typeof row.id === "string" && isSafeKey(row.id) ? row.id : "";
        const fromId = typeof row.fromId === "string" && isSafeKey(row.fromId) ? row.fromId : "";
        if (!id || !fromId || !FOLLOW_UP_RULES[id]) continue;
        this.followUpQueue.push({ id, fromId, dueTick: Math.round(safeNum(row.dueTick, 1, 1, 9999)) });
      }
    }
    this.shownThisTerm = new Set(Array.isArray(data.shownThisTerm) ? data.shownThisTerm.filter((id) => typeof id === "string" && isSafeKey(id)).slice(0, 24) : []);
    this.roleEventsThisTerm = Math.round(safeNum(data.roleEvTerm, 0, 0, 8));
    this.bigShownYear = new Set(Array.isArray(data.bigShownYear) ? data.bigShownYear.filter((id) => typeof id === "string" && isSafeKey(id)).slice(0, 16) : []);
    this.lastBigCampusEvent = typeof data.lastBig === "string" ? ALL_EVENTS.find((e) => e.type === "buyuk_olay" && e.id === data.lastBig) ?? null : null;
    this.chanceCache = /* @__PURE__ */ Object.create(null);
    if (data.chanceCache && typeof data.chanceCache === "object") {
      for (const [k, v] of Object.entries(data.chanceCache)) {
        if (!isSafeKey(k)) continue;
        this.chanceCache[k] = Boolean(v);
      }
    }
    const eventSeed = (this.seed ^ 1374517777) >>> 0 || 1;
    const eventRngState = typeof data.eventRngState === "number" && Number.isFinite(data.eventRngState) ? data.eventRngState >>> 0 : eventSeed;
    this.eventRng = new SeededRng(eventSeed, eventRngState);
    this.swipeRecent = Array.isArray(data.swipeRecent) ? data.swipeRecent.filter((id) => typeof id === "string" && isSafeKey(id)).slice(-24) : [];
    this.swipeCount = Math.round(safeNum(data.swipeCount, 0, 0, 1e5));
    this.swipeLastCategories = Array.isArray(data.swipeLastCats) ? data.swipeLastCats.filter((c) => c === "insa" || c === "akademik" || c === "ogrenci" || c === "butce").slice(-4) : [];
    this.swipeLastCategory = this.swipeLastCategories[this.swipeLastCategories.length - 1] ?? null;
    this.pendingSwipeCardId = typeof data.swipeCardId === "string" && isSafeKey(data.swipeCardId) ? data.swipeCardId : null;
    this.swipeShownThisTerm = new Set(Array.isArray(data.swipeShownTerm) ? data.swipeShownTerm.filter((id) => typeof id === "string" && isSafeKey(id)).slice(0, 24) : []);
  }
  restoreCurrentEventFromSave(data) {
    if (typeof data.curEv === "string" && isSafeKey(data.curEv)) {
      const found = ALL_EVENTS.find((e) => e.id === data.curEv) ?? null;
      if (found && found.type !== "buyuk_olay") {
        this.currentEvent = found;
        this.roleDialogueNodeId = found.type === "rol_olayi" ? found.startNode : null;
        return;
      }
    }
    this.pickNextEvent();
  }
  saveToLocalStorage() {
    if (!this.persistEnabled) return;
    if (this.sessionOrigin === "shared" || this.sessionOrigin === "champion") return;
    const key = this.sessionOrigin === "challenge" ? CHALLENGE_STORAGE_KEY : STORAGE_KEY;
    try {
      localStorage.setItem(key, JSON.stringify(this.exportSavePayload()));
    } catch {
    }
  }
  async loadFromUrlOrStorage() {
    const hash = window.location.hash;
    if (hash.startsWith("#c=")) {
      const ch = decodeChallengeHash(hash.slice(3));
      if (ch) {
        this.startNewCampus({
          playerName: this.playerName,
          universityName: this.universityName,
          profile: ch.profile,
          scenario: ch.scenario,
          mode: "sprint",
          seed: ch.seed,
          challenge: ch,
          // Older #c= links (no gv) were played on the old multi-building starter campus.
          legacyGrowth: ch.gv !== 2,
          sessionOrigin: "challenge"
        });
        this.onToast?.(`\u2694\uFE0F ${ch.challengerName} meydan okudu! Hedef: ${ch.targetTp} TP (10 D\xF6nem Sprint)`, "info");
        return true;
      } else {
        this.onToast?.("\u26A0\uFE0F Ge\xE7ersiz meydan okuma ba\u011Flant\u0131s\u0131 yoksay\u0131ld\u0131.", "warn");
      }
    }
    if (hash.startsWith("#s=")) {
      try {
        const encoded = hash.slice(3);
        const decoded = await this.decodeShareHash(encoded);
        if (decoded) {
          this.sessionOrigin = "shared";
          const applied = this.applySavePayload(decoded);
          if (applied) {
            this.onToast?.("\u{1F517} Payla\u015F\u0131lan kamp\xFCs \xF6nizlemesi y\xFCklendi (kendi kayd\u0131n korunuyor).", "info");
            return true;
          }
          this.sessionOrigin = "own";
        }
        this.onToast?.("\u26A0\uFE0F Ge\xE7ersiz veya bozuk payla\u015F\u0131m ba\u011Flant\u0131s\u0131 yoksay\u0131ld\u0131.", "warn");
      } catch {
        this.sessionOrigin = "own";
        this.onToast?.("\u26A0\uFE0F Payla\u015F\u0131m ba\u011Flant\u0131s\u0131 g\xFCvenlik s\u0131n\u0131r\u0131n\u0131 a\u015Ft\u0131 ve yoksay\u0131ld\u0131.", "warn");
      }
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw && raw.length <= MAX_DECOMPRESSED_BYTES) {
        const parsed = JSON.parse(raw);
        this.sessionOrigin = "own";
        if (this.applySavePayload(parsed)) return true;
      }
    } catch {
    }
    return false;
  }
  /** True when a readable local save exists (does not change the current session). */
  hasSavedCampus() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw || raw.length > MAX_DECOMPRESSED_BYTES) return false;
      const parsed = JSON.parse(raw);
      return !!parsed && typeof parsed === "object";
    } catch {
      return false;
    }
  }
  savedCampusSummary() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const p = JSON.parse(raw);
      const st = p.state ?? p;
      const b = Array.isArray(p.buildings) ? p.buildings.length : Array.isArray(st.buildings) ? st.buildings.length : 0;
      return { playerName: String(p.playerName ?? ""), universityName: String(p.name ?? ""), buildings: b };
    } catch {
      return null;
    }
  }
  /** Loads the local save only (ignores #s= / #c= in the address). */
  loadSavedCampusFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw && raw.length <= MAX_DECOMPRESSED_BYTES) {
        const parsed = JSON.parse(raw);
        this.sessionOrigin = "own";
        if (this.applySavePayload(parsed)) return true;
      }
    } catch {
    }
    return false;
  }
  async encodeShareHash() {
    const json = JSON.stringify(this.exportSavePayload());
    const bytes = new TextEncoder().encode(json);
    let outBytes = bytes;
    if (typeof CompressionStream !== "undefined") {
      try {
        const cs = new CompressionStream("deflate-raw");
        const writer = cs.writable.getWriter();
        void writer.write(bytes);
        void writer.close();
        const buf = await new Response(cs.readable).arrayBuffer();
        outBytes = new Uint8Array(buf);
      } catch {
        outBytes = bytes;
      }
    }
    let bin = "";
    for (let i = 0; i < outBytes.length; i++) bin += String.fromCharCode(outBytes[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  async decodeShareHash(b64url) {
    if (typeof b64url !== "string" || b64url.length === 0 || b64url.length > MAX_HASH_LEN) {
      throw new Error("Hash length exceeds limit");
    }
    if (!/^[A-Za-z0-9_-]+$/.test(b64url)) {
      throw new Error("Invalid base64url characters");
    }
    const b64 = b64url.replace(/-/g, "+").replace(/_/g, "/");
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    let text;
    if (typeof DecompressionStream !== "undefined") {
      try {
        const ds = new DecompressionStream("deflate-raw");
        const writer = ds.writable.getWriter();
        const writePromise = writer.write(bytes).then(() => writer.close()).catch(() => {
        });
        const reader = ds.readable.getReader();
        const chunks = [];
        let total = 0;
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (!value) continue;
          total += value.byteLength;
          if (total > MAX_DECOMPRESSED_BYTES) {
            await reader.cancel().catch(() => {
            });
            throw new Error("Decompressed payload exceeds safety limit");
          }
          chunks.push(value);
        }
        await writePromise;
        const merged = new Uint8Array(total);
        let offset = 0;
        for (const ch of chunks) {
          merged.set(ch, offset);
          offset += ch.byteLength;
        }
        text = new TextDecoder().decode(merged);
      } catch (err) {
        if (err instanceof Error && err.message.includes("safety limit")) throw err;
        if (bytes.byteLength > MAX_DECOMPRESSED_BYTES) throw new Error("Payload exceeds safety limit");
        text = new TextDecoder().decode(bytes);
      }
    } else {
      if (bytes.byteLength > MAX_DECOMPRESSED_BYTES) throw new Error("Payload exceeds safety limit");
      text = new TextDecoder().decode(bytes);
    }
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    return parsed;
  }
};

// src/sim/ReplayVerifier.ts
function computeReplayChecksum(bundle, computedTp, computedTerm) {
  const payload = JSON.stringify({
    s: bundle.seed,
    m: bundle.mode,
    sc: bundle.scenario,
    p: bundle.profile,
    tp: computedTp,
    t: computedTerm,
    n: bundle.actions.length,
    a: bundle.actions.slice(0, 500)
  });
  let h1 = 2166136261;
  let h2 = 16777619;
  for (let i = 0; i < payload.length; i++) {
    const c = payload.charCodeAt(i);
    h1 ^= c;
    h1 = Math.imul(h1, 16777619);
    h2 ^= c + i & 255;
    h2 = Math.imul(h2, 2246822507);
  }
  return (h1 >>> 0).toString(16).padStart(8, "0") + (h2 >>> 0).toString(16).padStart(8, "0");
}
function verifyReplay(bundle) {
  if (!bundle || bundle.v !== 1 || !Array.isArray(bundle.actions)) {
    return { verified: false, computedTp: 0, computedTier: 1, computedKp: 0, computedTerm: 1, buildingCount: 0, checksum: "", reason: "Ge\xE7ersiz tekrar paketi." };
  }
  if (bundle.actions.length > 500) {
    return { verified: false, computedTp: 0, computedTier: 1, computedKp: 0, computedTerm: 1, buildingCount: 0, checksum: "", reason: "Aksiyon g\xFCnl\xFC\u011F\xFC s\u0131n\u0131r\u0131 (500) a\u015F\u0131ld\u0131." };
  }
  const engine = new SimulationEngine();
  let swipeMismatch = false;
  engine.sessionOrigin = "shared";
  engine.replaying = true;
  engine.eventRulesVersion = bundle.eventRules === 2 ? 2 : 1;
  const hasGrowthMarker = bundle.actions.some((a) => a && typeof a === "object" && a.type === "growthRules");
  const growth = bundle.gv === 2 || hasGrowthMarker;
  engine.startNewCampus({
    playerName: bundle.playerName,
    universityName: bundle.universityName,
    profile: bundle.profile,
    scenario: bundle.scenario,
    mode: bundle.mode,
    seed: bundle.seed,
    sessionOrigin: "shared",
    legacyGrowth: !growth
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
      case "growthRules":
        break;
      case "setActiveRole":
        engine.setActiveRole(act.role);
        break;
      case "toggleSquad":
        engine.toggleRoleInSquad(act.role);
        break;
      case "decision": {
        const ev = engine.currentEvent;
        if (ev && ev.type === "karar_karti" && ev.id === act.id) engine.resolveDecisionChoice(ev, act.choice);
        break;
      }
      case "senate": {
        const ev = engine.currentEvent;
        if (ev && ev.type === "senato_gundemi" && ev.id === act.id) engine.resolveSenateOption(ev, act.lobby);
        break;
      }
      case "dialogue": {
        const ev = engine.currentEvent;
        if (ev && ev.type === "rol_olayi" && ev.id === act.id) engine.advanceRoleDialogue(ev, act.choice);
        break;
      }
      case "celebration":
        if (act.kind === "graduation" || act.kind === "festival") engine.triggerCelebration(act.kind);
        break;
      case "swipe": {
        const drawn = engine.drawSwipeCard();
        if (drawn.id !== act.id) swipeMismatch = true;
        const card = SWIPE_DECK.find((c) => c.id === act.id);
        if (card && (act.dir === "left" || act.dir === "right")) {
          engine.replayingSwipe = true;
          engine.applySwipeDecision(card, act.dir);
          engine.replayingSwipe = false;
        }
        break;
      }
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
    reason: verified ? void 0 : `Hesaplanan TP (${computedTp}) ile iddia edilen TP (${bundle.claimedTp}) uyu\u015Fmuyor.`
  };
}
export {
  computeReplayChecksum,
  verifyReplay
};
