import { GUI } from "lil-gui";
import { Camera } from "../core/camera";
import type { Galaxy } from "../world/galaxy";

export class GUIControls extends Camera {
  gui: GUI;
  camera: Camera;
  galaxy: Galaxy;

  constructor(camera: Camera, galaxy: Galaxy) {
    super();
    this.camera = camera;
    this.galaxy = galaxy;
    this.gui = new GUI();

    this.cameraControls();
    this.galaxyControls();
    this.gui.add(
      {
        trackPosition: () => {
          console.log(this.camera.position);
          console.log(this.galaxy.position);
        },
      },
      "trackPosition",
    );
  }

  cameraControls() {
    const cameraFolder = this.gui.addFolder("Camera");
    cameraFolder.add(this.camera.position, "x", -20, 20);
    cameraFolder.add(this.camera.position, "y", -20, 20);
    cameraFolder.add(this.camera.position, "z", -20, 20);
  }

  galaxyControls() {
    const galaxyFolder = this.gui.addFolder("Galaxy");
    galaxyFolder.add(this.galaxy.position, "x", -20, 20);
    galaxyFolder.add(this.galaxy.position, "y", -20, 20);
    galaxyFolder.add(this.galaxy.position, "z", -20, 20);
  }

  getPosition() {
    return () => {
      console.log(this.camera.position);
    };
  }
}
