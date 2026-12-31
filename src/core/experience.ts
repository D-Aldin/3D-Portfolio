import * as THREE from "three";
import { Camera } from "./camera";
import { Renderer } from "./renderer";
import { Galaxy } from "../world/galaxy";
import { Controls } from "./controls";
import { Nebula } from "../world/nebula";
import { loadingFinished } from "../loaders/loading-manager";
import { GUIControls } from "../gui/gui-controls";

export class Experience {
  scene: THREE.Scene;
  camera: Camera;
  renderer: Renderer;
  controls: Controls;
  galaxy: Galaxy;
  nebula: Nebula;
  guiControls: GUIControls;

  constructor(canvas: HTMLCanvasElement) {
    const introWrapperElement = document.querySelector<HTMLDivElement>(".intro-wrapper");
    this.scene = new THREE.Scene();
    this.camera = new Camera();
    this.renderer = new Renderer(canvas, this.scene, this.camera);
    this.galaxy = new Galaxy("/models/milky.glb");
    this.controls = new Controls(this.camera, canvas);
    this.nebula = new Nebula("/texture/smoke.png", this.controls);
    this.guiControls = new GUIControls(this.camera, this.galaxy, this.controls);

    this.initGalaxy();
    this.initNebula();

    window.addEventListener("resize", () => {
      this.camera.resize();
      this.renderer.resize();
    });

    loadingFinished.then((loadingEnd: boolean) => {
      if (!loadingEnd && introWrapperElement) {
        window.addEventListener(
          "wheel",
          (event) => {
            if (event.deltaY > 0) {
              introWrapperElement.classList.add("exit-intro");
              setTimeout(() => {
                introWrapperElement.style.display = "none";
              }, 4000);

              this.controls.setIntroActive(false);
            }
          },
          { once: true },
        );
      }
    });

    this.controls.setIntersectionObserver();
    this.controls.onPositionChange(() => this.nebula.nebulaOpacity());

    this.renderer.startAnimation(() => {
      this.galaxy.galaxyRotation();
      this.update();
    });
  }

  async initGalaxy() {
    await this.galaxy.loadGalaxyModel();
    this.scene.add(this.galaxy);
  }

  async initNebula() {
    const nebulaModel = await this.nebula.createNebula();
    this.scene.add(nebulaModel);
  }

  update() {
    this.renderer.update();
  }
}
