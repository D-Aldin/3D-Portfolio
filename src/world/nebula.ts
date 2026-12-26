import * as THREE from "three";

export class Nebula {
  path: string;
  clouds: THREE.Mesh[];
  palette = [0x6a2cbf, 0x2456c7, 0xc73a7a, 0x1f8fa8, 0xd9731a];
  opc: number;

  constructor(path: string) {
    this.path = path;
    this.clouds = [];
    this.opc = 0.009;
  }

  async createNebula(): Promise<THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>> {
    const texture = await new THREE.TextureLoader().load(this.path, (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
    });

    const material = new THREE.MeshBasicMaterial({
      map: texture,
      color: 0xa9cedb,
      transparent: true,
      opacity: this.opc,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const cloud = new THREE.Mesh(new THREE.PlaneGeometry(6, 8), material);
    cloud.position.set(0.2, -1, -0.2);
    cloud.rotation.set(0.1, -0.1, Math.random() * Math.PI * 2);

    return cloud;
  }
}
