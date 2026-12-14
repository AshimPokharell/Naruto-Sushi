/* =========================================================
   menu.js — Menu page only
   - All menu items are stored in one array of objects
   - Category buttons filter the list
   - Search box filters by name, description or tag
   - Shows happy hour prices when happy hour is live
   ========================================================= */

// tags: dietary info shown under each item
// hhPrice: happy hour price (0 means no deal)
const MENU_ITEMS = [
  // Drinks
  { name: "Hot Green tea", category: "drinks", price: 3, hhPrice: 0, desc: "Free refills.", tags: ["Vegetarian", "Gluten-free"] },
  { name: "Ramune soda", category: "drinks", price: 4, hhPrice: 0, desc: "Orange, melon or strawberry.", tags: ["Vegetarian", "Gluten-free"] },
  { name: "Sapporo Premium", category: "drinks", price: 7, hhPrice: 5, desc: "16 oz.", tags: ["Vegetarian"] },
  { name: "Sake flight", category: "drinks", price: 24, hhPrice: 18, desc: "Three 2 oz pours, chef's pick.", tags: ["Vegetarian", "Gluten-free"] },

  // Appetizers
  { name: "Edamame", category: "appetizers", price: 5, hhPrice: 3, desc: "Steamed soybeans, sea salt.", tags: ["Vegetarian", "Gluten-free"] },
  { name: "Gyoza", category: "appetizers", price: 8, hhPrice: 0, desc: "Pan-fried pork and veggie dumplings (6).", tags: ["Contains wheat"] },
  { name: "Shrimp tempura", category: "appetizers", price: 10, hhPrice: 0, desc: "Four pieces, tempura sauce.", tags: ["Shellfish", "Contains wheat"] },
  { name: "Harumaaki", category: "appetizers", price: 7, hhPrice: 0, desc: "Crispy fried spring rolls.", tags: ["Vegetarian"] },

  // Salads
  { name: "Seaweed salad", category: "salads", price: 6, hhPrice: 0, desc: "Sesame dressing.", tags: ["Vegetarian"] },
  { name: "House salad", category: "salads", price: 5, hhPrice: 0, desc: "Spring-mix, carrots and ginger dressing.", tags: ["Vegetarian", "Gluten-free"] },
  { name: "Ika-Sansai", category: "salads", price: 7, hhPrice: 0, desc: "Marinated squid with ponzu sauce and sesame seeds.", tags: ["Gluten-free"] },

  // Nigiri / Sashimi
  { name: "Salmon nigiri", category: "nigiri", price: 6, hhPrice: 0, desc: "Two pieces.", tags: ["Gluten-free"] },
  { name: "Maguro nigiri", category: "nigiri", price: 7, hhPrice: 0, desc: "Two pieces.", tags: ["Gluten-free"] },
  { name: "Hamachi sashimi", category: "nigiri", price: 14, hhPrice: 0, desc: "Five slices.", tags: ["Gluten-free"] },
  { name: "House Sashimi platter", category: "nigiri", price: 32, hhPrice: 0, desc: "15 pieces, chef's selection.", tags: ["Gluten-free"] },

  // Rolls
  { name: "California roll", category: "rolls", price: 8, hhPrice: 6, desc: "Crabstick, avocado, cucumber.", tags: ["Shellfish"] },
  { name: "Spicy tuna roll", category: "rolls", price: 9, hhPrice: 7, desc: "Tuna, spicy mayo.", tags: ["Contains egg"] },
  { name: "Avocado roll", category: "rolls", price: 6, hhPrice: 0, desc: "Simple and fresh.", tags: ["Vegetarian", "Gluten-free"] },
  { name: "Philadelphia roll", category: "rolls", price: 9, hhPrice: 0, desc: "Smoked salmon, cream cheese, avocado.", tags: ["Contains dairy"] },

  // Special Rolls
  { name: "Naruto roll", category: "special", price: 16, hhPrice: 0, desc: "Tuna, salmon, avocado wrapped in cucumber, no rice.", tags: ["Gluten-free"] },
  { name: "Dragon roll", category: "special", price: 17, hhPrice: 0, desc: "Eel, cucumber, topped with avocado and eel sauce.", tags: ["Contains wheat"] },
  { name: "Rainbow roll", category: "special", price: 16, hhPrice: 0, desc: "California roll topped with five different toppings of fish.", tags: ["Shellfish"] },
  { name: "No9 roll", category: "special", price: 13, hhPrice: 0, desc: "Veggie tempura, avocado, mango.", tags: ["Vegetarian"] },

  // Kitchen Entrees
  { name: "Chicken teriyaki", category: "entrees", price: 18, hhPrice: 0, desc: "Served with white rice and miso soup.", tags: ["Contains wheat"] },
  { name: "NY Strip Hibachi", category: "entrees", price: 22, hhPrice: 0, desc: "Served With fried rice and miso soup.", tags: ["Contains wheat"] },
  { name: "Vegetable Udon", category: "entrees", price: 15, hhPrice: 0, desc: "Thick cheewy noodles with fresh vegetables.", tags: ["Vegetarian"] }
];

