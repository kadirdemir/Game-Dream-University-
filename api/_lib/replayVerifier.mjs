// src/sim/RpgCharacters.ts
var RPG_CHARACTERS = [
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
    traitDesc: "Rector actions: +1 AI \xB7 +10% KP",
    perk: { kpiBonus: { AI: 1 }, kpBonusPct: 0.1 }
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
    traitDesc: "Rector actions: +1 MS \xB7 Crisis penalties \u221225%",
    perk: { kpiBonus: { MS: 1 }, crisisShieldPct: 0.25 }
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
    traitDesc: "Dean actions: +1 AK \xB7 +10% KP",
    perk: { kpiBonus: { AK: 1 }, kpBonusPct: 0.1 }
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
    perk: { kpiBonus: { PM: 1, OM: 1 } }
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
    perk: { kpiBonus: { AC: 1, AK: 1 } }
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
    traitDesc: "Project actions: +1 AI \xB7 +12% KP",
    perk: { kpiBonus: { AI: 1 }, kpBonusPct: 0.12 }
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
    traitDesc: "Admin actions: +1 PM \xB7 +10% KP",
    perk: { kpiBonus: { PM: 1 }, kpBonusPct: 0.1 }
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
    traitDesc: "While this role is active, building cost \u22126%",
    perk: { buildDiscountPct: 0.06, kpiBonus: { MS: 1 } }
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
    traitDesc: "Student Life actions: +1 OM \xB7 +10% KP",
    perk: { kpiBonus: { OM: 1 }, kpBonusPct: 0.1 }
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
    perk: { kpiBonus: { OM: 1, AI: 1 } }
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
    perk: { kpiBonus: { AK: 1, PM: 1 } }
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
    traitDesc: "Department actions: +1 AC \xB7 +10% KP",
    perk: { kpiBonus: { AC: 1 }, kpBonusPct: 0.1 }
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
    traitDesc: "Student Affairs actions: +1 OM \xB7 +10% KP",
    perk: { kpiBonus: { OM: 1 }, kpBonusPct: 0.1 }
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
    perk: { kpiBonus: { AI: 1 } }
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
    traitDesc: "While this role is active, building cost \u22128%",
    perk: { buildDiscountPct: 0.08, kpiBonus: { MS: 1 } }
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
    traitDesc: "Crisis penalties \u221220% \xB7 +10% KP",
    perk: { crisisShieldPct: 0.2, kpBonusPct: 0.1 }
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
    traitDesc: "While this role is active, building cost \u22128%",
    perk: { buildDiscountPct: 0.08, kpiBonus: { OM: 1 } }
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
    perk: { kpiBonus: { PM: 1, OM: 1 } }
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
    traitDesc: "Student actions: +1 OM \xB7 +10% KP",
    perk: { kpiBonus: { OM: 1 }, kpBonusPct: 0.1 }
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
    "name": "Wisdom Plane Tree",
    "category": "agac",
    "description": "Unlocks when Research (AC) \u2265 58 or at least 2 role actions are completed.",
    "flavor": "Unlocked if the 'Academic Incentive and Q1 Publication Race' card chose 'Extra internal research support for Q1 papers'.",
    "slotIndex": 0
  },
  {
    "id": "bahce_mezunlar_banki",
    "name": "Alumni Bench",
    "category": "bank",
    "description": "Unlocks when Term 2 is reached or the campus has at least 6 buildings.",
    "flavor": "Unlocked if the 'Graduation and Career Fair' card chose 'Large fair and alumni gathering'.",
    "slotIndex": 1
  },
  {
    "id": "bahce_proje_heykeli",
    "name": "Project Torch Statue",
    "category": "heykel",
    "description": "Unlocks when Research (AC) \u2265 64 or a Laboratory is built on campus.",
    "flavor": "Unlocked if the 'Major T\xDCB\u0130TAK / EU Grant Award' event occurred.",
    "slotIndex": 2
  },
  {
    "id": "bahce_akreditasyon_plaket_duvari",
    "name": "Accreditation Plaque Wall",
    "category": "plaket",
    "description": "Unlocks when Accreditation (AK) \u2265 60 or the Accreditation Line combo is triggered.",
    "flavor": "Unlocked if the 'Y\xD6KAK Institutional Accreditation Review' card chose 'Evidence and improvement drive' and AK \u2265 70.",
    "slotIndex": 3
  },
  {
    "id": "bahce_acik_hava_laboratuvari",
    "name": "Open-Air Laboratory",
    "category": "yapi",
    "description": "Unlocks when at least 2 building synergies are discovered or 2 Laboratories are built.",
    "flavor": "Unlocked if the 'Technopark and Industry Partnership' card chose 'Build the shared laboratory'.",
    "slotIndex": 4
  },
  {
    "id": "bahce_gunes_paneli_cardagi",
    "name": "Solar Panel Pergola",
    "category": "yapi",
    "description": "Unlocks when both a Courtyard and a Cafe are on campus.",
    "flavor": "Unlocked if the 'Green and Pedestrian Campus Transition' senate agenda was accepted.",
    "slotIndex": 5
  },
  {
    "id": "bahce_mezunlar_cesmesi",
    "name": "Alumni Fountain",
    "category": "su_ogesi",
    "description": "Unlocks when cash \u2265 115 or the university reaches Age 2.",
    "flavor": "Unlocked if the 'Alumni Donation Campaign' card chose 'Launch the campaign and grant naming rights'.",
    "slotIndex": 6
  },
  {
    "id": "bahce_odul_kuresi",
    "name": "Award Sphere",
    "category": "anit",
    "description": "Unlocks when Academic Reputation (AI) \u2265 70 and Research (AC) \u2265 65.",
    "flavor": "Unlocks when Academic Reputation \u2265 75 and Research \u2265 70.",
    "slotIndex": 7
  },
  {
    "id": "bahce_ogrenci_dostu_salincak",
    "name": "Student-Friendly Swing Corner",
    "category": "yapi",
    "description": "Unlocks when Student Satisfaction (OM) \u2265 65 or a Sports Center is built.",
    "flavor": "Unlocked if the 'Dining Hall and Dorm Satisfaction Crisis' card chose 'Renew the catering contract and increase portions'.",
    "slotIndex": 8
  },
  {
    "id": "bahce_erasmus_dunya_kuresi",
    "name": "World Friendship Globe",
    "category": "heykel",
    "description": "Unlocks when at least 3 Encyclopedia Quiz questions are solved or Reputation (AI) \u2265 62.",
    "flavor": "Unlocked if the 'Erasmus+ Bilateral Agreement Offer' card chose 'Sign all three agreements'.",
    "slotIndex": 9
  },
  {
    "id": "bahce_dayanisma_taslari",
    "name": "Solidarity Stones",
    "category": "anit",
    "description": "Unlocks when Fiscal Sustainability (MS) \u2265 65 and Staff Satisfaction (PM) \u2265 60.",
    "flavor": "Unlocked if the 'Budget Cut and Funding Crisis' card chose 'Freeze investments and protect services'.",
    "slotIndex": 10
  },
  {
    "id": "bahce_sprint_sampiyon_kubbesi",
    "name": "Sprint Champions Dome",
    "category": "anit",
    "description": "Unlocks when a 10-term Sprint is completed with 900+ TP.",
    "flavor": "Unlocked if a Gold medal was earned in any weekly 10-term sprint.",
    "slotIndex": 11
  }
];
var ENCYCLOPEDIA_QUIZ = [
  {
    "id": "q_senato_yk",
    "question": "Under higher-education law, which body is the highest academic decision-maker for teaching, research, and publication?",
    "options": [
      "University Senate",
      "University Executive Board",
      "Office of the Secretary",
      "Strategy Development Office"
    ],
    "correctIndex": 0,
    "explanation": "The University Senate is the highest academic decision body; the Executive Board assists the Rector on administrative and financial matters."
  },
  {
    "id": "q_yokak",
    "question": "Which independent public body runs institutional external review and accreditation for higher-education institutions?",
    "options": [
      "\xD6SYM",
      "Y\xD6KAK",
      "T\xDCB\u0130TAK",
      "A civil-service exam board"
    ],
    "correctIndex": 1,
    "explanation": "Y\xD6KAK (Turkish Higher Education Quality Council) evaluates university quality-assurance systems and institutional accreditation. \xD6SYM runs national placement exams, and T\xDCB\u0130TAK funds research."
  },
  {
    "id": "q_akts",
    "question": "Under the Bologna Process, how many ECTS credits equal a full-time undergraduate student's standard yearly workload?",
    "options": [
      "30 ECTS",
      "45 ECTS",
      "60 ECTS",
      "90 ECTS"
    ],
    "correctIndex": 2,
    "explanation": "One academic year (Fall + Spring) is 60 ECTS, and a four-year undergraduate program totals 240 ECTS."
  },
  {
    "id": "q_bap",
    "question": "What is the short name of the university unit that funds faculty research projects from internal resources?",
    "options": [
      "Student Affairs",
      "Student Life",
      "Internal Research Fund",
      "Records System"
    ],
    "correctIndex": 2,
    "explanation": "The Internal Research Projects coordination unit manages campus research funds and project support."
  },
  {
    "id": "q_sks",
    "question": "Which office is responsible for dining, housing, health, sports, and student clubs on campus?",
    "options": [
      "Student Life",
      "Student Affairs",
      "Facilities and Technical Services",
      "Information Technology"
    ],
    "correctIndex": 0,
    "explanation": "Student Life runs the dining hall, dorms and social facilities, club events, and campus quality of life."
  },
  {
    "id": "q_oidb",
    "question": "Which core administrative unit handles the academic calendar, course registration, quota and occupancy tracking, and diplomas?",
    "options": [
      "Strategy",
      "Student Affairs",
      "Library and Documentation",
      "Human Resources"
    ],
    "correctIndex": 1,
    "explanation": "Student Affairs manages registration, the calendar, and graduation processes from entry through commencement."
  },
  {
    "id": "q_oran",
    "question": "If the student-to-faculty ratio rises too far (for example above 35:1), which risk does university leadership face first?",
    "options": [
      "Research funds automatically double",
      "A drop in teaching quality and student satisfaction",
      "Building maintenance costs fall to zero",
      "Library capacity increases"
    ],
    "correctIndex": 1,
    "explanation": "Overcrowded classes and heavy advising loads quickly reduce academic quality and both student and staff satisfaction."
  },
  {
    "id": "q_vakif_devlet",
    "question": "What is the main revenue difference between foundation universities and public universities?",
    "options": [
      "A full treasury grant from the central budget",
      "Tuition, scholarship balance, and foundation contributions",
      "Municipal taxes",
      "Dining-hall income alone"
    ],
    "correctIndex": 1,
    "explanation": "Foundation universities are financed by tuition and scholarship balance, while public universities rely mainly on central-budget appropriations."
  },
  {
    "id": "q_q1",
    "question": "In academic publishing, what is it called when a journal sits in the top 25% of impact-factor rankings in its field?",
    "options": [
      "Q1",
      "Q4",
      "TR-100",
      "Class B"
    ],
    "correctIndex": 0,
    "explanation": "Q1 (Quartile 1) is the top 25% of internationally peer-reviewed journals by impact in a field."
  },
  {
    "id": "q_teknokent",
    "question": "What is the name of the zone where university labs and industry run joint R&D and entrepreneurship?",
    "options": [
      "Technology Development Zone (Technopark)",
      "Open Education Center",
      "Central Records Archive",
      "Rectorate Protocol Grounds"
    ],
    "correctIndex": 0,
    "explanation": "Technoparks support university-industry collaboration, patent output, and student and faculty entrepreneurship."
  },
  {
    "id": "q_genel_sekreter",
    "question": "Who coordinates the university's administrative offices and serves as rapporteur to the Senate and Executive Board?",
    "options": [
      "Dean",
      "Secretary",
      "Department Head",
      "Student Representative"
    ],
    "correctIndex": 1,
    "explanation": "The Secretary heads the administrative organization and reports to senior boards without a vote."
  },
  {
    "id": "q_erasmus",
    "question": "Which international exchange program supports student and faculty mobility in European higher education?",
    "options": [
      "Erasmus+",
      "Civil Service+",
      "Global Entrance Exam",
      "Research Fund EU"
    ],
    "correctIndex": 0,
    "explanation": "Erasmus+ uses bilateral agreements so students and faculty can study, intern, or teach abroad."
  }
];
var QUIZ_KP_REWARD = 15;

// src/data/schema.ts
var BUILDING_DEFS = {
  derslik: { id: "derslik", name: "Classroom", cost: 12, upkeep: 0.5, studentCap: 600, dormCap: 0, facultyCap: 20, footprint: [2, 2], buildableBy: ["rektor", "yapi"] },
  laboratuvar: { id: "laboratuvar", name: "Laboratory", cost: 18, upkeep: 1, studentCap: 120, dormCap: 0, facultyCap: 10, footprint: [2, 2], buildableBy: ["rektor", "yapi"] },
  kutuphane: { id: "kutuphane", name: "Library", cost: 20, upkeep: 0.8, studentCap: 300, dormCap: 0, facultyCap: 0, footprint: [3, 2], buildableBy: ["rektor", "yapi"] },
  yurt: { id: "yurt", name: "Dormitory", cost: 25, upkeep: 1.2, studentCap: 0, dormCap: 600, facultyCap: 0, footprint: [2, 3], buildableBy: ["rektor", "yapi"] },
  kafe: { id: "kafe", name: "Cafe / Dining Hall", cost: 8, upkeep: 0.4, studentCap: 400, dormCap: 0, facultyCap: 0, footprint: [2, 1], buildableBy: ["rektor", "yapi"] },
  kule: { id: "kule", name: "Tower / Admin Building", cost: 15, upkeep: 0.6, studentCap: 0, dormCap: 0, facultyCap: 40, footprint: [1, 1], buildableBy: ["rektor", "yapi"] },
  avlu: { id: "avlu", name: "Courtyard / Plaza", cost: 3, upkeep: 0.1, studentCap: 800, dormCap: 0, facultyCap: 0, footprint: [2, 2], buildableBy: ["rektor", "yapi"] },
  amfi: { id: "amfi", name: "Amphitheater", cost: 14, upkeep: 0.6, studentCap: 500, dormCap: 0, facultyCap: 0, footprint: [2, 2], buildableBy: ["rektor", "yapi"] },
  spor: { id: "spor", name: "Sports / Social Center", cost: 16, upkeep: 0.9, studentCap: 300, dormCap: 0, facultyCap: 0, footprint: [3, 2], buildableBy: ["rektor", "yapi"] }
};
var SYNERGY_RULES = [
  { id: "saatKulesi", name: "Clock Tower / Rectorate", requires: ["derslik", "kule"], adjacency: "orthogonal", maxActive: 3, incomeMultipliers: { industry: 1.03 }, kpiBonus: { AI: 4, AK: 2 } },
  { id: "arastirmaEnstitusu", name: "Research Institute", requires: ["laboratuvar", "avlu"], adjacency: "orthogonal", maxActive: 3, incomeMultipliers: { project: 1.25 }, kpiBonus: { AC: 5 } },
  { id: "yasamMerkezi", name: "Student Life Center", requires: ["yurt", "kafe"], adjacency: "orthogonal", maxActive: 3, incomeMultipliers: { sks: 1.15 }, kpiBonus: { OM: 4 } },
  { id: "senlikAmfisi", name: "Festival Amphitheater", requires: ["amfi", "avlu"], adjacency: "orthogonal", maxActive: 3, incomeMultipliers: { industry: 1.05 }, kpiBonus: { OM: 3, AI: 2, PM: 1 } },
  { id: "calismaKompleksi", name: "Academic Study Complex", requires: ["kutuphane", "derslik"], adjacency: "orthogonal", maxActive: 2, incomeMultipliers: {}, kpiBonus: { AK: 3, AC: 2, OM: 2 } }
];
var ROLE_CONFIGS = [
  {
    id: "rektor",
    name: "Rector",
    group: "akademik",
    canBuild: ["derslik", "laboratuvar", "kutuphane", "yurt", "kafe", "kule", "avlu", "amfi", "spor"],
    canRequest: [],
    actions: [{ id: "butce", label: "Approve the annual budget", period: "yillik", cooldownTerms: 3 }, { id: "kadro", label: "Allocate faculty posts", period: "donemlik", cooldownTerms: 1 }, { id: "oncelik", label: "Set a strategic priority", period: "yillik", cooldownTerms: 3 }, { id: "kriz", label: "Launch a crisis package", period: "anlik", cooldownTerms: 2 }],
    approvals: ["Senate", "Executive Board", "Higher Education Council / Strategy Budget (public)", "Board of Trustees (foundation)"],
    goals: [{ id: "r1", label: "Reach the next age within 3 years", reward: 3 }, { id: "r2", label: "Raise AI by 10 while MS \u2265 55", kpi: "AI", target: 10, reward: 2 }],
    affects: ["MS", "AI", "PM"],
    aiPolicy: "balancedGrowth"
  },
  {
    id: "dekan",
    name: "Dean",
    group: "akademik",
    canBuild: [],
    canRequest: ["derslik", "laboratuvar", "amfi"],
    actions: [{ id: "pay", label: "Allocate the faculty budget share", period: "yillik", cooldownTerms: 3 }, { id: "akred", label: "Apply for program accreditation", period: "donemlik", cooldownTerms: 2 }, { id: "kadroTalep", label: "Request teaching staff", period: "donemlik", cooldownTerms: 1 }, { id: "sektor", label: "Host an industry meetup", period: "donemlik", cooldownTerms: 2 }],
    approvals: ["Faculty Board", "Faculty Executive Board", "Senate"],
    goals: [{ id: "d1", label: "Accredit one program", kpi: "AK", target: 60, reward: 3 }, { id: "d2", label: "Keep the ratio under 25", reward: 2 }],
    affects: ["AK", "AC", "OM"],
    aiPolicy: "facultyBalance"
  },
  {
    id: "bolum",
    name: "Department Head",
    group: "akademik",
    canBuild: [],
    canRequest: ["derslik", "laboratuvar"],
    actions: [{ id: "yuk", label: "Balance teaching load", period: "donemlik", cooldownTerms: 1 }, { id: "kont", label: "Propose enrollment quota", period: "yillik", cooldownTerms: 3 }, { id: "mufredat", label: "Update the curriculum", period: "yillik", cooldownTerms: 3 }, { id: "seminer", label: "Seminar / project fair", period: "donemlik", cooldownTerms: 1 }],
    approvals: ["Department Board", "Department Academic Board", "Dean"],
    goals: [{ id: "b1", label: "Teaching-load imbalance < 10%", reward: 2 }, { id: "b2", label: "Complete 2 internal research projects", kpi: "AC", reward: 2 }],
    affects: ["AK", "OM", "AC"],
    aiPolicy: "scheduleBalance"
  },
  {
    id: "profesor",
    name: "Professor / Researcher",
    group: "akademik",
    canBuild: [],
    canRequest: ["laboratuvar"],
    actions: [{ id: "bap", label: "Apply for internal research funding", period: "donemlik", cooldownTerms: 1 }, { id: "tubitak", label: "Apply for national / EU funding", period: "donemlik", cooldownTerms: 2 }, { id: "yayin", label: "Produce a paper / patent", period: "donemlik", cooldownTerms: 1 }, { id: "lisansustu", label: "Admit graduate students", period: "yillik", cooldownTerms: 3 }],
    approvals: ["Research Funding Committee", "Ethics Board", "National / EU Funders"],
    goals: [{ id: "p1", label: "Publish 4 quality papers in 2 years", reward: 3 }, { id: "p2", label: "Win an externally funded project", reward: 2 }],
    affects: ["AC", "AI", "PM"],
    aiPolicy: "researchSeeking"
  },
  {
    id: "ogrenci",
    name: "Student (Representative)",
    group: "ogrenci",
    optional: true,
    canBuild: [],
    canRequest: ["avlu", "kafe", "spor"],
    actions: [{ id: "talep", label: "Build a request agenda", period: "anlik", cooldownTerms: 1 }, { id: "kulup", label: "Propose a club / festival", period: "donemlik", cooldownTerms: 1 }, { id: "anket", label: "Collect feedback", period: "donemlik", cooldownTerms: 1 }, { id: "mentor", label: "Peer mentoring", period: "donemlik", cooldownTerms: 2 }],
    approvals: ["Student Council", "Senate (representative seat)", "Student Life"],
    goals: [{ id: "o1", label: "OM +5", kpi: "OM", target: 5, reward: 2 }, { id: "o2", label: "Activate the Festival Amphitheater synergy", reward: 2 }],
    affects: ["OM", "AK"],
    aiPolicy: "studentVoice"
  },
  {
    id: "genelsekreter",
    name: "Secretary",
    group: "idari",
    canBuild: [],
    canRequest: ["kule"],
    actions: [{ id: "idari", label: "Assign administrative staff", period: "donemlik", cooldownTerms: 1 }, { id: "gundem", label: "Set the board agenda and follow through", period: "anlik", cooldownTerms: 0 }, { id: "satin", label: "Run procurement", period: "anlik", cooldownTerms: 0 }, { id: "surec", label: "Improve processes", period: "donemlik", cooldownTerms: 2 }],
    approvals: ["Executive Board", "Rector"],
    goals: [{ id: "g1", label: "Shorten processing time (PM +3)", kpi: "PM", target: 3, reward: 2 }],
    affects: ["PM", "MS"],
    aiPolicy: "processCoordinator"
  },
  {
    id: "oidb",
    name: "Student Affairs",
    group: "idari",
    canBuild: [],
    canRequest: ["kule"],
    actions: [{ id: "doluluk", label: "Analyze quota and occupancy", period: "yillik", cooldownTerms: 3 }, { id: "takvim", label: "Publish the academic calendar", period: "donemlik", cooldownTerms: 1 }, { id: "yos", label: "Run an international student campaign", period: "yillik", cooldownTerms: 3 }, { id: "mezun", label: "Track alumni outcomes", period: "donemlik", cooldownTerms: 2 }],
    approvals: ["Senate", "Higher Education Council"],
    goals: [{ id: "s1", label: "Occupancy > 90%", reward: 2 }, { id: "s2", label: "Raise international student share by 3 points", reward: 2 }],
    affects: ["KAP", "OM", "MS"],
    aiPolicy: "enrollmentBalance"
  },
  {
    id: "sks",
    name: "Student Life",
    group: "idari",
    canBuild: [],
    canRequest: ["yurt", "kafe", "spor"],
    actions: [{ id: "yemek", label: "Balance dining and housing", period: "donemlik", cooldownTerms: 1 }, { id: "burs", label: "Distribute scholarships", period: "donemlik", cooldownTerms: 1 }, { id: "senlik", label: "Host a festival and sports event", period: "donemlik", cooldownTerms: 2 }, { id: "topluluk", label: "Support student clubs", period: "donemlik", cooldownTerms: 1 }],
    approvals: ["Student Life Board", "Rector", "Strategy"],
    goals: [{ id: "k1", label: "OM \u2265 70", kpi: "OM", target: 70, reward: 3 }, { id: "k2", label: "Dorm coverage > 80%", reward: 2 }],
    affects: ["OM", "MS"],
    aiPolicy: "campusLife"
  },
  {
    id: "strateji",
    name: "Strategy",
    group: "idari",
    canBuild: [],
    canRequest: [],
    actions: [{ id: "rapor", label: "Publish a budget execution report", period: "donemlik", cooldownTerms: 1 }, { id: "aktarim", label: "Propose a budget transfer", period: "donemlik", cooldownTerms: 1 }, { id: "uygunluk", label: "Check investment eligibility", period: "anlik", cooldownTerms: 0 }, { id: "uyari", label: "Issue an early fiscal-risk warning", period: "anlik", cooldownTerms: 0 }],
    approvals: ["Rector", "Executive Board", "Strategy and Budget Office (public)", "Board of Trustees (foundation)"],
    goals: [{ id: "m1", label: "MS \u2265 60", kpi: "MS", target: 60, reward: 3 }, { id: "m2", label: "Variance < 5%", reward: 2 }],
    affects: ["MS"],
    aiPolicy: "fiscalWatch"
  },
  {
    id: "yapi",
    name: "Facilities",
    group: "idari",
    canBuild: ["derslik", "laboratuvar", "kutuphane", "yurt", "kafe", "kule", "avlu", "amfi", "spor"],
    canRequest: [],
    actions: [{ id: "insaat", label: "Start construction", period: "anlik", cooldownTerms: 0 }, { id: "bakim", label: "Run a maintenance program", period: "donemlik", cooldownTerms: 1 }, { id: "enerji", label: "Improve energy efficiency (\u22128% upkeep)", period: "yillik", cooldownTerms: 6 }, { id: "sinerji", label: "Plan synergy placement", period: "anlik", cooldownTerms: 0 }],
    approvals: ["Tender Committee", "Rector", "Board of Trustees (foundation)"],
    goals: [{ id: "y1", label: "Load 0.75\u20130.95", kpi: "KAP", reward: 2 }, { id: "y2", label: "Activate 3 synergies", reward: 3 }],
    affects: ["KAP", "MS", "OM"],
    aiPolicy: "campusPlanner"
  }
];
var STARTING_POPULATION = {
  devlet: { startQuota: 3e3, startFaculty: 130, enrolledRatio: 0.94, adminRatio: 0.55, v3Enrolled: 650, v3Faculty: 40 },
  vakif: { startQuota: 2e3, startFaculty: 90, enrolledRatio: 0.94, adminRatio: 0.55, v3Enrolled: 650, v3Faculty: 35 }
};
var V3_STUDENT_GROWTH = 0.25;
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
      startQuota: STARTING_POPULATION.devlet.startQuota,
      startFaculty: STARTING_POPULATION.devlet.startFaculty,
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
      startQuota: STARTING_POPULATION.vakif.startQuota,
      startFaculty: STARTING_POPULATION.vakif.startFaculty,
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

