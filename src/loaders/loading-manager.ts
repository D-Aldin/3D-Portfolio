import * as THREE from "three";

const promptElement = document.querySelector(".prompt");
const bootSequence = ["[SYS] Initializing Deep Space protocols...", "[VITE] Compiling TypeScript payload...", "[WEBGL] Generating canvas context...", "[3D] Parsing milky.glb geometry...", "[SHADER] Injecting custom particle shaders...", "[POST] Configuring UnrealBloomPass...", "[GSAP] Calibrating camera trajectories..."];
let isSceneReady = false;
let isCameraReady = false;

export const loadingManager = new THREE.LoadingManager();

loadingManager.onStart = function (url, item, total) {
  if (promptElement) promptElement.innerHTML = bootSequence[0];
};

loadingManager.onProgress = function (url: string, loaded, total) {
  const progressCounter = document.getElementById("percentageCounter");
  const introWrapperElement = document.querySelector<HTMLElement>(".intro-wrapper");
  const progress = (loaded / total) * 100;
  if (progressCounter && introWrapperElement) counterSimulation(progress, progressCounter, introWrapperElement);
};

function counterSimulation(progress: number, progressHTMLElement: HTMLElement, introHTMLElement: HTMLElement) {
  let counter = 0;
  const intervalId = setInterval(() => {
    counter += 1;
    progressHTMLElement.innerHTML = String(counter);
    if (counter >= 93) {
      clearInterval(intervalId);
      if (progress === 100) {
        counter = 100;
        progressHTMLElement.innerHTML = String(counter);
        setTimeout(() => {
          introHTMLElement?.classList.add("exit-intro");
          introHTMLElement.addEventListener("animationend", () => {
            introHTMLElement.style.display = "none";
          });
        }, 100);

        console.log(isCameraReady);
        console.log(isSceneReady);
      }
    }
  }, 30);
}
