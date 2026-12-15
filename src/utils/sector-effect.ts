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
      addEffect(sec1, "glow-effect");
      removeEffect(sec2, "glow-effect");

      break;
    case "aboutMe":
      addEffect(sec2, "glow-effect");
      removeEffect(sec1, "glow-effect");
      addEffect(dotOne, "dot");

      break;

    default:
      break;
  }
}

function addEffect(element: Element | null | undefined, effect: string) {
  if (element) element.classList.add(effect);
}

function removeEffect(element: Element | null | undefined, effect: string) {
  if (element) element.classList.remove(effect, effect);
}
