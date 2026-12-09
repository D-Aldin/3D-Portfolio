import * as THREE from "three";
import type { instance } from "three/tsl";

export class Camera {
  instance: THREE.PerspectiveCamera;

  constructor() {
    this.instance = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    this.instance.position.set(0, 0, 30);
    this.instance.lookAt(0, 0, 0);
  }
}
