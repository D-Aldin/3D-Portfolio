let coordinateN = document.getElementById("coordinateN")?.childNodes[0];
let coordinateE = document.getElementById("coordinateE")?.childNodes[0];

interface NewCoordinates {
  n: number;
  e: number;
}

const STEPS = 0.01;
const COORDINATES = {
  landingPage: {
    n: 38.4501,
    e: 45.5432,
  },

  aboutMe: {
    n: 38.8312,
    e: 45.6371,
  },

  skills: {
    n: 38.9121,
    e: 45.7978,
  },
};

export function manageCoordinates(currentPosition: string) {
  if (coordinateN && coordinateE)
    switch (currentPosition) {
      case "landingPage":
        counter(COORDINATES.landingPage);
        break;
      case "aboutMe":
        counter(COORDINATES.aboutMe);
        break;
      case "skills":
        counter(COORDINATES.skills);
        break;

      default:
        break;
    }
}

function counter(finalCoordinates: NewCoordinates) {
  if (coordinateN && coordinateE) {
    let currentN = Number(coordinateN.textContent);
    let currentE = Number(coordinateE.textContent);

    console.log(coordinateN);
    console.log(coordinateE);

    if (finalCoordinates.n > currentN && finalCoordinates.e > currentE) {
      let incInterval = setInterval(() => {
        const n = Math.min((currentN += STEPS), finalCoordinates.n);
        const e = Math.min((currentE += STEPS), finalCoordinates.e);
        coordinateN.textContent = String(n.toFixed(4));
        coordinateE.textContent = String(e.toFixed(4));

        if (currentN >= finalCoordinates.n && currentE >= finalCoordinates.e) {
          clearInterval(incInterval);
          console.log("incInterval cleared");
        }
      }, 32);
    }

    if (finalCoordinates.n < currentN && finalCoordinates.e < currentE) {
      let decInterval = setInterval(() => {
        const n = Math.max((currentN -= STEPS), finalCoordinates.n);
        const e = Math.max((currentE -= STEPS), finalCoordinates.e);
        coordinateN.textContent = String(n.toFixed(4));
        coordinateE.textContent = String(e.toFixed(4));

        if (currentN <= finalCoordinates.n && currentE <= finalCoordinates.e) {
          clearInterval(decInterval);
          console.log("decInterval cleared");
        }
      }, 32);
    }
  }
}
