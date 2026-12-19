/**
 * Deterministic 32-bit PRNG (Mulberry32) + FNV-1a seed hashing.
 * Replaces Math.random() inside simulation logic so fixed-seed sprints
 * and #c= challenge links are 100% reproducible.
 */

export function hashStringToSeed(input: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0) || 1;
}

export function getDailySprintSeed(date = new Date()): number {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return hashStringToSeed(`HU-SPRINT-${y}-${m}-${d}`);
}

export function mulberry32Next(state: number): [number, number] {
  const nextState = (state + 0x6d2b79f5) | 0;
  let t = Math.imul(nextState ^ (nextState >>> 15), 1 | nextState);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  const value = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  return [nextState >>> 0, value];
}

export class SeededRng {
  public readonly seed: number;
  public state: number;

  constructor(seed: number, state?: number) {
    this.seed = (seed >>> 0) || 1;
    this.state = state !== undefined ? (state >>> 0) : this.seed;
  }

  public next(): number {
    const [ns, v] = mulberry32Next(this.state);
    this.state = ns;
    return v;
  }

  public nextInt(maxExclusive: number): number {
    if (maxExclusive <= 1) return 0;
    return Math.floor(this.next() * maxExclusive);
  }

  public nextSigned(): number {
    return this.next() * 2 - 1;
  }

  public pick<T>(arr: readonly T[]): T | undefined {
    if (arr.length === 0) return undefined;
    return arr[this.nextInt(arr.length)];
  }
}
