import * as THREE from "three";
import { isMobileHudViewport } from "../ui/mobileViewport";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { clone as skeletonClone } from "three/examples/jsm/utils/SkeletonUtils.js";
import type { BuildingId } from "../data/schema";

/**
 * AIDA Academic City visual layer.
 * Opening cameras are the approved preview cameras (preview/main.js) and must not change.
 */
export const AIDA_OPENING = {
  azimuthDeg: 0.9,
  elevationDeg: 38,
  distance: 120,
  target: [0, 0.2, 0] as [number, number, number],
  pxPerUnitAtRef: 42.7,
  refWidth: 2922,
  refHeight: 1226,
  offsetRefPx: [7, 62] as [number, number],
};

export const AIDA_PORTRAIT_OPENING = {
  azimuthDeg: -100.7131,
  elevationDeg: 28,
  fillWidth: 0.92,
  projectedWidthUnits: 48.0,
  offsetPx: [-27.7, 0] as [number, number],
};

export const AIDA_SEA = 0x8cd9db;

export interface AidaLot {
  id: number;
  name: string;
  tr: string;
  xz: [number, number];
  /** Game building type shown on this lot (see mapping notes). */
  gameType: BuildingId;
  gameName: string;
  note?: string;
  /** False when the lot only displays; game buildings of gameType are not placed here. */
  accepts?: boolean;
}

export const AIDA_LOTS: AidaLot[] = [
  { id: 0, name: "University Hall", tr: "Rektörlük", xz: [-6.5, 0], gameType: "kule", gameName: "Kule / İdari Bina" },
  { id: 1, name: "Central Library", tr: "Merkez Kütüphane", xz: [-19.5, 0], gameType: "kutuphane", gameName: "Kütüphane" },
  { id: 2, name: "Generative AI Center", tr: "Üretken YZ Merkezi", xz: [19.5, 0], gameType: "laboratuvar", gameName: "Laboratuvar", note: "YZ merkezi; oyunda ayrı YZ binası yok, ikinci laboratuvar parseli" },
  { id: 4, name: "Research Laboratory", tr: "Araştırma Laboratuvarı", xz: [6.5, -11], gameType: "laboratuvar", gameName: "Laboratuvar" },
  { id: 7, name: "Computer Laboratory", tr: "Bilgisayar Laboratuvarı", xz: [19.5, 11], gameType: "laboratuvar", gameName: "Laboratuvar", note: "Bilgisayar laboratuvarı; oyunda ayrı tür yok" },
  { id: 3, name: "Lecture Hall", tr: "Derslik", xz: [6.5, 11], gameType: "derslik", gameName: "Derslik" },
  { id: 5, name: "Cafeteria", tr: "Kafeterya", xz: [-6.5, 11], gameType: "kafe", gameName: "Kafe / Yemekhane" },
  { id: 6, name: "Student Dormitory", tr: "Öğrenci Yurdu", xz: [-19.5, -11], gameType: "yurt", gameName: "Yurt" },
  { id: 8, name: "Student Club", tr: "Öğrenci Kulübü", xz: [-19.5, 11], gameType: "spor", gameName: "Spor / Sosyal Tesis", note: "Yaklaşık eşleşme: oyundaki en yakın tür Spor / Sosyal Tesis." },
  { id: 9, name: "Central Park", tr: "Merkez Park", xz: [6.5, 0], gameType: "avlu", gameName: "Avlu / Meydan" },
  { id: 10, name: "Faculty Office", tr: "Akademik Ofis", xz: [-6.5, -11], gameType: "kule", gameName: "Kule / İdari Bina", accepts: false, note: "Akademik birim; oyunda ayrı bir karşılığı yok." },
  { id: 11, name: "Project Center", tr: "Proje Merkezi", xz: [19.5, -11], gameType: "amfi", gameName: "Amfi", note: "Oyunda ayrı Proje Merkezi türü yok; kurulan Amfiler bu parselde gösterilir." },
];

export function isPortraitViewport(w: number, h: number): boolean {
  return h > w;
}