// src/sim/SwipeDeck.ts
var VALID_SWIPE_ROLES = /* @__PURE__ */ new Set([
  "rektor",
  "dekan",
  "bolum",
  "profesor",
  "ogrenci",
  "genelsekreter",
  "oidb",
  "sks",
  "strateji",
  "yapi"
]);
var SWIPE_SPEAKER_ROLE = {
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
  "K\xFCt\xFCphane Daire Ba\u015Fkan\u0131": "genelsekreter",
  "\xD6\u011Frenci Konseyi": "ogrenci",
  "Ara\u015Ft\u0131rma Dekanl\u0131\u011F\u0131": "dekan",
  "Sa\u011Fl\u0131k, K\xFClt\xFCr ve Spor": "sks",
  "\xD6\u011Frenci \u0130\u015Fleri": "oidb",
  "Spor Kul\xFCpleri Birli\u011Fi": "ogrenci",
  "K\xFClt\xFCr Sanat Kul\xFCb\xFC": "ogrenci",
  "Peyzaj Ekibi": "yapi",
  "Genel Sekreterlik": "genelsekreter",
  "Profes\xF6rler Kurulu": "profesor",
  "Uluslararas\u0131 \u0130li\u015Fkiler": "oidb",
  "Bilgisayar B\xF6l\xFCm\xFC": "bolum",
  "Uzaktan E\u011Fitim Merkezi": "dekan",
  "Lisans\xFCst\xFC Enstit\xFC": "profesor",
  "Yay\u0131n Komisyonu": "profesor",
  "K\xFCt\xFCphane Personeli": "genelsekreter",
  "Kamp\xFCs Ula\u015F\u0131m Birimi": "genelsekreter",
  "Yemekhane Komisyonu": "sks",
  "Robotik ve E-Spor Kul\xFCb\xFC": "ogrenci",
  "Psikolojik Dan\u0131\u015Fmanl\u0131k": "sks",
  "Strateji Daire Ba\u015Fkan\u0131": "strateji",
  Senato: "rektor",
  "Yap\u0131 \u0130\u015Fleri": "yapi",
  "Akreditasyon Kurulu": "dekan",
  "Personel Daire Ba\u015Fkanl\u0131\u011F\u0131": "genelsekreter",
  "Mezunlar Derne\u011Fi": "oidb",
  "Mali \u0130\u015Fler": "strateji",
  "Veterinerlik Kul\xFCb\xFC": "ogrenci",
  "\u0130leti\u015Fim Toplulu\u011Fu": "ogrenci",
  "Bilgi \u0130\u015Flem": "genelsekreter",
  "Tarih B\xF6l\xFCm\xFC": "bolum",
  "S\xFCrekli E\u011Fitim Merkezi": "dekan",
  K\u00FCt\u00FCphane: "genelsekreter",
  "D\xF6ner Sermaye": "strateji",
  "Eri\u015Filebilirlik Komisyonu": "yapi"
};
var CATEGORY_ROLE = {
  insa: "yapi",
  akademik: "dekan",
  ogrenci: "ogrenci",
  butce: "strateji"
};
function isSwipeRoleId(value) {
  return typeof value === "string" && VALID_SWIPE_ROLES.has(value);
}
function swipeCardRole(card) {
  if (isSwipeRoleId(card.role)) return card.role;
  const fromSpeaker = SWIPE_SPEAKER_ROLE[card.speaker];
  if (fromSpeaker) return fromSpeaker;
  return CATEGORY_ROLE[card.category] ?? "dekan";
}
var approve = (label, effects, buildId) => ({
  label,
  stamp: "\u2713 " + label.toUpperCase(),
  effects,
  buildId
});
var decline = (label, effects) => ({
  label,
  stamp: "\u2715 " + label.toUpperCase(),
  effects
});
var SWIPE_DECK = [
  {
    id: "b_kutuphane",
    category: "insa",
    emoji: "\u{1F4DA}",
    speaker: "Library Directorate",
    title: "New Central Library",
    prompt: "Students want quiet study space and a central library open 24/7. Shall we build it?",
    role: "genelsekreter",
    left: decline("Postpone for now", { satisfaction: -3 }),
    right: approve("Build the library", { academic: 6, satisfaction: 3 }, "kutuphane")
  },
  {
    id: "b_kafe",
    category: "insa",
    emoji: "\u2615",
    speaker: "Student Council",
    title: "Campus Cafe",
    prompt: "Should we open an affordable cafe and dining hall for breaks between classes?",
    role: "ogrenci",
    left: decline("No need", { satisfaction: -2 }),
    right: approve("Open the cafe", { satisfaction: 6, budget: 1 }, "kafe")
  },
  {
    id: "b_lab",
    category: "insa",
    emoji: "\u{1F9EA}",
    speaker: "Research Deanery",
    title: "Research Laboratory",
    prompt: "A proposal arrived to build a modern research laboratory for new projects.",
    role: "dekan",
    left: decline("Hold off", { research: -2 }),
    right: approve("Build the lab", { academic: 4, reputation: 4 }, "laboratuvar")
  },
  {
    id: "b_yurt",
    category: "insa",
    emoji: "\u{1F6CF}\uFE0F",
    speaker: "Student Life Office",
    title: "Student Dormitory",
    prompt: "Demand is rising for on-campus housing for students coming from outside the city.",
    role: "sks",
    left: decline("Leave it to private halls", { satisfaction: -3, reputation: -1 }),
    right: approve("Build the dormitory", { satisfaction: 7 }, "yurt")
  },
  {
    id: "b_derslik",
    category: "insa",
    emoji: "\u{1F3EB}",
    speaker: "Student Affairs",
    title: "New Lecture Block",
    prompt: "Lecture halls are overflowing as enrollment grows. Shall we build a new block?",
    role: "oidb",
    left: decline("Stay cramped", { academic: -3, satisfaction: -2 }),
    right: approve("Build the lecture block", { academic: 5 }, "derslik")
  },
  {
    id: "b_spor",
    category: "insa",
    emoji: "\u26BD",
    speaker: "Sports Clubs Union",
    title: "Sports and Social Center",
    prompt: "Clubs collected signatures for an indoor sports hall and social center.",
    role: "ogrenci",
    left: decline("Decline", { satisfaction: -4 }),
    right: approve("Build the center", { satisfaction: 6, reputation: 2 }, "spor")
  },
  {
    id: "b_amfi",
    category: "insa",
    emoji: "\u{1F3AD}",
    speaker: "Arts and Culture Club",
    title: "Open-Air Amphitheater",
    prompt: "A proposal suggests an amphitheater for concerts, talks, and graduations.",
    role: "ogrenci",
    left: decline("Rent a hall", { budget: -2, satisfaction: 1 }),
    right: approve("Build the amphitheater", { satisfaction: 4, reputation: 3 }, "amfi")
  },
  {
    id: "b_avlu",
    category: "insa",
    emoji: "\u{1F333}",
    speaker: "Landscape Team",
    title: "Campus Courtyard and Square",
    prompt: "Shall we add a green courtyard and meeting square between the buildings?",
    role: "yapi",
    left: decline("Build a car park", { budget: 2, satisfaction: -2 }),
    right: approve("Lay out the courtyard", { satisfaction: 5 }, "avlu")
  },
  {
    id: "b_kule",
    category: "insa",
    emoji: "\u{1F570}\uFE0F",
    speaker: "Secretary General's Office",
    title: "Clock Tower and Admin Building",
    prompt: "A project is ready for a clock tower and administration building as the campus landmark.",
    role: "genelsekreter",
    left: decline("Drop the plan", {}),
    right: approve("Strengthen the Rectorate", { reputation: 6, academic: 1 }, "kule")
  },
  {
    id: "a_tubitak",
    category: "akademik",
    emoji: "\u{1F52C}",
    speaker: "Professors' Council",
    title: "T\xDCB\u0130TAK Project Call",
    prompt: "Matching funds are needed to apply for a major T\xDCB\u0130TAK (The Scientific and Technological Research Council of T\xFCrkiye) call.",
    role: "profesor",
    left: decline("Skip this year", { research: -2 }),
    right: approve("Set aside matching funds", { budget: -6, research: 7, reputation: 3 })
  },
  {
    id: "a_degisim",
    category: "akademik",
    emoji: "\u{1F30D}",
    speaker: "International Office",
    title: "International Exchange",
    prompt: "Three universities abroad offered an Erasmus-style exchange agreement.",
    role: "oidb",
    left: decline("Postpone", { reputation: -2 }),
    right: approve("Sign the agreement", { budget: -4, reputation: 5, satisfaction: 3 })
  },
  {
    id: "a_yz",
    category: "akademik",
    emoji: "\u{1F916}",
    speaker: "Computer Science Department",
    title: "Artificial Intelligence Lab",
    prompt: "Students and faculty want a GPU lab for artificial intelligence work.",
    role: "bolum",
    left: decline("Buy cloud credits", { budget: -3, research: 2 }),
    right: approve("Build the lab", { academic: 3, research: 5 }, "laboratuvar")
  },
  {
    id: "a_acikders",
    category: "akademik",
    emoji: "\u{1F9D1}\u200D\u{1F3EB}",
    speaker: "Distance Education Center",
    title: "Open Course Archive",
    prompt: "Shall we publish lecture recordings in an archive open to everyone?",
    role: "dekan",
    left: decline("Keep them closed", { reputation: -1 }),
    right: approve("Open the archive", { budget: -2, reputation: 4, academic: 2 })
  },
  {
    id: "a_doktora",
    category: "akademik",
    emoji: "\u{1F393}",
    speaker: "Graduate Institute",
    title: "Doctoral Scholarship Program",
    prompt: "Shall we start a scholarship program to attract strong doctoral students?",
    role: "profesor",
    left: decline("Protect the budget", { research: -1 }),
    right: approve("Start the scholarships", { budget: -7, research: 6, reputation: 2 })
  },
  {
    id: "a_yayin",
    category: "akademik",
    emoji: "\u{1F4F0}",
    speaker: "Publications Committee",
    title: "Publication Incentive",
    prompt: "Shall we reward faculty who publish in international indexes?",
    role: "profesor",
    left: decline("Do not award", { reputation: -2 }),
    right: approve("Grant the incentive", { budget: -4, reputation: 5, research: 2 })
  },
  {
    id: "o_senlik",
    category: "ogrenci",
    emoji: "\u{1F389}",
    speaker: "Student Council",
    title: "Spring Festival",
    prompt: "We want to hold a large spring festival on campus this year!",
    role: "ogrenci",
    left: decline("No budget", { satisfaction: -5 }),
    right: approve("Support the festival", { budget: -5, satisfaction: 8, reputation: 1 })
  },
  {
    id: "o_724",
    category: "ogrenci",
    emoji: "\u{1F319}",
    speaker: "Library Staff",
    title: "Library Open 24/7",
    prompt: "Should the library stay open through the night in exam season? Extra staff will be needed.",
    role: "genelsekreter",
    left: decline("Keep normal hours", { satisfaction: -2 }),
    right: approve("Keep it open at night", { budget: -3, satisfaction: 4, academic: 3 })
  },
  {
    id: "o_ring",
    category: "ogrenci",
    emoji: "\u{1F68C}",
    speaker: "Campus Transport Unit",
    title: "Campus Shuttle Buses",
    prompt: "Shall we start free shuttle routes between dormitories and faculties?",
    role: "genelsekreter",
    left: decline("No need", { satisfaction: -3 }),
    right: approve("Start the shuttles", { budget: -4, satisfaction: 5 })
  },
  {
    id: "o_menu",
    category: "ogrenci",
    emoji: "\u{1F37D}\uFE0F",
    speaker: "Dining Committee",
    title: "Dining Hall Menu",
    prompt: "Students want a better dining-hall menu and stable prices.",
    role: "sks",
    left: decline("Raise prices", { budget: 4, satisfaction: -5 }),
    right: approve("Improve the menu", { budget: -4, satisfaction: 6 })
  },
  {
    id: "o_robotik",
    category: "ogrenci",
    emoji: "\u{1F579}\uFE0F",
    speaker: "Robotics and Esports Club",
    title: "Robotics and Esports Club",
    prompt: "The club wants equipment and sponsorship support to enter competitions.",
    role: "ogrenci",
    left: decline("Do not support", { satisfaction: -2, reputation: -1 }),
    right: approve("Support the club", { budget: -3, satisfaction: 4, reputation: 3 })
  },
  {
    id: "o_psikoloji",
    category: "ogrenci",
    emoji: "\u{1F9E0}",
    speaker: "Counseling Service",
    title: "Counseling Center",
    prompt: "Extra staff are requested so students can receive free psychological counseling.",
    role: "sks",
    left: decline("Current staff is enough", { satisfaction: -3 }),
    right: approve("Add staff", { budget: -3, satisfaction: 5 })
  },
  {
    id: "k_sponsor",
    category: "butce",
    emoji: "\u{1F91D}",
    speaker: "Strategy Director",
    title: "Sponsorship Agreement",
    prompt: "A technology company wants to sponsor the campus and asks for naming rights on a building.",
    role: "strateji",
    left: decline("Stay independent", { reputation: 2 }),
    right: approve("Accept the sponsorship", { budget: 14, reputation: -2 })
  },
  {
    id: "k_burs",
    category: "butce",
    emoji: "\u{1F393}",
    speaker: "Senate",
    title: "Scholarships and Fees",
    prompt: "The Senate is discussing a budget share to increase the number of scholarships.",
    role: "rektor",
    left: decline("Keep scholarships flat", { satisfaction: -2, budget: 2 }),
    right: approve("Increase scholarships", { budget: -6, satisfaction: 5, reputation: 2 })
  },
  {
    id: "k_enerji",
    category: "butce",
    emoji: "\u{1F4A1}",
    speaker: "Facilities",
    title: "Energy Saving",
    prompt: "Shall we invest in LED lighting and solar panels to cut energy costs?",
    role: "yapi",
    left: decline("Leave it for later", { budget: -2 }),
    right: approve("Make the investment", { budget: -5, reputation: 3 })
  },
  {
    id: "k_yagmur",
    category: "butce",
    emoji: "\u{1F327}\uFE0F",
    speaker: "Facilities",
    title: "Stormwater Drainage",
    prompt: "Campus roads flood in heavy rain. Shall we renew the drainage?",
    role: "yapi",
    left: decline("Take the risk", { satisfaction: -3, academic: -1 }),
    right: approve("Renew the drainage", { budget: -5, satisfaction: 3 })
  },
  {
    id: "k_yok",
    category: "butce",
    emoji: "\u{1F4CB}",
    speaker: "Accreditation Board",
    title: "Y\xD6K Accreditation Visit",
    prompt: "A Y\xD6K (Council of Higher Education) accreditation team will be on campus next month. Shall we fund extra preparation?",
    role: "dekan",
    left: decline("Go in as we are", { academic: -4 }),
    right: approve("Invest in preparation", { budget: -5, academic: 7 })
  },
  {
    id: "k_personel",
    category: "butce",
    emoji: "\u{1F469}\u200D\u{1F3EB}",
    speaker: "Personnel Directorate",
    title: "Faculty Hiring Request",
    prompt: "Departments want new teaching posts to cover the course load.",
    role: "genelsekreter",
    left: decline("Freeze hiring", { academic: -3 }),
    right: approve("Open posts", { budget: -6, academic: 4, reputation: 2 })
  },
  {
    id: "k_mezun",
    category: "butce",
    emoji: "\u{1F397}\uFE0F",
    speaker: "Alumni Association",
    title: "Alumni Giving Campaign",
    prompt: "The alumni association proposes a fundraising campaign for the campus.",
    role: "oidb",
    left: decline("No need", {}),
    right: approve("Launch the campaign", { budget: 9, reputation: 1 })
  },
  {
    id: "s_kedi",
    category: "ogrenci",
    emoji: "\u{1F408}",
    speaker: "Veterinary Club",
    title: "Campus Cats",
    prompt: "Shall we start a shelter and neutering program for campus cats?",
    role: "ogrenci",
    left: decline("Leave it to the club", { satisfaction: 1 }),
    right: approve("Start the program", { budget: -2, satisfaction: 3, reputation: 1 })
  },
  {
    id: "s_maskot",
    category: "ogrenci",
    emoji: "\u{1F54A}\uFE0F",
    speaker: "Student Council",
    title: "Campus Mascot",
    prompt: "A vote is underway to choose a mascot among a gull, an olive tree, and a robot. Shall we adopt the result?",
    role: "ogrenci",
    left: decline("Postpone", { satisfaction: -2 }),
    right: approve("Unveil the mascot", { budget: -1.5, satisfaction: 4, reputation: 1 })
  },
  {
    id: "s_radyo",
    category: "ogrenci",
    emoji: "\u{1F4FB}",
    speaker: "Media Society",
    title: "Campus Radio",
    prompt: "Shall the old security booth become a radio studio?",
    role: "ogrenci",
    left: decline("Refuse permission", { satisfaction: -2 }),
    right: approve("Build the studio", { budget: -2.5, satisfaction: 4, reputation: 2 })
  },
  {
    id: "s_siber",
    category: "butce",
    emoji: "\u{1F6E1}\uFE0F",
    speaker: "IT Services",
    title: "Phishing Attack",
    prompt: "Fake scholarship emails compromised dozens of accounts. Shall we bring in outside security support?",
    role: "genelsekreter",
    left: decline("Handle it internally", { academic: -1 }),
    right: approve("Hire specialist support", { budget: -6, academic: 3, reputation: 1 })
  },
  {
    id: "s_afet",
    category: "butce",
    emoji: "\u{1F6A8}",
    speaker: "Facilities",
    title: "Disaster Drill",
    prompt: "Emergency planners want an updated assembly plan and a drill. Shall we run a full-scale drill?",
    role: "yapi",
    left: decline("Only update the documents", { academic: 1 }),
    right: approve("Run the drill", { budget: -3, academic: 3, satisfaction: 1 })
  },
  {
    id: "s_arkeoloji",
    category: "insa",
    emoji: "\u{1F3FA}",
    speaker: "History Department",
    title: "Remains in the Excavation",
    prompt: "Ancient stone walls appeared in a foundation trench. Shall we turn the site into an open-air exhibit?",
    role: "bolum",
    left: decline("Continue construction", { reputation: -2 }),
    right: approve("Open-air exhibit", { budget: -5, reputation: 4, research: 2 })
  },
  {
    id: "s_vegan",
    category: "ogrenci",
    emoji: "\u{1F957}",
    speaker: "Dining Committee",
    title: "Vegan Menu",
    prompt: "Students want a vegan option every day. Shall we add one?",
    role: "sks",
    left: decline("No need", { satisfaction: -2, budget: 1 }),
    right: approve("Add a vegan option", { budget: -2, satisfaction: 3 })
  },
  {
    id: "s_cocuk",
    category: "akademik",
    emoji: "\u{1F9D2}",
    speaker: "Continuing Education Center",
    title: "Children's University",
    prompt: "Shall we run science workshops for children in the summer holiday?",
    role: "dekan",
    left: decline("Not this summer", { reputation: -1 }),
    right: approve("Run the workshops", { budget: -3, reputation: 3, satisfaction: 2 })
  },
  {
    id: "s_acikders",
    category: "akademik",
    emoji: "\u{1F4D6}",
    speaker: "Library",
    title: "Open Lecture Notes",
    prompt: "Shall we encourage faculty open notes instead of expensive textbooks?",
    role: "genelsekreter",
    left: decline("Buy extra textbook copies", { budget: -2, satisfaction: 2 }),
    right: approve("Encourage open notes", { budget: -3, academic: 3, satisfaction: 3 })
  },
  {
    id: "s_doner",
    category: "butce",
    emoji: "\u{1F9FE}",
    speaker: "Revolving Fund Office",
    title: "Consulting Income",
    prompt: "Local institutions want paid consulting. Shall we accept?",
    role: "strateji",
    left: decline("Protect teaching load", { reputation: 0 }),
    right: approve("Accept the consulting", { budget: 6, research: 2 })
  },
  {
    id: "s_engelsiz",
    category: "insa",
    emoji: "\u267F",
    speaker: "Accessibility Committee",
    title: "Accessible Campus",
    prompt: "Shall we add elevators and automatic doors to two buildings?",
    role: "yapi",
    left: decline("Small adjustments", { budget: -1.5, satisfaction: 1 }),
    right: approve("Fix the gaps", { budget: -8, satisfaction: 3, academic: 3, reputation: 2 })
  },
  {
    id: "s_pilav",
    category: "ogrenci",
    emoji: "\u{1F35A}",
    speaker: "Alumni Association",
    title: "Alumni Reunion Day",
    prompt: "Shall the traditional alumni gathering be held on campus?",
    role: "oidb",
    left: decline("Skip this year", { reputation: -1 }),
    right: approve("Hold the reunion", { budget: -1.5, reputation: 2, satisfaction: 2 })
  },
  {
    id: "r_acil",
    category: "butce",
    emoji: "\u{1F6DF}",
    speaker: "Finance Office",
    title: "Emergency Budget Support",
    prompt: "Cash is at a critical level. Alumni donors are ready to provide emergency support.",
    role: "strateji",
    left: decline("Tighten spending", { budget: 4, satisfaction: -3 }),
    right: approve("Accept emergency support", { budget: 22, reputation: -2 }),
    rescue: true
  }
];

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
    a: "The famous artist's manager is asking for an extra fee that was not in the contract.",
    b: "A local group was chosen; students are collecting signatures for a bigger stage next year.",
    c: "The festival stayed small; the council complains that there was no concert this year."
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
function cardsOfOtherTitle(pool, lastRole) {
  if (!lastRole || pool.length === 0) return pool;
  return pool.filter((c) => swipeCardRole(c) !== lastRole);
}
function pickVariedSwipeCard(ctx) {
  if (ctx.cash < 12) {
    const rescue = ctx.deck.find((c) => c.rescue);
    if (rescue) return rescue;
  }
  const normal = ctx.deck.filter((c) => !c.rescue);
  const window2 = Math.min(SWIPE_RECENT_WINDOW, Math.max(3, Math.floor(normal.length / 2)));
  const recent = new Set(ctx.recent.slice(-window2));
  const lastTwo = ctx.lastCategories.slice(-2);
  const stages = [];
  if (ctx.swipeCount < 2) {
    const opening = normal.filter((c) => c.category === "insa");
    const fresh = opening.filter((c) => !ctx.recent.includes(c.id) && !ctx.shownThisTerm.has(c.id));
    stages.push(fresh.length > 0 ? fresh : opening.filter((c) => !ctx.shownThisTerm.has(c.id)));
    stages.push(opening);
    stages.push(normal.filter((c) => !ctx.shownThisTerm.has(c.id)));
    stages.push(normal);
  } else {
    const unseen = normal.filter((c) => !recent.has(c.id) && !ctx.shownThisTerm.has(c.id));
    const varied = lastTwo.length > 0 ? unseen.filter((c) => !lastTwo.includes(c.category)) : unseen;
    stages.push(varied.length > 0 ? varied : unseen);
    stages.push(unseen);
    stages.push(normal.filter((c) => !ctx.shownThisTerm.has(c.id)));
    stages.push(normal);
  }
  for (const stage of stages) {
    const rotated = cardsOfOtherTitle(stage, ctx.lastRole);
    if (rotated.length > 0) return rotated[ctx.rng.nextInt(rotated.length)] ?? rotated[0];
  }
  const lastId = ctx.recent[ctx.recent.length - 1];
  const notSameCard = normal.filter((c) => c.id !== lastId);
  const fallback = notSameCard.length > 0 ? notSameCard : normal;
  return fallback[ctx.rng.nextInt(fallback.length)] ?? normal[0];
}
function rememberShow(shows, ev, tick, cap = 48) {
  const next = [...shows, { id: ev.id, tick, category: eventCategory(ev), tone: eventTone(ev) }];
  return next.length > cap ? next.slice(-cap) : next;
}

