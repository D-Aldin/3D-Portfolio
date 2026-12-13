import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/Addons.js";
import { gsap } from "gsap/gsap-core";
import type { Camera } from "./camera";

export class Controls {
  orbitControl: OrbitControls;
  camera: Camera;
  isAnimating = false;
  currentPosition = "hero";
  isIntroActive = true;

  constructor(camera: Camera, rendererDomElement: HTMLCanvasElement) {
    this.camera = camera;
    this.orbitControl = new OrbitControls(camera, rendererDomElement);
    this.orbitControl.enableZoom = false;
    this.orbitControl.zoomSpeed = 1.2;
  }

  setIntroActive(active: boolean): void {
    this.isIntroActive = active;
  }

  windowEventListener() {
    window.addEventListener("wheel", (event) => {
      if (this.isAnimating || this.isIntroActive) return;
      this.isAnimating = true;

      const heroPos = {
        cam: { x: 0, y: 2, z: 1 },
        tar: { x: 0, y: 0, z: 0 },
      };
      const aboutMePos = {
        cam: { x: 1, y: 0.9, z: 1.7 },
        tar: { x: 0, y: 0, z: 0 },
      };
      const skillsPos = {
        cam: { x: 2, y: -0.9, z: 3 },
        tar: { x: 2, y: 0.2, z: 1 },
      };

      let newCameraPos = { x: 0.7, y: 0.5, z: 1.7 };
      let newTargetPos = { x: 0.7, y: 0, z: -0.2 };

      switch (this.currentPosition) {
        case "hero":
          if (event.deltaY > 0) {
            newCameraPos = aboutMePos.cam;
            newTargetPos = aboutMePos.tar;
            this.currentPosition = "aboutMe";
          } else {
            this.isAnimating = false;
            return;
          }
          break;

        case "aboutMe":
          if (event.deltaY > 0) {
            newCameraPos = skillsPos.cam;
            newTargetPos = skillsPos.tar;
            this.currentPosition = "skills";
          } else if (event.deltaY < 0) {
            newCameraPos = heroPos.cam;
            newTargetPos = heroPos.tar;
            this.currentPosition = "hero";
          } else {
            this.isAnimating = false;
            return;
          }
          break;

        case "skills":
          if (event.deltaY < 0) {
            newCameraPos = aboutMePos.cam;
            newTargetPos = aboutMePos.tar;
            this.currentPosition = "aboutMe";
          } else {
            this.isAnimating = false;
            return;
          }
          break;

        default:
          this.isAnimating = false;
          return;
      }

      gsap.to(this.camera.position, {
        x: newCameraPos.x,
        y: newCameraPos.y,
        z: newCameraPos.z,
        duration: 2.5,
        ease: "power2.inOut",
        onUpdate: () => {
          this.orbitControl.update();
        },
      });

      gsap.to(this.orbitControl.target, {
        x: newTargetPos.x,
        y: newTargetPos.y,
        z: newTargetPos.z,
        duration: 2.5,
        ease: "power2.inOut",
        onComplete: () => {
          this.isAnimating = false;
        },
      });
    });
  }
}