/** Places an orthographic camera exactly like the approved preview opening view. */
export function applyAidaOpeningCamera(
  camera: THREE.OrthographicCamera,
  w: number,
  h: number,
  view?: { az?: number; el?: number; zoomFactor?: number; pan?: THREE.Vector3 },
): { portrait: boolean; pxPerUnit: number; target: THREE.Vector3 } {
  const portrait = isPortraitViewport(w, h);
  const basePpu = portrait
    ? (w * AIDA_PORTRAIT_OPENING.fillWidth) / AIDA_PORTRAIT_OPENING.projectedWidthUnits
    : Math.min(w / AIDA_OPENING.refWidth, h / AIDA_OPENING.refHeight) * AIDA_OPENING.pxPerUnitAtRef;
  const zf = view?.zoomFactor ?? 1;
  // Short landscape phones (e.g. 844x390): zoom out a little so the island's bottom edge and pier
  // stay above the bottom dock. Angles and target are unchanged.
  const shortLandscape = !portrait && w > h && h <= 430 && isMobileHudViewport();
  const ppu = basePpu * zf * (shortLandscape ? 0.8 : 1);
  const hw = w / (2 * ppu);
  const hh = h / (2 * ppu);
  camera.left = -hw;
  camera.right = hw;
  camera.top = hh;
  camera.bottom = -hh;
  camera.zoom = 1;
  camera.near = 0.1;
  camera.far = 1000;
  camera.updateProjectionMatrix();

  const azDeg = view?.az ?? (portrait ? AIDA_PORTRAIT_OPENING.azimuthDeg : AIDA_OPENING.azimuthDeg);
  const elDeg = view?.el ?? (portrait ? AIDA_PORTRAIT_OPENING.elevationDeg : AIDA_OPENING.elevationDeg);
  const az = THREE.MathUtils.degToRad(azDeg);
  const el = THREE.MathUtils.degToRad(elDeg);
  const D = AIDA_OPENING.distance;
  const target = new THREE.Vector3(...AIDA_OPENING.target);
  if (view?.pan) target.add(view.pan);
  camera.position.set(
    target.x + D * Math.cos(el) * Math.sin(az),
    target.y + D * Math.sin(el),
    target.z + D * Math.cos(el) * Math.cos(az),
  );
  camera.up.set(0, 1, 0);
  camera.lookAt(target);

  const s = Math.min(w / AIDA_OPENING.refWidth, h / AIDA_OPENING.refHeight);
  let ox = AIDA_OPENING.offsetRefPx[0] * s;
  let oy = AIDA_OPENING.offsetRefPx[1] * s;
  if (portrait) {
    ox = AIDA_PORTRAIT_OPENING.offsetPx[0] * (basePpu / 20);
    oy = AIDA_PORTRAIT_OPENING.offsetPx[1];
  }
  const shift = new THREE.Vector3();
  if (ox || oy) {
    camera.updateMatrixWorld();
    const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0);
    const up = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1);
    shift.copy(right.multiplyScalar(-ox / ppu).add(up.multiplyScalar(oy / ppu)));
    camera.position.add(shift);
  }
  camera.updateMatrixWorld();
  return { portrait, pxPerUnit: ppu, target: target.clone().add(shift) };
}

const shirts = ["#e24632", "#056bae", "#ed9a0e", "#6635a1", "#008570", "#d84586"];
const routes: [number, number][][] = [
  [[-19.5, 2.34], [-19.5, 5.5], [-6.5, 5.5], [-6.5, 2.34]],
  [[-13, -16.5], [-13, 16.5]],
  [[0, -16.5], [0, 16.5]],
  [[13, 16.5], [13, -16.5]],
  [[-26, 5.5], [26, 5.5]],
  [[-26, -5.5], [26, -5.5]],
  [[26, -16.5], [26, 16.5]],
  [[-19.5, -16.5], [19.5, -16.5]],
  [[6.5, 5.5], [6.5, 16.5]],
  [[-6.5, -5.5], [-19.5, -5.5]],
];

