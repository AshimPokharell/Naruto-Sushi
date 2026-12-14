/* =========================================================
   happyhour.js — Home page only
   Builds the Happy Hour deal list and shows whether the
   deals are live right now. Uses isHappyHour(), formatHour(),
   HAPPY_HOUR_START and HAPPY_HOUR_END from main.js.
   ========================================================= */

const HAPPY_HOUR_DEALS = [
  { name: "Sake flight (3 pours)", price: 18 },
  { name: "California roll", price: 6 },
  { name: "Spicy tuna roll", price: 7 },
  { name: "Edamame", price: 3 },
  { name: "Draft Sapporo", price: 5 }
];

function showHappyHour() {
  let box = document.querySelector("#happy-hour");
  let list = document.querySelector("#happy-hour-list");
  let status = document.querySelector("#happy-hour-status");

  // Add one list item for each deal
  for (let i = 0; i < HAPPY_HOUR_DEALS.length; i++) {
    let deal = HAPPY_HOUR_DEALS[i];
    let item = document.createElement("li");
    item.innerHTML = "<span>" + deal.name + "</span><strong>$" + deal.price + "</strong>";
    list.appendChild(item);
  }

  if (isHappyHour()) {
    box.classList.add("is-live");
    status.textContent = "On now! Deals end at " + formatHour(HAPPY_HOUR_END) + ".";
  } else {
    status.textContent = "Monday–Friday, " + formatHour(HAPPY_HOUR_START) + " – " + formatHour(HAPPY_HOUR_END);
  }
}

window.addEventListener("DOMContentLoaded", showHappyHour);
