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
    const galaxy = new Galaxy("/models/milky.glb");
    await galaxy.loadGalaxyModel();
    this.scene.add(galaxy);
  }

  update() {
    this.renderer.update(this.scene, this.camera.instance);
  }
}
