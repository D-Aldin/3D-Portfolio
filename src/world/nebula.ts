import * as THREE from "three";
import { Controls } from "../core/controls";
import { call } from "three/tsl";
import { gsap } from "gsap/gsap-core";

export class Nebula {
  path: string;
  clouds: THREE.Mesh[];
  palette = [0x6a2cbf, 0x2456c7, 0xc73a7a, 0x1f8fa8, 0xd9731a];
  controls: Controls;
  material: THREE.MeshBasicMaterial | null;

  constructor(path: string, controls: Controls) {
    this.path = path;
    this.clouds = [];

    this.controls = controls;
    this.material = null;

    // this.controls.onPositionChange(() => this.nebulaOpacity());
  }

  async createNebula(): Promise<THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>> {
    const texture = await new THREE.TextureLoader().load(this.path, (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
    });

    this.material = new THREE.MeshBasicMaterial({
      map: texture,
      color: 0xa9cedb,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const cloud = new THREE.Mesh(new THREE.PlaneGeometry(6, 8), this.material);
    cloud.position.set(0.2, -1, -0.2);
    cloud.rotation.set(0.1, -0.1, Math.random() * Math.PI * 2);

    return cloud;
  }

  nebulaOpacity() {
    const position = this.controls.currentPosition;
    if (this.material)
      switch (position) {
        case "landingPage":
          this.animateOpacity(0);
          break;
        case "aboutMe":
          this.animateOpacity(0.04);
          break;
        case "skills":
          this.animateOpacity(0.006);
          break;

        default:
          break;
      }
  }

  animateOpacity(newOpacity: number) {
    if (!this.material) return;

    gsap.to(this.material, {
      opacity: newOpacity,
      duration: 2.5,
      ease: "power2.inOut",
      overwrite: "auto",
    });
  }
}
