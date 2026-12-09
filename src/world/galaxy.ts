import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/Addons.js";

export class Galaxy {
  loader: GLTFLoader;
  path: string;
  galaxy: THREE.Group<THREE.Object3DEventMap> | null = null;

  constructor(path: string) {
    this.path = path;
    this.loader = new GLTFLoader();
  }

  async loadModel() {
    const gltfModel = await this.loader.loadAsync(this.path);
    this.galaxy = gltfModel.scene;
    this.galaxy.updateMatrixWorld(true);
    return this.galaxy;
  }
}
