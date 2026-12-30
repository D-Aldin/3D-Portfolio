import { EffectComposer } from "three/examples/jsm/Addons.js";

const sec1 = document.getElementById("sectorOne")?.lastElementChild;
const sec2 = document.getElementById("sectorTwo")?.lastElementChild;
const sec3 = document.getElementById("sectorThree")?.lastElementChild;
const sec4 = document.getElementById("sectorFour")?.lastElementChild;

const dotOne = document.getElementById("dotOne");
const dotTwo = document.getElementById("dotTwo");
const dotThree = document.getElementById("dotThree");

let previousPosition = "landingPage";

export function manageSectorEffect(newPosition: string) {
  switch (newPosition) {
    case "landingPage":
      manageAnimation(previousPosition, newPosition);
      setSectionCounter("01");
      break;
    case "aboutMe":
      manageAnimation(previousPosition, newPosition);
      setSectionCounter("02");
      break;
    case "skills":
      manageAnimation(previousPosition, newPosition);
      setSectionCounter("03");
      break;
    case "portfolio":
      manageAnimation(previousPosition, newPosition);
      setSectionCounter("04");
      break;
    default:
      break;
  }

  previousPosition = newPosition;

  manageAnimation(previousPosition, newPosition);
}

function manageAnimation(previousPosition: string, newPosition: string) {
  //landingPage => about
  if (previousPosition === "landingPage" && newPosition === "aboutMe") {
    removeBall(sec1, "sector-active", false);
    addDotAnimation(dotOne, "dot-down");
    addBall(sec2, "sector-active", true);
  }
  //about => landingPage (back)
  if (previousPosition === "landingPage" && newPosition === "landingPage") {
    removeBall(sec2, "sector-active", false);
    addDotAnimation(dotOne, "dot-up");
    addBall(sec1, "sector-active", true);
  }
  // about => skills
  if (previousPosition === "aboutMe" && newPosition === "skills") {
    removeBall(sec2, "sector-active", false);
    addDotAnimation(dotTwo, "dot-down");
    addBall(sec3, "sector-active", true);
  }
  // skills => about (back)
  if (previousPosition === "skills" && newPosition === "aboutMe") {
    removeBall(sec3, "sector-active", false);
    addDotAnimation(dotTwo, "dot-up");
    addBall(sec2, "sector-active", true);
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
    setTimeout(() => {
      element.classList.remove(effect);
    }, 800);
  }
}

function setSectionCounter(number: string) {
  const currentSection = document.querySelector(".current");
  if (currentSection) {
    currentSection.innerHTML = number;
  }
}
