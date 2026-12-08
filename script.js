// Практична робота №9. Клінінгова компанія. Автор: Левчун Назарій, 21-ІСТ
// Скрипти: мобільне меню, калькулятор вартості, вибір тарифу, додавання відгуку, кнопка «нагору».

"use strict";

// ---------- 1. Дані (об'єкт) та елементи сторінки ----------
const PRICES = { basic: 35, general: 60, repair: 85 };
const NAMES = { basic: "Базове", general: "Генеральне", repair: "Після ремонту" };

const typeSelect = document.getElementById("cleanType");
const areaInput = document.getElementById("area");
const extras = document.querySelectorAll('#calcForm input[type="checkbox"]');
const totalEl = document.getElementById("total");
const noteEl = document.getElementById("calcNote");
const resultBox = document.querySelector(".calc-result");

console.log("Сторінку завантажено. Ціни за м²:");
console.table(PRICES);

// ---------- 2. Калькулятор (події input та change) ----------
function formatMoney(value) {
  return value.toLocaleString("uk-UA") + " грн";
}

function calculate() {
  const type = typeSelect.value;
  const area = Number(areaInput.value);

  if (!area || area < 10 || area > 500) {
    resultBox.classList.add("error");
    totalEl.textContent = "—";
    noteEl.textContent = "Площа має бути від 10 до 500 м²";
    console.warn("Некоректна площа:", areaInput.value);
    return;
  }

  let total = area * PRICES[type];
  extras.forEach(function (checkbox) {
    if (checkbox.checked) {
      total += Number(checkbox.value);
    }
  });

  resultBox.classList.remove("error");
  totalEl.textContent = formatMoney(total);
  noteEl.textContent = `${NAMES[type]}, ${area} м²`;
  console.log("Розрахунок:", { type, area, total });
}

typeSelect.addEventListener("change", calculate);
areaInput.addEventListener("input", calculate);
extras.forEach(function (checkbox) {
  checkbox.addEventListener("change", calculate);
});
calculate();

// ---------- 3. Вибір тарифу в прайсі (зміна стилів) ----------
const planCards = document.querySelectorAll(".plan");

document.querySelectorAll(".plan-btn").forEach(function (button) {
  button.addEventListener("click", function () {
    const plan = button.dataset.plan;
    typeSelect.value = plan;

    planCards.forEach(function (card) {
      card.classList.toggle("selected", card.dataset.plan === plan);
    });

    calculate();
    console.log("Обрано тариф:", NAMES[plan]);
  });
});

// ---------- 4. Додавання відгуку (динамічне створення елементів) ----------
const reviewForm = document.getElementById("reviewForm");
const reviewsBox = document.querySelector(".reviews");
const reviewError = document.getElementById("reviewError");

reviewForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("reviewName").value.trim();
  const text = document.getElementById("reviewText").value.trim();
  const rating = Number(document.getElementById("reviewRating").value);

  if (name.length < 2 || text.length < 10) {
    reviewError.textContent = "Введіть ім’я та відгук (мінімум 10 символів)";
    console.warn("Відгук не додано: порожні або короткі поля");
    return;
  }
  reviewError.textContent = "";

  const card = document.createElement("article");
  card.className = "review new";

  const author = document.createElement("div");
  author.className = "author";

  const avatar = document.createElement("span");
  avatar.className = "avatar";
  avatar.textContent = name[0].toUpperCase();

  const info = document.createElement("div");
  const nameEl = document.createElement("strong");
  nameEl.textContent = name;
  const stars = document.createElement("span");
  stars.className = "stars";
  stars.textContent = "★".repeat(rating) + "☆".repeat(5 - rating);
  info.append(nameEl, stars);

  author.append(avatar, info);

  const paragraph = document.createElement("p");
  paragraph.textContent = text;

  card.append(author, paragraph);
  reviewsBox.append(card);
  reviewForm.reset();
  console.log("Додано відгук від:", name, "оцінка:", rating);
});

// ---------- 5. Кнопка «нагору» (подія scroll) ----------
const toTop = document.getElementById("toTop");

window.addEventListener("scroll", function () {
  toTop.hidden = window.scrollY < 400;
});

toTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ---------- 6. Мобільне меню-«бургер» (практична №9) ----------
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  burger.classList.toggle("active", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Закрити меню" : "Відкрити меню");
}

burger.addEventListener("click", function () {
  setMenu(!nav.classList.contains("open"));
});

// Після вибору пункту меню воно закривається
nav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    setMenu(false);
  });
});

// Закриття клавішею Esc
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    setMenu(false);
  }
});

// Якщо екран став широким, меню повертається у звичайний вигляд
window.addEventListener("resize", function () {
  if (window.innerWidth > 767) {
    setMenu(false);
  }
});
