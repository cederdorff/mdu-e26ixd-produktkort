import { products } from "./products.js";

// price is a parameter. When we call formatPrice(249), 249 is the argument.
function formatPrice(price) {
  return `${price} DKK`;
}

// Takes one product and returns the HTML for one product card.
function renderProduct(product) {
  return `
    <article class="product-card">
      <img class="product-card__image" src="${product.image}" alt="${product.name}" />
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
