import * as THREE from "three";
import type { ProfileId } from "../data/schema";

/**
 * Runtime recolor of the shared AIDA campus.
 * Public/state universities keep the original terracotta-and-cream look.
 * Foundation/private universities reuse the same meshes: slate roofs, brighter cyan glass,
 * a slightly livelier dome and landscaping. No new assets and no extra draw calls.
 */

const VAKIF_MATTE: Record<string, string> = {
  dc6741: "3f4f63", // terracotta tile -> dark slate
  "358791": "35a3b0", // library roof windows
  "55bcc5": "3aa3c4", // AI-center dome
  "2b837f": "1f6f8b", // clock-tower roof
  ffb234: "e3b341", // tower sphere -> gold
  "72aa50": "5fae62", // lawn
  "388258": "2f7a4f", // shrubs
  c293d4: "b98bd6", // flowering trees
  edb3db: "e6aee0",
};

const VAKIF_GLASS: Record<string, string> = {
  "437189": "2f86a6",
  "358791": "35a3b0",
  "28708c": "2c88a0",
};

const LOT_MATTE = /^Lot_\d+_Matte(?:_Pad)?$/;
const LOT_GLASS = /^Lot_\d+_Glass$/;

function srgbByte(linear: number): number {
  const c = linear <= 0.0031308 ? 12.92 * linear : 1.055 * Math.pow(Math.max(linear, 0), 1 / 2.4) - 0.055;
  return Math.max(0, Math.min(255, Math.round(c * 255)));
}

function hexOf(r: number, g: number, b: number): string {
  return [r, g, b].map((n) => n.toString(16).padStart(2, "0")).join("");
}

function parseHex(hex: string): [number, number, number] {
  return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
}

function matchTarget(map: Record<string, string>, r: number, g: number, b: number): string | null {
  const key = hexOf(r, g, b);
  if (map[key]) return map[key];
  for (const [from, to] of Object.entries(map)) {
    const [tr, tg, tb] = parseHex(from);
    if (Math.abs(tr - r) <= 2 && Math.abs(tg - g) <= 2 && Math.abs(tb - b) <= 2) return to;
  }
  return null;
}

function ensureOriginal(geo: THREE.BufferGeometry): THREE.BufferAttribute | null {
  const color = geo.getAttribute("color") as THREE.BufferAttribute | undefined;
  if (!color) return null;
  if (!geo.userData.origColor) geo.userData.origColor = color.clone();
  return color;
}

function paintMesh(mesh: THREE.Mesh, map: Record<string, string> | null): void {
  const geo = mesh.geometry as THREE.BufferGeometry;
  const color = ensureOriginal(geo);
  if (!color) return;
  const orig = geo.userData.origColor as THREE.BufferAttribute;
  const tmp = new THREE.Color();
  for (let i = 0; i < color.count; i++) {
    const lr = orig.getX(i);
    const lg = orig.getY(i);
    const lb = orig.getZ(i);
    if (!map) {
      color.setXYZ(i, lr, lg, lb);
      continue;
    }
    const target = matchTarget(map, srgbByte(lr), srgbByte(lg), srgbByte(lb));
    if (!target) {
      color.setXYZ(i, lr, lg, lb);
      continue;
    }
    tmp.set("#" + target);
    color.setXYZ(i, tmp.r, tmp.g, tmp.b);
  }
  color.needsUpdate = true;
}

function visit(root: THREE.Object3D | null, profile: ProfileId): void {
  if (!root) return;
  const vakif = profile === "vakif";
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh) return;
    if (LOT_MATTE.test(mesh.name)) paintMesh(mesh, vakif ? VAKIF_MATTE : null);
    else if (LOT_GLASS.test(mesh.name)) paintMesh(mesh, vakif ? VAKIF_GLASS : null);
  });
}

/** Recolor lot meshes from `state.profile`. Failures leave the original AIDA look. */
export function applyUniversityStyle(
  campusRoot: THREE.Object3D | null,
  growthRoot: THREE.Object3D | null,
  profile: ProfileId,
): void {
  try {
    visit(campusRoot, profile);
    if (growthRoot && growthRoot !== campusRoot) visit(growthRoot, profile);
  } catch (err) {
    console.warn("University style recolor skipped", err);
  }
}