function routePoint(pts: [number, number][], d: number) {
  const segs: number[] = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const len = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    segs.push(len);
    total += len;
  }
  const loop = 2 * total;
  let s = ((d % loop) + loop) % loop;
  let dir = 1;
  if (s > total) {
    s = loop - s;
    dir = -1;
  }
  for (let i = 0; i < segs.length; i++) {
    if (s <= segs[i] || i === segs.length - 1) {
      const t = segs[i] ? s / segs[i] : 0;
      const a = pts[i];
      const b = pts[i + 1];
      return { x: a[0] + (b[0] - a[0]) * t, z: a[1] + (b[1] - a[1]) * t, dx: (b[0] - a[0]) * dir, dz: (b[1] - a[1]) * dir };
    }
    s -= segs[i];
  }
  return { x: pts[0][0], z: pts[0][1], dx: 1, dz: 0 };
}

interface StudentState {
  obj: THREE.Object3D;
  route: [number, number][];
  offset: number;
  speed: number;
  lane: number;
}

export class AidaCampus {
  public readonly root = new THREE.Group();
  public campusRoot: THREE.Object3D | null = null;
  public ready = false;
  private mixer: THREE.AnimationMixer | null = null;
  private students: StudentState[] = [];
  private simTime = 3.0;
  private selection: THREE.LineSegments | null = null;

  constructor(private readonly baseUrl: string = import.meta.env.BASE_URL || "./") {}

