import * as THREE from "three";

export class Renderer {
  renderer: THREE.WebGLRenderer;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
    });

    this.resize();
  }

  resize() {
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  }

  update(scene: THREE.Scene, camera: THREE.Camera) {
    this.renderer.render(scene, camera);
    console.log("Rendering");
  }

  startAnimation(callback: () => void) {
    this.renderer.setAnimationLoop(callback);
  }
}
