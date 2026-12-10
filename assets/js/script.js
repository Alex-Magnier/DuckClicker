const spanPoints = document.querySelector("span.points");
const spanPower = document.querySelector("span.power-value");
const pPrice = document.querySelector("p.price");
const image = document.querySelector("img");
const button = document.querySelector("button");

let points = 0;
let clickPower = 1;
let levelUpNumber = 0;
let priceUpgrade = 10;
button.textContent = `Augmenter la puissance : ${priceUpgrade}`;

function clickDuck() {
  points += clickPower;
  spanPoints.textContent = points;
  toggleButton();
}

function levelUp() {
  if (points >= priceUpgrade) {
    points -= priceUpgrade;
    levelUpNumber += 1;
    clickPower = Math.floor(3 + levelUpNumber ** 1.05 + 1);
    priceUpgrade = Math.floor(10 + levelUpNumber ** 4 + 1);

    spanPoints.textContent = points;
    spanPower.textContent = levelUpNumber;
    button.textContent = `Augmenter la puissance : ${priceUpgrade}`;
  } else {
    console.log("pas assez de points");
  }
}

function toggleButton() {
  if (points < priceUpgrade) {
    button.disabled = true;
  } else {
    button.disabled = false;
  }
}

image.addEventListener("click", (event) => {
  clickDuck();
});

button.addEventListener("click", (event) => {
  levelUp();
});
