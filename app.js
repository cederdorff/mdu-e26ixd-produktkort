import { products } from "./products.js"; // Import the products array from products.js

// Function to render a single product card in the product grid
function renderProduct(product) {
  const productGrid = document.querySelector("#product-grid"); // Select the product grid element from the DOM

  // Append the product card HTML to the product grid using template literals
  productGrid.innerHTML += /*html*/ `
    <article class="product-card">
      <img class="product-card__image" src="${product.image}" alt="${product.name}" />
      <p class="product-card__category">${product.category}</p>
      <h2 class="product-card__name">${product.name}</h2>
      <p class="product-card__price">${product.price} DKK</p>
    </article>
  `;
}

// Function to render all products in the products array
function renderProducts() {
  for (const product of products) {
    renderProduct(product);
  }
}

// Call the renderProducts function to display all products on the page
renderProducts();
