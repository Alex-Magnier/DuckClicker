const spanPoints = document.querySelector("span.points");
const spanPower = document.querySelector("span.power-value");
const pPrice = document.querySelector("p.price");
const image = document.querySelector(".duck img");
const button = document.querySelector("#upgrade-btn");

let points = 0;
let clickPower = 1;
let levelUpNumber = 0;
let priceUpgrade = 10;

spanPoints.textContent = points;
spanPower.textContent = clickPower;
button.textContent = `Augmenter la puissance : ${priceUpgrade}`;
toggleButton();

function clickDuck() {
  points += clickPower;
  spanPoints.textContent = points;
  toggleButton();
}

function levelUp() {
  if (points >= priceUpgrade) {
    points -= priceUpgrade;
    levelUpNumber += 1;
    clickPower = 1 + levelUpNumber;
    priceUpgrade = Math.floor(15 + levelUpNumber ** 2.15 * 4);

    spanPoints.textContent = points;
    spanPower.textContent = clickPower;
    button.textContent = `Augmenter la puissance : ${priceUpgrade}`;
    toggleButton();
  } else {
    console.log("pas assez de points");
  }
}

function toggleButton() {
  if (points < priceUpgrade) {
    button.disabled = true;
    button.classList.remove("active");
    button.classList.add("inactive");
  } else {
    button.disabled = false;
    button.classList.remove("inactive");
    button.classList.add("active");
  }
}

image.addEventListener("click", (event) => {
  clickDuck();
});

button.addEventListener("click", (event) => {
  levelUp();
});

// Affiche +1 a un endroit random sur l'ecran
const oneMore = document.querySelector("#one-more");

function placerAleatoirement() {
  const maxX = window.innerWidth - oneMore.offsetWidth;
  const maxY = window.innerHeight - oneMore.offsetHeight;

  const x = Math.max(0, Math.floor(Math.random() * maxX));
  const y = Math.max(0, Math.floor(Math.random() * maxY));

  oneMore.style.left = `${x}px`;
  oneMore.style.top = `${y}px`;
}

// Ajout de +1 aux points toutes les secondes
setInterval(() => {
  points++;
  spanPoints.textContent = points;
  toggleButton();
  placerAleatoirement();
}, 1000);

// Menu amélioration (Apparition)

const burgerBtn = document.getElementById("burgerBtn");
const panel = document.querySelector(".panel");
const burgerIcon = burgerBtn.querySelector("img");

burgerBtn.addEventListener("click", function () {
  panel.classList.toggle("hidden");

  if (!panel.classList.contains("hidden")) {
    burgerIcon.src = "./assets/img/btn-close.svg";
  } else {
    burgerIcon.src = "./assets/img/btn-open.svg";
  }
});

// Permet de faire les cliques et animations du menu amélioration et boutique
const upgradeSectionBtn = document.querySelector("#upgrade-section-btn");
const upgradeSection = document.querySelector(".upgrade-section");
const shopSectionBtn = document.querySelector("#shop-section-btn");
const shopSection = document.querySelector(".shop-section");

shopSectionBtn.addEventListener("click", () => {
  shopSection.classList.remove("hidden");
  upgradeSection.classList.add("hidden");
  shopSectionBtn.classList.add("active");
  upgradeSectionBtn.classList.remove("active");
});

upgradeSectionBtn.addEventListener("click", () => {
  upgradeSection.classList.remove("hidden");
  shopSection.classList.add("hidden");
  upgradeSectionBtn.classList.add("active");
  shopSectionBtn.classList.remove("active");
});
