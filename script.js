
const menuItems = [
  { name: "Royal Burger", price: 850, category: "Burgers", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900" },
  { name: "Cheese Pizza", price: 1200, category: "Pizza", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900" },
  { name: "Creamy Pasta", price: 950, category: "Pasta", image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900" },
  { name: "French Fries", price: 400, category: "Sides", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=900" },
  { name: "Chocolate Cake", price: 550, category: "Desserts", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900" },
  { name: "Cold Coffee", price: 350, category: "Drinks", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900" }
];

let cart = [];

const menuContainer = document.querySelector("#menu-items");
const cartCount = document.querySelector("#cart-count");
const cartItems = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");

function renderMenu() {
  if (!menuContainer) return;

  menuContainer.innerHTML = menuItems.map((item, index) => `
    <article class="menu-card">
      <img src="${item.image}" alt="${item.name}">
      <div class="menu-card-content">
        <span>${item.category}</span>
        <h3>${item.name}</h3>
        <p>Rs. ${item.price.toLocaleString("en-PK")}</p>
        <button onclick="addToCart(${index})">Add to Cart</button>
      </div>
    </article>
  `).join("");
}

function addToCart(index) {
  const item = menuItems[index];
  const existing = cart.find(product => product.name === item.name);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  updateCart();
}

function changeQuantity(index, amount) {
  cart[index].quantity += amount;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  updateCart();
}

function updateCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cartCount) cartCount.textContent = count;
  if (cartTotal) cartTotal.textContent = `Rs. ${total.toLocaleString("en-PK")}`;

  if (cartItems) {
    cartItems.innerHTML = cart.length
      ? cart.map((item, index) => `
        <div class="cart-item">
          <span>${item.name}</span>
          <div>
            <button onclick="changeQuantity(${index}, -1)">−</button>
            ${item.quantity}
            <button onclick="changeQuantity(${index}, 1)">+</button>
          </div>
          <strong>Rs. ${(item.price * item.quantity).toLocaleString("en-PK")}</strong>
        </div>
      `).join("")
      : "<p>Your cart is empty.</p>";
  }
}

function showOrderMessage() {
  if (cart.length === 0) {
    alert("Please add something to your cart first!");
    return;
  }

  alert("Thank you! This is a demo website. No real order has been placed.");
}

document.addEventListener("DOMContentLoaded", () => {
  renderMenu();
  updateCart();

  const orderButton = document.querySelector("#order-button");
  if (orderButton) orderButton.addEventListener("click", showOrderMessage);

  const menuButton = document.querySelector("#menu-toggle");
  const nav = document.querySelector(".nav-links");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      nav.classList.toggle("active");
    });
  }
});
