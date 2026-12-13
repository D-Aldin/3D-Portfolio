import * as THREE from "three";
import { introAnimationHTML } from "../intro-animation/HTMLTamplate";

const promptElement = document.querySelector(".prompt");
const bootSequence = ["[SYS] Initializing Deep Space protocols...", "[VITE] Compiling TypeScript payload...", "[WEBGL] Generating canvas context...", "[3D] Parsing milky.glb geometry...", "[SHADER] Injecting custom particle shaders...", "[POST] Configuring UnrealBloomPass...", "[GSAP] Calibrating camera trajectories..."];
let loadingEnd = true;

let resolveIntro: (value: boolean) => void;
export const loadingManager = new THREE.LoadingManager();
export const loadingFinished = new Promise<boolean>((res) => {
  resolveIntro = res;
});

loadingManager.onStart = function (url, item, total) {
  if (promptElement) promptElement.innerHTML = bootSequence[0];
};

loadingManager.onProgress = function (url: string, loaded, total) {
  const progressCounter = document.getElementById("percentageCounter");
  const introWrapperElement = document.querySelector<HTMLDivElement>(".intro-wrapper");
  const toExploreElement = document.querySelector<HTMLDivElement>(".to-explore");
  const progress = (loaded / total) * 100;
  if (progressCounter && introWrapperElement && toExploreElement) counterSimulation(progress, progressCounter, introWrapperElement, toExploreElement);
};

function counterSimulation(progress: number, progressHTMLElement: HTMLElement, introHTMLElement: HTMLElement, toExplore: HTMLElement) {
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
          toExplore.classList.add("to-explore-anim");
          introHTMLElement.addEventListener(
            "animationend",
            () => {
              loadingEnd = false;
              resolveIntro(loadingEnd);
            },
            { once: true },
          );
        }, 400);
      }
    }
  }, 20);
}
