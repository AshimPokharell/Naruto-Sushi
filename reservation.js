/* =========================================================
   reservation.js — Reservations page only
   - Date can't be in the past
   - Time options follow that day's business hours
   - Checks every field and shows an error next to it
   - Shows a confirmation message (front-end only,
     nothing is sent to a server)
   ========================================================= */

const MONTH_NAMES = ["January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"];

// Adds a leading zero: 5 -> "05"
function twoDigits(number) {
  if (number < 10) {
    return "0" + number;
  }
  return "" + number;
}

// Turns a Date into "2026-12-13" (the format date inputs use)
function toInputDate(date) {
  return date.getFullYear() + "-" + twoDigits(date.getMonth() + 1) + "-" + twoDigits(date.getDate());
}

// Turns "2026-12-13" into a Date using local time
function parseInputDate(text) {
  let parts = text.split("-");
  return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
}

// Fills the time dropdown every 30 minutes, based on the chosen date.
// Last seating is 1 hour before closing.
function updateTimeOptions() {
  let dateInput = document.querySelector("#res-date");
  let timeSelect = document.querySelector("#res-time");

  timeSelect.innerHTML = "<option value=''>Choose a time</option>";
  if (dateInput.value === "") {
    return;
  }

  let chosenDate = parseInputDate(dateInput.value);
  let hours = HOURS[chosenDate.getDay()];  // from main.js
  let now = new Date();
  let isToday = dateInput.value === toInputDate(now);

  for (let time = hours.open; time <= hours.close - 1; time += 0.5) {
    // Skip times that already passed today
    if (isToday && time <= decimalHour(now)) {
      continue;
    }
    let option = document.createElement("option");
    option.value = time;
    option.textContent = formatHour(time);
    timeSelect.appendChild(option);
  }

  if (timeSelect.options.length === 1) {
    timeSelect.innerHTML = "<option value=''>No times left today</option>";
  }
}

// Shows (or clears) the error message under a field
function showFieldError(field, message) {
  let wrapper = field.parentElement;  // the .field div
  let errorText = wrapper.querySelector(".error-msg");
  errorText.textContent = message;

  if (message === "") {
    wrapper.classList.remove("has-error");
  } else {
    wrapper.classList.add("has-error");
  }
}

// Returns an error message, or "" if the field is fine
function checkField(field) {
  let value = field.value.trim();

  if (field.id === "res-name") {
    if (value.length < 2) {
      return "Please enter your name.";
    }
  } else if (field.id === "res-phone") {
    let digits = value.replace(/\D/g, "");  // keep only the numbers
    if (digits.length < 10) {
      return "Enter a 10-digit phone number.";
    }
  } else if (field.id === "res-email") {
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(value)) {
      return "Enter a valid email address.";
    }
  } else if (field.id === "res-party") {
    if (value === "") {
      return "Choose your party size.";
    }
  } else if (field.id === "res-date") {
    if (value === "") {
      return "Pick a date.";
    }
    if (value < toInputDate(new Date())) {
      return "That date has already passed.";
    }
  } else if (field.id === "res-time") {
    if (value === "") {
      return "Pick a time.";
    }
  }
  return "";
}

function setupReservationForm() {
  let form = document.querySelector("#reservation-form");
  let dateInput = document.querySelector("#res-date");
  let timeSelect = document.querySelector("#res-time");
  let messageBox = document.querySelector("#res-message");
  let fields = document.querySelectorAll(".check-me");

  // Only allow today through 60 days from now
  let today = new Date();
  let maxDate = new Date();
  maxDate.setDate(today.getDate() + 60);
  dateInput.min = toInputDate(today);
  dateInput.max = toInputDate(maxDate);

  dateInput.addEventListener("change", updateTimeOptions);

  // Check each field when the user leaves it
  for (let i = 0; i < fields.length; i++) {
    fields[i].addEventListener("blur", function () {
      showFieldError(this, checkField(this));
    });
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();  // stay on this page (no server)

    let errorCount = 0;
    for (let i = 0; i < fields.length; i++) {
      let message = checkField(fields[i]);
      showFieldError(fields[i], message);
      if (message !== "") {
        errorCount++;
      }
    }

    if (errorCount > 0) {
      messageBox.className = "message-box error";
      messageBox.textContent = "Please fix the highlighted fields and try again.";
      return;
    }

    // Everything is valid: build the confirmation message
    let name = document.querySelector("#res-name").value.trim();
    let party = document.querySelector("#res-party").value;
    let date = parseInputDate(dateInput.value);
    let dateText = DAY_NAMES[date.getDay()] + ", " + MONTH_NAMES[date.getMonth()] + " " + date.getDate();
    let timeText = timeSelect.options[timeSelect.selectedIndex].textContent;

    messageBox.className = "message-box success";
    messageBox.innerHTML = "<strong>You're booked, " + name + "!</strong><br>" +
      "Table for " + party + " on " + dateText + " at " + timeText + ". " +
      "We'll hold your table for 15 minutes.";

    form.reset();
    timeSelect.innerHTML = "<option value=''>Choose a date first</option>";
  });
}

window.addEventListener("DOMContentLoaded", setupReservationForm);
