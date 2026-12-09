import * as THREE from "three";
import "./styles/global.scss";
import "./intro-animation/HTMLTamplate";
import { scene } from "./core/scene";
import { Experience } from "./core/experience";
import { renderer } from "./core/renderer";
import { introAnimationHTML } from "./intro-animation/HTMLTamplate";

const canvas = document.querySelector("#canvas") as HTMLCanvasElement;

const experience = new Experience(canvas);

function init() {
  startIntroAnimation();
}

function startIntroAnimation() {
  const introContainer = document.getElementById("intro-animation");
  if (introContainer) introContainer.innerHTML += introAnimationHTML();
}

init();
