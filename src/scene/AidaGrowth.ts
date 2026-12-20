import * as THREE from "three";
import { AIDA_LOTS } from "./AidaCampus";

/**
 * Visual growth layer for the AIDA campus.
 * Lot meshes contain both the lot pad (low geometry) and the building. For lots without a
 * building we draw only the pad (split out of the original geometry, same material), so the
 * empty plot keeps the AIDA style. Locked land is shown as muted, unclaimed ground.
 */

const PAD_MAX_Y = 0.3;

interface SplitLot {
  node: THREE.Object3D;
  padMeshes: THREE.Mesh[];
  originals: THREE.Mesh[];
  built: boolean;
  anim: number; // 0..1 reveal progress, 1 = done
  animating: boolean;
}

function splitPad(mesh: THREE.Mesh): THREE.BufferGeometry | null {
  const geo = mesh.geometry as THREE.BufferGeometry;
  const pos = geo.getAttribute("position");
  if (!pos) return null;
  const index = geo.getIndex();
  const triCount = index ? index.count / 3 : pos.count / 3;
  const keep: number[] = [];
  for (let t = 0; t < triCount; t++) {
    const ids = [0, 1, 2].map((k) => (index ? index.getX(t * 3 + k) : t * 3 + k));
    const maxY = Math.max(...ids.map((i) => pos.getY(i)));
    if (maxY <= PAD_MAX_Y) keep.push(...ids);
  }
  if (!keep.length) return null;
  const out = new THREE.BufferGeometry();
  for (const name of Object.keys(geo.attributes)) {
    const src = geo.getAttribute(name) as THREE.BufferAttribute;
    const n = src.itemSize;
    const arr = new Float32Array(keep.length * n);
    keep.forEach((vi, k) => {
      for (let c = 0; c < n; c++) arr[k * n + c] = src.getComponent(vi, c);
    });
    out.setAttribute(name, new THREE.BufferAttribute(arr, n));
  }
  out.computeBoundingSphere();
  return out;
}

