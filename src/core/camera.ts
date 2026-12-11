import * as THREE from "three";
import type { instance } from "three/tsl";

export class Camera extends THREE.PerspectiveCamera {
  constructor() {
    super(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    this.position.set(0, 0, -3);
    this.lookAt(0, 0, 0);
  }

  resize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const pixelRatio = Math.min(window.devicePixelRatio, 2);

    // this.renderer.setPixelRatio(pixelRatio);
    // this.renderer.setSize(width, height);

    // this.composer.setPixelRatio(pixelRatio);
    // this.composer.setSize(width, height);
  }
}
