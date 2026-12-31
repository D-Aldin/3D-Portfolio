import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/Addons.js";
import { gsap } from "gsap/gsap-core";
import type { Camera } from "./camera";
import { manageSectorEffect } from "../utils/sector-effect";
import { manageCoordinates } from "../utils/coordinates";

export class Controls {
  cameraPositions = {
    landingPage: {
      camera: { x: 0, y: 2, z: 1 },
      target: { x: 0, y: 0, z: 0 },
    },
    aboutMe: {
      camera: { x: 1, y: 0.9, z: 1.7 },
      target: { x: 0, y: 0, z: 0 },
    },
    skills: {
      camera: { x: 1, y: 0.9, z: 1 },
      target: { x: -5, y: -3, z: 0.3 },
    },
  };
  orbitControl: OrbitControls;
  camera: Camera;
  isAnimating = false;
  currentPosition = "landingPage";
  newPosition: string = "";
  isIntroActive = true;
  listeners = new Set<() => void>();

  constructor(camera: Camera, rendererDomElement: HTMLCanvasElement) {
    this.camera = camera;
    this.orbitControl = new OrbitControls(camera, rendererDomElement);
    this.orbitControl.enableZoom = false;
    this.orbitControl.zoomSpeed = 1.2;
  }

  setIntroActive(active: boolean): void {
    this.isIntroActive = active;
  }

  setIntersectionObserver() {
    const container = document.querySelector(".web-ui");
    const sections = document.querySelectorAll(".web-ui > section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.75) {
            if (this.isIntroActive) return;
            this.isAnimating = true;

            let newCameraPos = { x: 0.7, y: 0.5, z: 1.7 };
            let newTargetPos = { x: 0.7, y: 0, z: -0.2 };

            switch (entry.target.id) {
              case "landingPage":
                newCameraPos = this.cameraPositions.landingPage.camera;
                newTargetPos = this.cameraPositions.landingPage.target;
                break;
              case "aboutMe":
                newCameraPos = this.cameraPositions.aboutMe.camera;
                newTargetPos = this.cameraPositions.aboutMe.target;
                break;
              case "skills": {
                newCameraPos = this.cameraPositions.skills.camera;
                newTargetPos = this.cameraPositions.skills.target;
                break;
              }
              default:
                break;
            }

            gsap.killTweensOf(this.camera.position);
            gsap.killTweensOf(this.orbitControl.target);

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
            console.log(gsap.timeline());

            manageSectorEffect(entry.target.id);
            manageCoordinates(entry.target.id);
            this.currentPosition = entry.target.id;
            this.runListener();
          }
        });
      },
      {
        root: container,
        rootMargin: "0px",
        threshold: 0.75,
      },
    );

    sections.forEach((section) => {
      observer.observe(section);
    });
  }

  onPositionChange(callback: any) {
    this.listeners.add(callback);
  }

  runListener() {
    this.listeners.forEach((fn) => {
      fn();
    });
  }
}