// src/sim/UniversityCatalog.ts
var FOREIGN_UNIVERSITIES = [
  { name: "University of Oxford", shortName: "Oxford" },
  { name: "University of Cambridge", shortName: "Cambridge" },
  { name: "University of Edinburgh", shortName: "Edinburgh" },
  { name: "ETH Zurich", shortName: "ETH Zurich" },
  { name: "EPFL", shortName: "EPFL" },
  { name: "Sorbonne University", shortName: "Sorbonne University" },
  { name: "Technical University of Munich", shortName: "TU Munich" },
  { name: "Heidelberg University", shortName: "Heidelberg" },
  { name: "University of Amsterdam", shortName: "Amsterdam" },
  { name: "Delft University of Technology", shortName: "TU Delft" },
  { name: "KU Leuven", shortName: "KU Leuven" },
  { name: "University of Bologna", shortName: "Bologna" },
  { name: "University of Copenhagen", shortName: "Copenhagen" },
  { name: "Trinity College Dublin", shortName: "Trinity College Dublin" },
  { name: "University of Helsinki", shortName: "Helsinki" },
  { name: "University of Vienna", shortName: "Vienna" },
  { name: "Uppsala University", shortName: "Uppsala" },
  { name: "University of Barcelona", shortName: "Barcelona" },
  { name: "Charles University", shortName: "Charles University" },
  { name: "Harvard University", shortName: "Harvard" },
  { name: "Stanford University", shortName: "Stanford" },
  { name: "Massachusetts Institute of Technology", shortName: "MIT" },
  { name: "University of California, Berkeley", shortName: "UC Berkeley" },
  { name: "Yale University", shortName: "Yale" },
  { name: "Princeton University", shortName: "Princeton" },
  { name: "University of Toronto", shortName: "Toronto" },
  { name: "McGill University", shortName: "McGill" },
  { name: "University of British Columbia", shortName: "UBC" },
  { name: "University of Tokyo", shortName: "Tokyo" },
  { name: "Kyoto University", shortName: "Kyoto" },
  { name: "Seoul National University", shortName: "Seoul National" },
  { name: "Tsinghua University", shortName: "Tsinghua" },
  { name: "Peking University", shortName: "Peking University" },
  { name: "National University of Singapore", shortName: "NUS" },
  { name: "Nanyang Technological University", shortName: "NTU Singapore" },
  { name: "University of Hong Kong", shortName: "Hong Kong" },
  { name: "Indian Institute of Technology Bombay", shortName: "IIT Bombay" },
  { name: "University of Malaya", shortName: "Malaya" },
  { name: "American University of Beirut", shortName: "AUB" },
  { name: "Hebrew University of Jerusalem", shortName: "Hebrew University" },
  { name: "Qatar University", shortName: "Qatar University" },
  { name: "King Abdullah University of Science and Technology", shortName: "KAUST" },
  { name: "University of Jordan", shortName: "Jordan" },
  { name: "University of S\xE3o Paulo", shortName: "S\xE3o Paulo" },
  { name: "National Autonomous University of Mexico", shortName: "UNAM" },
  { name: "University of Buenos Aires", shortName: "Buenos Aires" },
  { name: "University of Chile", shortName: "Chile" },
  { name: "Pontifical Catholic University of Chile", shortName: "UC Chile" },
  { name: "University of the Andes (Colombia)", shortName: "Uniandes" },
  { name: "University of Cape Town", shortName: "Cape Town" },
  { name: "Stellenbosch University", shortName: "Stellenbosch" },
  { name: "Cairo University", shortName: "Cairo University" },
  { name: "University of Nairobi", shortName: "Nairobi" },
  { name: "University of Ghana", shortName: "Ghana" },
  { name: "Makerere University", shortName: "Makerere" },
  { name: "University of Melbourne", shortName: "Melbourne" },
  { name: "University of Sydney", shortName: "Sydney" },
  { name: "Australian National University", shortName: "ANU" },
  { name: "University of Auckland", shortName: "Auckland" },
  { name: "University of Otago", shortName: "Otago" }
];
var FOREIGN_UNIVERSITY_NAMES = FOREIGN_UNIVERSITIES.map((u) => u.name);
function pickForeignUniversityName(rng = Math.random) {
  const i = Math.floor(rng() * FOREIGN_UNIVERSITIES.length) % FOREIGN_UNIVERSITIES.length;
  return FOREIGN_UNIVERSITIES[i]?.name ?? "University of Oxford";
}
var CAMPUS_PLAYER_PLACEHOLDER = "Campus";

