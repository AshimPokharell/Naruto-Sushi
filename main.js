/* =========================================================
   main.js — loaded on EVERY page
   - Business hours data (used by other scripts too)
   - Mobile nav toggle
   - Highlights the current page in the nav
   - Open / Closed badge
   - Today's hours, weekly hours table, footer year
   ========================================================= */

// Opening hours for each day: open hour and close hour in 24h time.
// Index 0 = Sunday ... 6 = Saturday
const HOURS = [
  { open: 12, close: 21 },  // Sunday
  { open: 11, close: 21 },  // Monday
  { open: 11, close: 21 },  // Tuesday
  { open: 11, close: 21 },  // Wednesday
  { open: 11, close: 21 },  // Thursday
  { open: 11, close: 22 },  // Friday
  { open: 11, close: 22 }   // Saturday
];

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// Happy hour: Monday (1) to Friday (5), 3 PM to 6 PM
const HAPPY_HOUR_START = 15;
const HAPPY_HOUR_END = 18;

/* ---------- Helper functions ---------- */

// Turns 17 into "5 PM" and 11.5 into "11:30 AM"
function formatHour(hour) {
  let suffix = "AM";
  if (hour >= 12) {
    suffix = "PM";
  }

  let wholeHour = Math.floor(hour);
  let minutes = Math.round((hour - wholeHour) * 60);

  let displayHour = wholeHour % 12;
  if (displayHour === 0) {
    displayHour = 12;
  }

  if (minutes === 0) {
    return displayHour + " " + suffix;
  }
  return displayHour + ":" + minutes + " " + suffix;
}

// Current time as a decimal number, e.g. 5:30 PM -> 17.5
function decimalHour(date) {
  return date.getHours() + date.getMinutes() / 60;
}

function isOpenNow() {
  let now = new Date();
  let today = HOURS[now.getDay()];
  let time = decimalHour(now);
  return time >= today.open && time < today.close;
}

function isHappyHour() {
  let now = new Date();
  let day = now.getDay();
  let time = decimalHour(now);
  let isWeekday = day >= 1 && day <= 5;
  return isWeekday && time >= HAPPY_HOUR_START && time < HAPPY_HOUR_END;
}

function hoursText(dayIndex) {
  let day = HOURS[dayIndex];
  return formatHour(day.open) + " – " + formatHour(day.close);
}

/* ---------- Mobile navigation ---------- */
function setupNav() {
  let toggle = document.querySelector(".nav-toggle");
  let nav = document.querySelector("#site-nav");

  toggle.addEventListener("click", function () {
    nav.classList.toggle("is-open");

    // Swap the icon between ☰ (menu) and ✕ (close)
    if (nav.classList.contains("is-open")) {
      toggle.textContent = "✕";
    } else {
      toggle.textContent = "☰";
    }
  });
}

/* ---------- Highlight current page ---------- */
function highlightCurrentPage() {
  // Get the file name from the address, e.g. "menu.html"
  let parts = window.location.pathname.split("/");
  let currentFile = parts[parts.length - 1];
  if (currentFile === "") {
    currentFile = "index.html";
  }

  let links = document.querySelectorAll(".site-nav a");
  for (let i = 0; i < links.length; i++) {
    if (links[i].getAttribute("href") === currentFile) {
      links[i].classList.add("active");
    }
  }
}

/* ---------- Open / Closed badge ---------- */
function updateOpenBadges() {
  let open = isOpenNow();
  let today = HOURS[new Date().getDay()];
  let badges = document.querySelectorAll(".open-badge");

  for (let i = 0; i < badges.length; i++) {
    if (open) {
      badges[i].classList.add("is-open");
      badges[i].classList.remove("is-closed");
      badges[i].textContent = "Open · until " + formatHour(today.close);
    } else {
      badges[i].classList.add("is-closed");
      badges[i].classList.remove("is-open");
      badges[i].textContent = "Closed now";
    }
  }
}

/* ---------- Hours text and table ---------- */
function fillHours() {
  let todayIndex = new Date().getDay();

  let todaySpots = document.querySelectorAll(".today-hours");
  for (let i = 0; i < todaySpots.length; i++) {
    todaySpots[i].textContent = hoursText(todayIndex);
  }

  // Weekly table (contact page only)
  let tableBody = document.querySelector("#hours-body");
  if (tableBody !== null) {
    let weekOrder = [1, 2, 3, 4, 5, 6, 0];  // start the week on Monday
    for (let i = 0; i < weekOrder.length; i++) {
      let day = weekOrder[i];
      let row = document.createElement("tr");
      if (day === todayIndex) {
        row.classList.add("today");
      }
      row.innerHTML = "<td>" + DAY_NAMES[day] + "</td><td>" + hoursText(day) + "</td>";
      tableBody.appendChild(row);
    }
  }
}

/* ---------- Run on every page ---------- */
window.addEventListener("DOMContentLoaded", function () {
  setupNav();
  highlightCurrentPage();
  updateOpenBadges();
  fillHours();

  document.querySelector("#year").textContent = new Date().getFullYear();

  // Check open/closed again every minute
  setInterval(updateOpenBadges, 60000);
});
