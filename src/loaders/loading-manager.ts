import * as THREE from "three";

const bootSequence = ["[SYS] Initializing Deep Space protocols...", "[VITE] Compiling TypeScript payload...", "[WEBGL] Generating canvas context...", "[3D] Parsing milky.glb geometry...", "[SHADER] Injecting custom particle shaders...", "[POST] Configuring UnrealBloomPass...", "[GSAP] Calibrating camera trajectories..."];

const promptElement = document.querySelector(".prompt");

export const loadingManager = new THREE.LoadingManager();

loadingManager.onStart = function (url, item, total) {
  if (promptElement) promptElement.innerHTML = bootSequence[0];
  console.log(`Start Loading ${url}`);
};

loadingManager.onProgress = function (url, loaded, total) {
  const progressCounter = document.getElementById("percentageCounter");
  const progress = (loaded / total) * 100;
  if (progressCounter) progressCounter.innerHTML = String(progress);
  console.log(`Loading ${url}`);
};

loadingManager.onLoad = function () {
  console.log("Just finished loading");
};

loadingManager.onError = function (url) {
  console.error("Something goes wrong");
};
