import * as THREE from "three";

const loadingManager = new THREE.LoadingManager();

loadingManager.onStart = function (url, item, total) {
  console.log(`Start Loading ${url}`);
};

loadingManager.onProgress = function (url, loaded, total) {
  console.log(`Loading ${url}`);
};

loadingManager.onLoad = function () {
  console.log("Just finished loading");
};

loadingManager.onError = function (url) {
  console.error("Something goes wrong");
};
