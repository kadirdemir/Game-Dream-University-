import type { BuildingId, RoleId } from "../data/schema";

export type SwipeCategory = "insa" | "akademik" | "ogrenci" | "butce";

export interface SwipeEffects {
  /** Cash delta in MB */
  budget?: number;
  /** Maps to KPI AK (Accreditation & Education) */
  academic?: number;
  /** Maps to KPI OM (Student Satisfaction) */
  satisfaction?: number;
  /** Maps to KPI AI (Academic Reputation) */
  reputation?: number;
  research?: number;
}

export interface SwipeChoice {
  label: string;
  stamp: string;
  effects: SwipeEffects;
  buildId?: BuildingId;
}

export interface SwipeCard {
  id: string;
  category: SwipeCategory;
  emoji: string;
  speaker: string;
  title: string;
  prompt: string;
  left: SwipeChoice;
  right: SwipeChoice;
  rescue?: boolean;
  /** Title that brings the card. If missing, it is derived from the speaker. */
  role?: RoleId;
}

export const SWIPE_CATEGORY_LABEL: Record<SwipeCategory, string> = {
  insa: "Campus Building Proposal",
  akademik: "Academic & Research",
  ogrenci: "Student Life",
  butce: "Budget, Senate & Crisis",
};

const VALID_SWIPE_ROLES = new Set<string>([
  "rektor",
  "dekan",
  "bolum",
  "profesor",
  "ogrenci",
  "genelsekreter",
  "oidb",
  "sks",
  "strateji",
  "yapi",
]);

/** Full title names shown on the Card Mode plate. */
export const SWIPE_ROLE_LABEL: Record<RoleId, string> = {
  rektor: "Rector",
  dekan: "Dean",
  bolum: "Department Head",
  profesor: "Professor",
  ogrenci: "Student",
  genelsekreter: "Secretary General",
  oidb: "Student Affairs",
  sks: "Student Life",
  strateji: "Strategy Office",
  yapi: "Facilities",
};

/**
 * Speaker → title fallback.
 * Covers the current deck, including the variety cards.
 */
export const SWIPE_SPEAKER_ROLE: Record<string, RoleId> = {
  "Library Directorate": "genelsekreter",
  "Student Council": "ogrenci",
  "Research Deanery": "dekan",
  "Student Life Office": "sks",
  "Student Affairs": "oidb",
  "Sports Clubs Union": "ogrenci",
  "Arts and Culture Club": "ogrenci",
  "Landscape Team": "yapi",
  "Secretary General's Office": "genelsekreter",
  "Professors' Council": "profesor",
  "International Office": "oidb",
  "Computer Science Department": "bolum",
  "Distance Education Center": "dekan",
  "Graduate Institute": "profesor",
  "Publications Committee": "profesor",
  "Library Staff": "genelsekreter",
  "Campus Transport Unit": "genelsekreter",
  "Dining Committee": "sks",
  "Robotics and Esports Club": "ogrenci",
  "Counseling Service": "sks",
  "Strategy Director": "strateji",
  Senate: "rektor",
  Facilities: "yapi",
  "Accreditation Board": "dekan",
  "Personnel Directorate": "genelsekreter",
  "Alumni Association": "oidb",
  "Finance Office": "strateji",
  "Veterinary Club": "ogrenci",
  "Media Society": "ogrenci",
  "IT Services": "genelsekreter",
  "History Department": "bolum",
  "Continuing Education Center": "dekan",
  Library: "genelsekreter",
  "Revolving Fund Office": "strateji",
  "Accessibility Committee": "yapi",
  // Turkish speakers kept so older in-memory cards still resolve.
  "Kütüphane Daire Başkanı": "genelsekreter",
  "Öğrenci Konseyi": "ogrenci",
  "Araştırma Dekanlığı": "dekan",
  "Sağlık, Kültür ve Spor": "sks",
  "Öğrenci İşleri": "oidb",
  "Spor Kulüpleri Birliği": "ogrenci",
  "Kültür Sanat Kulübü": "ogrenci",
  "Peyzaj Ekibi": "yapi",
  "Genel Sekreterlik": "genelsekreter",
  "Profesörler Kurulu": "profesor",
  "Uluslararası İlişkiler": "oidb",
  "Bilgisayar Bölümü": "bolum",
  "Uzaktan Eğitim Merkezi": "dekan",
  "Lisansüstü Enstitü": "profesor",
  "Yayın Komisyonu": "profesor",
  "Kütüphane Personeli": "genelsekreter",
  "Kampüs Ulaşım Birimi": "genelsekreter",
  "Yemekhane Komisyonu": "sks",
  "Robotik ve E-Spor Kulübü": "ogrenci",
  "Psikolojik Danışmanlık": "sks",
  "Strateji Daire Başkanı": "strateji",
  Senato: "rektor",
  "Yapı İşleri": "yapi",
  "Akreditasyon Kurulu": "dekan",
  "Personel Daire Başkanlığı": "genelsekreter",
  "Mezunlar Derneği": "oidb",
  "Mali İşler": "strateji",
  "Veterinerlik Kulübü": "ogrenci",
  "İletişim Topluluğu": "ogrenci",
  "Bilgi İşlem": "genelsekreter",
  "Tarih Bölümü": "bolum",
  "Sürekli Eğitim Merkezi": "dekan",
  Kütüphane: "genelsekreter",
  "Döner Sermaye": "strateji",
  "Erişilebilirlik Komisyonu": "yapi",
};

