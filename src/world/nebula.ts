import * as THREE from "three";

export class Nebula {
  path: string;
  clouds: THREE.Mesh[];
  palette = [0x6a2cbf, 0x2456c7, 0xc73a7a, 0x1f8fa8, 0xd9731a];

  constructor(path: string) {
    this.path = path;
    this.clouds = [];
  }

  createNebula(): THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap> {
    const texture = new THREE.TextureLoader().load(this.path, (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
    });

    const x = THREE.MathUtils.randFloatSpread(800);
    const band = Math.min(
      this.palette.length - 1,
      Math.floor(((x + 400) / 800) * this.palette.length),
    );
    const material = new THREE.MeshBasicMaterial({
      map: texture,
      color: this.palette[band],
      transparent: true,
      opacity: 0.12,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const cloud = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), material);
    cloud.position.set(x, 500, THREE.MathUtils.randFloat(-450, 0));
    cloud.rotation.set(1.16, -0.12, Math.random() * Math.PI * 2);

    return cloud;
  }
}
