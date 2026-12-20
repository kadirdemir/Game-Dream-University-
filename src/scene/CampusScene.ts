import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { AidaGrowthVisuals, AidaLandClip } from "./AidaGrowth";
import { AidaCampus, AIDA_LOTS, AIDA_SEA, applyAidaOpeningCamera, isPortraitViewport, assignBuildingsToLots, lotBlock, lotsForType, AidaLotMarkers, type AidaLot, type LotVisualState } from "./AidaCampus";
import { applyUniversityStyle } from "./AidaUniversityStyle";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { BuildingId, Season } from "../data/schema";
import { isMobileHudViewport } from "../ui/mobileViewport";
import type { WeatherKind } from "../sim/RpgCharacters";
import {
  GARDEN_MILESTONES,
  SIM_ACADEMIC_TITLES,
  SIM_ADMIN_TITLES,
  SIM_MOOD_LINES,
  SIM_UNITS,
} from "../sim/Kademe3Content";
import {
  GRID_MAX,
  GRID_MIN,
  GRID_SIZE,
  type ExtendedBuilding,
  type SimulationEngine,
} from "../sim/SimulationEngine";

const TILE_SIZE = 2.0;
const INK_COLOR = 0x23252c;

// Shared contemporary campus palette (reused across all buildings for low draw calls)
const inkLineMat = new THREE.LineBasicMaterial({
  color: INK_COLOR,
  transparent: true,
  opacity: 0.72,
});

const windowMatDay = new THREE.MeshStandardMaterial({
  color: 0x45627a,
  roughness: 0.3,
  metalness: 0.12,
  emissive: new THREE.Color(0xffd27d),
  emissiveIntensity: 0.0,
});

const lampBulbMat = new THREE.MeshStandardMaterial({
  color: 0xfff5d6,
  roughness: 0.2,
  emissive: new THREE.Color(0xffc966),
  emissiveIntensity: 0.0,
});

const MAT = {
  brick: new THREE.MeshStandardMaterial({ color: 0xd8d5ce, roughness: 0.84, metalness: 0.03 }),
  brickWarm: new THREE.MeshStandardMaterial({ color: 0xcabca7, roughness: 0.82, metalness: 0.02 }),
  brickDark: new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.72, metalness: 0.14 }),
  limestone: new THREE.MeshStandardMaterial({ color: 0xf4f2ed, roughness: 0.80, metalness: 0.02 }),
  limestoneWarm: new THREE.MeshStandardMaterial({ color: 0xe2d5be, roughness: 0.86, metalness: 0.02 }),
  tileRoof: new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.58, metalness: 0.24 }),
  tileRoofDark: new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.62, metalness: 0.26 }),
  slate: new THREE.MeshStandardMaterial({ color: 0x3b4d5e, roughness: 0.78, metalness: 0.08 }),
  oak: new THREE.MeshStandardMaterial({ color: 0xb87d4b, roughness: 0.76, metalness: 0.02 }),
  iron: new THREE.MeshStandardMaterial({ color: 0x2a2f36, roughness: 0.65, metalness: 0.35 }),
  window: windowMatDay,
  plazaBrick: new THREE.MeshStandardMaterial({ color: 0xc7a38c, roughness: 0.9, metalness: 0.01 }),
  waterPool: new THREE.MeshStandardMaterial({ color: 0x62bfd4, roughness: 0.2, metalness: 0.1 }),
  turf: new THREE.MeshStandardMaterial({ color: 0x559b59, roughness: 0.9, metalness: 0.0 }),
  festiveRed: new THREE.MeshStandardMaterial({ color: 0xc82333, roughness: 0.7, metalness: 0.05 }),
  gold: new THREE.MeshStandardMaterial({ color: 0xd99b26, roughness: 0.4, metalness: 0.35 }),
  glassDome: new THREE.MeshStandardMaterial({
    color: 0x7dd3fc,
    roughness: 0.18,
    metalness: 0.15,
    transparent: true,
    opacity: 0.72,
    emissive: new THREE.Color(0x0ea5e9),
    emissiveIntensity: 0.18,
  }),
  fairyBulb: new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: new THREE.Color(0xf59e0b),
    emissiveIntensity: 0.95,
  }),
} as const;

type MatKey = keyof typeof MAT;

/** Collects procedural parts into 1 merged Mesh per material + 1 merged ink LineSegments per building. */
class BuildingBuilder {
  private buckets = new Map<MatKey, THREE.BufferGeometry[]>();
  private edgePositions: number[] = [];

  public add(
    matKey: MatKey,
    geo: THREE.BufferGeometry,
    pos: [number, number, number] = [0, 0, 0],
    rot: [number, number, number] = [0, 0, 0],
    outline = true,
    edgeAngle = 24,
  ): void {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(pos[0], pos[1], pos[2]),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rot[0], rot[1], rot[2])),
      new THREE.Vector3(1, 1, 1),
    );
    g.applyMatrix4(m);
    if (!g.getAttribute("normal")) g.computeVertexNormals();
    // Strip UVs if inconsistent so mergeGeometries never fails
    if (g.getAttribute("uv")) g.deleteAttribute("uv");

    const list = this.buckets.get(matKey) ?? [];
    list.push(g);
    this.buckets.set(matKey, list);

    if (outline) {
      const edges = new THREE.EdgesGeometry(g, edgeAngle);
      const attr = edges.getAttribute("position");
      for (let i = 0; i < attr.count; i++) {
        this.edgePositions.push(attr.getX(i), attr.getY(i), attr.getZ(i));
      }
      edges.dispose();
    }
    geo.dispose();
  }

  /** Creates a triangular prism (pitched gable roof or classical pediment). */
  public addGableRoof(
    matKey: MatKey,
    width: number,
    height: number,
    depth: number,
    pos: [number, number, number],
    rotY = 0,
    outline = true,
  ): void {
    const shape = new THREE.Shape();
    shape.moveTo(-width / 2, 0);
    shape.lineTo(width / 2, 0);
    shape.lineTo(0, height);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
    geo.translate(0, 0, -depth / 2);
    this.add(matKey, geo, pos, [0, rotY, 0], outline, 22);
  }

  /** Flat contemporary roof: anthracite overhang, white parapet, optional terrace / lantern / PV. */
  public addModernRoof(
    w: number,
    d: number,
    y: number,
    kind: "cantilever" | "green" | "skylight" | "solar",
  ): void {
    this.add("tileRoof", new THREE.BoxGeometry(w + 0.42, 0.12, d + 0.42), [0, y, 0]);
    this.add("limestone", new THREE.BoxGeometry(w + 0.18, 0.16, 0.08), [0, y + 0.12, d * 0.5 + 0.08], [0, 0, 0], false);
    this.add("limestone", new THREE.BoxGeometry(w + 0.18, 0.16, 0.08), [0, y + 0.12, -d * 0.5 - 0.08], [0, 0, 0], false);
    this.add("limestone", new THREE.BoxGeometry(0.08, 0.16, d + 0.18), [w * 0.5 + 0.08, y + 0.12, 0], [0, 0, 0], false);
    this.add("limestone", new THREE.BoxGeometry(0.08, 0.16, d + 0.18), [-w * 0.5 - 0.08, y + 0.12, 0], [0, 0, 0], false);
    if (kind === "green") {
      this.add("turf", new THREE.BoxGeometry(w * 0.72, 0.08, d * 0.62), [0, y + 0.12, 0], [0, 0, 0], false);
    } else if (kind === "skylight") {
      this.add("glassDome", new THREE.BoxGeometry(w * 0.42, 0.28, d * 0.36), [0, y + 0.22, 0], [0, 0, 0], false);
      this.add("slate", new THREE.BoxGeometry(w * 0.46, 0.06, 0.05), [0, y + 0.36, 0], [0, 0, 0], false);
    } else if (kind === "solar") {
      this.add("tileRoofDark", new THREE.BoxGeometry(w * 0.62, 0.06, d * 0.42), [0, y + 0.22, -d * 0.06], [-0.42, 0, 0], false);
    }
  }

  public build(target: THREE.Group): void {
    for (const [matKey, geos] of this.buckets.entries()) {
      const merged = mergeGeometries(geos, false);
      for (const g of geos) g.dispose();
      if (!merged) continue;
      const mesh = new THREE.Mesh(merged, MAT[matKey]);
      mesh.castShadow = matKey !== "plazaBrick" && matKey !== "waterPool" && matKey !== "turf";
      mesh.receiveShadow = true;
      target.add(mesh);
    }
    if (this.edgePositions.length > 0) {
      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(this.edgePositions, 3));
      const lines = new THREE.LineSegments(lineGeo, inkLineMat);
      target.add(lines);
    }
  }
}

export type SimRoleKind = "student" | "faculty" | "admin";
export type CameraMode = "orbit" | "tour" | "fp" | "follow";

export interface AidaLotInfo {
  lot: AidaLot;
  /** Game buildings shown on this lot (matches the badge on the campus). */
  count: number;
  typeTotal?: number;
  sameTypeLots?: number;
  mismatch?: number;
}

export interface SimInspectPayload {
  index: number;
  name: string;
  roleLabel: string;
  unit: string;
  kind: SimRoleKind;
  state: "walk" | "chat" | "rest";
  moodEmoji: string;
  statusText: string;
  speechLine: string;
}

export interface ProjectedSpeechBubble {
  index: number;
  name: string;
  text: string;
  x: number;
  y: number;
}

export interface PostcardMeta {
  universityName: string;
  playerName: string;
  profile: string;
  seasonLabel: string;
  year: number;
  tp: number;
  rankText: string;
  medalText: string;
  tier: number;
  kpis: { AI: number; AK: number; OM: number; MS: number };
}

interface AgentData {
  index: number;
  x: number;
  z: number;
  tx: number;
  tz: number;
  yaw: number;
  speed: number;
  phase: number;
  kind: SimRoleKind;
  scale: number;
  name: string;
  roleLabel: string;
  unit: string;
  socialState: "walk" | "chat" | "rest";
  /** Polish wave: avenue routing. stage 1 = heading to avenue entry, 2 = heading to avenue corner, 0 = heading to goal. */
  routeStage?: 0 | 1 | 2;
  viaX?: number;
  viaZ?: number;
  cornerX?: number;
  cornerZ?: number;
  goalX?: number;
  goalZ?: number;
  stateTimer: number;
  chatPartner: number;
  speechIdx: number;
}

interface ParticleData {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
  rotSpeed: number;
}

export class CampusScene {
  private host: HTMLElement;
  private sim: SimulationEngine;
  public renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.OrthographicCamera;
  private controls: OrbitControls;

  private sunLight: THREE.DirectionalLight;
  private hemiLight: THREE.HemisphereLight;
  private ambientLight: THREE.AmbientLight;
  private waterMesh: THREE.Mesh;
  private groundMesh: THREE.Mesh;
  private gridHelper: THREE.LineSegments;

  // Instanced foliage & wrought-iron street lamps (massive draw-call savings!)
  private treeRoundInst!: THREE.InstancedMesh;
  private treeConeInst!: THREE.InstancedMesh;
  private treeRoundCount = 0;
  private treeConeCount = 0;

  private buildingsGroup = new THREE.Group();
  private coastalGroup = new THREE.Group();

  // AIDA Academic City layer
  private aida: AidaCampus | null = null;
  private aidaPortrait = false;
  private aidaOrbitAz: number | null = null;
  private aidaSelectedLot: AidaLot | null = null;
  public onLotSelected?: (info: AidaLotInfo | null) => void;
  private lotMarkers: AidaLotMarkers | null = null;
  private growthVisuals: AidaGrowthVisuals | null = null;
  private landClip: AidaLandClip | null = null;
  private labelBuiltLots = new Set<number>();
  private growthVisualsSyncedOnce = false;
  private lastUniversityStyle: "devlet" | "vakif" | null = null;
  private growthFramedLots = "";
  private growthFraming: { zoom: number; pan: THREE.Vector3 } | null = null;
  private lotAssign = new Map<number, { uid: string; type: BuildingId; x: number; z: number; rotation: number }[]>();
  private hoverLot: AidaLot | null = null;
  public onAidaNotice?: (text: string, kind: "warn" | "info") => void;
  private buildingMeshes = new Map<string, { group: THREE.Group; scaleAnim: number; clockHand?: THREE.Object3D; flag?: THREE.Object3D }>();

  // Placement ghost
  private ghostGroup = new THREE.Group();
  private ghostMat: THREE.MeshStandardMaterial;
  private ghostSynergyRing: THREE.Mesh;
  private selectedTool: BuildingId | "erase" | null = null;
  private rotation = 0;
  private hoverCell: [number, number] | null = null;
  /** Mobile/touch build mode: cell currently locked as tap-to-preview ghost (2nd tap on same cell confirms). */
  private touchPreviewCell: [number, number] | null = null;

  // Raycasting
  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2();
  private groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

  // Articulated Campus Sims (9 InstancedMeshes for 220 multi-part walking humanoids)
  private readonly agentCount = 220;
  private agents: AgentData[] = [];
  private simTorsoInst: THREE.InstancedMesh;
  private simHeadInst: THREE.InstancedMesh;
  private simHairInst: THREE.InstancedMesh;
  private simLeftArmInst: THREE.InstancedMesh;
  private simRightArmInst: THREE.InstancedMesh;
  private simLeftLegInst: THREE.InstancedMesh;
  private simRightLegInst: THREE.InstancedMesh;
  private simBackpackInst: THREE.InstancedMesh;
  private simBriefcaseInst: THREE.InstancedMesh;
  private dummy = new THREE.Object3D();
  private simPartMat = new THREE.Matrix4();
  private simBaseMat = new THREE.Matrix4();
  private simLocalMat = new THREE.Matrix4();
  private simPos = new THREE.Vector3();
  private simQuat = new THREE.Quaternion();
  private simScale = new THREE.Vector3();
  private simEuler = new THREE.Euler();

  // Celebration particles
  private readonly maxParticles = 160;
  private particles: ParticleData[] = [];
  private particleInst: THREE.InstancedMesh;
  /** Polish wave: fixed-size ring-buffer pool (zero per-frame allocations) + reused color. */
  private particleCursor = 0;
  private readonly tmpColor = new THREE.Color();
  private buildingsSyncedOnce = false;
  private readonly waterUniforms = { uTime: { value: 0 } };
  private celebrationTimer = 0;

  // Time & Camera
  private clock = new THREE.Clock();
  private dayTime = 0.34;
  private simSpeed: 0 | 1 | 2 = 1;
  private termAccumulator = 0;
  private readonly secondsPerTerm = 42;

  private camAnim = {
    active: false,
    elapsed: 0,
    duration: 0.92,
    startPos: new THREE.Vector3(),
    endPos: new THREE.Vector3(),
    startTarget: new THREE.Vector3(),
    endTarget: new THREE.Vector3(),
  };

  private rafId = 0;
  private pointerDownPos = { x: 0, y: 0 };
  private isDisposed = false;

  public onPlaceAction?: (type: BuildingId, gx: number, gz: number, rotation: number) => void;
  /** Polish wave: fired when a touch preview locks onto / moves to a tile. */
  public onPreviewLock?: () => void;
  public onEraseAction?: (gx: number, gz: number) => void;
  public onHoverInfo?: (text: string | null) => void;
  public onDayTick?: (dayFraction: number, cameraAltitude: number) => void;
  public onTermAutoAdvance?: () => void;
  public onSimSelected?: (sim: SimInspectPayload | null) => void;
  public onCameraModeChange?: (mode: CameraMode) => void;

  // Kademe 3: 4 Camera Modes
  private cameraMode: CameraMode = "orbit";
  private tourAngle = 0;
  private tourElapsed = 0;
  private followSimIdx = -1;
  private fpPos = new THREE.Vector3(0, 1.65, 8);
  private fpYaw = Math.PI;
  private fpPitch = -0.05;
  private fpKeys = { w: false, a: false, s: false, d: false };
  private fpTouchInput = { forward: 0, turn: 0 };
  private fpDragging = false;
  private fpLastX = 0;
  private fpLastY = 0;
  private projVec = new THREE.Vector3();

