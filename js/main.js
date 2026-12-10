// AI use: ChatGPT was used to draft the JavaScript and check it against the lab instructions.

// Change the page heading.
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe Favourites";

const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

// Toggle the welcome note.
noteBtn.addEventListener("click", function () {
  const hidden = note.classList.toggle("d-none");

  noteBtn.textContent = hidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", String(!hidden));
});

const themeBtn = document.querySelector("#themeBtn");
const html = document.documentElement;

// Switch between light and dark mode.
themeBtn.addEventListener("click", function () {
  const dark = html.getAttribute("data-bs-theme") === "light";

  html.setAttribute("data-bs-theme", dark ? "dark" : "light");
  themeBtn.textContent = dark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", String(dark));
});

// Return a label based on the item's price.
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  } else {
    return `$${price}`;
  }
}

// Create the HTML for one menu card.
function cardHTML(item) {
  return `
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100">
        <div class="card-body">
          <h2 class="card-title h5">${item.title}</h2>
          <p>${item.category}</p>
          <p>${priceLabel(item.price)}</p>
          <button type="button" class="btn btn-outline-primary save-btn" data-id="${item.id}" aria-pressed="false">Save</button>
        </div>
      </div>
    </div>`;
}

const tourList = document.querySelector("#tourList");
const savedCount = document.querySelector("#savedCount");
const count = document.querySelector("#count");

let saved = 0;

tourList.innerHTML = items.map(cardHTML).join("");
count.textContent = `${items.length} items`;

// Handle Save buttons and update the saved count.
tourList.addEventListener("click", function (event) {
  const button = event.target.closest(".save-btn");

  if (!button) {
    return;
  }

  const isSaved = button.classList.toggle("is-saved");

  button.textContent = isSaved ? "Saved" : "Save";
  button.setAttribute("aria-pressed", String(isSaved));

  if (isSaved) {
    saved += 1;
  } else {
    saved -= 1;
  }

  savedCount.textContent = saved;
});
