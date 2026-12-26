import * as THREE from "three";
import { Camera } from "./camera";
import { Renderer } from "./renderer";
import { Galaxy } from "../world/galaxy";
import { Controls } from "./controls";
import { Nebula } from "../world/nebula";
import { loadingFinished } from "../loaders/loading-manager";
// import { GUIControls } from "../gui/gui-controls";

export class Experience {
  scene: THREE.Scene;
  camera: Camera;
  renderer: Renderer;
  controls: Controls;
  galaxy: Galaxy;
  nebula: Nebula;
  // gui: GUIControls;

  constructor(canvas: HTMLCanvasElement) {
    const introWrapperElement = document.querySelector<HTMLDivElement>(".intro-wrapper");
    this.scene = new THREE.Scene();
    this.camera = new Camera();
    this.renderer = new Renderer(canvas, this.scene, this.camera);
    this.galaxy = new Galaxy("/models/milky.glb");
    this.nebula = new Nebula("/texture/smoke.png");
    // this.gui = new GUIControls();
    this.initGalaxy();
    this.initNebula();
    // this.scene.add(new THREE.AxesHelper(5));
    this.controls = new Controls(this.camera, canvas);
    console.log(this.controls.currentPosition);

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