  public async load(studentCount = 100): Promise<void> {
    const loader = new GLTFLoader();
    // Start both downloads together; students are added after the campus.
    const campusPromise = loader.loadAsync(this.baseUrl + "aida/Campus.glb");
    const studentPromise = loader.loadAsync(this.baseUrl + "aida/Student.glb").catch((err) => {
      console.warn("AIDA students failed to load", err);
      return null;
    });
    const campus = await campusPromise;
    campus.scene.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const m of mats) {
        const std = m as THREE.MeshStandardMaterial;
        if (mesh.geometry.attributes.color) std.vertexColors = true;
        std.metalness = 0;
        std.roughness = 0.92;
        if (std.name === "Sea") {
          mesh.material = new THREE.MeshBasicMaterial({ color: new THREE.Color(AIDA_SEA) });
        }
      }
      mesh.castShadow = mesh.name !== "Island_Sea";
      mesh.receiveShadow = true;
    });
    this.campusRoot = campus.scene;
    this.root.add(campus.scene);

    try {
      const st = await studentPromise;
      if (!st) throw new Error("Student.glb unavailable");
      const clip = st.animations.find((a) => a.name === "Walk") || st.animations[0];
      this.mixer = new THREE.AnimationMixer(null as unknown as THREE.Object3D);
      for (let i = 0; i < studentCount; i++) {
        const s = skeletonClone(st.scene);
        const shirt = new THREE.Color(shirts[i % shirts.length]);
        s.traverse((o) => {
          const mesh = o as THREE.Mesh;
          if (!mesh.isMesh) return;
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          mesh.material = (mesh.material as THREE.Material).clone();
        });
        const torso = s.getObjectByName("Torso");
        if (torso) torso.traverse((o) => {
          const mesh = o as THREE.Mesh;
          if (mesh.isMesh) (mesh.material as THREE.MeshStandardMaterial).color.copy(shirt);
        });
        s.position.y = 0.08;
        this.root.add(s);
        if (clip) {
          const action = this.mixer.clipAction(clip, s);
          action.play();
          action.time = (i * 0.173) % clip.duration;
        }
        s.userData.shirt = shirt;
        this.students.push({
          obj: s,
          route: routes[i % routes.length],
          offset: (i * 7.31) % 40,
          speed: 0.9 + (i % 4) * 0.08,
          lane: ((i % 3) - 1) * 0.35,
        });
      }
      this.updateStudents(0);
      this.mixer?.update(0);
      this.buildStudentInstances();
    } catch (err) {
      console.warn("AIDA students failed to load", err);
    }
    this.ready = true;
  }

  public update(dt: number): void {
    if (this.mixer) this.mixer.update(dt);
    this.simTime += dt;
    this.updateStudents(0);
    this.syncStudentInstances();
  }

  private studentParts: { name: string; mesh: THREE.InstancedMesh; sources: THREE.Object3D[] }[] = [];

  /** Draws the students with one InstancedMesh per body part (7 draw calls instead of 7 per student). */
  private buildStudentInstances(): void {
    if (!this.students.length || this.studentParts.length) return;
    const names = ["Torso", "Head", "Hair", "Leg_L", "Leg_R", "Arm_L", "Arm_R"];
    const n = this.students.length;
    for (const name of names) {
      const sources: THREE.Object3D[] = [];
      let proto: THREE.Mesh | null = null;
      for (const st of this.students) {
        const node = st.obj.getObjectByName(name);
        let mesh: THREE.Mesh | null = null;
        node?.traverse((o) => { const m = o as THREE.Mesh; if (!mesh && m.isMesh) mesh = m; });
        if (!node || !mesh) return; // unexpected structure: keep separate drawing
        sources.push(node);
        if (!proto) proto = mesh;
      }
      if (!proto) return;
      const p = proto as THREE.Mesh;
      const baseMat = (Array.isArray(p.material) ? p.material[0] : p.material).clone();
      const inst = new THREE.InstancedMesh(p.geometry, baseMat, n);
      inst.castShadow = true;
      inst.receiveShadow = true;
      inst.frustumCulled = false;
      inst.name = "AidaStudents_" + name;
      if (name === "Torso") {
        (baseMat as THREE.MeshStandardMaterial).color.setHex(0xffffff);
        this.students.forEach((st, i) => inst.setColorAt(i, (st.obj.userData.shirt as THREE.Color) ?? new THREE.Color(0xffffff)));
        if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
      }
      this.root.add(inst);
      this.studentParts.push({ name, mesh: inst, sources });
    }
    for (const st of this.students) st.obj.visible = false;
    this.syncStudentInstances();
  }

  private syncStudentInstances(): void {
    if (!this.studentParts.length) return;
    this.root.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(this.root.matrixWorld).invert();
    const m = new THREE.Matrix4();
    for (const part of this.studentParts) {
      part.sources.forEach((src, i) => {
        // The part node may hold the mesh as a child; use the mesh world matrix.
        let mesh: THREE.Object3D = src;
        src.traverse((o) => { if (mesh === src && (o as THREE.Mesh).isMesh) mesh = o; });
        m.multiplyMatrices(inv, mesh.matrixWorld);
        part.mesh.setMatrixAt(i, m);
      });
      part.mesh.instanceMatrix.needsUpdate = true;
    }
  }

  private updateStudents(extra: number): void {
    void extra;
    for (const s of this.students) {
      const p = routePoint(s.route, s.offset + this.simTime * s.speed);
      const l = Math.hypot(p.dx, p.dz) || 1;
      s.obj.position.x = p.x + (-p.dz / l) * s.lane;
      s.obj.position.z = p.z + (p.dx / l) * s.lane;
      s.obj.rotation.y = Math.atan2(p.dx, p.dz);
    }
  }

  /** Returns the lot under a ray hit, walking up to the Lot_XX node. */
  public lotFromObject(obj: THREE.Object3D | null): AidaLot | null {
    let o: THREE.Object3D | null = obj;
    while (o) {
      const m = /^Lot_(\d\d)/.exec(o.name || "");
      if (m) {
        const id = Number(m[1]);
        return AIDA_LOTS.find((l) => l.id === id) ?? null;
      }
      o = o.parent;
    }
    return null;
  }

  public highlightLot(lot: AidaLot | null): void {
    if (this.selection) {
      this.root.remove(this.selection);
      this.selection.geometry.dispose();
      this.selection = null;
    }
    if (!lot) return;
    const geo = new THREE.EdgesGeometry(new THREE.BoxGeometry(10.9, 0.12, 8.95));
    const line = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0xffb405 }));
    line.position.set(lot.xz[0], 0.12, lot.xz[1]);
    this.selection = line;
    this.root.add(line);
  }
}