  // Kademe 3: 3D Achievement Garden (3 InstancedMeshes = +3 draw calls total)
  private gardenBaseInst!: THREE.InstancedMesh;
  private gardenCanopyInst!: THREE.InstancedMesh;
  private gardenCrestInst!: THREE.InstancedMesh;
  private readonly gardenCenter = { x: -12.2, z: -12.2 };

  // Kademe 4: Dynamic Rain Curtain (+1 DC), Wet Reflective Surfaces, & Sim Umbrellas (+1 DC)
  private weatherMode: WeatherKind = "acik";
  private rainPoints!: THREE.Points;
  private rainPositions!: Float32Array;
  private readonly isMobileDevice: boolean;
  private readonly rainCount: number;
  private simUmbrellaInst!: THREE.InstancedMesh;

  // Mobile touch safety & sheet camera offset
  private activePointers = new Set<number>();
  private hadMultiTouch = false;
  private mobileSheetOffsetRatio = 0;

  constructor(host: HTMLElement, sim: SimulationEngine) {
    this.host = host;
    this.sim = sim;
    this.isMobileDevice =
      (host.clientWidth || window.innerWidth) <= 768 ||
      (typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches);
    this.rainCount = this.isMobileDevice ? 320 : 720;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xcce4f2);
    this.scene.fog = new THREE.Fog(0xcce4f2, 58, 135);

