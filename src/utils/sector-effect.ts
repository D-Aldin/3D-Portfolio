import { EffectComposer } from "three/examples/jsm/Addons.js";

const sec1 = document.getElementById("sectorOne")?.lastElementChild;
const sec2 = document.getElementById("sectorTwo")?.lastElementChild;
const sec3 = document.getElementById("sectorThree")?.lastElementChild;
const sec4 = document.getElementById("sectorFour")?.lastElementChild;

const dotOne = document.getElementById("dotOne");
const dotTwo = document.getElementById("dotTwo");

export function manageSectorEffect(currentPosition: string) {
  console.log(currentPosition);

  switch (currentPosition) {
    case "landingPage":
      removeDotAnimation(dotOne, "dot-down");
      removeBall(sec2, "sector-active", false);
      addDotAnimation(dotOne, "dot-up");
      addBall(sec1, "sector-active", true);
      setSectionCounter("01");

      break;
    case "aboutMe":
      removeDotAnimation(dotOne, "dot-up");
      removeBall(sec1, "sector-active", false);
      addDotAnimation(dotOne, "dot-down");
      addBall(sec2, "sector-active", true);
      setSectionCounter("02");

      break;

    default:
      break;
  }
}

function addBall(element: Element | null | undefined, effect: string, timer: boolean) {
  if (element) {
    if (timer === true) {
      setTimeout(() => {
        element.classList.add(effect);
      }, 1000);
    } else {
      element.classList.add(effect);
    }
  }
}

function removeBall(element: Element | null | undefined, effect: string, timer: boolean) {
  if (element) {
    if (timer === true) {
      setTimeout(() => {
        element.classList.remove(effect);
      }, 1000);
    } else {
      element.classList.remove(effect);
    }
  }
}

function addDotAnimation(element: Element | null | undefined, effect: string) {
  if (element) {
    element.classList.add(effect);
  }
}

function removeDotAnimation(element: Element | null | undefined, effect: string) {
  if (element) {
    element.classList.remove(effect);
  }
}

function setSectionCounter(number: string) {
  const currentSection = document.querySelector(".current");
  if (currentSection) {
    currentSection.innerHTML = number;
  }
}
