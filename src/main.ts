import "./style.css";
import { SoundEngine } from "./audio/SoundEngine";
import { SimulationEngine } from "./sim/SimulationEngine";
import { CampusScene } from "./scene/CampusScene";
import { HudController } from "./ui/HudController";

async function bootstrap(): Promise<void> {
  const canvasHost = document.getElementById("canvas-host");
  const hudRoot = document.getElementById("hud-root");
  if (!canvasHost || !hudRoot) return;

  const sound = new SoundEngine();
  sound.attachUnlockListeners();

  const sim = new SimulationEngine();
  const hash = window.location.hash;
  const sharedVisit = hash.startsWith("#c=") || hash.startsWith("#s=");
  const loaded = sharedVisit ? await sim.loadFromUrlOrStorage() : false;

  const scene = new CampusScene(canvasHost, sim);
  const hud = new HudController(hudRoot, sim, scene, sound, sharedVisit ? !loaded : true);
  if (sharedVisit && loaded && hash.startsWith("#s=") && sim.loadedPlayStyle) hud.applySharedPlayStyle(sim.loadedPlayStyle);

  window.addEventListener("hashchange", () => {
    void sim.loadFromUrlOrStorage().then((ok) => {
      if (ok) {
        scene.syncBuildings();
        scene.syncScenarioVisuals();
        scene.applySeasonPalette(sim.getSeason());
        hud.render();
      }
    });
  });

  window.addEventListener("pagehide", () => {
    sim.saveToLocalStorage();
  });

  if (import.meta.env.DEV) {
    (window as unknown as Record<string, unknown>).__HU_APP__ = { sim, scene, hud, sound };
  }
}

void bootstrap();
