import * as THREE from "three";
import { Camera } from "./camera";
import { Renderer } from "./renderer";
import { Galaxy } from "../world/galaxy";

export class Experience {
  scene: THREE.Scene;
  camera: Camera;
  renderer: Renderer;

  constructor(canvas: HTMLCanvasElement) {
    this.scene = new THREE.Scene();
    this.camera = new Camera();
    this.renderer = new Renderer(canvas);
    this.initGalaxy();
    this.renderer.startAnimation(() => this.update());
    this.scene.add(new THREE.AxesHelper(5));
  }

  async initGalaxy() {
    console.log("1. initGalaxy started");

    const galaxy = new Galaxy("/models/milky.glb");
    console.log("2. Galaxy instance created");

    await galaxy.loadGalaxyModel();
    console.log("3. Model loaded");

    this.scene.add(galaxy);
    console.log("4. Galaxy added to scene");
  }

  update() {
    this.renderer.update(this.scene, this.camera.instance);
  }
}
