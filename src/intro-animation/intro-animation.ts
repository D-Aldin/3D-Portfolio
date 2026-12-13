import * as THREE from "three";

const counterElement = document.getElementById("percentageCounter");
let count = 20;
const target = 100;
const duration = 2000; // in milliseconds
const intervalTime = 20; // in milliseconds

const increment = target / (duration / intervalTime);

const timer = setInterval(() => {
  count += increment;
  if (count >= target) {
    count = target;
    clearInterval(timer);
  }
  if (counterElement) {
    counterElement.textContent = `${Math.floor(count)}%`;
  }

  const ring = document.getElementById("progressRing");

  ring?.setAttribute("stroke-dashoffset", String(target - count));
}, intervalTime);
