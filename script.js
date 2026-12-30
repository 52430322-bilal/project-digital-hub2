// 1. Products: an array of objects
const bouquets = [
  { name: "Rose Box", description: "Twelve red roses.", category: "love" },
  { name: "Spring Mix", description: "Tulips and daisies.", category: "spring" },
  { name: "Sunny Day", description: "Bright sunflowers.", category: "cheerful" }
];

// 2. Elements from the page
const cards = document.querySelector("#cards");
const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const form = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const formStatus = document.querySelector("#form-status");

// 3. Draw the cards
function showBouquets(list) {
  cards.innerHTML = "";

  if (list.length === 0) {
    cards.textContent = "No bouquets found.";
    return;
  }

  for (const bouquet of list) {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${bouquet.name}</h3>
      <p>${bouquet.description}</p>
      <button class="btn" type="button">Order this</button>
    `;
    // Interactive feature: fill the order message
    card.querySelector("button").addEventListener("click", function () {
      orderBouquet(bouquet.name);
    });
    cards.appendChild(card);
  }
}

// 4. Search and category filter
function filterBouquets() {
  const text = searchInput.value.trim().toLowerCase();
  const category = categorySelect.value;
  const results = [];

  for (const bouquet of bouquets) {
    const words = (bouquet.name + " " + bouquet.description).toLowerCase();
    const matchesText = words.includes(text);
    const matchesCategory = category === "all" || bouquet.category === category;

    if (matchesText && matchesCategory) {
      results.push(bouquet);
    }
  }
  showBouquets(results);
}

// 5. Order button
function orderBouquet(bouquetName) {
  messageInput.value = "I would like to order the " + bouquetName + ".";
  formStatus.textContent = "";
  document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
  nameInput.focus({ preventScroll: true });
}

// 6. Contact form validation
function showStatus(text, type) {
  formStatus.textContent = text;
  formStatus.className = type;
}

function validateForm(event) {
  event.preventDefault(); // stop the page from reloading

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name === "") {
    showStatus("Please enter your name.", "error");
  } else if (!emailPattern.test(email)) {
    showStatus("Please enter a valid email.", "error");
  } else if (message.length < 10) {
    showStatus("Your message needs at least 10 characters.", "error");
  } else {
    showStatus("Thank you, " + name + "! Your message looks good.", "success");
    form.reset();
  }
}

// 7. Event listeners
searchInput.addEventListener("input", filterBouquets);
categorySelect.addEventListener("change", filterBouquets);
form.addEventListener("submit", validateForm);

showBouquets(bouquets);
