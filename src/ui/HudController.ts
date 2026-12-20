import {
  BUILDING_DEFS,
  ROLE_CONFIGS,
  SYNERGY_RULES,
  type BuildingId,
  type KpiKey,
  type RoleId,
} from "../data/schema";
import type { BigCampusEvent, DecisionCard, RoleEvent, SenateAgenda } from "../data/events.types";
import { GRID_MAX, GRID_MIN, GRID_SIZE, ROLE_META, SYNERGY_LORE, type SimulationEngine } from "../sim/SimulationEngine";
import { isMobileHudViewport } from "./mobileViewport";
import { AGES, AGE_REQUIREMENTS as AGE_REQUIREMENTS_UI, LOT_SHORT_TR, TYPE_TR, ageName, unlockAgeOfType, type AgeAdvanceInfo } from "../sim/CampusGrowth";
import { SWIPE_CATEGORY_LABEL, SWIPE_ROLE_LABEL, swipeCardRole, type SwipeCard, type SwipeChoice } from "../sim/SwipeDeck";
import { SPRINT_MAX_TERMS, YEARS4_MAX_TERMS, computeModeMedal, computeSprintMedal, maxTermsForMode, type GameMode } from "../sim/Competition";
import { GOLD_COIN_HTML } from "./goldCoin";
import { pickForeignUniversityName, shortUniversityName } from "../sim/UniversityCatalog";
import { getDailySprintSeed, hashStringToSeed } from "../sim/prng";
import {
  COMBO_DEFS,
  ROLE_ACTION_PREVIEWS,
  SCENARIO_DEFS,
  requiredKpForLevel,
  type ScenarioId,
} from "../sim/Gamification";
import type { AidaLotInfo, CameraMode, CampusScene, SimInspectPayload } from "../scene/CampusScene";
import { ENCYCLOPEDIA_QUIZ, QUIZ_KP_REWARD } from "../sim/Kademe3Content";
import { getCharactersForRole } from "../sim/RpgCharacters";
import type { ReplayVerifyResult } from "../sim/ReplayVerifier";
import { fetchChampionCampusHash, type GlobalChampionEntry } from "../sim/GlobalLeaderboard";
import {
  clearStoredRunId,
  fetchLiveLeaderboard,
  issueRunSession,
  readStoredRunId,
  submitLiveScore,
  type LiveFilter,
  type LiveMode,
  type LiveSaveResult,
  type LiveScoreEntry,
} from "../sim/LiveLeaderboard";
import type { SoundEngine } from "../audio/SoundEngine";
import { AIDA_LOTS, LOT_SHORT } from "../scene/AidaCampus";

const BUILD_ICONS: Record<BuildingId, { icon: string; short: string }> = {
  derslik: { icon: "🏫", short: "Lecture" },
  kule: { icon: "🗼", short: "Hall" },
  laboratuvar: { icon: "🧪", short: "Lab" },
  kutuphane: { icon: "📚", short: "Library" },
  yurt: { icon: "🛏️", short: "Dorm" },
  kafe: { icon: "☕", short: "Cafe" },
  avlu: { icon: "⛲", short: "Court" },
  amfi: { icon: "🎭", short: "Hall" },
  spor: { icon: "⚽", short: "Sports" },
};

const QUICK_ROLES: RoleId[] = ["rektor", "dekan", "profesor", "genelsekreter", "sks"];
const EXTRA_ROLES: RoleId[] = ["bolum", "oidb", "strateji", "yapi", "ogrenci"];

const KPI_LABELS: Record<KpiKey, string> = {
  MS: "Financial Sustainability",
  AI: "Academic Reputation",
  AK: "Accreditation & Education",
  AC: "Research Output",
  OM: "Student Satisfaction",
  PM: "Staff Satisfaction",
};

export class HudController {
  private root: HTMLElement;
  private sim: SimulationEngine;
  private scene: CampusScene;
  private sound: SoundEngine;

  private selectedTool: BuildingId | "erase" | null = null;
  private simSpeed: 0 | 1 | 2 = 1;
  private drawerTab: "senato" | "ansiklopedi" | null = null;
  private kpiPopoverOpen = false;
  private scoreModalOpen = false;
  private leaderboardModalOpen = false;
  private sprintModalOpen = false;
  private minimapOpen = typeof window !== "undefined" ? !isMobileHudViewport() : true;
  private startModalOpen = false;
  private draftProfile: "devlet" | "vakif" = "devlet";
  private draftScenario: ScenarioId = "tarihi";
  private draftMode: GameMode = "free";
  private draftSeedText = "";
  private draftPlayerName = "";
  private draftUniName = "";
  private startError = "";
  private startInvalid: "player" | "uni" | null = null;
  private liveRunId: string | null = null;
  private finishConfirmOpen = false;
  private endModalOpen = false;
  private liveFilter: LiveFilter = "all";
  private liveEntries: LiveScoreEntry[] = [];
  private liveTotal = 0;
  private liveSave: LiveSaveResult | null = null;
  private liveSaveBusy = false;
  private liveBoardError = "";
  private cardsRunFinished = false;
  private minimapDragging = false;
  private moreRolesOpen = false;
  private confirmNewCampus = false;
  private placeCombo = 0;

  private toastEl!: HTMLElement;
  private toastTimer = 0;
  private activeToastText = "";
  private activeToastTone: "info" | "success" | "warn" = "info";
  private activeToastUntil = 0;
  private activeToastUndo = false;
  private lastKpiPillValues = new Map<string, string>();
  // Kart Modu (swipe cards) — default playstyle
  private playStyle: "cards" | "classic" = "cards";
  private draftPlayStyle: "cards" | "classic" = "cards";
  private swipeCard: SwipeCard | null = null;
  private lastSwipePlateRole: RoleId | null = null;
  private lastSwipePlateCardId: string | null = null;
  private swipePlateSwapFrom: RoleId | null = null;
  private assignedUniName = pickForeignUniversityName();
  private swipeImpact: string | null = null;
  private swipeImpactTimer = 0;
  private swipeBusy = false;
  private swipeKeyBound = false;
  private static readonly TOAST_MS = 3400;
  private hoverEl!: HTMLElement;
  private clockSpan: HTMLElement | null = null;
  // Age 3 UI state
  private encycSubTab: "sinerji" | "quiz" | "bahce" = "sinerji";
  private selectedSim: SimInspectPayload | null = null;
  private selectedLot: AidaLotInfo | null = null;
  private cameraMode: CameraMode = "orbit";
  private quizIndex = 0;
  private quizLastFeedback: { qId: string; correct: boolean; kpAwarded: number; alreadyAnswered: boolean; explanation: string } | null = null;
  private quizStreak = 0;
  private speechLayerEl: HTMLElement | null = null;
  private lastSpeechUpdate = 0;
  private candidatePickerOpen = false;
  // Age 5: Global Leaderboard & Replay Verifier state
  private lbTab: "ai" | "global" = "ai";
  private globalEntries: GlobalChampionEntry[] = [];
  private globalSource: "cloud" | "local" = "local";
  private globalLoaded = false;
  private lastVerifyResult: ReplayVerifyResult | null = null;
  // Mobile HUD declutter state (<= 768px)
  private mobileSheet: "build" | "role" | "senato" | "status" | "menu" | "encyc" | null = null;
  private mobileSheetSnap: "half" | "full" = "half";
  private mobileStatusTab: "kpi" | "ai" | "global" = "kpi";

  constructor(root: HTMLElement, sim: SimulationEngine, scene: CampusScene, sound: SoundEngine, showStartModal = false) {
    this.root = root;
    this.sim = sim;
    this.scene = scene;
    this.sound = sound;
    this.startModalOpen = showStartModal;
    this.draftProfile = sim.state.profile;
    this.draftScenario = sim.scenario;
    this.draftPlayerName = "";
    this.draftUniName = this.assignedUniName;

    this.bindSceneCallbacks();
    this.bindKeyboard();
    this.render();
  }

  private bindSceneCallbacks(): void {
    this.scene.onPlaceAction = (type, gx, gz, rot) => {
      const res = this.sim.placeBuilding(type, gx, gz, rot);
      if (res.ok) {
        this.sound.playPlace(this.placeCombo++);
        this.scene.syncBuildings();
        if (this.sim.canUndoLastBuild()) {
          const nm = res.building ? BUILDING_DEFS[res.building.type].name : "Building";
          this.showToast("🏗️ " + nm + " placed", "success", true);
        }
      } else if (res.reason) {
        this.showToast(res.reason, "warn");
      }
    };

    this.scene.onPreviewLock = () => {
      this.sound.playPreviewLock();
    };

    this.scene.onEraseAction = (gx, gz) => {
      if (this.sim.removeBuildingAt(gx, gz)) {
        this.sound.playDelete();
        this.scene.syncBuildings();
      }
    };

    this.scene.onHoverInfo = (text) => {
      if (!this.hoverEl) return;
      if (text) {
        this.hoverEl.textContent = text;
        this.hoverEl.classList.add("visible");
      } else {
        this.hoverEl.classList.remove("visible");
      }
    };

    this.scene.onDayTick = (dayFraction, alt) => {
      if (this.clockSpan) {
        this.clockSpan.textContent = this.scene.getClockText();
      }
      if (this.minimapOpen) {
        this.drawMinimap();
      }
      this.updateSpeechBubbles();
      this.updateAidaLabels();
      // AIDA orthographic camera sits high (~74 desktop, ~57 portrait); a fixed daytime altitude keeps ambience unmuffled.
      this.sound.syncAtmosphere(this.sim.getSeason(), dayFraction, 12);
    };

    this.scene.onTermAutoAdvance = () => {
      this.sim.advanceTerm();
      this.scene.applySeasonPalette(this.sim.getSeason());
    };

    this.sim.onStateChange = () => {
      this.sound.setCrisisDuck(Boolean(this.sim.bankrupt));
      this.scene.syncAchievementGarden(this.sim.unlockedGardenIds);
      this.scene.syncWeather(this.sim.weather);
      this.render();
    };

    this.sim.onWeatherChange = (w) => {
      this.scene.syncWeather(w);
      this.sound.setWeatherAudio(w);
    };

    this.sim.onGardenUnlock = () => {
      this.sound.playGardenUnlock();
      this.scene.syncAchievementGarden(this.sim.unlockedGardenIds);
    };

    this.scene.onAidaNotice = (text, kind) => {
      this.showToast(text, kind);
    };

    this.scene.onLotSelected = (info) => {
      this.selectedLot = info;
      if (info) this.sound.playSimClick();
      if (info) this.selectedSim = null;
      this.render();
    };

    this.scene.onSimSelected = (info) => {
      this.selectedSim = info;
      if (info) {
        if (this.mobileSheet) {
          this.mobileSheet = null;
          this.scene.setMobileSheetOffset(0);
        }
        this.sound.playSimClick();
      }
      this.render();
    };

    this.scene.onCameraModeChange = (mode) => {
      this.cameraMode = mode;
      if (mode !== "orbit" && this.mobileSheet) {
        this.mobileSheet = null;
        this.scene.setMobileSheetOffset(0);
      }
      this.sound.playCameraWhoosh();
      this.render();
    };

    this.sim.onRankUp = (newRank) => {
      this.sound.playRankUp();
      this.showToast("📈 You moved up the ranking. New rank: #" + newRank + "/6", "success");
    };

    this.sim.onComboAudio = (step) => {
      this.sound.playComboStep(step);
      this.sound.playComboArp(step);
    };

    this.sim.onSprintFinish = (_tp, medal, _rank) => {
      this.sound.playMedalFanfare(medal);
      void this.finishAndSaveRun();
    };

    this.sim.onSynergyDiscovered = (rule, isFirstEver) => {
      this.sound.playSynergy();
      this.sound.playComboArp(2);
      this.scene.syncBuildings();
      this.scene.triggerCelebration("synergy");
      this.showToast(
        isFirstEver
          ? `✨ New special building discovered: ${rule.name}! (added to the encyclopedia)`
          : `✨ New ${rule.name} completed!`,
        "success",
      );
    };

    this.sim.onToast = (msg, tone) => this.showToast(msg, tone);

    this.sim.onVisualEvent = (evt) => {
      if (evt.kind === "graduation" || evt.kind === "festival") {
        this.sound.playCelebration();
        this.scene.triggerCelebration(evt.kind);
      } else if (evt.kind === "bell") {
        this.sound.playBell();
        this.scene.triggerCelebration("bell");
      }
    };
  }

