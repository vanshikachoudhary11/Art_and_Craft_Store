// ------------------- CART LOGIC ---------------------

function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(product) {
  const cart = getCart();
  cart.push(product);
  saveCart(cart);
  alert("Added to cart!");
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  loadCartItems();
}

// ------------------- PRODUCT PAGE -------------------

function setupProductPage() {
  const addBtn = document.querySelector("#add-to-cart-btn");
  if (!addBtn) return;

  const product = {
    name: "Handmade Pottery Bowl",
    price: 32.0,
    image: "https://via.placeholder.com/300"
  };

  addBtn.addEventListener("click", () => addToCart(product));
}

// ------------------- CART PAGE ----------------------

function loadCartItems() {
  const container = document.querySelector("#cart-items");
  const totalDisplay = document.querySelector("#cart-total");
  if (!container) return;

  const cart = getCart();
  container.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <p><strong>${item.name}</strong> - $${item.price.toFixed(2)}</p>
      <button onclick="removeFromCart(${index})">Remove</button>
    `;
    container.appendChild(div);
  });

  totalDisplay.textContent = `Total: $${total.toFixed(2)}`;
}

// ------------------- LOGIN / SIGNUP ------------------

function signupUser(event) {
  event.preventDefault();

  const name = document.querySelector("#signup-name").value;
  const email = document.querySelector("#signup-email").value;
  const password = document.querySelector("#signup-password").value;

  if (!name || !email || !password) {
    alert("Please fill all fields.");
    return;
  }

  const user = { name, email, password };
  localStorage.setItem("user", JSON.stringify(user));
  alert("Signup successful! Please login.");
  window.location.href = "login.html";
}

function loginUser(event) {
  event.preventDefault();

  const email = document.querySelector("#login-email").value;
  const password = document.querySelector("#login-password").value;

  const storedUser = JSON.parse(localStorage.getItem("user"));

  if (!storedUser || storedUser.email !== email || storedUser.password !== password) {
    alert("Invalid email or password.");
    return;
  }

  alert("Login successful!");
  window.location.href = "index.html";
}

// ------------------- INIT ----------------------------

document.addEventListener("DOMContentLoaded", () => {
  setupProductPage();

  if (document.querySelector("#cart-items")) loadCartItems();

  const loginForm = document.querySelector("#login-form");
  if (loginForm) loginForm.addEventListener("submit", loginUser);

  const signupForm = document.querySelector("#signup-form");
  if (signupForm) signupForm.addEventListener("submit", signupUser);
});
// Detect category from URL
function filterProductsByCategory() {
  const urlParams = new URLSearchParams(window.location.search);
  const category = urlParams.get("category");

  if (category) {
    alert("Filtering products for category: " + category);
    // You can extend this to filter product list dynamically
  }
}

document.addEventListener("DOMContentLoaded", () => {
  filterProductsByCategory(); // activate category filter
});