// src/data/events.json
var events_default = {
  schemaVersion: "1.0.0",
  locale: "en-US",
  kpiKeys: {
    MS: "Budget",
    AI: "Academic Reputation",
    AC: "Research",
    OM: "Student Satisfaction",
    PM: "Staff Satisfaction",
    AK: "Accreditation"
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
      note: "Only for the active role"
    },
    bigEventsPerTerm: {
      max: 2
    },
    rules: [
      "The same card does not return until cooldownTerms has elapsed.",
      "Crisis cards take priority when their trigger condition is met.",
      "Chain: a decision card can trigger a major event through chainTo; delayed effects apply afterTerms later.",
      "There are no classes in the summer term; budget, staffing, and maintenance cards gain weight."
    ]
  },
  events: [
    {
      id: "kk01",
      type: "karar_karti",
      title: "Y\xD6KAK Institutional Accreditation Review",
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
      situation: "The Y\xD6KAK (Turkish Higher Education Quality Council) external review team will be on campus next month. Evidence in the self-evaluation file that student feedback has been reflected in improvement is weak; the quality commission is carrying files down the corridor.",
      choices: [
        {
          id: "a",
          label: "Evidence and improvement drive",
          description: "Every unit completes PDCA-cycle evidence within two weeks; class schedules slip.",
          effects: {
            AK: 6,
            PM: -3,
            OM: -1
          },
          outcome: "The review team praised a culture of continuous improvement; two areas for development were noted.",
          cashDelta: -4
        },
        {
          id: "b",
          label: "Focus on strengths and defer the weak area",
          description: 'The presentation is built around research and community contribution; the feedback gap is passed off as "planned."',
          effects: {
            AK: 2,
            AI: 1
          },
          outcome: "The report was polite but clear: the feedback gap became a conditional monitoring item.",
          cashDelta: -1,
          delayed: [
            {
              afterTerms: 2,
              effects: {
                AK: -4
              },
              note: "The same gap was raised again at the follow-up visit; the accreditation score slipped."
            }
          ]
        },
        {
          id: "c",
          label: "Bring students into the process",
          description: "Student representatives speak in focus groups; preparation takes longer, but real data emerges.",
          effects: {
            AK: 4,
            OM: 3,
            PM: -1
          },
          outcome: "The reviewers wrote that the student interviews were the strongest part of the report.",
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
      title: "Budget Cut and Appropriation Crisis",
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
      situation: "The appropriation released in the second half of the year came in below expectations. Red cells are multiplying on the Strategy Development spreadsheet; lab consumables and part-time student pay are next in line.",
      choices: [
        {
          id: "a",
          label: "Freeze investments and protect services",
          description: "New building tenders are postponed; dining-hall and library hours stay the same.",
          effects: {
            MS: 4,
            OM: 1,
            AI: -1
          },
          outcome: "Students barely felt the cut; the crane on the construction site waited another term.",
          cashDelta: 6
        },
        {
          id: "b",
          label: "Equal cuts across every line",
          description: "It looks fair, but research and student services also take a share.",
          effects: {
            MS: 3,
            AC: -3,
            OM: -3,
            PM: -2
          },
          outcome: "No one felt singled out; lab orders and club budgets thinned at the same time.",
          cashDelta: 8
        },
        {
          id: "c",
          label: "Increase project and revolving-fund income",
          description: "Faculty are expected to bring in consulting and project income; workload rises.",
          effects: {
            MS: 2,
            AC: 3,
            PM: -4
          },
          outcome: 'Revolving-fund income rose; some faculty asked, "Are we academics or salespeople?"',
          cashDelta: 5,
          delayed: [
            {
              afterTerms: 2,
              effects: {
                AC: 2,
                PM: -2
              },
              note: "The project pace continued; so did the fatigue."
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
      title: "T\xDCB\u0130TAK 1001 / Horizon Europe Call",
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
      situation: "The call calendar is open; six weeks remain until the deadline. Three research groups want the same lab and the same two doctoral students; the Technology Transfer Office says to apply jointly.",
      choices: [
        {
          id: "a",
          label: "Joint consortium application",
          description: "The groups merge into one large project; coordination falls to the research-projects office.",
          effects: {
            AC: 5,
            PM: 1,
            AI: 2
          },
          outcome: "The application went in with a strong consortium; the result will be announced next term.",
          cashDelta: -3,
          delayed: [
            {
              afterTerms: 1,
              effects: {
                AC: 3,
                MS: 2
              },
              cashDelta: 4,
              note: "The consortium was funded; the project office asked for a new room on campus."
            }
          ]
        },
        {
          id: "b",
          label: "Let them apply separately",
          description: "Each group writes its own proposal; competition rises and the chance of funding is split.",
          effects: {
            AC: 3,
            PM: -1
          },
          outcome: "Three applications went out; one was funded, and two came back citing insufficient budget.",
          cashDelta: -1
        },
        {
          id: "c",
          label: "Skip this call and invest in infrastructure",
          description: "The team is tired; equipment infrastructure is completed first.",
          effects: {
            MS: 2,
            AC: -2,
            PM: 2
          },
          outcome: "Faculty rested, but rival universities pulled ahead in the next call.",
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
      title: "Spring Festival Concert Dispute",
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
      situation: "The student council wants a famous artist for the festival; the finance officer says this budget can only cover a local band. The hashtag #WeWantTheFestival has overtaken the campus account on social media.",
      choices: [
        {
          id: "a",
          label: "Big concert, big budget",
          description: "Stage, security, and the artist's fee are covered; club budgets are cut.",
          effects: {
            OM: 6,
            AI: 2,
            MS: -3
          },
          outcome: "The square filled, concert videos drew millions of views; clubs resented the budget cut.",
          cashDelta: -8
        },
        {
          id: "b",
          label: "Student groups and local artists",
          description: "The stage opens to student clubs and young musicians from the city.",
          effects: {
            OM: 3,
            PM: 1,
            AC: 0
          },
          outcome: 'It was a warm festival; the "our festival" feeling caught on social media.',
          cashDelta: -3
        },
        {
          id: "c",
          label: "Scale down the festival and respect the academic calendar",
          description: "Because it falls near finals week, the festival is cut to two days.",
          effects: {
            OM: -4,
            PM: 2,
            MS: 2
          },
          outcome: 'Finals were quiet, but the student council announced the decision as a "festival-free spring."',
          cashDelta: 2,
          delayed: [
            {
              afterTerms: 1,
              effects: {
                OM: -2
              },
              note: "Club participation fell the following term."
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
      title: "Student Club Event Permit",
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
      situation: "The AI and Game Development Club wants to hold a 48-hour hackathon in the square. Security objects to overnight campus access, and Student Life objects to the power and internet load.",
      choices: [
        {
          id: "a",
          label: "Grant permission and support the infrastructure",
          description: "An overnight lab, a generator, and mentor support are provided.",
          effects: {
            OM: 4,
            AC: 2,
            MS: -1
          },
          outcome: "The hackathon became the most talked-about campus event; two projects moved to the technology park.",
          cashDelta: -3
        },
        {
          id: "b",
          label: "Limit it to daytime hours",
          description: "The event goes ahead, but campus closes at night.",
          effects: {
            OM: 1,
            PM: 1
          },
          outcome: 'The event went ahead; students joked, "We said 48 hours, it became 16."',
          cashDelta: -1
        },
        {
          id: "c",
          label: "Decline",
          description: "Permission is refused on security grounds.",
          effects: {
            OM: -4,
            AI: -1
          },
          outcome: "The club moved the event to a cafe in the city; the university logo was missing from the photos."
        }
      ],
      tone: "etkinlik",
      chainTo: "buyuk_topluluk_festivali",
      visualTriggerId: "buyuk_topluluk_festivali"
    },
    {
      id: "kk06",
      type: "karar_karti",
      title: "Dining Hall and Dormitory Satisfaction Crisis",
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
      situation: "A photo of a tray taken in the dining-hall line went viral. Hot-water hours in the dormitory are also on the complaint list; the student council petitioned the rectorate.",
      choices: [
        {
          id: "a",
          label: "Retender the dining contract and increase portions",
          description: "A new menu and oversight; costs rise.",
          effects: {
            OM: 6,
            MS: -3
          },
          outcome: "Trays filled up, and this time the photos spread in a positive way.",
          cashDelta: -6
        },
        {
          id: "b",
          label: "Form a student oversight committee",
          description: "Students inspect the kitchen and dormitory regularly; improvement is slow but lasting.",
          effects: {
            OM: 3,
            AK: 2,
            PM: -1
          },
          outcome: "The committee published its first report; small problems were fixed quickly.",
          cashDelta: -2
        },
        {
          id: "c",
          label: "Leave the complaints to time",
          description: "The hope is that the agenda will move on.",
          effects: {
            OM: -5,
            AI: -2
          },
          outcome: "Complaints did not fade; local press ran a dormitory-crisis story.",
          delayed: [
            {
              afterTerms: 1,
              effects: {
                OM: -3
              },
              note: "Occupancy fell during dormitory registration."
            }
          ]
        }
      ],
      tone: "kriz"
    },
    {
      id: "kk07",
      type: "karar_karti",
      title: "Graduation and Career Fair",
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
      situation: "Graduation week is approaching. The Career Center invited 40 companies, but firms are asking how strong the intern pool is; the alumni association wants its own booth.",
      choices: [
        {
          id: "a",
          label: "Large fair and alumni gathering",
          description: "Company booths, alumni panels, and the ceremony in the same week.",
          effects: {
            OM: 4,
            AI: 3,
            MS: -1
          },
          outcome: "Companies signed internship agreements; alumni returned to campus.",
          cashDelta: -4
        },
        {
          id: "b",
          label: "Online career platform",
          description: "A low-cost digital fair; little face-to-face interaction.",
          effects: {
            OM: 1,
            MS: 1,
            AK: 1
          },
          outcome: "Turnout was high, but comments came in that it would have been better in person.",
          cashDelta: -1
        },
        {
          id: "c",
          label: "Ceremony only",
          description: "Resources are reserved for the graduation ceremony.",
          effects: {
            OM: -1,
            MS: 2
          },
          outcome: "The ceremony was lovely; final-year students waiting for the career fair were disappointed.",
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
      title: "Academic Incentive and the Q1 Publication Race",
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
      situation: "Academic incentive applications have opened. Some departments say publications outside Q1 should not count, while early-career researchers ask where their first paper will appear.",
      choices: [
        {
          id: "a",
          label: "Extra internal research support for Q1 papers",
          description: "Open-access and language-editing support is given for high-impact papers.",
          effects: {
            AC: 5,
            AI: 3,
            PM: -2
          },
          outcome: "Q1 publications rose; early-career researchers felt left out of the support.",
          cashDelta: -4
        },
        {
          id: "b",
          label: "Tiered incentive: every quality publication",
          description: "National and international quality publications are supported on a sliding scale.",
          effects: {
            AC: 3,
            PM: 3
          },
          outcome: "The incentive was seen as fair; publication numbers rose steadily.",
          cashDelta: -3
        },
        {
          id: "c",
          label: "Freeze the incentive and move the funds to the laboratory",
          description: "Shared equipment is purchased instead of incentive payments.",
          effects: {
            AC: 1,
            MS: 2,
            PM: -4
          },
          outcome: "The equipment arrived, but faculty waiting on the incentive list were hurt.",
          cashDelta: 2
        }
      ],
      tone: "firsat"
    },
    {
      id: "kk09",
      type: "karar_karti",
      title: "Dean Appointment",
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
      situation: "The engineering dean's term has ended. There are three candidates: a senior professor, a young project-focused associate professor, and a well-known external name.",
      choices: [
        {
          id: "a",
          label: "Senior professor",
          description: "Experience and balance; change will be slow.",
          effects: {
            PM: 2,
            AI: 1,
            AC: -1
          },
          outcome: "The faculty had a calm transition; those hoping for change grew impatient."
        },
        {
          id: "b",
          label: "Young, project-focused associate professor",
          description: "Energy and outside funding; senior staff are cautious.",
          effects: {
            AC: 3,
            PM: -1,
            AI: 1
          },
          outcome: "The new dean launched two grant applications in the first month."
        },
        {
          id: "c",
          label: "External candidate",
          description: "A fresh view and prestige; a risk of poor fit with institutional culture.",
          effects: {
            AI: 3,
            PM: -3
          },
          outcome: "The appointment made the press; the first faculty-board meeting was tense.",
          cashDelta: -1,
          delayed: [
            {
              afterTerms: 2,
              effects: {
                PM: 2
              },
              note: "The new dean settled in with the team."
            }
          ]
        }
      ],
      tone: "yonetim"
    },
    {
      id: "kk10",
      type: "karar_karti",
      title: "Erasmus+ Bilateral Agreement Offer",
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
      situation: "Three European universities have proposed bilateral agreements. The International Office is ready on quotas and language requirements, but matching funds are needed for outbound student grants.",
      choices: [
        {
          id: "a",
          label: "Sign all three agreements",
          description: "Broad mobility; the matching-fund burden grows.",
          effects: {
            AI: 4,
            OM: 3,
            MS: -2
          },
          outcome: "Outbound student numbers doubled; incoming students added color to campus.",
          cashDelta: -4
        },
        {
          id: "b",
          label: "Start with the strongest partner",
          description: "One agreement, controlled growth.",
          effects: {
            AI: 2,
            OM: 1
          },
          outcome: "The first exchange term went smoothly and became a reference for new partnerships.",
          cashDelta: -1
        },
        {
          id: "c",
          label: "Wait for now",
          description: "Agreements are held until the budget recovers.",
          effects: {
            MS: 1,
            AI: -2
          },
          outcome: "The partner universities signed with other institutions."
        }
      ],
      tone: "firsat"
    },
    {
      id: "kk11",
      type: "karar_karti",
      title: "Campus Power and Internet Outage",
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
      situation: "After a downpour the main transformer failed; the student information system and the distance-learning platform have been down for three hours. Exam week makes it harder.",
      choices: [
        {
          id: "a",
          label: "Emergency generator and backup-line investment",
          description: "A lasting solution; the cost is high.",
          effects: {
            OM: 3,
            PM: 3,
            AK: 1,
            MS: -3
          },
          outcome: "The next outage passed almost unnoticed.",
          cashDelta: -7
        },
        {
          id: "b",
          label: "Make a temporary repair and postpone exams",
          description: "Fast and cheap; the exam calendar slips.",
          effects: {
            OM: -2,
            PM: -1,
            MS: 1
          },
          outcome: "Exams were postponed by two days; students complained about the calendar confusion.",
          cashDelta: -2
        },
        {
          id: "c",
          label: "Cloud backup and mobile access plan",
          description: "Systems move to a backup server; the transition takes a few weeks.",
          effects: {
            AK: 2,
            OM: 1,
            PM: 1
          },
          outcome: "Systems stayed up during the next outage.",
          cashDelta: -4
        }
      ],
      tone: "kriz"
    },
    {
      id: "kk12",
      type: "karar_karti",
      title: "Technology Park and Industry Partnership",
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
      situation: "A software company in the city proposes a joint R&D lab in the technology park. In return it wants internship places and shared intellectual property.",
      choices: [
        {
          id: "a",
          label: "Set up the joint laboratory",
          description: "The company supplies equipment, the university supplies researchers; IP is shared.",
          effects: {
            AC: 5,
            AI: 3,
            MS: 2
          },
          outcome: "The lab opened; students began working on real projects.",
          cashDelta: 3
        },
        {
          id: "b",
          label: "Internship protocol only",
          description: "Low commitment, low risk.",
          effects: {
            OM: 3,
            AC: 1
          },
          outcome: "Internship places increased; the research side stayed limited."
        },
        {
          id: "c",
          label: "Decline because of the intellectual-property terms",
          description: "The university's rights are protected; the opportunity is lost.",
          effects: {
            PM: 1,
            AC: -2,
            AI: -1
          },
          outcome: "The company signed with another university."
        }
      ],
      tone: "firsat"
    },
    {
      id: "kk13",
      type: "karar_karti",
      title: "Request to Raise Enrollment Quotas",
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
      situation: "Before the preference period, raising quotas in some programs is on the table. Department chairs say there are not enough classrooms or faculty; finance is looking at revenue per student.",
      choices: [
        {
          id: "a",
          label: "Increase the quota",
          description: "More students; class sizes grow.",
          effects: {
            MS: 4,
            OM: -3,
            AK: -3
          },
          outcome: "Enrollment filled; lecture halls took standing students.",
          cashDelta: 5
        },
        {
          id: "b",
          label: "Keep the quota and focus on quality",
          description: "Current capacity is preserved.",
          effects: {
            AK: 2,
            OM: 1,
            MS: -1
          },
          outcome: "Class sizes stayed balanced; quality indicators improved.",
          cashDelta: -1
        },
        {
          id: "c",
          label: "Cut the quota and attract strong students with scholarships",
          description: "Fewer but motivated students; revenue falls.",
          effects: {
            AI: 3,
            AK: 2,
            MS: -3
          },
          outcome: "The achievement ranking of admitted students rose.",
          cashDelta: -4
        }
      ],
      tone: "yonetim"
    },
    {
      id: "kk14",
      type: "karar_karti",
      title: "New Research Assistant Posts",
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
      situation: "Departments are requesting 18 research-assistant posts in total. Hiring authorization is limited; in some departments teaching load has passed 20 hours per faculty member.",
      choices: [
        {
          id: "a",
          label: "Open posts in priority departments",
          description: "Posts go to the departments with the heaviest load.",
          effects: {
            PM: 3,
            AK: 2,
            MS: -2
          },
          outcome: "Teaching load was balanced; departments that received no posts objected.",
          cashDelta: -4
        },
        {
          id: "b",
          label: "Redistribute the teaching load",
          description: "Rebalancing among current staff instead of new posts.",
          effects: {
            PM: -3,
            MS: 1
          },
          outcome: "Some faculty took on new courses; satisfaction fell."
        },
        {
          id: "c",
          label: "Teaching assistantships for doctoral students",
          description: "A temporary fix; research timelines may stretch.",
          effects: {
            PM: 1,
            AC: -1,
            OM: -1
          },
          outcome: "Assistants eased the teaching load; thesis timelines slowed.",
          cashDelta: -1
        }
      ],
      tone: "yonetim"
    },
    {
      id: "kk15",
      type: "karar_karti",
      title: "Library Database Subscriptions",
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
      situation: "Renewal prices for international database subscriptions have risen. The library warns that publication performance will drop if the package shrinks.",
      choices: [
        {
          id: "a",
          label: "Renew all subscriptions",
          description: "Access is preserved; the cost is high.",
          effects: {
            AC: 3,
            PM: 2,
            MS: -2
          },
          outcome: "Researchers kept uninterrupted access.",
          cashDelta: -5
        },
        {
          id: "b",
          label: "Switch to a consortium agreement",
          description: "Joint purchasing with other universities; coverage narrows a little.",
          effects: {
            AC: 1,
            MS: 1,
            AI: 1
          },
          outcome: "Costs fell; access to a few journals closed.",
          cashDelta: -2
        },
        {
          id: "c",
          label: "Shift to open-access resources",
          description: "The subscription is cancelled; researchers look for alternatives.",
          effects: {
            MS: 2,
            AC: -3,
            PM: -2
          },
          outcome: "Researchers struggled to find data.",
          cashDelta: 3
        }
      ],
      tone: "firsat"
    },
    {
      id: "kk16",
      type: "karar_karti",
      title: "Required Internship Placement Crisis",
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
      situation: "One-third of students still have not found a summer internship. The Career Center is talking with companies; some departments propose replacing the internship with a project course.",
      choices: [
        {
          id: "a",
          label: "Expand company protocols",
          description: "New industry agreements are made.",
          effects: {
            OM: 4,
            AI: 2,
            MS: -1
          },
          outcome: "The internship placement gap closed.",
          cashDelta: -2
        },
        {
          id: "b",
          label: "On-campus project internship",
          description: "Applied projects count in place of an internship.",
          effects: {
            OM: 1,
            AC: 2,
            AK: -1
          },
          outcome: "The projects succeeded, but industry experience was missing.",
          cashDelta: -1
        },
        {
          id: "c",
          label: "Let students find their own placements",
          description: "The current practice continues.",
          effects: {
            OM: -4
          },
          outcome: "Students who could not find internships had to postpone graduation."
        }
      ],
      tone: "kriz"
    },
    {
      id: "kk17",
      type: "karar_karti",
      title: "Alumni Giving Campaign",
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
      situation: "The alumni association proposes a giving campaign for library study space and a scholarship fund; in return it wants the library named after an alumnus.",
      choices: [
        {
          id: "a",
          label: "Launch the campaign and grant naming rights",
          description: "The gift arrives; a naming dispute may follow.",
          effects: {
            MS: 4,
            AI: 2,
            PM: -1
          },
          outcome: "The campaign beat its target; a new study hall opened.",
          cashDelta: 8
        },
        {
          id: "b",
          label: "Accept the gift, with a thank-you plaque instead of naming",
          description: "A more modest gift, and no controversy.",
          effects: {
            MS: 2,
            PM: 1
          },
          outcome: "Alumni supported the campaign.",
          cashDelta: 4
        },
        {
          id: "c",
          label: "Postpone the campaign",
          description: "Time is gained for preparation.",
          effects: {
            MS: -1
          },
          outcome: "The alumni association turned to other projects."
        }
      ],
      tone: "firsat"
    },
    {
      id: "kk18",
      type: "karar_karti",
      title: "Laboratory Safety Inspection",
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
      situation: "A fume hood failed briefly in the chemistry lab; no one was hurt, but the occupational health and safety inspection listed gaps.",
      choices: [
        {
          id: "a",
          label: "Upgrade every laboratory and provide training",
          description: "A comprehensive safety investment.",
          effects: {
            AK: 3,
            PM: 3,
            OM: 1,
            MS: -3
          },
          outcome: "The inspection rated it an exemplary practice.",
          cashDelta: -6
        },
        {
          id: "b",
          label: "Repair only the faulty laboratory",
          description: "Fast and inexpensive.",
          effects: {
            PM: 1,
            MS: -1
          },
          outcome: "The fault was fixed; the other laboratories are still waiting their turn.",
          cashDelta: -2,
          delayed: [
            {
              afterTerms: 2,
              effects: {
                PM: -2
              },
              note: "A similar fault appeared in another laboratory."
            }
          ]
        },
        {
          id: "c",
          label: "Restrict laboratory use",
          description: "Risk falls; lab and studio classes are disrupted.",
          effects: {
            OM: -2,
            AC: -2,
            PM: 1
          },
          outcome: "Lab and studio classes thinned out."
        }
      ],
      tone: "kriz"
    },
    {
      id: "kk19",
      type: "karar_karti",
      title: "Wave of International Student Applications",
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
      situation: "International student applications rose 40 percent from last year. Dormitory capacity and Turkish preparatory classes are limited.",
      choices: [
        {
          id: "a",
          label: "Raise the quota and open a preparatory class",
          description: "A new preparatory section and dormitory arrangements.",
          effects: {
            AI: 4,
            MS: 3,
            OM: -2
          },
          outcome: "The international student share rose; preparatory classes filled.",
          cashDelta: 2
        },
        {
          id: "b",
          label: "Keep the quota unchanged",
          description: "Current capacity is preserved.",
          effects: {
            OM: 1,
            AI: -1
          },
          outcome: "Some applicants turned to other universities."
        },
        {
          id: "c",
          label: "Online Turkish preparatory program",
          description: "Flexible and low-cost; the adjustment process may become harder.",
          effects: {
            AI: 2,
            MS: 1,
            AK: -1
          },
          outcome: "The program drew interest; in-person orientation events declined.",
          cashDelta: -1
        }
      ],
      tone: "firsat"
    },
    {
      id: "kk20",
      type: "karar_karti",
      title: "Fall Opening Ceremony and Orientation",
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
      situation: "The new academic year is starting. A speaker for the opening ceremony, an orientation program, and campus welcome booths are being planned.",
      choices: [
        {
          id: "a",
          label: "Large opening and three-day orientation",
          description: "A well-known alumni speaker, campus tours, and club introductions.",
          effects: {
            OM: 4,
            AI: 2,
            MS: -1
          },
          outcome: "New students settled into campus quickly.",
          cashDelta: -3
        },
        {
          id: "b",
          label: "Simple department-level orientation",
          description: "Each department runs its own introduction.",
          effects: {
            OM: 2,
            PM: -1
          },
          outcome: "It was a warm but scattered start.",
          cashDelta: -1
        },
        {
          id: "c",
          label: "Hold the ceremony online",
          description: "Cost falls; excitement fades.",
          effects: {
            MS: 1,
            OM: -2
          },
          outcome: "Attendance stayed low.",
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
      title: "Artificial Intelligence and Academic Integrity Directive",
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
      situation: "As assignments written with generative AI tools increased, a draft directive reached the senate: use with citation is allowed, use in exams is banned, and violations go to discipline.",
      threshold: "basit_cogunluk",
      thresholdRule: "More than half of weighted support",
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
          label: "Lobby and persuade",
          description: "Undecided blocs are consulted; support rises in the next vote.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Compromise with concessions",
          description: "The text is softened; opposing blocs ease, and part of the effect is reduced.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Vote on the text as written",
          description: "No extra support is sought.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "The directive took effect; an AI-use statement was added to course syllabi.",
        ret: "The draft was rejected; departments kept applying their own rules, and students complained about the inconsistency.",
        erteleme: "The matter was referred to committee; it will be discussed again at the next senate."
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
      title: "New Faculty Opening: Faculty of Health Sciences",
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
      situation: "A new faculty in health sciences is proposed. It will need posts, a building, and a partnership with a teaching hospital.",
      threshold: "ucte_iki",
      thresholdRule: "Two-thirds of weighted support",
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
          label: "Lobby and persuade",
          description: "Undecided blocs are consulted; support rises in the next vote.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Compromise with concessions",
          description: "The text is softened; opposing blocs ease, and part of the effect is reduced.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Vote on the text as written",
          description: "No extra support is sought.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "The faculty founding file was approved for submission to Y\xD6K (Council of Higher Education).",
        ret: "The proposal was rejected; it was decided to continue with the current school structure.",
        erteleme: "The decision was postponed pending a feasibility report."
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
      title: "Required Foreign-Language Prep and Curriculum Reform",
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
      situation: "Some programs propose dropping the required preparatory year and spreading professional language courses across the curriculum.",
      threshold: "basit_cogunluk",
      thresholdRule: "More than half of weighted support",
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
          label: "Lobby and persuade",
          description: "Undecided blocs are consulted; support rises in the next vote.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Compromise with concessions",
          description: "The text is softened; opposing blocs ease, and part of the effect is reduced.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Vote on the text as written",
          description: "No extra support is sought.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "The reform passed; the new curriculum will apply next fall.",
        ret: "The required preparatory year was kept.",
        erteleme: "A year will be spent waiting for a pilot."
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
      title: "Hybrid Course Policy",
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
      situation: "A proposal would allow up to 30 percent of lecture courses to be taught online. Classroom crowding would ease, but attendance and interaction are being debated.",
      threshold: "basit_cogunluk",
      thresholdRule: "More than half of weighted support",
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
          label: "Lobby and persuade",
          description: "Undecided blocs are consulted; support rises in the next vote.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Compromise with concessions",
          description: "The text is softened; opposing blocs ease, and part of the effect is reduced.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Vote on the text as written",
          description: "No extra support is sought.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "The hybrid course policy passed; online lecture-recording infrastructure was strengthened.",
        ret: "All courses remained fully in person.",
        erteleme: "The decision was deferred for a one-term pilot."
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
      title: "Green and Pedestrian Campus Transformation",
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
      situation: "A proposal would move parking out of the campus center and add pedestrian paths, bike lanes, and solar panels.",
      threshold: "basit_cogunluk",
      thresholdRule: "More than half of weighted support",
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
          label: "Lobby and persuade",
          description: "Undecided blocs are consulted; support rises in the next vote.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Compromise with concessions",
          description: "The text is softened; opposing blocs ease, and part of the effect is reduced.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Vote on the text as written",
          description: "No extra support is sought.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "The transformation plan passed; the first phase will start in the summer term.",
        ret: "The plan was rejected; the parking layout was kept.",
        erteleme: "It was decided to run a transport survey."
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
      title: "Assessment and the Right to a Makeup Exam",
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
      situation: "There is a proposal to revise the curve thresholds and the right to a makeup exam.",
      threshold: "basit_cogunluk",
      thresholdRule: "More than half of weighted support",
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
          label: "Lobby and persuade",
          description: "Undecided blocs are consulted; support rises in the next vote.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Compromise with concessions",
          description: "The text is softened; opposing blocs ease, and part of the effect is reduced.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Vote on the text as written",
          description: "No extra support is sought.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "The makeup-exam right was expanded; assessment principles were standardized.",
        ret: "The current system was kept.",
        erteleme: "Student views will be collected and the item brought back."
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
      title: "Surprise Visit from the Ministry",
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
          speaker: "Rector's Private Office",
          text: "Rector, a senior delegation will visit campus tomorrow afternoon. The program is not set yet; what would you like to show them?",
          choices: [
            {
              id: "n1_s1",
              label: "Show the research laboratories",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Show the student square and the clubs",
              next: "n2b"
            },
            {
              id: "n1_s3",
              label: "Give a strategic plan presentation",
              next: "n2c"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Professor (Laboratory Supervisor)",
          text: "Rector, the lab is ready, but one instrument is under repair. We can still show it with pride; the students have prepared their posters.",
          choices: [
            {
              id: "n2a_s1",
              label: "Put the poster session first",
              next: null,
              effects: {
                AC: 3,
                AI: 3
              },
              outcome: "The delegation was impressed by the student posters; a research collaboration invitation arrived."
            },
            {
              id: "n2a_s2",
              label: "Request extra budget for the device under repair",
              next: null,
              effects: {
                MS: 2,
                AI: 1
              },
              cashDelta: 6,
              outcome: "The maintenance allocation was expedited."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Director of Student Life",
          text: "The square is ready, Director. The clubs are eager to open booths. Only the sound system is a bit old.",
          choices: [
            {
              id: "n2b_s1",
              label: "Give the clubs the stage",
              next: null,
              effects: {
                OM: 4,
                AI: 2
              },
              cashDelta: -2,
              outcome: "The delegation found campus life lively."
            },
            {
              id: "n2b_s2",
              label: "Settle for a brief welcome",
              next: null,
              effects: {
                OM: 1
              },
              outcome: "The visit went smoothly but felt ordinary."
            }
          ]
        },
        n2c: {
          id: "n2c",
          speaker: "Secretary General",
          text: "The presentation is ready, Rector, but student satisfaction has been falling in the last two terms' indicators. Should we leave the chart as it is?",
          choices: [
            {
              id: "n2c_s1",
              label: "Present the data transparently and explain the improvement plan",
              next: null,
              effects: {
                AK: 3,
                AI: 2
              },
              outcome: "The transparency was appreciated; the improvement plan won support."
            },
            {
              id: "n2c_s2",
              label: "Remove the chart from the presentation",
              next: null,
              effects: {
                AI: -2,
                AK: -2
              },
              outcome: "The delegation noticed the missing data; the questions grew sharper."
            }
          ]
        }
      }
    },
    {
      id: "ro_dekan",
      type: "rol_olayi",
      role: "dekan",
      title: "Timetable Crisis in the Faculty Board",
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
          speaker: "Faculty Secretary",
          text: "Dean, three departments have requested the same amphitheater for Tuesday morning. The chairs are waiting at the door.",
          choices: [
            {
              id: "n1_s1",
              label: "Hear the department chairs together",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Build the timetable yourself around classroom capacity",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Department Chair",
          text: "Professor, our third-years leave the lab and come straight into this class; if the hour changes, the chain breaks.",
          choices: [
            {
              id: "n2a_s1",
              label: "Propose a shared compromise",
              next: null,
              effects: {
                PM: 3,
                OM: 1
              },
              outcome: "The departments compromised; one moved the class to the afternoon."
            },
            {
              id: "n2a_s2",
              label: "Give priority to the senior department",
              next: null,
              effects: {
                PM: -2,
                OM: -1
              },
              outcome: "The decision came quickly, but the other department was hurt."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Student Representative",
          text: "Professor, two of our courses now clash back to back; the schedule changed without our knowing.",
          choices: [
            {
              id: "n2b_s1",
              label: "Review the schedule with students",
              next: null,
              effects: {
                OM: 3,
                PM: 1
              },
              outcome: "The clashes were resolved."
            },
            {
              id: "n2b_s2",
              label: "Say the schedule is final",
              next: null,
              effects: {
                OM: -3
              },
              outcome: "The clash lasted the whole term."
            }
          ]
        }
      }
    },
    {
      id: "ro_bolum",
      type: "rol_olayi",
      role: "bolum",
      title: "Course Evaluation Survey Results",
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
          speaker: "Department Secretary",
          text: "Professor, the end-of-term course evaluation surveys have arrived. One course scored very low, and the instructor wants to see the results.",
          choices: [
            {
              id: "n1_s1",
              label: "Speak with the instructor privately",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Share the results in the department board",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Faculty Member",
          text: "Students found the course hard. I will not lower the standard, but I might change how I teach it.",
          choices: [
            {
              id: "n2a_s1",
              label: "Offer mentoring and course-design support",
              next: null,
              effects: {
                AK: 3,
                PM: 2
              },
              cashDelta: -1,
              outcome: "The instructor tried new methods; scores rose the following term."
            },
            {
              id: "n2a_s2",
              label: "Give the course to another instructor",
              next: null,
              effects: {
                PM: -3,
                AK: 1
              },
              outcome: "The course changed hands, but the instructor lost motivation."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Faculty Member",
          text: "Is it right to discuss the results in front of everyone? It would feel like a trial.",
          choices: [
            {
              id: "n2b_s1",
              label: "Present the results as an anonymous summary",
              next: null,
              effects: {
                AK: 2,
                PM: 1
              },
              outcome: "The department adopted general improvement measures."
            },
            {
              id: "n2b_s2",
              label: "Share the names openly",
              next: null,
              effects: {
                PM: -4,
                AK: 1
              },
              outcome: "The meeting ended in tension."
            }
          ]
        }
      }
    },
    {
      id: "ro_profesor",
      type: "rol_olayi",
      role: "profesor",
      title: "A Doctoral Student's Paper Dilemma",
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
          speaker: "Doctoral Student",
          text: "Professor, our paper received a second minor revision. But a journal offered us a paid fast-track option; it looks a little suspicious.",
          choices: [
            {
              id: "n1_s1",
              label: "Do the revision together and return to the same journal",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Look into the fast-track publication option",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Doctoral Student",
          text: "The extra analysis the reviewers want will take two weeks, Professor, but it can be done.",
          choices: [
            {
              id: "n2a_s1",
              label: "Plan the extra analysis together",
              next: null,
              effects: {
                AC: 4,
                PM: 1
              },
              outcome: "The paper was accepted; the student celebrated a first publication."
            },
            {
              id: "n2a_s2",
              label: "Leave the revision to the student",
              next: null,
              effects: {
                AC: 1,
                PM: -1
              },
              outcome: "The revision was delayed; the process dragged on."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Doctoral Student",
          text: "I could not find the journal's editorial board, Professor, but they are promising acceptance.",
          choices: [
            {
              id: "n2b_s1",
              label: "Stay away from questionable journals and try another reputable one",
              next: null,
              effects: {
                AC: 2,
                AI: 2,
                AK: 1
              },
              outcome: "The paper was sent to another reputable journal."
            },
            {
              id: "n2b_s2",
              label: "Accept the fast-track publication",
              next: null,
              effects: {
                AC: 1,
                AI: -3,
                AK: -2
              },
              cashDelta: -2,
              outcome: 'The paper appeared, but a debate began in the department: "Is this journal reliable?"'
            }
          ]
        }
      }
    },
    {
      id: "ro_genelsekreter",
      type: "rol_olayi",
      role: "genelsekreter",
      title: "Missing Files in the Records System",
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
          speaker: "Records Office Chief",
          text: "Secretary General, three files headed for the senate show as pending in the electronic records system, but no one knows who has them. The meeting is tomorrow.",
          choices: [
            {
              id: "n1_s1",
              label: "Trace the files",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Call each unit one by one",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "IT Specialist",
          text: "Director, the files are stuck at an initialing step; the initialing authority sits with a staff member who is on leave.",
          choices: [
            {
              id: "n2a_s1",
              label: "Assign a deputy and unblock the process",
              next: null,
              effects: {
                PM: 2,
                AK: 1
              },
              outcome: "The files reached the senate on time."
            },
            {
              id: "n2a_s2",
              label: "Wait for the leave to end",
              next: null,
              effects: {
                PM: -1,
                AK: -2
              },
              outcome: "The agenda item slipped to the next meeting."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Dean's Secretary",
          text: "We sent the file last week, Director. We also have the printout.",
          choices: [
            {
              id: "n2b_s1",
              label: "Move the process forward with the printout",
              next: null,
              effects: {
                PM: 1
              },
              outcome: "The meeting went ahead as planned."
            },
            {
              id: "n2b_s2",
              label: "Restart the process",
              next: null,
              effects: {
                PM: -2
              },
              outcome: "Everyone prepared the same paperwork a second time."
            }
          ]
        }
      }
    },
    {
      id: "ro_oidb",
      type: "rol_olayi",
      role: "oidb",
      title: "System Congestion in Course Registration Week",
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
          speaker: "Student Affairs Officer",
          text: "Director, the registration system slowed under load in the first hour; 40 students are waiting at the door, and some are worried that classes are filling.",
          choices: [
            {
              id: "n1_s1",
              label: "Split registration into time slots by class year",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Open extra seats and ease the system",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Student",
          text: "Director, my slot is in the evening; will the elective I want fill up before then?",
          choices: [
            {
              id: "n2a_s1",
              label: "Reserve extra seats in popular electives",
              next: null,
              effects: {
                OM: 3,
                AK: 1
              },
              outcome: "Registration finished in an orderly way."
            },
            {
              id: "n2a_s2",
              label: "Do not change the time plan",
              next: null,
              effects: {
                OM: -1
              },
              outcome: "Students registering in the evening missed some electives."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Department Chair",
          text: "If you open extra seats, class size will exceed 80 and practical work becomes impossible.",
          choices: [
            {
              id: "n2b_s1",
              label: "Open a second section",
              next: null,
              effects: {
                OM: 2,
                PM: -2,
                MS: -1
              },
              cashDelta: -2,
              outcome: "A new section opened; teaching load rose slightly."
            },
            {
              id: "n2b_s2",
              label: "Keep the quota",
              next: null,
              effects: {
                OM: -2,
                AK: 1
              },
              outcome: "Some students changed their elective."
            }
          ]
        }
      }
    },
    {
      id: "ro_sks",
      type: "rol_olayi",
      role: "sks",
      title: "Club Booth Dispute",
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
          speaker: "Club Advisor",
          text: 'Director, two clubs cannot agree on the same corner booth at the festival grounds; one says, "We were here last year too."',
          choices: [
            {
              id: "n1_s1",
              label: "Bring the club presidents together",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Draw lots",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Student Club President",
          text: "We put in a lot of work last year, and we do not want to lose our spot.",
          choices: [
            {
              id: "n2a_s1",
              label: "Propose a shared activity area",
              next: null,
              effects: {
                OM: 3,
                PM: 1
              },
              cashDelta: -1,
              outcome: "The two clubs ran a joint workshop."
            },
            {
              id: "n2a_s2",
              label: "Give priority to last year's club",
              next: null,
              effects: {
                OM: -1
              },
              outcome: "The other club found the decision unfair."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Student Club President",
          text: "A lottery? Fine, but if we do not win the corner, we want another spot near the stage.",
          choices: [
            {
              id: "n2b_s1",
              label: "Get the lottery accepted and balance it in the stage program",
              next: null,
              effects: {
                OM: 2
              },
              outcome: "Lots were drawn; balance was restored through stage order."
            },
            {
              id: "n2b_s2",
              label: "Postpone the dispute",
              next: null,
              effects: {
                OM: -2
              },
              outcome: "The booth dispute flared again on festival day."
            }
          ]
        }
      }
    },
    {
      id: "ro_yapi",
      type: "rol_olayi",
      role: "yapi",
      title: "Leak in the Library Roof",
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
          speaker: "Maintenance Technician",
          text: "Director, water is leaking from the library roof and dripping into the periodicals section. Exam season is approaching.",
          choices: [
            {
              id: "n1_s1",
              label: "Close the section and repair it now",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Make do with a temporary tarp",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Library Director",
          text: "If the section closes, where will students study? The library is packed during exam week.",
          choices: [
            {
              id: "n2a_s1",
              label: "Open the amphitheater as temporary study space",
              next: null,
              effects: {
                OM: 1,
                MS: -2,
                AK: 1
              },
              cashDelta: -4,
              outcome: "The repair was finished; students studied in the amphitheater."
            },
            {
              id: "n2a_s2",
              label: "Close only that section",
              next: null,
              effects: {
                OM: -2,
                MS: -1
              },
              cashDelta: -3,
              outcome: "The repair finished, but space was tight during exam week."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Maintenance Technician",
          text: "The tarp will hold for a while, but it will leak again in the first heavy rain.",
          choices: [
            {
              id: "n2b_s1",
              label: "Plan a lasting repair for the summer break",
              next: null,
              effects: {
                MS: 1,
                OM: -1
              },
              cashDelta: -1,
              outcome: "The leak stopped temporarily."
            },
            {
              id: "n2b_s2",
              label: "Leave the tarp in place",
              next: null,
              effects: {
                OM: -3,
                AK: -1
              },
              outcome: "The leak returned in the rain; books were damaged."
            }
          ]
        }
      }
    },
    {
      id: "buyuk_guz_acilisi",
      type: "buyuk_olay",
      title: "Fall Opening",
      season: "guz",
      kind: "kutlama",
      category: "kutlama",
      trigger: {
        season: "guz",
        phase: "donem_basi"
      },
      description: "Opening ceremony for the new academic year: flags in front of the rectorate, new students in the square, and club information booths.",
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
      title: "Spring Festival",
      season: "bahar",
      kind: "kutlama",
      category: "kutlama",
      trigger: {
        season: "bahar",
        phase: "donem_sonu_oncesi",
        requiresSynergy: "senlikAmfisi"
      },
      description: "A stage is set up in the amphitheater and the square; club performances and an evening concert fill the campus.",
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
      title: "Graduation Ceremony",
      season: "bahar",
      kind: "kutlama",
      category: "kutlama",
      trigger: {
        season: "bahar",
        phase: "donem_sonu"
      },
      description: "Graduation in the square: gowns, families, and caps thrown together at the end.",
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
      title: "Y\xD6KAK Accreditation Review",
      season: "bahar",
      kind: "denetim",
      category: "denetim",
      trigger: {
        kpiMax: {
          AK: 70
        },
        minLevel: 2
      },
      description: "The review team arrives on campus: meeting rooms, classroom visits, and quality posters on the boards.",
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
      title: "Major T\xDCB\u0130TAK / EU Grant Award",
      season: "her_donem",
      kind: "firsat",
      category: "firsat",
      trigger: {
        afterEvent: "kk03",
        chance: 0.6
      },
      description: "A major grant was announced; there is a celebration at the research institute, and new equipment arrives in the labs.",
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
      title: "Budget Cut",
      season: "guz",
      kind: "kriz",
      category: "kriz",
      trigger: {
        cashBelow: 15,
        chance: 0.5
      },
      description: "The appropriation cut shows on campus: lights go out early in some buildings, and construction sites wait.",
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
      title: "Snow Day / Weather Event",
      season: "guz",
      kind: "hava",
      category: "hava",
      trigger: {
        season: "guz",
        chance: 0.25
      },
      description: "Overnight snow paints the campus white; classes move online, and students build a snowman in the square.",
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
      title: "Student Club Festival",
      season: "bahar",
      kind: "etkinlik",
      category: "etkinlik",
      trigger: {
        season: "bahar",
        kpiMin: {
          OM: 45
        }
      },
      description: "Clubs hold a festival in the square: music, dance performances, a game tournament, and handmade stalls.",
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
      title: "Campus's Quiet Residents: The Cat-House Debate",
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
      situation: "Students have built cardboard-box shelters for about forty campus cats. The veterinary club wants a neutering campaign; some staff complain that cats enter the dining hall. The hashtag #CampusCats is trending on social media.",
      choices: [
        {
          id: "a",
          label: "Cat shelters and a neutering program",
          description: "A protocol is signed with municipal veterinary services; regular feeding points are set up.",
          effects: {
            OM: 3,
            PM: 1,
            AI: 1
          },
          outcome: "The campus began to be known as an animal-friendly university.",
          cashDelta: -2
        },
        {
          id: "b",
          label: "Leave feeding to the student club",
          description: "No cost; club volunteers continue with their own means.",
          effects: {
            OM: 1,
            PM: -1
          },
          outcome: "Volunteers kept going, but two shelters collapsed in winter rain."
        },
        {
          id: "c",
          label: "Remove the shelters and send the cats to an animal shelter",
          description: "Complaints end; student backlash will be large.",
          effects: {
            OM: -4,
            PM: 2
          },
          outcome: "The shelters were removed; students launched a petition.",
          delayed: [
            {
              afterTerms: 1,
              effects: {
                AI: -2
              },
              note: "Local press ran a story that the cats had been driven out."
            }
          ]
        }
      ]
    },
    {
      id: "kk22",
      type: "karar_karti",
      title: "Campus Mascot Vote",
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
      situation: 'The student council wants to choose a university mascot. Three finalists remain: a seagull, "Mr. Seagull"; an olive tree, "Grandpa Olive"; and a robot, "Robo-Assistant." Voting on the campus app is drawing record turnout; one group objects that a seagull steals snacks.',
      choices: [
        {
          id: "a",
          label: "Recognize the vote and put the winner on stage",
          description: "The mascot is introduced in costume at the festival.",
          effects: {
            OM: 4,
            AI: 1
          },
          outcome: "The winning mascot took the festival stage; the costume quickly became a student photo spot.",
          cashDelta: -1.5
        },
        {
          id: "b",
          label: "Use all three: a mascot team",
          description: "Everyone is happy; but it means three costumes and three separate licenses.",
          effects: {
            OM: 3,
            MS: -1
          },
          outcome: "A three-mascot campus team was formed; the budget was stretched a little.",
          cashDelta: -3
        },
        {
          id: "c",
          label: "Postpone the mascot decision",
          description: "It is not a priority; the council will be disappointed.",
          effects: {
            OM: -2
          },
          outcome: 'While the council waited for a result, the vote was forgotten; a joke spread that "the administration feared the seagull."'
        }
      ]
    },
    {
      id: "kk23",
      type: "karar_karti",
      title: "Revolving-Fund and Consulting Income",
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
      situation: "Two institutions in the city want paid consulting and lab analysis from the university. Revolving-fund income could support department budgets, but faculty teaching loads are already high, and there is criticism that the university is turning into a company.",
      choices: [
        {
          id: "a",
          label: "Accept the consulting work, with half the income going to departments",
          description: "Income rises; faculty running projects take on more load.",
          effects: {
            MS: 3,
            AC: 2,
            PM: -2
          },
          outcome: "The first contracts were signed; income entered the revolving-fund account.",
          cashDelta: 6
        },
        {
          id: "b",
          label: "Take only work that strengthens research infrastructure",
          description: "The approach is selective; income is lower, but research output is protected.",
          effects: {
            MS: 1,
            AC: 3,
            PM: 1
          },
          outcome: "Only work expected to produce joint publications was accepted.",
          cashDelta: 2
        },
        {
          id: "c",
          label: "Decline consulting and protect teaching load",
          description: "Faculty get relief; the extra-income opportunity is lost.",
          effects: {
            PM: 2,
            MS: -1
          },
          outcome: "The requests were turned down; the institutions signed with another university."
        }
      ]
    },
    {
      id: "kk24",
      type: "karar_karti",
      title: "Open Course Materials Instead of Textbooks",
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
      situation: "Students complain that textbooks have become expensive. The library proposes that faculty prepare their own open lecture notes and share them under a Creative Commons license. Some faculty say there is no time to prepare them.",
      choices: [
        {
          id: "a",
          label: "Offer an incentive for open course materials",
          description: "A small incentive and design support for faculty who prepare notes.",
          effects: {
            AK: 3,
            OM: 3,
            PM: -1
          },
          outcome: "In the first term, twelve courses published open notes.",
          cashDelta: -3,
          delayed: [
            {
              afterTerms: 2,
              effects: {
                AI: 2,
                OM: 2
              },
              note: "The open notes were downloaded from other universities as well; visibility rose."
            }
          ]
        },
        {
          id: "b",
          label: "Buy extra textbook copies for the library",
          description: "A quick fix; the cost repeats every year.",
          effects: {
            OM: 2
          },
          outcome: "New copies were added to the reserve shelf; the queue shortened.",
          cashDelta: -2
        },
        {
          id: "c",
          label: "Let students find copies themselves",
          description: "No intervention; dissatisfaction continues.",
          effects: {
            OM: -2,
            AK: -1
          },
          outcome: "Complaints were taken to the senate through student representatives."
        }
      ]
    },
    {
      id: "kk25",
      type: "karar_karti",
      title: "Earthquake and Disaster Assembly Plan",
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
      situation: "The provincial disaster agency asked universities for an up-to-date disaster assembly plan and an evacuation drill. Facilities reported that some older buildings lack signs and that the assembly area is being used as a parking lot.",
      choices: [
        {
          id: "a",
          label: "Update the plan and run a full-scale drill",
          description: "Signs, wayfinding, and a drill involving the whole campus.",
          effects: {
            AK: 3,
            PM: 2,
            OM: 1
          },
          outcome: "The drill finished in 11 minutes; gaps were reported and fixed.",
          cashDelta: -3
        },
        {
          id: "b",
          label: "Update only the documents",
          description: "The plan is ready on paper; it is not tested on the ground.",
          effects: {
            AK: 1
          },
          outcome: "The file was sent to the disaster agency; the on-site gaps remained.",
          cashDelta: -0.5,
          delayed: [
            {
              afterTerms: 2,
              effects: {
                AK: -2
              },
              note: "At the next inspection, the assembly area was still being used as a parking lot."
            }
          ]
        },
        {
          id: "c",
          label: "Leave it until next year",
          description: "The budget is protected; risk and inspection problems grow.",
          effects: {
            MS: 1,
            AK: -3,
            PM: -1
          },
          outcome: 'The plan was postponed; staff asked, "What will we do if something happens?"'
        }
      ]
    },
    {
      id: "kk26",
      type: "karar_karti",
      title: "Record Rise in Dormitory Applications",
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
      situation: "Dormitory applications have doubled the quota. Students prefer campus housing because rents in the city have risen. The dormitory office proposes adding a fourth bed to triple rooms; the student council opposes it.",
      choices: [
        {
          id: "a",
          label: "Sign discounted agreements with private dormitories",
          description: "Places are filled off campus; the university covers part of the difference.",
          effects: {
            OM: 3,
            MS: -2
          },
          outcome: "200 discounted places opened in partner dormitories.",
          cashDelta: -4
        },
        {
          id: "b",
          label: "Add a fourth bed to the rooms",
          description: "Capacity rises, but living quality falls.",
          effects: {
            OM: -3,
            MS: 1
          },
          outcome: "Rooms became crowded; dormitory complaints rose."
        },
        {
          id: "c",
          label: "Prioritize by academic standing and financial need",
          description: "The number of places stays the same; those left out protest.",
          effects: {
            OM: -1,
            AI: 1
          },
          outcome: "Placement used a transparent scoring system; a rental-housing board was opened for those who did not get a place."
        }
      ]
    },
    {
      id: "kk27",
      type: "karar_karti",
      title: "Request for Vegan and Vegetarian Dining Options",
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
      situation: "A group of students wants at least one vegan option in the dining hall every day; they collected 1,800 signatures. The contractor says a separate production line is needed and costs will rise. The dietitian says a pulse-heavy menu would benefit everyone.",
      choices: [
        {
          id: "a",
          label: "A vegan option every day",
          description: "An additional protocol is signed with the contractor.",
          effects: {
            OM: 3,
            PM: 1
          },
          outcome: "A vegan option joined the menu; demand in the first week exceeded expectations.",
          cashDelta: -2
        },
        {
          id: "b",
          label: "An alternative menu two days a week",
          description: "A compromise; demand is partly met.",
          effects: {
            OM: 1
          },
          outcome: "The alternative menu began on Tuesdays and Thursdays."
        },
        {
          id: "c",
          label: "Reject the request",
          description: "Costs are contained; the petition campaign grows.",
          effects: {
            OM: -2,
            MS: 1
          },
          outcome: "The request was rejected; students set up their own food stall at the campus gate."
        }
      ]
    },
    {
      id: "kk28",
      type: "karar_karti",
      title: "Should a Campus Radio Be Launched?",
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
      situation: `The communications club wants to turn the old security booth into a studio and launch an internet campus radio. Early show ideas include "Office Hours Closed" (advising hours) and "Dining Hall Agenda." The dean's office is asking who will oversee content.`,
      choices: [
        {
          id: "a",
          label: "Build the studio and let students run the editorial board",
          description: "A small equipment budget and a student editorial board.",
          effects: {
            OM: 4,
            AI: 2
          },
          outcome: 'Campus radio opened its first broadcast with the opening bell; "Dining Hall Agenda" became the most-listened show.',
          cashDelta: -2.5
        },
        {
          id: "b",
          label: "A weekly podcast through the announcement system",
          description: "Cheaper; no live broadcast.",
          effects: {
            OM: 2
          },
          outcome: "The weekly podcast began; the audience is small but regular.",
          cashDelta: -0.5
        },
        {
          id: "c",
          label: "Do not grant permission yet",
          description: "The request is closed; the club appears as a guest on another university's radio.",
          effects: {
            OM: -2
          },
          outcome: "The club began producing a show on the neighboring university's radio."
        }
      ]
    },
    {
      id: "kk29",
      type: "karar_karti",
      title: "Honorary Doctorate and Honorary Title Proposal",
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
      situation: "Honorary doctorate nominations have arrived for a well-known local industrialist and a scientist mentioned as a Nobel candidate. The industrialist is promising a lab gift to the university; some senate members are uneasy about the look of a title in exchange for a gift.",
      choices: [
        {
          id: "a",
          label: "Award it only to the scientist",
          description: "Academic criteria come first; the expected gift is put at risk.",
          effects: {
            AI: 3,
            AK: 2,
            MS: -1
          },
          outcome: "The honorary doctorate went to the scientist; the ceremony was well received in academic circles."
        },
        {
          id: "b",
          label: "Award both, and publish the criteria",
          description: "Two ceremonies; the gift arrives, and so does the debate.",
          effects: {
            AI: 1,
            MS: 3,
            PM: -1
          },
          outcome: "Both titles were awarded; the lab gift arrived, but debate on campus continued.",
          cashDelta: 7
        },
        {
          id: "c",
          label: "Do not award honorary doctorates this year",
          description: "The controversy ends; the gift opportunity is lost.",
          effects: {
            PM: 1,
            AI: -1
          },
          outcome: "The nominations were left until next year."
        }
      ]
    },
    {
      id: "kk30",
      type: "karar_karti",
      title: "Cybersecurity Incident: Phishing Emails",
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
      situation: 'Emails titled "Update your password for your scholarship payment" reached every student. IT reported that about 60 accounts were compromised and that some grade entries may have been altered.',
      choices: [
        {
          id: "a",
          label: "Temporarily shut systems down and reset every password",
          description: "Secure, but registration and exam work slip for a few days.",
          effects: {
            AK: 2,
            OM: -2,
            PM: -1
          },
          outcome: "Systems stayed down for two days; every account was securely renewed.",
          cashDelta: -2
        },
        {
          id: "b",
          label: "Lock only the affected accounts and provide training",
          description: "Less disruption; the risk may not be fully closed.",
          effects: {
            OM: 1,
            AK: -1
          },
          outcome: "Affected accounts were locked; awareness training was held.",
          delayed: [
            {
              afterTerms: 1,
              effects: {
                AK: -2,
                AI: -1
              },
              note: "A new phishing wave arrived; this time staff accounts were targeted."
            }
          ]
        },
        {
          id: "c",
          label: "Bring in an outside security firm",
          description: "A fast expert fix; the cost is high.",
          effects: {
            AK: 3,
            AI: 1
          },
          outcome: "The firm closed the gaps in 24 hours and verified the records.",
          cashDelta: -6
        }
      ]
    },
    {
      id: "kk31",
      type: "karar_karti",
      title: "Visiting Researcher Program",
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
      situation: "Three researchers from abroad want to work on campus for a term. One is very well known in the field, but there is no faculty housing, and teaching expectations are unclear.",
      choices: [
        {
          id: "a",
          label: "Housing support and a seminar series",
          description: "The visitors give a weekly open seminar.",
          effects: {
            AC: 4,
            AI: 3,
            PM: 1
          },
          outcome: "The seminar series filled the rooms; plans for joint papers began.",
          cashDelta: -5
        },
        {
          id: "b",
          label: "Provide workspace only",
          description: "Low cost; limited interaction.",
          effects: {
            AC: 2
          },
          outcome: "The visitors worked in the labs; campus barely got to know them.",
          cashDelta: -1
        },
        {
          id: "c",
          label: "Postpone the invitation until next year",
          description: "The budget is protected; the researchers accept another invitation.",
          effects: {
            MS: 1,
            AC: -2,
            AI: -1
          },
          outcome: "Two researchers accepted another university's invitation."
        }
      ]
    },
    {
      id: "kk32",
      type: "karar_karti",
      title: "Accessible Campus Award Application",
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
      situation: "Applications opened for the Y\xD6K (Council of Higher Education) Accessible University awards. The accessibility committee reported that most ramps are suitable, but two buildings have no elevator and the library entrance door is heavy.",
      choices: [
        {
          id: "a",
          label: "Fix the gaps and apply",
          description: "Two elevators and an automatic door are installed.",
          effects: {
            OM: 3,
            AK: 3,
            AI: 2
          },
          outcome: "The gaps were closed; the application went in with a strong file.",
          cashDelta: -8,
          delayed: [
            {
              afterTerms: 2,
              effects: {
                AI: 3,
                OM: 2
              },
              note: "The university was judged worthy of an award in the Accessible Campus category."
            }
          ]
        },
        {
          id: "b",
          label: "Apply with minor adjustments",
          description: "Wayfinding and a portable ramp; no elevator.",
          effects: {
            OM: 1,
            AK: 1
          },
          outcome: "The application was filed; the review noted the missing elevators.",
          cashDelta: -1.5
        },
        {
          id: "c",
          label: "Do not apply this year",
          description: "Resources stay available for other work; students with disabilities are disappointed.",
          effects: {
            OM: -2
          },
          outcome: "No application was made; the disability student unit reported the situation."
        }
      ]
    },
    {
      id: "kk33",
      type: "karar_karti",
      title: "Part-Time Student Work Program",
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
      situation: "The library, laboratories, and student affairs want students for part-time work. The program would give students income and support units, but the union representative raised concern about permanent jobs being handed to students.",
      choices: [
        {
          id: "a",
          label: "Launch the program and define duties clearly",
          description: "Students work in support roles; permanent posts are protected.",
          effects: {
            OM: 3,
            PM: 1
          },
          outcome: "40 students began part-time work in the library and laboratories.",
          cashDelta: -3
        },
        {
          id: "b",
          label: "A small pilot in the library only",
          description: "A limited start; results will be watched.",
          effects: {
            OM: 1
          },
          outcome: "A 10-student pilot began in the library.",
          cashDelta: -1
        },
        {
          id: "c",
          label: "Do not open the program",
          description: "The union is reassured; students miss the extra-income opportunity.",
          effects: {
            PM: 1,
            OM: -2
          },
          outcome: "The program was not opened; the student council said it would raise the issue again."
        }
      ]
    },
    {
      id: "kk34",
      type: "karar_karti",
      title: "Archaeological Remains Found on Campus",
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
      situation: 'Stone wall remains appeared in the foundation trench of the new classroom block. The museum directorate has opened a review; construction will stop for at least two months. The history department is excited, while the contractor is talking about delay compensation. Students have already named the site "Campus Ancient City."',
      choices: [
        {
          id: "a",
          label: "Support the excavation and turn the site into an open-air exhibit",
          description: "Construction moves to another plot; the remains are protected.",
          effects: {
            AI: 4,
            AC: 2,
            OM: 2
          },
          outcome: "The remains were placed under protection; the history department began holding field classes here.",
          cashDelta: -5,
          delayed: [
            {
              afterTerms: 2,
              effects: {
                AI: 2
              },
              note: "The open-air exhibit was added to city tours."
            }
          ]
        },
        {
          id: "b",
          label: "Ask for support to speed up the museum review",
          description: "Construction resumes quickly; the exhibit opportunity is lost.",
          effects: {
            MS: -1,
            AI: 1
          },
          outcome: "The review sped up; construction continued with a one-month delay.",
          cashDelta: -2
        },
        {
          id: "c",
          label: "Try to cover the remains and continue construction",
          description: "Legal risk is high; public backlash is likely.",
          effects: {
            AI: -4,
            AK: -2,
            MS: 1
          },
          outcome: "The museum directorate stopped the attempt; the university received a warning."
        }
      ]
    },
    {
      id: "kk35",
      type: "karar_karti",
      title: "Graduate Employment Survey Results",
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
      situation: "The career center announced that 38 percent of graduates did not find work in their field within the first year. This figure will be asked about in program accreditations. Departments want industry courses added to the curriculum; some faculty say a university is not a vocational course.",
      choices: [
        {
          id: "a",
          label: "Add an industry project and a career course to the curriculum",
          description: "Final-year students work on company projects.",
          effects: {
            AK: 3,
            OM: 2,
            PM: -1
          },
          outcome: "The industry-project course began as a pilot in two departments.",
          cashDelta: -2,
          delayed: [
            {
              afterTerms: 2,
              effects: {
                AK: 2,
                AI: 2
              },
              note: "Graduate employment rose in the pilot departments."
            }
          ]
        },
        {
          id: "b",
          label: "Build an alumni mentoring network",
          description: "Alumni mentor students; the cost is low.",
          effects: {
            OM: 2,
            AI: 1
          },
          outcome: "120 alumni joined the mentoring network.",
          cashDelta: -0.5
        },
        {
          id: "c",
          label: "Do not publish the results; review them internally",
          description: "There is no public pressure; a transparency critique may follow.",
          effects: {
            AK: -2
          },
          outcome: "The results were not published; missing data was raised during the accreditation visit."
        }
      ]
    },
    {
      id: "kk36",
      type: "karar_karti",
      title: "Request to Open Summer School",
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
      situation: "Students with failed courses want summer school. Summer school can bring income, but most faculty have planned research and conferences for the summer. A neighboring university announced it will open summer school, and our students may apply there.",
      choices: [
        {
          id: "a",
          label: "Open summer school and pay extra teaching fees",
          description: "Income and student satisfaction; extra pay for faculty.",
          effects: {
            OM: 3,
            MS: 2,
            PM: -1
          },
          outcome: "Summer school opened with 18 courses; most seats filled.",
          cashDelta: 4
        },
        {
          id: "b",
          label: "Online summer courses only",
          description: "Less load; practical courses stay out of scope.",
          effects: {
            OM: 1,
            MS: 1
          },
          outcome: "Online summer courses opened; lab courses were put on hold.",
          cashDelta: 2
        },
        {
          id: "c",
          label: "Do not open summer school",
          description: "Faculty rest; students go to another university's summer school.",
          effects: {
            PM: 2,
            OM: -3,
            MS: -1
          },
          outcome: "Students applied to the neighboring university's summer school."
        }
      ]
    },
    {
      id: "kk37",
      type: "karar_karti",
      title: "Campus Entrepreneurship Contest and Pre-Incubator",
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
      situation: "The technology park proposes a prize entrepreneurship contest and a six-month pre-incubator for students and alumni. More than 70 teams applied; industry representatives are needed for the jury.",
      choices: [
        {
          id: "a",
          label: "Support both the competition and the pre-incubator",
          description: "A prize pool and mentoring are provided.",
          effects: {
            AC: 3,
            AI: 3,
            OM: 3
          },
          outcome: "Finals night was held in the amphitheater; three teams entered the pre-incubator.",
          cashDelta: -4
        },
        {
          id: "b",
          label: "Hold only the competition",
          description: "Cheaper; no incubator support.",
          effects: {
            OM: 2,
            AI: 1
          },
          outcome: "The contest was held; the winning team shelved its project when it could not find support.",
          cashDelta: -1.5
        },
        {
          id: "c",
          label: "Let the technology park run it",
          description: "The university's name appears, but ownership stays weak.",
          effects: {
            AI: -1
          },
          outcome: "The technology park ran the contest; the university's contribution was not visible."
        }
      ]
    },
    {
      id: "kk38",
      type: "karar_karti",
      title: "Shuttle Route and Fare Increase",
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
      situation: "The shuttle company asked to reprice the contract, citing fuel costs. The same week, city bus runs were reduced. Students are arriving late to morning classes; cancelling the staff shuttle has come up.",
      choices: [
        {
          id: "a",
          label: "Accept the new price and keep the runs",
          description: "The cost is absorbed so transport is not disrupted.",
          effects: {
            OM: 2,
            PM: 2,
            MS: -3
          },
          outcome: "The runs were kept; morning delays decreased.",
          cashDelta: -6
        },
        {
          id: "b",
          label: "Cancel the staff shuttle and keep student runs",
          description: "Savings; staff pushback.",
          effects: {
            MS: 1,
            PM: -3,
            OM: 1
          },
          outcome: "The staff shuttle was cancelled; staff formed carpool groups.",
          cashDelta: -2
        },
        {
          id: "c",
          label: "Talk with the city about extra runs",
          description: "A long-term fix; results will not come immediately.",
          effects: {
            OM: -1,
            AI: 1
          },
          outcome: "Talks with the city began; delays continued in the first weeks.",
          delayed: [
            {
              afterTerms: 1,
              effects: {
                OM: 3
              },
              note: "The city added two extra morning runs."
            }
          ]
        }
      ]
    },
    {
      id: "kk39",
      type: "karar_karti",
      title: "Science Outreach: Children's University on Campus",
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
      situation: "A one-week Children's University for ages 8\u201314 is proposed for the summer break. Departments can open workshops; parents say the city has no such event. Security and insurance need to be planned.",
      choices: [
        {
          id: "a",
          label: "Hold Children's University",
          description: "Workshops, planetarium-style shows, and a certificate ceremony.",
          effects: {
            AI: 3,
            OM: 2,
            PM: 1
          },
          outcome: "300 children joined science workshops on campus; a mini-cap ceremony closed the week.",
          cashDelta: -3
        },
        {
          id: "b",
          label: "Organize it jointly with the municipality",
          description: "Costs are shared; the program is set together with the municipality.",
          effects: {
            AI: 2,
            OM: 1
          },
          outcome: "A joint program was held; turnout was high, and the university's visibility stayed moderate.",
          cashDelta: -1
        },
        {
          id: "c",
          label: "Do not hold it this summer",
          description: "The summer term stays quiet; the opportunity is lost.",
          effects: {
            PM: 1,
            AI: -1
          },
          outcome: "The event was not held; parents left requests on social media for next summer."
        }
      ]
    },
    {
      id: "kk40",
      type: "karar_karti",
      title: "Classroom Cooling Failure and Hot Weather",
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
      situation: "June heat arrived early; south-facing classrooms reached 34 degrees. Two compressors in the cooling system have failed. With summer school and makeup exams approaching, students want the exams postponed.",
      choices: [
        {
          id: "a",
          label: "Replace the compressors immediately",
          description: "Fast repair; high cost.",
          effects: {
            OM: 3,
            AK: 1
          },
          outcome: "The repair finished in three days; exams were held in regular classrooms.",
          cashDelta: -5
        },
        {
          id: "b",
          label: "Move exams to early morning and the large amphitheater",
          description: "A temporary fix; schedule confusion.",
          effects: {
            OM: -1,
            PM: -1
          },
          outcome: "Exams were moved to 08:00; students complained about the early hour."
        },
        {
          id: "c",
          label: "Use portable fans and shade",
          description: "Inexpensive; comfort is limited.",
          effects: {
            OM: 1
          },
          outcome: "Fans were placed in classrooms; the temperature dropped a little.",
          cashDelta: -1,
          delayed: [
            {
              afterTerms: 1,
              effects: {
                OM: -2
              },
              note: "The compressors failed completely; one exam had to be postponed."
            }
          ]
        }
      ]
    },
    {
      id: "kk41",
      type: "karar_karti",
      title: "After the Festival: The Stage Invoice",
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
      situation: "If a famous artist played the spring festival, the manager is asking for an extra fee; if a local band was chosen, students are collecting signatures for a bigger stage next year. Student Life must report to the board how the festival budget closed.",
      choices: [
        {
          id: "a",
          label: "Pay the extra fee and make the festival a tradition",
          description: "The budget is strained; the festival brand grows stronger.",
          effects: {
            OM: 3,
            AI: 2,
            MS: -2
          },
          outcome: "The invoice was settled; sponsor talks began for next year's festival.",
          cashDelta: -4
        },
        {
          id: "b",
          label: "Form a joint budget committee with the student council",
          description: "Transparent planning; next year becomes more predictable.",
          effects: {
            OM: 2,
            PM: 1
          },
          outcome: "The committee was formed; festival spending will be planned at the start of term.",
          cashDelta: -1
        },
        {
          id: "c",
          label: "Reject the extra claims",
          description: "No extra cost; the manager and students are upset.",
          effects: {
            MS: 1,
            OM: -2,
            AI: -1
          },
          outcome: "The extra claims were rejected; the management firm said it would not bid next year."
        }
      ]
    },
    {
      id: "kk42",
      type: "karar_karti",
      title: "After the Cut: The Bill for Deferred Maintenance",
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
      situation: "Maintenance was deferred during the appropriation crisis. Now heating is down in two buildings, a roof repair is waiting, and suppliers say payments are late. Strategy Development has prepared an urgent repair list.",
      choices: [
        {
          id: "a",
          label: "Carry out urgent repairs immediately",
          description: "The faults are fixed; cash is strained.",
          effects: {
            PM: 2,
            OM: 2,
            MS: -2
          },
          outcome: "Heating and roof repairs were completed.",
          cashDelta: -6
        },
        {
          id: "b",
          label: "Agree an installment plan with suppliers",
          description: "Cash flow is protected; some jobs move slowly.",
          effects: {
            MS: 1,
            PM: -1
          },
          outcome: "An installment plan was agreed with suppliers; repairs were spread over two terms.",
          cashDelta: -2
        },
        {
          id: "c",
          label: "Postpone the repairs for another term",
          description: "Cash is protected; the faults grow worse.",
          effects: {
            MS: 1,
            PM: -2,
            OM: -2
          },
          outcome: "Repairs were postponed; two classrooms could not be heated in winter.",
          delayed: [
            {
              afterTerms: 1,
              effects: {
                AK: -2
              },
              note: "Classroom conditions received the lowest score in student surveys."
            }
          ]
        }
      ]
    },
    {
      id: "kk43",
      type: "karar_karti",
      title: "After the Dining Crisis: The Contractor Agreement",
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
      situation: "The dining-hall crisis has calmed, but the contractor agreement ends at term's end. The student council wants a seat on a tasting committee; finance is talking with new firms that back the lowest bid.",
      choices: [
        {
          id: "a",
          label: "A new tender with a student tasting committee",
          description: "Quality criteria are written into the tender.",
          effects: {
            OM: 3,
            AK: 1
          },
          outcome: "The new contract was signed with quality criteria; the tasting committee will inspect monthly.",
          cashDelta: -2
        },
        {
          id: "b",
          label: "Extend with the current contractor on condition of improvements",
          description: "The handover is smooth; the same problems may return.",
          effects: {
            OM: -1,
            MS: 1
          },
          outcome: "The contract was extended; improvement appeared in the first weeks.",
          delayed: [
            {
              afterTerms: 2,
              effects: {
                OM: -2
              },
              note: "Similar complaints started again."
            }
          ]
        },
        {
          id: "c",
          label: "Have the university run the dining hall itself",
          description: "Control increases; staffing and operating load grow.",
          effects: {
            OM: 2,
            PM: -2,
            MS: -1
          },
          outcome: "The dining hall moved to university operation; the menu diversified in the first month, but staff were worn out.",
          cashDelta: -4
        }
      ]
    },
    {
      id: "kk44",
      type: "karar_karti",
      title: "After the Outage: Generator and Backup-Line Proposal",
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
      situation: "After the transformer failure, Facilities collected bids for a generator and a backup internet line. IT says systems should not go down again in exam week; finance is asking about the return on the investment.",
      choices: [
        {
          id: "a",
          label: "Install a generator and a backup internet line",
          description: "A lasting safeguard against outages.",
          effects: {
            AK: 3,
            PM: 2,
            OM: 1
          },
          outcome: "The generator and backup line went live; the next short outage was barely noticed.",
          cashDelta: -7
        },
        {
          id: "b",
          label: "Backup internet line only",
          description: "Cheaper; the power-outage risk remains.",
          effects: {
            AK: 1
          },
          outcome: "The backup line was installed; systems may still be affected in a power cut.",
          cashDelta: -2
        },
        {
          id: "c",
          label: "Do not invest",
          description: "The budget is protected; the risk remains.",
          effects: {
            MS: 1,
            AK: -1
          },
          outcome: "The bids were shelved.",
          delayed: [
            {
              afterTerms: 2,
              effects: {
                OM: -2,
                AK: -1
              },
              note: "A new outage landed in registration week."
            }
          ]
        }
      ]
    },
    {
      id: "kk45",
      type: "karar_karti",
      title: "Year Two of the Quota Increase: Classroom Crowding",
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
      situation: "Last year's quota increases have shown up in classrooms with new enrollment. In some courses 120 students sit in an 80-seat room; department chairs want extra teaching assignments to open sections.",
      choices: [
        {
          id: "a",
          label: "Open an extra section and assign teaching",
          description: "Crowding eases; teaching load and cost rise.",
          effects: {
            AK: 3,
            PM: -1,
            OM: 2
          },
          outcome: "Crowded courses were split into two sections.",
          cashDelta: -4
        },
        {
          id: "b",
          label: "Make courses hybrid, with some sessions online",
          description: "Cost is low; interaction declines.",
          effects: {
            AK: -1,
            OM: -1,
            MS: 1
          },
          outcome: "Some courses went hybrid; students said practical hours had decreased."
        },
        {
          id: "c",
          label: "Lower the quota again next year",
          description: "A long-term fix; this year's crowding continues.",
          effects: {
            AK: 1,
            OM: -2,
            AI: 1
          },
          outcome: "A proposal to cut next year's quota was submitted to the senate."
        }
      ]
    },
    {
      id: "kk46",
      type: "karar_karti",
      title: "Y\xD6KAK Follow-up Visit: Promises Made",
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
      situation: "The Y\xD6KAK (Turkish Higher Education Quality Council) follow-up team is asking how many of the improvement promises from the previous review were kept. The quality commission reported that some items are complete and others are still only at the planning stage.",
      choices: [
        {
          id: "a",
          label: "Complete the missing items before the visit",
          description: "Intensive work; a strong follow-up report.",
          effects: {
            AK: 4,
            AI: 2,
            PM: -2
          },
          outcome: "The missing items were completed; the follow-up report was positive.",
          cashDelta: -3
        },
        {
          id: "b",
          label: "Present a realistic timeline",
          description: "An honest report; extra time is requested for some items.",
          effects: {
            AK: 1,
            PM: 1
          },
          outcome: "A timeline was presented; the team granted extra time but asked for evidence of progress."
        },
        {
          id: "c",
          label: "Lead with the completed-item reports",
          description: "It looks good in the short term; trust is lost if the gaps are noticed.",
          effects: {
            AK: -3,
            AI: -2
          },
          outcome: "The gaps surfaced during follow-up; a conditional monitoring decision was issued."
        }
      ]
    },
    {
      id: "kk47",
      type: "karar_karti",
      title: "Conditional Report After Accreditation",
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
      situation: "Program accreditation came back conditional: assessment evidence and the graduate tracking system were found lacking. The dean's office said a re-evaluation will take place within two years.",
      choices: [
        {
          id: "a",
          label: "Form a program improvement team and set up an evidence system",
          description: "Assessment evidence is collected digitally.",
          effects: {
            AK: 4,
            PM: -1
          },
          outcome: "An improvement team was formed; course files moved to a standard template.",
          cashDelta: -3
        },
        {
          id: "b",
          label: "Complete only the missing documents",
          description: "A minimum fix; the system stays the same.",
          effects: {
            AK: 1
          },
          outcome: "The documents were completed; systematic monitoring was not set up.",
          delayed: [
            {
              afterTerms: 2,
              effects: {
                AK: -2
              },
              note: "The same gaps were asked about again at re-evaluation."
            }
          ]
        },
        {
          id: "c",
          label: "Drop accreditation",
          description: "The burden lifts; the program's visibility declines.",
          effects: {
            AK: -3,
            AI: -2,
            PM: 1
          },
          outcome: "The program withdrew from the accreditation process."
        }
      ]
    },
    {
      id: "kk48",
      type: "karar_karti",
      title: "After the Grant: New Doctoral Students and Lab Space",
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
      situation: "With the major grant, four new doctoral students and two postdoctoral researchers are arriving. The lab is full; the project team wants the old seminar room converted into a lab. The department that uses the seminar room objects.",
      choices: [
        {
          id: "a",
          label: "Convert the seminar room into a laboratory",
          description: "The project team moves in; the department looks for another room.",
          effects: {
            AC: 4,
            PM: -1
          },
          outcome: "The room was converted into a lab; the new researchers began work.",
          cashDelta: -4
        },
        {
          id: "b",
          label: "Create a shared-use schedule",
          description: "No one is displaced; planning load increases.",
          effects: {
            AC: 2,
            PM: 1
          },
          outcome: "A shared-use schedule was prepared; crowding eased somewhat.",
          cashDelta: -1
        },
        {
          id: "c",
          label: "Temporarily place the team at the technology park",
          description: "On-campus balance is kept; the team works in a scattered way.",
          effects: {
            AC: 1,
            MS: -1
          },
          outcome: "The team moved to the technology park; joint meetings became less frequent.",
          cashDelta: -2
        }
      ]
    },
    {
      id: "sg07",
      type: "senato_gundemi",
      title: "Course Attendance Requirement Rates",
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
      situation: "Some faculties want the attendance requirement in lecture courses raised from 70 to 80 percent, while the student council wants flexibility for working students.",
      threshold: "basit_cogunluk",
      thresholdRule: "More than half of weighted support",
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
          label: "Lobby and persuade",
          description: "Undecided blocs are consulted; support rises in the next vote.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Compromise with concessions",
          description: "The text is softened; opposing blocs ease, and part of the effect is reduced.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Vote on the text as written",
          description: "No extra support is sought.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "The attendance requirement was raised; the excused-absence list for working students was expanded.",
        ret: "Current rates were kept; faculties continued their own practices.",
        erteleme: "The matter was sent to the education commission."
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
      title: "Academic Promotion and Appointment Criteria",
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
      situation: "A proposal would assess teaching quality, community contribution, and project leadership in associate-professor and professor applications, in addition to publication points. Some senior faculty oppose tighter criteria.",
      threshold: "ucte_iki",
      thresholdRule: "Two-thirds of weighted support",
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
          label: "Lobby and persuade",
          description: "Undecided blocs are consulted; support rises in the next vote.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Compromise with concessions",
          description: "The text is softened; opposing blocs ease, and part of the effect is reduced.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Vote on the text as written",
          description: "No extra support is sought.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "The new criteria passed; course-evaluation results were added to appointment files.",
        ret: "The proposal missed a two-thirds majority; the current criteria remained.",
        erteleme: "The criteria were sent to committee to be rewritten."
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
      title: "Micro-credentials and Certificate Programs",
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
      situation: "A proposal would count short certificate programs requested by industry (data analysis, cybersecurity, project management) toward ECTS and establish a lifelong learning center.",
      threshold: "basit_cogunluk",
      thresholdRule: "More than half of weighted support",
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
          label: "Lobby and persuade",
          description: "Undecided blocs are consulted; support rises in the next vote.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Compromise with concessions",
          description: "The text is softened; opposing blocs ease, and part of the effect is reduced.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Vote on the text as written",
          description: "No extra support is sought.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "Certificate programs opened; students were able to count them as electives.",
        ret: "The proposal was rejected; certificates remained paid offerings only through the continuing education center.",
        erteleme: "A working group was formed on ECTS equivalents for the programs."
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
      title: "Student Representative's Vote in the Senate",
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
      situation: "The student council wants the student representative to vote in the senate on items that affect students. At present the representative only gives an opinion.",
      threshold: "ucte_iki",
      thresholdRule: "Two-thirds of weighted support",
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
          label: "Lobby and persuade",
          description: "Undecided blocs are consulted; support rises in the next vote.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Compromise with concessions",
          description: "The text is softened; opposing blocs ease, and part of the effect is reduced.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Vote on the text as written",
          description: "No extra support is sought.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "The student representative gained a vote on relevant items; participation rose.",
        ret: "The voting-rights proposal was rejected; the representative continued to give opinions.",
        erteleme: "The matter was postponed because a regulation change is required."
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
      title: "Common Required Courses and Service-Course Pool",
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
      situation: "A proposal would merge common required courses taught with the same content in different faculties into a single pool. Departments want to keep their own course content; student affairs says registration load would fall.",
      threshold: "basit_cogunluk",
      thresholdRule: "More than half of weighted support",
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
          label: "Lobby and persuade",
          description: "Undecided blocs are consulted; support rises in the next vote.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Compromise with concessions",
          description: "The text is softened; opposing blocs ease, and part of the effect is reduced.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Vote on the text as written",
          description: "No extra support is sought.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "A common course pool was created; classroom and instructor planning became easier.",
        ret: "Departments kept their own courses; planning load continued.",
        erteleme: "It was decided to choose two faculties for a pilot."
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
      title: "Research Ethics and Similarity-Report Policy",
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
      situation: "A common policy is proposed for similarity-report limits in graduate theses and for disclosure of AI-generated text. The institute reported that different advisors apply different thresholds.",
      threshold: "basit_cogunluk",
      thresholdRule: "More than half of weighted support",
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
          label: "Lobby and persuade",
          description: "Undecided blocs are consulted; support rises in the next vote.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Compromise with concessions",
          description: "The text is softened; opposing blocs ease, and part of the effect is reduced.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Vote on the text as written",
          description: "No extra support is sought.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "A common similarity threshold and an AI disclosure form took effect.",
        ret: "The policy was rejected; institutes continued applying their own rules.",
        erteleme: "It was decided to seek an opinion from the ethics board."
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
      title: "Community Engagement Course and Volunteer Credit",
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
      situation: "A proposal would count students' volunteer work with civil-society organizations as elective credit. Some members think volunteering is hard to monitor.",
      threshold: "basit_cogunluk",
      thresholdRule: "More than half of weighted support",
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
          label: "Lobby and persuade",
          description: "Undecided blocs are consulted; support rises in the next vote.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Compromise with concessions",
          description: "The text is softened; opposing blocs ease, and part of the effect is reduced.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Vote on the text as written",
          description: "No extra support is sought.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "Volunteer work began counting as elective credit; partnerships with city institutions increased.",
        ret: "The proposal was rejected; volunteering remained a club activity.",
        erteleme: "A pilot in one faculty was proposed."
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
      title: "Open-Access Thesis and Publication Policy",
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
      situation: "A proposal would share theses and publications produced at the university in an institutional open archive. The library says visibility will rise; some researchers want an embargo period.",
      threshold: "basit_cogunluk",
      thresholdRule: "More than half of weighted support",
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
          label: "Lobby and persuade",
          description: "Undecided blocs are consulted; support rises in the next vote.",
          cost: {
            cash: -2
          },
          supportShift: 1
        },
        {
          id: "taviz",
          label: "Compromise with concessions",
          description: "The text is softened; opposing blocs ease, and part of the effect is reduced.",
          cost: {},
          supportShift: 1,
          effectScale: 0.7
        },
        {
          id: "oldugu_gibi",
          label: "Vote on the text as written",
          description: "No extra support is sought.",
          cost: {},
          supportShift: 0
        }
      ],
      outcomes: {
        kabul: "The open-archive policy passed; theses will be shared after a one-year embargo.",
        ret: "The policy was rejected; theses remained accessible only inside the library.",
        erteleme: "A report on embargo periods was requested from the library."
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
      title: "Survey Invitation from a Ranking Agency",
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
          speaker: "Rector's Advisor",
          text: "Rector, an international ranking agency wants data to include us on its emerging-universities list. Data prep will take two months, and some of our indicators are weak.",
          choices: [
            {
              id: "n1_s1",
              label: "Let's prepare the data and apply",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Let's not apply this year",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Director of Strategy Development",
          text: "We have collected the data. The international student share is low; can we do anything on this indicator in the short term?",
          choices: [
            {
              id: "n2a_s1",
              label: "Launch an international promotion campaign",
              next: "n3",
              cashDelta: -3
            },
            {
              id: "n2a_s2",
              label: "Send the indicators as they are",
              next: null,
              effects: {
                AI: 1
              },
              outcome: "The application was submitted; the result will be announced next year."
            }
          ]
        },
        n3: {
          id: "n3",
          speaker: "International Relations Coordinator",
          text: "For the campaign we need to attend education fairs in three countries. If the budget is ready, the team is ready.",
          choices: [
            {
              id: "n3_s1",
              label: "Attend the fairs",
              next: null,
              effects: {
                AI: 3,
                AC: 1
              },
              cashDelta: -3,
              outcome: "The university made the list; international applications rose."
            },
            {
              id: "n3_s2",
              label: "Run online promotion only",
              next: null,
              effects: {
                AI: 1
              },
              cashDelta: -1,
              outcome: "Online promotion was done; the impact stayed limited."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Rector's Advisor",
          text: "Understood, Rector. Still, if the neighboring university makes the list this year, the visibility gap will widen.",
          choices: [
            {
              id: "n2b_s1",
              label: "Stand by the decision",
              next: null,
              effects: {
                PM: 1,
                AI: -1
              },
              outcome: "No application was made; the team began preparing the data infrastructure for next year."
            },
            {
              id: "n2b_s2",
              label: "Change your mind and apply",
              next: null,
              effects: {
                AI: 2
              },
              cashDelta: -2,
              outcome: "The application was submitted, albeit late."
            }
          ]
        }
      }
    },
    {
      id: "ro_rektor_3",
      type: "rol_olayi",
      role: "rektor",
      title: "Joint Project Invitation from City Officials",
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
          speaker: "Private Office",
          text: "Rector, the governor's office is proposing a joint vocational training project with the university to address youth unemployment in the city. You are expected to speak at the opening.",
          choices: [
            {
              id: "n1_s1",
              label: "Join the project",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Let's provide consulting only",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Continuing Education Center Director",
          text: "The program needs workshops and instructors. We can use classrooms on weekends, but we need cleaning and security staff.",
          choices: [
            {
              id: "n2a_s1",
              label: "Start the weekend program",
              next: null,
              effects: {
                AI: 3,
                OM: 1,
                PM: -1
              },
              cashDelta: -2,
              outcome: "The project began; 150 young people joined the certificate program."
            },
            {
              id: "n2a_s2",
              label: "Move the program to evening hours",
              next: null,
              effects: {
                AI: 2,
                PM: 1
              },
              cashDelta: -1,
              outcome: "An evening program opened; participation stayed moderate."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Private Office",
          text: "The governor's office gladly accepted the consulting, but the university's name was printed small at the opening.",
          choices: [
            {
              id: "n2b_s1",
              label: "Let it go",
              next: null,
              effects: {
                AI: 0,
                PM: 1
              },
              outcome: "Consulting was provided; visibility stayed limited."
            },
            {
              id: "n2b_s2",
              label: "Update the protocol for visibility",
              next: null,
              effects: {
                AI: 1
              },
              outcome: "The protocol was updated; later announcements included the university's name."
            }
          ]
        }
      }
    },
    {
      id: "ro_dekan_2",
      type: "rol_olayi",
      role: "dekan",
      title: "Accreditation Prep Meeting in the Faculty",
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
          speaker: "Faculty Secretary",
          text: "Dean, self-evaluation reports for program accreditation still have not arrived from three departments. The chairs say the template is too long.",
          choices: [
            {
              id: "n1_s1",
              label: "Meet the department chairs one by one",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Let's shorten the template",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Department Chair",
          text: "You are right, Dean, but faculty are in the thick of teaching and exams. Could we have one extra week and help from a rapporteur?",
          choices: [
            {
              id: "n2a_s1",
              label: "Grant extra time and a rapporteur",
              next: null,
              effects: {
                AK: 3,
                PM: 1
              },
              cashDelta: -1,
              outcome: "The reports were completed on time."
            },
            {
              id: "n2a_s2",
              label: "Do not extend the deadline",
              next: null,
              effects: {
                AK: -1,
                PM: -2
              },
              outcome: "Reports were submitted incomplete; department chairs complained of pressure."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Quality Commission Member",
          text: "If we shorten the template, some required evidence may be left out. The reviewer may ask for it separately.",
          choices: [
            {
              id: "n2b_s1",
              label: "Shorten it, but keep the appendices required",
              next: null,
              effects: {
                AK: 2
              },
              outcome: "The shortened template worked once the appendices were included."
            },
            {
              id: "n2b_s2",
              label: "Shorten it completely",
              next: null,
              effects: {
                AK: -2,
                PM: 1
              },
              outcome: "Reports arrived quickly, but missing evidence was raised in the review."
            }
          ]
        }
      }
    },
    {
      id: "ro_dekan_3",
      type: "rol_olayi",
      role: "dekan",
      title: "Farewell Lecture of a Retiring Professor",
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
          speaker: "Faculty Secretary",
          text: 'Dean, a professor who has been in the faculty for 32 years is retiring. Students want a farewell lecture and a small ceremony; the professor says, "Do not make a fuss."',
          choices: [
            {
              id: "n1_s1",
              label: "Hold a farewell lecture and ceremony",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Respect the professor's wish and hold a simple send-off",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Retiring Faculty Member",
          text: "If the students want it, I will give my last lecture in the amphitheater. But please keep the speeches short.",
          choices: [
            {
              id: "n2a_s1",
              label: "Farewell lecture in the amphitheater and alumni gathering",
              next: null,
              effects: {
                PM: 3,
                OM: 2,
                AI: 1
              },
              cashDelta: -1,
              outcome: "The amphitheater filled; former graduates came too, and the professor gave an emotional farewell lecture."
            },
            {
              id: "n2a_s2",
              label: "A plaque only at the faculty board",
              next: null,
              effects: {
                PM: 1
              },
              outcome: "The plaque was presented; students could not attend the ceremony."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Student Representative",
          text: "Even if our professor did not want it, we prepared a memory book. May we pass it on?",
          choices: [
            {
              id: "n2b_s1",
              label: "Deliver the memory book on behalf of the faculty",
              next: null,
              effects: {
                PM: 2,
                OM: 1
              },
              outcome: "The memory book was delivered to the professor; the send-off was simple but heartfelt."
            },
            {
              id: "n2b_s2",
              label: "Let the students present it themselves",
              next: null,
              effects: {
                OM: -1
              },
              outcome: "Students handed over the book themselves; faculty leadership did not appear at the send-off."
            }
          ]
        }
      }
    },
    {
      id: "ro_bolum_2",
      type: "rol_olayi",
      role: "bolum",
      title: "Elective Courses Failing to Open",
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
          speaker: "Department Secretary",
          text: "Professor, half of this term's electives did not reach the minimum enrollment. Students petitioned that the same courses always open.",
          choices: [
            {
              id: "n1_s1",
              label: "Hold an elective-course meeting with students",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Close the low-enrollment courses",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Student Representative",
          text: "We want new courses: data visualization and game design. Some of our faculty can teach them.",
          choices: [
            {
              id: "n2a_s1",
              label: "Open two new elective courses",
              next: null,
              effects: {
                OM: 3,
                AK: 2,
                PM: -1
              },
              outcome: "The new electives opened and filled in the first week."
            },
            {
              id: "n2a_s2",
              label: "Move the current courses to other times",
              next: null,
              effects: {
                OM: 1
              },
              outcome: "Time clashes were resolved; courses filled a little more."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Faculty Member",
          text: "If my course closes, my specialty will not appear in the program at all. Could it open at least every other year?",
          choices: [
            {
              id: "n2b_s1",
              label: "Plan to offer it on rotation",
              next: null,
              effects: {
                PM: 1,
                AK: 1
              },
              outcome: "A rotation plan was made for low-demand courses."
            },
            {
              id: "n2b_s2",
              label: "Close the course",
              next: null,
              effects: {
                PM: -2,
                OM: -1
              },
              outcome: "The course closed; the instructor found the decision demotivating."
            }
          ]
        }
      }
    },
    {
      id: "ro_bolum_3",
      type: "rol_olayi",
      role: "bolum",
      title: "Disagreement on a Capstone Jury",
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
          speaker: "Capstone Project Coordinator",
          text: 'Professor, two members of a capstone jury could not agree on the grade. The student appealed, saying, "My work was ignored."',
          choices: [
            {
              id: "n1_s1",
              label: "Add a third jury member",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Ask the student to present again",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Jury Member",
          text: "If a third member comes in, it will look as if my assessment is being questioned. Should we talk through the criteria again together?",
          choices: [
            {
              id: "n2a_s1",
              label: "Review the assessment criteria together",
              next: null,
              effects: {
                AK: 2,
                PM: 1
              },
              outcome: "A shared rubric was prepared; the grade was explained with reasons."
            },
            {
              id: "n2a_s2",
              label: "Add the third member anyway",
              next: null,
              effects: {
                AK: 1,
                PM: -1
              },
              outcome: "The third member's assessment settled the grade; the jury member remained offended."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Capstone Project Student",
          text: "I can present my project again, but the timeline for graduation papers is tight. Could the presentation be next week?",
          choices: [
            {
              id: "n2b_s1",
              label: "Move the resubmission forward",
              next: null,
              effects: {
                OM: 2,
                AK: 1
              },
              outcome: "The student presented the project again and made the graduation timeline."
            },
            {
              id: "n2b_s2",
              label: "Reject the appeal",
              next: null,
              effects: {
                OM: -2
              },
              outcome: "The appeal was rejected; the student took the matter to student affairs."
            }
          ]
        }
      }
    },
    {
      id: "ro_profesor_2",
      type: "rol_olayi",
      role: "profesor",
      title: "Peer-Review Invitations Pile Up",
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
          speaker: "Research Assistant",
          text: "Professor, five journals sent review invitations this week. Two are closely in your field, but the project report deadline is also approaching.",
          choices: [
            {
              id: "n1_s1",
              label: "Accept the two relevant invitations",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Decline all of them",
              next: "n2b"
            },
            {
              id: "n1_s3",
              label: "Offer one as a joint review with the research assistant",
              next: "n2c"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Journal Editor",
          text: "Thank you. The review window is three weeks; let us know if you need an extension.",
          choices: [
            {
              id: "n2a_s1",
              label: "Finish on time",
              next: null,
              effects: {
                AI: 2,
                AC: 1,
                PM: -1
              },
              outcome: "The reviews were finished on time; the editor wrote that another invitation would follow."
            },
            {
              id: "n2a_s2",
              label: "Request an extension",
              next: null,
              effects: {
                AI: 1
              },
              outcome: "The extension was granted; the report also made the deadline."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Research Assistant",
          text: "One editor wrote again that reviewers in your field are hard to find. Should we still decline?",
          choices: [
            {
              id: "n2b_s1",
              label: "Keep the refusal and focus on the project report",
              next: null,
              effects: {
                AC: 2,
                AI: -1
              },
              outcome: "The project report was submitted early."
            },
            {
              id: "n2b_s2",
              label: "Accept one invitation",
              next: null,
              effects: {
                AI: 1,
                AC: 1
              },
              outcome: "One review was accepted; the workload was balanced."
            }
          ]
        },
        n2c: {
          id: "n2c",
          speaker: "Research Assistant",
          text: "If we review it together, it would be very instructive for me. But does the journal allow that?",
          choices: [
            {
              id: "n2c_s1",
              label: "Ask the editor for permission",
              next: null,
              effects: {
                AC: 2,
                PM: 1
              },
              outcome: "The editor allowed a joint review; the research assistant gained a first peer-review experience."
            },
            {
              id: "n2c_s2",
              label: "Turn down the invitation",
              next: null,
              effects: {
                AC: 1
              },
              outcome: "The invitation was declined; time remained for the project report."
            }
          ]
        }
      }
    },
    {
      id: "ro_profesor_3",
      type: "rol_olayi",
      role: "profesor",
      title: "An Undergraduate Asks to Join a Research Group",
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
          speaker: "Second-Year Student",
          text: "Professor, I loved your course. I want to join your research group and apply to T\xDCB\u0130TAK 2209. But I have no research experience.",
          choices: [
            {
              id: "n1_s1",
              label: "Try a small reading assignment first",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Suggest waiting until third year",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Second-Year Student",
          text: "I finished the readings and wrote my own proposed question. I am a bit green, but very excited.",
          choices: [
            {
              id: "n2a_s1",
              label: "Prepare the 2209 application together",
              next: null,
              effects: {
                AC: 3,
                OM: 2
              },
              outcome: "The application was prepared together; the student began attending the group regularly."
            },
            {
              id: "n2a_s2",
              label: "Assign the student to the group's data-entry work",
              next: null,
              effects: {
                AC: 1,
                OM: -1
              },
              outcome: "The student worked on data entry and could not develop a research question."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Second-Year Student",
          text: "I understand, Professor. Is there a methods course I can take until then?",
          choices: [
            {
              id: "n2b_s1",
              label: "Recommend a methods course and a reading list",
              next: null,
              effects: {
                OM: 1,
                AK: 1
              },
              outcome: "The student took the methods course and joined the group the next year."
            },
            {
              id: "n2b_s2",
              label: "Reply briefly and move on",
              next: null,
              effects: {
                OM: -1
              },
              outcome: "The student turned to another professor's group."
            }
          ]
        }
      }
    },
    {
      id: "ro_genelsekreter_2",
      type: "rol_olayi",
      role: "genelsekreter",
      title: "Challenge in a Procurement Tender",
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
          speaker: "Administrative and Financial Affairs Manager",
          text: "Secretary General, the runner-up in the lab-equipment tender objected that the specifications describe a particular brand. The delivery date is approaching.",
          choices: [
            {
              id: "n1_s1",
              label: "Have the technical team review the specifications again",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Reject the challenge and continue the process",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Technical Specifications Committee",
          text: "Some clauses really do point to a single brand. If we open them to equivalent products, we lose two weeks, but the challenge falls away.",
          choices: [
            {
              id: "n2a_s1",
              label: "Open the specifications to equivalent products",
              next: null,
              effects: {
                AK: 1,
                PM: 1,
                MS: 1
              },
              outcome: "The specifications were corrected; more firms bid and the price fell."
            },
            {
              id: "n2a_s2",
              label: "Keep the specifications and write a justification",
              next: null,
              effects: {
                PM: -1
              },
              outcome: "A reasoned reply was given; the company took the challenge to a higher body."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Legal Counsel",
          text: "If the challenge is rejected, the process speeds up; but if it goes to a higher body, the tender can be cancelled.",
          choices: [
            {
              id: "n2b_s1",
              label: "Accept the legal risk",
              next: null,
              effects: {
                MS: -1,
                PM: -1
              },
              outcome: "The tender continued, but delivery slipped because of the higher-body review; the device arrived late and project measurements were postponed."
            },
            {
              id: "n2b_s2",
              label: "Halt the tender and review the specifications",
              next: null,
              effects: {
                PM: 1
              },
              outcome: "The tender was halted; the specifications were rewritten."
            }
          ]
        }
      }
    },
    {
      id: "ro_genelsekreter_3",
      type: "rol_olayi",
      role: "genelsekreter",
      title: "Driver Shortage on the Staff Shuttle",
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
          speaker: "Support Services Chief",
          text: "Secretary General, two shuttle drivers took sick leave in the same week. The morning staff shuttle cannot run; staff are arriving late.",
          choices: [
            {
              id: "n1_s1",
              label: "Buy temporary driver service",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Direct staff to the campus shuttle runs",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Support Services Chief",
          text: "The temporary service is reasonably priced for a week, but the cost rises if it runs longer.",
          choices: [
            {
              id: "n2a_s1",
              label: "Hire the service for one week",
              next: null,
              effects: {
                PM: 2
              },
              cashDelta: -1.5,
              outcome: "Shuttles ran without disruption; the drivers returned from sick leave."
            },
            {
              id: "n2a_s2",
              label: "Sign a one-month contract",
              next: null,
              effects: {
                PM: 2,
                MS: -1
              },
              cashDelta: -3,
              outcome: "The shuttle was secured; the cost ran higher than expected."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Administrative Staff Representative",
          text: "The shuttle runs do not stop at the faculties; some colleagues will have to make two transfers.",
          choices: [
            {
              id: "n2b_s1",
              label: "Temporarily expand the shuttle route",
              next: null,
              effects: {
                PM: 1,
                OM: 1
              },
              cashDelta: -0.5,
              outcome: "The shuttle route was expanded; disruption stayed limited."
            },
            {
              id: "n2b_s2",
              label: "Let staff find their own solution",
              next: null,
              effects: {
                PM: -3
              },
              outcome: "Staff arrived late; morning work in administrative units was disrupted."
            }
          ]
        }
      }
    },
    {
      id: "ro_oidb_2",
      type: "rol_olayi",
      role: "oidb",
      title: "Missing Documents in Transfer Applications",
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
          speaker: "Student Affairs Chief",
          text: "Director, one-third of transfer applications are missing a transcript or course descriptions. Applicants with incomplete files say the system would not let them upload.",
          choices: [
            {
              id: "n1_s1",
              label: "Grant extra time for missing documents",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Reject incomplete applications",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Transfer Applicant",
          text: "Thank you. I can get my transcript from the other university within three days. Will that be enough time?",
          choices: [
            {
              id: "n2a_s1",
              label: "Grant five extra business days",
              next: null,
              effects: {
                OM: 2,
                PM: -1
              },
              outcome: "Missing documents were completed; applications were reviewed."
            },
            {
              id: "n2a_s2",
              label: "Accept the documents by email",
              next: null,
              effects: {
                OM: 1,
                AK: -1
              },
              outcome: "Documents were collected by email; filing became messy."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Student Affairs Chief",
          text: "If we reject them, appeals will start; but the handbook says an application with missing documents is invalid.",
          choices: [
            {
              id: "n2b_s1",
              label: "Follow the handbook and reject",
              next: null,
              effects: {
                OM: -2,
                AK: 1
              },
              outcome: "Incomplete applications were rejected; some applicants appealed."
            },
            {
              id: "n2b_s2",
              label: "Grant a one-time extension",
              next: null,
              effects: {
                OM: 2
              },
              outcome: "A one-time extension was granted; the handbook was clarified for next year."
            }
          ]
        }
      }
    },
    {
      id: "ro_oidb_3",
      type: "rol_olayi",
      role: "oidb",
      title: "Name Error Before the Diploma Ceremony",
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
          speaker: "Diploma Office Supervisor",
          text: "Director, twelve of the printed diplomas have a wrong name or department. Graduation is in two days.",
          choices: [
            {
              id: "n1_s1",
              label: "Ask the print shop for an urgent reprint",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Issue a temporary document at the ceremony and deliver the diploma later",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Print Shop Representative",
          text: "We can do a rush print, but it needs an extra fee and night overtime.",
          choices: [
            {
              id: "n2a_s1",
              label: "Approve the rush reprint",
              next: null,
              effects: {
                OM: 2,
                AI: 1
              },
              cashDelta: -1.5,
              outcome: "The diplomas were delivered error-free before the ceremony."
            },
            {
              id: "n2a_s2",
              label: "Reprint on the normal schedule",
              next: null,
              effects: {
                OM: -1
              },
              outcome: "The diplomas were delivered a week after the ceremony."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Graduate",
          text: "I will take photos with my family at the ceremony; holding a temporary document would be a little sad.",
          choices: [
            {
              id: "n2b_s1",
              label: "Prepare ceremonial diploma folders for the ceremony",
              next: null,
              effects: {
                OM: 1
              },
              cashDelta: -0.5,
              outcome: "Ceremonial folders were prepared; graduates got through the ceremony without trouble."
            },
            {
              id: "n2b_s2",
              label: "Proceed with the temporary document",
              next: null,
              effects: {
                OM: -2
              },
              outcome: "Graduates received temporary documents at the ceremony; complaints were posted on social media."
            }
          ]
        }
      }
    },
    {
      id: "ro_sks_2",
      type: "rol_olayi",
      role: "sks",
      title: "Sound Problem on the Spring Festival Stage",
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
          speaker: "Cultural Services Chief",
          text: "Director, the festival stage sound system is crackling during rehearsal. The rental company says there is no backup system; the concert is tonight.",
          choices: [
            {
              id: "n1_s1",
              label: "Rent an emergency backup system from another company",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Try to have a technician repair the current system",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Event Company Representative",
          text: "We can set up the backup system in two hours; the emergency setup fee is a bit high.",
          choices: [
            {
              id: "n2a_s1",
              label: "Rent the backup system",
              next: null,
              effects: {
                OM: 3
              },
              cashDelta: -2,
              outcome: "The concert went smoothly; students praised the sound quality."
            },
            {
              id: "n2a_s2",
              label: "Switch to a small acoustic stage program",
              next: null,
              effects: {
                OM: 1,
                MS: 1
              },
              outcome: "The program continued with acoustic performances; a warm atmosphere formed."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Technician",
          text: "I can replace the cable connection, but I cannot guarantee it. It may crackle again during the concert.",
          choices: [
            {
              id: "n2b_s1",
              label: "Try the repair and keep a backup plan ready",
              next: null,
              effects: {
                OM: 1
              },
              cashDelta: -0.5,
              outcome: "The sound system held up; there were small dropouts."
            },
            {
              id: "n2b_s2",
              label: "Trust the repair",
              next: null,
              effects: {
                OM: -2
              },
              outcome: "Sound cut out mid-concert; students responded with whistles."
            }
          ]
        }
      }
    },
    {
      id: "ro_sks_3",
      type: "rol_olayi",
      role: "sks",
      title: "Appointment Queue for Counseling",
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
          speaker: "Counselor",
          text: "Director, as exam season approaches, 90 students are waiting for appointments. The earliest slot is three weeks out.",
          choices: [
            {
              id: "n1_s1",
              label: "Open group support sessions",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Appoint a part-time counselor",
              next: "n2b"
            },
            {
              id: "n1_s3",
              label: "Route students to an online support line",
              next: "n2c"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Counselor",
          text: "Group sessions help a great deal with exam anxiety, but students who need individual support need a separate path.",
          choices: [
            {
              id: "n2a_s1",
              label: "Group sessions and a quota of urgent individual appointments",
              next: null,
              effects: {
                OM: 3,
                PM: 1
              },
              outcome: "Group sessions filled; an individual quota was reserved for urgent cases."
            },
            {
              id: "n2a_s2",
              label: "Group sessions only",
              next: null,
              effects: {
                OM: 1
              },
              outcome: "Group sessions were held; those waiting for individual support stayed in line."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Student Life Finance Officer",
          text: "A term budget is needed for a part-time counselor.",
          choices: [
            {
              id: "n2b_s1",
              label: "Appoint a part-time counselor",
              next: null,
              effects: {
                OM: 3
              },
              cashDelta: -3,
              outcome: "The wait dropped to one week."
            },
            {
              id: "n2b_s2",
              label: "Do not allocate budget",
              next: null,
              effects: {
                OM: -2
              },
              outcome: "The queue grew; students said they could not get support."
            }
          ]
        },
        n2c: {
          id: "n2c",
          speaker: "Counselor",
          text: "The online line works for some students, but those who want to meet in person may be disappointed.",
          choices: [
            {
              id: "n2c_s1",
              label: "Use the online line as extra support",
              next: null,
              effects: {
                OM: 2
              },
              cashDelta: -1,
              outcome: "The online line eased the queue."
            },
            {
              id: "n2c_s2",
              label: "Make the hotline the only option",
              next: null,
              effects: {
                OM: -1
              },
              outcome: "Students waiting for in-person support were left dissatisfied."
            }
          ]
        }
      }
    },
    {
      id: "ro_yapi_2",
      type: "rol_olayi",
      role: "yapi",
      title: "Students Trapped in the Elevator",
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
          speaker: "Technical Services Chief",
          text: "Director, four students were trapped in the library elevator; crews got them out, and no one was hurt. But the elevator has broken down for the third time this year.",
          choices: [
            {
              id: "n1_s1",
              label: "Recommend a full elevator replacement",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Change the maintenance contractor and inspect closely",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Facilities Engineer",
          text: "Replacement takes two months and a large budget. Access to the library's upper floors will be harder during that time.",
          choices: [
            {
              id: "n2a_s1",
              label: "Start the replacement",
              next: null,
              effects: {
                OM: 2,
                PM: 1,
                AK: 1
              },
              cashDelta: -6,
              outcome: "The elevator was replaced; the breakdowns ended."
            },
            {
              id: "n2a_s2",
              label: "Leave the replacement until the next budget cycle",
              next: null,
              effects: {
                OM: -1
              },
              outcome: "The replacement was postponed; students kept using the stairs."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Maintenance Contractor Representative",
          text: "The breakdowns come from old spare parts. If the parts are replaced, the problem will ease.",
          choices: [
            {
              id: "n2b_s1",
              label: "Replace parts and inspect monthly",
              next: null,
              effects: {
                OM: 1
              },
              cashDelta: -2,
              outcome: "The parts were replaced; breakdowns became less frequent."
            },
            {
              id: "n2b_s2",
              label: "Change the contractor",
              next: null,
              effects: {
                PM: -1
              },
              cashDelta: -1,
              outcome: "A new contractor arrived; the first month brought adjustment problems."
            }
          ]
        }
      }
    },
    {
      id: "ro_yapi_3",
      type: "rol_olayi",
      role: "yapi",
      title: "Dark Walkway in Campus Lighting",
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
          speaker: "Security Chief",
          text: "Director, six light poles on the walkway between the dormitories and the library are out. Students returning from evening study find the path dark.",
          choices: [
            {
              id: "n1_s1",
              label: "Repair the poles immediately",
              next: "n2a"
            },
            {
              id: "n1_s2",
              label: "Switch to new solar lighting",
              next: "n2b"
            }
          ]
        },
        n2a: {
          id: "n2a",
          speaker: "Electrical Technician",
          text: "The pole cables are worn; a repair would be temporary and may fail again in winter rain.",
          choices: [
            {
              id: "n2a_s1",
              label: "Repair them and check the cables before winter",
              next: null,
              effects: {
                OM: 2
              },
              cashDelta: -1.5,
              outcome: "The path was lit again; a winter check was planned."
            },
            {
              id: "n2a_s2",
              label: "Replace only the bulbs",
              next: null,
              effects: {
                OM: 1
              },
              outcome: "The bulbs were replaced; two weeks later three poles went dark again."
            }
          ]
        },
        n2b: {
          id: "n2b",
          speaker: "Energy Management Officer",
          text: "Solar poles cost more up front, but they cut the electricity bill and have a lower failure risk.",
          choices: [
            {
              id: "n2b_s1",
              label: "Switch to solar-powered poles",
              next: null,
              effects: {
                OM: 3,
                AI: 1,
                MS: 1
              },
              cashDelta: -4,
              outcome: "The walkway was lit with solar-powered poles."
            },
            {
              id: "n2b_s2",
              label: "Install temporary lighting for now",
              next: null,
              effects: {
                OM: 1
              },
              cashDelta: -0.5,
              outcome: "Temporary floodlights were installed; a lasting fix was still awaited."
            }
          ]
        }
      }
    },
    {
      id: "buyuk_deprem_tatbikati",
      type: "buyuk_olay",
      title: "Earthquake Drill and Assembly",
      season: "her_donem",
      kind: "denetim",
      category: "denetim",
      trigger: {
        chance: 0.2
      },
      description: "At the siren the campus empties; students and staff gather at the designated assembly areas, and the disaster-agency team sets up a tent.",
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
      title: "Teknofest and Science Festival Excitement",
      season: "bahar",
      kind: "kutlama",
      category: "kutlama",
      trigger: {
        season: "bahar",
        chance: 0.3
      },
      description: "Student teams return from the contest with awards; rocket models, unmanned vehicles, and project booths are displayed in the square.",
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
      title: "Heavy Rain and Flooding",
      season: "guz",
      kind: "hava",
      category: "hava",
      trigger: {
        season: "guz",
        chance: 0.25
      },
      description: "After a downpour, water pools on campus roads; students jump puddles to reach class, and crews clear the drains.",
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
      title: "Alumni Reunion: Rice Day",
      season: "yaz",
      kind: "kutlama",
      category: "kutlama",
      trigger: {
        season: "yaz",
        chance: 0.35
      },
      description: "On the traditional rice day, alumni return to campus; long tables, old photos, and a memory board are set out on the lawns.",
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
      title: "International Student and Culture Festival",
      season: "guz",
      kind: "etkinlik",
      category: "etkinlik",
      trigger: {
        season: "guz",
        kpiMin: {
          OM: 40
        }
      },
      description: "International students set up booths for their countries; world cuisine, folk dances, and language workshops fill the square.",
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
      title: "Finals Week: Library Open Overnight",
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
      description: "During finals week the library stays open all night; windows stay lit until morning, and Student Life serves soup at midnight.",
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
      title: "Energy Cost Shock",
      season: "guz",
      kind: "kriz",
      category: "kriz",
      trigger: {
        chance: 0.2,
        cashBelow: 30
      },
      description: "A sudden rise in energy prices lifts campus costs; heating hours are shortened in some buildings, and corridor lights are switched to sensors.",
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
      title: "Children's University Festival",
      season: "yaz",
      kind: "kutlama",
      category: "kutlama",
      trigger: {
        season: "yaz",
        afterEvent: "kk39",
        chance: 0.8
      },
      description: "In the summer break the campus fills with children; science workshops, robot shows, and a mini-cap ceremony take place in the courtyard.",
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
    name: "Newly Founded Campus",
    tagline: "Compact start, +25 extra cash, and room to grow quickly.",
    emoji: "\u{1F331}",
    cashBonus: 25,
    kpiBonus: { MS: 4 },
    upkeepMult: 0.96
  },
  tarihi: {
    id: "tarihi",
    name: "Historic Campus",
    tagline: "Glass clock tower, library, and courtyard ready; high Reputation (+12) and Accreditation (+10).",
    emoji: "\u{1F3DB}\uFE0F",
    cashBonus: 0,
    kpiBonus: { AI: 12, AK: 10 },
    upkeepMult: 1.08
  },
  denizKenari: {
    id: "denizKenari",
    name: "Seaside Campus",
    tagline: "Turquoise shoreline and high Student Satisfaction (+12) and Reputation (+6); the coastal row stays natural land.",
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
    name: "Project Line",
    emoji: "\u{1F52C}",
    roles: ["profesor", "strateji"],
    minRoles: 2,
    bonusText: "Research \xD71.25 \xB7 +15 KP"
  },
  {
    id: "akreditasyonHatti",
    name: "Accreditation Line",
    emoji: "\u{1F3C5}",
    roles: ["dekan", "bolum", "oidb"],
    minRoles: 2,
    bonusText: "Accreditation \xD71.30 (full with 3 roles) \xB7 +15 KP"
  },
  {
    id: "kampusYasamiHatti",
    name: "Campus Life Line",
    emoji: "\u{1F389}",
    roles: ["sks", "ogrenci", "yapi"],
    minRoles: 2,
    bonusText: "Satisfaction & Reputation \xD71.25 \xB7 +15 KP"
  },
  {
    id: "hizliYatirimHatti",
    name: "Fast Investment Line",
    emoji: "\u26A1",
    roles: ["rektor", "genelsekreter", "yapi"],
    minRoles: 2,
    bonusText: "Next construction \u22128% \xB7 PM +2 \xB7 +15 KP"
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
  rektor: ["Campus Steward", "Crisis Manager", "Global Rector"],
  dekan: ["Faculty Architect", "Quality Architect", "Academic Grove"],
  bolum: ["Balanced Planner", "Department Lead", "Curriculum Craft"],
  profesor: ["Research Pioneer", "Grant Magnet", "Science Laureate"],
  ogrenci: ["Student Voice", "Campus Friend", "Youth Lead"],
  genelsekreter: ["Process Craft", "Board Coordinator", "Institutional Memory"],
  oidb: ["Occupancy Strategist", "International Envoy", "Records Architect"],
  sks: ["Campus Friend", "Festival Spirit", "Life Architect"],
  strateji: ["Budget Guardian", "Crisis Manager", "Fiscal Strategist"],
  yapi: ["Green Campus", "Synergy Planner", "Campus Architect"]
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
  { level: 1, name: "Founding Age", newLots: [0, 9, 3, 5], newTypes: ["derslik", "kafe", "avlu"], upgrades: ["2 role slots"] },
  { level: 2, name: "Growth Age", newLots: [1, 10, 4], newTypes: ["kutuphane", "laboratuvar", "kule"], upgrades: ["3rd role slot", "Admin building card"] },
  { level: 3, name: "Campus Age", newLots: [6, 8], newTypes: ["yurt"], upgrades: ["4th role slot", "Effect multiplier increases"] },
  { level: 4, name: "Research Age", newLots: [2, 7], newTypes: ["spor"], upgrades: ["5th role slot"] },
  { level: 5, name: "Prestige Age", newLots: [11], newTypes: ["amfi"], upgrades: ["Entire island open", "Highest effect multiplier"] }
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
  derslik: "Classroom",
  laboratuvar: "Laboratory",
  kutuphane: "Library",
  yurt: "Dormitory",
  kafe: "Cafe / Dining Hall",
  kule: "Admin Building",
  avlu: "Courtyard / Plaza",
  amfi: "Amphitheater",
  spor: "Sports / Social Center"
};
function ageName(level) {
  return AGES.find((a) => a.level === level)?.name ?? "Founding Age";
}

// src/sim/Competition.ts
var SPRINT_MAX_TERMS = 10;
var YEARS4_MAX_TERMS = 8;
function maxTermsForMode(mode) {
  if (mode === "sprint") return SPRINT_MAX_TERMS;
  if (mode === "years4") return YEARS4_MAX_TERMS;
  return null;
}
var GHOST_STORAGE_KEY = "hu_ghost_best_v1";
var AI_RIVALS = [
  {
    id: "rakip_anadolu_teknik",
    name: "Anatolian Technical and Research University",
    shortName: "ATRU",
    profile: "devlet",
    personality: "Research Fortress",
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
    name: "Nova Venture University",
    shortName: "NVU",
    profile: "vakif",
    personality: "Fast Entrepreneur",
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
    name: "Aegean Coast University",
    shortName: "ACU",
    profile: "devlet",
    personality: "Student Friendly",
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
    name: "Vita Life Sciences University",
    shortName: "VLSU",
    profile: "vakif",
    personality: "Health & Life",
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
    name: "Taurus Regional Development University",
    shortName: "TRDU",
    profile: "devlet",
    personality: "Regional & Global",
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
  { id: "dengeli", title: "Balanced Campus", seedCode: "DENGELI-2026", seed: hashStringToSeed("DENGELI-2026"), scenario: "tarihi", profile: "devlet" },
  { id: "arastirma", title: "Research Push", seedCode: "ARGE-2026", seed: hashStringToSeed("ARGE-2026"), scenario: "yeniKurulan", profile: "devlet" },
  { id: "ogrenci", title: "Student-Friendly Coast", seedCode: "KIYI-2026", seed: hashStringToSeed("KIYI-2026"), scenario: "denizKenari", profile: "vakif" }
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
  if (tp >= 1320) return { tier: "platinum", label: "Platinum Senate", emoji: "\u{1F48E}" };
  if (tp >= 1160) return { tier: "gold", label: "Gold Campus", emoji: "\u{1F947}" };
  if (tp >= 960) return { tier: "silver", label: "Silver Faculty", emoji: "\u{1F948}" };
  if (tp >= 760) return { tier: "bronze", label: "Bronze Campus", emoji: "\u{1F949}" };
  return { tier: "none", label: "Participation", emoji: "\u{1F393}" };
}
function computeYears4Medal(tp) {
  if (tp >= 1050) return { tier: "platinum", label: "Platinum Senate", emoji: "\u{1F48E}" };
  if (tp >= 900) return { tier: "gold", label: "Gold Campus", emoji: "\u{1F947}" };
  if (tp >= 720) return { tier: "silver", label: "Silver Faculty", emoji: "\u{1F948}" };
  if (tp >= 520) return { tier: "bronze", label: "Bronze Campus", emoji: "\u{1F949}" };
  return { tier: "none", label: "Participation", emoji: "\u{1F393}" };
}
function computeModeMedal(tp, mode) {
  return mode === "years4" ? computeYears4Medal(tp) : computeSprintMedal(tp);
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
    challengerName: sanitizeLabel(payload.challengerName, "Player", 40),
    challengerUni: sanitizeLabel(payload.challengerUni, "Aegean Science University", 50),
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
      challengerName: sanitizeLabel(o.challengerName, "Rival", 40),
      challengerUni: sanitizeLabel(o.challengerUni, "Rival University", 50),
      targetTp,
      mode: "sprint",
      ...o.gv === 2 ? { gv: 2 } : {}
    };
  } catch {
    return null;
  }
}

// src/sim/SimulationEngine.ts
var GRID_MIN = -8;
var GRID_MAX = 7;
var ROLE_META = {
  rektor: { accent: "#2c5f8a", cameraTier: 1, shortLabel: "Rector", emoji: "\u{1F393}" },
  dekan: { accent: "#7b4b94", cameraTier: 2, shortLabel: "Dean", emoji: "\u{1F3DB}\uFE0F" },
  bolum: { accent: "#4a7c59", cameraTier: 2, shortLabel: "Dept. Head", emoji: "\u{1F4DA}" },
  profesor: { accent: "#b85d3b", cameraTier: 3, shortLabel: "Professor", emoji: "\u{1F52C}" },
  ogrenci: { accent: "#d97706", cameraTier: 3, shortLabel: "Student", emoji: "\u{1F392}" },
  genelsekreter: { accent: "#3b526b", cameraTier: 2, shortLabel: "Secretary", emoji: "\u{1F4CB}" },
  oidb: { accent: "#0f766e", cameraTier: 2, shortLabel: "Student Affairs", emoji: "\u{1F5C2}\uFE0F" },
  sks: { accent: "#c2415c", cameraTier: 2, shortLabel: "Student Life", emoji: "\u2615" },
  strateji: { accent: "#4d6b3c", cameraTier: 2, shortLabel: "Strategy", emoji: "\u{1F4CA}" },
  yapi: { accent: "#8c5a2b", cameraTier: 2, shortLabel: "Facilities", emoji: "\u{1F3D7}\uFE0F" }
};
var STORAGE_KEY = "hayalindeki_universite_save_v1";
var STORAGE_BACKUP_KEY = "hayalindeki_universite_save_v1_backup";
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
  playerName = CAMPUS_PLAYER_PLACEHOLDER;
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
  /** 3 = v3 starting budget. Missing on old replays and challenge links, which keep the previous cash. */
  ecoVersion = 3;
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
  swipeLastRole = null;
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
    this.universityName = pickForeignUniversityName();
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
    if (this.sessionOrigin === "champion") return { ok: false, message: "Champion preview is read-only." };
    if (!VALID_ROLE_IDS.has(roleId) || !VALID_CHARACTER_IDS.has(charId)) {
      return { ok: false, message: "Invalid character or role." };
    }
    const char = getCharacterById(charId);
    if (!char || char.roleId !== roleId) {
      return { ok: false, message: "This candidate cannot be assigned to this role." };
    }
    this.assignedCharacters[roleId] = char.id;
    this.recordAction({ term: this.state.tick, type: "assignChar", role: roleId, charId: char.id });
    const msg = `\u{1F464} ${ROLE_CONFIGS.find((r) => r.id === roleId)?.name ?? "New candidate"} candidate assigned.`;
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
    if (!VALID_ROLE_IDS.has(roleId)) return { ok: false, message: "Invalid role." };
    const idx = this.activeRoleSlots.indexOf(roleId);
    if (idx !== -1) {
      if (this.activeRoleSlots.length <= 1) {
        return { ok: false, message: "The squad must keep at least 1 active role." };
      }
      this.activeRoleSlots.splice(idx, 1);
      delete this.roleAP[roleId];
      if (this.state.activeRole === roleId) {
        this.state.activeRole = this.activeRoleSlots[0];
      }
      this.saveToLocalStorage();
      this.onStateChange?.();
      return { ok: true, message: `${ROLE_META[roleId].shortLabel} left the active squad (switched to autonomous mode).` };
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
      return { ok: true, message: `${ROLE_META[roleId].shortLabel} joined the squad in place of ${ROLE_META[removed].shortLabel} (AP left: ${remainingAp}/2).` };
    }
    this.activeRoleSlots.push(roleId);
    this.roleAP[roleId] = remainingAp;
    this.state.activeRole = roleId;
    this.saveToLocalStorage();
    this.onStateChange?.();
    return { ok: true, message: `${ROLE_META[roleId].shortLabel} joined the active squad (${this.activeRoleSlots.length}/${maxSlots}, AP: ${remainingAp}/2).` };
  }
  getSeason(tick = this.state.tick) {
    const order = ["guz", "bahar", "yaz"];
    return order[(tick - 1) % 3];
  }
  getSeasonLabel(season = this.getSeason()) {
    return season === "guz" ? "Fall" : season === "bahar" ? "Spring" : "Summer";
  }
  getRoleConfig(roleId = this.state.activeRole) {
    return ROLE_CONFIGS.find((r) => r.id === roleId) ?? ROLE_CONFIGS[0];
  }
  createInitialState(profile) {
    const p = TERM_BALANCE.profiles[profile];
    const pop = STARTING_POPULATION[profile];
    const v3Start = this.ecoVersion >= 3;
    const faculty = v3Start ? pop.v3Faculty : pop.startFaculty;
    return {
      version: 1,
      profile,
      tick: 1,
      year: 1,
      level: 1,
      activeRole: "rektor",
      quota: pop.startQuota,
      enrolled: v3Start ? pop.v3Enrolled : Math.round(pop.startQuota * pop.enrolledRatio),
      faculty,
      adminStaff: Math.round(faculty * pop.adminRatio),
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
      log: [{ tick: 1, text: "A new academic year has begun. Your campus is waiting for its students!" }]
    };
  }
  startNewCampus(opts) {
    this.growthLegacy = Boolean(opts.legacyGrowth);
    this.legacyStarterForReplay = Boolean(opts.legacyGrowth);
    this.ecoVersion = opts.legacyEco ? 2 : 3;
    this.persistEnabled = true;
    this.playerName = safeStr(opts.playerName, CAMPUS_PLAYER_PLACEHOLDER, 40);
    this.scenario = Object.prototype.hasOwnProperty.call(SCENARIO_DEFS, opts.scenario) ? opts.scenario : "tarihi";
    this.mode = opts.mode === "sprint" ? "sprint" : opts.mode === "years4" ? "years4" : "free";
    this.seed = typeof opts.seed === "number" && Number.isFinite(opts.seed) && opts.seed > 0 ? opts.seed >>> 0 : getDailySprintSeed();
    this.rng = new SeededRng(this.seed);
    this.uidCounter = 1;
    this.sprintFinished = false;
    this.activeChallenge = opts.challenge ?? null;
    this.sessionOrigin = opts.sessionOrigin ?? (this.activeChallenge ? "challenge" : "own");
    if (this.sessionOrigin !== "shared") this.eventRulesVersion = EVENT_RULES_V2;
    this.resetWithProfile(opts.profile, opts.universityName ? safeStr(opts.universityName, pickForeignUniversityName(), 64) : void 0);
  }
  resetWithProfile(profile, customName) {
    this.universityName = customName ?? pickForeignUniversityName();
    this.state = this.createInitialState(profile);
    const sc = SCENARIO_DEFS[this.scenario];
    this.state.cash = Math.round((this.state.cash + sc.cashBonus) * 10) / 10;
    if (this.ecoVersion >= 3) {
      this.state.cash = Math.round((this.state.cash + (profile === "vakif" ? 35 : 50)) * 10) / 10;
    }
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
    this.swipeLastRole = null;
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
  /** Budget guard floors (MB): buildings never push cash below 0; paid role actions may use a small -10 overdraft. */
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
    const f = (n) => (Math.round(n * 10) / 10).toLocaleString("en-US");
    return "Insufficient budget! Needed: " + f(cost) + ", Cash: " + f(this.state.cash) + " \u2014 Advance the term to collect income or use a budget action.";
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
        return { ok: false, reason: "Outside island bounds" };
      }
      if (SCENARIO_DEFS[this.scenario].coastalRowBlocked && cz >= GRID_MAX) {
        return { ok: false, reason: "Buildings cannot be placed on the shoreline" };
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
        return { ok: false, reason: "This space is occupied" };
      }
    }
    if (!this.growthLegacy) {
      if (!this.isBuildingTypeUnlocked(type)) {
        return { ok: false, reason: `\u{1F512} ${TYPE_TR[type]} unlocks at Age ${unlockAgeOfType(type)} (${ageName(unlockAgeOfType(type))}).` };
      }
      const unlocked = this.getUnlockedLots();
      for (const [cx, cz] of cells) {
        const lot = lotIdAtCell(cx, cz);
        if (lot === null || !unlocked.has(lot)) {
          return { ok: false, reason: lot === null ? "Outside island bounds" : `\u{1F512} This land is not open yet (Age ${unlockAgeOfLot(lot)}: ${ageName(unlockAgeOfLot(lot))}).` };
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
    return "\u{1F512} This land is not open yet. It unlocks at Age " + ua + " (" + ageName(ua) + ").";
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
      { label: "Students", have: this.state.enrolled, need: req.students },
      { label: "Prestige (Reputation)", have: this.state.kpis.AI, need: req.prestige },
      { label: "Buildings", have: this.buildings.length, need: req.buildings },
      { label: "KPI average", have: Math.round(avg), need: req.avgKpi }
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
      this.addLog(`\u{1F3DB}\uFE0F Age ${this.age} \xB7 ${def.name}: a new age has begun.`);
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
    if (this.sessionOrigin === "champion") return { ok: false, reason: "Champion preview is read-only." };
    if (this.bankrupt) return { ok: false, reason: "New buildings cannot be placed during fiscal receivership \u2014 restore cash with the \u{1F6DF} Emergency Grant on the red banner." };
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
      rng: this.eventRng,
      lastRole: this.swipeLastRole
    });
    this.swipeRecent.push(card.id);
    if (this.swipeRecent.length > 24) this.swipeRecent.shift();
    this.swipeLastCategory = card.category;
    this.swipeLastCategories.push(card.category);
    if (this.swipeLastCategories.length > 4) this.swipeLastCategories.shift();
    this.swipeLastRole = swipeCardRole(card);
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
    if (this.swipeLastRole && this.state.cash >= 12) {
      const rotated = pool.filter((c) => swipeCardRole(c) !== this.swipeLastRole);
      if (rotated.length > 0) pool = rotated;
    }
    if (pool.length === 0) pool = this.growthDeck().filter((c) => !c.rescue);
    return pool[Math.floor(Math.random() * pool.length)];
  }
  /** Applies a swipe choice: KPI/cash deltas, optional auto-build, counters, and advances the term every 3 cards. */
  applySwipeDecision(card, dir) {
    if (this.sessionOrigin === "champion" || this.sessionOrigin === "shared" && !this.replayingSwipe) {
      return { ok: false, summary: "Cards cannot be played on a preview campus.", built: null, termAdvanced: false };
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
      buildFailed = "\u{1F512} " + TYPE_TR[choice.buildId] + " unlocks at Age " + ua + " (" + ageName(ua) + "); the building was not placed";
    } else if (choice.buildId) {
      const tile = this.findBestAutoBuildTile(choice.buildId);
      if (tile) {
        const res = this.placeBuilding(choice.buildId, tile.x, tile.z, tile.rotation);
        if (res.ok) {
          built = choice.buildId;
          parts.push("\u{1F3D7}\uFE0F " + (built === "kule" ? "Rectorate (Admin Building)" : BUILDING_DEFS[built].name) + " built");
          parts.push("-" + BUILDING_DEFS[built].cost);
        } else {
          buildFailed = res.reason;
        }
      } else {
        buildFailed = "No suitable empty space on campus";
      }
      if (!built && buildFailed) parts.push("\u26A0\uFE0F " + buildFailed);
    }
    const cashDelta = e.budget ?? 0;
    if (cashDelta !== 0) {
      this.state.cash = Math.round((this.state.cash + cashDelta) * 10) / 10;
      parts.push((cashDelta > 0 ? "+" : "") + cashDelta);
    }
    const applyKpi = (key, v, label) => {
      if (!v) return;
      this.state.kpis[key] = Math.round(clamp(this.state.kpis[key] + v, 0, 100));
      parts.push((v > 0 ? "+" : "") + v + " " + label);
    };
    applyKpi("AK", e.academic, "Academic");
    applyKpi("OM", e.satisfaction, "Satisfaction");
    applyKpi("AI", e.reputation, "Reputation");
    applyKpi("AC", e.research, "Research");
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
      this.addLog("Fiscal receivership: the university crossed the bankruptcy threshold. New investments are restricted; recovery needs fiscal discipline.");
      this.onToast?.("\u26A0\uFE0F Fiscal receivership / Bankruptcy: cash is deeply negative. Investments are restricted.", "warn");
      this.onVisualEvent?.({ kind: "crisis", label: "Fiscal receivership" });
    } else if (this.bankrupt && this.state.cash >= 0) {
      this.bankrupt = false;
      this.deepDeficitTerms = 0;
      this.addLog("Fiscal receivership lifted: cash is positive again.");
      this.onToast?.("\u2705 Fiscal receivership lifted: cash is positive again.", "success");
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
    if (this.ecoVersion >= 3 && !isSevereCrowd) {
      const loadNow = this.state.enrolled / effectiveCap;
      const ratioNow = this.state.enrolled / Math.max(1, this.state.faculty);
      const overcrowded = loadNow > 1.15 || ratioNow > TERM_BALANCE.ratioCrisis;
      if (!overcrowded) {
        const target = Math.min(this.state.quota, effectiveCap * 1.05);
        const gap = target - this.state.enrolled;
        if (gap > 0) this.state.enrolled += Math.round(gap * V3_STUDENT_GROWTH);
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
    const termCap = maxTermsForMode(this.mode);
    if (termCap && !this.sprintFinished && this.state.tick > termCap) {
      this.sprintFinished = true;
      const medal = computeModeMedal(this.scoreBreakdown.totalScore, this.mode);
      const finalRank = playerEntry?.rank ?? 1;
      const label = this.mode === "years4" ? "4-year program" : "10-term Sprint";
      this.addLog(`\u{1F3C1} ${label} complete. Final: ${this.scoreBreakdown.totalScore} TP (${medal.emoji} ${medal.label}, #${finalRank}/${board.length}).`);
      this.pendingSprintFinish = { medal: medal.tier, rank: finalRank };
    }
    this.addLog(`Year ${this.state.year} ${this.getSeasonLabel(newSeason)} term began (Net: ${fin.net >= 0 ? "+" : ""}${fin.net}).`);
    if (newSeason === "bahar" && this.state.activeSynergies["senlikAmfisi"]) {
      this.onVisualEvent?.({ kind: "festival", label: "Spring Festival has begun!" });
    } else if (newSeason === "yaz") {
      this.onVisualEvent?.({ kind: "graduation", label: "Graduation Ceremony \u2014 Cap Toss!" });
    } else {
      this.onVisualEvent?.({ kind: "bell", label: "The new-term class bell rang" });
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
      const tp = this.scoreBreakdown.totalScore;
      queueMicrotask(() => this.onSprintFinish?.(tp, fin2.medal, fin2.rank));
    }
    this.saveToLocalStorage();
    this.onStateChange?.();
  }
  getEmergencyRescueCooldown() {
    return Math.max(0, this.emergencyRescueCooldownUntil - this.state.tick);
  }
  /** YÖK / Mütevelli emergency rescue package: +50 (at least back to +5), clears Mali Kayyum, MS -8 / AI -5, 4-term cooldown. */
  requestEmergencyRescue() {
    if (this.sessionOrigin === "champion") return { ok: false, message: "Champion preview is read-only." };
    if (!this.bankrupt) return { ok: false, message: "The emergency grant is available only during fiscal receivership." };
    const cd = this.getEmergencyRescueCooldown();
    if (cd > 0) return { ok: false, message: "The emergency grant can be used again in " + cd + " terms." };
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
    const msg = "\u{1F6DF} Emergency grant received (+" + granted.toLocaleString("en-US") + "). Fiscal receivership lifted; MS -8, AI -5. Keep recovering with next term's income.";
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
        squadNotice = `\u2705 ${cfg.name} joined the squad.`;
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
        squadNotice = `\u{1F504} ${cfg.name} joined the squad.`;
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
    if (this.sessionOrigin === "champion") return { ok: false, message: "Champion preview is read-only." };
    const role = this.getRoleConfig();
    const action = role.actions.find((a) => a.id === actionId);
    if (!action) return { ok: false, message: "Action not found" };
    const key = `${role.id}:${action.id}`;
    const readyAt = this.roleActionCooldowns[key] ?? 0;
    if (this.state.tick < readyAt) {
      return { ok: false, message: `This action is ready again in ${readyAt - this.state.tick} terms.` };
    }
    if (!this.isRoleInSquad(role.id)) {
      return { ok: false, message: `${role.name} is not in the active squad. Add them to a slot with "Add to Squad" first.` };
    }
    const apLeft = this.getRoleAP(role.id);
    if (apLeft <= 0) {
      return { ok: false, message: `${role.name} has used all Action Points this term (2/2 AP).` };
    }
    if (this.isActionLockedByOvercrowding(role.id, action.id)) {
      const ratio = (this.state.enrolled / Math.max(1, this.state.faculty)).toFixed(1);
      return {
        ok: false,
        message: `\u26A0\uFE0F Overcrowding lock (${ratio}:1 > 35:1)! Quota and enrollment actions are locked; increase faculty first.`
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
    let msg = `${role.name}: ${action.label} applied.`;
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
          msg = "Annual budget approved (MS +4, PM +1).";
        } else if (action.id === "kadro") {
          this.state.faculty += 6;
          this.state.adminStaff = Math.round(this.state.faculty * 0.55);
          addCash(-4);
          addKpi("AK", 3);
          msg = "New faculty posts allocated (+6 Faculty, -4, AK +3).";
        } else if (action.id === "oncelik") {
          addKpi("AI", 4);
          addKpi("AC", 2);
          addCash(-2);
          msg = "Strategic priority package announced (AI +4, AC +2, -2).";
        } else {
          addCash(12);
          addKpi("PM", -2);
          addKpi("OM", -1);
          msg = "Emergency crisis package opened (+12, PM -2, OM -1).";
        }
        break;
      case "dekan":
        if (action.id === "pay") {
          addCash(-3);
          addKpi("PM", 4);
          addKpi("AK", 2);
          msg = "Faculty budget share distributed to departments (-3, PM +4, AK +2).";
        } else if (action.id === "akred") {
          addCash(-2.5);
          addKpi("AK", 5);
          addKpi("AI", 2);
          msg = "Program accreditation application submitted (-2.5, AK +5, AI +2).";
        } else if (action.id === "kadroTalep") {
          this.state.faculty += 3;
          this.state.adminStaff = Math.round(this.state.faculty * 0.55);
          addCash(-2);
          addKpi("AK", 2);
          addKpi("OM", 1);
          msg = "Teaching-staff request fulfilled (+3 Faculty, -2, AK +2, OM +1).";
        } else {
          addCash(1.5);
          addKpi("AI", 3);
          addKpi("AC", 2);
          msg = `Dean's office: ${action.label} (AI +3, AC +2, +1.5).`;
        }
        break;
      case "bolum":
        if (action.id === "yuk") {
          addKpi("PM", 4);
          addKpi("AK", 1);
          msg = "Teaching load balanced (PM +4, AK +1).";
        } else if (action.id === "kont") {
          this.state.quota += 120;
          addKpi("MS", 2);
          addKpi("OM", -1);
          msg = "Department quota proposal submitted (+120 Quota, MS +2, OM -1).";
        } else {
          addKpi("AK", 3);
          addKpi("AC", 2);
          addCash(-1);
          msg = `Department initiative: ${action.label} (AK +3, AC +2, -1).`;
        }
        break;
      case "profesor":
        if (action.id === "bap") {
          addCash(3);
          addKpi("AC", 3);
          msg = "Internal research project accepted (+3.0, AC +3).";
        } else if (action.id === "tubitak") {
          addCash(5.5);
          addKpi("AC", 5);
          addKpi("AI", 2);
          addKpi("PM", -1);
          msg = "National / EU externally funded project won (+5.5, AC +5, AI +2, PM -1).";
        } else {
          addKpi("AI", 4);
          addKpi("AK", 2);
          msg = "Quality paper published in a Q1 journal (AI +4, AK +2).";
        }
        break;
      case "ogrenci":
        if (action.id === "talep") {
          addKpi("OM", 4);
          addKpi("PM", -1);
          msg = "Student request agenda taken to the Senate (OM +4, PM -1).";
        } else if (action.id === "kulup") {
          addCash(-1.5);
          addKpi("OM", 5);
          addKpi("AI", 1);
          msg = "Club and campus event held (OM +5, AI +1, -1.5).";
        } else {
          addKpi("AK", 3);
          addKpi("OM", 2);
          msg = "Student feedback survey reported (AK +3, OM +2).";
        }
        break;
      case "genelsekreter":
        if (action.id === "idari") {
          addKpi("PM", 4);
          addCash(-1);
          msg = "Administrative staff rebalanced across units (PM +4, -1).";
        } else if (action.id === "gundem") {
          addKpi("AK", 2);
          addKpi("AI", 2);
          msg = "Board agenda put into effect quickly (AK +2, AI +2).";
        } else {
          addCash(3.5);
          addKpi("MS", 3);
          msg = "Procurement and tender processes optimized (+3.5, MS +3).";
        }
        break;
      case "oidb":
        if (action.id === "doluluk") {
          this.state.enrolled += 110;
          addKpi("MS", 2);
          msg = "Quota occupancy campaign completed (+110 Students, MS +2).";
        } else if (action.id === "takvim") {
          addKpi("OM", 3);
          addKpi("PM", 2);
          msg = "Academic calendar arranged to suit students and faculty (OM +3, PM +2).";
        } else {
          this.state.enrolled += 60;
          addKpi("AI", 3);
          addCash(2);
          msg = "International student enrollment increased (+60 Students, AI +3, +2.0).";
        }
        break;
      case "sks":
        if (action.id === "yemek") {
          addCash(-2);
          addKpi("OM", 5);
          msg = "Dining hall and dorm quality improved (-2.0, OM +5).";
        } else if (action.id === "burs") {
          addCash(-3);
          addKpi("OM", 4);
          addKpi("AI", 2);
          msg = "Need-based and merit scholarships distributed (-3.0, OM +4, AI +2).";
        } else {
          addCash(-2.5);
          addKpi("OM", 5);
          addKpi("PM", 2);
          this.onVisualEvent?.({ kind: "festival", label: "Student Life Campus Festival!" });
          msg = "Student Life festival and sports event held (-2.5, OM +5, PM +2).";
        }
        break;
      case "strateji":
        if (action.id === "rapor") {
          addKpi("MS", 4);
          addKpi("AK", 1);
          msg = "Budget execution report and transparency summary published (MS +4, AK +1).";
        } else if (action.id === "aktarim") {
          addCash(6);
          addKpi("MS", 3);
          addKpi("PM", -1);
          msg = "Budget transfer and savings completed (+6.0, MS +3, PM -1).";
        } else {
          addCash(2.5);
          addKpi("MS", 3);
          msg = "Investment eligibility review prevented unnecessary spending (+2.5, MS +3).";
        }
        break;
      case "yapi":
        if (action.id === "insaat") {
          addKpi("OM", 3);
          addCash(-1.5);
          msg = "Campus infrastructure upgrade accelerated (-1.5, OM +3).";
        } else if (action.id === "bakim") {
          addCash(-2);
          addKpi("OM", 3);
          addKpi("PM", 3);
          msg = "Campus maintenance program completed (-2.0, OM +3, PM +3).";
        } else {
          addCash(4);
          addKpi("MS", 4);
          addKpi("AI", 1);
          msg = "Energy-efficiency project reduced maintenance costs (+4.0, MS +4, AI +1).";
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
      msg += ` (Repeat dampening ${Math.round(repeatFactor * 100)}%)`;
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
      const lvlMsg = `\u2B06\uFE0F ${ROLE_META[roleId].shortLabel} reached Lv. ${prog.level}!`;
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
        const banner2 = `${combo.emoji} FULL COMBO (3/3): ${combo.name} (${combo.bonusText})`;
        this.addLog(banner2);
        return banner2;
      }
      for (const r of acted) {
        this.characterProgress[r].comboCount += 1;
        this.awardCharacterKp(r, 15);
      }
      this.onComboAudio?.(isFull ? 3 : 2);
      const banner = `${combo.emoji} Combo: ${combo.name} (${combo.bonusText})`;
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
    if (this.sessionOrigin === "champion") return "Champion preview is read-only.";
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
    if (this.sessionOrigin === "champion") return { outcome: "salt_okunur", text: "Champion preview is read-only." };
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
    this.addLog(`Senate (${result === "kabul" ? "accepted" : result === "ret" ? "rejected" : "postponed"}): ${agenda.title} \u2014 ${text}`);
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
    const outcome = choice.outcome ?? "Your decision was recorded.";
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
      const msg = `This ceremony can be held again in ${status.remainingTerms} terms (once per year).`;
      this.onToast?.(msg, "warn");
      return { ok: false, message: msg };
    }
    if (this.state.cash < status.cost) {
      const msg = `The ceremony needs at least ${status.cost} of budget.`;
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
      this.onVisualEvent?.({ kind: "graduation", label: "Graduation Ceremony \u2014 Cap Toss!" });
      const msg = "\u{1F393} Graduation ceremony has begun (-2.0, AI +2, OM +3)!";
      this.onToast?.(msg, "success");
      this.saveToLocalStorage();
      this.onStateChange?.();
      return { ok: true, message: msg };
    } else {
      this.state.kpis.OM = clamp(this.state.kpis.OM + 4, 0, 100);
      this.onVisualEvent?.({ kind: "festival", label: "Spring Festival!" });
      const msg = "\u{1F389} Spring Festival has begun (-2.5, OM +4)!";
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
        shortName: this.state.profile === "vakif" ? "Foundation" : "Public",
        profile: this.state.profile,
        personality: this.mode === "sprint" ? this.sprintFinished || this.state.tick > SPRINT_MAX_TERMS ? this.state.tick > SPRINT_MAX_TERMS ? `Sprint finished \xB7 Term ${this.state.tick}` : `Term ${SPRINT_MAX_TERMS}/${SPRINT_MAX_TERMS} (done)` : `10-term Sprint \xB7 T${this.state.tick}/${SPRINT_MAX_TERMS}` : this.mode === "years4" ? this.sprintFinished || this.state.tick > YEARS4_MAX_TERMS ? `4 years complete \xB7 Term ${Math.min(this.state.tick, YEARS4_MAX_TERMS)}/${YEARS4_MAX_TERMS}` : `4 years \xB7 Term ${this.state.tick}/${YEARS4_MAX_TERMS}` : "Free mode",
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
    if (stored) return { kpis: stored.kpis, sourceLabel: "Your Best Run" };
    return { kpis: getFallbackGhostKpis(this.state.tick), sourceLabel: "Reference Target" };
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
    if (this.sessionOrigin === "champion") return { correct: false, kpAwarded: 0, alreadyAnswered: false, explanation: "Champion preview is read-only." };
    const q = ENCYCLOPEDIA_QUIZ.find((item) => item.id === questionId);
    if (!q) {
      return { correct: false, kpAwarded: 0, alreadyAnswered: false, explanation: "Question not found." };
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
          this.onToast?.(`\u{1F333} Achievement Garden: "${m.name}" unlocked!`, "success");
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
      ...this.growthLegacy ? {} : { gv: 2 },
      ...this.ecoVersion >= 3 ? { eco: 3 } : {}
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
      this.onToast?.(`\u{1F3DB}\uFE0F Champion visit: previewing ${universityName}.`, "info");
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
      if (ok) this.onToast?.("\u{1F393} You are back on your own campus!", "success");
      return ok;
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const ok = this.applySavePayload(parsed);
        if (ok) this.onToast?.("\u{1F393} You are back on your own campus!", "success");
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
      ...this.ecoVersion >= 3 ? { eco: 3 } : {},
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
    this.universityName = safeStr(data.name, "Dream University", 64);
    this.buildCmdStack = [];
    this.ecoVersion = data.eco === 3 ? 3 : 2;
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
    this.mode = data.mode === "sprint" ? "sprint" : data.mode === "years4" ? "years4" : "free";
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
    const pendingCard = this.pendingSwipeCardId ? SWIPE_DECK.find((c) => c.id === this.pendingSwipeCardId) : void 0;
    this.swipeLastRole = pendingCard ? swipeCardRole(pendingCard) : null;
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
          legacyEco: true,
          sessionOrigin: "challenge"
        });
        this.onToast?.(`\u2694\uFE0F ${ch.challengerName} issued a challenge! Target: ${ch.targetTp} TP (10-term Sprint)`, "info");
        return true;
      } else {
        this.onToast?.("\u26A0\uFE0F Invalid challenge link ignored.", "warn");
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
            this.onToast?.("\u{1F517} Shared campus preview loaded (your save is preserved).", "info");
            return true;
          }
          this.sessionOrigin = "own";
        }
        this.onToast?.("\u26A0\uFE0F Invalid or broken share link ignored.", "warn");
      } catch {
        this.sessionOrigin = "own";
        this.onToast?.("\u26A0\uFE0F Share link exceeded the safety limit and was ignored.", "warn");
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
  /** Copy the current local campus aside before a new game overwrites it. */
  backupSavedCampus() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw && raw.length <= MAX_DECOMPRESSED_BYTES) localStorage.setItem(STORAGE_BACKUP_KEY, raw);
    } catch {
    }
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
    return { verified: false, computedTp: 0, computedTier: 1, computedKp: 0, computedTerm: 1, buildingCount: 0, checksum: "", reason: "Invalid replay bundle." };
  }
  if (bundle.actions.length > 500) {
    return { verified: false, computedTp: 0, computedTier: 1, computedKp: 0, computedTerm: 1, buildingCount: 0, checksum: "", reason: "Action log limit (500) exceeded." };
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
    legacyGrowth: !growth,
    legacyEco: bundle.eco !== 3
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
    reason: verified ? void 0 : `Computed TP (${computedTp}) does not match claimed TP (${bundle.claimedTp}).`
  };
}
export {
  computeReplayChecksum,
  verifyReplay
};
