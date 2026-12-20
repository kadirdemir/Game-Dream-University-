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
    mode: "sprint"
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
      mode: "sprint"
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
    role: "genelsekreter",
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
    role: "ogrenci",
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
    role: "dekan",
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
    role: "sks",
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
    role: "oidb",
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
    role: "ogrenci",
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
    role: "ogrenci",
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
    role: "yapi",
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
    role: "genelsekreter",
    left: decline("Vazge\xE7", {}),
    right: approve("Kuleyi dik", { reputation: 6, academic: 1 }, "kule")
  },
  // ---------------- Akademik & Araştırma ----------------
  {
    id: "a_tubitak",
    category: "akademik",
    emoji: "\u{1F52C}",
    speaker: "Profes\xF6rler Kurulu",
    title: "T\xDCB\u0130TAK Proje \xC7a\u011Fr\u0131s\u0131",
    prompt: "B\xFCy\xFCk bir T\xDCB\u0130TAK \xE7a\u011Fr\u0131s\u0131na ba\u015Fvurmak i\xE7in e\u015F finansman gerekiyor.",
    role: "profesor",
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
    role: "oidb",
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
    role: "bolum",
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
    role: "dekan",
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
    role: "profesor",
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
    role: "profesor",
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
    role: "ogrenci",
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
    role: "genelsekreter",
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
    role: "genelsekreter",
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
    role: "sks",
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
    role: "ogrenci",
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
    role: "sks",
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
    role: "strateji",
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
    role: "rektor",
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
    role: "yapi",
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
    role: "yapi",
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
    role: "dekan",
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
    role: "genelsekreter",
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
    role: "oidb",
    left: decline("Gerek yok", {}),
    right: approve("Kampanyay\u0131 ba\u015Flat", { budget: 9, reputation: 1 })
  },
  // ---------------- Rescue ----------------
  {
    id: "r_acil",
    category: "butce",
    emoji: "\u{1F6DF}",
    speaker: "Mali \u0130\u015Fler",
    title: "Acil B\xFCt\xE7e Deste\u011Fi",
    prompt: "Kasa kritik seviyede! Mezun ba\u011F\u0131\u015F\xE7\u0131lar\u0131 acil destek i\xE7in haz\u0131r bekliyor.",
    role: "strateji",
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
  activeChallenge = null;
  sessionOrigin = "own";
  visitingChampionName = null;
  ownCampusBackup = null;
  previousSessionOrigin = "own";
  actionLog = [];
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
  undoStack = [];
  redoStack = [];
  /** Polish wave: Command-pattern log of placements in the current term (non-sprint) for exact-refund quick Undo. */
  buildCmdStack = [];
  onStateChange;
  onSynergyDiscovered;
  onToast;
  onVisualEvent;
  onRankUp;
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
    const msg = `\u{1F464} ${char.name} (${char.traitName}) g\xF6reve atand\u0131.`;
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
    this.playerName = safeStr(opts.playerName, "Kadir", 40);
    this.scenario = Object.prototype.hasOwnProperty.call(SCENARIO_DEFS, opts.scenario) ? opts.scenario : "tarihi";
    this.mode = opts.mode === "sprint" ? "sprint" : "free";
    this.seed = typeof opts.seed === "number" && Number.isFinite(opts.seed) && opts.seed > 0 ? opts.seed >>> 0 : getDailySprintSeed();
    this.rng = new SeededRng(this.seed);
    this.uidCounter = 1;
    this.sprintFinished = false;
    this.activeChallenge = opts.challenge ?? null;
    this.sessionOrigin = opts.sessionOrigin ?? (this.activeChallenge ? "challenge" : "own");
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
    this.pickNextEvent();
    this.saveToLocalStorage();
    this.onStateChange?.();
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
  loadStarterCampus(profile, scenario = "tarihi") {
    this.buildings = [];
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
    for (const s of starter) {
      this.buildings.push({
        uid: this.nextUid(),
        type: s.type,
        x: s.x,
        z: s.z,
        rotation: s.rot,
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
    const cost = this.getEffectiveBuildingCost(type);
    if (Math.round((this.state.cash - cost) * 10) / 10 < _SimulationEngine.BUILD_CASH_FLOOR) {
      return { ok: false, reason: this.insufficientBudgetMessage(cost) };
    }
    return { ok: true };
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
  /** Picks the next swipe card: rescue when cash is critical, a building proposal in the first two cards, no immediate repeats. */
  drawSwipeCard() {
    const recent = new Set(this.swipeRecent);
    let pool;
    if (this.state.cash < 12) {
      pool = SWIPE_DECK.filter((c) => c.rescue);
    } else if (this.swipeCount < 2) {
      pool = SWIPE_DECK.filter((c) => c.category === "insa" && !recent.has(c.id));
    } else {
      pool = SWIPE_DECK.filter((c) => !c.rescue && !recent.has(c.id));
      const varied = pool.filter((c) => c.category !== this.swipeLastCategory);
      if (varied.length > 0) pool = varied;
    }
    if (pool.length === 0) pool = SWIPE_DECK.filter((c) => !c.rescue);
    const card = pool[Math.floor(Math.random() * pool.length)];
    this.swipeRecent.push(card.id);
    if (this.swipeRecent.length > 6) this.swipeRecent.shift();
    this.swipeLastCategory = card.category;
    return card;
  }
  /** Applies a swipe choice: KPI/cash deltas, optional auto-build, counters, and advances the term every 3 cards. */
  applySwipeDecision(card, dir) {
    if (this.sessionOrigin === "champion" || this.sessionOrigin === "shared") {
      return { ok: false, summary: "\xD6nizleme kamp\xFCs\xFCnde kart oynanamaz.", built: null, termAdvanced: false };
    }
    const choice = dir === "left" ? card.left : card.right;
    const e = choice.effects;
    const parts = [];
    let built = null;
    let buildFailed;
    if (choice.buildId) {
      const tile = this.findBestAutoBuildTile(choice.buildId);
      if (tile) {
        const res = this.placeBuilding(choice.buildId, tile.x, tile.z, tile.rotation);
        if (res.ok) {
          built = choice.buildId;
          parts.push("\u{1F3D7}\uFE0F " + BUILDING_DEFS[built].name + " kuruldu");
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
    let termAdvanced = false;
    this.recomputeDerivedMetrics();
    this.evaluateGardenUnlocks(true);
    if (this.swipeCount % 3 === 0) {
      this.advanceTerm();
      termAdvanced = true;
    }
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
    this.state.level = lvl;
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
      this.onSprintFinish?.(this.scoreBreakdown.totalScore, medal.tier, finalRank);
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
    this.pickNextEvent();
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
    this.lastInvestmentTick = this.state.tick;
    this.usedEventCooldowns[card.id] = this.state.tick + Math.max(2, card.cooldownTerms);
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
    this.lastInvestmentTick = this.state.tick;
    this.usedEventCooldowns[agenda.id] = this.state.tick + Math.max(3, agenda.cooldownTerms);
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
      this.roleDialogueNodeId = choice.next;
      this.onStateChange?.();
      return { finished: false };
    }
    const outcome = choice.outcome ?? "Karar\u0131n\u0131z kayda ge\xE7ti.";
    this.usedEventCooldowns[ev.id] = this.state.tick + 3;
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
      mode: "sprint"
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
  recordAction(act) {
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
      actions: this.actionLog.slice(0, 500)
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
      weather: this.weather
    };
  }
  applySavePayload(data) {
    if (!data || typeof data !== "object" || Array.isArray(data)) return false;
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
    this.buildings = cleanBuildings;
    this.uidCounter = cleanBuildings.length + 1;
    this.syncStateBuildings();
    this.recomputeSynergies(false);
    this.recomputeDerivedMetrics();
    this.evaluateGardenUnlocks(false);
    this.pickNextEvent();
    this.onStateChange?.();
    return true;
  }
  saveToLocalStorage() {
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
  engine.sessionOrigin = "shared";
  engine.startNewCampus({
    playerName: bundle.playerName,
    universityName: bundle.universityName,
    profile: bundle.profile,
    scenario: bundle.scenario,
    mode: bundle.mode,
    seed: bundle.seed,
    sessionOrigin: "shared"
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
