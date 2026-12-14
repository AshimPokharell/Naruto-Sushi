/* =========================================================
   gallery.js — Gallery page only
   Click a photo to open it larger in an overlay.
   Prev / Next buttons or the arrow keys move between
   photos. Close with the ✕ button, the Escape key, or by
   clicking the dark background.
   ========================================================= */

function setupGallery() {
  let buttons = document.querySelectorAll(".gallery-grid button");
  let thumbnails = document.querySelectorAll(".gallery-grid img");
  let overlay = document.querySelector("#lightbox");
  let bigImage = document.querySelector("#lightbox-img");
  let caption = document.querySelector("#lightbox-caption");
  let current = 0;

  // Shows photo number "index" in the overlay
  function showPhoto(index) {
    // Wrap around at the start and end
    if (index < 0) {
      index = thumbnails.length - 1;
    } else if (index >= thumbnails.length) {
      index = 0;
    }
    current = index;

    bigImage.src = thumbnails[current].src;
    bigImage.alt = thumbnails[current].alt;
    caption.textContent = thumbnails[current].alt + " (" + (current + 1) + " of " + thumbnails.length + ")";
  }

  function openOverlay(index) {
    showPhoto(index);
    overlay.classList.add("is-open");
  }

  function closeOverlay() {
    overlay.classList.remove("is-open");
  }

  // Open the overlay when a photo is clicked (each photo sits inside a button)
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
      openOverlay(i);
    });
  }

  document.querySelector("#lightbox-prev").addEventListener("click", function () {
    showPhoto(current - 1);
  });
  document.querySelector("#lightbox-next").addEventListener("click", function () {
    showPhoto(current + 1);
  });
  document.querySelector("#lightbox-close").addEventListener("click", closeOverlay);

  // Clicking the dark background (not the photo) closes it
  overlay.addEventListener("click", function (event) {
    if (event.target === overlay) {
      closeOverlay();
    }
  });

  // Keyboard controls while the overlay is open
  document.addEventListener("keydown", function (event) {
    if (!overlay.classList.contains("is-open")) {
      return;
    }
    if (event.key === "Escape") {
      closeOverlay();
    } else if (event.key === "ArrowLeft") {
      showPhoto(current - 1);
    } else if (event.key === "ArrowRight") {
      showPhoto(current + 1);
    }
  });
}

window.addEventListener("DOMContentLoaded", setupGallery);
