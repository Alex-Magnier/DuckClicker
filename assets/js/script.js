const spanPoints = document.querySelector("span.points");
const spanPower = document.querySelector("span.power");
const pPrice = document.querySelector("p.price");
const image = document.querySelector("img");
const button = document.querySelector("button");

let points = 0;
let clickPower = 1;
let levelUpNumber = 0;
let priceUpgrade = 10;

function clickDuck() {
  points += clickPower;
  spanPoints.textContent = points;
}

function levelUp() {
  if (points >= priceUpgrade) {
    points -= priceUpgrade;
    spanPoints.textContent = points;
  } else {
    console.log("pas assez de points");
  }
}

function toggleButton() {}

image.addEventListener("click", (event) => {
  clickDuck();
});

button.addEventListener("click", (event) => {
  levelUp();
});
