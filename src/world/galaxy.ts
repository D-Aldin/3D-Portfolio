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
}
