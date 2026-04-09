const flowers = [
  { name: "Rose", img: "items/rose.png" },
  { name: "Sunflower", img: "items/sunflower.png" },
  { name: "Tulip", img: "items/tulip.png" },
  { name: "Lily", img: "items/lily.png" },
  { name: "Jasmine", img: "items/jasmine.png" }
];

let selectedFlowers = [];

const container = document.getElementById("flower-container");

// Show flowers
flowers.forEach(flower => {
  const div = document.createElement("div");
  div.classList.add("flower-card");

  div.innerHTML = `
    <img src="${flower.img}">
    <p>${flower.name}</p>
  `;

  div.onclick = () => {
    if (selectedFlowers.length >= 8) {
      alert("You can select only 8 flowers!");
      return;
    }

    selectedFlowers.push(flower);
    div.classList.add("selected");
  };

  container.appendChild(div);
});

// Next button
document.getElementById("nextBtn").onclick = () => {
  if (selectedFlowers.length === 0) {
    alert("Select at least one flower!");
    return;
  }

  document.getElementById("flower-container").style.display = "none";
  document.getElementById("nextBtn").style.display = "none";
  document.getElementById("bouquet-screen").style.display = "block";

  renderBouquet();
};

// Show bouquet
function renderBouquet() {
  const basket = document.getElementById("flowers-in-basket");
  basket.innerHTML = "";

  selectedFlowers.forEach((flower, i) => {
    const img = document.createElement("img");
    img.src = flower.img;
    img.classList.add("basket-flower");

    img.style.left = (i * 30) + "px";
    img.style.bottom = (i * 10) + "px";

    basket.appendChild(img);
  });
}

// Shuffle
function shuffleFlowers() {
  selectedFlowers.sort(() => Math.random() - 0.5);
  renderBouquet();
}