    const w = host.clientWidth || window.innerWidth;
    const h = host.clientHeight || window.innerHeight;
    // AIDA: approved orthographic opening cameras (desktop front view, portrait diagonal view).
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 1000);
    this.aidaPortrait = isPortraitViewport(w, h);
    applyAidaOpeningCamera(this.camera, w, h);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.isMobileDevice ? 1.5 : 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    // AIDA style uses no tone mapping (as in the approved preview).
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(this.renderer.domElement);

    this.renderer.domElement.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.screenSpacePanning = false;
    this.controls.touches = {
      ONE: THREE.TOUCH.PAN,
      TWO: THREE.TOUCH.DOLLY_ROTATE,
    };
    this.controls.enableRotate = false; // approved opening angle stays fixed; zoom and pan stay available
    this.controls.minZoom = 0.48;
    this.controls.maxZoom = 5;
    this.controls.target.set(0, 0.2, 0);
    this.controls.addEventListener("start", () => {
      this.camAnim.active = false;
      if (this.cameraMode === "tour") {
        this.setCameraMode("orbit");
      }
    });

    this.hemiLight = new THREE.HemisphereLight(0xfff7e8, 0x6f9468, 0.9);
    this.scene.add(this.hemiLight);

    this.ambientLight = new THREE.AmbientLight(0xfff6e8, 0.38);
    this.scene.add(this.ambientLight);

    this.sunLight = new THREE.DirectionalLight(0xfff1d2, 1.38);
    this.sunLight.position.set(24, 34, 18);
    this.sunLight.castShadow = true;
    const shadowRes = this.isMobileDevice ? 1024 : 2048;
    this.sunLight.shadow.mapSize.set(shadowRes, shadowRes);
    this.sunLight.shadow.camera.near = 5;
    this.sunLight.shadow.camera.far = 95;
    const d = 26;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    this.scene.add(this.sunLight);
    this.applyDaytimeLighting();

    this.waterMesh = this.buildWater();
    this.groundMesh = this.buildCollegiateIsland();
    this.buildCoastalShoreline();
    this.syncScenarioVisuals();
    this.gridHelper = this.buildGridOverlay();
    this.gridHelper.visible = false;
    this.scene.add(this.buildingsGroup);

    // Placement ghost
    this.ghostMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.42,
      roughness: 0.6,
    });
    this.ghostSynergyRing = new THREE.Mesh(
      new THREE.RingGeometry(1.4, 1.85, 32),
      new THREE.MeshBasicMaterial({ color: 0xf59e0b, side: THREE.DoubleSide, transparent: true, opacity: 0.9 }),
    );
    this.ghostSynergyRing.rotation.x = -Math.PI / 2;
    this.ghostSynergyRing.position.y = 0.08;
    this.ghostSynergyRing.visible = false;
    this.ghostGroup.add(this.ghostSynergyRing);
    this.ghostGroup.visible = false;
    this.scene.add(this.ghostGroup);

    // Articulated Multi-Part Campus Sims (InstancedMesh per body part — stays <100 total draw calls!)
    const torsoGeo = new THREE.BoxGeometry(0.22, 0.28, 0.14);
    const torsoMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.78 });
    this.simTorsoInst = new THREE.InstancedMesh(torsoGeo, torsoMat, this.agentCount);
    this.simTorsoInst.castShadow = true;

    const headGeo = new THREE.SphereGeometry(0.095, 8, 8);
    const headMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.72 });
    this.simHeadInst = new THREE.InstancedMesh(headGeo, headMat, this.agentCount);
    this.simHeadInst.castShadow = true;

    const hairGeo = new THREE.SphereGeometry(0.102, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.58);
    const hairMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 });
    this.simHairInst = new THREE.InstancedMesh(hairGeo, hairMat, this.agentCount);

    const armGeo = new THREE.BoxGeometry(0.065, 0.22, 0.065);
    armGeo.translate(0, -0.09, 0);
    const armMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 });
    this.simLeftArmInst = new THREE.InstancedMesh(armGeo, armMat, this.agentCount);
    this.simRightArmInst = new THREE.InstancedMesh(armGeo, armMat, this.agentCount);

    const legGeo = new THREE.BoxGeometry(0.078, 0.24, 0.08);
    legGeo.translate(0, -0.11, 0);
    const legMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 });
    this.simLeftLegInst = new THREE.InstancedMesh(legGeo, legMat, this.agentCount);
    this.simRightLegInst = new THREE.InstancedMesh(legGeo, legMat, this.agentCount);

    const backpackGeo = new THREE.BoxGeometry(0.16, 0.2, 0.09);
    const backpackMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.75 });
    this.simBackpackInst = new THREE.InstancedMesh(backpackGeo, backpackMat, this.agentCount);

    const briefcaseGeo = new THREE.BoxGeometry(0.045, 0.14, 0.19);
    const briefcaseMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.65 });
    this.simBriefcaseInst = new THREE.InstancedMesh(briefcaseGeo, briefcaseMat, this.agentCount);

    this.scene.add(
      this.simTorsoInst,
      this.simHeadInst,
      this.simHairInst,
      this.simLeftArmInst,
      this.simRightArmInst,
      this.simLeftLegInst,
      this.simRightLegInst,
      this.simBackpackInst,
      this.simBriefcaseInst,
    );
    this.buildAchievementGarden();
    this.syncAchievementGarden(this.sim.unlockedGardenIds);
    this.initAgents();
    this.buildRainAndUmbrellas();
    this.syncWeather(this.sim.weather);

    // Celebration particles (1 draw call!)
    const partGeo = new THREE.BoxGeometry(0.18, 0.05, 0.18);
    const partMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });
    this.particleInst = new THREE.InstancedMesh(partGeo, partMat, this.maxParticles);
    this.particleInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.scene.add(this.particleInst);
    for (let i = 0; i < this.maxParticles; i++) {
      this.particles.push({ x: 0, y: -50, z: 0, vx: 0, vy: 0, vz: 0, life: 1, maxLife: 0, rotSpeed: 0 });
    }
    this.hideAllParticles();

    this.syncBuildings();
    this.applySeasonPalette(this.sim.getSeason());

    this.installAidaCampus();

    this.bindEvents();
    this.animate();
  }

  private buildWater(): THREE.Mesh {
    const geo = new THREE.PlaneGeometry(240, 240);
    const mat = new THREE.MeshStandardMaterial({ color: 0x73bcc9, roughness: 0.34, metalness: 0.08 });
    // Polish wave: subtle procedural coastal ripples/shimmer (+0 draw calls)
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = this.waterUniforms.uTime;
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vWPos;")
        .replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;");
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", "#include <common>\nuniform float uTime;\nvarying vec3 vWPos;")
        .replace(
          "#include <dithering_fragment>",
          "float wRip = sin(length(vWPos.xz) * 0.9 - uTime * 2.1) * 0.5 + 0.5;\n" +
            "float wRip2 = sin((vWPos.x + vWPos.z) * 0.55 + uTime * 1.3) * 0.5 + 0.5;\n" +
            "float shore = smoothstep(46.0, 18.0, length(vWPos.xz));\n" +
            "gl_FragColor.rgb += vec3(0.07, 0.10, 0.11) * (wRip * 0.65 + wRip2 * 0.35) * shore;\n" +
            "#include <dithering_fragment>",
        );
    };
    mat.customProgramCacheKey = () => "hu-water-ripples-v1";
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = -0.85;
    mesh.receiveShadow = true;
    this.scene.add(mesh);
    return mesh;
  }

  private buildCoastalShoreline(): void {
    const stripW = GRID_SIZE * TILE_SIZE + 2.4;
    const zEdge = (GRID_MAX + 0.5) * TILE_SIZE;

    const shallowWater = new THREE.Mesh(
      new THREE.BoxGeometry(stripW, 0.14, TILE_SIZE + 0.8),
      new THREE.MeshStandardMaterial({ color: 0x3eb4c8, roughness: 0.22, metalness: 0.12 }),
    );
    shallowWater.position.set(0, 0.06, zEdge + 0.35);
    shallowWater.receiveShadow = true;

    const boardwalk = new THREE.Mesh(
      new THREE.BoxGeometry(stripW, 0.12, 0.75),
      MAT.limestone,
    );
    boardwalk.position.set(0, 0.1, zEdge - 0.95);
    boardwalk.receiveShadow = true;

    this.coastalGroup.add(shallowWater, boardwalk);
    this.scene.add(this.coastalGroup);
  }

  public syncScenarioVisuals(): void {
    if (this.aida) {
      this.coastalGroup.visible = false;
      return;
    }
    this.coastalGroup.visible = this.sim.scenario === "denizKenari";
  }

  private buildCollegiateIsland(): THREE.Mesh {
    const islandSize = GRID_SIZE * TILE_SIZE + 4.8;
    const islandGroup = new THREE.Group();

    // Cut-stone retaining embankment + red-brick campus quad avenues (merged into minimal draw calls)
    const env = new BuildingBuilder();
    env.add("limestoneWarm", new THREE.BoxGeometry(islandSize + 1.2, 1.3, islandSize + 1.2), [0, -0.7, 0], [0, 0, 0], true, 30);

    // Red-brick paved main quad avenues with cream limestone curb borders
    const mainLen = GRID_SIZE * TILE_SIZE;
    env.add("limestone", new THREE.BoxGeometry(mainLen + 0.4, 0.04, 2.05), [0, 0.015, 1], [0, 0, 0], false);
    env.add("limestone", new THREE.BoxGeometry(2.05, 0.04, mainLen + 0.4), [1, 0.015, 0], [0, 0, 0], false);
    env.add("plazaBrick", new THREE.BoxGeometry(mainLen, 0.055, 1.65), [0, 0.025, 1], [0, 0, 0], false);
    env.add("plazaBrick", new THREE.BoxGeometry(1.65, 0.055, mainLen), [1, 0.025, 0], [0, 0, 0], false);
    env.build(islandGroup);

    // Main sunlit collegiate lawn (kept separate so season palette can tint it)
    const grassMat = new THREE.MeshStandardMaterial({ color: 0x99bf7b, roughness: 0.92 });
    const grass = new THREE.Mesh(new THREE.BoxGeometry(islandSize, 0.3, islandSize), grassMat);
    grass.position.y = -0.15;
    grass.receiveShadow = true;
    islandGroup.add(grass);

    // Instanced Perimeter Trees (plane/oak + cypress) -> 3 draw calls for 32 trees!
    const treeRing = GRID_SIZE * TILE_SIZE * 0.5 + 1.35;
    const treeCoords: [number, number][] = [];
    for (let i = -7; i <= 7; i += 2) {
      treeCoords.push([i * 2.1, -treeRing], [i * 2.1, treeRing], [-treeRing, i * 2.1], [treeRing, i * 2.1]);
    }
    const trunkInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.11, 0.16, 0.9, 6), MAT.oak, treeCoords.length);
    trunkInst.castShadow = true;

    const roundCoords: [number, number, number][] = [];
    const coneCoords: [number, number, number][] = [];
    const dummy = new THREE.Object3D();

    treeCoords.forEach(([x, z], idx) => {
      const s = 0.88 + Math.abs(Math.sin(x * 1.7 + z * 2.3)) * 0.42;
      dummy.position.set(x, 0.45 * s, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      trunkInst.setMatrixAt(idx, dummy.matrix);
      if (Math.sin(x * 3.1 + z) > -0.2) roundCoords.push([x, z, s]);
      else coneCoords.push([x, z, s]);
    });
    trunkInst.instanceMatrix.needsUpdate = true;
    islandGroup.add(trunkInst);

    this.treeRoundCount = roundCoords.length;
    this.treeConeCount = coneCoords.length;
    this.treeRoundInst = new THREE.InstancedMesh(
      new THREE.DodecahedronGeometry(0.76, 0),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.88 }),
      Math.max(1, roundCoords.length),
    );
    this.treeRoundInst.castShadow = true;
    roundCoords.forEach(([x, z, s], i) => {
      dummy.position.set(x, 1.32 * s, z);
      dummy.rotation.set(0, x, 0);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      this.treeRoundInst.setMatrixAt(i, dummy.matrix);
    });
    this.treeRoundInst.instanceMatrix.needsUpdate = true;
    islandGroup.add(this.treeRoundInst);

    this.treeConeInst = new THREE.InstancedMesh(
      new THREE.ConeGeometry(0.64, 1.55, 7),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.88 }),
      Math.max(1, coneCoords.length),
    );
    this.treeConeInst.castShadow = true;
    coneCoords.forEach(([x, z, s], i) => {
      dummy.position.set(x, 1.48 * s, z);
      dummy.rotation.set(0, z, 0);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      this.treeConeInst.setMatrixAt(i, dummy.matrix);
    });
    this.treeConeInst.instanceMatrix.needsUpdate = true;
    islandGroup.add(this.treeConeInst);

    // Instanced Trimmed Collegiate Hedges along quad avenues -> 1 draw call!
    const hedgeCoords: [number, number, number][] = [
      [-5, -0.25, 0], [-5, 2.25, 0], [5, -0.25, 0], [5, 2.25, 0],
      [-9, -0.25, 0], [9, 2.25, 0], [-0.25, -5, Math.PI / 2], [2.25, -5, Math.PI / 2],
      [-0.25, 5, Math.PI / 2], [2.25, 5, Math.PI / 2], [-0.25, 9, Math.PI / 2], [2.25, -9, Math.PI / 2],
    ];
    const hedgeInst = new THREE.InstancedMesh(
      new THREE.BoxGeometry(1.4, 0.42, 0.36),
      new THREE.MeshStandardMaterial({ color: 0x4b7f48, roughness: 0.9 }),
      hedgeCoords.length,
    );
    hedgeInst.castShadow = true;
    hedgeInst.receiveShadow = true;
    hedgeCoords.forEach(([x, z, ry], i) => {
      dummy.position.set(x, 0.21, z);
      dummy.rotation.set(0, ry, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      hedgeInst.setMatrixAt(i, dummy.matrix);
    });
    hedgeInst.instanceMatrix.needsUpdate = true;
    islandGroup.add(hedgeInst);

    // Instanced Wrought-Iron Collegiate Street Lamps -> 2 draw calls for 10 lamps!
    const lampCoords: [number, number][] = [
      [-6, -0.1], [-2, -0.1], [4, -0.1], [8, -0.1], [12, -0.1],
      [-0.1, -6], [-0.1, -2], [-0.1, 4], [-0.1, 8], [-0.1, 12],
    ];
    const poleInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.04, 0.065, 1.45, 6), MAT.iron, lampCoords.length);
    const bulbInst = new THREE.InstancedMesh(new THREE.SphereGeometry(0.13, 8, 8), lampBulbMat, lampCoords.length);
    lampCoords.forEach(([lx, lz], i) => {
      dummy.position.set(lx, 0.72, lz);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      poleInst.setMatrixAt(i, dummy.matrix);
      dummy.position.set(lx, 1.52, lz);
      dummy.updateMatrix();
      bulbInst.setMatrixAt(i, dummy.matrix);
    });
    poleInst.instanceMatrix.needsUpdate = true;
    bulbInst.instanceMatrix.needsUpdate = true;
    islandGroup.add(poleInst, bulbInst);

    this.scene.add(islandGroup);
    return grass;
  }

  private buildGridOverlay(): THREE.LineSegments {
    const pts: number[] = [];
    const min = GRID_MIN * TILE_SIZE;
    const max = (GRID_MAX + 1) * TILE_SIZE;
    for (let i = GRID_MIN; i <= GRID_MAX + 1; i++) {
      const p = i * TILE_SIZE;
      pts.push(p, 0.05, min, p, 0.05, max);
      pts.push(min, 0.05, p, max, 0.05, p);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    const lines = new THREE.LineSegments(
      geo,
      new THREE.LineBasicMaterial({ color: 0x385240, transparent: true, opacity: 0.28 }),
    );
    this.scene.add(lines);
    return lines;
  }

  private disposeGroupGeometries(group: THREE.Object3D): void {
    group.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
        obj.geometry?.dispose();
      }
    });
  }

  public syncBuildings(): void {
    const currentUids = new Set(this.sim.buildings.map((b) => b.uid));

    for (const [uid, entry] of this.buildingMeshes.entries()) {
      if (!currentUids.has(uid)) {
        this.buildingsGroup.remove(entry.group);
        this.disposeGroupGeometries(entry.group);
        this.buildingMeshes.delete(uid);
      }
    }

    for (const b of this.sim.buildings) {
      const existing = this.buildingMeshes.get(b.uid);
      const prevSyn = existing?.group.userData.synergyId as string | undefined;
      if (existing && prevSyn === b.synergyId) continue;
      if (existing) {
        this.buildingsGroup.remove(existing.group);
        this.disposeGroupGeometries(existing.group);
        this.buildingMeshes.delete(b.uid);
      }
      const built = this.createCollegiateBuilding(b);
      built.group.userData.synergyId = b.synergyId;
      this.buildingsGroup.add(built.group);
      this.buildingMeshes.set(b.uid, built);
      if (this.buildingsSyncedOnce && !existing) {
        const [fw, fd] = this.sim.getFootprint(b.type, b.rotation);
        this.emitBuildDust((b.x + fw * 0.5) * TILE_SIZE, (b.z + fd * 0.5) * TILE_SIZE, Boolean(b.synergyId));
      }
    }
    this.buildingsSyncedOnce = true;
    this.syncAidaLots();
  }

  /** Reflects simulation buildings on the AIDA lots (badges, rings, synergy links). */
  /** Screen positions for the small lot labels (main lots, as in the approved preview). */
  public getAidaLabelPoints(): { id: number; text: string; x: number; y: number; visible: boolean; portrait?: boolean }[] {
    if (!this.aida || !this.aida.ready) return [];
    const w = this.host.clientWidth || window.innerWidth;
    const h = this.host.clientHeight || window.innerHeight;
    const ids = [0, 1, 2, 9].filter((id) => this.labelBuiltLots.has(id));
    const portrait = isPortraitViewport(w, h);
    const v = new THREE.Vector3();
    return ids.map((id) => {
      const lot = AIDA_LOTS.find((l) => l.id === id)!;
      // Portrait: anchor labels on the ground in front of the lot so they sit on paths, not on roofs.
      if (portrait) v.set(lot.xz[0], 0.1, lot.xz[1] + 4.6);
      else v.set(lot.xz[0], 7.4, lot.xz[1]);
      v.project(this.camera);
      return { id, text: lot.name, x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h, visible: v.z < 1 && this.cameraMode === "orbit", portrait };
    });
  }

  public isAidaCampus(): boolean {
    return this.aida !== null;
  }

  public syncAidaLots(): void {
    if (!this.aida) return;
    if (!this.lotMarkers) {
      this.lotMarkers = new AidaLotMarkers();
      this.aida.root.add(this.lotMarkers.group);
    }
    const refs = this.sim.buildings.map((b) => ({ uid: b.uid, type: b.type, x: b.x, z: b.z, rotation: b.rotation }));
    this.lotAssign = assignBuildingsToLots(refs, (b) => this.sim.getFootprint(b.type, b.rotation));
    const lotOfUid = new Map<string, number>();
    for (const [id, list] of this.lotAssign) for (const b of list) lotOfUid.set(b.uid, id);
    const state = new Map<number, LotVisualState>();
    for (const lot of AIDA_LOTS) {
      const list = this.lotAssign.get(lot.id) ?? [];
      state.set(lot.id, { count: list.length, synergy: false, mismatch: list.filter((b) => b.type !== lot.gameType).length });
    }
    const links: [number, number][] = [];
    for (const syn of this.sim.synergyInstances ?? []) {
      const ids = syn.buildingUids.map((u) => lotOfUid.get(u)).filter((v): v is number => v !== undefined);
      for (const id of ids) { const st = state.get(id); if (st) st.synergy = true; }
      if (ids.length === 2 && ids[0] !== ids[1]) links.push([ids[0], ids[1]]);
    }
    this.lotMarkers.update(state, links);
    this.applyGrowthVisuals(state);
    this.syncUniversityStyle();
  }

  private syncUniversityStyle(): void {
    if (!this.aida?.campusRoot) return;
    const profile = this.sim.state.profile === "vakif" ? "vakif" : "devlet";
    if (this.lastUniversityStyle === profile && this.growthVisualsSyncedOnce) return;
    applyUniversityStyle(this.aida.campusRoot, this.aida.root, profile);
    this.lastUniversityStyle = profile;
  }

  /** Lots shown with their AIDA building, the unlocked land, and camera framing for the current growth stage. */
  private applyGrowthVisuals(state: Map<number, LotVisualState>): void {
    const unlocked = this.sim.getUnlockedLots();
    const legacy = this.sim.growthLegacy;
    const built = new Set<number>();
    for (const lot of AIDA_LOTS) {
      const st = state.get(lot.id);
      if (st && st.count > 0) built.add(lot.id);
      // Display-only lot (Akademik Ofis) has no game building: it appears as part of its land once that land is open.
      if (lot.accepts === false && (legacy || unlocked.has(lot.id))) built.add(lot.id);
    }
    if (this.growthVisuals?.isReady) {
      this.growthVisuals.apply({ built, unlocked, legacy }, this.growthVisualsSyncedOnce);
      this.growthVisualsSyncedOnce = true;
    }
    const frameLots = legacy ? new Set(AIDA_LOTS.map((l) => l.id)) : new Set([...unlocked, ...built]);
    this.labelBuiltLots = built;
    if (this.landClip) {
      this.landClip.setClaimed(frameLots, legacy);
      const clip = this.landClip;
      if (this.aida) this.aida.studentVisibleFilter = legacy ? null : (x, z) => clip.isClaimedPoint(x, z, frameLots, false);
    }
    const key = [...frameLots].sort((a, b) => a - b).join(",");
    if (key !== this.growthFramedLots) {
      this.growthFramedLots = key;
      this.growthFraming = this.computeGrowthFraming(frameLots);
      if (this.aidaOrbitAz === null) this.resetAidaOpeningView();
    }
  }

  /**
   * Frames the unlocked land: keeps the approved azimuth/elevation, pans to the centre of the
   * unlocked lots and zooms in while the campus is small. Full land = the approved opening view.
   */
  private computeGrowthFraming(lots: Set<number>): { zoom: number; pan: THREE.Vector3 } | null {
    if (lots.size >= AIDA_LOTS.length) return null;
    const w = this.host.clientWidth || window.innerWidth;
    const h = this.host.clientHeight || window.innerHeight;
    const portrait = isPortraitViewport(w, h);
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (const lot of AIDA_LOTS) {
      if (!lots.has(lot.id)) continue;
      x0 = Math.min(x0, lot.xz[0] - 6.2); x1 = Math.max(x1, lot.xz[0] + 6.2);
      z0 = Math.min(z0, lot.xz[1] - 5.4); z1 = Math.max(z1, lot.xz[1] + 5.4);
    }
    if (!Number.isFinite(x0)) return null;
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    const probe = new THREE.OrthographicCamera();
    const base = applyAidaOpeningCamera(probe, w, h);
    probe.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(probe.matrixWorld).invert();
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const x of [x0, x1]) for (const z of [z0, z1]) for (const y of [0, 9]) {
      const v = new THREE.Vector3(x, y, z).applyMatrix4(inv);
      minX = Math.min(minX, v.x); maxX = Math.max(maxX, v.x);
      minY = Math.min(minY, v.y); maxY = Math.max(maxY, v.y);
    }
    const viewW = probe.right - probe.left;
    const viewH = probe.top - probe.bottom;
    // Leave room for the HUD: top bar and bottom build bar / cards.
    const usableW = portrait ? 0.94 : 0.9;
    const usableH = portrait ? 0.56 : 0.74;
    const fit = Math.min((viewW * usableW) / (maxX - minX), (viewH * usableH) / (maxY - minY));
    const zoom = Math.max(1, Math.min(portrait ? 3.2 : 2.4, fit));
    void base;
    return { zoom, pan: new THREE.Vector3(cx, 0, cz) };
  }

  public getLotAssignment(): Map<number, { uid: string; type: BuildingId; x: number; z: number; rotation: number }[]> {
    return this.lotAssign;
  }

  /** Free engine cell for a new building of `type` on `lot`: inside the lot block first (synergy-friendly spot preferred), then anywhere. */
  public findCellForLot(lot: AidaLot, type: BuildingId): { x: number; z: number; rotation: number } | null {
    const k = lotBlock(lot);
    let best: { x: number; z: number; rotation: number } | null = null;
    let bestScore = -Infinity;
    for (const rotation of [0, 1]) {
      for (let x = k.x0; x <= k.x1; x++) {
        for (let z = k.z0; z <= k.z1; z++) {
          if (!this.sim.canPlace(type, x, z, rotation).ok) continue;
          const syn = this.sim.previewSynergyAt(type, x, z, rotation);
          const score = (syn ? 100 : 0) + (rotation === 0 ? 0.5 : 0) - Math.hypot(x - (k.x0 + k.x1) / 2, z - (k.z0 + k.z1) / 2) * 0.1;
          if (score > bestScore) { bestScore = score; best = { x, z, rotation }; }
        }
      }
    }
    if (best) return best;
    for (const rotation of [0, 1]) {
      for (let x = -8; x <= 7; x++) for (let z = -8; z <= 7; z++) {
        if (!this.sim.cellOnUnlockedLand(x, z)) continue;
        if (this.sim.canPlace(type, x, z, rotation).ok) return { x, z, rotation };
      }
    }
    return null;
  }

  private aidaPreviewLotId: number | null = null;

  private isAidaLotBuildable(lot: AidaLot): boolean {
    const tool = this.selectedTool as BuildingId;
    if (!tool || (tool as string) === "erase") return false;
    if (!this.sim.isLotUnlocked(lot.id)) return false;
    if (lot.accepts === false || lot.gameType !== tool) return false;
    return !!this.findCellForLot(lot, tool);
  }

  private handleAidaBuildClick(lot: AidaLot | null, erase: boolean): void {
    if (!lot) {
      this.onAidaNotice?.("Select a lot.", "info");
      return;
    }
    if (erase) {
      const list = this.lotAssign.get(lot.id) ?? [];
      const b = list[list.length - 1];
      if (!b) {
        this.onAidaNotice?.(`There is no building to remove on ${lot.name}.`, "warn");
        return;
      }
      this.onEraseAction?.(b.x, b.z);
      return;
    }
    const tool = this.selectedTool as BuildingId;
    if (!this.sim.isLotUnlocked(lot.id)) {
      this.onAidaNotice?.(this.sim.lockedLotMessage(lot.id), "warn");
      this.aida?.highlightLot(lot);
      return;
    }
    if (lot.accepts === false || lot.gameType !== tool) {
      const targets = lotsForType(tool).map((l) => l.name).join(", ");
      this.onAidaNotice?.(targets ? `This lot is ${lot.name}. The selected building can be placed on: ${targets}.` : `This lot is ${lot.name}; it has no separate in-game counterpart.`, "warn");
      this.aida?.highlightLot(lot);
      return;
    }
    const cell = this.findCellForLot(lot, tool);
    if (!cell) {
      const probe = this.sim.canPlace(tool, lot ? 0 : 0, 0, 0);
      this.onAidaNotice?.(probe.reason && probe.reason !== "This space is occupied" ? probe.reason : "There is no remaining space on campus for this building.", "warn");
      return;
    }
    this.onPlaceAction?.(tool, cell.x, cell.z, cell.rotation);
    this.aida?.highlightLot(lot);
  }

  /** Builds Anadolu Üniversitesi + British Red-Brick / Ivy League Collegiate buildings with merged geometries! */
  private createCollegiateBuilding(b: ExtendedBuilding): {
    group: THREE.Group;
    scaleAnim: number;
    clockHand?: THREE.Object3D;
    flag?: THREE.Object3D;
  } {
    const [fw, fd] = this.sim.getFootprint(b.type, b.rotation);
    const w = fw * TILE_SIZE - 0.16;
    const d = fd * TILE_SIZE - 0.16;
    const cx = (b.x + fw * 0.5) * TILE_SIZE;
    const cz = (b.z + fd * 0.5) * TILE_SIZE;

    const group = new THREE.Group();
    group.position.set(cx, 0, cz);

    const inner = new THREE.Group();
    inner.rotation.y = (b.rotation * Math.PI) / 2;
    group.add(inner);

    const bb = new BuildingBuilder();
    // Cut-limestone foundation plinth
    bb.add("limestoneWarm", new THREE.BoxGeometry(w + 0.1, 0.16, d + 0.1), [0, 0.08, 0], [0, 0, 0], true, 35);

    let clockHand: THREE.Object3D | undefined;
    let flag: THREE.Object3D | undefined;

    switch (b.type) {
      case "derslik": {
        const h = 2.35;
        const bw = w * 0.88;
        const bd = d * 0.82;
        bb.add("brick", new THREE.BoxGeometry(bw, h, bd), [0, h * 0.5 + 0.14, 0]);
        bb.add("window", new THREE.BoxGeometry(bw * 0.92, 0.28, 0.06), [0, 0.95, bd * 0.5 + 0.02], [0, 0, 0], false);
        bb.add("window", new THREE.BoxGeometry(bw * 0.92, 0.28, 0.06), [0, 1.85, bd * 0.5 + 0.02], [0, 0, 0], false);
        bb.add("window", new THREE.BoxGeometry(bw * 0.92, 0.28, 0.06), [0, 0.95, -bd * 0.5 - 0.02], [0, 0, 0], false);
        bb.add("window", new THREE.BoxGeometry(bw * 0.92, 0.28, 0.06), [0, 1.85, -bd * 0.5 - 0.02], [0, 0, 0], false);
        for (const ix of [-1.15, -0.55, 0.55, 1.15]) {
          bb.add("oak", new THREE.BoxGeometry(0.06, h * 0.86, 0.08), [ix, h * 0.5 + 0.16, bd * 0.5 + 0.08], [0, 0, 0], false);
        }
        bb.add("oak", new THREE.BoxGeometry(0.62, 1.05, 0.08), [0, 0.68, bd * 0.5 + 0.03], [0, 0, 0], false);
        bb.addModernRoof(bw, bd, h + 0.22, "green");
        break;
      }

      case "kule": {
        const h = 5.15;
        bb.add("brick", new THREE.BoxGeometry(1.28, h, 1.28), [0, h * 0.5 + 0.14, 0]);
        bb.add("glassDome", new THREE.BoxGeometry(0.92, h * 0.78, 0.08), [0, h * 0.48 + 0.2, 0.66], [0, 0, 0], false);
        bb.add("glassDome", new THREE.BoxGeometry(0.08, h * 0.78, 0.92), [0.66, h * 0.48 + 0.2, 0], [0, 0, 0], false);
        bb.add("slate", new THREE.BoxGeometry(1.36, 0.08, 1.36), [0, 1.7, 0], [0, 0, 0], false);
        bb.add("slate", new THREE.BoxGeometry(1.36, 0.08, 1.36), [0, 3.15, 0], [0, 0, 0], false);
        bb.add("tileRoof", new THREE.BoxGeometry(1.85, 0.12, 1.85), [0, h + 0.28, 0]);
        bb.add("limestone", new THREE.BoxGeometry(1.7, 0.1, 1.7), [0, h + 0.4, 0], [0, 0, 0], false);
        bb.add("glassDome", new THREE.BoxGeometry(1.42, 0.55, 1.42), [0, h + 0.72, 0], [0, 0, 0], false);

        if (b.synergyId === "saatKulesi") {
          const faceOffsets: [number, number, number, number][] = [
            [0, h + 0.72, 0.74, 0],
            [0, h + 0.72, -0.74, Math.PI],
            [0.74, h + 0.72, 0, Math.PI / 2],
            [-0.74, h + 0.72, 0, -Math.PI / 2],
          ];
          for (const [fx, fy, fz, ry] of faceOffsets) {
            bb.add("slate", new THREE.BoxGeometry(0.62, 0.62, 0.05), [fx, fy, fz], [0, ry, 0], false);
            bb.add("gold", new THREE.BoxGeometry(0.5, 0.5, 0.06), [fx, fy, fz], [0, ry, 0], false);
          }
          const hand = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.04), MAT.iron);
          hand.position.set(0, h + 0.78, 0.8);
          inner.add(hand);
          clockHand = hand;

          const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.9, 6), MAT.gold);
          pole.position.set(0, h + 1.35, 0);
          const flagMesh = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.3, 0.04), MAT.festiveRed);
          flagMesh.position.set(0.28, 0.28, 0);
          pole.add(flagMesh);
          inner.add(pole);
          flag = flagMesh;
        }
        break;
      }

      case "laboratuvar": {
        const h = 2.15;
        const bw = w * 0.9;
        const bd = d * 0.86;
        bb.add("limestone", new THREE.BoxGeometry(bw, h, bd), [0, h * 0.5 + 0.14, 0]);
        bb.add("window", new THREE.BoxGeometry(bw * 0.86, 0.72, 0.08), [0, 1.22, bd * 0.5 + 0.02], [0, 0, 0], false);
        bb.add("window", new THREE.BoxGeometry(bw * 0.86, 0.72, 0.08), [0, 1.22, -bd * 0.5 - 0.02], [0, 0, 0], false);
        bb.add("iron", new THREE.CylinderGeometry(0.12, 0.14, 0.55, 8), [bw * 0.28, h + 0.55, -bd * 0.18], [0, 0, 0], false);
        if (b.synergyId === "arastirmaEnstitusu") {
          bb.add("glassDome", new THREE.BoxGeometry(bw * 0.46, 0.42, bd * 0.4), [0, h + 0.48, 0], [0, 0, 0], false);
        }
        bb.addModernRoof(bw, bd, h + 0.22, "solar");
        break;
      }

      case "kutuphane": {
        const h = 2.7;
        const bw = w * 0.9;
        const bd = d * 0.84;
        bb.add("brick", new THREE.BoxGeometry(bw, h, bd), [0, h * 0.5 + 0.14, 0]);
        bb.add("glassDome", new THREE.BoxGeometry(bw * 0.92, h * 0.78, 0.08), [0, h * 0.52 + 0.1, bd * 0.5 + 0.02], [0, 0, 0], false);
        bb.add("glassDome", new THREE.BoxGeometry(bw * 0.92, h * 0.78, 0.08), [0, h * 0.52 + 0.1, -bd * 0.5 - 0.02], [0, 0, 0], false);
        for (const ix of [-1.05, -0.35, 0.35, 1.05]) {
          bb.add("slate", new THREE.BoxGeometry(0.06, h * 0.78, 0.1), [ix, h * 0.52 + 0.1, bd * 0.5 + 0.06], [0, 0, 0], false);
        }
        bb.add("slate", new THREE.BoxGeometry(bw * 0.94, 0.06, 0.1), [0, h * 0.52 + 0.1, bd * 0.5 + 0.06], [0, 0, 0], false);
        bb.add("oak", new THREE.BoxGeometry(0.7, 1.15, 0.08), [0, 0.74, bd * 0.5 + 0.04], [0, 0, 0], false);
        if (b.synergyId === "calismaKompleksi") {
          bb.add("glassDome", new THREE.BoxGeometry(bw * 0.4, 0.5, bd * 0.34), [0, h + 0.55, 0], [0, 0, 0], false);
        }
        bb.addModernRoof(bw + 0.2, bd + 0.15, h + 0.24, "skylight");
        break;
      }

      case "yurt": {
        const h = 3.15;
        const bw = w * 0.86;
        const bd = d * 0.82;
        bb.add("brickWarm", new THREE.BoxGeometry(bw, h * 0.62, bd), [0, h * 0.31 + 0.14, 0]);
        bb.add("limestone", new THREE.BoxGeometry(bw * 0.86, h * 0.42, bd * 0.86), [0, h * 0.78 + 0.1, 0]);
        for (let floor = 0; floor < 3; floor++) {
          bb.add("oak", new THREE.BoxGeometry(bw * 0.9, 0.08, 0.28), [0, 0.7 + floor * 0.9, bd * 0.5 + 0.12], [0, 0, 0], false);
          for (const ix of [-0.9, 0, 0.9]) {
            bb.add("window", new THREE.BoxGeometry(0.42, 0.48, 0.07), [ix, 0.95 + floor * 0.9, bd * 0.5 + 0.02], [0, 0, 0], false);
          }
        }
        bb.addModernRoof(bw * 0.9, bd * 0.9, h + 0.22, "green");
        break;
      }

      case "kafe": {
        const h = 1.55;
        const bw = w * 0.86;
        const bd = d * 0.78;
        bb.add("limestone", new THREE.BoxGeometry(bw, h, bd), [0, h * 0.5 + 0.14, 0]);
        bb.add("glassDome", new THREE.BoxGeometry(bw * 0.9, h * 0.72, 0.07), [0, 0.9, bd * 0.5 + 0.02], [0, 0, 0], false);
        bb.add("glassDome", new THREE.BoxGeometry(0.07, h * 0.72, bd * 0.86), [bw * 0.5 + 0.02, 0.9, 0], [0, 0, 0], false);
        bb.add("glassDome", new THREE.BoxGeometry(0.07, h * 0.72, bd * 0.86), [-bw * 0.5 - 0.02, 0.9, 0], [0, 0, 0], false);
        bb.add("oak", new THREE.BoxGeometry(bw * 0.95, 0.08, 0.7), [0, 1.42, bd * 0.5 + 0.42], [0, 0, 0], false);
        for (const ix of [-0.7, 0.7]) {
          bb.add("oak", new THREE.BoxGeometry(0.07, 1.15, 0.07), [ix, 0.78, bd * 0.5 + 0.7], [0, 0, 0], false);
        }
        if (b.synergyId === "yasamMerkezi") {
          for (const ix of [-0.9, 0, 0.9]) {
            bb.add("fairyBulb", new THREE.SphereGeometry(0.1, 6, 6), [ix, 1.55, bd * 0.5 + 0.55], [0, 0, 0], false);
          }
        }
        bb.addModernRoof(bw, bd, h + 0.2, "cantilever");
        break;
      }

      case "avlu": {
        bb.add("limestone", new THREE.BoxGeometry(w - 0.1, 0.08, d - 0.1), [0, 0.18, 0], [0, 0, 0], false);
        bb.add("limestone", new THREE.BoxGeometry(w * 0.28, 0.06, d - 0.3), [0, 0.22, 0], [0, 0, 0], false);
        bb.add("waterPool", new THREE.BoxGeometry(1.35, 0.08, 1.35), [0, 0.16, 0], [0, 0, 0], false);
        bb.add("oak", new THREE.BoxGeometry(1.7, 0.07, 1.7), [0, 1.35, 0], [0, 0, 0], false);
        for (const sx of [-0.72, 0.72]) {
          for (const sz of [-0.72, 0.72]) {
            bb.add("iron", new THREE.BoxGeometry(0.06, 1.15, 0.06), [sx, 0.78, sz], [0, 0, 0], false);
          }
        }
        bb.add("oak", new THREE.BoxGeometry(0.82, 0.18, 0.26), [-1.2, 0.32, 1.15], [0, 0, 0], false);
        bb.add("oak", new THREE.BoxGeometry(0.82, 0.18, 0.26), [1.2, 0.32, -1.15], [0, 0, 0], false);
        break;
      }

      case "amfi": {
        bb.add("limestone", new THREE.CylinderGeometry(w * 0.47, w * 0.49, 0.28, 16), [0, 0.28, 0]);
        bb.add("limestone", new THREE.CylinderGeometry(w * 0.34, w * 0.4, 0.55, 16, 1, false, 0, Math.PI), [0, 0.58, 0.1]);
        bb.add("limestone", new THREE.SphereGeometry(1.15, 12, 7, 0, Math.PI, 0, Math.PI * 0.48), [0, 0.7, -0.72], [0, Math.PI, 0]);
        bb.add("iron", new THREE.BoxGeometry(0.06, 1.15, 0.06), [-0.85, 0.85, -0.85], [0.25, 0, 0], false);
        bb.add("iron", new THREE.BoxGeometry(0.06, 1.15, 0.06), [0.85, 0.85, -0.85], [0.25, 0, 0], false);
        bb.add("iron", new THREE.BoxGeometry(1.8, 0.05, 0.05), [0, 1.35, -1.05], [0, 0, 0], false);
        if (b.synergyId === "senlikAmfisi") {
          for (const fx of [-1.05, -0.35, 0.35, 1.05]) {
            bb.add("gold", new THREE.ConeGeometry(0.17, 0.34, 4), [fx, 1.9, 0.35], [Math.PI, 0, 0], false);
          }
        }
        break;
      }

      case "spor": {
        bb.add("turf", new THREE.BoxGeometry(w * 0.94, 0.12, d * 0.9), [0, 0.2, 0], [0, 0, 0], false);
        bb.add("slate", new THREE.BoxGeometry(w * 0.88, 0.1, 0.95), [0, 1.15, -d * 0.32], [-0.28, 0, 0]);
        bb.add("oak", new THREE.BoxGeometry(w * 0.84, 0.06, 0.88), [0, 1.02, -d * 0.3], [-0.28, 0, 0], false);
        bb.add("iron", new THREE.BoxGeometry(0.08, 0.95, 0.08), [-w * 0.36, 0.62, -d * 0.18], [0, 0, 0], false);
        bb.add("iron", new THREE.BoxGeometry(0.08, 0.95, 0.08), [w * 0.36, 0.62, -d * 0.18], [0, 0, 0], false);
        break;
      }
    }

    bb.build(inner);
    group.scale.set(0.05, 0.05, 0.05);
    return { group, scaleAnim: 0, clockHand, flag };
  }

  private initAgents(): void {
    const studentTops = [0xc94f35, 0x2b7a9b, 0xe0a12d, 0x447a57, 0x7c4f9c, 0xd14d6c, 0x3c6997, 0xd97538];
    const facultyBlazers = [0x1e3a5f, 0x5c4636, 0x2c473e, 0x3b4252];
    const adminCoats = [0x333a45, 0x6b2737, 0x4a5568];
    const pantsPalette = [0x2b3440, 0x3d4856, 0x4a3f35, 0x243447];
    const skinTones = [0xf5d0b5, 0xeec09e, 0xdba682, 0xc78d69];
    const hairTones = [0x241d19, 0x4a3324, 0x6e4f35, 0x1a1a1d, 0x8a6d4b];
    const backpackTones = [0xe63946, 0x1d3557, 0xf4a261, 0x2a9d8f, 0x6d597a, 0xe9c46a];
    const briefcaseTones = [0x5c3824, 0x262930, 0x704225];

    const col = new THREE.Color();
    this.agents = [];

    for (let i = 0; i < this.agentCount; i++) {
      const mod = i % 10;
      const kind: SimRoleKind = mod === 0 || mod === 5 ? "faculty" : mod === 9 ? "admin" : "student";
      const topHex =
        kind === "faculty"
          ? facultyBlazers[i % facultyBlazers.length]
          : kind === "admin"
            ? adminCoats[i % adminCoats.length]
            : studentTops[i % studentTops.length];

      const angle = Math.random() * Math.PI * 2;
      const radius = 2 + Math.random() * 11;
      const target = this.pickAgentWaypoint();
      const unit = SIM_UNITS[(i * 3) % SIM_UNITS.length];
      const roleLabel =
        kind === "faculty"
          ? SIM_ACADEMIC_TITLES[i % SIM_ACADEMIC_TITLES.length]
          : kind === "admin"
            ? SIM_ADMIN_TITLES[i % SIM_ADMIN_TITLES.length]
            : `Year ${(i % 4) + 1} Student`;
      // Title holders show their title only; no personal names.

      this.agents.push({
        index: i,
        x: Math.cos(angle) * radius,
        z: Math.sin(angle) * radius,
        tx: target[0],
        tz: target[1],
        yaw: angle,
        speed: (kind === "student" ? 1.48 : 1.12) + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        kind,
        scale: kind === "student" ? 0.96 + (i % 3) * 0.04 : 1.08,
        name: roleLabel,
        roleLabel: kind === "faculty" ? "Faculty" : kind === "admin" ? "Staff" : "Student",
        unit,
        socialState: i % 9 === 0 ? "chat" : "walk",
        stateTimer: 2 + (i % 6),
        chatPartner: -1,
        speechIdx: i % 3,
      });

      col.setHex(topHex);
      this.simTorsoInst.setColorAt(i, col);
      this.simLeftArmInst.setColorAt(i, col);
      this.simRightArmInst.setColorAt(i, col);

      col.setHex(skinTones[i % skinTones.length]);
      this.simHeadInst.setColorAt(i, col);

      col.setHex(hairTones[i % hairTones.length]);
      this.simHairInst.setColorAt(i, col);

      col.setHex(pantsPalette[i % pantsPalette.length]);
      this.simLeftLegInst.setColorAt(i, col);
      this.simRightLegInst.setColorAt(i, col);

      col.setHex(backpackTones[i % backpackTones.length]);
      this.simBackpackInst.setColorAt(i, col);

      col.setHex(briefcaseTones[i % briefcaseTones.length]);
      this.simBriefcaseInst.setColorAt(i, col);
    }

    for (const inst of [
      this.simTorsoInst,
      this.simHeadInst,
      this.simHairInst,
      this.simLeftArmInst,
      this.simRightArmInst,
      this.simLeftLegInst,
      this.simRightLegInst,
      this.simBackpackInst,
      this.simBriefcaseInst,
    ]) {
      if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    }
  }

  /**
   * Polish wave (Red Blob Games style O(1) routing): send sims onto the hedge-lined campus avenues
   * (centred at x = 1.0 / z = 1.0) via Manhattan waypoints instead of straight lines through buildings.
   */
  private planAgentRoute(a: AgentData, tx: number, tz: number): void {
    const AV = 1.0;
    a.goalX = tx;
    a.goalZ = tz;
    a.tx = tx;
    a.tz = tz;
    a.routeStage = 0;
    if (Math.hypot(tx - a.x, tz - a.z) < 3.0) return;
    const dxAv = Math.abs(a.x - AV);
    const dzAv = Math.abs(a.z - AV);
    const onAvenue = dxAv < 1.0 || dzAv < 1.0;
    if (dxAv <= dzAv) {
      a.viaX = AV; a.viaZ = a.z;
      a.cornerX = AV; a.cornerZ = tz;
    } else {
      a.viaX = a.x; a.viaZ = AV;
      a.cornerX = tx; a.cornerZ = AV;
    }
    if (!onAvenue) {
      a.tx = a.viaX; a.tz = a.viaZ; a.routeStage = 1;
    } else {
      a.tx = a.cornerX; a.tz = a.cornerZ; a.routeStage = 2;
    }
  }

  private pickAgentWaypoint(): [number, number] {
    if (this.sim.buildings.length > 0 && Math.random() < 0.78) {
      const b = this.sim.buildings[Math.floor(Math.random() * this.sim.buildings.length)];
      const [fw, fd] = this.sim.getFootprint(b.type, b.rotation);
      return [
        (b.x + fw * 0.5) * TILE_SIZE + (Math.random() - 0.5) * 2.4,
        (b.z + fd * 0.5) * TILE_SIZE + (Math.random() - 0.5) * 2.4,
      ];
    }
    return [(Math.random() - 0.5) * 18, (Math.random() - 0.5) * 18];
  }

  public triggerCelebration(kind: "graduation" | "festival" | "bell" | "synergy"): void {
    if (kind === "bell") {
      for (const a of this.agents) {
        const [tx, tz] = this.pickAgentWaypoint();
        a.tx = tx;
        a.tz = tz;
      }
      return;
    }

    this.celebrationTimer = 6.5;
    const plaza = this.sim.buildings.find((b) => b.type === "avlu" || b.type === "amfi");
    const cx = plaza ? (plaza.x + 1) * TILE_SIZE : 1;
    const cz = plaza ? (plaza.z + 1) * TILE_SIZE : 1;

    this.agents.forEach((a, idx) => {
      if (idx % 2 === 0) {
        a.tx = cx + (Math.random() - 0.5) * 4.5;
        a.tz = cz + (Math.random() - 0.5) * 4.5;
      }
    });

    const colors =
      kind === "graduation"
        ? [0x1e293b, 0x0f172a, 0xd99b26, 0x1e3a8a]
        : kind === "synergy"
          ? [0xf59e0b, 0xfef08a, 0x38bdf8, 0x34d399]
          : [0xf43f5e, 0xf59e0b, 0x10b981, 0x3b82f6, 0xa855f7];

    for (let i = 0; i < this.maxParticles; i++) {
      const p = this.particles[i];
      p.x = cx + (Math.random() - 0.5) * 5.2;
      p.y = 0.7 + Math.random() * 0.8;
      p.z = cz + (Math.random() - 0.5) * 5.2;
      p.vx = (Math.random() - 0.5) * 2.8;
      p.vy = 3.6 + Math.random() * 3.8;
      p.vz = (Math.random() - 0.5) * 2.8;
      p.life = 0;
      p.maxLife = 2.2 + Math.random() * 2.2;
      p.rotSpeed = (Math.random() - 0.5) * 8;
      this.tmpColor.setHex(colors[i % colors.length]);
      this.particleInst.setColorAt(i, this.tmpColor);
    }
    this.particleCursor = 0;
    if (this.particleInst.instanceColor) this.particleInst.instanceColor.needsUpdate = true;
  }

  private hideAllParticles(): void {
    this.dummy.position.set(0, -50, 0);
    this.dummy.scale.setScalar(0.001);
    this.dummy.updateMatrix();
    for (let i = 0; i < this.maxParticles; i++) {
      this.particleInst.setMatrixAt(i, this.dummy.matrix);
    }
    this.particleInst.instanceMatrix.needsUpdate = true;
  }

  public applySeasonPalette(season: Season): void {
    if (this.aida) return; // AIDA palette stays as in the design package
    const grassMat = this.groundMesh.material as THREE.MeshStandardMaterial;
    const roundColors =
      season === "guz"
        ? [0xd47634, 0xc2542e, 0xde9e3c, 0x7b8f4e]
        : season === "bahar"
          ? [0xf4a8c4, 0x6cb05e, 0xf7c5da, 0x5c9e52]
          : [0x5e9c58, 0x4f8c4e, 0x6ba65f, 0x4c8549];

    const coneColors =
      season === "guz"
        ? [0x5c7c48, 0xb85830, 0x4f6e40]
        : [0x467f4d, 0x548f57, 0x3d7044];

    grassMat.color.setHex(season === "guz" ? 0xa9b873 : season === "bahar" ? 0x95cc7a : 0x8bc06d);

    const c = new THREE.Color();
    for (let i = 0; i < this.treeRoundCount; i++) {
      c.setHex(roundColors[i % roundColors.length]);
      this.treeRoundInst.setColorAt(i, c);
    }
    if (this.treeRoundInst.instanceColor) this.treeRoundInst.instanceColor.needsUpdate = true;

    for (let i = 0; i < this.treeConeCount; i++) {
      c.setHex(coneColors[i % coneColors.length]);
      this.treeConeInst.setColorAt(i, c);
    }
    if (this.treeConeInst.instanceColor) this.treeConeInst.instanceColor.needsUpdate = true;
  }

  public setSimSpeed(speed: 0 | 1 | 2): void {
    this.simSpeed = speed;
  }

  public setSelectedTool(tool: BuildingId | "erase" | null): void {
    this.aidaPreviewLotId = null;
    this.selectedTool = tool;
    this.touchPreviewCell = null;
    this.gridHelper.visible = tool !== null;
    this.rebuildGhostMesh();
  }

  public rotateTool(): void {
    this.rotation = (this.rotation + 1) % 4;
    this.rebuildGhostMesh();
  }

  private rebuildGhostMesh(): void {
    while (this.ghostGroup.children.length > 1) {
      this.ghostGroup.remove(this.ghostGroup.children[this.ghostGroup.children.length - 1]);
    }
    if (!this.selectedTool || this.selectedTool === "erase") {
      this.ghostGroup.visible = false;
      return;
    }
    const [fw, fd] = this.sim.getFootprint(this.selectedTool, this.rotation);
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(fw * TILE_SIZE - 0.16, 1.8, fd * TILE_SIZE - 0.16),
      this.ghostMat,
    );
    box.position.y = 0.9;
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(box.geometry), inkLineMat);
    box.add(edges);
    this.ghostGroup.add(box);
  }

  public transitionCameraTier(tier: 1 | 2 | 3): void {
    // AIDA: role changes keep the approved opening angle.
    if (this.aida) { this.keepAidaApprovedView(); return; }
    this.camAnim.startPos.copy(this.camera.position);
    this.camAnim.startTarget.copy(this.controls.target);

    if (tier === 1) {
      this.camAnim.endPos.set(22, 20.5, 23.5);
      this.camAnim.endTarget.set(0, 0.6, 0);
    } else if (tier === 2) {
      this.camAnim.endPos.set(14, 12.5, 16);
      this.camAnim.endTarget.set(0.5, 0.8, -0.5);
    } else {
      this.camAnim.endPos.set(8.2, 5.2, 9.5);
      this.camAnim.endTarget.set(0, 1.2, 0);
    }
    this.camAnim.elapsed = 0;
    this.camAnim.duration = 0.92;
    this.camAnim.active = true;
  }

  /** Smoothly pans the 3D OrbitControls camera to center on grid tile (gx, gz). */
  public panCameraToGrid(gx: number, gz: number): void {
    // AIDA: minimap clicks keep the approved angle and keep the island in frame.
    if (this.aida) { this.keepAidaApprovedView(); return; }
    const wx = Math.max(-16, Math.min(16, (gx + 0.5) * TILE_SIZE));
    const wz = Math.max(-16, Math.min(16, (gz + 0.5) * TILE_SIZE));
    const offset = this.camera.position.clone().sub(this.controls.target);
    this.camAnim.startPos.copy(this.camera.position);
    this.camAnim.startTarget.copy(this.controls.target);
    this.camAnim.endTarget.set(wx, 0.6, wz);
    this.camAnim.endPos.set(wx + offset.x, Math.max(5.5, offset.y + 0.6), wz + offset.z);
    this.camAnim.elapsed = 0;
    this.camAnim.duration = 0.36;
    this.camAnim.active = true;
  }

  /** Returns the current OrbitControls target in grid coordinates for the 2D Mini-Map. */
  public getCameraFocusGrid(): { gx: number; gz: number } {
    return {
      gx: this.controls.target.x / TILE_SIZE - 0.5,
      gz: this.controls.target.z / TILE_SIZE - 0.5,
    };
  }


  /** Kademe 3: Builds the 3D Achievement Garden using 3 InstancedMeshes (+3 draw calls total). */
  private buildAchievementGarden(): void {
    const count = GARDEN_MILESTONES.length;
    const baseGeo = new THREE.CylinderGeometry(0.55, 0.68, 0.34, 8);
    const baseMat = new THREE.MeshStandardMaterial({ color: 0xe2d5be, roughness: 0.85, metalness: 0.05 });
    this.gardenBaseInst = new THREE.InstancedMesh(baseGeo, baseMat, count);
    this.gardenBaseInst.castShadow = true;
    this.gardenBaseInst.receiveShadow = true;

    const canopyGeo = new THREE.DodecahedronGeometry(0.52, 0);
    const canopyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.72, metalness: 0.08 });
    this.gardenCanopyInst = new THREE.InstancedMesh(canopyGeo, canopyMat, count);
    this.gardenCanopyInst.castShadow = true;

    const crestGeo = new THREE.OctahedronGeometry(0.32, 0);
    const crestMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.3,
      metalness: 0.45,
      emissive: new THREE.Color(0xd97706),
      emissiveIntensity: 0.25,
    });
    this.gardenCrestInst = new THREE.InstancedMesh(crestGeo, crestMat, count);
    this.gardenCrestInst.castShadow = true;

    const col = new THREE.Color();
    const catColors: Record<string, number> = {
      agac: 0x3f8f4e,
      bank: 0x8b5a2b,
      heykel: 0x38bdf8,
      plaket: 0x94a3b8,
      yapi: 0x10b981,
      su_ogesi: 0x0ea5e9,
      anit: 0xf59e0b,
    };
    GARDEN_MILESTONES.forEach((m, i) => {
      col.setHex(catColors[m.category] ?? 0x4f9a5b);
      this.gardenCanopyInst.setColorAt(i, col);
    });
    if (this.gardenCanopyInst.instanceColor) this.gardenCanopyInst.instanceColor.needsUpdate = true;

    this.gardenBaseInst.frustumCulled = false;
    this.gardenCanopyInst.frustumCulled = false;
    this.gardenCrestInst.frustumCulled = false;
    this.scene.add(this.gardenBaseInst, this.gardenCanopyInst, this.gardenCrestInst);
  }


  /** Kademe 4: Builds zero-GC rain curtain (1 Points DC) + colorful sim umbrellas (1 InstancedMesh DC). */
  private buildRainAndUmbrellas(): void {
    // 1. Rain particle curtain (1 draw call)
    this.rainPositions = new Float32Array(this.rainCount * 3);
    for (let i = 0; i < this.rainCount; i++) {
      this.rainPositions[i * 3] = (Math.random() - 0.5) * 38;
      this.rainPositions[i * 3 + 1] = Math.random() * 22;
      this.rainPositions[i * 3 + 2] = (Math.random() - 0.5) * 38;
    }
    const rainGeo = new THREE.BufferGeometry();
    rainGeo.setAttribute("position", new THREE.BufferAttribute(this.rainPositions, 3));
    const rainMat = new THREE.PointsMaterial({
      color: 0xdbeafe,
      size: 0.16,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    this.rainPoints = new THREE.Points(rainGeo, rainMat);
    this.rainPoints.visible = false;
    this.rainPoints.frustumCulled = false;
    this.scene.add(this.rainPoints);

    // 2. Sim umbrellas (1 InstancedMesh draw call)
    const umbGeo = new THREE.ConeGeometry(0.32, 0.14, 8);
    const umbMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45, metalness: 0.12 });
    this.simUmbrellaInst = new THREE.InstancedMesh(umbGeo, umbMat, this.agentCount);
    this.simUmbrellaInst.frustumCulled = false;
    this.simUmbrellaInst.visible = false;
    const umbColors = [0xdc2626, 0x2563eb, 0xd97706, 0x059669, 0x7c3aed, 0xdb2777, 0x0f172a, 0x0891b2];
    const col = new THREE.Color();
    for (let i = 0; i < this.agentCount; i++) {
      col.setHex(umbColors[i % umbColors.length]);
      this.simUmbrellaInst.setColorAt(i, col);
    }
    if (this.simUmbrellaInst.instanceColor) this.simUmbrellaInst.instanceColor.needsUpdate = true;
    this.scene.add(this.simUmbrellaInst);
  }

  /** Kademe 4: Updates rain visibility, umbrella visibility, and wet reflective surface roughness. */
  public syncWeather(weather: WeatherKind): void {
    this.weatherMode = weather;
    const isRain = weather === "yagmurlu";
    const isCloudy = weather === "bulutlu";
    if (this.rainPoints) this.rainPoints.visible = isRain;
    if (this.simUmbrellaInst) this.simUmbrellaInst.visible = isRain && !this.aida;

    // Wet reflective campus walkways & plazas when raining
    MAT.plazaBrick.roughness = isRain ? 0.18 : isCloudy ? 0.65 : 0.9;
    MAT.plazaBrick.metalness = isRain ? 0.32 : 0.01;
    MAT.limestone.roughness = isRain ? 0.28 : 0.80;
    MAT.limestone.metalness = isRain ? 0.18 : 0.02;
    const grassMat = this.groundMesh.material as THREE.MeshStandardMaterial;
    grassMat.roughness = isRain ? 0.32 : 0.92;
    grassMat.metalness = isRain ? 0.15 : 0.0;
  }

  public getWeatherVisualState(): { weather: WeatherKind; rainVisible: boolean; umbrellasVisible: boolean; plazaRoughness: number } {
    return {
      weather: this.weatherMode,
      rainVisible: Boolean(this.rainPoints?.visible),
      umbrellasVisible: Boolean(this.simUmbrellaInst?.visible),
      plazaRoughness: MAT.plazaBrick.roughness,
    };
  }

  private updateRain(dt: number): void {
    if (!this.rainPoints || !this.rainPoints.visible) return;
    const pos = this.rainPositions;
    const fallSpeed = 16.5 * dt;
    const driftX = 1.8 * dt;
    for (let i = 0; i < this.rainCount; i++) {
      const idx = i * 3;
      pos[idx] += driftX;
      pos[idx + 1] -= fallSpeed;
      if (pos[idx + 1] < 0) {
        pos[idx + 1] = 18 + (i % 5);
        pos[idx] = ((i * 37) % 38) - 19;
      }
      if (pos[idx] > 19) pos[idx] -= 38;
    }
    const attr = this.rainPoints.geometry.getAttribute("position") as THREE.BufferAttribute;
    attr.needsUpdate = true;
  }

  /** Updates the 12 Achievement Garden slots based on unlocked milestone IDs. */
  public syncAchievementGarden(unlockedIds: Set<string>): void {
    if (!this.gardenBaseInst) return;
    const cols = 4;
    const spacing = 1.65;
    const ox = this.gardenCenter.x - ((cols - 1) * spacing) / 2;
    const oz = this.gardenCenter.z - (2 * spacing) / 2;

    GARDEN_MILESTONES.forEach((m, i) => {
      const cx = ox + (i % cols) * spacing;
      const cz = oz + Math.floor(i / cols) * spacing;
      const unlocked = unlockedIds.has(m.id);

      // Stone plinth (subtle pad when locked, raised pedestal when unlocked)
      this.dummy.position.set(cx, unlocked ? 0.18 : 0.04, cz);
      this.dummy.rotation.set(0, i * 0.4, 0);
      this.dummy.scale.set(unlocked ? 1 : 0.72, unlocked ? 1 : 0.25, unlocked ? 1 : 0.72);
      this.dummy.updateMatrix();
      this.gardenBaseInst.setMatrixAt(i, this.dummy.matrix);

      // Foliage / structure core
      if (unlocked) {
        this.dummy.position.set(cx, 0.92, cz);
        this.dummy.rotation.set(0, i * 0.7, 0);
        this.dummy.scale.set(1, m.category === "agac" ? 1.35 : 0.95, 1);
      } else {
        this.dummy.position.set(cx, -50, cz);
        this.dummy.scale.setScalar(0.001);
      }
      this.dummy.updateMatrix();
      this.gardenCanopyInst.setMatrixAt(i, this.dummy.matrix);

      // Golden crest on unlocked monuments
      if (unlocked) {
        this.dummy.position.set(cx, 1.68, cz);
        this.dummy.rotation.set(0, i * 0.5, 0);
        this.dummy.scale.setScalar(1);
      } else {
        this.dummy.position.set(cx, -50, cz);
        this.dummy.scale.setScalar(0.001);
      }
      this.dummy.updateMatrix();
      this.gardenCrestInst.setMatrixAt(i, this.dummy.matrix);
    });

    this.gardenBaseInst.instanceMatrix.needsUpdate = true;
    this.gardenCanopyInst.instanceMatrix.needsUpdate = true;
    this.gardenCrestInst.instanceMatrix.needsUpdate = true;
  }

  /** Smoothly pans the Orbit camera to the 3D Achievement Garden. */
  public focusAchievementGarden(): void {
    // AIDA: the old garden is hidden; keep the approved opening view.
    if (this.aida) { this.keepAidaApprovedView(); return; }
    if (this.cameraMode !== "orbit") this.setCameraMode("orbit");
    this.camAnim.startPos.copy(this.camera.position);
    this.camAnim.startTarget.copy(this.controls.target);
    this.camAnim.endTarget.set(this.gardenCenter.x, 0.6, this.gardenCenter.z);
    this.camAnim.endPos.set(this.gardenCenter.x + 8.5, 7.2, this.gardenCenter.z + 9.2);
    this.camAnim.elapsed = 0;
    this.camAnim.duration = 0.75;
    this.camAnim.active = true;
  }

  /** Kademe 3: Switches cleanly between the 4 camera modes (orbit, tour, fp, follow). */
  public setCameraMode(mode: CameraMode, simIndex?: number): void {
    if (mode === this.cameraMode && (mode !== "follow" || simIndex === undefined || simIndex === this.followSimIdx)) {
      return;
    }
    this.cameraMode = mode;
    this.camAnim.active = false;
    this.fpDragging = false;
    this.fpTouchInput.forward = 0;
    this.fpTouchInput.turn = 0;

    if (mode === "orbit") {
      this.controls.enabled = true;
      this.followSimIdx = -1;
      this.resetAidaOpeningView();
    } else if (mode === "tour") {
      this.controls.enabled = true;
      this.tourElapsed = 0;
      this.tourAngle = Math.atan2(this.camera.position.z, this.camera.position.x);
    } else if (mode === "fp") {
      this.controls.enabled = false;
      const plaza = this.sim.buildings.find((b) => b.type === "avlu" || b.type === "kafe");
      const sx = plaza ? (plaza.x + 1) * TILE_SIZE : 1;
      const sz = plaza ? (plaza.z + 2.2) * TILE_SIZE : 6;
      this.fpPos.set(Math.max(-14, Math.min(14, sx)), 1.65, Math.max(-14, Math.min(10.5, sz)));
      this.fpYaw = Math.PI;
      this.fpPitch = -0.04;
      this.camera.position.copy(this.fpPos);
    } else if (mode === "follow") {
      this.controls.enabled = false;
      const idx =
        typeof simIndex === "number" && simIndex >= 0 && simIndex < this.agents.length
          ? simIndex
          : this.followSimIdx >= 0 && this.followSimIdx < this.agents.length
            ? this.followSimIdx
            : 0;
      this.followSimIdx = idx;
    }

    this.onCameraModeChange?.(mode);
  }

  public getCameraMode(): CameraMode {
    return this.cameraMode;
  }

  public setFpInput(forward: number, turn: number): void {
    this.fpTouchInput.forward = Math.max(-1, Math.min(1, forward));
    this.fpTouchInput.turn = Math.max(-1, Math.min(1, turn));
  }

  private getSimMoodAndLine(a: AgentData): { moodEmoji: string; statusText: string; speechLine: string } {
    const k = this.sim.state.kpis;
    const kindTr = a.kind === "faculty" ? "akademisyen" : a.kind === "admin" ? "idari" : "ogrenci";
    let pick = SIM_MOOD_LINES.find((m) => m.kinds.includes(kindTr) && m.moodTag === "notr") ?? SIM_MOOD_LINES[0];
    let moodEmoji = "🙂";
    if (this.sim.state.cash < 15 && a.kind === "admin") {
      pick = SIM_MOOD_LINES.find((m) => m.id === "mood_butce_sikintisi_idari") ?? pick;
      moodEmoji = "😟";
    } else if (k.OM < 45 && a.kind === "student") {
      pick = SIM_MOOD_LINES.find((m) => m.id === "mood_yemekhane_sikayet") ?? pick;
      moodEmoji = "😕";
    } else if (k.OM >= 68 && k.PM >= 62) {
      pick = SIM_MOOD_LINES.find((m) => m.id === "mood_mutlu") ?? pick;
      moodEmoji = "😊";
    } else if (k.AC >= 65 && a.kind === "faculty") {
      pick = SIM_MOOD_LINES.find((m) => m.id === "mood_arastirma_heyecani") ?? pick;
      moodEmoji = "🔬";
    }
    const line = pick.lines[a.speechIdx % pick.lines.length] ?? pick.statusText;
    return { moodEmoji, statusText: pick.statusText, speechLine: line };
  }

  public getSimInfo(index: number): SimInspectPayload | null {
    const a = this.agents[index];
    if (!a) return null;
    const m = this.getSimMoodAndLine(a);
    return {
      index: a.index,
      name: a.name,
      roleLabel: a.roleLabel,
      unit: a.unit,
      kind: a.kind,
      state: a.socialState,
      moodEmoji: m.moodEmoji,
      statusText: a.socialState === "chat" ? "Chatting on campus" : a.socialState === "rest" ? "Resting in the plaza" : m.statusText,
      speechLine: m.speechLine,
    };
  }

  public selectSimByIndex(index: number): SimInspectPayload | null {
    const info = this.getSimInfo(index);
    if (info) this.onSimSelected?.(info);
    return info;
  }

  /** Projects up to maxCount conversing sims to screen coordinates for clean floating speech bubbles. */
  public getProjectedSpeechBubbles(maxCount = 2): ProjectedSpeechBubble[] {
    if (this.cameraMode === "tour" || this.cameraMode === "fp") return [];
    const w = this.host.clientWidth || window.innerWidth;
    const h = this.host.clientHeight || window.innerHeight;
    const out: ProjectedSpeechBubble[] = [];
    for (let i = 0; i < this.agents.length && out.length < maxCount; i++) {
      const a = this.agents[i];
      if (a.socialState !== "chat") continue;
      this.projVec.set(a.x, 1.05, a.z).project(this.camera);
      if (this.projVec.z < -1 || this.projVec.z > 1) continue;
      const sx = (this.projVec.x * 0.5 + 0.5) * w;
      const sy = (-this.projVec.y * 0.5 + 0.5) * h;
      if (sx < 90 || sx > w - 90 || sy < 140 || sy > h - 220) continue;
      const m = this.getSimMoodAndLine(a);
      out.push({ index: a.index, name: a.name, text: m.speechLine, x: Math.round(sx), y: Math.round(sy) });
    }
    return out;
  }

  private pickSimAtScreenPoint(clientX: number, clientY: number): number {
    const rect = this.renderer.domElement.getBoundingClientRect();
    let bestIdx = -1;
    let bestDist = 30;
    for (let i = 0; i < this.agents.length; i++) {
      const a = this.agents[i];
      this.projVec.set(a.x, 0.45, a.z).project(this.camera);
      if (this.projVec.z < -1 || this.projVec.z > 1) continue;
      const sx = rect.left + (this.projVec.x * 0.5 + 0.5) * rect.width;
      const sy = rect.top + (-this.projVec.y * 0.5 + 0.5) * rect.height;
      const d = Math.hypot(clientX - sx, clientY - sy);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    return bestIdx;
  }

  /** Kademe 3: Renders a fresh WebGL frame and composites a crisp 1200x630 Diorama Share Postcard PNG. */
  public capturePostcard1200x630(meta: PostcardMeta): string {
    const hadOffset = this.mobileSheetOffsetRatio > 0.01;
    if (hadOffset) this.camera.clearViewOffset();
    this.renderer.render(this.scene, this.camera);
    if (hadOffset) this.applyMobileSheetOffset();
    const src = this.renderer.domElement;
    const W = 1200;
    const H = 630;
    const out = document.createElement("canvas");
    out.width = W;
    out.height = H;
    const ctx = out.getContext("2d");
    if (!ctx) return src.toDataURL("image/png");

    // Warm collegiate cream background
    ctx.fillStyle = "#faf6ef";
    ctx.fillRect(0, 0, W, H);

    // Cover-crop live 3D canvas into diorama frame (pad 20px, footer 106px)
    const pad = 20;
    const footerH = 104;
    const frameW = W - pad * 2;
    const frameH = H - pad * 2 - footerH;
    const srcAspect = Math.max(0.1, src.width / Math.max(1, src.height));
    const dstAspect = frameW / frameH;
    let sx = 0, sy = 0, sw = src.width, sh = src.height;
    if (srcAspect > dstAspect) {
      sw = src.height * dstAspect;
      sx = (src.width - sw) / 2;
    } else {
      sh = src.width / dstAspect;
      sy = (src.height - sh) / 2;
    }
    ctx.drawImage(src, sx, sy, sw, sh, pad, pad, frameW, frameH);

    // Collegiate ink frame
    ctx.strokeStyle = "#1f2937";
    ctx.lineWidth = 4;
    ctx.strokeRect(pad, pad, frameW, frameH);

    // Top-left medal/rank badge overlay
    ctx.fillStyle = "rgba(24, 32, 46, 0.86)";
    ctx.fillRect(pad + 16, pad + 16, 260, 40);
    ctx.fillStyle = "#fef3c7";
    ctx.font = "700 17px system-ui, -apple-system, sans-serif";
    ctx.fillText(`🏆 ${meta.tp.toLocaleString("en-US")} TP  •  ${meta.rankText}`, pad + 28, pad + 42);

    // Footer metadata bar
    const fy = pad + frameH + 14;
    ctx.fillStyle = "#111827";
    ctx.font = "800 30px system-ui, -apple-system, sans-serif";
    ctx.fillText(meta.universityName.slice(0, 46), pad + 6, fy + 32);

    ctx.fillStyle = "#4b5563";
    ctx.font = "600 16px system-ui, -apple-system, sans-serif";
    ctx.fillText(
      `${meta.profile}  •  Age ${meta.tier}  •  Year ${meta.year} (${meta.seasonLabel})`,
      pad + 6,
      fy + 62,
    );

    // Right-aligned KPI pill strip
    const kpiText = `AI ${meta.kpis.AI}  |  AK ${meta.kpis.AK}  |  OM ${meta.kpis.OM}  |  MS ${meta.kpis.MS}`;
    ctx.fillStyle = "#1e3a8a";
    ctx.font = "700 18px system-ui, -apple-system, sans-serif";
    const tw = ctx.measureText(kpiText).width;
    ctx.fillText(kpiText, W - pad - tw - 8, fy + 32);

    ctx.fillStyle = "#6b7280";
    ctx.font = "600 14px system-ui, -apple-system, sans-serif";
    const brand = `${meta.medalText}  •  Dream University`;
    const bw = ctx.measureText(brand).width;
    ctx.fillText(brand, W - pad - bw - 8, fy + 62);

    return out.toDataURL("image/png");
  }

  public capturePostcard(universityName: string, subtitle: string): string {
    this.renderer.render(this.scene, this.camera);
    const src = this.renderer.domElement;
    const out = document.createElement("canvas");
    const pad = 28;
    const footer = 74;
    out.width = src.width + pad * 2;
    out.height = src.height + pad * 2 + footer;
    const ctx = out.getContext("2d");
    if (!ctx) return src.toDataURL("image/png");

    ctx.fillStyle = "#faf6ef";
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(src, pad, pad);

    ctx.strokeStyle = "#242830";
    ctx.lineWidth = 3;
    ctx.strokeRect(pad, pad, src.width, src.height);

    ctx.fillStyle = "#1f2937";
    ctx.font = "700 26px system-ui, -apple-system, sans-serif";
    ctx.fillText(universityName, pad + 8, src.height + pad + 38);

    ctx.fillStyle = "#6b7280";
    ctx.font = "500 16px system-ui, -apple-system, sans-serif";
    ctx.fillText(subtitle + "  •  Dream University", pad + 8, src.height + pad + 64);

    return out.toDataURL("image/png");
  }

  private bindEvents(): void {
    const dom = this.renderer.domElement;

    const updateHover = (clientX: number, clientY: number) => {
      if (this.aida && this.selectedTool) {
        // AIDA: the old grid ghost is replaced by a highlight on the lot under the pointer.
        this.ghostGroup.visible = false;
        this.hoverCell = null;
        const lot = this.pickAidaLot(clientX, clientY);
        if (lot !== this.hoverLot) {
          this.hoverLot = lot;
          this.aida.highlightLot(lot ?? this.aidaSelectedLot);
        }
        if (!lot) { this.onHoverInfo?.(null); return; }
        if (this.selectedTool === "erase") {
          const n = (this.lotAssign.get(lot.id) ?? []).length;
          this.onHoverInfo?.(n ? `${lot.name}: the last placed building will be removed` : `${lot.name}: nothing to remove`);
        } else if (lot.accepts === false || lot.gameType !== this.selectedTool) {
          this.onHoverInfo?.(`This lot is ${lot.name}; the selected building cannot be placed here`);
        } else {
          this.onHoverInfo?.(`${lot.name}: click to place`);
        }
        return;
      }
      const rect = dom.getBoundingClientRect();
      this.pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;

      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hit = new THREE.Vector3();
      if (!this.raycaster.ray.intersectPlane(this.groundPlane, hit)) {
        this.hoverCell = null;
        this.ghostGroup.visible = false;
        this.onHoverInfo?.(null);
        return;
      }

      const gx = Math.floor(hit.x / TILE_SIZE);
      const gz = Math.floor(hit.z / TILE_SIZE);
      if (gx < GRID_MIN || gx > GRID_MAX || gz < GRID_MIN || gz > GRID_MAX) {
        this.hoverCell = null;
        this.ghostGroup.visible = false;
        this.onHoverInfo?.(null);
        return;
      }
      this.hoverCell = [gx, gz];

      if (this.selectedTool && this.selectedTool !== "erase") {
        const [fw, fd] = this.sim.getFootprint(this.selectedTool, this.rotation);
        const check = this.sim.canPlace(this.selectedTool, gx, gz, this.rotation);
        const syn = check.ok ? this.sim.previewSynergyAt(this.selectedTool, gx, gz, this.rotation) : null;

        this.ghostGroup.position.set((gx + fw * 0.5) * TILE_SIZE, 0, (gz + fd * 0.5) * TILE_SIZE);
        this.ghostGroup.visible = true;
        this.ghostMat.color.setHex(syn ? 0xf59e0b : check.ok ? 0x2563eb : 0xdc2626);
        // Accessibility: invalid placement shown with a hatched/wireframe (dashed) ghost, valid stays solid.
        this.ghostMat.wireframe = !check.ok;
        this.ghostSynergyRing.visible = Boolean(syn);
        this.onHoverInfo?.(syn ? `✨ Synergy will form: ${syn.name}` : check.ok ? null : (check.reason ?? null));
      } else {
        this.ghostGroup.visible = false;
        this.onHoverInfo?.(this.selectedTool === "erase" ? "Click the building you want to remove" : null);
      }
    };

    dom.addEventListener("pointermove", (e) => {
      if (this.cameraMode === "fp" && this.fpDragging) {
        const dx = e.clientX - this.fpLastX;
        const dy = e.clientY - this.fpLastY;
        this.fpLastX = e.clientX;
        this.fpLastY = e.clientY;
        this.fpYaw -= dx * 0.0045;
        this.fpPitch = Math.max(-0.55, Math.min(0.45, this.fpPitch - dy * 0.0035));
        return;
      }
      // On touch devices, skip hover updates during pan so a locked building ghost never drifts
      if (e.pointerType === "touch") return;
      updateHover(e.clientX, e.clientY);
    });
    dom.addEventListener("pointerdown", (e) => {
      this.activePointers.add(e.pointerId);
      if (this.activePointers.size > 1) {
        this.hadMultiTouch = true;
        this.fpDragging = false;
        return;
      }
      this.pointerDownPos = { x: e.clientX, y: e.clientY };
      if (this.cameraMode === "fp") {
        this.fpDragging = true;
        this.fpLastX = e.clientX;
        this.fpLastY = e.clientY;
        return;
      }
      updateHover(e.clientX, e.clientY);
    });
    dom.addEventListener("pointercancel", (e) => {
      this.activePointers.delete(e.pointerId);
      if (this.activePointers.size === 0) this.hadMultiTouch = false;
      this.fpDragging = false;
    });
    dom.addEventListener("pointerup", (e) => {
      this.activePointers.delete(e.pointerId);
      const wasMulti = this.hadMultiTouch;
      if (this.activePointers.size === 0) this.hadMultiTouch = false;
      this.fpDragging = false;
      if (wasMulti) return;

      const dist = Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y);
      if (dist > 7) return;
      if (this.cameraMode === "fp") return;

      if (this.aida && this.selectedTool && (e.button === 0 || e.button === 2)) {
        const lot = this.pickAidaLot(e.clientX, e.clientY);
        const erase = e.button === 2 || this.selectedTool === "erase";
        // Touch preview-first on AIDA lots: 1st tap previews the lot, tapping it again
        // (or the strip's "Yerleştir" button) places the building.
        const touchLike = e.pointerType === "touch" || e.pointerType === "pen" || isMobileHudViewport();
        if (!erase && touchLike && lot && this.isAidaLotBuildable(lot)) {
          if (this.aidaPreviewLotId !== lot.id) {
            this.aidaPreviewLotId = lot.id;
            this.aida?.highlightLot(lot);
            this.onPreviewLock?.();
            this.onAidaNotice?.(lot.name + ": preview. Tap again or press ✅ Place to build.", "info");
            return;
          }
          this.aidaPreviewLotId = null;
        } else if (!erase) {
          this.aidaPreviewLotId = null;
        }
        this.handleAidaBuildClick(lot, erase);
        return;
      }
      if (e.button === 0 && !this.selectedTool && this.aida) {
        const lot = this.pickAidaLot(e.clientX, e.clientY);
        this.aidaSelectedLot = lot;
        this.aida.highlightLot(lot);
        this.onLotSelected?.(lot ? this.getAidaLotInfo(lot) : null);
        return;
      }
      if (e.button === 0 && !this.selectedTool) {
        const simIdx = this.pickSimAtScreenPoint(e.clientX, e.clientY);
        if (simIdx >= 0) {
          this.selectSimByIndex(simIdx);
          return;
        }
      }
      if (!this.hoverCell) return;

      const [gx, gz] = this.hoverCell;
      if (e.button === 2 || e.altKey || this.selectedTool === "erase") {
        this.onEraseAction?.(gx, gz);
      } else if (e.button === 0 && this.selectedTool) {
        // Touch preview-first: 1st tap locks the ghost on that tile, tapping another tile moves it,
        // tapping the same previewed tile again (or the strip confirm button) places the building.
        const touchLike = e.pointerType === "touch" || e.pointerType === "pen" || isMobileHudViewport();
        if (touchLike) {
          const prev = this.touchPreviewCell;
          if (!prev || prev[0] !== gx || prev[1] !== gz) {
            this.touchPreviewCell = [gx, gz];
            updateHover(e.clientX, e.clientY);
            this.onPreviewLock?.();
            return;
          }
          this.touchPreviewCell = null;
        }
        this.onPlaceAction?.(this.selectedTool, gx, gz, this.rotation);
      }
    });

    window.addEventListener("keydown", this.handleFpKeyDown);
    window.addEventListener("keyup", this.handleFpKeyUp);
    dom.addEventListener("contextmenu", (e) => e.preventDefault());

    window.addEventListener("resize", this.handleResize);
  }

  private handleFpKeyDown = (e: KeyboardEvent): void => {
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.key === "Escape" && this.cameraMode !== "orbit") {
      this.setCameraMode("orbit");
      return;
    }
    if (this.cameraMode !== "fp") return;
    if (e.code === "KeyW" || e.code === "ArrowUp") this.fpKeys.w = true;
    if (e.code === "KeyS" || e.code === "ArrowDown") this.fpKeys.s = true;
    if (e.code === "KeyA" || e.code === "ArrowLeft") this.fpKeys.a = true;
    if (e.code === "KeyD" || e.code === "ArrowRight") this.fpKeys.d = true;
  };

  private handleFpKeyUp = (e: KeyboardEvent): void => {
    if (e.code === "KeyW" || e.code === "ArrowUp") this.fpKeys.w = false;
    if (e.code === "KeyS" || e.code === "ArrowDown") this.fpKeys.s = false;
    if (e.code === "KeyA" || e.code === "ArrowLeft") this.fpKeys.a = false;
    if (e.code === "KeyD" || e.code === "ArrowRight") this.fpKeys.d = false;
  };

  /** P2: Shifts camera focal point upward when mobile half-sheet is open using setViewOffset. */
  public setMobileSheetOffset(ratio: number): void {
    const clamped = Math.max(0, Math.min(0.45, Number.isFinite(ratio) ? ratio : 0));
    if (Math.abs(clamped - this.mobileSheetOffsetRatio) < 0.005) return;
    this.mobileSheetOffsetRatio = clamped;
    this.applyMobileSheetOffset();
  }

  private applyMobileSheetOffset(): void {
    const w = this.host.clientWidth || window.innerWidth;
    const h = this.host.clientHeight || window.innerHeight;
    if (this.mobileSheetOffsetRatio > 0.01 && isMobileHudViewport()) {
      const yOff = Math.round(h * this.mobileSheetOffsetRatio * 0.45);
      this.camera.setViewOffset(w, h, 0, yOff, w, h);
    } else {
      this.camera.clearViewOffset();
    }
    this.camera.updateProjectionMatrix();
  }

  /** Mobile context strip confirm: places selected building at locked hoverCell or nearest valid tile to camera target. */
  public confirmPendingPlacement(): boolean {
    if (this.aida) {
      if (this.aidaPreviewLotId !== null && this.selectedTool && this.selectedTool !== "erase") {
        const lot = AIDA_LOTS.find((l) => l.id === this.aidaPreviewLotId) ?? null;
        this.aidaPreviewLotId = null;
        if (lot) {
          this.handleAidaBuildClick(lot, false);
          return true;
        }
      }
      this.onAidaNotice?.("Tap a suitable lot first to preview it.", "info");
      return true;
    }
    if (!this.selectedTool || this.selectedTool === "erase") return false;
    this.touchPreviewCell = null;
    if (this.hoverCell) {
      const [hx, hz] = this.hoverCell;
      if (this.sim.canPlace(this.selectedTool, hx, hz, this.rotation).ok) {
        this.onPlaceAction?.(this.selectedTool, hx, hz, this.rotation);
        return true;
      }
    }
    const cx = Math.round(this.controls.target.x / TILE_SIZE);
    const cz = Math.round(this.controls.target.z / TILE_SIZE);
    for (let r = 0; r <= 7; r++) {
      for (let dx = -r; dx <= r; dx++) {
        for (let dz = -r; dz <= r; dz++) {
          if (Math.abs(dx) !== r && Math.abs(dz) !== r) continue;
          const gx = cx + dx;
          const gz = cz + dz;
          if (gx < GRID_MIN || gx > GRID_MAX || gz < GRID_MIN || gz > GRID_MAX) continue;
          if (this.sim.canPlace(this.selectedTool, gx, gz, this.rotation).ok) {
            this.hoverCell = [gx, gz];
            this.onPlaceAction?.(this.selectedTool, gx, gz, this.rotation);
            return true;
          }
        }
      }
    }
    return false;
  }

  private handleResize = (): void => {
    if (this.isDisposed) return;
    const w = this.host.clientWidth || window.innerWidth;
    const h = this.host.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h);
    const portrait = isPortraitViewport(w, h);
    if (portrait !== this.aidaPortrait) {
      // Rotating between portrait and landscape switches to that orientation's approved opening view.
      this.aidaPortrait = portrait;
      this.resetAidaOpeningView();
    } else {
      this.refreshAidaFrustum(w, h);
    }
    this.applyMobileSheetOffset();
  };

  private applyDaytimeLighting(): void {
    if (this.aida) {
      // AIDA: always daytime, guide page 7 lights.
      this.scene.background = new THREE.Color(AIDA_SEA);
      this.hemiLight.intensity = 1.99;
      this.ambientLight.intensity = 0;
      this.sunLight.intensity = 2.15;
      this.sunLight.position.set(-28, 48, 22);
      return;
    }
    const sky = 0xcce4f2;
    if (!(this.scene.background instanceof THREE.Color)) this.scene.background = new THREE.Color(sky);
    else this.scene.background.setHex(sky);
    if (this.scene.fog instanceof THREE.Fog) this.scene.fog.color.setHex(sky);
    this.hemiLight.color.setHex(0xfff7e8);
    this.hemiLight.groundColor.setHex(0x6f9468);
    this.hemiLight.intensity = 0.95;
    this.ambientLight.color.setHex(0xfff6e8);
    this.ambientLight.intensity = 0.42;
    this.sunLight.color.setHex(0xfff1d2);
    this.sunLight.intensity = 1.42;
    this.sunLight.position.set(24, 34, 18);
    windowMatDay.emissiveIntensity = 0.04;
    lampBulbMat.emissiveIntensity = 0.0;
  }

  private updateDayNight(dt: number): void {
    const mult = this.simSpeed === 0 ? 0 : this.simSpeed === 2 ? 2.2 : 1.0;
    const dayStart = 0.33;
    const dayEnd = 0.68;
    const span = dayEnd - dayStart;
    const progressed = ((this.dayTime - dayStart + dt * 0.011 * mult) % span + span) % span;
    this.dayTime = dayStart + progressed;

    if (mult > 0) {
      this.termAccumulator += dt * mult;
      if (this.termAccumulator >= this.secondsPerTerm) {
        this.termAccumulator = 0;
        this.onTermAutoAdvance?.();
      }
    }

    this.applyDaytimeLighting();
    this.onDayTick?.(this.dayTime, this.camera.position.y);
  }

  private setSimPart(
    inst: THREE.InstancedMesh,
    index: number,
    lx: number,
    ly: number,
    lz: number,
    rx = 0,
    ry = 0,
    rz = 0,
    visible = true,
  ): void {
    if (!visible) {
      this.simPartMat.makeScale(0.0001, 0.0001, 0.0001);
      this.simPartMat.setPosition(0, -50, 0);
      inst.setMatrixAt(index, this.simPartMat);
      return;
    }
    this.simEuler.set(rx, ry, rz);
    this.simQuat.setFromEuler(this.simEuler);
    this.simPos.set(lx, ly, lz);
    this.simScale.set(1, 1, 1);
    this.simLocalMat.compose(this.simPos, this.simQuat, this.simScale);
    this.simPartMat.multiplyMatrices(this.simBaseMat, this.simLocalMat);
    inst.setMatrixAt(index, this.simPartMat);
  }

  private updateAgents(dt: number, elapsed: number): void {
    const moveScale = this.simSpeed === 0 ? 0.12 : this.simSpeed === 2 ? 1.75 : 1.0;

    for (let i = 0; i < this.agentCount; i++) {
      const a = this.agents[i];
      const dx = a.tx - a.x;
      const dz = a.tz - a.z;
      const dist = Math.hypot(dx, dz);
      let isMoving = false;

      a.stateTimer -= dt;
      if (a.socialState === "chat" || a.socialState === "rest") {
        if (a.stateTimer <= 0 || this.celebrationTimer > 0) {
          a.socialState = "walk";
          a.chatPartner = -1;
          const [nx, nz] = this.pickAgentWaypoint();
          this.planAgentRoute(a, nx, nz);
          a.stateTimer = 4 + (i % 5);
        } else if (a.socialState === "chat" && a.chatPartner >= 0 && a.chatPartner < this.agentCount) {
          const p = this.agents[a.chatPartner];
          a.yaw = Math.atan2(p.x - a.x, p.z - a.z);
        }
      } else if (dist < 0.45 && (a.routeStage === 1 || a.routeStage === 2)) {
        if (a.routeStage === 1) {
          a.routeStage = 2;
          a.tx = a.cornerX ?? a.tx;
          a.tz = a.cornerZ ?? a.tz;
        } else {
          a.routeStage = 0;
          a.tx = a.goalX ?? a.tx;
          a.tz = a.goalZ ?? a.tz;
        }
      } else if (dist < 0.45) {
        if (this.celebrationTimer <= 0) {
          // 35% chance to pause & converse with a nearby sim or rest near plaza
          let partner = -1;
          if ((i + Math.floor(elapsed)) % 3 === 0) {
            for (let j = Math.max(0, i - 10); j < Math.min(this.agentCount, i + 10); j++) {
              if (j === i) continue;
              const o = this.agents[j];
              if (Math.hypot(o.x - a.x, o.z - a.z) < 2.1) {
                partner = j;
                break;
              }
            }
          }
          if (partner >= 0) {
            a.socialState = "chat";
            a.chatPartner = partner;
            a.stateTimer = 3.5 + (i % 4);
            a.speechIdx = (a.speechIdx + 1) % 3;
          } else if (i % 5 === 0) {
            a.socialState = "rest";
            a.stateTimer = 2.5 + (i % 3);
          } else {
            const [nx, nz] = this.pickAgentWaypoint();
            this.planAgentRoute(a, nx, nz);
          }
        }
      } else {
        isMoving = true;
        const step = Math.min(dist, a.speed * dt * moveScale);
        a.x += (dx / dist) * step;
        a.z += (dz / dist) * step;
        a.yaw = Math.atan2(dx, dz);
      }

      const walkPhase = elapsed * (5.8 + a.speed * 1.4) + a.phase;
      const chatGesture = a.socialState === "chat" ? Math.sin(elapsed * 4.2 + a.phase) * 0.24 : 0;
      const swing = isMoving ? Math.sin(walkPhase) * 0.54 : chatGesture;
      const cheer = this.celebrationTimer > 0 ? Math.abs(Math.sin(elapsed * 9.5 + a.phase)) * 0.16 : 0;
      const bob = (isMoving ? Math.abs(Math.sin(walkPhase)) * 0.05 : 0) + cheer;

      this.simEuler.set(0, a.yaw, 0);
      this.simQuat.setFromEuler(this.simEuler);
      this.simPos.set(a.x, bob, a.z);
      this.simScale.setScalar(a.scale);
      this.simBaseMat.compose(this.simPos, this.simQuat, this.simScale);

      // Torso, head & hair
      this.setSimPart(this.simTorsoInst, i, 0, 0.37, 0);
      this.setSimPart(this.simHeadInst, i, 0, 0.61, 0);
      this.setSimPart(this.simHairInst, i, 0, 0.625, -0.008);

      // Opposite arm & leg swing (raise arms slightly during celebration)
      const armCheer = this.celebrationTimer > 0 ? -2.2 : 0;
      this.setSimPart(this.simLeftArmInst, i, -0.145, 0.47, 0, armCheer || -swing, 0, 0.06);
      this.setSimPart(this.simRightArmInst, i, 0.145, 0.47, 0, armCheer || swing, 0, -0.06);
      this.setSimPart(this.simLeftLegInst, i, -0.055, 0.24, 0, swing, 0, 0);
      this.setSimPart(this.simRightLegInst, i, 0.055, 0.24, 0, -swing, 0, 0);

      // Role-specific accessories: colorful backpack for students, briefcase for faculty/admin
      const isStudent = a.kind === "student";
      this.setSimPart(this.simBackpackInst, i, 0, 0.38, -0.11, 0, 0, 0, isStudent);
      this.setSimPart(this.simBriefcaseInst, i, 0.17, 0.23, 0.02, swing * 0.5, 0, 0, !isStudent);
    }

    this.simTorsoInst.instanceMatrix.needsUpdate = true;
    this.simHeadInst.instanceMatrix.needsUpdate = true;
    this.simHairInst.instanceMatrix.needsUpdate = true;
    this.simLeftArmInst.instanceMatrix.needsUpdate = true;
    this.simRightArmInst.instanceMatrix.needsUpdate = true;
    this.simLeftLegInst.instanceMatrix.needsUpdate = true;
    this.simRightLegInst.instanceMatrix.needsUpdate = true;
    this.simBackpackInst.instanceMatrix.needsUpdate = true;
    this.simBriefcaseInst.instanceMatrix.needsUpdate = true;
    if (this.simUmbrellaInst && this.simUmbrellaInst.visible) {
      for (let i = 0; i < this.agentCount; i++) {
        const a = this.agents[i];
        const bob = Math.abs(Math.sin(elapsed * 5.8 + a.phase)) * 0.04;
        this.dummy.position.set(a.x, (0.94 + bob) * a.scale, a.z);
        this.dummy.rotation.set(0.06, a.yaw, -0.05);
        this.dummy.scale.setScalar(a.scale);
        this.dummy.updateMatrix();
        this.simUmbrellaInst.setMatrixAt(i, this.dummy.matrix);
      }
      this.simUmbrellaInst.instanceMatrix.needsUpdate = true;
    }
  }

  private updateParticles(dt: number): void {
    if (this.celebrationTimer > 0) this.celebrationTimer -= dt;
    if (this.particles.length === 0) return;

    let anyAlive = false;
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.life += dt;
      if (p.life < p.maxLife && p.y > 0.08) {
        anyAlive = true;
        p.vy -= 5.2 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;
        this.dummy.position.set(p.x, p.y, p.z);
        this.dummy.rotation.set(p.life * p.rotSpeed, p.life * p.rotSpeed * 0.7, 0);
        this.dummy.scale.setScalar(1.0);
      } else {
        this.dummy.position.set(0, -50, 0);
        this.dummy.scale.setScalar(0.001);
      }
      this.dummy.updateMatrix();
      this.particleInst.setMatrixAt(i, this.dummy.matrix);
    }
    this.particleInst.instanceMatrix.needsUpdate = true;
    void anyAlive;
  }

  /** Polish wave: pooled build dust burst (reuses the celebration particle InstancedMesh, +0 draw calls). */
  public emitBuildDust(cx: number, cz: number, isSynergy = false, count = 18): void {
    const pal = isSynergy ? [0xf59e0b, 0xfef08a, 0x38bdf8] : [0xe7dcc8, 0xd6c7b2, 0xf8fafc];
    const n = Math.max(0, Math.min(this.maxParticles, count));
    for (let k = 0; k < n; k++) {
      const i = (this.particleCursor = (this.particleCursor + 1) % this.maxParticles);
      const p = this.particles[i];
      const a = (k / n) * Math.PI * 2;
      p.x = cx + Math.cos(a) * 0.9;
      p.y = 0.18;
      p.z = cz + Math.sin(a) * 0.9;
      p.vx = Math.cos(a) * (1.2 + Math.random());
      p.vy = 1.6 + Math.random() * 1.4;
      p.vz = Math.sin(a) * (1.2 + Math.random());
      p.life = 0.001;
      p.maxLife = 0.65 + Math.random() * 0.35;
      p.rotSpeed = (Math.random() - 0.5) * 8;
      this.tmpColor.setHex(pal[k % pal.length]);
      this.particleInst.setColorAt(i, this.tmpColor);
    }
    if (this.particleInst.instanceColor) this.particleInst.instanceColor.needsUpdate = true;
  }

  private animate = (): void => {
    if (this.isDisposed) return;
    this.rafId = requestAnimationFrame(this.animate);

    const dt = Math.min(0.05, this.clock.getDelta());
    const elapsed = this.clock.elapsedTime;

    for (const entry of this.buildingMeshes.values()) {
      if (entry.scaleAnim < 1) {
        entry.scaleAnim = Math.min(1, entry.scaleAnim + dt * 2.6);
        const u = entry.scaleAnim - 1;
        const s = 1 + 2.70158 * u * u * u + 1.70158 * u * u;
        entry.group.scale.set(s, s, s);
      }
      if (entry.clockHand) entry.clockHand.rotation.z = -elapsed * 0.65;
      if (entry.flag) entry.flag.rotation.y = Math.sin(elapsed * 4.5) * 0.28;
    }

    this.waterMesh.position.y = -0.85 + Math.sin(elapsed * 1.1) * 0.04;
    this.waterUniforms.uTime.value = elapsed;

    if (this.ghostSynergyRing.visible) {
      const s = 1 + Math.sin(elapsed * 6) * 0.1;
      this.ghostSynergyRing.scale.set(s, s, 1);
    }

    if (this.camAnim.active) {
      this.camAnim.elapsed += dt;
      const t = Math.min(1, this.camAnim.elapsed / this.camAnim.duration);
      const ease = 1 - Math.pow(1 - t, 3);
      this.camera.position.lerpVectors(this.camAnim.startPos, this.camAnim.endPos, ease);
      this.controls.target.lerpVectors(this.camAnim.startTarget, this.camAnim.endTarget, ease);
      if (t >= 1) this.camAnim.active = false;
    }

    this.updateDayNight(dt);
    this.aida?.update(dt);
    this.growthVisuals?.update(dt);
    this.updateAgents(dt, elapsed);
    this.updateParticles(dt);
    this.updateRain(dt);
    this.updateCameraModes(dt);

    if (this.controls.enabled) this.controls.update();
    this.renderer.render(this.scene, this.camera);
  };

  private updateCameraModes(dt: number): void {
    if (this.cameraMode === "tour") {
      this.tourElapsed += dt;
      this.tourAngle += dt * 0.24;
      const r = 19 + Math.sin(this.tourElapsed * 0.35) * 4.5;
      const y = 11.5 + Math.cos(this.tourElapsed * 0.42) * 3.2;
      this.camera.position.set(Math.cos(this.tourAngle) * r, y, Math.sin(this.tourAngle) * r);
      this.controls.target.set(Math.sin(this.tourElapsed * 0.22) * 3.5, 1.0, Math.cos(this.tourElapsed * 0.18) * 3.5);
    } else if (this.cameraMode === "fp") {
      const turnInput = (this.fpKeys.a ? 1 : 0) - (this.fpKeys.d ? 1 : 0) - this.fpTouchInput.turn;
      this.fpYaw += turnInput * dt * 1.85;
      const moveInput = (this.fpKeys.w ? 1 : 0) - (this.fpKeys.s ? 1 : 0) + this.fpTouchInput.forward;
      const speed = 5.4;
      if (Math.abs(moveInput) > 0.01) {
        const nx = this.fpPos.x + Math.sin(this.fpYaw) * moveInput * speed * dt;
        const nz = this.fpPos.z + Math.cos(this.fpYaw) * moveInput * speed * dt;
        const maxZ = this.sim.scenario === "denizKenari" ? 11.2 : 14.8;
        this.fpPos.x = Math.max(-14.8, Math.min(14.8, nx));
        this.fpPos.z = Math.max(-14.8, Math.min(maxZ, nz));
      }
      this.camera.position.copy(this.fpPos);
      const lookX = this.fpPos.x + Math.sin(this.fpYaw) * Math.cos(this.fpPitch) * 6;
      const lookY = this.fpPos.y + Math.sin(this.fpPitch) * 6;
      const lookZ = this.fpPos.z + Math.cos(this.fpYaw) * Math.cos(this.fpPitch) * 6;
      this.camera.lookAt(lookX, lookY, lookZ);
    } else if (this.cameraMode === "follow") {
      const a = this.agents[this.followSimIdx];
      if (a) {
        const backDist = 3.6;
        const tx = a.x - Math.sin(a.yaw) * backDist;
        const tz = a.z - Math.cos(a.yaw) * backDist;
        this.camera.position.lerp(new THREE.Vector3(tx, 2.55, tz), Math.min(1, dt * 4.5));
        this.camera.lookAt(a.x, 0.85, a.z);
      }
    }
  }

  public getClockText(): string {
    const totalMinutes = Math.floor(this.dayTime * 24 * 60);
    const hh = String(Math.floor(totalMinutes / 60) % 24).padStart(2, "0");
    const mm = String(Math.floor((totalMinutes % 60) / 10) * 10).padStart(2, "0");
    return `${hh}:${mm}`;
  }


  /** AIDA: hides the old procedural campus and adds Campus.glb with walking students. */
  private installAidaCampus(): void {
    const keep = new Set<THREE.Object3D>([
      this.hemiLight,
      this.ambientLight,
      this.sunLight,
      this.ghostGroup,
      this.particleInst,
      this.rainPoints,
    ]);
    for (const child of this.scene.children) {
      if (!keep.has(child) && !(child instanceof THREE.DirectionalLight && child.target && false)) child.visible = false;
    }
    // The sun's shadow target is a plain Object3D in the scene; keep it.
    if (this.sunLight.target) this.sunLight.target.visible = true;

    this.scene.fog = null;
    this.scene.background = new THREE.Color(AIDA_SEA);
    this.hemiLight.color.setHex(0xffffff);
    this.hemiLight.groundColor.setHex(0xb9d8d0);
    this.hemiLight.intensity = 1.99;
    this.ambientLight.intensity = 0;
    this.sunLight.color.setHex(0xfff6e6);
    this.sunLight.intensity = 2.15;
    this.sunLight.position.set(-28, 48, 22);
    const sc = this.sunLight.shadow.camera;
    sc.left = -45; sc.right = 45; sc.top = 45; sc.bottom = -45; sc.near = 1; sc.far = 160;
    sc.updateProjectionMatrix();
    this.sunLight.shadow.bias = -0.0004;
    this.sunLight.shadow.normalBias = 0.02;
    this.sunLight.shadow.radius = 3;

    this.aida = new AidaCampus();
    this.scene.add(this.aida.root);
    void this.aida.load(100).then(() => {
      (window as unknown as Record<string, unknown>).__AIDA_READY__ = true;
      if (this.aida?.campusRoot) {
        this.growthVisuals = new AidaGrowthVisuals(this.aida.root);
        this.growthVisuals.prepare(this.aida.campusRoot);
        this.landClip = new AidaLandClip(this.aida.campusRoot);
        this.landClip.prepare();
        this.growthVisualsSyncedOnce = false;
        this.lastUniversityStyle = null;
        applyUniversityStyle(this.aida.campusRoot, this.aida.root, this.sim.state.profile);
        this.lastUniversityStyle = this.sim.state.profile === "vakif" ? "vakif" : "devlet";
        this.syncAidaLots();
      }
    }).catch((err) => {
      console.error("AIDA campus failed to load", err);
      this.showAidaLoadError();
    });
    this.syncAidaLots();
    this.resetAidaOpeningView();
  }

  private keepAidaApprovedView(): void {
    if (this.cameraMode !== "orbit") this.setCameraMode("orbit");
    this.camAnim.active = false;
    this.resetAidaOpeningView();
  }

  /** AIDA: Campus.glb could not be loaded; tell the player in Turkish and offer a retry. */
  private showAidaLoadError(): void {
    if (this.isDisposed || document.getElementById("aida-load-error")) return;
    const box = document.createElement("div");
    box.id = "aida-load-error";
    box.className = "aida-load-error hud-interactive";
    box.setAttribute("role", "alert");
    box.innerHTML = `
      <div class="aida-load-error-card">
        <div class="aida-load-error-title">Campus view failed to load</div>
        <p>The campus model could not be downloaded. Check your internet connection and try again.</p>
        <button type="button" id="btn-aida-retry">Try again</button>
      </div>`;
    (this.host.parentElement ?? document.body).appendChild(box);
    box.querySelector("#btn-aida-retry")?.addEventListener("click", () => window.location.reload());
  }

  private resetAidaOpeningView(): void {
    const w = this.host.clientWidth || window.innerWidth;
    const h = this.host.clientHeight || window.innerHeight;
    this.aidaPortrait = isPortraitViewport(w, h);
    this.aidaOrbitAz = null;
    const f = this.growthFraming;
    const res = applyAidaOpeningCamera(this.camera, w, h, f ? { zoomFactor: f.zoom, pan: f.pan } : undefined);
    this.camera.zoom = 1;
    this.camera.updateProjectionMatrix();
    this.controls.target.copy(res.target);
    this.controls.update();
  }

  /** Keeps the approved framing scale when the window size changes within the same orientation. */
  private refreshAidaFrustum(w: number, h: number): void {
    const cam = this.camera;
    const zoom = cam.zoom;
    const offset = cam.position.clone().sub(this.controls.target);
    const portrait = isPortraitViewport(w, h);
    const base = portrait
      ? { az: undefined as number | undefined, el: undefined as number | undefined }
      : { az: undefined as number | undefined, el: undefined as number | undefined };
    void base;
    const gf = this.aidaOrbitAz === null ? this.growthFraming : null;
    const res = applyAidaOpeningCamera(cam, w, h, this.aidaOrbitAz === null ? (gf ? { zoomFactor: gf.zoom, pan: gf.pan } : undefined) : { az: this.aidaOrbitAz, el: portrait ? 28 : 38 });
    cam.zoom = zoom;
    cam.updateProjectionMatrix();
    this.controls.target.copy(res.target);
    cam.position.copy(res.target).add(offset);
    cam.lookAt(this.controls.target);
  }

  public getAidaLotInfo(lot: AidaLot): AidaLotInfo {
    if (!this.lotAssign.size) this.syncAidaLots();
    const here = this.lotAssign.get(lot.id) ?? [];
    const sameTypeLots = lotsForType(lot.gameType).length;
    const typeTotal = this.sim.buildings.filter((b) => b.type === lot.gameType).length;
    return { lot, count: here.length, typeTotal, sameTypeLots, mismatch: here.filter((b) => b.type !== lot.gameType).length };
  }

  private pickAidaLot(clientX: number, clientY: number): AidaLot | null {
    return this.pickAidaLotInner(clientX, clientY);
  }

  /** Campus model plus the empty-plot overlays (their lot pads stay pickable when the building is hidden). */
  private growthPickTargets(): THREE.Object3D[] {
    const out: THREE.Object3D[] = [];
    if (this.aida?.campusRoot) out.push(this.aida.campusRoot);
    if (this.growthVisuals) for (const o of (this.growthVisuals as unknown as { overlays: Map<number, THREE.Mesh> }).overlays.values()) if (o.visible) out.push(o);
    return out;
  }

  private pickAidaLotInner(clientX: number, clientY: number): AidaLot | null {
    if (!this.aida || !this.aida.campusRoot) return null;
    const dom = this.renderer.domElement;
    const rect = dom.getBoundingClientRect();
    const ptr = new THREE.Vector2(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    this.raycaster.setFromCamera(ptr, this.camera);
    const hits = this.raycaster.intersectObjects(this.growthPickTargets(), true);
    for (const h of hits) {
      if (!h.object.visible) continue;
      const ovId = h.object.userData?.lotId;
      if (typeof ovId === "number") {
        const l = AIDA_LOTS.find((x) => x.id === ovId);
        if (l) return l;
      }
      const lot = this.aida.lotFromObject(h.object);
      if (lot) return lot;
    }
    return null;
  }

  public dispose(): void {
    this.isDisposed = true;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener("resize", this.handleResize);
    window.removeEventListener("keydown", this.handleFpKeyDown);
    window.removeEventListener("keyup", this.handleFpKeyUp);
    this.controls.dispose();
    this.renderer.dispose();
  }
}
