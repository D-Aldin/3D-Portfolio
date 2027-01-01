import { GUI } from "lil-gui";
import { Camera } from "../core/camera";
import type { Galaxy } from "../world/galaxy";
import type { Controls } from "../core/controls";
import { Sphere } from "../world/sphere";

export class GUIControls extends Camera {
  gui: GUI;
  camera: Camera;
  galaxy: Galaxy;
  controls: Controls;
  sphere: Sphere;

  constructor(camera: Camera, galaxy: Galaxy, controls: Controls, sphere: Sphere) {
    super();
    this.camera = camera;
    this.galaxy = galaxy;
    this.controls = controls;
    this.sphere = sphere;
    this.gui = new GUI();

    this.cameraControls();
    this.galaxyControls();
    this.sphereControls();
    this.gui.add({ trackPosition: this.getValues() }, "trackPosition");
  }

  cameraControls() {
    const cameraFolder = this.gui.addFolder("Camera");
    cameraFolder.add(this.camera.position, "x", -20, 20).listen();
    cameraFolder.add(this.camera.position, "y", -20, 20).listen();
    cameraFolder.add(this.camera.position, "z", -20, 20).listen();
  }

  galaxyControls() {
    const galaxyFolder = this.gui.addFolder("Galaxy");
    galaxyFolder.add(this.galaxy.position, "x", -20, 20).listen();
    galaxyFolder.add(this.galaxy.position, "y", -20, 20).listen();
    galaxyFolder.add(this.galaxy.position, "z", -20, 20).listen();
  }

  sphereControls() {
    const sphereFolder = this.gui.addFolder("Sphere");
    const position = this.sphere.sphereModel?.position;
    if (position) {
      sphereFolder.add(position, "x", -20, 20);
      sphereFolder.add(position, "y", -20, 20);
      sphereFolder.add(position, "z", -20, 20);
    }
  }

  getPosition() {
    return () => {
      console.log(this.camera.position);
    };
  }

  getValues() {
    return () => {
      console.table({
        camera: this.camera.position.clone(),
        galaxy: this.galaxy.position.clone(),
        target: this.controls.orbitControl.target.clone(),
      });
    };
  }
}
