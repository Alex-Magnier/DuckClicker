const spanPoints = document.querySelector("span.points");
const spanPower = document.querySelector("span.power-value");
const pPrice = document.querySelector("p.price");
const image = document.querySelector(".duck img");
const button = document.querySelector("#upgrade-btn-power");
const btnBread = document.querySelector("#upgrade-btn-bread");
const duckSound = new Audio("./assets/audio/duck.mp3");
const breadSound = new Audio("./assets/audio/bread.mp3");
const buySound = new Audio("./assets/audio/buy.mp3");
let points = 0;
let clickPower = 1;
let levelUpNumber = 0;
let priceUpgrade = 10;
let priceBread = 20;
const oneMore = document.querySelector("#one-more");
let breadLevel = 0;
const zoneText1 = document.getElementById("text-zone1");
const zoneText2 = document.getElementById("text-zone2");
const burgerBtn = document.querySelector("#burgerBtn");
const panel = document.querySelector(".panel");
const burgerIcon = burgerBtn.querySelector("img");
const upgradeSectionBtn = document.querySelector("#upgrade-section-btn");
const upgradeSection = document.querySelector(".upgrade-section");
const shopSectionBtn = document.querySelector("#shop-section-btn");
const shopSection = document.querySelector(".shop-section");
const shopItems = [
  { price: 2500, img: "./assets/img/canard.png", bought: false },
  { price: 15000, img: "./assets/img/canard1.png", bought: false },
  { price: 50000, img: "./assets/img/canard2.png", bought: false },
  { price: 100000, img: "./assets/img/canard3.png", bought: false },
];
const shopCards = document.querySelectorAll(".shop-item");
let multiplicateur = 1;
const bonusTimer = document.querySelector("#bonus-timer");

function clickDuck() {
  points += clickPower * multiplicateur;
  spanPoints.textContent = points;
  duckSound.currentTime = 0;
  duckSound.play().catch((err) => {
    console.error("Erreur de lecture audio :", err);
  });
  toggleButton();
  save();
}

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
function levelUp() {
  if (points >= priceUpgrade) {
    points -= priceUpgrade;
    levelUpNumber += 1;
    clickPower = 1 + levelUpNumber;
    priceUpgrade = Math.floor(15 + levelUpNumber ** 2.15 * 4);
    buySound.currentTime = 0;
    buySound.play().catch((err) => {
      console.error("Erreur de lecture audio :", err);
    });

    spanPoints.textContent = points;
    spanPower.textContent = clickPower * multiplicateur;
    button.textContent = `Augmenter la puissance : ${priceUpgrade}`;
    toggleButton();
    save();
  } else {
    console.log("pas assez de points");
  }
}

button.addEventListener("mouseenter", () => {
  zoneText2.textContent = `Vous récoltez maintenant ${clickPower} cannetons/clics`;
});

button.addEventListener("mouseleave", () => {
  zoneText2.textContent = "";
});
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

function updateButtonState(btn, price) {
  if (points < price) {
    btn.disabled = true;
    btn.classList.remove("active");
    btn.classList.add("inactive");
  } else {
    btn.disabled = false;
    btn.classList.remove("inactive");
    btn.classList.add("active");
  }
}

function toggleButton() {
  updateButtonState(button, priceUpgrade);
  updateButtonState(btnBread, priceBread);
}

image.addEventListener("click", (event) => {
  clickDuck();
});

button.addEventListener("click", (event) => {
  levelUp();
});

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
function placerAleatoirement() {
  const maxX = window.innerWidth - oneMore.offsetWidth;
  const maxY = window.innerHeight - oneMore.offsetHeight;

  const x = Math.max(0, Math.floor(Math.random() * maxX));
  const y = Math.max(0, Math.floor(Math.random() * maxY));

  oneMore.style.left = `${x}px`;
  oneMore.style.top = `${y}px`;
  oneMore.textContent = `+${breadLevel}`;

  oneMore.classList.remove("animate");
  void oneMore.offsetWidth;
  oneMore.classList.add("animate");
}

function miettesPain() {
  if (points >= priceBread) {
    points -= priceBread;
    breadLevel += 1;
    priceBread = Math.floor(20 + breadLevel ** 2.15);
    buySound.currentTime = 0;
    buySound.play().catch((err) => {
      console.error("Erreur de lecture audio :", err);
    });

    spanPoints.textContent = points;
    btnBread.textContent = `Miettes de Pain : ${priceBread}`;
    toggleButton();
    save();
  }
}

