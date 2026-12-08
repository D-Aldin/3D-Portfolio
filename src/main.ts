import "./styles/global.scss";
import "./intro-animation/HTMLTamplate";
import { scene } from "./core/scene";
import { camera } from "./core/camera";
import { renderer } from "./core/renderer";
import { introAnimationHTML } from "./intro-animation/HTMLTamplate";

function init() {
  startIntroAnimation();
}

function startIntroAnimation() {
  const introContainer = document.getElementById("intro-animation");
  if (introContainer) introContainer.innerHTML += introAnimationHTML();
}

init();
