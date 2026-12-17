import { products } from "./products.js";

// price is a parameter. When we call formatPrice(249), 249 is the argument.
function formatPrice(price) {
  return `${price} DKK`;
}

// Takes one product and returns the HTML for one product card.
function renderProduct(product) {
  return `
    <article class="product-card">
      <div class="product-card__media">
        <img class="product-card__image" src="${product.image}" alt="${product.name}" />
        <button class="product-card__favorite" type="button" aria-label="Add to favorites" aria-pressed="false">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3.3 5 6.8 5c2.1 0 3.6 1.2 5.2 3 1.6-1.8 3.1-3 5.2-3 3.5 0 5.6 3.6 4.3 6.8C19.5 16.4 12 21 12 21z"
              fill="none"
            />
          </svg>
        </button>
      </div>
      <p class="product-card__category">${product.category}</p>
      <h2 class="product-card__name">${product.name}</h2>
      <p class="product-card__price">${formatPrice(product.price)}</p>
    </article>
  `;
}

const productGrid = document.querySelector("#product-grid");

for (const product of products) {
  productGrid.innerHTML += renderProduct(product);
}

// In vanilla JS we update the DOM ourselves: the attribute AND the heart.
// In React we only change state, and React updates the UI.
function handleFavoriteClick(event) {
  const button = event.currentTarget;
  const isFavorite = button.getAttribute("aria-pressed") === "true";

  button.setAttribute("aria-pressed", !isFavorite);
  button.querySelector("path").setAttribute("fill", isFavorite ? "none" : "currentColor");
}

// The buttons only exist after the loop has added the cards
const favoriteButtons = document.querySelectorAll(".product-card__favorite");

for (const button of favoriteButtons) {
  button.addEventListener("click", handleFavoriteClick);
}
