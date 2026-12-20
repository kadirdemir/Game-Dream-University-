// Kademe 3 Content — Aligned with /workspace/hayalindeki-universite/kademe2-3-content.json

export interface SimMoodEntry {
  id: string;
  moodTag: string;
  kinds: string[];
  statusText: string;
  lines: string[];
}

export interface GardenMilestone {
  id: string;
  name: string;
  category: "agac" | "bank" | "heykel" | "plaket" | "yapi" | "su_ogesi" | "anit";
  description: string;
  flavor: string;
  slotIndex: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export const SIM_FIRST_NAMES_F: readonly string[] = ["Emma","Olivia","Ava","Sophia","Mia","Amelia","Harper","Evelyn","Luna","Chloe","Nora","Aria","Lily","Zoe","Hannah","Layla","Stella","Ruby","Ivy","Clara","Elena","Maya","Sofia","Nina"];
export const SIM_FIRST_NAMES_M: readonly string[] = ["Liam","Noah","Oliver","Elijah","James","Lucas","Mason","Ethan","Leo","Owen","Henry","Jack","Daniel","Samuel","Benjamin","Adrian","Felix","Julian","Nathan","Caleb","Isaac","Adam","Ryan","Victor"];
export const SIM_LAST_NAMES: readonly string[] = ["Smith","Johnson","Williams","Brown","Jones","Garcia","Miller","Davis","Wilson","Anderson","Taylor","Thomas","Moore","Martin","Jackson","Lee","Perez","Thompson","White","Harris","Clark","Lewis","Walker","Hall","Allen","Young","King","Wright","Scott","Green"];
export const SIM_ACADEMIC_TITLES: readonly string[] = ["Faculty","Senior Faculty","Faculty Lead","Instructor","Teaching Fellow","Research Fellow","Research Associate"];
export const SIM_ADMIN_TITLES: readonly string[] = ["Office Director","Unit Manager","Supervisor","Specialist","Clerk","Systems Operator","Technician","Librarian","Secretary","Support Staff"];
export const SIM_UNITS: readonly string[] = ["Management Information Systems","Computer Engineering","Medicine","Law","Architecture","Economics","Psychology","Nursing","Business","International Relations","Student Affairs Office","Student Life Office","Facilities and Technical Office","Library and Documentation Office"];

export const SIM_MOOD_LINES: readonly SimMoodEntry[] = [
  {
    "id": "mood_notr_ogrenci",
    "moodTag": "notr",
    "kinds": [
      "ogrenci"
    ],
    "statusText": "Trying to make it to class",
    "lines": [
      "Hi! Three classes today, plus a club meeting.",
      "The cafeteria line is long again, but we'll manage.",
      "Once I turn in this assignment I can finally breathe."
    ]
  },
  {
    "id": "mood_notr_akademisyen",
    "moodTag": "notr",
    "kinds": [
      "akademisyen"
    ],
    "statusText": "Reviewing lecture notes",
    "lines": [
      "Hello, my office hours start in a moment.",
      "The reviewer reports just arrived. Let's see what they said.",
      "Students are especially curious this term."
    ]
  },
  {
    "id": "mood_notr_idari",
    "moodTag": "notr",
    "kinds": [
      "idari"
    ],
    "statusText": "Checking documents in the records system",
    "lines": [
      "How can I help? Which document are you looking for?",
      "The cover memo went for signature. It should be back soon.",
      "Incoming paperwork is unusually heavy today."
    ]
  },
  {
    "id": "mood_mutlu",
    "moodTag": "mutlu",
    "kinds": [
      "ogrenci",
      "akademisyen",
      "idari"
    ],
    "statusText": "In good spirits and happy with campus",
    "lines": [
      "Campus is genuinely improving this term!",
      "Leadership is listening to us, and I like that.",
      "I recommend this university to my friends."
    ]
  },
  {
    "id": "mood_yemekhane_memnun",
    "moodTag": "yemekhane_memnun",
    "kinds": [
      "ogrenci",
      "idari"
    ],
    "statusText": "Leaving the dining hall satisfied",
    "lines": [
      "Bean stew was on the menu today. Legendary!",
      "Portions got bigger. Everyone noticed.",
      "Topping up the dining card is no longer a hassle."
    ]
  },
  {
    "id": "mood_yemekhane_sikayet",
    "moodTag": "yemekhane_sikayet",
    "kinds": [
      "ogrenci"
    ],
    "statusText": "Complaining in the dining-hall line",
    "lines": [
      "Rice again? At least it could have been hot...",
      "The line reaches the door. I'm going to miss class.",
      "Is anyone going to do something about the dining hall?"
    ]
  },
  {
    "id": "mood_sinav_haftasi",
    "moodTag": "sinav_haftasi",
    "kinds": [
      "ogrenci"
    ],
    "statusText": "Exam week: looking for a seat in the library",
    "lines": [
      "There isn't a free table left in the library!",
      "Third coffee... and it's only day three.",
      "When finals end, I'm heading to the shore."
    ]
  },
  {
    "id": "mood_sinav_haftasi_akademik",
    "moodTag": "sinav_haftasi",
    "kinds": [
      "akademisyen"
    ],
    "statusText": "Grading exam papers",
    "lines": [
      "The papers never end, but some answers are excellent.",
      "I need to enter grades in the system. Tomorrow is the last day.",
      "The makeup list is already getting long."
    ]
  },
  {
    "id": "mood_butce_sikintisi_idari",
    "moodTag": "butce_sikintisi",
    "kinds": [
      "idari"
    ],
    "statusText": "Working through a budget constraint",
    "lines": [
      "We postponed the stationery order again.",
      "We cannot run a tender until the funds arrive.",
      "The savings notice is posted on the board."
    ]
  },
  {
    "id": "mood_butce_sikintisi_akademik",
    "moodTag": "butce_sikintisi",
    "kinds": [
      "akademisyen"
    ],
    "statusText": "Waiting on lab consumables",
    "lines": [
      "The consumables request has been waiting for two months.",
      "Conference support was cut this year.",
      "If the budget recovers, we will grow the project."
    ]
  },
  {
    "id": "mood_senlik",
    "moodTag": "senlik",
    "kinds": [
      "ogrenci",
      "akademisyen",
      "idari"
    ],
    "statusText": "Caught up in the spring festival",
    "lines": [
      "There's a concert tonight. I saved a spot in front of the stage!",
      "We're handing out bracelets at the club stand.",
      "Let's forget grades for one day!"
    ]
  },
  {
    "id": "mood_mezuniyet",
    "moodTag": "mezuniyet",
    "kinds": [
      "ogrenci"
    ],
    "statusText": "Getting ready for the ceremony in cap and gown",
    "lines": [
      "I can't believe four years went by!",
      "My mom is right up front to film the cap toss.",
      "I'm throwing my cap the highest!"
    ]
  }
];

export const GARDEN_MILESTONES: readonly GardenMilestone[] = [
  {
    "id": "bahce_bilgelik_cinari",
    "name": "Wisdom Plane Tree",
    "category": "agac",
    "description": "Unlocks when Research (AC) ≥ 58 or at least 2 role actions are completed.",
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
    "description": "Unlocks when Research (AC) ≥ 64 or a Laboratory is built on campus.",
    "flavor": "Unlocked if the 'Major TÜBİTAK / EU Grant Award' event occurred.",
    "slotIndex": 2
  },
  {
    "id": "bahce_akreditasyon_plaket_duvari",
    "name": "Accreditation Plaque Wall",
    "category": "plaket",
    "description": "Unlocks when Accreditation (AK) ≥ 60 or the Accreditation Line combo is triggered.",
    "flavor": "Unlocked if the 'YÖKAK Institutional Accreditation Review' card chose 'Evidence and improvement drive' and AK ≥ 70.",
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
    "description": "Unlocks when cash ≥ 115 or the university reaches Age 2.",
    "flavor": "Unlocked if the 'Alumni Donation Campaign' card chose 'Launch the campaign and grant naming rights'.",
    "slotIndex": 6
  },
  {
    "id": "bahce_odul_kuresi",
    "name": "Award Sphere",
    "category": "anit",
    "description": "Unlocks when Academic Reputation (AI) ≥ 70 and Research (AC) ≥ 65.",
    "flavor": "Unlocks when Academic Reputation ≥ 75 and Research ≥ 70.",
    "slotIndex": 7
  },
  {
    "id": "bahce_ogrenci_dostu_salincak",
    "name": "Student-Friendly Swing Corner",
    "category": "yapi",
    "description": "Unlocks when Student Satisfaction (OM) ≥ 65 or a Sports Center is built.",
    "flavor": "Unlocked if the 'Dining Hall and Dorm Satisfaction Crisis' card chose 'Renew the catering contract and increase portions'.",
    "slotIndex": 8
  },
  {
    "id": "bahce_erasmus_dunya_kuresi",
    "name": "World Friendship Globe",
    "category": "heykel",
    "description": "Unlocks when at least 3 Encyclopedia Quiz questions are solved or Reputation (AI) ≥ 62.",
    "flavor": "Unlocked if the 'Erasmus+ Bilateral Agreement Offer' card chose 'Sign all three agreements'.",
    "slotIndex": 9
  },
  {
    "id": "bahce_dayanisma_taslari",
    "name": "Solidarity Stones",
    "category": "anit",
    "description": "Unlocks when Fiscal Sustainability (MS) ≥ 65 and Staff Satisfaction (PM) ≥ 60.",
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

export const ENCYCLOPEDIA_QUIZ: readonly QuizQuestion[] = [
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
      "ÖSYM",
      "YÖKAK",
      "TÜBİTAK",
      "A civil-service exam board"
    ],
    "correctIndex": 1,
    "explanation": "YÖKAK (Turkish Higher Education Quality Council) evaluates university quality-assurance systems and institutional accreditation. ÖSYM runs national placement exams, and TÜBİTAK funds research."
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

export const QUIZ_KP_REWARD = 15;
