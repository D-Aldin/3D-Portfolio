import * as THREE from "three";
import { instance } from "three/tsl";

export class Renderer {
  instance: THREE.WebGLRenderer;

  constructor(canvas: HTMLCanvasElement) {
    this.instance = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
    });
  }

  update(scene: THREE.Scene, camera: THREE.Camera) {
    this.instance.render(scene, camera);
  }
}
