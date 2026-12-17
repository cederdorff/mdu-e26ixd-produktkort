import { products } from "./products.js"; // Import the products array from products.js

const productGrid = document.querySelector("#product-grid"); // Select the product grid element from the DOM

// price is a parameter. When we call formatPrice(249), 249 is the argument.
function formatPrice(price) {
  return `${price} DKK`;
}

// Takes one product and returns the HTML for one product card.
function renderProduct(product) {
  return /*html*/ `
    <article class="product-card">
      <img class="product-card__image" src="${product.image}" alt="${product.name}" />
      <p class="product-card__category">${product.category}</p>
      <h2 class="product-card__name">${product.name}</h2>
      <p class="product-card__price">${formatPrice(product.price)}</p>
    </article>
  `;
}

// Takes a list of products and renders them all.
function renderProducts(productList) {
  for (const product of productList) {
    productGrid.innerHTML += renderProduct(product);
  }
}

// Call the renderProducts function with the imported products array to display them on the page
renderProducts(products);
