// Product data: edit these objects to practise changing names and prices.
const products = [
  { id: 1, name: "Wireless Headphones", price: 1199, category: "Audio", icon: "🎧" },
  { id: 2, name: "Mechanical Keyboard", price: 899, category: "Accessories", icon: "⌨️" },
  { id: 3, name: "Wireless Mouse", price: 499, category: "Accessories", icon: "🖱️" },
  { id: 4, name: "Smart Watch", price: 1499, category: "Wearables", icon: "⌚" },
  { id: 5, name: "Bluetooth Speaker", price: 999, category: "Audio", icon: "🔊" },
  { id: 6, name: "Fitness Band", price: 799, category: "Wearables", icon: "📟" }
];

let cart = [];

const productArea = document.querySelector("#products");
const cartArea = document.querySelector("#cart-items");
const totalArea = document.querySelector("#cart-total");
const countArea = document.querySelector("#cart-count");
const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const resultCount = document.querySelector("#result-count");
const emptyMessage = document.querySelector("#empty-message");
const message = document.querySelector("#message");

const formatRupees = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);

function displayProducts() {
  const keyword = searchInput.value.trim().toLowerCase();
  const category = categorySelect.value;

  const filteredProducts = products.filter((product) => {
    const matchesName = product.name.toLowerCase().includes(keyword);
    const matchesCategory = category === "all" || product.category === category;
    return matchesName && matchesCategory;
  });

  productArea.innerHTML = filteredProducts.map((product) => `
    <article class="product-card">
      <div class="product-icon" aria-hidden="true">${product.icon}</div>
      <h3>${product.name}</h3>
      <p class="product-category">${product.category}</p>
      <div class="product-bottom">
        <span class="price">${formatRupees(product.price)}</span>
        <button class="button button-primary" data-add="${product.id}" type="button">
          Add to cart
        </button>
      </div>
    </article>
  `).join("");

  resultCount.textContent = `${filteredProducts.length} product(s)`;
  emptyMessage.hidden = filteredProducts.length !== 0;
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  cart.push(product);
  message.textContent = `${product.name} added to your cart.`;
  displayCart();
}

function removeFromCart(cartIndex) {
  cart.splice(cartIndex, 1);
  message.textContent = "Item removed from your cart.";
  displayCart();
}

function displayCart() {
  if (cart.length === 0) {
    cartArea.innerHTML = '<p class="muted">Your cart is empty. Add a product to get started.</p>';
  } else {
    cartArea.innerHTML = cart.map((item, index) => `
      <div class="cart-row">
        <p>${item.name} <small>· ${formatRupees(item.price)}</small></p>
        <button class="button button-light" data-remove="${index}" type="button">Remove</button>
      </div>
    `).join("");
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  totalArea.textContent = formatRupees(total);
  countArea.textContent = cart.length;
}

// Event delegation: one listener handles product buttons.
productArea.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(Number(button.dataset.add));
});

cartArea.addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove]");
  if (button) removeFromCart(Number(button.dataset.remove));
});

searchInput.addEventListener("input", displayProducts);
categorySelect.addEventListener("change", displayProducts);

document.querySelector("#clear-cart").addEventListener("click", () => {
  cart = [];
  message.textContent = "Cart cleared.";
  displayCart();
});

document.querySelector("#checkout").addEventListener("click", () => {
  message.textContent = cart.length
    ? "Demo checkout complete. No payment or real order was made."
    : "Your cart is empty. Add a product first.";
});

displayProducts();
displayCart();
