import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/Addons.js";
import { loadingManager } from "../loaders/loading-manager";
import { Clock } from "three";

export class Galaxy extends THREE.Group {
  loader: GLTFLoader;
  path: string;
  galaxy: THREE.Group<THREE.Object3DEventMap> | null = null;
  colorPalette = [new THREE.Color("#ffffff"), new THREE.Color("#dce9ff"), new THREE.Color("#94b8ff"), new THREE.Color("#ffe3a3"), new THREE.Color("#ffb38a")];
  uniforms = { uTime: { value: 0 } };
  clock = new THREE.Clock();

  constructor(path: string) {
    super();
    this.path = path;
    this.loader = new GLTFLoader(loadingManager);
  }

  async loadGalaxyModel() {
    const starTexture = this.createStarTexture();
    try {
      const model = await this.loader.loadAsync(this.path);
      this.galaxy = model.scene;
      this.galaxy.updateMatrixWorld(true);
      this.add(this.galaxy);
      this.addTextureToStars(this.galaxy, starTexture);
    } catch (error) {
      console.error(`Failed to load galaxy model from ${this.path}:`, error);
      return undefined;
    }
  }

  createStarTexture(): THREE.CanvasTexture {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d")!;
    const glow = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    canvas.width = 64;
    canvas.height = 64;
    glow.addColorStop(0.0, "rgba(255, 255, 255, 1)");
    glow.addColorStop(0.18, "rgba(255, 255, 255, 1)");
    glow.addColorStop(0.4, "rgba(255, 255, 255, 0.45)");
    glow.addColorStop(0.7, "rgba(255, 255, 255, 0.10)");
    glow.addColorStop(1.0, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 64, 64);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }

  addTextureToStars(galaxy: THREE.Group<THREE.Object3DEventMap>, texture: THREE.CanvasTexture) {
    galaxy.traverse((object) => {
      if (object instanceof THREE.Points) {
        const count = object.geometry.getAttribute("position").count;
        const colors = new Float32Array(count * 3);
        const sizes = new Float32Array(count);
        const rands = new Float32Array(count);

        object.material.size = 0.5;

        for (let i = 0; i < count; i++) {
          let color = this.colorPalette[0];
          const roll = Math.random();
          const sizeRoll = Math.random();

          if (roll < 0.05) {
            color = this.colorPalette[4];
          } else if (roll < 0.15) {
            color = this.colorPalette[3];
          } else if (roll < 0.35) {
            color = this.colorPalette[2];
          } else if (roll < 0.6) {
            color = this.colorPalette[1];
          }
          color.toArray(colors, i * 3);

          if (sizeRoll < 0.2) {
            sizes[i] = 1;
          } else if (sizeRoll < 0.95) {
            sizes[i] = 2.5;
          } else if (sizeRoll < 0.99) {
            sizes[i] = 5;
          } else {
            sizes[i] = 8;
          }

          rands[i] = Math.random();
        }
        object.geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
        object.geometry.setAttribute("starSize", new THREE.BufferAttribute(sizes, 1));
        object.geometry.setAttribute("aRand", new THREE.BufferAttribute(rands, 1));

        const materials = Array.isArray(object.material) ? object.material : [object.material];
        this.shader(materials, texture);
      }
    });
  }

  shader(materials: any, starTex: THREE.CanvasTexture<HTMLCanvasElement>) {
    for (const material of materials) {
      if (!(material instanceof THREE.PointsMaterial)) continue;
      material.vertexColors = true;
      material.transparent = true;
      material.opacity = 0.5;
      material.blending = THREE.AdditiveBlending;
      material.depthWrite = false;
      material.sizeAttenuation = false;
      material.map = starTex;
      material.transparent = true;

      material.onBeforeCompile = (shader) => {
        shader.uniforms.uTime = this.uniforms.uTime;
        shader.vertexShader =
          `
        uniform float uTime;
        attribute float starSize;
        attribute float aRand;
        ` +
          shader.vertexShader.replace(
            `gl_PointSize = size;`,
            `
          float shimmer = sin(uTime * 2.0 + aRand * 10.0) * 0.5 + 1.0;
          gl_PointSize = size * starSize * shimmer;
          `,
          );
      };
    }
  }

  galaxyRotation() {
    this.uniforms.uTime.value = this.clock.getElapsedTime();
    if (this.galaxy) this.galaxy.rotation.y += 0.001;
  }
}