let activeCategory = "all";
let searchTerm = "";

// to Pick a CSS class so each kind of tag gets its own color
function tagClass(tag) {
  if (tag === "Vegetarian") {
    return "tag tag-veg";
  } else if (tag === "Gluten-free") {
    return "tag tag-gf";
  } else {
    return "tag tag-allergen";  // allergen warnings
  }
}

// this builds the HTML for one menu card
function menuItemHTML(item, happyHourLive) {
  let tagsHTML = "";
  for (let i = 0; i < item.tags.length; i++) {
    tagsHTML += "<span class='" + tagClass(item.tags[i]) + "'>" + item.tags[i] + "</span>";
  }

  let priceHTML = "$" + item.price;
  if (happyHourLive && item.hhPrice > 0) {
    priceHTML = "<span class='old'>$" + item.price + "</span><span class='deal'>$" + item.hhPrice + "</span>";
  }

  return "<article class='menu-item'>" +
           "<div class='menu-item-top'>" +
             "<h3>" + item.name + "</h3>" +
             "<span class='price'>" + priceHTML + "</span>" +
           "</div>" +
           "<p>" + item.desc + "</p>" +
           "<div class='tags'>" + tagsHTML + "</div>" +
         "</article>";
}

// this hlps return true if the item should be shown with the current filters
function matchesFilters(item) {
  let inCategory = activeCategory === "all" || item.category === activeCategory;

  // Put all of the item's words together and search them
  let words = (item.name + " " + item.desc + " " + item.tags.join(" ")).toLowerCase();
  let inSearch = words.indexOf(searchTerm) !== -1;

  return inCategory && inSearch;
}

function showMenu() {
  let grid = document.querySelector("#menu-grid");
  let count = document.querySelector("#menu-count");
  let happyHourLive = isHappyHour();  // from main.js

  let html = "";
  let shown = 0;
  for (let i = 0; i < MENU_ITEMS.length; i++) {
    if (matchesFilters(MENU_ITEMS[i])) {
      html += menuItemHTML(MENU_ITEMS[i], happyHourLive);
      shown++;
    }
  }

  if (shown === 0) {
    html = "<p class='empty-state'>No dishes match “" + searchTerm + "”. Try another search.</p>";
  }

  grid.innerHTML = html;
  count.textContent = shown + " items shown";
}

function setupMenu() {
  // Category buttons
  let buttons = document.querySelectorAll(".filter-btn");
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
      // Remove "active" from every button, then add it to the clicked one
      for (let j = 0; j < buttons.length; j++) {
        buttons[j].classList.remove("active");
      }
      this.classList.add("active");

      activeCategory = this.getAttribute("data-filter");
      showMenu();
    });
  }

  // Search box updates the list as the user types
  let search = document.querySelector("#menu-search");
  search.addEventListener("input", function () {
    searchTerm = search.value.trim().toLowerCase();
    showMenu();
  });

  if (isHappyHour()) {
    document.querySelector("#hh-note").style.display = "inline-block";
  }

  showMenu();
}

window.addEventListener("DOMContentLoaded", setupMenu);
