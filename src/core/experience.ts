import * as THREE from "three";
import { Camera } from "./camera";
import { Renderer } from "./renderer";

export class Experience {
  scene: THREE.Scene;
  camera: Camera;
  renderer: Renderer;

  constructor(canvas: HTMLCanvasElement) {
    this.scene = new THREE.Scene();
    this.camera = new Camera();
    this.renderer = new Renderer(canvas);
  }

  update() {
    this.renderer.update(this.scene, this.camera.instance);
  }
}