export interface LotVisualState {
  count: number;
  synergy: boolean;
  mismatch: number; // buildings of another type standing on this lot (old saves)
}

function makeBadgeTexture(text: string, fill: string, stroke: string): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 128; c.height = 128;
  const g = c.getContext("2d")!;
  g.beginPath(); g.arc(64, 64, 54, 0, Math.PI * 2);
  g.fillStyle = fill; g.fill();
  g.lineWidth = 8; g.strokeStyle = stroke; g.stroke();
  g.fillStyle = "#ffffff";
  g.font = "bold 62px system-ui, sans-serif";
  g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText(text, 64, 68);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Visible state of the simulation on the lots: count badges, synergy rings and links. */
export class AidaLotMarkers {
  public readonly group = new THREE.Group();
  private badges = new Map<number, THREE.Sprite>();
  private rings = new Map<number, THREE.Mesh>();
  private links = new THREE.Group();
  private last = "";

  constructor() {
    this.group.name = "AidaLotMarkers";
    this.group.add(this.links);
  }

  public update(state: Map<number, LotVisualState>, links: [number, number][]): void {
    const key = JSON.stringify([[...state.entries()], links]);
    if (key === this.last) return;
    this.last = key;
    for (const lot of AIDA_LOTS) {
      const st = state.get(lot.id) ?? { count: 0, synergy: false, mismatch: 0 };
      let badge = this.badges.get(lot.id);
      if (st.count > 0) {
        const label = st.count > 1 ? `×${st.count}` : "✓";
        const tex = makeBadgeTexture(label, st.count > 1 ? "#1c4752" : "#2f7d5b", "#ffffff");
        if (!badge) {
          badge = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
          badge.renderOrder = 20;
          this.badges.set(lot.id, badge);
          this.group.add(badge);
        } else {
          (badge.material as THREE.SpriteMaterial).map?.dispose();
          (badge.material as THREE.SpriteMaterial).map = tex;
          (badge.material as THREE.SpriteMaterial).needsUpdate = true;
        }
        badge.scale.set(2.3, 2.3, 1);
        badge.position.set(lot.xz[0] + 3.6, 8.6, lot.xz[1] + 2.6);
        badge.visible = true;
      } else if (badge) {
        badge.visible = false;
      }
      let ring = this.rings.get(lot.id);
      const wantRing = st.synergy || st.count > 1;
      if (wantRing) {
        if (!ring) {
          ring = new THREE.Mesh(
            new THREE.RingGeometry(4.55, 5.05, 48),
            new THREE.MeshBasicMaterial({ color: 0xf2b632, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false }),
          );
          ring.rotation.x = -Math.PI / 2;
          this.rings.set(lot.id, ring);
          this.group.add(ring);
        }
        (ring.material as THREE.MeshBasicMaterial).color.setHex(st.synergy ? 0xf2b632 : 0x74c7b8);
        ring.position.set(lot.xz[0], 0.16, lot.xz[1]);
        ring.visible = true;
      } else if (ring) {
        ring.visible = false;
      }
    }
    for (const ch of [...this.links.children]) {
      this.links.remove(ch);
      const l = ch as THREE.Line;
      l.geometry.dispose();
    }
    for (const [a, b] of links) {
      const la = AIDA_LOTS.find((l) => l.id === a);
      const lb = AIDA_LOTS.find((l) => l.id === b);
      if (!la || !lb || a === b) continue;
      const geo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(la.xz[0], 0.35, la.xz[1]),
        new THREE.Vector3(lb.xz[0], 0.35, lb.xz[1]),
      ]);
      const line = new THREE.Line(geo, new THREE.LineDashedMaterial({ color: 0xf2b632, dashSize: 0.6, gapSize: 0.35, depthTest: false }));
      line.computeLineDistances();
      line.renderOrder = 19;
      this.links.add(line);
    }
  }
}

