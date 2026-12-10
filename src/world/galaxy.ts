import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/Addons.js";
import { loadingManager } from "../loaders/loading-manager";

export class Galaxy extends THREE.Group {
  loader: GLTFLoader;
  path: string;
  galaxy: THREE.Group<THREE.Object3DEventMap> | null = null;

  constructor(path: string) {
    super();
    this.path = path;
    this.loader = new GLTFLoader(loadingManager);
    // this.loadGalaxyModel();
  }

  async loadGalaxyModel() {
    try {
      const model = await this.loader.loadAsync(this.path);
      this.galaxy = model.scene;
      this.galaxy.updateMatrixWorld(true);
      this.add(this.galaxy);
    } catch (error) {
      console.error(`Failed to load galaxy model from ${this.path}:`, error);
      return undefined;
    }
  }
}