const CATEGORY_ROLE: Record<SwipeCategory, RoleId> = {
  insa: "yapi",
  akademik: "dekan",
  ogrenci: "ogrenci",
  butce: "strateji",
};

function isSwipeRoleId(value: unknown): value is RoleId {
  return typeof value === "string" && VALID_SWIPE_ROLES.has(value);
}

/** Card title: valid role, else speaker, else category. */
export function swipeCardRole(card: Pick<SwipeCard, "speaker" | "category"> & { role?: unknown }): RoleId {
  if (isSwipeRoleId(card.role)) return card.role;
  const fromSpeaker = SWIPE_SPEAKER_ROLE[card.speaker];
  if (fromSpeaker) return fromSpeaker;
  return CATEGORY_ROLE[card.category] ?? "dekan";
}

const approve = (label: string, effects: SwipeEffects, buildId?: BuildingId): SwipeChoice => ({
  label,
  stamp: "✓ " + label.toUpperCase(),
  effects,
  buildId,
});
const decline = (label: string, effects: SwipeEffects): SwipeChoice => ({
  label,
  stamp: "✕ " + label.toUpperCase(),
  effects,
});

export const SWIPE_DECK: SwipeCard[] = [
  { id: "b_kutuphane", category: "insa", emoji: "📚", speaker: "Library Directorate", title: "New Central Library", prompt: "Students want quiet study space and a central library open 24/7. Shall we build it?",
    role: "genelsekreter",
    left: decline("Postpone for now", { satisfaction: -3 }), right: approve("Build the library", { academic: 6, satisfaction: 3 }, "kutuphane") },
  { id: "b_kafe", category: "insa", emoji: "☕", speaker: "Student Council", title: "Campus Cafe", prompt: "Should we open an affordable cafe and dining hall for breaks between classes?",
    role: "ogrenci",
    left: decline("No need", { satisfaction: -2 }), right: approve("Open the cafe", { satisfaction: 6, budget: 1 }, "kafe") },
  { id: "b_lab", category: "insa", emoji: "🧪", speaker: "Research Deanery", title: "Research Laboratory", prompt: "A proposal arrived to build a modern research laboratory for new projects.",
    role: "dekan",
    left: decline("Hold off", { research: -2 }), right: approve("Build the lab", { academic: 4, reputation: 4 }, "laboratuvar") },
  { id: "b_yurt", category: "insa", emoji: "🛏️", speaker: "Student Life Office", title: "Student Dormitory", prompt: "Demand is rising for on-campus housing for students coming from outside the city.",
    role: "sks",
    left: decline("Leave it to private halls", { satisfaction: -3, reputation: -1 }), right: approve("Build the dormitory", { satisfaction: 7 }, "yurt") },
  { id: "b_derslik", category: "insa", emoji: "🏫", speaker: "Student Affairs", title: "New Lecture Block", prompt: "Lecture halls are overflowing as enrollment grows. Shall we build a new block?",
    role: "oidb",
    left: decline("Stay cramped", { academic: -3, satisfaction: -2 }), right: approve("Build the lecture block", { academic: 5 }, "derslik") },
  { id: "b_spor", category: "insa", emoji: "⚽", speaker: "Sports Clubs Union", title: "Sports and Social Center", prompt: "Clubs collected signatures for an indoor sports hall and social center.",
    role: "ogrenci",
    left: decline("Decline", { satisfaction: -4 }), right: approve("Build the center", { satisfaction: 6, reputation: 2 }, "spor") },
  { id: "b_amfi", category: "insa", emoji: "🎭", speaker: "Arts and Culture Club", title: "Open-Air Amphitheater", prompt: "A proposal suggests an amphitheater for concerts, talks, and graduations.",
    role: "ogrenci",
    left: decline("Rent a hall", { budget: -2, satisfaction: 1 }), right: approve("Build the amphitheater", { satisfaction: 4, reputation: 3 }, "amfi") },
  { id: "b_avlu", category: "insa", emoji: "🌳", speaker: "Landscape Team", title: "Campus Courtyard and Square", prompt: "Shall we add a green courtyard and meeting square between the buildings?",
    role: "yapi",
    left: decline("Build a car park", { budget: 2, satisfaction: -2 }), right: approve("Lay out the courtyard", { satisfaction: 5 }, "avlu") },
  { id: "b_kule", category: "insa", emoji: "🕰️", speaker: "Secretary General's Office", title: "Clock Tower and Admin Building", prompt: "A project is ready for a clock tower and administration building as the campus landmark.",
    role: "genelsekreter",
    left: decline("Drop the plan", {}), right: approve("Strengthen the Rectorate", { reputation: 6, academic: 1 }, "kule") },

  { id: "a_tubitak", category: "akademik", emoji: "🔬", speaker: "Professors' Council", title: "TÜBİTAK Project Call", prompt: "Matching funds are needed to apply for a major TÜBİTAK (The Scientific and Technological Research Council of Türkiye) call.",
    role: "profesor",
    left: decline("Skip this year", { research: -2 }), right: approve("Set aside matching funds", { budget: -6, research: 7, reputation: 3 }) },
  { id: "a_degisim", category: "akademik", emoji: "🌍", speaker: "International Office", title: "International Exchange", prompt: "Three universities abroad offered an Erasmus-style exchange agreement.",
    role: "oidb",
    left: decline("Postpone", { reputation: -2 }), right: approve("Sign the agreement", { budget: -4, reputation: 5, satisfaction: 3 }) },
  { id: "a_yz", category: "akademik", emoji: "🤖", speaker: "Computer Science Department", title: "Artificial Intelligence Lab", prompt: "Students and faculty want a GPU lab for artificial intelligence work.",
    role: "bolum",
    left: decline("Buy cloud credits", { budget: -3, research: 2 }), right: approve("Build the lab", { academic: 3, research: 5 }, "laboratuvar") },
  { id: "a_acikders", category: "akademik", emoji: "🧑‍🏫", speaker: "Distance Education Center", title: "Open Course Archive", prompt: "Shall we publish lecture recordings in an archive open to everyone?",
    role: "dekan",
    left: decline("Keep them closed", { reputation: -1 }), right: approve("Open the archive", { budget: -2, reputation: 4, academic: 2 }) },
  { id: "a_doktora", category: "akademik", emoji: "🎓", speaker: "Graduate Institute", title: "Doctoral Scholarship Program", prompt: "Shall we start a scholarship program to attract strong doctoral students?",
    role: "profesor",
    left: decline("Protect the budget", { research: -1 }), right: approve("Start the scholarships", { budget: -7, research: 6, reputation: 2 }) },
  { id: "a_yayin", category: "akademik", emoji: "📰", speaker: "Publications Committee", title: "Publication Incentive", prompt: "Shall we reward faculty who publish in international indexes?",
    role: "profesor",
    left: decline("Do not award", { reputation: -2 }), right: approve("Grant the incentive", { budget: -4, reputation: 5, research: 2 }) },

  { id: "o_senlik", category: "ogrenci", emoji: "🎉", speaker: "Student Council", title: "Spring Festival", prompt: "We want to hold a large spring festival on campus this year!",
    role: "ogrenci",
    left: decline("No budget", { satisfaction: -5 }), right: approve("Support the festival", { budget: -5, satisfaction: 8, reputation: 1 }) },
  { id: "o_724", category: "ogrenci", emoji: "🌙", speaker: "Library Staff", title: "Library Open 24/7", prompt: "Should the library stay open through the night in exam season? Extra staff will be needed.",
    role: "genelsekreter",
    left: decline("Keep normal hours", { satisfaction: -2 }), right: approve("Keep it open at night", { budget: -3, satisfaction: 4, academic: 3 }) },
  { id: "o_ring", category: "ogrenci", emoji: "🚌", speaker: "Campus Transport Unit", title: "Campus Shuttle Buses", prompt: "Shall we start free shuttle routes between dormitories and faculties?",
    role: "genelsekreter",
    left: decline("No need", { satisfaction: -3 }), right: approve("Start the shuttles", { budget: -4, satisfaction: 5 }) },
  { id: "o_menu", category: "ogrenci", emoji: "🍽️", speaker: "Dining Committee", title: "Dining Hall Menu", prompt: "Students want a better dining-hall menu and stable prices.",
    role: "sks",
    left: decline("Raise prices", { budget: 4, satisfaction: -5 }), right: approve("Improve the menu", { budget: -4, satisfaction: 6 }) },
  { id: "o_robotik", category: "ogrenci", emoji: "🕹️", speaker: "Robotics and Esports Club", title: "Robotics and Esports Club", prompt: "The club wants equipment and sponsorship support to enter competitions.",
    role: "ogrenci",
    left: decline("Do not support", { satisfaction: -2, reputation: -1 }), right: approve("Support the club", { budget: -3, satisfaction: 4, reputation: 3 }) },
  { id: "o_psikoloji", category: "ogrenci", emoji: "🧠", speaker: "Counseling Service", title: "Counseling Center", prompt: "Extra staff are requested so students can receive free psychological counseling.",
    role: "sks",
    left: decline("Current staff is enough", { satisfaction: -3 }), right: approve("Add staff", { budget: -3, satisfaction: 5 }) },

  { id: "k_sponsor", category: "butce", emoji: "🤝", speaker: "Strategy Director", title: "Sponsorship Agreement", prompt: "A technology company wants to sponsor the campus and asks for naming rights on a building.",
    role: "strateji",
    left: decline("Stay independent", { reputation: 2 }), right: approve("Accept the sponsorship", { budget: 14, reputation: -2 }) },
  { id: "k_burs", category: "butce", emoji: "🎓", speaker: "Senate", title: "Scholarships and Fees", prompt: "The Senate is discussing a budget share to increase the number of scholarships.",
    role: "rektor",
    left: decline("Keep scholarships flat", { satisfaction: -2, budget: 2 }), right: approve("Increase scholarships", { budget: -6, satisfaction: 5, reputation: 2 }) },
  { id: "k_enerji", category: "butce", emoji: "💡", speaker: "Facilities", title: "Energy Saving", prompt: "Shall we invest in LED lighting and solar panels to cut energy costs?",
    role: "yapi",
    left: decline("Leave it for later", { budget: -2 }), right: approve("Make the investment", { budget: -5, reputation: 3 }) },
  { id: "k_yagmur", category: "butce", emoji: "🌧️", speaker: "Facilities", title: "Stormwater Drainage", prompt: "Campus roads flood in heavy rain. Shall we renew the drainage?",
    role: "yapi",
    left: decline("Take the risk", { satisfaction: -3, academic: -1 }), right: approve("Renew the drainage", { budget: -5, satisfaction: 3 }) },
  { id: "k_yok", category: "butce", emoji: "📋", speaker: "Accreditation Board", title: "YÖK Accreditation Visit", prompt: "A YÖK (Council of Higher Education) accreditation team will be on campus next month. Shall we fund extra preparation?",
    role: "dekan",
    left: decline("Go in as we are", { academic: -4 }), right: approve("Invest in preparation", { budget: -5, academic: 7 }) },
  { id: "k_personel", category: "butce", emoji: "👩‍🏫", speaker: "Personnel Directorate", title: "Faculty Hiring Request", prompt: "Departments want new teaching posts to cover the course load.",
    role: "genelsekreter",
    left: decline("Freeze hiring", { academic: -3 }), right: approve("Open posts", { budget: -6, academic: 4, reputation: 2 }) },
  { id: "k_mezun", category: "butce", emoji: "🎗️", speaker: "Alumni Association", title: "Alumni Giving Campaign", prompt: "The alumni association proposes a fundraising campaign for the campus.",
    role: "oidb",
    left: decline("No need", {}), right: approve("Launch the campaign", { budget: 9, reputation: 1 }) },

  { id: "s_kedi", category: "ogrenci", emoji: "🐈", speaker: "Veterinary Club", title: "Campus Cats", prompt: "Shall we start a shelter and neutering program for campus cats?",
    role: "ogrenci",
    left: decline("Leave it to the club", { satisfaction: 1 }), right: approve("Start the program", { budget: -2, satisfaction: 3, reputation: 1 }) },
  { id: "s_maskot", category: "ogrenci", emoji: "🕊️", speaker: "Student Council", title: "Campus Mascot", prompt: "A vote is underway to choose a mascot among a gull, an olive tree, and a robot. Shall we adopt the result?",
    role: "ogrenci",
    left: decline("Postpone", { satisfaction: -2 }), right: approve("Unveil the mascot", { budget: -1.5, satisfaction: 4, reputation: 1 }) },
  { id: "s_radyo", category: "ogrenci", emoji: "📻", speaker: "Media Society", title: "Campus Radio", prompt: "Shall the old security booth become a radio studio?",
    role: "ogrenci",
    left: decline("Refuse permission", { satisfaction: -2 }), right: approve("Build the studio", { budget: -2.5, satisfaction: 4, reputation: 2 }) },
  { id: "s_siber", category: "butce", emoji: "🛡️", speaker: "IT Services", title: "Phishing Attack", prompt: "Fake scholarship emails compromised dozens of accounts. Shall we bring in outside security support?",
    role: "genelsekreter",
    left: decline("Handle it internally", { academic: -1 }), right: approve("Hire specialist support", { budget: -6, academic: 3, reputation: 1 }) },
  { id: "s_afet", category: "butce", emoji: "🚨", speaker: "Facilities", title: "Disaster Drill", prompt: "Emergency planners want an updated assembly plan and a drill. Shall we run a full-scale drill?",
    role: "yapi",
    left: decline("Only update the documents", { academic: 1 }), right: approve("Run the drill", { budget: -3, academic: 3, satisfaction: 1 }) },
  { id: "s_arkeoloji", category: "insa", emoji: "🏺", speaker: "History Department", title: "Remains in the Excavation", prompt: "Ancient stone walls appeared in a foundation trench. Shall we turn the site into an open-air exhibit?",
    role: "bolum",
    left: decline("Continue construction", { reputation: -2 }), right: approve("Open-air exhibit", { budget: -5, reputation: 4, research: 2 }) },
  { id: "s_vegan", category: "ogrenci", emoji: "🥗", speaker: "Dining Committee", title: "Vegan Menu", prompt: "Students want a vegan option every day. Shall we add one?",
    role: "sks",
    left: decline("No need", { satisfaction: -2, budget: 1 }), right: approve("Add a vegan option", { budget: -2, satisfaction: 3 }) },
  { id: "s_cocuk", category: "akademik", emoji: "🧒", speaker: "Continuing Education Center", title: "Children's University", prompt: "Shall we run science workshops for children in the summer holiday?",
    role: "dekan",
    left: decline("Not this summer", { reputation: -1 }), right: approve("Run the workshops", { budget: -3, reputation: 3, satisfaction: 2 }) },
  { id: "s_acikders", category: "akademik", emoji: "📖", speaker: "Library", title: "Open Lecture Notes", prompt: "Shall we encourage faculty open notes instead of expensive textbooks?",
    role: "genelsekreter",
    left: decline("Buy extra textbook copies", { budget: -2, satisfaction: 2 }), right: approve("Encourage open notes", { budget: -3, academic: 3, satisfaction: 3 }) },
  { id: "s_doner", category: "butce", emoji: "🧾", speaker: "Revolving Fund Office", title: "Consulting Income", prompt: "Local institutions want paid consulting. Shall we accept?",
    role: "strateji",
    left: decline("Protect teaching load", { reputation: 0 }), right: approve("Accept the consulting", { budget: 6, research: 2 }) },
  { id: "s_engelsiz", category: "insa", emoji: "♿", speaker: "Accessibility Committee", title: "Accessible Campus", prompt: "Shall we add elevators and automatic doors to two buildings?",
    role: "yapi",
    left: decline("Small adjustments", { budget: -1.5, satisfaction: 1 }), right: approve("Fix the gaps", { budget: -8, satisfaction: 3, academic: 3, reputation: 2 }) },
  { id: "s_pilav", category: "ogrenci", emoji: "🍚", speaker: "Alumni Association", title: "Alumni Reunion Day", prompt: "Shall the traditional alumni gathering be held on campus?",
    role: "oidb",
    left: decline("Skip this year", { reputation: -1 }), right: approve("Hold the reunion", { budget: -1.5, reputation: 2, satisfaction: 2 }) },

  { id: "r_acil", category: "butce", emoji: "🛟", speaker: "Finance Office", title: "Emergency Budget Support", prompt: "Cash is at a critical level. Alumni donors are ready to provide emergency support.",
    role: "strateji",
    left: decline("Tighten spending", { budget: 4, satisfaction: -3 }), right: approve("Accept emergency support", { budget: 22, reputation: -2 }), rescue: true },
];
