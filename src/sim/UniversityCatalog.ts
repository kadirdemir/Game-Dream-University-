/**
 * Researched pool of 60 real foreign universities for automatic naming.
 * The assigned name is independent of the Public / Private type the player picks.
 * No logos or institutional colors are used.
 */
export interface ForeignUniversityName {
  name: string;
  shortName: string;
}

export const FOREIGN_UNIVERSITIES: readonly ForeignUniversityName[] = [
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
  { name: "University of São Paulo", shortName: "São Paulo" },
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
  { name: "University of Otago", shortName: "Otago" },
];

export const FOREIGN_UNIVERSITY_NAMES: readonly string[] = FOREIGN_UNIVERSITIES.map((u) => u.name);

export function pickForeignUniversityName(rng: () => number = Math.random): string {
  const i = Math.floor(rng() * FOREIGN_UNIVERSITIES.length) % FOREIGN_UNIVERSITIES.length;
  return FOREIGN_UNIVERSITIES[i]?.name ?? "University of Oxford";
}

/** Compact label for narrow HUD slots. Full name is kept in saves and the leaderboard. */
export function shortUniversityName(name: string): string {
  const found = FOREIGN_UNIVERSITIES.find((u) => u.name === name);
  if (found) return found.shortName;
  return name.length > 22 ? name.slice(0, 20).trimEnd() + "…" : name;
}

/** Placeholder stored where older builds kept a player name. Never shown in the UI. */
export const CAMPUS_PLAYER_PLACEHOLDER = "Campus";
