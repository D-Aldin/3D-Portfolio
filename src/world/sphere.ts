import * as THREE from "three";

export class Sphere {
  sphereModel: THREE.Mesh<THREE.SphereGeometry, THREE.MeshPhysicalMaterial, THREE.Object3DEventMap> | null = null;
  constructor() {}

  createSphere(radius: number, widthSeg: number, heightSeg: number): THREE.Mesh {
    const geo = new THREE.SphereGeometry(radius, widthSeg, heightSeg);
    const mat = new THREE.MeshPhysicalMaterial({
      color: 0xffea00,
      transmission: 1,
      opacity: 1,
      transparent: true,
      metalness: 0.5,
      roughness: 0.05,
      ior: 2.3,
      //   thickness: 0.5,
      envMapIntensity: 1.2,
    });

    this.sphereModel = new THREE.Mesh(geo, mat);

    return this.sphereModel;
  }
}
