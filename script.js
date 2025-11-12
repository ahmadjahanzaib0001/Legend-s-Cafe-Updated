const items = document.querySelectorAll(".item");
const orderSection = document.getElementById("orderSection");
const selectedItem = document.getElementById("selectedItem");
const quantityInput = document.getElementById("quantity");
const orderBtn = document.getElementById("orderBtn");
const output = document.getElementById("output");
const teddy = document.getElementById("teddy");

let currentItem = null;

items.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentItem = {
      name: btn.dataset.name,
      price: parseInt(btn.dataset.price),
      emoji: btn.textContent.split(" ")[0],
    };
    selectedItem.textContent = `You selected: ${currentItem.name} ${currentItem.emoji}`;
    orderSection.classList.remove("hidden");
    output.textContent = "";
    teddy.textContent = "";
  });
});

orderBtn.addEventListener("click", () => {
  const qty = parseInt(quantityInput.value);
  if (!currentItem || qty <= 0) return;

  const total = currentItem.price * qty;
  output.innerHTML = `🧾 Bill: ${qty} ${currentItem.name}(s) = Rs. ${total}<br><br>`;
  teddy.textContent = "";

  animateTeddy(currentItem.emoji, currentItem.name);
});

function animateTeddy(emoji, name) {
  const frames = [
    `(\\/)  (••)  />${emoji}`,
    ` (\\/)  (••)  />${emoji}`,
    `  (\\_/) (•ᴗ•) />${emoji}`,
  ];
  let i = 0;
  teddy.style.whiteSpace = "pre";
  output.innerHTML += "🧸 Teddy is on the way with your " + name + "...<br><br>";

  const interval = setInterval(() => {
    teddy.textContent = frames[i % frames.length];
    i++;
    if (i > frames.length * 2) {
      clearInterval(interval);
      teddy.textContent = `🧸: Here’s your ${name} ${emoji} — Enjoy your treat! 😋`;
      setTimeout(() => waveTeddy(), 1500);
    }
  }, 400);
}

function waveTeddy() {
  const frames = [
    `(\\_/) (•ᴗ•) />👋`,
    `(\\_/) (•ᴗ•)ノ  👋`,
  ];
  let i = 0;
  const interval = setInterval(() => {
    teddy.textContent = frames[i % 2];
    i++;
    if (i > 5) {
      clearInterval(interval);
      teddy.textContent = "🧸: Come again soon! ☕✨";
    }
  }, 400);
}
