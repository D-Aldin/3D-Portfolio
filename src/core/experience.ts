import * as THREE from "three";
import { Camera } from "./camera";
import { Renderer } from "./renderer";
import { Galaxy } from "../world/galaxy";
import { Controls } from "./controls";

export class Experience {
  scene: THREE.Scene;
  camera: Camera;
  renderer: Renderer;
  controls: Controls;

  constructor(canvas: HTMLCanvasElement) {
    this.scene = new THREE.Scene();
    this.camera = new Camera();
    this.renderer = new Renderer(canvas, this.scene, this.camera);
    this.controls = new Controls(this.camera, canvas);

    this.initGalaxy();

    this.scene.add(new THREE.AxesHelper(5));

    window.addEventListener("resize", () => {
      this.camera.resize();
      this.renderer.resize();
    });

    this.controls.windowEventListener();

    this.renderer.startAnimation(() => this.update());
  }

  async initGalaxy() {
    const galaxy = new Galaxy("/models/milky.glb");
    await galaxy.loadGalaxyModel();
    this.scene.add(galaxy);
  }

  update() {
    this.renderer.update();
  }
}