function makePlotTexture(kind: "empty" | "locked"): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 208;
  const g = c.getContext("2d")!;
  g.clearRect(0, 0, 256, 208);
  if (kind === "empty") {
    g.fillStyle = "rgba(255, 250, 230, 0.10)";
    g.fillRect(0, 0, 256, 208);
    g.strokeStyle = "rgba(255, 255, 255, 0.95)";
    g.lineWidth = 7;
    g.setLineDash([20, 12]);
    g.strokeRect(12, 12, 232, 184);
  } else {
    // unclaimed land: muted, grey-olive wash
    g.fillStyle = "rgba(92, 96, 84, 0.42)";
    g.fillRect(0, 0, 256, 208);
    g.strokeStyle = "rgba(90, 96, 84, 0.35)";
    g.lineWidth = 4;
    g.setLineDash([10, 14]);
    g.strokeRect(10, 10, 236, 188);
    // small stake markers, like unclaimed land in strategy games
    g.fillStyle = "rgba(120, 96, 60, 0.55)";
    for (const [x, y] of [[28, 28], [228, 28], [28, 180], [228, 180]]) {
      g.beginPath(); g.arc(x, y, 6, 0, Math.PI * 2); g.fill();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export interface GrowthVisualInput {
  /** Lots whose AIDA building should be visible. */
  built: Set<number>;
  /** Lots inside the unlocked land. */
  unlocked: Set<number>;
  legacy: boolean;
}

export class AidaGrowthVisuals {
  private lots = new Map<number, SplitLot>();
  private overlays = new Map<number, THREE.Mesh>();
  private emptyTex = makePlotTexture("empty");
  private lockedTex = makePlotTexture("locked");
  private ready = false;
  private lastKey = "";
  public onReveal?: (lotId: number) => void;

  constructor(private readonly root: THREE.Object3D) {}

  public prepare(campusRoot: THREE.Object3D): void {
    if (this.ready) return;
    for (const lot of AIDA_LOTS) {
      const node = campusRoot.getObjectByName("Lot_" + String(lot.id).padStart(2, "0"));
      if (!node) continue;
      const originals: THREE.Mesh[] = [];
      const padMeshes: THREE.Mesh[] = [];
      node.children.slice().forEach((ch) => {
        const m = ch as THREE.Mesh;
        if (!m.isMesh) return;
        originals.push(m);
        if (!m.name.endsWith("_Matte")) return;
        const padGeo = splitPad(m);
        if (!padGeo) return;
        const pad = new THREE.Mesh(padGeo, m.material);
        pad.name = m.name + "_Pad";
        pad.position.copy(m.position);
        pad.rotation.copy(m.rotation);
        pad.scale.copy(m.scale);
        pad.receiveShadow = true;
        pad.castShadow = false;
        pad.visible = false;
        node.add(pad);
        padMeshes.push(pad);
      });
      this.lots.set(lot.id, { node, padMeshes, originals, built: true, anim: 1, animating: false });
      const ov = new THREE.Mesh(
        new THREE.PlaneGeometry(10.6, 8.6),
        new THREE.MeshBasicMaterial({ map: this.emptyTex, transparent: true, depthWrite: false }),
      );
      ov.rotation.x = -Math.PI / 2;
      ov.position.set(lot.xz[0], 0.34, lot.xz[1] + 0.35);
      ov.renderOrder = 2;
      ov.userData.lotId = lot.id;
      ov.visible = false;
      ov.name = "LotOverlay_" + lot.id;
      this.root.add(ov);
      this.overlays.set(lot.id, ov);
    }
    this.ready = true;
  }

  public get isReady(): boolean {
    return this.ready;
  }

  public apply(input: GrowthVisualInput, animate: boolean): void {
    if (!this.ready) return;
    const key = JSON.stringify([[...input.built].sort((a, b) => a - b), [...input.unlocked].sort((a, b) => a - b), input.legacy]);
    if (key === this.lastKey) return;
    this.lastKey = key;
    for (const lot of AIDA_LOTS) {
      const s = this.lots.get(lot.id);
      if (!s) continue;
      const built = input.built.has(lot.id);
      const unlocked = input.legacy || input.unlocked.has(lot.id);
      if (built && !s.built && animate) {
        s.animating = true;
        s.anim = 0;
        s.node.scale.set(1, 0.02, 1);
        this.onReveal?.(lot.id);
      }
      if (!built || !animate) {
        s.animating = false;
        s.anim = 1;
        s.node.scale.set(1, 1, 1);
      }
      s.built = built;
      for (const m of s.originals) m.visible = built;
      for (const m of s.padMeshes) m.visible = !built && unlocked;
      const ov = this.overlays.get(lot.id);
      if (ov) {
        const mat = ov.material as THREE.MeshBasicMaterial;
        if (built) ov.visible = false;
        else if (!unlocked) {
          ov.visible = false; // unclaimed land is clipped away (sea), no overlay needed
        } else if (unlocked) {
          ov.visible = true;
          mat.map = this.emptyTex;
          mat.opacity = 1;
        } else {
          ov.visible = true;
          mat.map = this.lockedTex;
          mat.opacity = 1;
        }
        mat.needsUpdate = true;
      }
    }
  }

  public update(dt: number): void {
    for (const s of this.lots.values()) {
      if (!s.animating) continue;
      s.anim = Math.min(1, s.anim + dt / 0.9);
      const t = s.anim;
      // ease-out back: rises from the ground with a small overshoot
      const c1 = 1.70158, c3 = c1 + 1;
      const e = 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
      s.node.scale.set(1, Math.max(0.02, e), 1);
      if (t >= 1) {
        s.animating = false;
        s.node.scale.set(1, 1, 1);
      }
    }
  }
}


/**
 * Unclaimed land: the island mesh is one piece, so fragments outside the claimed area are
 * clipped in the shader and the sea shows through. The claimed area is the union of the
 * unlocked lots, each grown by a margin that covers the paths around it. The edge gets a
 * thin sandy shore band so the smaller island keeps the AIDA look.
 */
const CLAIM_MARGIN = 1.7;

export class AidaLandClip {
  private rects = Array.from({ length: 12 }, () => new THREE.Vector4(0, 0, 0, 0));
  private count = { value: 12 };
  private enabled = { value: 0 };
  private patched = false;
  private lastKey = "";

  constructor(private readonly campusRoot: THREE.Object3D) {}

  private patch(mat: THREE.Material, depth: boolean): void {
    const rects = this.rects, count = this.count, enabled = this.enabled;
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uClaimRects = { value: rects };
      shader.uniforms.uClaimCount = count;
      shader.uniforms.uClaimOn = enabled;
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vClaimPos;")
        .replace("#include <project_vertex>", "#include <project_vertex>\nvClaimPos = (modelMatrix * vec4(transformed, 1.0)).xyz;");
      const head = [
        "uniform vec4 uClaimRects[12];", "uniform int uClaimCount;", "uniform float uClaimOn;", "varying vec3 vClaimPos;",
        "float claimDist(vec2 p) {", "  float d = 1e5;", "  for (int i = 0; i < 12; i++) {", "    if (i >= uClaimCount) break;",
        "    vec4 r = uClaimRects[i];", "    vec2 q = abs(p - r.xy) - r.zw;", "    d = min(d, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0));",
        "  }", "  return d;", "}",
      ].join("\n");
      shader.fragmentShader = shader.fragmentShader.replace("#include <common>", "#include <common>\n" + head);
      if (depth) {
        shader.fragmentShader = shader.fragmentShader.replace("#include <clipping_planes_fragment>",
          "#include <clipping_planes_fragment>\nif (uClaimOn > 0.5 && claimDist(vClaimPos.xz) > 0.9) discard;");
      } else {
        shader.fragmentShader = shader.fragmentShader
          .replace("#include <clipping_planes_fragment>", "#include <clipping_planes_fragment>\nfloat cD = claimDist(vClaimPos.xz);\nif (uClaimOn > 0.5 && cD > 0.9) discard;")
          .replace("#include <dithering_fragment>",
            ["if (uClaimOn > 0.5 && cD > -0.9) {", "  float band = smoothstep(-0.9, -0.2, cD);",
             "  gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.93, 0.84, 0.62), band * 0.85);", "}", "#include <dithering_fragment>"].join("\n"));
      }
    };
    mat.customProgramCacheKey = () => (depth ? "aida-land-clip-depth" : "aida-land-clip");
    mat.needsUpdate = true;
  }

  public prepare(): void {
    if (this.patched) return;
    this.campusRoot.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh || !/^Island/.test(m.name) || m.name === "Island_Sea") return;
      // Clone: lot meshes share the "Matte" material with the island.
      if (Array.isArray(m.material)) m.material = m.material.map((x) => x.clone());
      else m.material = m.material.clone();
      const mats = Array.isArray(m.material) ? m.material : [m.material];
      for (const mat of mats) this.patch(mat, false);
      const dm = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
      this.patch(dm, true);
      m.customDepthMaterial = dm;
    });
    this.patched = true;
  }

  /** claimed = lots that belong to the campus now; full = show the whole island. */
  public setClaimed(claimed: Set<number>, full: boolean): void {
    const key = [...claimed].sort((a, b) => a - b).join(",") + "|" + full;
    if (key === this.lastKey) return;
    this.lastKey = key;
    let n = 0;
    for (const lot of AIDA_LOTS) {
      if (!claimed.has(lot.id)) continue;
      this.rects[n++].set(lot.xz[0], lot.xz[1], 6.3 + CLAIM_MARGIN, 4.9 + CLAIM_MARGIN);
    }
    this.count.value = n;
    this.enabled.value = full || n >= AIDA_LOTS.length || n === 0 ? 0 : 1;
  }

  public isClaimedPoint(x: number, z: number, claimed: Set<number>, full: boolean): boolean {
    if (full) return true;
    for (const lot of AIDA_LOTS) {
      if (!claimed.has(lot.id)) continue;
      if (Math.abs(x - lot.xz[0]) <= 6.3 + CLAIM_MARGIN + 0.9 && Math.abs(z - lot.xz[1]) <= 4.9 + CLAIM_MARGIN + 0.9) return true;
    }
    return false;
  }
}
