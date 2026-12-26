import { GUI } from "lil-gui";
import { Camera } from "../core/camera";

export class GUIControls extends Camera {
  gui: GUI;

  constructor() {
    super();
    this.gui = new GUI();
    this.cameraControls();
  }

  cameraControls() {
    const cameraFolder = this.gui.addFolder("Cam");
    cameraFolder.add(this.position, "x", 0, 20);
    cameraFolder.add(this.position, "y", 0, 20);
    cameraFolder.add(this.position, "z", 0, 20);
  }
}
