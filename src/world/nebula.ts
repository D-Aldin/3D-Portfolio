import * as THREE from "three";

export class Nebula {
  path: string;
  clouds: THREE.Mesh[];

  constructor(path: string) {
    this.path = path;
    this.clouds = [];
  }

  createNebula() {
    const palette = [0x6a2cbf, 0x2456c7, 0xc73a7a, 0x1f8fa8, 0xd9731a];
    new THREE.TextureLoader().load(this.path, (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      const cloudGeo = new THREE.PlaneGeometry(300, 300);

      for (let i = 0; i < 80; i++) {
        const x = THREE.MathUtils.randFloatSpread(800);
        const band = Math.floor(((x + 400) / 800) * palette.length);

        const material = new THREE.MeshBasicMaterial({
          map: texture,
          color: palette[band],
          transparent: true,
          opacity: 0.12,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });

        const cloud = new THREE.Mesh(cloudGeo, material);
        cloud.position.set(x, 500, THREE.MathUtils.randFloat(-450, 0));
        cloud.rotation.set(1.16, -0.12, Math.random() * Math.PI * 2);
      }
    });
  }
}
