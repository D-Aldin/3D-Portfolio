import "./styles/global.css";
import "./intro-animation/HTMLTamplate";
import { introAnimationHTML } from "./intro-animation/HTMLTamplate";

function init() {
  startIntroAnimation();
}

function startIntroAnimation() {
  const introContainer = document.getElementById("intro-animation");
  if (introContainer) introContainer.innerHTML += introAnimationHTML();
}

init();
