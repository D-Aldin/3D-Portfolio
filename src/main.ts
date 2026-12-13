import * as THREE from "three";
import "./styles/global.scss";
import "./intro-animation/HTMLTamplate";
import { Experience } from "./core/experience";
import { introAnimationHTML } from "./intro-animation/HTMLTamplate";

const canvas = document.querySelector("#bg") as HTMLCanvasElement;
const progressCounter = document.getElementById("percentageCounter");

function init() {
  startIntroAnimation();

  if (canvas) {
    const experience = new Experience(canvas);
  }

  const soundBtn = document.querySelector<HTMLButtonElement>(".sound-btn");

  soundBtn?.addEventListener("click", () => {
    soundBtn.classList.toggle("playing");
  });
}

function startIntroAnimation() {
  const introContainer = document.getElementById("intro-animation");
  if (introContainer) introContainer.innerHTML += introAnimationHTML();
}

init();