setInterval(() => {
  if (breadLevel > 0) {
    points += breadLevel;
    breadSound.currentTime = 0;
    breadSound.play().catch((err) => {
      console.error("Erreur de lecture audio :", err);
    });
    spanPoints.textContent = points;
    toggleButton();
    placerAleatoirement();
    save();
  }
}, 6000);

btnBread.addEventListener("click", () => {
  miettesPain();
});

btnBread.addEventListener("mouseenter", () => {
  zoneText1.textContent = `Une grand mère jette des miettes de pain : ${oneMore.textContent} toute les 6 sec`;
});

btnBread.addEventListener("mouseleave", () => {
  zoneText1.textContent = "";
});
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
burgerBtn.addEventListener("click", function () {
  panel.classList.toggle("hidden");

  if (!panel.classList.contains("hidden")) {
    burgerIcon.src = "./assets/img/btn-close.svg";
  } else {
    burgerIcon.src = "./assets/img/btn-open.svg";
  }
});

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
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
shopCards.forEach((card, index) => {
  const priceItem = card.querySelector(".shop-price");
  priceItem.textContent = shopItems[index].price;
  card.addEventListener("click", () => buying(index));
});

function buying(index) {
  const item = shopItems[index];
  const card = shopCards[index];
  const priceItem = card.querySelector(".shop-price");

  if (item.bought) {
    image.src = item.img;
    save();
    return;
  }

  if (points < item.price) {
    console.log("Pas assez de canetons !");
    return;
  }

  points -= item.price;
  item.bought = true;
  image.src = item.img;
  priceItem.textContent = "Équipé";
  card.classList.add("bought");

  buySound.currentTime = 0;
  buySound.play().catch((err) => console.error("Erreur audio :", err));

  spanPoints.textContent = points;
  toggleButton();
  save();
}
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
function save() {
  const data = {
    points: points,
    clickPower: clickPower,
    levelUpNumber: levelUpNumber,
    priceUpgrade: priceUpgrade,
    breadLevel: breadLevel,
    priceBread: priceBread,
    skin: image.src,
    shopItems: shopItems,
  };
  localStorage.setItem("duckSave", JSON.stringify(data));
}

function load() {
  const data = JSON.parse(localStorage.getItem("duckSave"));
  if (!data) return;

  points = data.points;
  clickPower = data.clickPower;
  levelUpNumber = data.levelUpNumber;
  priceUpgrade = data.priceUpgrade;
  breadLevel = data.breadLevel;
  priceBread = data.priceBread;

  image.src = data.skin;

  data.shopItems.forEach((item, index) => {
    if (item.bought) {
      shopItems[index].bought = true;
      shopCards[index].querySelector(".shop-price").textContent = "Équipé";
      shopCards[index].classList.add("bought");
    }
  });
}

load();

spanPoints.textContent = points;
spanPower.textContent = clickPower;
button.textContent = `Augmenter la puissance : ${priceUpgrade}`;
btnBread.textContent = `Miettes de Pain : ${priceBread}`;
toggleButton();
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

const bonusBread = document.querySelector("#bonus-bread");

function lancerPain() {
  bonusBread.style.transition = "none";
  bonusBread.style.left = Math.random() * (window.innerWidth - 80) + "px";
  bonusBread.style.top = Math.random() * (window.innerHeight - 80) + "px";
  bonusBread.classList.remove("hidden");

  setTimeout(() => {
    bonusBread.style.transition = "left 10s linear, top 10s linear";
    bonusBread.style.left = Math.random() * (window.innerWidth - 80) + "px";
    bonusBread.style.top = Math.random() * (window.innerHeight - 80) + "px";
  }, 50);

  setTimeout(() => {
    bonusBread.classList.add("hidden");
  }, 10000);
}

// Clic = clics x2 pendant 30s avec timer
bonusBread.addEventListener("click", () => {
  multiplicateur = 2;
  spanPower.textContent = clickPower * multiplicateur;
  bonusBread.classList.add("hidden");

  let tempsRestant = 25;
  bonusTimer.textContent = `Bonus x2 : ${tempsRestant}s`;
  bonusTimer.classList.remove("hidden");

  const chrono = setInterval(() => {
    tempsRestant--;
    bonusTimer.textContent = `Bonus x2 : ${tempsRestant}s`;

    if (tempsRestant <= 0) {
      clearInterval(chrono);
      multiplicateur = 1;
      spanPower.textContent = clickPower;
      bonusTimer.classList.add("hidden");
    }
  }, 1000);
});

// Toutes les 5 minutes (300 000 ms)
setInterval(lancerPain, 300000);
