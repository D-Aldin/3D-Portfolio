import * as THREE from "three";
import { Camera } from "./camera";

export class Experience {
  camera: Camera;

  constructor(canvas: HTMLCanvasElement) {
    this.camera = new Camera();
  }
}