  private bindKeyboard(): void {
    window.addEventListener("keydown", (e) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "r" || e.key === "R") {
        this.scene.rotateTool();
      } else if (e.key === " ") {
        if (this.startModalOpen || this.scoreModalOpen) return;
        e.preventDefault();
        this.sim.advanceTerm();
        this.scene.applySeasonPalette(this.sim.getSeason());
      } else if (e.key === "Escape") {
        this.scoreModalOpen = false;
        this.selectTool(null);
      } else if ((e.key === "m" || e.key === "M") && !this.startModalOpen && this.sim.mode !== "sprint" && this.sim.sessionOrigin !== "champion") {
        this.setPlayStyle(this.playStyle === "cards" ? "classic" : "cards");
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) {
          if (this.sim.redo()) {
            this.sound.playPlace(2);
            this.scene.syncBuildings();
          }
        } else if (this.sim.canUndoLastBuild()) {
          this.performQuickUndo();
        } else if (this.sim.mode !== "sprint" && this.sim.undo()) {
          this.sound.playUndo();
          this.scene.syncBuildings();
        }
      }
    });
  }

  private selectTool(tool: BuildingId | "erase" | null): void {
    this.selectedTool = this.selectedTool === tool ? null : tool;
    this.scene.setSelectedTool(this.selectedTool);
    this.render();
  }

  /** Persistent toast host: lives as a sibling of #hud-root so render() (innerHTML rebuild) never removes an active toast. */
  private aidaLabelLayer: HTMLElement | null = null;

  private updateAidaLabels(): void {
    const parent = this.root.parentElement ?? document.body;
    if (!this.aidaLabelLayer) {
      const el = document.createElement("div");
      el.id = "aida-label-layer";
      el.className = "aida-label-layer";
      parent.appendChild(el);
      this.aidaLabelLayer = el;
    }
    const hide = this.startModalOpen || this.scoreModalOpen || this.leaderboardModalOpen || this.sprintModalOpen || this.endModalOpen;
    const pts = hide ? [] : this.scene.getAidaLabelPoints();
    const layer = this.aidaLabelLayer;
    const labelKey = pts.map((p) => p.id).join(",");
    if (layer.childElementCount !== pts.length || layer.dataset.key !== labelKey) {
      layer.dataset.key = labelKey;
      layer.innerHTML = pts.map((p) => `<span class="aida-lot-label" data-lot="${p.id}">${this.escapeHtml(p.text)}</span>`).join("");
    }
    const portrait = pts.length > 0 && !!pts[0].portrait;
    layer.classList.toggle("portrait", portrait);
    if (portrait) {
      // Portrait: labels sit in a strip on the sea above the island, so they never cover buildings.
      pts.forEach((p, i) => {
        const el = layer.children[i] as HTMLElement;
        el.style.transform = "";
        el.style.display = p.visible ? "" : "none";
      });
      return;
    }
    pts.forEach((p, i) => {
      const el = layer.children[i] as HTMLElement;
      el.style.transform = p.portrait
        ? `translate(-50%, -50%) translate(${Math.round(p.x)}px, ${Math.round(p.y)}px)`
        : `translate(-50%, -100%) translate(${Math.round(p.x)}px, ${Math.round(p.y)}px)`;
      el.style.display = p.visible ? "" : "none";
    });
  }

  private updateSpeechBubbles(): void {
    const now = performance.now();
    if (now - this.lastSpeechUpdate < 220) return;
    this.lastSpeechUpdate = now;
    const parent = this.root.parentElement ?? document.body;
    if (!this.speechLayerEl) {
      let el = parent.querySelector<HTMLElement>(":scope > #sim-speech-layer");
      if (!el) {
        el = document.createElement("div");
        el.id = "sim-speech-layer";
        el.className = "sim-speech-layer";
        parent.appendChild(el);
      }
      this.speechLayerEl = el;
    }
    // Speech bubbles belonged to the old hidden simulation people; the AIDA students do not speak.
    if (this.scene.isAidaCampus()) {
      this.speechLayerEl.innerHTML = "";
      return;
    }
    if (this.startModalOpen || this.scoreModalOpen || this.leaderboardModalOpen || this.sprintModalOpen || this.endModalOpen || this.finishConfirmOpen || this.drawerTab || this.mobileSheet) {
      this.speechLayerEl.innerHTML = "";
      return;
    }
    const maxBubbles = isMobileHudViewport() ? 1 : 2;
    const bubbles = this.scene.getProjectedSpeechBubbles(maxBubbles);
    if (bubbles.length === 0) {
      this.speechLayerEl.innerHTML = "";
      return;
    }
    this.speechLayerEl.innerHTML = bubbles
      .map((b) => `<div class="sim-bubble" style="left:${b.x}px;top:${b.y}px;"><span>${this.escapeHtml(b.text.slice(0, 56))}</span></div>`)
      .join("");
  }

  private ensureToastHost(): void {
    const parent = this.root.parentElement ?? document.body;
    let el = parent.querySelector<HTMLElement>(":scope > #hud-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "hud-toast";
      el.className = "toast-banner";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      parent.appendChild(el);
    }
    this.toastEl = el;
  }

  /** Places toast + session/challenge banners below the lowest top-HUD row (desktop/tablet); mobile keeps CSS bottom-dock toast. */
  private syncOverlayOffsets(): void {
    const isMob = isMobileHudViewport();
    const top = this.root.querySelector<HTMLElement>(isMob ? ".m-top-bar" : ".top-hud");
    if (!top) return;
    let bottom = top.getBoundingClientRect().bottom;
    top.querySelectorAll<HTMLElement>("*").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.height > 0 && r.bottom > bottom) bottom = r.bottom;
    });
    const crisis = this.root.querySelector<HTMLElement>(".crisis-banner");
    let y = Math.ceil(bottom + 8);
    if (crisis) y = Math.max(y, Math.ceil(crisis.getBoundingClientRect().bottom + 8));
    document.documentElement.style.setProperty("--hud-overlay-top", `${y}px`);
    const banner = this.root.querySelector<HTMLElement>(".session-banner");
    const bannerBottom = banner ? Math.ceil(banner.getBoundingClientRect().bottom + 6) : y;
    document.documentElement.style.setProperty("--hud-camera-top", `${Math.max(y, bannerBottom)}px`);
    if (isMob) {
      const camExit = this.root.querySelector<HTMLElement>(".m-cam-exit");
      const extraBottom = Math.max(
        banner ? Math.ceil(banner.getBoundingClientRect().bottom + 6) : y,
        camExit ? Math.ceil(camExit.getBoundingClientRect().bottom + 6) : y,
      );
      document.documentElement.style.setProperty("--m-top-extra", `${Math.max(0, extraBottom - y)}px`);
      document.documentElement.style.setProperty("--hud-toast-top", `${extraBottom}px`);
    } else if (banner && this.toastEl && this.toastEl.classList.contains("visible")) {
      document.documentElement.style.setProperty("--hud-toast-top", `${Math.max(y, bannerBottom + 2)}px`);
    } else {
      document.documentElement.style.setProperty("--hud-toast-top", `${y}px`);
    }
  }

  private restoreActiveToast(): void {
    if (!this.toastEl) return;
    const remaining = this.activeToastUntil - Date.now();
    if (remaining > 0 && this.activeToastText) {
      if (this.activeToastUndo) {
        this.toastEl.innerHTML = "<span>" + this.escapeHtml(this.activeToastText) + "</span><button type=\"button\" class=\"toast-undo\" aria-label=\"Undo last placement\">↶ Undo</button>";
        this.bindToastUndo();
      } else {
        this.toastEl.textContent = this.activeToastText;
      }
      this.toastEl.className = "toast-banner visible " + this.activeToastTone + (this.activeToastUndo ? " has-undo" : "");
    }
  }

  private applyKpiPulse(): void {
    this.root.querySelectorAll<HTMLElement>("[data-kpi-pill]").forEach((el) => {
      const key = el.dataset.kpiPill ?? "";
      const val = el.dataset.kpiVal ?? "";
      const prev = this.lastKpiPillValues.get(key);
      if (prev !== undefined && prev !== val) {
        el.classList.remove("kpi-pulse");
        void el.offsetWidth;
        el.classList.add("kpi-pulse");
        window.setTimeout(() => el.classList.remove("kpi-pulse"), 400);
      }
      this.lastKpiPillValues.set(key, val);
    });
  }

  private kpiAlertClass(v: number): string {
    if (v < 30) return "kpi-crit";
    if (v < 45) return "kpi-warn";
    return "";
  }

  private performQuickUndo(): void {
    const res = this.sim.undoLastBuild();
    if (!res.ok) return;
    this.sound.playUndo();
    this.scene.syncBuildings();
    this.showToast("↶ Undone: " + (res.buildingName ?? "Building") + " (+" + (res.refunded ?? 0).toFixed(1) + " refunded)", "info");
  }

  private bindToastUndo(): void {
    const btn = this.toastEl?.querySelector<HTMLButtonElement>(".toast-undo");
    btn?.addEventListener("click", (e) => {
      e.stopPropagation();
      this.performQuickUndo();
    });
  }

  public showToast(msg: string, tone: "info" | "success" | "warn" = "info", withUndo = false): void {
    this.ensureToastHost();
    this.activeToastText = msg;
    this.activeToastTone = tone;
    this.activeToastUndo = withUndo;
    this.activeToastUntil = Date.now() + HudController.TOAST_MS;
    if (withUndo) {
      this.toastEl.innerHTML = "<span>" + this.escapeHtml(msg) + "</span><button type=\"button\" class=\"toast-undo\" aria-label=\"Undo last placement\">↶ Undo</button>";
      this.bindToastUndo();
    } else {
      this.toastEl.textContent = msg;
    }
    this.toastEl.classList.toggle("has-undo", withUndo);
    this.toastEl.className = `toast-banner visible ${tone}` + (withUndo ? " has-undo" : "");
    this.syncOverlayOffsets();
    window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.activeToastUntil = 0;
      this.toastEl.classList.remove("visible");
    }, HudController.TOAST_MS);
  }

  private formatEffects(effects?: Partial<Record<KpiKey, number>>, cashDelta?: number): string {
    const tags: string[] = [];
    if (typeof cashDelta === "number" && cashDelta !== 0) {
      tags.push(`<span class="eff-tag ${cashDelta > 0 ? "pos" : "neg"}">${cashDelta > 0 ? "+" : ""}${cashDelta}</span>`);
    }
    if (effects) {
      for (const [k, v] of Object.entries(effects)) {
        if (!v) continue;
        tags.push(`<span class="eff-tag ${v > 0 ? "pos" : "neg"}">${k} ${v > 0 ? "+" : ""}${v}</span>`);
      }
    }
    return tags.length > 0 ? `<div class="effects-line">${tags.join("")}</div>` : "";
  }

  /** Term label for limited runs (legacy Sprint links and the 4-year mode). */
  private sprintTermLabel(): string {
    const t = this.sim.state.tick;
    const cap = maxTermsForMode(this.sim.mode) ?? SPRINT_MAX_TERMS;
    const noun = this.sim.mode === "years4" ? "4 years" : "Sprint";
    if (this.sim.sprintFinished || t > cap) {
      return t > cap ? `${noun} finished · Term ${t}` : `Term ${cap}/${cap} (done)`;
    }
    return `Term ${t}/${cap}`;
  }

  private playStyleToggleHtml(): string {
    const cardsOn = this.playStyle === "cards";
    return `<div class="mode-toggle hud-interactive" role="radiogroup" aria-label="Play style">
      <button type="button" role="radio" aria-checked="${cardsOn ? "true" : "false"}" class="mode-toggle-btn ${cardsOn ? "active" : ""}" data-playstyle="cards">🃏 <span class="mt-full">Card Mode</span><span class="mt-short">Cards</span></button>
      <button type="button" role="radio" aria-checked="${cardsOn ? "false" : "true"}" class="mode-toggle-btn ${cardsOn ? "" : "active"}" data-playstyle="classic">🏛️ <span class="mt-full">Full Management</span><span class="mt-short">Full</span></button>
    </div>`;
  }

  public render(): void {
    const s = this.sim.state;
    const roleMeta = ROLE_META[s.activeRole];
    const roleCfg = this.sim.getRoleConfig();
    document.documentElement.style.setProperty("--role-accent", roleMeta.accent);

    const net = this.sim.lastTermSummary.net;
    const ratio = this.sim.lastTermSummary.ratio.toFixed(1);
    const crowdLocked = this.sim.isOvercrowdingLocked();
    const synFound = this.sim.discoveredSynergies.size;
    const board = this.sim.getLeaderboardEntries();
    const playerRankEntry = board.find((e) => e.isPlayer) ?? board[0];

    this.root.innerHTML = `
      <div class="top-hud">
        <div class="top-pills-left">
          <!-- Pill 1: Identity + Season/Time + Speed + Mute -->
          <div class="hud-pill hud-pill-identity hud-interactive">
            <input id="uni-name-input" class="uni-name-input" value="${this.escapeHtml(this.sim.universityName)}" title="${this.escapeHtml(this.sim.universityName)}" readonly aria-label="University name" />
            <span id="btn-profile-toggle" class="profile-badge" title="University type">${s.profile === "devlet" ? "Public" : "Private"}</span>
            <span class="season-tag">Year ${s.year} • ${this.sim.getSeasonLabel()} • <span id="hud-clock">${this.scene.getClockText()}</span></span>
            <div class="hud-controls-cluster">
            <div class="speed-group">
              <button class="icon-btn ${this.simSpeed === 0 ? "active" : ""}" data-speed="0" title="Duraklat">⏸</button>
              <button class="icon-btn ${this.simSpeed === 1 ? "active" : ""}" data-speed="1" title="Normal speed">1x</button>
              <button class="icon-btn ${this.simSpeed === 2 ? "active" : ""}" data-speed="2" title="Fast">2x</button>
              <button class="icon-btn" id="btn-next-term" title="Advance to the next term" ${this.sim.sessionOrigin === "champion" ? "disabled" : ""}>⏭</button>
            </div>
            <button class="icon-btn" id="btn-weather-toggle" ${this.sim.sessionOrigin === "champion" ? "disabled" : ""} title="Change weather (clear / cloudy / rainy)">${this.sim.weather === "yagmurlu" ? "🌧️" : this.sim.weather === "bulutlu" ? "⛅" : "☀️"}</button>
            <button class="icon-btn" id="btn-mute" title="Mute or unmute">${this.sound.isMuted() ? "🔇" : "🔊"}</button>
            <button class="icon-btn ${this.sound.isLeitmotifEnabled() ? "active" : ""}" id="btn-music" aria-pressed="${this.sound.isLeitmotifEnabled()}" title="Campus melody (on/off)">🎵</button>
            <button class="icon-btn finish-run-btn" id="btn-finish-run" title="Save score to leaderboard" aria-label="Save score to leaderboard">🏁</button>
            </div>
          </div>

          <!-- Pill 2: Budget -->
          <button class="hud-pill clickable" data-kpi-pill="cash" data-kpi-val="${s.cash.toFixed(1)}" data-toggle-kpi="1" title="Open the 7 KPI details">
            ${GOLD_COIN_HTML} ${s.cash.toFixed(1)} <span class="${net >= 0 ? "delta-pos" : "delta-neg"}">(${net >= 0 ? "+" : ""}${net.toFixed(1)})</span>
          </button>

          <!-- Pill 3: Academic Rep & Accreditation -->
          <button class="hud-pill clickable ${this.kpiAlertClass(Math.min(s.kpis.AI, s.kpis.AK))}" data-kpi-pill="AI" data-kpi-val="${s.kpis.AI}" data-toggle-kpi="1" title="Academic reputation and accreditation">
            🏅 Reputation ${s.kpis.AI} • Accred. ${s.kpis.AK}
          </button>

          <!-- Pill 4: Student Satisfaction -->
          <button class="hud-pill clickable ${this.kpiAlertClass(s.kpis.OM)}" data-kpi-pill="OM" data-kpi-val="${s.kpis.OM}" data-toggle-kpi="1" title="Student satisfaction">
            😊 Students ${s.kpis.OM}
          </button>

          <!-- Pill 5: Capacity + >35 Overcrowding Lock Warning -->
          <button class="hud-pill clickable ${crowdLocked ? "crowd-lock-pill" : ""}" data-toggle-kpi="1" title="${crowdLocked ? "Overcrowding lock (>35:1): actions that raise enrollment are locked." : "Capacity and student/faculty ratio"}">
            ${crowdLocked ? "🔒" : "👥"} Capacity ${this.safePct(s.capacityScore)} (${ratio}:1)${crowdLocked ? " · Locked" : ""}
          </button>
        </div>

        <div class="top-pills-right">
          ${this.playStyleToggleHtml()}
          ${this.sim.mode === "sprint" || this.sim.mode === "years4" ? `<button class="hud-pill clickable sprint-pill" id="btn-sprint-status" title="${this.sim.mode === "years4" ? "4 years (8 terms)" : "Legacy 10-term Sprint"}">🏁 ${this.sprintTermLabel()}</button>` : ""}
          <button class="hud-pill clickable rank-pill" id="btn-leaderboard" title="Live leaderboard and rival universities">
            📊 #${playerRankEntry.rank}/${board.length} · ${this.sim.scoreBreakdown.totalScore.toLocaleString("en-US")} TP
          </button>
          <button class="hud-pill clickable tp-pill" id="btn-score-modal" title="Score breakdown">
            🏆 Breakdown
          </button>
          <button class="hud-pill clickable" id="btn-tab-senato">
            ⚖️ Senate
          </button>
          <button class="hud-pill clickable" id="btn-tab-ansiklopedi">
            📖 Encyclopedia (${synFound}/5)
          </button>
          <button class="hud-pill clickable" id="btn-open-garden" title="Achievement garden (${this.sim.unlockedGardenIds.size}/12)">
            🌳 ${this.sim.unlockedGardenIds.size}/12
          </button>
          <button class="hud-pill clickable" id="btn-toggle-minimap" title="Toggle campus mini-map">
            🗺️
          </button>
          <button class="hud-pill clickable" id="btn-new-campus" title="Start a new game">
            ✨ New
          </button>
        </div>
      </div>

      ${this.renderSessionBanner()}
      ${this.kpiPopoverOpen ? this.renderKpiPopover() : ""}
      ${this.scoreModalOpen ? this.renderScoreModal() : ""}
      ${this.leaderboardModalOpen ? this.renderLeaderboardModal(board) : ""}
      ${this.sprintModalOpen ? this.renderSprintModal(board) : ""}
      ${this.startModalOpen ? this.renderStartModal() : ""}
      ${this.finishConfirmOpen ? this.renderFinishConfirm() : ""}
      ${this.endModalOpen ? this.renderEndModal() : ""}
      ${this.minimapOpen ? this.renderMinimapWidget() : ""}
      ${this.renderCameraBar()}
      ${this.selectedSim ? this.renderSimInspectCard(this.selectedSim) : ""}
      ${this.selectedLot && !this.startModalOpen ? this.renderLotCard(this.selectedLot) : ""}

      ${this.sim.bankrupt ? `<div class="crisis-banner hud-interactive" role="alert">
        <div>⚠️ <strong>Receivership / bankruptcy</strong> — cash ${s.cash.toFixed(1)}. New construction is restricted. To recover, request <strong>🛟 emergency funding</strong>${this.sim.isRoleInSquad("rektor") ? " or use the Rector <strong>crisis package (+12)</strong>" : ""}, then advance the term (Space).</div>
        <div class="crisis-actions">
          <button class="crisis-btn rescue" id="btn-emergency-rescue" ${this.sim.getEmergencyRescueCooldown() > 0 ? "disabled" : ""}>🛟 Request emergency funding (+50)${this.sim.getEmergencyRescueCooldown() > 0 ? ` · ${this.sim.getEmergencyRescueCooldown()} terms later` : ""}</button>
          <button class="crisis-btn" id="btn-crisis-new-campus">✨ New campus</button>
        </div>
      </div>` : this.sim.state.supervision ? `<div class="crisis-banner supervision" role="status">🧾 <strong>Financial supervision</strong> — kasa ${this.sim.state.negativeCashTerms} terms in deficit.</div>` : ""}
      <div id="hud-hover" class="hover-chip"></div>

      <!-- Bottom-Left Role Stat Card + Action Previews + Role Switcher -->
      <div class="role-dock ${this.sim.sessionOrigin === "champion" ? "champion-readonly" : ""}">
        ${this.renderRoleStatCard()}
        <div class="role-actions-row">
          ${roleCfg.actions
            .slice(0, 3)
            .map((act) => {
              const key = `${roleCfg.id}:${act.id}`;
              const readyAt = this.sim.roleActionCooldowns[key] ?? 0;
              const inSquad = this.sim.isRoleInSquad(roleCfg.id);
              const apLeft = this.sim.getRoleAP(roleCfg.id);
              const crowdActionLocked = this.sim.isActionLockedByOvercrowding(roleCfg.id, act.id);
              const disabled = !inSquad || apLeft <= 0 || s.tick < readyAt || crowdActionLocked;
              const prev = ROLE_ACTION_PREVIEWS[key];
              const lockTip = crowdActionLocked ? "🔒 Overcrowding (>35:1): enrollment cannot be raised" : prev ? prev.summary + " · Success " + prev.successPct + "%" : act.label;
              return `<button class="role-action-chip ${crowdActionLocked ? "locked-crowd" : ""}" data-role-action="${act.id}" ${disabled ? "disabled" : ""} title="${this.escapeHtml(lockTip)}">
                <span class="act-title">${crowdActionLocked ? "🔒" : roleMeta.emoji} ${act.label}${s.tick < readyAt ? ` (${readyAt - s.tick}d)` : ""}</span>
                ${crowdActionLocked ? `<span class="act-preview">🔒 >35:1 Locked</span>` : prev ? `<span class="act-preview">${prev.summary} · ${prev.successPct}%</span>` : ""}
              </button>`;
            })
            .join("")}
        </div>
        <div class="role-bar hud-interactive">
          ${QUICK_ROLES.map((rid) => {
            const m = ROLE_META[rid];
            const inSq = this.sim.isRoleInSquad(rid);
            return `<button class="role-btn ${s.activeRole === rid ? "active" : ""}" data-role="${rid}">${inSq ? '<span class="squad-dot">●</span>' : ""}${m.emoji} ${m.shortLabel}</button>`;
          }).join("")}
          <button class="role-btn ${EXTRA_ROLES.includes(s.activeRole) ? "active" : ""}" id="btn-more-roles">
            ${EXTRA_ROLES.includes(s.activeRole) ? ROLE_META[s.activeRole].emoji + " " + ROLE_META[s.activeRole].shortLabel : "More"} ▾
          </button>
          <div class="more-roles-menu ${this.moreRolesOpen ? "open" : ""}">
            ${EXTRA_ROLES.map((rid) => {
              const cfg = ROLE_CONFIGS.find((r) => r.id === rid)!;
              const m = ROLE_META[rid];
              const inSq = this.sim.isRoleInSquad(rid);
              return `<button class="role-btn ${s.activeRole === rid ? "active" : ""}" style="text-align:left" data-role="${rid}">${inSq ? "● " : ""}${m.emoji} ${cfg.name}</button>`;
            }).join("")}
          </div>
        </div>
        <!-- Desktop: all 10 roles, two rows of five, no "Diğer" menu -->
        <div class="role-bar role-bar-all hud-interactive">
          ${[QUICK_ROLES, EXTRA_ROLES].map((row) => `<div class="role-bar-row">${row.map((rid) => {
            const m = ROLE_META[rid];
            const inSq = this.sim.isRoleInSquad(rid);
            return `<button class="role-btn ${s.activeRole === rid ? "active" : ""}" data-role="${rid}">${inSq ? '<span class="squad-dot">●</span>' : ""}${m.emoji} ${m.shortLabel}</button>`;
          }).join("")}</div>`).join("")}
        </div>
      </div>

      <!-- Bottom-Center Floating Build Bar -->
      <div class="build-bar hud-interactive ${this.sim.sessionOrigin === "champion" ? "champion-readonly" : ""}">
        ${(Object.keys(BUILDING_DEFS) as BuildingId[])
          .filter((bid) => bid !== "kule") // Kule removed from the build bar; existing kule buildings still load
          .map((bid) => {
            const def = BUILDING_DEFS[bid];
            const meta = BUILD_ICONS[bid];
            const lockedAge = this.sim.isBuildingTypeUnlocked(bid) ? 0 : unlockAgeOfType(bid);
            return `<button class="build-btn ${this.selectedTool === bid ? "active" : ""}${lockedAge ? " growth-locked" : ""}" data-build="${bid}" ${lockedAge ? `data-locked-age="${lockedAge}"` : ""} title="${lockedAge ? `🔒 ${def.name}: Age ${lockedAge} (${ageName(lockedAge)}) unlocks it` : `${def.name} (${def.cost})`}">
              ${lockedAge ? `<span class="growth-lock-badge">🔒 K${lockedAge}</span>` : ""}
              <span class="b-ico">${meta.icon}</span>
              <span class="b-lbl">${meta.short}</span>
              <span class="b-cost">${GOLD_COIN_HTML} ${def.cost}</span>
            </button>`;
          })
          .join("")}
        <div class="bar-divider"></div>
        <button class="build-btn ${this.selectedTool === "erase" ? "active" : ""}" id="btn-erase" title="Eraser (right click / Alt)">
          <span class="b-ico">🧹</span><span class="b-lbl">Eraser</span><span class="b-cost">40%</span>
        </button>
        <button class="build-btn" id="btn-rotate" title="Rotate (R)">
          <span class="b-ico">🔄</span><span class="b-lbl">Rotate</span><span class="b-cost">R</span>
        </button>
        <button class="build-btn" id="btn-undo" ${this.sim.mode !== "sprint" && (this.sim.canUndoLastBuild() || this.sim.canUndo()) ? "" : "disabled"} title="Undo (Ctrl/Cmd+Z)">
          <span class="b-ico">↶</span><span class="b-lbl">Undo</span><span class="b-cost">&nbsp;</span>
        </button>
        <button class="build-btn" id="btn-redo" ${this.sim.canRedo() ? "" : "disabled"} title="Redo">
          <span class="b-ico">↷</span><span class="b-lbl">Redo</span><span class="b-cost">&nbsp;</span>
        </button>
        <div class="bar-divider"></div>
        <button class="build-btn" id="btn-share" title="Share with one link (#s=)">
          <span class="b-ico">🔗</span><span class="b-lbl">Share</span><span class="b-cost">Link</span>
        </button>
        <button class="build-btn" id="btn-postcard" title="Diorama postcard (1200×630 PNG)">
          <span class="b-ico">🖼️</span><span class="b-lbl">Postcard</span><span class="b-cost">1200×630</span>
        </button>
      </div>

      <div class="control-hints">Left click: place · Right drag: rotate · Scroll: zoom · Z: undo · Space: next term</div>

      <!-- Right Single Collapsible Drawer -->
      <aside class="right-drawer hud-interactive ${this.drawerTab ? "open" : ""}">
        ${this.drawerTab === "senato" ? this.renderSenatoDrawer() : this.drawerTab === "ansiklopedi" ? this.renderEncyclopediaDrawer() : ""}
      </aside>

      <!-- Mobile Decluttered HUD (shown only on <= 768px via CSS) -->
      ${this.renderMobileHud(board, crowdLocked)}

      ${this.cardsActive() ? this.renderCardMode() : ""}
    `;
    document.body.classList.toggle("play-cards", this.cardsActive());
    document.body.classList.toggle("m-sheet-open", !!this.mobileSheet);

    this.syncOverlayOffsets();
    this.restoreActiveToast();
    this.hoverEl = this.root.querySelector("#hud-hover")!;
    this.clockSpan = this.root.querySelector("#hud-clock");
    this.attachDomListeners();
    const activeChip = this.root.querySelector<HTMLElement>(".m-role-strip .m-role-chip.active");
    if (activeChip && activeChip.offsetParent) {
      const strip = activeChip.parentElement!;
      strip.scrollLeft = Math.max(0, activeChip.offsetLeft - (strip.clientWidth - activeChip.offsetWidth) / 2);
    }
    this.bindCardMode();
    this.bindLiveRunUi();
    if (this.cardsActive()) this.playTitlePlateSwap();
    if (this.startModalOpen && this.startInvalid) {
      const field = this.root.querySelector<HTMLInputElement>(this.startInvalid === "player" ? "#start-player-name" : "#start-uni-name");
      field?.focus();
    }
    this.applyKpiPulse();
    if (this.minimapOpen) this.drawMinimap();
    this.updateGrowthPanel();
  }

  // ---------------------------------------------------------------- Age-of-Empires growth panel
  private growthPanel: HTMLElement | null = null;
  private growthDetailsOpen = false;
  private ageBanner: HTMLElement | null = null;

  private updateGrowthPanel(): void {
    const parent = this.root.parentElement ?? document.body;
    if (!this.growthPanel) {
      const el = document.createElement("div");
      el.id = "growth-panel";
      el.className = "growth-panel hud-interactive";
      parent.appendChild(el);
      this.growthPanel = el;
      el.addEventListener("click", (ev) => {
        const t = ev.target as HTMLElement;
        if (t.closest("[data-growth-toggle]")) {
          this.growthDetailsOpen = !this.growthDetailsOpen;
          this.updateGrowthPanel();
        }
      });
      this.sim.onAgeAdvance = (info) => this.showAgeBanner(info);
    }
    const el = this.growthPanel;
    const hide = this.startModalOpen || this.scoreModalOpen || this.leaderboardModalOpen || this.sprintModalOpen || this.endModalOpen;
    if (hide) { el.style.display = "none"; return; }
    el.style.display = "";
    const sim = this.sim;
    const lots = sim.getUnlockedLots().size;
    if (sim.growthLegacy) {
      el.innerHTML = '<button type="button" class="growth-chip" data-growth-toggle="1" title="Saved campus">🏛️ Age ' + sim.state.level + ' · ' + lots + '/12 plots</button>' +
        (this.growthDetailsOpen ? '<div class="growth-details"><div class="growth-sub">Saved campus: the whole island stays open and buildings are kept.</div>' + this.growthAgeList() + '</div>' : '');
      return;
    }
    const prog = sim.getAgeProgress();
    let html = '<button type="button" class="growth-chip" data-growth-toggle="1" title="Age and growth conditions">🏛️ Age ' + sim.age + ' · ' + this.escapeHtml(ageName(sim.age)) + ' · 🗺️ ' + lots + '/12</button>';
    if (prog) {
      const done = prog.items.filter((i) => i.ok).length;
      html += '<div class="growth-next' + (prog.ready ? " ready" : "") + '"><span class="growth-next-title">Age ' + prog.next + ' needs ' + done + '/' + prog.items.length + ' conditions met</span>' +
        prog.items.map((i) => '<span class="' + (i.ok ? "ok" : "todo") + '">' + (i.ok ? "✓ " : "○ ") + this.escapeHtml(i.label) + ' ' +
          (i.ok ? i.have.toLocaleString("en-US") + ' (at least ' + i.need.toLocaleString("en-US") + ')' : i.have.toLocaleString("en-US") + ' / ' + i.need.toLocaleString("en-US")) + '</span>').join("") + '</div>';
    } else {
      html += '<div class="growth-next ready">Final age: the whole island is open</div>';
    }
    if (this.growthDetailsOpen) html += '<div class="growth-details">' + this.growthAgeList() + '</div>';
    el.innerHTML = html;
  }

  private growthAgeList(): string {
    const sim = this.sim;
    return AGES.map((a) => {
      const reached = sim.growthLegacy || a.level <= sim.age;
      const req = AGE_REQUIREMENTS_UI.find((r) => r.to === a.level);
      const cond = req ? 'Advance: ' + req.students.toLocaleString("en-US") + ' students · Prestige ' + req.prestige + ' · ' + req.buildings + ' buildings · Indicator avg. ' + req.avgKpi : 'Starting age';
      return '<div class="growth-age' + (reached ? " reached" : "") + '"><strong>' + (reached ? "✅" : "🔒") + ' Age ' + a.level + ' · ' + this.escapeHtml(a.name) + '</strong>' +
        '<small>' + this.escapeHtml(cond) + '</small>' +
        '<small>Land: +' + a.newLots.length + ' plots (' + a.newLots.map((l) => LOT_SHORT_TR[l]).join(", ") + ')</small>' +
        '<small>Buildings: ' + a.newTypes.map((t) => TYPE_TR[t]).join(", ") + ' · ' + a.upgrades.join(", ") + '</small></div>';
    }).join("");
  }

  private showAgeBanner(info: AgeAdvanceInfo): void {
    if (!this.ageBanner) {
      const el = document.createElement("div");
      el.id = "age-banner";
      el.className = "age-banner hud-interactive";
      el.setAttribute("role", "status");
      (this.root.parentElement ?? document.body).appendChild(el);
      this.ageBanner = el;
      el.addEventListener("click", () => { el.classList.remove("show"); });
    }
    const el = this.ageBanner;
    el.innerHTML = '<div class="age-banner-kicker">AGE ADVANCED</div><div class="age-banner-title">🏛️ Age ' + info.to + ' · ' + this.escapeHtml(info.name) + '</div>' +
      '<div class="age-banner-line">🗺️ New land: ' + info.newLots.map((l) => LOT_SHORT_TR[l]).join(", ") + '</div>' +
      '<div class="age-banner-line">🏗️ New buildings: ' + info.newTypes.map((t) => TYPE_TR[t]).join(", ") + '</div>' +
      '<div class="age-banner-line">⬆️ ' + info.upgrades.map((u) => this.escapeHtml(u)).join(" · ") + '</div>';
    el.classList.remove("show");
    void el.offsetWidth;
    el.classList.add("show");
    window.setTimeout(() => el.classList.remove("show"), 6500);
    this.sound.playGardenUnlock();
  }

  private openMobileSheet(tab: "build" | "role" | "senato" | "status" | "menu" | "encyc", snap: "half" | "full" = "half"): void {
    if (this.mobileSheet !== tab) this.sound.playDrawerSlide(true);
    this.mobileSheet = tab;
    this.mobileSheetSnap = snap;
    // ActiveOverlay mutual exclusion: close Sim card & desktop drawer/popover
    if (this.selectedSim) {
      this.selectedSim = null;
      this.scene.selectSimByIndex(-1);
    }
    this.drawerTab = null;
    this.kpiPopoverOpen = false;
    // Mobile regression P2-3: opening any bottom sheet auto-closes the Mini-Harita.
    this.minimapOpen = false;
    if (tab === "status" && this.mobileStatusTab === "global" && !this.globalLoaded) {
      void this.ensureGlobalLeaderboardLoaded();
    }
    this.scene.setMobileSheetOffset(snap === "half" ? 0.45 : 0);
    this.render();
  }

  private closeMobileSheet(): void {
    if (this.mobileSheet) this.sound.playDrawerSlide(false);
    this.mobileSheet = null;
    this.scene.setMobileSheetOffset(0);
    this.render();
  }

  private renderMobileHud(board: ReturnType<SimulationEngine["getLeaderboardEntries"]>, crowdLocked: boolean): string {
    const s = this.sim.state;
    const roleMeta = ROLE_META[s.activeRole];
    const isChamp = this.sim.sessionOrigin === "champion";
    const pendingSenate = Boolean(this.sim.currentEvent);
    const hasCriticalKpi =
      crowdLocked || (["MS", "AI", "AK", "AC", "OM", "PM"] as KpiKey[]).some((k) => s.kpis[k] < 40);
    const showDock = this.cameraMode === "orbit" && !this.startModalOpen;
    const showContext = Boolean(this.selectedTool) && !this.mobileSheet && !isChamp && this.cameraMode === "orbit";
    const selDef = this.selectedTool && this.selectedTool !== "erase" ? BUILDING_DEFS[this.selectedTool] : null;
    const selMeta = this.selectedTool && this.selectedTool !== "erase" ? BUILD_ICONS[this.selectedTool] : null;
    const selCost = this.selectedTool && this.selectedTool !== "erase" ? this.sim.getEffectiveBuildingCost(this.selectedTool) : 0;

    return `
      <header class="m-top-bar hud-interactive" role="banner">
        <button class="m-top-uni" id="btn-m-uni" title="${this.escapeHtml(this.sim.universityName)}">
          <span class="m-top-uni-ico">🏛️</span>
          <span class="m-top-uni-txt">${this.escapeHtml(shortUniversityName(this.sim.universityName))}</span>
        </button>
        <button class="m-top-pill" id="btn-m-budget" title="Budget and status">${GOLD_COIN_HTML} ${s.cash.toFixed(0)}</button>
        <button class="m-top-pill m-top-term" id="btn-m-next-term" ${isChamp ? "disabled" : ""} title="Next term">T${s.tick} ⏭</button>
        ${this.playStyleToggleHtml()}
        <button class="m-top-pill finish-run-btn" id="btn-finish-run" title="Save score to leaderboard" aria-label="Save score to leaderboard">🏁</button>
        <button class="m-top-more" id="btn-m-menu" aria-label="Menu" title="Menu">⋯</button>
      </header>

      ${
        this.cameraMode !== "orbit"
          ? `<div class="m-cam-exit hud-interactive">
              <button class="m-cam-exit-btn" id="btn-m-cam-exit">✕ Back to orbit</button>
            </div>`
          : ""
      }

      ${
        showContext
          ? `<div class="m-context hud-interactive" role="region" aria-label="Placement bar">
              <span class="m-context-lbl">${selDef && selMeta ? `${selMeta.icon} ${selMeta.short} · ${selCost}` : "🧹 Eraser"}</span>
              <div class="m-context-btns">
                ${selDef ? `<button class="m-ctx-btn primary" id="btn-m-confirm">✅ Place</button>` : ""}
                ${selDef ? `<button class="m-ctx-btn" id="btn-m-rotate" aria-label="Rotate" title="Rotate">⟳</button>` : ""}
                <button class="m-ctx-btn" id="btn-m-undo" ${this.sim.canUndo() ? "" : "disabled"} aria-label="Undo" title="Undo">↶</button>
                <button class="m-ctx-btn danger" id="btn-m-cancel" aria-label="Cancel" title="Cancel">✕</button>
              </div>
            </div>`
          : ""
      }

      ${
        showDock
          ? `<nav class="m-dock hud-interactive ${isChamp ? "champion-readonly" : ""}" aria-label="Mobile main tools">
              <button class="m-dock-btn ${this.mobileSheet === "build" ? "active" : ""}" data-m-sheet="build" ${isChamp ? "disabled" : ""}>
                <span class="m-dock-ico">🏗️</span>
                <span class="m-dock-lbl">Build</span>
              </button>
              <button class="m-dock-btn m-dock-role ${this.mobileSheet === "role" ? "active" : ""}" data-m-sheet="role" ${isChamp ? "disabled" : ""} style="--dock-accent:${roleMeta.accent}">
                <span class="m-dock-ico">${roleMeta.emoji}</span>
                <span class="m-dock-lbl">${this.escapeHtml(roleMeta.shortLabel)}</span>
              </button>
              <button class="m-dock-btn ${this.mobileSheet === "senato" ? "active" : ""}" data-m-sheet="senato">
                <span class="m-dock-ico">⚖️</span>
                <span class="m-dock-lbl">Senate</span>
                ${pendingSenate ? `<i class="m-dock-badge">1</i>` : ""}
              </button>
              <button class="m-dock-btn ${this.mobileSheet === "status" ? "active" : ""}" data-m-sheet="status">
                <span class="m-dock-ico">📊</span>
                <span class="m-dock-lbl">Status</span>
                ${hasCriticalKpi ? `<i class="m-dock-dot" aria-label="Critical warning"></i>` : ""}
              </button>
            </nav>`
          : ""
      }

      ${
        this.mobileSheet && this.mobileSheetSnap === "full"
          ? `<div class="m-sheet-scrim hud-interactive" id="btn-m-sheet-scrim" aria-label="Close panel"></div>`
          : ""
      }

      ${this.mobileSheet ? this.renderMobileSheet(board, isChamp) : ""}
    `;
  }

  private renderMobileSheet(board: ReturnType<SimulationEngine["getLeaderboardEntries"]>, isChamp: boolean): string {
    const titles: Record<NonNullable<typeof this.mobileSheet>, string> = {
      build: "🏗️ Campus build",
      role: "👥 Active role and staff",
      senato: "⚖️ Senate and agenda",
      status: "📊 Campus status",
      menu: "⋯ Menu and tools",
      encyc: "📖 Encyclopedia and garden",
    };
    const title = this.mobileSheet ? titles[this.mobileSheet] : "";
    let body = "";

    if (this.mobileSheet === "build") {
      body = `
        <div class="m-build-grid">
          ${(Object.keys(BUILDING_DEFS) as BuildingId[])
            .filter((bid) => bid !== "kule")
            .map((bid) => {
              const def = BUILDING_DEFS[bid];
              const meta = BUILD_ICONS[bid];
              const effCost = this.sim.getEffectiveBuildingCost(bid);
              const lockedAge = this.sim.isBuildingTypeUnlocked(bid) ? 0 : unlockAgeOfType(bid);
              return `<button class="m-build-tile ${this.selectedTool === bid ? "active" : ""}${lockedAge ? " growth-locked" : ""}" data-m-build="${bid}" ${lockedAge ? `data-locked-age="${lockedAge}"` : ""}>
                ${lockedAge ? `<span class="growth-lock-badge">🔒 K${lockedAge}</span>` : ""}
                <span class="m-bt-ico">${meta.icon}</span>
                <span class="m-bt-lbl">${meta.short}</span>
                <span class="m-bt-cost">${GOLD_COIN_HTML} ${effCost}</span>
              </button>`;
            })
            .join("")}
        </div>
        <div class="m-build-tools-row">
          <button class="m-tool-btn ${this.selectedTool === "erase" ? "active" : ""}" id="btn-m-erase">🧹 Eraser (40%)</button>
          <button class="m-tool-btn" id="btn-m-sheet-undo" ${this.sim.canUndo() ? "" : "disabled"}>↶ Undo</button>
          <button class="m-tool-btn" id="btn-m-sheet-redo" ${this.sim.canRedo() ? "" : "disabled"}>↷ Redo</button>
        </div>
      `;
    } else if (this.mobileSheet === "role") {
      const s = this.sim.state;
      const roleCfg = this.sim.getRoleConfig();
      const allRoles = Object.keys(ROLE_META) as RoleId[];
      const activeRoleMeta = ROLE_META[s.activeRole];
      body = `
        <div class="m-role-strip">
          ${allRoles
            .map((rid) => {
              const rm = ROLE_META[rid];
              const inSquad = this.sim.isRoleInSquad(rid);
              const isActive = s.activeRole === rid;
              return `<button class="m-role-chip ${isActive ? "active" : ""} ${inSquad ? "squad" : ""}" data-role="${rid}" style="--r-accent:${rm.accent}">
                <span>${rm.emoji}</span><span>${this.escapeHtml(rm.shortLabel)}</span>
              </button>`;
            })
            .join("")}
        </div>
        <div class="m-role-card-wrap">${this.renderRoleStatCard()}</div>
        <div class="m-role-actions">
          ${roleCfg.actions
            .slice(0, 3)
            .map((act) => {
              const key = `${roleCfg.id}:${act.id}`;
              const readyAt = this.sim.roleActionCooldowns[key] ?? 0;
              const inSquad = this.sim.isRoleInSquad(roleCfg.id);
              const apLeft = this.sim.getRoleAP(roleCfg.id);
              const crowdLockedAct = this.sim.isActionLockedByOvercrowding(roleCfg.id, act.id);
              const disabled = isChamp || !inSquad || apLeft <= 0 || s.tick < readyAt || crowdLockedAct;
              const prev = ROLE_ACTION_PREVIEWS[key];
              return `<button class="m-action-btn" data-role-action="${act.id}" ${disabled ? "disabled" : ""}>
                <span>${crowdLockedAct ? "🔒" : activeRoleMeta.emoji} ${this.escapeHtml(act.label)}${s.tick < readyAt ? ` (${readyAt - s.tick}d)` : ""}</span>
                <span class="m-act-meta">${crowdLockedAct ? ">35:1 Locked" : prev ? `${prev.successPct}%` : act.period}</span>
              </button>`;
            })
            .join("")}
        </div>
      `;
    } else if (this.mobileSheet === "senato") {
      body = `<div class="m-sheet-drawer-wrap">${this.renderSenatoDrawer()}</div>`;
    } else if (this.mobileSheet === "encyc") {
      body = `<div class="m-sheet-drawer-wrap">${this.renderEncyclopediaDrawer()}</div>`;
    } else if (this.mobileSheet === "status") {
      const s = this.sim.state;
      const net = this.sim.lastTermSummary.net;
      const ratio = this.sim.lastTermSummary.ratio.toFixed(1);
      body = `
        <div class="m-status-tabs">
          <button class="m-stab ${this.mobileStatusTab === "kpi" ? "active" : ""}" data-m-status-tab="kpi">📊 KPI and speed</button>
          <button class="m-stab ${this.mobileStatusTab === "ai" ? "active" : ""}" data-m-status-tab="ai">🏆 Rival rank</button>
          <button class="m-stab ${this.mobileStatusTab === "global" ? "active" : ""}" data-m-status-tab="global">🌍 Global</button>
        </div>
        ${
          this.mobileStatusTab === "kpi"
            ? `
              <div class="m-status-controls">
                <div class="m-speed-row">
                  <span class="m-speed-lbl">⏱️ Speed · Term ${s.tick}</span>
                  <div class="m-speed-btns">
                    <button class="m-spd-btn ${this.sound.isLeitmotifEnabled() ? "active" : ""}" id="btn-m-music" aria-pressed="${this.sound.isLeitmotifEnabled()}" title="Campus melody">🎵</button>
                    <button class="m-spd-btn ${this.simSpeed === 0 ? "active" : ""}" data-m-speed="0">⏸</button>
                    <button class="m-spd-btn ${this.simSpeed === 1 ? "active" : ""}" data-m-speed="1">1x</button>
                    <button class="m-spd-btn ${this.simSpeed === 2 ? "active" : ""}" data-m-speed="2">2x</button>
                  </div>
                </div>
                <div class="m-quick-stats">
                  <span>${GOLD_COIN_HTML} Net: ${net >= 0 ? "+" : ""}${net.toFixed(1)}</span>
                  <span>👥 Oran: ${ratio}:1</span>
                  <span>🏅 ${Math.round(this.sim.scoreBreakdown.totalScore)} TP</span>
                </div>
              </div>
              <div class="m-kpi-wrap">${this.renderKpiPopover()}</div>
              <button class="m-wide-btn" id="btn-m-open-score">🏆 See the full score breakdown</button>
            `
            : this.mobileStatusTab === "ai"
              ? `<div class="leaderboard-list">
                  ${board
                    .map(
                      (e) => `<div class="lb-row ${e.isPlayer ? "player" : ""}">
                        <span class="lb-rank">#${e.rank}</span>
                        <div class="lb-info"><strong>${this.escapeHtml(e.name)}</strong><small>Age ${e.tier} · ${e.isPlayer ? "Your campus" : "Rival university"}</small></div>
                        <div class="lb-score"><strong>${Math.round(e.tp).toLocaleString("en-US")} TP</strong></div>
                      </div>`,
                    )
                    .join("")}
                </div>`
              : `<div class="leaderboard-list">
                  ${this.renderLiveRows()}
                </div>`
        }
      `;
    } else if (this.mobileSheet === "menu") {
      const wMap: Record<string, { icon: string; label: string }> = {
        acik: { icon: "☀️", label: "Clear" },
        bulutlu: { icon: "⛅", label: "Cloudy" },
        yagmurlu: { icon: "🌧️", label: "Rainy" },
      };
      const weatherMeta = wMap[this.sim.weather] ?? wMap.acik;
      body = `
        <div class="m-menu-section-lbl">🎥 Camera modes</div>
        <div class="m-menu-grid">
          <button class="m-menu-btn ${this.cameraMode === "orbit" ? "active" : ""}" data-cam-mode="orbit">🛸 Orbit</button>
          <button class="m-menu-btn ${this.cameraMode === "tour" ? "active" : ""}" data-cam-mode="tour">🎬 Tour</button>
          <button class="m-menu-btn ${this.cameraMode === "fp" ? "active" : ""}" data-cam-mode="fp">🚶 Walk</button>
          <button class="m-menu-btn ${this.cameraMode === "follow" ? "active" : ""}" data-cam-mode="follow">🎯 Follow</button>
        </div>
        <div class="m-menu-section-lbl">🛠️ Tools and sharing</div>
        <div class="m-menu-grid">
          <button class="m-menu-btn" data-m-menu="weather" ${isChamp ? "disabled" : ""}>${weatherMeta.icon} ${weatherMeta.label}</button>
          <button class="m-menu-btn" data-m-menu="sound">${this.sound.isMuted() ? "🔇 Sound off" : "🔊 Sound on"}</button>
          <button class="m-menu-btn" data-m-menu="encyc">📖 Ansiklopedi</button>
          <button class="m-menu-btn" data-m-menu="garden">🌳 Achievement garden</button>
          <button class="m-menu-btn" data-m-menu="minimap">🗺️ Mini-Harita</button>
          <button class="m-menu-btn" data-m-menu="postcard">🖼️ Postcard</button>
          <button class="m-menu-btn" data-m-menu="share">🔗 Share (#s=)</button>
          <button class="m-menu-btn" data-m-menu="challenge">⚔️ Meydan Oku</button>
          <button class="m-menu-btn" data-m-menu="new">✨ New campus</button>
        </div>
      `;
    }

    return `
      <section class="m-sheet hud-interactive" data-snap="${this.mobileSheetSnap}" role="dialog" aria-modal="false" aria-label="${this.escapeHtml(title)}">
        <button class="m-sheet-handle-btn" id="btn-m-sheet-toggle" aria-label="Change height" title="Half / full screen">
          <span class="m-sheet-handle"></span>
        </button>
        <div class="m-sheet-head">
          <h3>${title}</h3>
          <div class="m-sheet-head-actions">
            <button class="m-sheet-ico-btn" id="btn-m-sheet-snap" aria-label="Change size">${this.mobileSheetSnap === "half" ? "⬆️" : "⬇️"}</button>
            <button class="m-sheet-ico-btn" id="btn-m-sheet-close" aria-label="Kapat">✕</button>
          </div>
        </div>
        <div class="m-sheet-body">${body}</div>
      </section>
    `;
  }

  private renderKpiPopover(): string {
    const s = this.sim.state;
    const keys: KpiKey[] = ["MS", "AI", "AK", "AC", "OM", "PM"];
    const ghost = this.sim.getGhostKpisForCurrentTerm();
    return `
      <div class="kpi-popover hud-interactive">
        <h4>
          <span>7 core indicators (Age ${s.level}/5)</span>
          <button class="icon-btn" id="btn-close-kpi">✕</button>
        </h4>
        <div class="ghost-legend">👻 Ghost KPI: <strong>${this.escapeHtml(ghost.sourceLabel)}</strong> (Term ${s.tick})</div>
        ${keys
          .map((k) => {
            const val = this.safePct(s.kpis[k]);
            const gVal = this.safePct(ghost.kpis[k]);
            const delta = val - gVal;
            const dStr = delta > 0 ? "+" + delta : String(delta);
            const dCls = delta > 0 ? "ghost-pos" : delta < 0 ? "ghost-neg" : "ghost-eq";
            return `
          <div class="kpi-row">
            <span>${KPI_LABELS[k]}</span>
            <div class="kpi-bar" title="Hayalet: ${gVal}"><span style="width:${val}%"></span><i class="ghost-tick" style="left:${gVal}%"></i></div>
            <strong>${val} <em class="ghost-delta ${dCls}">${dStr}</em></strong>
          </div>`;
          })
          .join("")}
        <div class="kpi-row">
          <span>Student / faculty capacity</span>
          <div class="kpi-bar"><span style="width:${this.safePct(s.capacityScore)}%"></span></div>
          <strong>${this.safePct(s.capacityScore)}</strong>
        </div>
        <div style="margin-top:8px; padding-top:8px; border-top:1px solid var(--border); font-size:11.5px; color:var(--ink-muted); display:flex; justify-content:space-between;">
          <span>Students: <strong>${s.enrolled.toLocaleString("en-US")}</strong></span>
          <span>Faculty: <strong>${s.faculty}</strong></span>
          <span>Buildings: <strong>${this.sim.buildings.length}</strong></span>
        </div>
      </div>
    `;
  }

  private renderRoleStatCard(): string {
    const rid = this.sim.state.activeRole;
    const cfg = this.sim.getRoleConfig(rid);
    const meta = ROLE_META[rid];
    const prog = this.sim.characterProgress[rid];
    const char = this.sim.getAssignedCharacter(rid);
    const charXp = this.sim.getCharacterXp(char.id);
    const charLvl = this.sim.getCharacterLevel(char.id);
    const candidates = getCharactersForRole(rid);
    const curFloor = requiredKpForLevel(prog.level);
    const nextReq = prog.level < 10 ? requiredKpForLevel(prog.level + 1) : curFloor || 100;
    const pct = prog.level >= 10 ? 100 : Math.min(100, Math.round(((prog.kp - curFloor) / Math.max(1, nextReq - curFloor)) * 100));
    const inSquad = this.sim.isRoleInSquad(rid);
    const ap = this.sim.getRoleAP(rid);
    const apDots = inSquad ? (ap >= 2 ? "●●" : ap === 1 ? "●○" : "○○") : "Auto";
    const maxSlots = this.sim.getMaxSlots();

    return `
      <div class="role-stat-card hud-interactive">
        <div class="rsc-top">
          <span class="rpg-avatar" style="background:${this.escapeHtml(char.avatarColor)}" title="${this.escapeHtml(char.specialty)}">${meta.emoji}</span>
          <div class="rsc-ident">
            <span class="rsc-name"><strong>${meta.emoji} ${this.escapeHtml(cfg.name)}</strong></span>
          </div>
          <span class="rsc-lvl" title="Karakter Seviyesi & XP">Lv.${charLvl}</span>
          <span class="rsc-ap" title="Term action points (AP)">${apDots}</span>
          <button class="rsc-slot-btn" id="btn-toggle-candidate-picker" title="Choose another candidate for this role">👤 Candidate</button>
          <button class="rsc-slot-btn ${inSquad ? "in" : ""}" id="btn-toggle-slot" title="Optional squad pin (${this.sim.activeRoleSlots.length}/${maxSlots})">
            ${inSquad ? `✓ ${this.sim.activeRoleSlots.length}/${maxSlots}` : `+ ${this.sim.activeRoleSlots.length}/${maxSlots}`}
          </button>
        </div>
        ${
          this.candidatePickerOpen
            ? `<div class="candidate-picker" id="candidate-picker">
                ${candidates
                  .map((c, ci) => {
                    const isCur = c.id === char.id;
                    const cLvl = this.sim.getCharacterLevel(c.id);
                    const cXp = this.sim.getCharacterXp(c.id);
                    return `<button class="candidate-opt ${isCur ? "active" : ""}" data-assign-char="${c.id}">
                      <span class="rpg-avatar sm" style="background:${this.escapeHtml(c.avatarColor)}">${meta.emoji}</span>
                      <span class="cand-info"><strong>Candidate ${ci + 1} · ${this.escapeHtml(cfg.name)}</strong> <small>Lv.${cLvl} (${cXp} XP)</small></span>
                    </button>`;
                  })
                  .join("")}
              </div>`
            : ""
        }
        <div class="rsc-bar-row">
          <div class="kpi-bar" style="flex:1"><span style="width:${this.safePct(pct)}%"></span></div>
          <span class="rsc-kp">${prog.kp} KP · ${charXp} XP</span>
        </div>
      </div>
    `;
  }

  private renderScoreModal(): string {
    const sc = this.sim.scoreBreakdown;
    const s = this.sim.state;
    return `
      <div class="modal-backdrop hud-interactive" id="score-modal-backdrop">
        <div class="modal-card score-modal-card">
          <div class="modal-head">
            <div>
              <h3>🏆 Score & Leadership Breakdown</h3>
              <p class="modal-sub">${this.escapeHtml(this.sim.universityName)} · ${SCENARIO_DEFS[this.sim.scenario].name}</p>
            </div>
            <button class="icon-btn" id="btn-close-score">✕</button>
          </div>

          <div class="score-hero">
            <div class="score-big">${sc.disqualified ? "0 (Receivership)" : sc.totalScore.toLocaleString("en-US")} <span>TP</span></div>
            <div class="score-formula">
              (${sc.pKampus} Campus + ${sc.pKadro} Staff + ${sc.pSinerji} Synergy) × ${sc.mDenge.toFixed(2)} Balance × ${sc.mProfil.toFixed(2)} Profile
            </div>
          </div>

          <div class="score-grid">
            <div class="score-box"><span>P_Campus (0–1000)</span><strong>${sc.pKampus}</strong><small>3-term finance avg: ${sc.msAvg3}</small></div>
            <div class="score-box"><span>P_Kadro (0–600)</span><strong>${sc.pKadro}</strong><small>${sc.hasAcademicAndAdmin ? "Academic + admin full cap" : "Academic + admin unlocks 600"}</small></div>
            <div class="score-box"><span>P_Synergy (0–400)</span><strong>${sc.pSinerji}</strong><small>Sinerji + Kombo + Rozet</small></div>
          </div>

          <div class="modal-section-title">Decision-chain combos (${this.sim.combosTriggered.size}/4)</div>
          <div class="combo-list">
            ${COMBO_DEFS.map((c) => {
              const done = this.sim.combosTriggered.has(c.id);
              return `<div class="combo-item ${done ? "done" : ""}">
                <span>${c.emoji} <strong>${c.name}</strong> (${c.roles.map((r) => ROLE_META[r].shortLabel).join(" + ")})</span>
                <small>${done ? "✓ Triggered" : c.bonusText}</small>
              </div>`;
            }).join("")}
          </div>

          <div class="modal-section-title">Active squad (${this.sim.activeRoleSlots.length}/${this.sim.getMaxSlots()} Slot · Age ${s.level}) & All roles</div>
          <div class="char-table">
            ${ROLE_CONFIGS.map((cfg) => {
              const p = this.sim.characterProgress[cfg.id];
              const inSq = this.sim.isRoleInSquad(cfg.id);
              return `<div class="char-row ${inSq ? "in-squad" : ""}">
                <span>${ROLE_META[cfg.id].emoji} <strong>${cfg.name}</strong></span>
                <span>Lv.${p.level} · ${p.kp} KP</span>
                <span>${p.badges.length > 0 ? "🏅 " + p.badges.join(", ") : inSq ? "Active slot" : "Auto"}</span>
              </div>`;
            }).join("")}
          </div>
        </div>
      </div>
    `;
  }

  private renderSessionBanner(): string {
    if (this.sim.sessionOrigin === "champion") {
      return `<div class="session-banner champion hud-interactive" id="champion-visit-banner">
        <span>🏛️ Champion visit: <strong>${this.escapeHtml(this.sim.visitingChampionName ?? this.sim.universityName)}</strong> — read-only preview</span>
        <button class="session-btn" id="btn-exit-champion">🎓 Return to my campus</button>
      </div>`;
    }
    if (this.sim.sessionOrigin === "shared") {
      return `<div class="session-banner shared hud-interactive">
        <span>🔗 Shared campus preview — your own save is kept.</span>
        <button class="session-btn" id="btn-adopt-shared">💾 Save as my campus</button>
      </div>`;
    }
    if (this.sim.activeChallenge) {
      const ch = this.sim.activeChallenge;
      const diff = ch.targetTp - this.sim.scoreBreakdown.totalScore;
      const notStarted = this.state_tick() <= 1;
      const statusText = diff > 0
        ? "Target remaining: " + diff + " TP"
        : notStarted
          ? "Your starting score is " + Math.abs(diff) + " TP above the target"
          : "🎉 You beat the target by +" + Math.abs(diff) + " TP!";
      return `<div class="session-banner challenge hud-interactive">
        <span>⚔️ <strong>${this.escapeHtml(ch.challengerUni)}</strong> issued a challenge · Target: <strong>${ch.targetTp} TP</strong> · ${statusText}</span>
      </div>`;
    }
    return "";
  }

  private renderLeaderboardModal(board: ReturnType<SimulationEngine["getLeaderboardEntries"]>): string {
    const ch = this.sim.activeChallenge;
    const vr = this.lastVerifyResult;
    const globalList = this.globalEntries;
    return `
      <div class="modal-backdrop hud-interactive" id="leaderboard-modal-backdrop">
        <div class="modal-card score-modal-card">
          <div class="modal-head">
            <div>
              <h3>📊 University Leaderboard</h3>
              <p class="modal-sub">${this.escapeHtml(this.sim.universityName)} · ${this.sim.mode === "sprint" || this.sim.mode === "years4" ? this.escapeHtml(this.sprintTermLabel()) : "Term " + this.sim.state.tick + " (Free play)"}</p>
            </div>
            <button class="icon-btn" id="btn-close-leaderboard">✕</button>
          </div>
          <div class="drawer-tabs" style="padding:0 0 10px;">
            <button class="drawer-tab-btn ${this.lbTab === "ai" ? "active" : ""}" data-lb-tab="ai">🏆 Rival universities (${board.length})</button>
            <button class="drawer-tab-btn ${this.lbTab === "global" ? "active" : ""}" data-lb-tab="global">🌍 Global ranking (${this.liveTotal})</button>
          </div>
          ${ch ? `<div class="challenge-target-note">⚔️ <strong>${this.escapeHtml(ch.challengerUni)}</strong> challenge target: <strong>${ch.targetTp} TP</strong></div>` : ""}
          ${
            vr
              ? `<div class="quiz-feedback ${vr.verified ? "ok" : "err"}" style="margin-bottom:8px;">
                  <strong>${vr.verified ? "✓ Deterministic replay verified" : "⚠️ Replay verification failed"}</strong>
                  <p>Computed: <strong>${vr.computedTp} TP</strong> · Term ${vr.computedTerm} · Buildings ${vr.buildingCount} · Checksum: <code>${this.escapeHtml(vr.checksum.slice(0, 12))}</code>${vr.reason ? " — " + this.escapeHtml(vr.reason) : ""}</p>
                </div>`
              : ""
          }
          ${
            this.lbTab === "ai"
              ? `<div class="leaderboard-list">
                  ${board.map((e) => `
                    <div class="lb-row ${e.isPlayer ? "is-player" : ""}">
                      <span class="lb-rank">#${e.rank}</span>
                      <div class="lb-info">
                        <strong>${e.isPlayer ? "⭐ " : ""}${this.escapeHtml(e.name)}</strong>
                        <small>${e.profile === "devlet" ? "Public" : "Private"} · ${this.escapeHtml(e.personality)} · Age ${e.tier}</small>
                      </div>
                      <div class="lb-score">
                        <strong>${e.tp.toLocaleString("en-US")} TP</strong>
                        <small>${e.rank === 1 ? "Leader" : "-" + e.gapToAbove + " TP"}</small>
                      </div>
                    </div>
                  `).join("")}
                </div>`
              : `<div class="leaderboard-list" id="global-leaderboard-list">
                  ${this.renderLiveFilterPills()}
                  ${this.renderLiveRows()}
                </div>`
          }
          <div class="lb-footer-actions">
            <button class="primary-launch-btn" id="btn-submit-global-score">🛡️ Verify replay and submit to the global board</button>
            <button class="seg-btn" id="btn-copy-challenge">⚔️ Meydan Okuma (#c=)</button>
          </div>
        </div>
      </div>
    `;
  }

  private renderSprintModal(board: ReturnType<SimulationEngine["getLeaderboardEntries"]>): string {
    const tp = this.sim.scoreBreakdown.totalScore;
    const medal = computeModeMedal(tp, this.sim.mode);
    const pEntry = board.find((e) => e.isPlayer);
    const ch = this.sim.activeChallenge;
    const beatChallenge = ch ? tp >= ch.targetTp : null;
    return `
      <div class="modal-backdrop hud-interactive" id="sprint-modal-backdrop">
        <div class="modal-card score-modal-card">
          <div class="modal-head">
            <div>
              <h3>🏁 ${this.sim.mode === "years4" ? "4 years complete" : "10-term Sprint complete!"}</h3>
              <p class="modal-sub">${this.escapeHtml(this.sim.universityName)} · Seed #${this.sim.seed}</p>
            </div>
            <button class="icon-btn" id="btn-close-sprint">✕</button>
          </div>
          <div class="sprint-hero">
            <div class="sprint-medal">${medal.emoji} ${medal.label}</div>
            <div class="score-big">${tp.toLocaleString("en-US")} <span>TP</span></div>
            <div class="sprint-rank-sub">Rank: <strong>#${pEntry?.rank ?? 1} / ${board.length}</strong></div>
            ${ch ? `<div class="challenge-result ${beatChallenge ? "won" : "lost"}">${beatChallenge ? "🏆 You beat " + this.escapeHtml(ch.challengerUni || ch.challengerName) + "'s target (" + ch.targetTp + " TP)!" : "⚔️ " + this.escapeHtml(ch.challengerUni || "Challenger") + " target (" + ch.targetTp + " TP) is " + (ch.targetTp - tp) + " TP ahead."}</div>` : ""}
          </div>
          <div class="lb-footer-actions">
            <button class="primary-launch-btn" id="btn-sprint-submit-global">🌍 Submit to the global board</button>
            <button class="seg-btn" id="btn-sprint-copy-challenge">⚔️ Meydan Okuma (#c=)</button>
            <button class="seg-btn" id="btn-sprint-new">✨ New game</button>
          </div>
        </div>
      </div>
    `;
  }

  private renderMinimapWidget(): string {
    return `
      <div class="minimap-card hud-interactive" id="minimap-card">
        <div class="minimap-head">
          <span>🗺️ Campus map</span>
          <button class="icon-btn minimap-close" id="btn-close-minimap" title="Gizle">✕</button>
        </div>
        <canvas id="campus-minimap" width="148" height="148" aria-label="Campus mini-map"></canvas>
      </div>
    `;
  }

  /** AIDA minimap: the 12 lots in 4 columns x 3 rows, with the building count shown on each lot. */
  private drawAidaMinimap(ctx: CanvasRenderingContext2D, W: number, H: number): void {
    ctx.fillStyle = "#8cd9db";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#efe6cf";
    ctx.fillRect(6, 6, W - 12, H - 12);
    const assign = this.scene.getLotAssignment();
    const colors: Record<string, string> = {
      derslik: "#a83c32", kule: "#7c2d26", laboratuvar: "#2b6cb0", kutuphane: "#6b46c1",
      yurt: "#c05621", kafe: "#d69e2e", avlu: "#6f9a4a", amfi: "#b83280", spor: "#2f855a",
    };
    const cols = [-19.5, -6.5, 6.5, 19.5];
    const rows = [-11, 0, 11];
    const cw = (W - 16) / 4;
    const ch = (H - 16) / 3;
    for (const lot of AIDA_LOTS) {
      const c = cols.indexOf(lot.xz[0]);
      const r = rows.indexOf(lot.xz[1]);
      const x = 8 + c * cw;
      const y = 8 + r * ch;
      const list = assign.get(lot.id) ?? [];
      ctx.fillStyle = lot.accepts === false ? "#d6d3c8" : colors[lot.gameType] ?? "#a83c32";
      ctx.globalAlpha = list.length ? 1 : 0.45;
      ctx.fillRect(x + 1.5, y + 1.5, cw - 3, ch - 3);
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 8px system-ui, sans-serif";
      ctx.textAlign = "center";
      const label = LOT_SHORT[lot.id] ?? lot.tr;
      ctx.fillText(label, x + cw / 2, y + ch / 2 - 1, cw - 4);
      if (list.length) {
        ctx.font = "800 10px system-ui, sans-serif";
        ctx.fillText(list.length > 1 ? `×${list.length}` : "✓", x + cw / 2, y + ch / 2 + 11);
      }
    }
  }

  private drawMinimap(): void {
    const canvas = this.root.querySelector("#campus-minimap") as HTMLCanvasElement | null;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const W = canvas.width;
    const H = canvas.height;
    if (this.scene.isAidaCampus()) {
      this.drawAidaMinimap(ctx, W, H);
      return;
    }
    const cell = W / GRID_SIZE;
    ctx.fillStyle = "#b8c78b";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#c9ab8e";
    const mid = (0 - GRID_MIN) * cell;
    ctx.fillRect(mid - cell * 0.4, 0, cell * 0.8, H);
    ctx.fillRect(0, mid - cell * 0.4, W, cell * 0.8);
    if (this.sim.scenario === "denizKenari") {
      ctx.fillStyle = "#38a3b8";
      ctx.fillRect(0, (GRID_MAX - GRID_MIN) * cell, W, cell);
    }
    const colorMap: Record<BuildingId, string> = {
      derslik: "#a83c32", kule: "#7c2d26", laboratuvar: "#2b6cb0", kutuphane: "#6b46c1",
      yurt: "#c05621", kafe: "#d69e2e", avlu: "#cbd5e0", amfi: "#b83280", spor: "#2f855a",
    };
    for (const b of this.sim.buildings) {
      const cells = this.sim.getOccupiedCells(b.x, b.z, b.type, b.rotation);
      ctx.fillStyle = colorMap[b.type] ?? "#a83c32";
      for (const [cx, cz] of cells) {
        ctx.fillRect((cx - GRID_MIN) * cell + 1, (cz - GRID_MIN) * cell + 1, cell - 2, cell - 2);
      }
    }
    const focus = this.scene.getCameraFocusGrid();
    const fx = (focus.gx - GRID_MIN + 0.5) * cell;
    const fy = (focus.gz - GRID_MIN + 0.5) * cell;
    ctx.strokeStyle = "#1a202c";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(fx - 14, fy - 14, 28, 28);
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath();
    ctx.arc(fx, fy, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  private renderStartModal(): string {
    const saved = this.sim.hasSavedCampus();
    return `
      <div class="modal-backdrop hud-interactive" id="start-modal-backdrop">
        <div class="modal-card start-modal-card">
          <div class="start-modal-scroll">
          <div class="modal-head">
            <div>
              <h3>🎓 Build Your Dream University</h3>
              <p class="modal-sub">A university name is assigned automatically. Choose how you want to play, then start.</p>
            </div>
          </div>

          <div class="start-uni-assigned" aria-live="polite">
            <span>Your university</span>
            <strong>${this.escapeHtml(this.assignedUniName)}</strong>
          </div>
          ${this.startError ? `<p class="start-error" role="alert">${this.escapeHtml(this.startError)}</p>` : ""}

          <div class="start-profile-row start-playstyle-row" role="group" aria-label="Play style">
            <button class="seg-btn ${this.draftPlayStyle === "cards" ? "active" : ""}" data-draft-playstyle="cards">${this.draftPlayStyle === "cards" ? "✓ " : ""}🃏 Card Mode</button>
            <button class="seg-btn ${this.draftPlayStyle === "classic" ? "active" : ""}" data-draft-playstyle="classic">${this.draftPlayStyle === "classic" ? "✓ " : ""}🏛️ Full Management</button>
          </div>

          <div class="start-profile-row start-choice-row">
            <span>Game length</span>
            <button class="seg-btn ${this.draftMode === "free" ? "active" : ""}" data-draft-mode="free">${this.draftMode === "free" ? "✓ " : ""}♾️ Free play</button>
            <button class="seg-btn ${this.draftMode === "years4" ? "active" : ""}" data-draft-mode="years4">${this.draftMode === "years4" ? "✓ " : ""}🎓 4 years (8 terms)</button>
          </div>

          <div class="start-profile-row start-choice-row">
            <span>University type</span>
            <button class="seg-btn ${this.draftProfile === "devlet" ? "active" : ""}" data-draft-profile="devlet">${this.draftProfile === "devlet" ? "✓ " : ""}🏛️ Public University</button>
            <button class="seg-btn ${this.draftProfile === "vakif" ? "active" : ""}" data-draft-profile="vakif">${this.draftProfile === "vakif" ? "✓ " : ""}🏫 Private University</button>
          </div>
          <p class="start-type-hint">${this.draftProfile === "vakif" ? "Private campuses use a more distinctive architecture." : "Public campuses keep the standard architecture."}</p>

          <div class="modal-section-title">Choose a starting scenario</div>
          <div class="scenario-grid">
            ${(["yeniKurulan", "tarihi", "denizKenari"] as ScenarioId[]).map((sid) => {
              const sc = SCENARIO_DEFS[sid];
              return `<button class="scenario-card ${this.draftScenario === sid ? "active" : ""}" data-draft-scenario="${sid}">
                <div class="sc-head">${sc.emoji} <strong>${sc.name}</strong></div>
                <p>${sc.tagline}</p>
              </button>`;
            }).join("")}
          </div>

          </div>
          <div class="start-launch-bar">
          <button class="primary-launch-btn" id="btn-launch-campus">${saved && this.confirmNewCampus ? "⚠️ Your saved campus will be replaced · Start anyway" : "Start new game"}</button>
          </div>
        </div>
      </div>
    `;
  }

  private renderSenatoDrawer(): string {
    const ev = this.sim.currentEvent;
    let bodyHtml = "";

    const big = this.sim.lastBigCampusEvent;
    const bigBanner = big
      ? `<div class="event-badge">Campus event</div><div class="event-title">${this.escapeHtml(big.title)}</div><p class="event-situation">${this.escapeHtml(big.description)}</p>`
      : "";

    if (!ev) {
      bodyHtml = `${bigBanner}<p class="event-situation">This term's agenda is complete. Advance the term for new Senate decisions.</p>`;
    } else if (ev.type === "karar_karti") {
      const card = ev as DecisionCard;
      bodyHtml = `
        ${bigBanner}
        <span class="event-badge">${card.board === "senato" ? "Senate decision card" : "Board"}</span>
        <div class="event-title">${this.escapeHtml(card.title)}</div>
        <p class="event-situation">${this.escapeHtml(card.situation)}</p>
        ${card.choices
          .map(
            (c) => `
          <button class="choice-btn" data-decision-choice="${c.id}">
            <strong>${this.escapeHtml(c.label)}</strong>
            <span>${this.escapeHtml(c.description)}</span>
            ${this.formatEffects(c.effects, c.cashDelta)}
          </button>`,
          )
          .join("")}
      `;
    } else if (ev.type === "senato_gundemi") {
      const ag = ev as SenateAgenda;
      const stLabels: Record<string, string> = { yonetim: "Admin", fenMuh: "Science", sosyal: "Social", ogrenci: "Student", idari: "Admin" };
      bodyHtml = `
        ${bigBanner}
        <span class="event-badge">Senate vote (${ag.threshold === "ucte_iki" ? "2/3" : "Simple majority"})</span>
        <div class="event-title">${this.escapeHtml(ag.title)}</div>
        <p class="event-situation">${this.escapeHtml(ag.situation)}</p>
        <div class="stakeholders-grid">
          ${Object.entries(ag.stakeholders)
            .map(([k, v]) => {
              const col = v > 0 ? "#dcfce7;color:#166534" : v < 0 ? "#fee2e2;color:#991b1b" : "#f3f4f6;color:#374151";
              return `<div class="st-chip" style="background:${col}">${stLabels[k] ?? k}<br/>${v > 0 ? "+" + v : v}</div>`;
            })
            .join("")}
        </div>
        ${ag.lobbyOptions
          .map(
            (opt) => `
          <button class="choice-btn" data-senate-lobby="${opt.id}">
            <strong>${this.escapeHtml(opt.label)} ${opt.cost?.cash ? `(-${opt.cost.cash})` : ""}</strong>
            <span>${this.escapeHtml(opt.description)}</span>
          </button>`,
          )
          .join("")}
      `;
    } else if (ev.type === "rol_olayi") {
      const re = ev as RoleEvent;
      const node = re.nodes[this.sim.roleDialogueNodeId ?? re.startNode] ?? Object.values(re.nodes)[0];
      bodyHtml = `
        ${bigBanner}
        <span class="event-badge">Role event • ${ROLE_META[re.role].shortLabel}</span>
        <div class="event-title">${this.escapeHtml(re.title)}</div>
        <p class="event-situation"><strong>${this.escapeHtml(node.speaker)}:</strong> ${this.escapeHtml(node.text)}</p>
        ${node.choices
          .map(
            (c) => `
          <button class="choice-btn" data-role-choice="${c.id}">
            <strong>${this.escapeHtml(c.label)}</strong>
            ${this.formatEffects(c.effects, c.cashDelta)}
          </button>`,
          )
          .join("")}
      `;
    } else if (ev.type === "buyuk_olay") {
      const be = ev as BigCampusEvent;
      bodyHtml = `
        ${bigBanner}
        <span class="event-badge">Campus event</span>
        <div class="event-title">${this.escapeHtml(be.title)}</div>
        <p class="event-situation">${this.escapeHtml(be.description)}</p>
      `;
    }

    return `
      <div class="drawer-header">
        <h3>⚖️ Senate and decision cards</h3>
        <button class="icon-btn" id="btn-close-drawer">✕</button>
      </div>
      <div class="drawer-body">
        ${bodyHtml}
        <div class="celebration-row">
          ${(() => {
            const g = this.sim.getCelebrationStatus("graduation");
            const f = this.sim.getCelebrationStatus("festival");
            return `
              <button class="mini-pill-btn" id="btn-trig-grad" ${g.ready ? "" : "disabled"}>
                🎓 Graduation ${g.remainingTerms > 0 ? `(${g.remainingTerms}d)` : `(-${g.cost})`}
              </button>
              <button class="mini-pill-btn" id="btn-trig-fest" ${f.ready ? "" : "disabled"}>
                🎉 Festival ${f.remainingTerms > 0 ? `(${f.remainingTerms}d)` : `(-${f.cost})`}
              </button>
            `;
          })()}
        </div>
      </div>
    `;
  }

  private renderCameraBar(): string {
    const m = this.cameraMode;
    return `
      <div class="camera-mode-bar hud-interactive" role="toolbar" aria-label="Camera modes">
        <button class="cam-btn ${m === "orbit" ? "active" : ""}" data-cam-mode="orbit" title="Orbit camera">🌐 Orbit</button>
        <button class="cam-btn ${m === "tour" ? "active" : ""}" data-cam-mode="tour" title="Automatic campus tour">🎬 Tour</button>
        <button class="cam-btn ${m === "fp" ? "active" : ""}" data-cam-mode="fp" title="First-person walk (WASD)">🚶 Walk</button>
        <button class="cam-btn ${m === "follow" ? "active" : ""}" data-cam-mode="follow" title="Follow a campus sim">🎥 Follow</button>
      </div>
      ${
        m !== "orbit"
          ? `<div class="cam-exit-pill hud-interactive">
              <span>${m === "tour" ? "🎬 Campus tour" : m === "fp" ? "🚶 Walk mode (WASD / drag)" : "🎥 Sim follow"}</span>
              <button class="session-btn" id="btn-cam-exit">✕ Back to orbit (ESC)</button>
            </div>`
          : ""
      }
      ${
        m === "fp"
          ? `<div id="fp-dpad" class="fp-dpad hud-interactive" aria-label="Walk controls">
              <button class="fp-btn" data-fp="fwd" title="Forward">▲</button>
              <div class="fp-row">
                <button class="fp-btn" data-fp="left" title="Turn left">◀</button>
                <button class="fp-btn" data-fp="back" title="Geri">▼</button>
                <button class="fp-btn" data-fp="right" title="Turn right">▶</button>
              </div>
            </div>`
          : ""
      }
    `;
  }

  private renderLotCard(info: AidaLotInfo): string {
    const lot = info.lot;
    const n = info.count;
    return `
      <div class="sim-inspect-card hud-interactive aida-lot-card" id="aida-lot-card">
        <div class="sim-card-head">
          <div>
            <strong>🏛️ ${this.escapeHtml(lot.tr)}</strong>
            <div class="sim-card-sub">${this.escapeHtml(lot.name)} · Parsel ${String(lot.id).padStart(2, "0")}</div>
          </div>
          <button class="icon-btn" id="btn-close-lot-card" title="Kapat">✕</button>
        </div>
        <div class="sim-card-status">${lot.accepts === false ? "No separate game building" : `Game equivalent: ${this.escapeHtml(lot.gameName)}`}</div>
        <div class="sim-card-quote">${lot.accepts === false ? "The building on this plot is not counted as a separate game building." : `This plot has ${n} buildings${(info.sameTypeLots ?? 1) > 1 ? ` · ${info.typeTotal ?? n} ${this.escapeHtml(lot.gameName)} buildings in total` : ""}.`}</div>
        ${info.mismatch ? `<div class="sim-card-sub">Older save shows a different building type here: ${info.mismatch}</div>` : ""}
        ${lot.note ? `<div class="sim-card-sub">${this.escapeHtml(lot.note)}</div>` : ""}
      </div>
    `;
  }

  private renderSimInspectCard(sim: SimInspectPayload): string {
    return `
      <div class="sim-inspect-card hud-interactive" id="sim-inspect-card">
        <div class="sim-card-head">
          <div>
            <strong>${sim.moodEmoji} ${this.escapeHtml(sim.name)}</strong>
            <div class="sim-card-sub">${this.escapeHtml(sim.roleLabel)} · ${this.escapeHtml(sim.unit)}</div>
          </div>
          <button class="icon-btn" id="btn-close-sim-card" title="Kapat">✕</button>
        </div>
        <div class="sim-card-status">${this.escapeHtml(sim.statusText)}</div>
        <div class="sim-card-quote">“${this.escapeHtml(sim.speechLine)}”</div>
        <div class="sim-card-actions">
          <button class="session-btn" id="btn-follow-selected-sim">🎥 Follow</button>
        </div>
      </div>
    `;
  }

  private renderEncyclopediaDrawer(): string {
    const tab = this.encycSubTab;
    const garden = this.sim.getGardenStatus();
    const quizSolved = this.sim.quizAnsweredIds.size;
    const q = ENCYCLOPEDIA_QUIZ[this.quizIndex % ENCYCLOPEDIA_QUIZ.length];
    const fb = this.quizLastFeedback && this.quizLastFeedback.qId === q.id ? this.quizLastFeedback : null;
    const alreadyWon = this.sim.quizAnsweredIds.has(q.id);

    let body = "";
    if (tab === "sinerji") {
      body = `
        <p style="font-size:12px; color:var(--ink-muted);">Place matching buildings side by side to discover special campus structures and income multipliers.</p>
        ${SYNERGY_RULES.map((rule) => {
          const lore = SYNERGY_LORE[rule.id];
          const unlocked = this.sim.discoveredSynergies.has(rule.id);
          const activeCnt = this.sim.state.activeSynergies[rule.id] ?? 0;
          return `
            <div class="synergy-card ${unlocked ? "" : "locked"}">
              <div class="synergy-card-head">
                <span>${unlocked ? lore.icon + " " + lore.title : "🔒 Undiscovered structure"}</span>
                <span style="font-size:11px; color:var(--role-accent);">${activeCnt > 0 ? `Active ×${activeCnt}` : unlocked ? "Discovered" : "Locked"}</span>
              </div>
              <div style="font-size:11.5px; color:var(--ink-muted);">
                ${unlocked ? `<strong>${lore.comboText}</strong> — ${lore.bonusText}` : `<em>Hint: ${lore.hint}</em>`}
              </div>
            </div>
          `;
        }).join("")}
      `;
    } else if (tab === "quiz") {
      body = `
        <div class="quiz-box" id="encyclopedia-quiz-box">
          <div class="quiz-meta">
            <span>Question <strong>${(this.quizIndex % ENCYCLOPEDIA_QUIZ.length) + 1}/${ENCYCLOPEDIA_QUIZ.length}</strong> · Solved: <strong>${quizSolved}/${ENCYCLOPEDIA_QUIZ.length}</strong></span>
            <span>Seri: <strong>🔥 ${this.quizStreak}</strong></span>
          </div>
          <div class="quiz-question">${this.escapeHtml(q.question)}</div>
          <div class="quiz-reward-note">${alreadyWon ? "✅ The KP reward for this question was already taken (once per question)." : `🎁 Correct answer: +${QUIZ_KP_REWARD} KP (active role)`}</div>
          <div class="quiz-options">
            ${q.options
              .map(
                (opt, idx) => `<button class="quiz-opt-btn ${fb ? (idx === q.correctIndex ? "correct" : "") : ""}" data-quiz-qid="${q.id}" data-quiz-opt="${idx}">
                  <strong>${String.fromCharCode(65 + idx)})</strong> ${this.escapeHtml(opt)}
                </button>`,
              )
              .join("")}
          </div>
          ${
            fb
              ? `<div class="quiz-feedback ${fb.correct ? "ok" : "err"}">
                  <strong>${fb.alreadyAnswered ? "✅ This question's reward was already taken." : fb.correct ? `✅ Correct! +${fb.kpAwarded} KP earned.` : "❌ Wrong answer."}</strong>
                  <p>${this.escapeHtml(fb.explanation)}</p>
                </div>`
              : ""
          }
          <div class="quiz-nav">
            <button class="seg-btn" id="btn-quiz-prev">◀ Previous</button>
            <button class="seg-btn active" id="btn-quiz-next">Sonraki Question ▶</button>
          </div>
        </div>
      `;
    } else {
      body = `
        <div class="garden-head-bar">
          <span>🌳 Unlocked monuments: <strong>${garden.unlockedCount}/${garden.total}</strong></span>
          <button class="session-btn" id="btn-focus-garden-3d">📍 Focus the garden</button>
        </div>
        <p style="font-size:11.5px; color:var(--ink-muted); margin:0 0 8px;">Campus achievements become lasting monuments in the 3D achievement garden.</p>
        ${garden.items
          .map(
            (m) => `
            <div class="synergy-card ${m.unlocked ? "" : "locked"}">
              <div class="synergy-card-head">
                <span>${m.unlocked ? "🌳 " + this.escapeHtml(m.name) : "🔒 " + this.escapeHtml(m.name)}</span>
                <span style="font-size:11px; color:var(--role-accent);">${m.unlocked ? "Unlocked ✓" : "Locked"}</span>
              </div>
              <div style="font-size:11.5px; color:var(--ink-muted);">${this.escapeHtml(m.description)}</div>
            </div>`,
          )
          .join("")}
      `;
    }

    return `
      <div class="drawer-head">
        <h3>📖 Encyclopedia, quiz and garden</h3>
        <button class="icon-btn" id="btn-close-drawer">✕</button>
      </div>
      <div class="drawer-tabs">
        <button class="drawer-tab-btn ${tab === "sinerji" ? "active" : ""}" data-encyc-tab="sinerji">🏛️ Synergy (${this.sim.discoveredSynergies.size}/5)</button>
        <button class="drawer-tab-btn ${tab === "quiz" ? "active" : ""}" data-encyc-tab="quiz">🧠 Quiz (${quizSolved}/${ENCYCLOPEDIA_QUIZ.length})</button>
        <button class="drawer-tab-btn ${tab === "bahce" ? "active" : ""}" data-encyc-tab="bahce">🌳 Garden (${garden.unlockedCount}/${garden.total})</button>
      </div>
      <div class="drawer-body">${body}</div>
    `;
  }

  private attachDomListeners(): void {
    // University name inline edit
    const nameInput = this.root.querySelector("#uni-name-input") as HTMLInputElement | null;
    nameInput?.addEventListener("change", () => {
      this.sim.universityName = nameInput.value.trim() || this.sim.universityName;
      this.sim.saveToLocalStorage();
    });

    // University type badge is display-only; type is chosen on the start screen.
    this.root.querySelector("#btn-profile-toggle")?.addEventListener("click", () => {
      const next = this.sim.state.profile === "devlet" ? "vakif" : "devlet";
      this.sim.resetWithProfile(next);
      this.scene.syncBuildings();
      this.scene.applySeasonPalette(this.sim.getSeason());
      this.showToast(`🏛️ ${next === "devlet" ? "Public University" : "Private University"} starting campus loaded.`, "info");
    });

    // Speed buttons
    this.root.querySelectorAll("[data-speed]").forEach((el) => {
      el.addEventListener("click", () => {
        const sp = Number((el as HTMLElement).dataset.speed) as 0 | 1 | 2;
        this.simSpeed = sp;
        this.scene.setSimSpeed(sp);
        this.render();
      });
    });

    this.root.querySelector("#btn-next-term")?.addEventListener("click", () => {
      this.sim.advanceTerm();
      this.scene.applySeasonPalette(this.sim.getSeason());
    });

    this.root.querySelector("#btn-weather-toggle")?.addEventListener("click", () => {
      const next = this.sim.cycleWeather();
      const label = next === "yagmurlu" ? "🌧️ Rainy (wet ground and umbrellas)" : next === "bulutlu" ? "⛅ Cloudy" : "☀️ Clear";
      this.showToast(`Weather: ${label}`, "info");
    });

    this.root.querySelector("#btn-toggle-candidate-picker")?.addEventListener("click", () => {
      this.candidatePickerOpen = !this.candidatePickerOpen;
      this.render();
    });

    this.root.querySelectorAll("[data-assign-char]").forEach((el) => {
      el.addEventListener("click", () => {
        const cid = (el as HTMLElement).dataset.assignChar!;
        this.sim.assignCharacter(this.sim.state.activeRole, cid);
        this.candidatePickerOpen = false;
        this.render();
      });
    });

    this.root.querySelector("#btn-music")?.addEventListener("click", () => {
      const on = this.sound.toggleLeitmotif();
      this.showToast(on ? "🎵 Campus melody on" : "🎵 Campus melody off", "info");
      this.render();
    });
    this.root.querySelector("#btn-m-music")?.addEventListener("click", () => {
      const on = this.sound.toggleLeitmotif();
      this.showToast(on ? "🎵 Campus melody on" : "🎵 Campus melody off", "info");
      this.render();
    });

    this.root.querySelector("#btn-mute")?.addEventListener("click", () => {
      const muted = this.sound.toggleMute();
      this.showToast(muted ? "🔇 Sound muted" : "🔊 Campus sound on", "info");
      this.render();
    });

    // KPI Popover
    this.root.querySelectorAll("[data-toggle-kpi]").forEach((el) => {
      el.addEventListener("click", () => {
        this.kpiPopoverOpen = !this.kpiPopoverOpen;
        this.render();
      });
    });
    this.root.querySelector("#btn-close-kpi")?.addEventListener("click", () => {
      this.kpiPopoverOpen = false;
      this.render();
    });

    // Drawer Tabs
    this.root.querySelector("#btn-tab-senato")?.addEventListener("click", () => {
      this.drawerTab = this.drawerTab === "senato" ? null : "senato";
      this.render();
    });
    this.root.querySelector("#btn-tab-ansiklopedi")?.addEventListener("click", () => {
      this.drawerTab = this.drawerTab === "ansiklopedi" ? null : "ansiklopedi";
      this.render();
    });
    this.root.querySelector("#btn-close-drawer")?.addEventListener("click", () => {
      this.drawerTab = null;
      this.render();
    });

    // Score Breakdown Modal
    this.root.querySelector("#btn-score-modal")?.addEventListener("click", () => {
      this.scoreModalOpen = !this.scoreModalOpen;
      this.render();
    });
    this.root.querySelector("#btn-close-score")?.addEventListener("click", () => {
      this.scoreModalOpen = false;
      this.render();
    });
    this.root.querySelector("#score-modal-backdrop")?.addEventListener("click", (e) => {
      if (e.target === e.currentTarget) {
        this.scoreModalOpen = false;
        this.render();
      }
    });

    this.root.querySelector("#btn-adopt-shared")?.addEventListener("click", () => {
      this.sim.adoptSharedSessionAsOwn();
      this.showToast("💾 This campus is now saved as your local campus.", "success");
    });
    this.root.querySelector("#btn-leaderboard")?.addEventListener("click", () => {
      this.scoreModalOpen = false;
      this.leaderboardModalOpen = false;
      this.endModalOpen = true;
      void this.refreshLiveBoard();
      this.render();
    });

    this.root.querySelectorAll("[data-lb-tab]").forEach((el) => {
      el.addEventListener("click", () => {
        this.lbTab = (el as HTMLElement).dataset.lbTab as "ai" | "global";
        if (this.lbTab === "global" && !this.globalLoaded) void this.ensureGlobalLeaderboardLoaded();
        this.render();
      });
    });

    const handleGlobalSubmit = async () => {
      await this.finishAndSaveRun();
    };

    this.root.querySelector("#btn-submit-global-score")?.addEventListener("click", () => { void handleGlobalSubmit(); });
    this.root.querySelector("#btn-sprint-submit-global")?.addEventListener("click", () => { void handleGlobalSubmit(); });

    this.root.querySelectorAll("[data-visit-champion]").forEach((el) => {
      el.addEventListener("click", () => {
        const cid = (el as HTMLElement).dataset.visitChampion!;
        const entry = this.globalEntries.find((g) => g.id === cid);
        if (!entry) return;
        void fetchChampionCampusHash(entry)
          .then((hash) => (hash ? this.sim.enterChampionVisit(entry.universityName, hash) : false))
          .then((ok) => {
            if (ok) {
              this.leaderboardModalOpen = false;
              this.selectedTool = null;
              this.scene.setSelectedTool(null);
              this.scene.syncBuildings();
              this.scene.syncScenarioVisuals();
              this.scene.applySeasonPalette(this.sim.getSeason());
              this.scene.syncAchievementGarden(this.sim.unlockedGardenIds);
              this.scene.syncWeather(this.sim.weather);
              this.render();
            } else {
              this.showToast("⚠️ The champion campus could not be loaded.", "warn");
            }
          })
          .catch(() => {
            this.showToast("⚠️ The champion campus could not be loaded.", "warn");
          });
      });
    });

    this.root.querySelector("#btn-exit-champion")?.addEventListener("click", () => {
      if (this.sim.exitChampionVisit()) {
        this.scene.syncBuildings();
        this.scene.syncScenarioVisuals();
        this.scene.applySeasonPalette(this.sim.getSeason());
        this.scene.syncAchievementGarden(this.sim.unlockedGardenIds);
        this.scene.syncWeather(this.sim.weather);
        this.render();
      }
    });
    this.root.querySelector("#btn-close-leaderboard")?.addEventListener("click", () => {
      this.leaderboardModalOpen = false;
      this.render();
    });
    this.root.querySelector("#leaderboard-modal-backdrop")?.addEventListener("click", (e) => {
      if (e.target === e.currentTarget) { this.leaderboardModalOpen = false; this.render(); }
    });
    this.root.querySelector("#btn-sprint-status")?.addEventListener("click", () => {
      if (this.sim.sprintFinished) this.sprintModalOpen = true;
      else this.leaderboardModalOpen = true;
      this.render();
    });
    this.root.querySelector("#btn-close-sprint")?.addEventListener("click", () => {
      this.sprintModalOpen = false;
      this.render();
    });
    this.root.querySelector("#sprint-modal-backdrop")?.addEventListener("click", (e) => {
      if (e.target === e.currentTarget) { this.sprintModalOpen = false; this.render(); }
    });
    this.root.querySelector("#btn-sprint-new")?.addEventListener("click", () => {
      this.sprintModalOpen = false;
      this.draftMode = "sprint";
      this.openFreshStartScreen();
    });
    const copyChallenge = async () => {
      const hash = this.sim.encodeCurrentChallengeHash();
      const url = window.location.origin + window.location.pathname + "#c=" + hash;
      try {
        await navigator.clipboard.writeText(url);
        this.showToast("⚔️ Challenge link (#c=) copied. Target: " + this.sim.scoreBreakdown.totalScore + " TP", "success");
      } catch {
        window.location.hash = "c=" + hash;
        this.showToast("⚔️ Challenge link written to the address bar.", "info");
      }
    };
    this.root.querySelector("#btn-copy-challenge")?.addEventListener("click", () => void copyChallenge());
    this.root.querySelector("#btn-sprint-copy-challenge")?.addEventListener("click", () => void copyChallenge());
    this.root.querySelector("#btn-toggle-minimap")?.addEventListener("click", () => {
      this.minimapOpen = !this.minimapOpen;
      this.render();
    });
    this.root.querySelector("#btn-close-minimap")?.addEventListener("click", () => {
      this.minimapOpen = false;
      this.render();
    });
    const mmCanvas = this.root.querySelector("#campus-minimap") as HTMLCanvasElement | null;
    if (mmCanvas) {
      const panFromEvent = (ev: PointerEvent) => {
        const rect = mmCanvas.getBoundingClientRect();
        const nx = Math.max(0, Math.min(1, (ev.clientX - rect.left) / Math.max(1, rect.width)));
        const nz = Math.max(0, Math.min(1, (ev.clientY - rect.top) / Math.max(1, rect.height)));
        this.scene.panCameraToGrid(GRID_MIN + nx * GRID_SIZE, GRID_MIN + nz * GRID_SIZE);
        this.drawMinimap();
      };
      mmCanvas.addEventListener("pointerdown", (ev) => { this.minimapDragging = true; panFromEvent(ev); });
      mmCanvas.addEventListener("pointermove", (ev) => { if (this.minimapDragging) panFromEvent(ev); });
      window.addEventListener("pointerup", () => { this.minimapDragging = false; });
    }
    // Start / New Campus Modal
    this.root.querySelector("#btn-new-campus")?.addEventListener("click", () => {
      this.openFreshStartScreen();
    });
    const pInp = this.root.querySelector("#start-player-name") as HTMLInputElement | null;
    pInp?.addEventListener("input", () => { this.draftPlayerName = pInp.value; });
    const uInp = this.root.querySelector("#start-uni-name") as HTMLInputElement | null;
    uInp?.addEventListener("input", () => { this.draftUniName = uInp.value; });

    const sInp = this.root.querySelector("#start-seed-input") as HTMLInputElement | null;
    sInp?.addEventListener("input", () => { this.draftSeedText = sInp.value; });
    this.root.querySelectorAll("[data-draft-playstyle]").forEach((el) => {
      el.addEventListener("click", () => {
        this.draftPlayStyle = (el as HTMLElement).dataset.draftPlaystyle as "cards" | "classic";
        this.render();
      });
    });
    this.root.querySelectorAll("[data-draft-mode]").forEach((el) => {
      el.addEventListener("click", () => {
        this.draftMode = (el as HTMLElement).dataset.draftMode as GameMode;
        this.render();
      });
    });
    this.root.querySelectorAll("[data-seed-preset]").forEach((el) => {
      el.addEventListener("click", () => {
        const ds = (el as HTMLElement).dataset;
        this.draftSeedText = ds.seedPreset ?? "";
        if (ds.presetScenario) this.draftScenario = ds.presetScenario as ScenarioId;
        if (ds.presetProfile) this.draftProfile = ds.presetProfile as "devlet" | "vakif";
        this.render();
      });
    });
    this.root.querySelectorAll("[data-draft-profile]").forEach((el) => {
      el.addEventListener("click", () => {
        this.draftProfile = (el as HTMLElement).dataset.draftProfile as "devlet" | "vakif";
        this.render();
      });
    });
    this.root.querySelectorAll("[data-draft-scenario]").forEach((el) => {
      el.addEventListener("click", () => {
        this.draftScenario = (el as HTMLElement).dataset.draftScenario as ScenarioId;
        this.render();
      });
    });
    this.root.querySelector("#btn-continue-saved")?.addEventListener("click", () => {
      if (!this.sim.loadSavedCampusFromStorage()) {
        this.showToast("The saved campus could not be read.", "warn");
        this.render();
        return;
      }
      this.startModalOpen = false;
      this.confirmNewCampus = false;
      if (window.location.hash.startsWith("#s=") || window.location.hash.startsWith("#c=")) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
      this.scene.syncBuildings();
      this.scene.syncScenarioVisuals();
      this.scene.applySeasonPalette(this.sim.getSeason());
      // Old saves without a stored play style keep the current default.
      if (this.sim.loadedPlayStyle) this.setPlayStyle(this.sim.mode === "sprint" ? "classic" : this.sim.loadedPlayStyle);
      this.render();
      this.showToast(`📂 ${this.sim.universityName} save resumed.`, "success");
    });

    this.root.querySelector("#btn-launch-campus")?.addEventListener("click", () => {
      if (this.sim.hasSavedCampus() && !this.confirmNewCampus) {
        this.confirmNewCampus = true;
        this.render();
        return;
      }
      if (this.sim.hasSavedCampus()) this.sim.backupSavedCampus();
      this.confirmNewCampus = false;
      this.startInvalid = null;
      this.startError = "";
      this.startModalOpen = false;
      this.sprintModalOpen = false;
      this.endModalOpen = false;
      this.cardsRunFinished = false;
      this.liveSave = null;
      this.swipeCard = null;
      this.lastSwipePlateCardId = null;
      this.lastSwipePlateRole = null;
      const seedVal = getDailySprintSeed();
      this.sim.startNewCampus({
        playerName: "Campus",
        universityName: this.assignedUniName,
        profile: this.draftProfile,
        scenario: this.draftScenario,
        mode: this.draftMode === "years4" ? "years4" : "free",
        seed: seedVal,
        challenge: null,
        sessionOrigin: "own",
      });
      this.scene.syncBuildings();
      this.scene.syncScenarioVisuals();
      this.scene.applySeasonPalette(this.sim.getSeason());
      this.sound.playSynergy();
      this.setPlayStyle(this.draftPlayStyle);
      this.sim.saveToLocalStorage();
      this.render();
      const label = this.draftMode === "years4" ? "4 years (8 terms)" : "Free play";
      this.showToast("🎓 " + this.sim.universityName + " is ready (" + label + ").", "success");
      void this.beginLiveRun();
    });

    // Role Squad Slot Toggle
    this.root.querySelector("#btn-toggle-slot")?.addEventListener("click", () => {
      const res = this.sim.toggleRoleInSquad(this.sim.state.activeRole);
      this.sound.playRoleSwitch();
      this.showToast(res.message, res.ok ? "info" : "warn");
    });

    // Role Switcher
    this.root.querySelectorAll("[data-role]").forEach((el) => {
      el.addEventListener("click", () => {
        const rid = (el as HTMLElement).dataset.role as RoleId;
        this.moreRolesOpen = false;
        this.candidatePickerOpen = false; this.sim.setActiveRole(rid);
        this.sound.playRoleSwitch();
        this.scene.transitionCameraTier(ROLE_META[rid].cameraTier);
        this.showToast(`${ROLE_META[rid].emoji} Active role: ${ROLE_META[rid].shortLabel}`, "info");
      });
    });

    this.root.querySelector("#btn-more-roles")?.addEventListener("click", () => {
      this.moreRolesOpen = !this.moreRolesOpen;
      this.render();
    });

    // Role Actions
    this.root.querySelectorAll("[data-role-action]").forEach((el) => {
      el.addEventListener("click", () => {
        const actId = (el as HTMLElement).dataset.roleAction!;
        const res = this.sim.performRoleAction(actId);
        if (res.ok) this.sound.playSenateApprove();
        else this.showToast(res.message, "warn");
      });
    });

    // Build Bar
    this.root.querySelectorAll("[data-build]").forEach((el) => {
      el.addEventListener("click", () => {
        const la = (el as HTMLElement).dataset.lockedAge;
        if (la) { this.showToast("🔒 Bu bina Age " + la + " (" + ageName(Number(la)) + ") unlocks it.", "warn"); return; }
        this.selectTool((el as HTMLElement).dataset.build as BuildingId);
      });
    });
    this.root.querySelector("#btn-erase")?.addEventListener("click", () => this.selectTool("erase"));
    this.root.querySelector("#btn-rotate")?.addEventListener("click", () => {
      this.scene.rotateTool();
      this.showToast("🔄 Building rotated", "info");
    });
    this.root.querySelector("#btn-undo")?.addEventListener("click", () => {
      if (this.sim.canUndoLastBuild()) {
        this.performQuickUndo();
      } else if (this.sim.undo()) {
        this.sound.playUndo();
        this.scene.syncBuildings();
      }
    });
    this.root.querySelector("#btn-redo")?.addEventListener("click", () => {
      if (this.sim.redo()) {
        this.sound.playPlace(1);
        this.scene.syncBuildings();
      }
    });

    // Share Link (#s= deflate-raw/base64url)
    this.root.querySelector("#btn-share")?.addEventListener("click", async () => {
      this.sim.playStyleTag = this.sim.mode === "sprint" ? "classic" : this.playStyle;
    const hash = await this.sim.encodeShareHash();
      const url = `${window.location.origin}${window.location.pathname}#s=${hash}`;
      window.history.replaceState(null, "", `#s=${hash}`);
      try {
        await navigator.clipboard.writeText(url);
        this.showToast(`🔗 Share link copied (${url.length} characters)!`, "success");
      } catch {
        this.showToast(`🔗 Link added to the address bar (${hash.length} chars)`, "success");
      }
    });

    // Age 3: Diorama 1200x630 Postcard PNG download
    this.root.querySelector("#btn-postcard")?.addEventListener("click", () => {
      const s = this.sim.state;
      const board = this.sim.getLeaderboardEntries();
      const me = board.find((e) => e.isPlayer);
      const medal = computeModeMedal(this.sim.scoreBreakdown.totalScore, this.sim.mode);
      const dataUrl = this.scene.capturePostcard1200x630({
        universityName: this.sim.universityName,
        playerName: this.sim.playerName,
        profile: s.profile === "devlet" ? "Public University" : "Private University",
        seasonLabel: this.sim.getSeasonLabel(),
        year: s.year,
        tp: this.sim.scoreBreakdown.totalScore,
        rankText: `#${me?.rank ?? 1}/${board.length}`,
        medalText: `${medal.emoji} ${medal.label}`,
        tier: s.level,
        kpis: { AI: s.kpis.AI, AK: s.kpis.AK, OM: s.kpis.OM, MS: s.kpis.MS },
      });
      this.sound.playShutter();
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `${this.slugifyTr(this.sim.universityName)}-diorama-1200x630.png`;
      a.click();
      this.showToast("🖼️ 1200×630 Diorama postcard downloaded as PNG.", "success");
    });

    // Age 3: Camera Modes, Garden Focus, Sim Inspect Card & Encyclopedia Quiz
    this.root.querySelectorAll("[data-cam-mode]").forEach((el) => {
      el.addEventListener("click", () => {
        const mode = (el as HTMLElement).dataset.camMode as CameraMode;
        const idx = mode === "follow" ? (this.selectedSim?.index ?? 0) : undefined;
        this.scene.setCameraMode(mode, idx);
        if (mode === "follow" && !this.selectedSim) {
          this.selectedSim = this.scene.getSimInfo(idx ?? 0);
          this.render();
        }
      });
    });

    this.root.querySelector("#btn-cam-exit")?.addEventListener("click", () => {
      this.scene.setCameraMode("orbit");
    });

    this.root.querySelectorAll("[data-fp]").forEach((el) => {
      const dir = (el as HTMLElement).dataset.fp;
      const start = () => {
        if (dir === "fwd") this.scene.setFpInput(1, 0);
        else if (dir === "back") this.scene.setFpInput(-1, 0);
        else if (dir === "left") this.scene.setFpInput(0, -1);
        else if (dir === "right") this.scene.setFpInput(0, 1);
      };
      const stop = () => this.scene.setFpInput(0, 0);
      el.addEventListener("pointerdown", start);
      el.addEventListener("pointerup", stop);
      el.addEventListener("pointerleave", stop);
      el.addEventListener("pointercancel", stop);
    });

    this.root.querySelector("#btn-open-garden")?.addEventListener("click", () => {
      this.encycSubTab = "bahce";
      this.drawerTab = "ansiklopedi";
      this.scene.focusAchievementGarden();
      this.render();
    });

    this.root.querySelector("#btn-focus-garden-3d")?.addEventListener("click", () => {
      this.scene.focusAchievementGarden();
      this.showToast("🌳 Focused on the 3D achievement garden.", "info");
    });

    this.root.querySelector("#btn-close-lot-card")?.addEventListener("click", () => {
      this.selectedLot = null;
      this.render();
    });
    this.root.querySelector("#btn-close-sim-card")?.addEventListener("click", () => {
      this.selectedSim = null;
      if (this.cameraMode === "follow") this.scene.setCameraMode("orbit");
      else this.render();
    });

    this.root.querySelector("#btn-follow-selected-sim")?.addEventListener("click", () => {
      if (!this.selectedSim) return;
      this.scene.setCameraMode("follow", this.selectedSim.index);
    });

    this.root.querySelectorAll("[data-encyc-tab]").forEach((el) => {
      el.addEventListener("click", () => {
        this.encycSubTab = (el as HTMLElement).dataset.encycTab as "sinerji" | "quiz" | "bahce";
        this.render();
      });
    });

    this.root.querySelectorAll("[data-quiz-opt]").forEach((el) => {
      el.addEventListener("click", () => {
        const qid = (el as HTMLElement).dataset.quizQid!;
        const opt = Number((el as HTMLElement).dataset.quizOpt);
        const res = this.sim.answerQuizQuestion(qid, opt);
        if (res.correct) {
          this.quizStreak += 1;
          this.sound.playQuizCorrect();
          this.showToast(
            res.kpAwarded > 0 ? `🧠 Correct! +${res.kpAwarded} KP earned!` : "🧠 Correct answer!",
            "success",
          );
        } else {
          this.quizStreak = 0;
          this.sound.playQuizWrong();
          this.showToast("🧠 Wrong answer — you can read the explanation.", "warn");
        }
        this.quizLastFeedback = { qId: qid, ...res };
        this.render();
      });
    });

    this.root.querySelector("#btn-quiz-next")?.addEventListener("click", () => {
      this.quizIndex = (this.quizIndex + 1) % ENCYCLOPEDIA_QUIZ.length;
      this.quizLastFeedback = null;
      this.render();
    });

    this.root.querySelector("#btn-quiz-prev")?.addEventListener("click", () => {
      this.quizIndex = (this.quizIndex - 1 + ENCYCLOPEDIA_QUIZ.length) % ENCYCLOPEDIA_QUIZ.length;
      this.quizLastFeedback = null;
      this.render();
    });

    // Mali Kayyum recovery buttons
    this.root.querySelector("#btn-emergency-rescue")?.addEventListener("click", () => {
      const res = this.sim.requestEmergencyRescue();
      if (res.ok) this.sound.playSynergy();
      this.showToast(res.message, res.ok ? "success" : "warn");
      this.render();
    });
    this.root.querySelector("#btn-crisis-new-campus")?.addEventListener("click", () => {
      this.openFreshStartScreen();
    });

    // Decision / Senate / Role Event buttons
    this.root.querySelectorAll("[data-decision-choice]").forEach((el) => {
      el.addEventListener("click", () => {
        if (this.sim.currentEvent?.type !== "karar_karti") return;
        const outcome = this.sim.resolveDecisionChoice(this.sim.currentEvent, (el as HTMLElement).dataset.decisionChoice!);
        if (outcome.startsWith("Insufficient budget")) { this.showToast(outcome, "warn"); return; }
        this.sound.playSenateApprove();
        this.showToast(outcome, "success");
      });
    });

    this.root.querySelectorAll("[data-senate-lobby]").forEach((el) => {
      el.addEventListener("click", () => {
        if (this.sim.currentEvent?.type !== "senato_gundemi") return;
        const res = this.sim.resolveSenateOption(
          this.sim.currentEvent,
          (el as HTMLElement).dataset.senateLobby as "ikna" | "taviz" | "oldugu_gibi",
        );
        this.sound.playSenateApprove();
        if (res.outcome === "yetersiz") { this.showToast(res.text, "warn"); return; }
        this.showToast(`Senate: ${res.outcome === "kabul" ? "Accepted" : res.outcome === "ret" ? "Rejected" : "Postponed"} — ${res.text}`, res.outcome === "kabul" ? "success" : "warn");
      });
    });

    this.root.querySelectorAll("[data-role-choice]").forEach((el) => {
      el.addEventListener("click", () => {
        if (this.sim.currentEvent?.type !== "rol_olayi") return;
        const res = this.sim.advanceRoleDialogue(this.sim.currentEvent, (el as HTMLElement).dataset.roleChoice!);
        this.sound.playSenateApprove();
        if (res.finished && res.outcome) {
          this.showToast(res.outcome, "success");
        }
      });
    });

    this.root.querySelector("#btn-trig-grad")?.addEventListener("click", () => {
      this.sim.triggerCelebration("graduation");
    });
    this.root.querySelector("#btn-trig-fest")?.addEventListener("click", () => {
      this.sim.triggerCelebration("festival");
    });

    // --- Mobile Decluttered HUD Listeners ---
    this.root.querySelector("#btn-m-uni")?.addEventListener("click", () => this.openMobileSheet("status", "half"));
    this.root.querySelector("#btn-m-budget")?.addEventListener("click", () => this.openMobileSheet("status", "half"));
    this.root.querySelector("#btn-m-menu")?.addEventListener("click", () => {
      if (this.mobileSheet === "menu") this.closeMobileSheet();
      else this.openMobileSheet("menu", "half");
    });
    this.root.querySelector("#btn-m-next-term")?.addEventListener("click", () => {
      if (this.sim.sessionOrigin === "champion") return;
      this.sim.advanceTerm();
      this.scene.applySeasonPalette(this.sim.getSeason());
    });
    this.root.querySelector("#btn-m-cam-exit")?.addEventListener("click", () => {
      this.scene.setCameraMode("orbit");
    });

    this.root.querySelectorAll("[data-m-sheet]").forEach((el) => {
      el.addEventListener("click", () => {
        const tab = (el as HTMLElement).dataset.mSheet as "build" | "role" | "senato" | "status";
        if (this.mobileSheet === tab) {
          this.closeMobileSheet();
        } else {
          this.openMobileSheet(tab, tab === "senato" ? "half" : "half");
        }
      });
    });

    const toggleSnap = () => {
      if (!this.mobileSheet) return;
      this.mobileSheetSnap = this.mobileSheetSnap === "half" ? "full" : "half";
      this.scene.setMobileSheetOffset(this.mobileSheetSnap === "half" ? 0.45 : 0);
      this.render();
    };
    this.root.querySelector("#btn-m-sheet-toggle")?.addEventListener("click", toggleSnap);
    this.root.querySelector("#btn-m-sheet-snap")?.addEventListener("click", toggleSnap);
    this.root.querySelector("#btn-m-sheet-close")?.addEventListener("click", () => this.closeMobileSheet());
    this.root.querySelector("#btn-m-sheet-scrim")?.addEventListener("click", () => this.closeMobileSheet());

    // Mobile build sheet -> pick tool & close sheet so 3D campus opens up + context strip shows
    this.root.querySelectorAll("[data-m-build]").forEach((el) => {
      el.addEventListener("click", () => {
        const la = (el as HTMLElement).dataset.lockedAge;
        if (la) { this.showToast("🔒 Bu bina Age " + la + " (" + ageName(Number(la)) + ") unlocks it.", "warn"); return; }
        const bid = (el as HTMLElement).dataset.mBuild as BuildingId;
        this.selectedTool = bid;
        this.scene.setSelectedTool(bid);
        this.closeMobileSheet();
      });
    });
    this.root.querySelector("#btn-m-erase")?.addEventListener("click", () => {
      this.selectedTool = "erase";
      this.scene.setSelectedTool("erase");
      this.closeMobileSheet();
    });
    this.root.querySelector("#btn-m-sheet-undo")?.addEventListener("click", () => {
      if (this.sim.undo()) { this.sound.playDelete(); this.scene.syncBuildings(); }
    });
    this.root.querySelector("#btn-m-sheet-redo")?.addEventListener("click", () => {
      if (this.sim.redo()) { this.sound.playPlace(0); this.scene.syncBuildings(); }
    });

    // Mobile placement context strip
    this.root.querySelector("#btn-m-confirm")?.addEventListener("click", () => {
      if (!this.scene.confirmPendingPlacement()) {
        this.showToast("Tap an empty plot on the map, or pan the camera first.", "warn");
      }
    });
    this.root.querySelector("#btn-m-rotate")?.addEventListener("click", () => {
      this.scene.rotateTool();
      this.sound.playSimClick();
    });
    this.root.querySelector("#btn-m-undo")?.addEventListener("click", () => {
      if (this.sim.undo()) { this.sound.playDelete(); this.scene.syncBuildings(); }
    });
    this.root.querySelector("#btn-m-cancel")?.addEventListener("click", () => {
      this.selectedTool = null;
      this.scene.setSelectedTool(null);
      this.render();
    });

    // Mobile status sub-tabs & speed
    this.root.querySelectorAll("[data-m-status-tab]").forEach((el) => {
      el.addEventListener("click", () => {
        this.mobileStatusTab = (el as HTMLElement).dataset.mStatusTab as "kpi" | "ai" | "global";
        if (this.mobileStatusTab === "global" && !this.globalLoaded) {
          void this.ensureGlobalLeaderboardLoaded().then(() => this.render());
        }
        this.render();
      });
    });
    this.root.querySelectorAll("[data-m-speed]").forEach((el) => {
      el.addEventListener("click", () => {
        const sp = Number((el as HTMLElement).dataset.mSpeed) as 0 | 1 | 2;
        this.simSpeed = sp;
        this.scene.setSimSpeed(sp);
        this.render();
      });
    });
    this.root.querySelector("#btn-m-open-score")?.addEventListener("click", () => {
      this.closeMobileSheet();
      this.scoreModalOpen = true;
      this.render();
    });
    this.root.querySelector("#btn-m-submit-global")?.addEventListener("click", () => {
      this.root.querySelector<HTMLButtonElement>("#btn-submit-global-score")?.click();
    });

    // Mobile overflow menu actions
    this.root.querySelectorAll("[data-m-menu]").forEach((el) => {
      el.addEventListener("click", () => {
        const act = (el as HTMLElement).dataset.mMenu;
        if (act === "weather") {
          const w = this.sim.cycleWeather();
          const wLabels: Record<string, string> = { acik: "☀️ Clear", bulutlu: "⛅ Cloudy", yagmurlu: "🌧️ Rainy" };
          this.showToast(`Weather: ${wLabels[w] ?? w}`, "info");
        } else if (act === "sound") {
          this.sound.toggleMute();
          this.render();
        } else if (act === "encyc") {
          this.encycSubTab = "sinerji";
          this.openMobileSheet("encyc", "full");
        } else if (act === "garden") {
          this.encycSubTab = "bahce";
          this.openMobileSheet("encyc", "full");
        } else if (act === "minimap") {
          this.minimapOpen = !this.minimapOpen;
          this.closeMobileSheet();
        } else if (act === "postcard") {
          this.closeMobileSheet();
          this.root.querySelector<HTMLButtonElement>("#btn-postcard")?.click();
        } else if (act === "share") {
          this.closeMobileSheet();
          this.root.querySelector<HTMLButtonElement>("#btn-share")?.click();
        } else if (act === "challenge") {
          this.closeMobileSheet();
          // The leaderboard modal that held #btn-copy-challenge can no longer be opened; build the link here.
          void (async () => {
            const hash = this.sim.encodeCurrentChallengeHash();
            const url = window.location.origin + window.location.pathname + "#c=" + hash;
            try {
              await navigator.clipboard.writeText(url);
              this.showToast("⚔️ Challenge link (#c=) copied. Target: " + this.sim.scoreBreakdown.totalScore + " TP", "success");
            } catch {
              // Fallback copy without leaving the current campus (setting the hash would open the challenge).
              let copied = false;
              try {
                const ta = document.createElement("textarea");
                ta.value = url;
                ta.setAttribute("readonly", "");
                ta.style.position = "fixed";
                ta.style.opacity = "0";
                document.body.appendChild(ta);
                ta.select();
                copied = document.execCommand("copy");
                ta.remove();
              } catch {
                copied = false;
              }
              if (copied) this.showToast("⚔️ Challenge link (#c=) copied. Target: " + this.sim.scoreBreakdown.totalScore + " TP", "success");
              else window.prompt("Meydan okuma linki (#c=):", url);
            }
          })();
        } else if (act === "new") {
          this.closeMobileSheet();
          this.startModalOpen = true;
          this.render();
        }
      });
    });
  }

  private safePct(n: unknown): number {
    if (typeof n !== "number" || !Number.isFinite(n)) return 0;
    return Math.max(0, Math.min(100, Math.round(n)));
  }

  private slugifyTr(str: string): string {
    const map: Record<string, string> = { ç: "c", Ç: "c", ğ: "g", Ğ: "g", ı: "i", İ: "i", ö: "o", Ö: "o", ş: "s", Ş: "s", ü: "u", Ü: "u" };
    return str
      .replace(/[çÇğĞıİöÖşŞüÜ]/g, (ch) => map[ch] ?? ch)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "kampus";
  }

  private async ensureGlobalLeaderboardLoaded(): Promise<void> {
    await this.refreshLiveBoard();
  }

  private escapeHtml(str: string): string {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }


  private state_tick(): number {
    return this.sim.state.tick;
  }

  private cardsActive(): boolean {
    return (
      this.playStyle === "cards" &&
      this.sim.mode !== "sprint" &&
      this.sim.sessionOrigin !== "champion" &&
      !this.startModalOpen &&
      !this.cardsRunFinished &&
      !this.endModalOpen
    );
  }

  public applySharedPlayStyle(style: "cards" | "classic"): void {
    this.setPlayStyle(this.sim.mode === "sprint" ? "classic" : style);
  }

  private setPlayStyle(style: "cards" | "classic"): void {
    this.sim.playStyleTag = style;
    if (style === "cards" && this.sim.mode === "sprint") {
      this.showToast("Legacy Sprint links use Full Management so the replay can be verified.", "warn");
      style = "classic";
    }
    this.playStyle = style;
    this.showToast(style === "cards" ? "Card Mode" : "Full Management", "info");
    this.mobileSheet = null;
    this.scene.setMobileSheetOffset(0);
    if (style === "cards") {
      this.selectedTool = null;
      this.scene.setSelectedTool(null);
      this.drawerTab = null;
      if (!this.swipeCard) this.swipeCard = this.sim.drawSwipeCard();
    }
    this.render();
  }

  private titlePlateHtml(roleId: RoleId, extraClass = "", decorative = false): string {
    const meta = ROLE_META[roleId];
    const label = SWIPE_ROLE_LABEL[roleId];
    const statusAttrs = decorative ? 'aria-hidden="true"' : 'role="status"';
    return `<div class="swipe-title-plate${extraClass ? " " + extraClass : ""}" ${statusAttrs} style="--plate-accent:${meta.accent}">
          <span class="swipe-title-plate-icon" aria-hidden="true">${meta.emoji}</span>
          <span class="swipe-title-plate-text">
            <span class="swipe-title-plate-kicker">Decision by</span>
            <span class="swipe-title-plate-name">${this.escapeHtml(label)}</span>
          </span>
        </div>`;
  }

  private playTitlePlateSwap(): void {
    const fromRole = this.swipePlateSwapFrom;
    this.swipePlateSwapFrom = null;
    if (!fromRole) return;
    const reduced = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const stage = this.root.querySelector<HTMLElement>("#swipe-stage");
    const plate = this.root.querySelector<HTMLElement>(".swipe-title-plate:not(.is-leave)");
    if (!stage || !plate) return;
    const ghost = document.createElement("div");
    ghost.innerHTML = this.titlePlateHtml(fromRole, "is-leave", true);
    const ghostPlate = ghost.firstElementChild as HTMLElement | null;
    if (!ghostPlate) return;
    const stageRect = stage.getBoundingClientRect();
    const plateRect = plate.getBoundingClientRect();
    ghostPlate.style.left = `${plateRect.left - stageRect.left}px`;
    ghostPlate.style.top = `${plateRect.top - stageRect.top}px`;
    ghostPlate.style.width = `${plateRect.width}px`;
    stage.appendChild(ghostPlate);
    window.setTimeout(() => ghostPlate.remove(), 240);
  }

  private kpiPreviewHtml(choice: SwipeChoice | null): { budget: string; academic: string; satisfaction: string; reputation: string } {
    const ind = (v: number | undefined) => (!choice || !v ? "" : v > 0 ? '<b class="up">▲</b>' : '<b class="down">▼</b>');
    const e = choice?.effects ?? {};
    let budget = e.budget ?? 0;
    if (choice?.buildId) budget -= BUILDING_DEFS[choice.buildId].cost;
    return { budget: ind(budget), academic: ind(e.academic), satisfaction: ind(e.satisfaction), reputation: ind(e.reputation) };
  }

  private renderCardMode(): string {
    const s = this.sim.state;
    if (!this.swipeCard) this.swipeCard = this.sim.drawSwipeCard();
    const c = this.swipeCard;
    const untilTerm = 3 - (this.sim.swipeCount % 3);
    const roleId = swipeCardRole(c);
    const roleLabel = SWIPE_ROLE_LABEL[roleId];
    const cardChanged = this.lastSwipePlateCardId !== null && this.lastSwipePlateCardId !== c.id;
    const roleChanged = cardChanged && this.lastSwipePlateRole !== null && this.lastSwipePlateRole !== roleId;
    this.swipePlateSwapFrom = roleChanged ? this.lastSwipePlateRole : null;
    this.lastSwipePlateRole = roleId;
    this.lastSwipePlateCardId = c.id;
    const termCap = maxTermsForMode(this.sim.mode);
    const termText = termCap ? `Term ${s.tick}/${termCap}` : `Term ${s.tick}`;
    return `
      <header class="card-top-bar hud-interactive" role="banner" aria-label="Card Mode indicators">
        <div class="card-kpis">
          <span class="card-kpi" data-card-kpi="budget" title="Budget">${GOLD_COIN_HTML} <b>${s.cash.toFixed(0)}</b><i class="kpi-delta-ind"></i></span>
          <span class="card-kpi" data-card-kpi="academic" title="Academic">📚 <b>${Math.round(s.kpis.AK)}</b><i class="kpi-delta-ind"></i></span>
          <span class="card-kpi" data-card-kpi="satisfaction" title="Student satisfaction">😊 <b>${Math.round(s.kpis.OM)}</b><i class="kpi-delta-ind"></i></span>
          <span class="card-kpi" data-card-kpi="reputation" title="Reputation">⭐ <b>${Math.round(s.kpis.AI)}</b><i class="kpi-delta-ind"></i></span>
        </div>
        <div class="card-top-actions">
          <span class="card-term" title="A term advances every 3 cards">${termText} · ${untilTerm} cards</span>
          <button class="card-icon-btn" id="btn-card-mute" title="Mute or unmute" aria-label="Mute or unmute">${this.sound.isMuted() ? "🔇" : "🔊"}</button>
          <button class="card-icon-btn ${this.sound.isLeitmotifEnabled() ? "active" : ""}" id="btn-card-music" title="Campus melody" aria-label="Campus melody" aria-pressed="${this.sound.isLeitmotifEnabled()}">🎵</button>
          <button class="card-icon-btn finish-run-btn" id="btn-finish-run" title="Save score to leaderboard" aria-label="Save score to leaderboard">🏁</button>
          ${this.playStyleToggleHtml()}
        </div>
      </header>

      <div class="swipe-stage hud-interactive" id="swipe-stage">
        ${this.swipeImpact ? `<div class="swipe-impact" role="status">${this.escapeHtml(this.swipeImpact)}</div>` : ""}
        ${this.titlePlateHtml(roleId, roleChanged ? "is-enter" : "")}
        <article class="swipe-card" id="swipe-card" data-card-id="${this.escapeHtml(c.id)}" tabindex="0" aria-label="Decision by: ${this.escapeHtml(roleLabel)}. ${this.escapeHtml(c.title)}">
          <div class="swipe-stamp left" id="swipe-stamp-left">${this.escapeHtml(c.left.stamp)}</div>
          <div class="swipe-stamp right" id="swipe-stamp-right">${this.escapeHtml(c.right.stamp)}</div>
          <div class="swipe-card-head"><span class="swipe-emoji">${c.emoji}</span><span class="swipe-speaker">${this.escapeHtml(c.speaker)}</span><span class="swipe-cat">${this.escapeHtml(SWIPE_CATEGORY_LABEL[c.category])}</span></div>
          <h3 class="swipe-title">${this.escapeHtml(c.title)}</h3>
          <p class="swipe-prompt">${this.escapeHtml(c.prompt)}</p>
          ${c.right.buildId ? `<div class="swipe-build-hint">🏗️ Right: build ${this.escapeHtml(c.right.buildId === "kule" ? "Rectorate (Admin Building)" : BUILDING_DEFS[c.right.buildId].name)} (${BUILDING_DEFS[c.right.buildId].cost})</div>` : ""}
          <div class="swipe-hints"><span>← Left</span><span>Right →</span></div>
        </article>
        <div class="swipe-choice-row">
          <button class="swipe-choice-btn left" data-swipe-choice="left" title="Left choice (←)">← ${this.escapeHtml(c.left.label)}</button>
          <button class="swipe-choice-btn right" data-swipe-choice="right" title="Right choice (→)">${this.escapeHtml(c.right.label)} →</button>
        </div>
      </div>
    `;
  }

  private setCardPreview(dir: "left" | "right" | null, strength = 1): void {
    const card = this.swipeCard;
    const choice = !card || !dir ? null : dir === "left" ? card.left : card.right;
    const prev = this.kpiPreviewHtml(choice);
    (["budget", "academic", "satisfaction", "reputation"] as const).forEach((k) => {
      const slot = this.root.querySelector<HTMLElement>(`.card-kpi[data-card-kpi="${k}"] .kpi-delta-ind`);
      if (slot) slot.innerHTML = prev[k];
    });
    const sl = this.root.querySelector<HTMLElement>("#swipe-stamp-left");
    const sr = this.root.querySelector<HTMLElement>("#swipe-stamp-right");
    if (sl) sl.style.opacity = dir === "left" ? String(Math.min(1, strength)) : "0";
    if (sr) sr.style.opacity = dir === "right" ? String(Math.min(1, strength)) : "0";
  }

  private commitSwipe(dir: "left" | "right"): void {
    if (this.swipeBusy || !this.swipeCard || !this.cardsActive()) return;
    this.swipeBusy = true;
    const cardEl = this.root.querySelector<HTMLElement>("#swipe-card");
    const card = this.swipeCard;
    const finish = () => {
      const res = this.sim.applySwipeDecision(card, dir);
      if (res.built) {
        this.scene.syncBuildings();
        this.sound.playPlace(0);
        this.sound.playComboArp(2);
      } else if (dir === "right") {
        this.sound.playPreviewLock();
      } else {
        this.sound.playDrawerSlide(false);
      }
      this.swipeImpact = res.ok ? res.summary + (res.termAdvanced ? " · 📅 New term" : "") : res.summary;
      window.clearTimeout(this.swipeImpactTimer);
      this.swipeImpactTimer = window.setTimeout(() => {
        this.swipeImpact = null;
        this.root.querySelector(".swipe-impact")?.remove();
      }, 2600);
      this.swipeCard = this.sim.drawSwipeCard();
      this.swipeBusy = false;
      if (this.sim.swipeCount >= 30) {
        this.cardsRunFinished = true;
        void this.finishAndSaveRun();
        return;
      }
      this.render();
    };
    const reduced = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (cardEl && !reduced) {
      cardEl.style.transition = "transform 320ms var(--ease-out-expo), opacity 300ms ease";
      cardEl.style.transform = `translate3d(${dir === "left" ? -140 : 140}%, 0, 0) rotate(${dir === "left" ? -18 : 18}deg)`;
      cardEl.style.opacity = "0";
      window.setTimeout(finish, 300);
    } else {
      finish();
    }
  }

  private bindCardMode(): void {
    this.root.querySelectorAll<HTMLButtonElement>("[data-playstyle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const style = btn.dataset.playstyle === "classic" ? "classic" : "cards";
        if (style !== this.playStyle) this.setPlayStyle(style);
      });
    });
    this.root.querySelector("#btn-card-mute")?.addEventListener("click", () => {
      this.sound.toggleMute();
      this.render();
    });
    this.root.querySelector("#btn-card-music")?.addEventListener("click", () => {
      this.sound.toggleLeitmotif();
      this.render();
    });
    if (!this.cardsActive()) return;

    this.root.querySelectorAll<HTMLButtonElement>("[data-swipe-choice]").forEach((btn) => {
      const dir = btn.dataset.swipeChoice as "left" | "right";
      btn.addEventListener("click", () => this.commitSwipe(dir));
      btn.addEventListener("mouseenter", () => this.setCardPreview(dir));
      btn.addEventListener("mouseleave", () => this.setCardPreview(null));
      btn.addEventListener("focus", () => this.setCardPreview(dir));
      btn.addEventListener("blur", () => this.setCardPreview(null));
    });

    const card = this.root.querySelector<HTMLElement>("#swipe-card");
    if (card) {
      let startX = 0, startY = 0, dx = 0, startT = 0, dragging = false, crossed = false, pid = -1;
      card.addEventListener("pointerdown", (e) => {
        if (this.swipeBusy) return;
        dragging = true;
        crossed = false;
        pid = e.pointerId;
        startX = e.clientX;
        startY = e.clientY;
        startT = performance.now();
        dx = 0;
        try { card.setPointerCapture(pid); } catch { /* ignore */ }
        card.style.transition = "none";
      });
      card.addEventListener("pointermove", (e) => {
        if (!dragging || e.pointerId !== pid) return;
        dx = e.clientX - startX;
        const dy = e.clientY - startY;
        card.style.transform = `translate3d(${dx}px, ${dy * 0.12}px, 0) rotate(${dx * 0.045}deg)`;
        const abs = Math.abs(dx);
        if (abs > 22) this.setCardPreview(dx < 0 ? "left" : "right", (abs - 22) / 50);
        else this.setCardPreview(null);
        if (abs >= 72 && !crossed) {
          crossed = true;
          this.sound.playPreviewLock();
        } else if (abs < 72) {
          crossed = false;
        }
      });
      const end = (e: PointerEvent) => {
        if (!dragging || e.pointerId !== pid) return;
        dragging = false;
        const dt = Math.max(1, performance.now() - startT);
        const flick = Math.abs(dx) > 36 && Math.abs(dx) / dt > 0.55;
        if (Math.abs(dx) >= 72 || flick) {
          this.commitSwipe(dx < 0 ? "left" : "right");
        } else {
          card.style.transition = "transform 280ms var(--ease-out-back)";
          card.style.transform = "";
          this.setCardPreview(null);
        }
      };
      card.addEventListener("pointerup", end);
      card.addEventListener("pointercancel", (e) => {
        if (!dragging || e.pointerId !== pid) return;
        dragging = false;
        card.style.transition = "transform 280ms var(--ease-out-back)";
        card.style.transform = "";
        this.setCardPreview(null);
      });
    }

    if (!this.swipeKeyBound) {
      this.swipeKeyBound = true;
      window.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
        if (!this.cardsActive() || this.scoreModalOpen || this.leaderboardModalOpen || this.sprintModalOpen || this.endModalOpen || this.finishConfirmOpen) return;
        e.preventDefault();
        this.commitSwipe(e.key === "ArrowLeft" ? "left" : "right");
      });
    }
  }

  private currentLiveMode(): LiveMode {
    if (this.sim.mode === "sprint") return "sprint";
    return this.playStyle === "cards" ? "cards" : "classic";
  }

  private openFreshStartScreen(): void {
    this.assignedUniName = pickForeignUniversityName();
    this.draftPlayerName = "";
    this.draftUniName = this.assignedUniName;
    this.draftPlayStyle = "cards";
    this.draftMode = "free";
    this.draftProfile = "devlet";
    this.confirmNewCampus = false;
    this.startError = "";
    this.startInvalid = null;
    this.startModalOpen = true;
    this.endModalOpen = false;
    this.finishConfirmOpen = false;
    this.leaderboardModalOpen = false;
    this.sprintModalOpen = false;
    this.cardsRunFinished = false;
    this.liveSave = null;
    this.liveRunId = null;
    clearStoredRunId();
    this.render();
  }

  private async beginLiveRun(): Promise<void> {
    try {
      const session = await issueRunSession();
      this.liveRunId = session.run_id;
    } catch (err) {
      this.liveRunId = readStoredRunId();
      const message = err instanceof Error && err.message ? err.message : "Could not start a leaderboard session.";
      this.showToast(`📡 ${message} It will be retried when you finish.`, "warn");
    }
  }

  private async refreshLiveBoard(): Promise<void> {
    try {
      const board = await fetchLiveLeaderboard(this.liveFilter);
      this.liveEntries = board.entries;
      this.liveTotal = board.total;
      this.liveBoardError = "";
      this.globalLoaded = true;
    } catch (err) {
      this.liveBoardError = err instanceof Error && err.message ? err.message : "The live leaderboard could not be loaded.";
    }
    if (this.endModalOpen || this.leaderboardModalOpen || this.mobileSheet === "status") this.render();
  }

  private renderLiveFilterPills(): string {
    const pills: Array<[LiveFilter, string]> = [["all", "All"], ["cards", "Cards"], ["classic", "Full"], ["sprint", "Sprint"]];
    return `<div class="live-filter-row">${pills.map(([id, label]) => `<button class="seg-btn ${this.liveFilter === id ? "active" : ""}" data-live-filter="${id}">${label}</button>`).join("")}</div>`;
  }

  private renderLiveRows(): string {
    if (this.liveBoardError) return `<p class="start-error">${this.escapeHtml(this.liveBoardError)}</p>`;
    if (this.liveEntries.length === 0) return `<p class="modal-sub">No scores recorded yet.</p>`;
    const mineId = this.liveSave?.entry.id;
    const rows = this.liveEntries.map((entry) => this.renderLiveRow(entry, entry.id === mineId)).join("");
    const mineVisible = mineId != null && this.liveEntries.some((entry) => entry.id === mineId);
    const pinned = this.liveSave && !mineVisible
      ? `<div class="live-pin-divider">Your rank</div>${this.renderLiveRow(this.liveSave.entry, true)}`
      : "";
    return rows + pinned;
  }

  private renderLiveRow(entry: LiveScoreEntry, mine: boolean): string {
    const modeLabel = entry.mode === "cards" ? "Cards" : entry.mode === "sprint" ? "Sprint" : "Full";
    return `<div class="lb-row ${mine ? "is-player" : ""}">
      <span class="lb-rank">#${Math.max(1, Math.round(Number(entry.rank) || 1))}</span>
      <div class="lb-info">
        <strong>${mine ? "⭐ " : ""}${this.escapeHtml(entry.university_name)}</strong>
        <small>${modeLabel} · Term ${Math.max(1, Math.round(Number(entry.term) || 1))}${entry.created_at ? " · " + this.escapeHtml(String(entry.created_at).slice(0, 10)) : ""}</small>
      </div>
      <div class="lb-score"><strong>${Math.max(0, Math.round(Number(entry.score) || 0)).toLocaleString("en-US")} TP</strong></div>
    </div>`;
  }

  private renderFinishConfirm(): string {
    const tp = Math.round(this.sim.scoreBreakdown.totalScore);
    return `<div class="modal-backdrop hud-interactive" id="finish-confirm-backdrop">
      <div class="modal-card finish-confirm-card">
        <p>Save the current score (${tp} TP) to the leaderboard?</p>
        <div class="finish-confirm-actions">
          <button class="primary-launch-btn" id="btn-finish-save">Save</button>
          <button class="seg-btn" id="btn-finish-cancel">Cancel</button>
        </div>
      </div>
    </div>`;
  }

  private renderEndModal(): string {
    const tp = this.liveSave?.entry.score ?? Math.round(this.sim.scoreBreakdown.totalScore);
    const medal = computeModeMedal(tp, this.sim.mode);
    const mine = this.liveSave
      ? this.liveEntries.find((entry) => entry.id === this.liveSave?.entry.id)
      : undefined;
    const rankText = this.liveSave
      ? `🏆 #${mine?.rank ?? this.liveSave.rank} / ${this.liveTotal || this.liveSave.total}`
      : "🏆 Waiting for the leaderboard";
    return `<div class="modal-backdrop hud-interactive" id="end-modal-backdrop">
      <div class="modal-card end-modal-card">
        <div class="end-hero">
          <h3>Game Over & Live Leaderboard</h3>
          <div class="end-hero-stats">
            <strong>${this.escapeHtml(this.sim.universityName)}</strong>
            <strong>${tp.toLocaleString("en-US")} TP</strong>
            <span>${medal.emoji} ${this.escapeHtml(medal.label)} · Age ${this.sim.state.level}</span>
            <span>${this.escapeHtml(rankText)}</span>
          </div>
        </div>
        ${this.renderLiveFilterPills()}
        <div class="leaderboard-list end-board">${this.renderLiveRows()}</div>
        <div class="end-bottom-bar">
          <button class="primary-launch-btn" id="btn-end-new">🔄 New Game</button>
          <button class="seg-btn" id="btn-end-tour">👁️ Tour the campus</button>
        </div>
      </div>
    </div>`;
  }

  private bindLiveRunUi(): void {
    this.root.querySelectorAll(".finish-run-btn").forEach((button) => {
      button.addEventListener("click", () => {
        if (this.startModalOpen || this.sim.sessionOrigin === "champion" || this.sim.sessionOrigin === "shared") return;
        if (this.liveSave) {
          this.endModalOpen = true;
          void this.refreshLiveBoard();
          this.render();
          return;
        }
        this.finishConfirmOpen = true;
        this.render();
      });
    });
    this.root.querySelector("#btn-finish-cancel")?.addEventListener("click", () => {
      this.finishConfirmOpen = false;
      this.render();
    });
    this.root.querySelector("#btn-finish-save")?.addEventListener("click", () => {
      this.finishConfirmOpen = false;
      void this.finishAndSaveRun();
    });
    this.root.querySelectorAll("[data-live-filter]").forEach((el) => {
      el.addEventListener("click", () => {
        this.liveFilter = ((el as HTMLElement).dataset.liveFilter as LiveFilter) || "all";
        void this.refreshLiveBoard();
        this.render();
      });
    });
    this.root.querySelector("#btn-end-new")?.addEventListener("click", () => this.openFreshStartScreen());
    this.root.querySelector("#btn-end-tour")?.addEventListener("click", () => {
      this.endModalOpen = false;
      this.render();
    });
  }

  private async finishAndSaveRun(): Promise<void> {
    if (this.liveSaveBusy) return;
    if (this.sim.sessionOrigin === "champion" || this.sim.sessionOrigin === "shared") {
      this.showToast("⚠️ A preview campus cannot be saved to the leaderboard.", "warn");
      return;
    }
    this.liveSaveBusy = true;
    this.endModalOpen = true;
    this.sprintModalOpen = false;
    this.render();
    try {
      if (!this.liveRunId) {
        const session = await issueRunSession();
        this.liveRunId = session.run_id;
      }
      const mode = this.currentLiveMode();
      const k = this.sim.state.kpis;
      const payload = {
        run_id: this.liveRunId,
        player_name: this.sim.universityName.slice(0, 24) || "Campus",
        university_name: this.sim.universityName,
        score: Math.round(this.sim.scoreBreakdown.totalScore),
        mode,
        term: Math.max(1, Math.min(200, Math.round(this.sim.state.tick))),
        building_count: Math.max(0, Math.min(200, this.sim.buildings.length)),
        kpi: {
          MS: Math.round(k.MS),
          AI: Math.round(k.AI),
          AK: Math.round(k.AK),
          AC: Math.round(k.AC),
          OM: Math.round(k.OM),
          PM: Math.round(k.PM),
        },
        replayBundle: mode === "sprint" || this.sim.mode === "years4" ? this.sim.exportReplayBundle() : undefined,
      };
      let saved: LiveSaveResult | null = null;
      for (let attempt = 0; attempt < 8; attempt++) {
        try {
          saved = await submitLiveScore(payload);
          break;
        } catch (err) {
          const status = (err as { status?: number }).status;
          if (status !== 425 || attempt === 7) throw err;
          await new Promise((resolve) => window.setTimeout(resolve, 1500));
        }
      }
      if (!saved) throw new Error("save");
      this.liveSave = saved;
      this.liveFilter = "all";
      await this.refreshLiveBoard();
      this.sound.playRankUp();
    } catch (err) {
      const message = err instanceof Error && err.message && err.message !== "save"
        ? err.message
        : "The score could not be saved. Check the connection and try again.";
      this.liveBoardError = message;
      this.showToast(`⚠️ ${message}`, "warn");
    } finally {
      this.liveSaveBusy = false;
      this.render();
    }
  }

}