// ---------------------------------------------------------------------------
// Lot layout for the game simulation.
// The engine keeps its 16x16 grid (-8..7). Each AIDA lot owns a rectangular
// block of that grid, laid out like the island: 4 columns (x) x 3 rows (z).
// Buildings placed on a lot are stored on a free cell inside the lot's block,
// so neighbouring lots are neighbouring blocks and synergies stay meaningful.
// ---------------------------------------------------------------------------
export interface LotBlock { x0: number; x1: number; z0: number; z1: number }

const COL_X = [-19.5, -6.5, 6.5, 19.5];
const COL_RANGE: [number, number][] = [[-8, -5], [-4, -1], [0, 3], [4, 7]];
// AIDA rows z = -11, 0, +11
const ROW_Z = [-11, 0, 11];
const ROW_RANGE: [number, number][] = [[-8, -3], [-2, 2], [3, 7]];

export function lotBlock(lot: AidaLot): LotBlock {
  const c = COL_X.indexOf(lot.xz[0]);
  const r = ROW_Z.indexOf(lot.xz[1]);
  const [x0, x1] = COL_RANGE[Math.max(0, c)];
  const [z0, z1] = ROW_RANGE[Math.max(0, r)];
  return { x0, x1, z0, z1 };
}

export function lotColumnRow(lot: AidaLot): { col: number; row: number } {
  return { col: Math.max(0, COL_X.indexOf(lot.xz[0])), row: Math.max(0, ROW_Z.indexOf(lot.xz[1])) };
}

export function lotsForType(type: BuildingId): AidaLot[] {
  return AIDA_LOTS.filter((l) => l.gameType === type && l.accepts !== false);
}

export interface LotBuildingRef { uid: string; type: BuildingId; x: number; z: number; rotation: number }

/**
 * Assigns every simulation building to the AIDA lot it is shown on.
 * 1) A building standing inside a block of a lot of its own type belongs to that lot.
 * 2) Otherwise it goes to the lot of its type with the fewest buildings (ties: lowest id).
 * 3) Types without a lot (none today) go to the nearest lot.
 */
export function assignBuildingsToLots(
  buildings: LotBuildingRef[],
  footprint: (b: LotBuildingRef) => [number, number],
): Map<number, LotBuildingRef[]> {
  const out = new Map<number, LotBuildingRef[]>();
  for (const l of AIDA_LOTS) out.set(l.id, []);
  const pending: LotBuildingRef[] = [];
  for (const b of buildings) {
    const [fw, fd] = footprint(b);
    const cx = b.x + fw / 2;
    const cz = b.z + fd / 2;
    const own = lotsForType(b.type).find((l) => {
      const k = lotBlock(l);
      return cx >= k.x0 && cx <= k.x1 + 1 && cz >= k.z0 && cz <= k.z1 + 1;
    });
    if (own) out.get(own.id)!.push(b);
    else pending.push(b);
  }
  for (const b of pending) {
    let cands = lotsForType(b.type);
    if (!cands.length) {
      const wx = b.x * 2;
      const wz = b.z * 2;
      cands = [...AIDA_LOTS].sort((p, q) => Math.hypot(p.xz[0] - wx, p.xz[1] - wz) - Math.hypot(q.xz[0] - wx, q.xz[1] - wz)).slice(0, 1);
    }
    let best = cands[0];
    for (const l of cands) if (out.get(l.id)!.length < out.get(best.id)!.length) best = l;
    out.get(best.id)!.push(b);
  }
  return out;
}

/** Short Turkish labels for minimap / badges. */
export const LOT_SHORT: Record<number, string> = {
  0: "Rektörlük", 1: "Kütüphane", 2: "YZ Merk.", 3: "Derslik", 4: "Arş. Lab.", 5: "Kafeterya",
  6: "Yurt", 7: "Bilg. Lab.", 8: "Kulüp", 9: "Park", 10: "Akad. Ofis", 11: "Proje Merk.",
};
