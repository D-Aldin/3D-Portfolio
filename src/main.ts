import * as THREE from "three";
import "./styles/global.scss";
import "./intro-animation/HTMLTamplate";
import { Experience } from "./core/experience";
import { introAnimationHTML } from "./intro-animation/HTMLTamplate";

const canvas = document.querySelector("#bg") as HTMLCanvasElement;

console.log(canvas);

if (canvas) {
  const experience = new Experience(canvas);
}

function init() {
  startIntroAnimation();
}

function startIntroAnimation() {
  const introContainer = document.getElementById("intro-animation");
  if (introContainer) introContainer.innerHTML += introAnimationHTML();
}

init();
