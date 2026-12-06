// Form & Found — mini shop with a persistent, interactive cart.
"use strict";

const CART_STORAGE_KEY = "form_found_cart";

// Product data is intentionally stored as JavaScript objects.
// Prices remain numbers and are formatted only when displayed.
const products = [
  { id: 1, name: "Daily Journal", price: 320, category: "Desk", detail: "A place for your thoughts", icon: "📓", color: "#e8e2d5" },
  { id: 2, name: "Ceramic Mug", price: 280, category: "Home", detail: "Slow mornings, made better", icon: "☕", color: "#e9d7c8" },
  { id: 3, name: "Canvas Tote", price: 450, category: "Carry", detail: "Your everyday plus-one", icon: "👜", color: "#dce6dc" },
  { id: 4, name: "Desk Plant", price: 190, category: "Desk", detail: "A little green companion", icon: "🪴", color: "#dce8d9" },
  { id: 5, name: "Scented Candle", price: 390, category: "Home", detail: "A softer kind of evening", icon: "🕯️", color: "#eee1d1" },
  { id: 6, name: "Travel Bottle", price: 520, category: "Carry", detail: "Refill, reuse, repeat", icon: "🧴", color: "#dce5ec" },
  { id: 7, name: "Pocket Planner", price: 240, category: "Desk", detail: "Small plans, big ideas", icon: "📔", color: "#e8dfeb" },
  { id: 8, name: "Soft Throw", price: 890, category: "Lifestyle", detail: "A cosy corner essential", icon: "🧶", color: "#e9dfd5" }
];

const productGrid = document.getElementById("product-grid");
const cartItems = document.getElementById("cart-items");
const categoryFilter = document.getElementById("category-filter");
const checkoutButton = document.getElementById("checkout-button");
const checkoutDialog = document.getElementById("checkout-dialog");

let cart = loadCart();

function formatMoney(amount) {
  return amount.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2
  });
}

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "{}");
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return {};

    const validCart = {};
    Object.entries(saved).forEach(([id, quantity]) => {
      const productExists = products.some((product) => product.id === Number(id));
      if (productExists && Number.isInteger(quantity) && quantity > 0) {
        validCart[id] = quantity;
      }
    });
    return validCart;
  } catch (error) {
    return {};
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    // The cart still works for this page session if storage is unavailable.
    console.warn("Cart could not be saved in this browser.", error);
  }
}

function renderProducts() {
  const selectedCategory = categoryFilter.value;
  const visibleProducts = selectedCategory === "all"
    ? products
    : products.filter((product) => product.category === selectedCategory);

  productGrid.replaceChildren();
  document.getElementById("product-count").textContent =
    `${visibleProducts.length} ${visibleProducts.length === 1 ? "OBJECT" : "OBJECTS"}`;

  if (visibleProducts.length === 0) {
    const empty = document.createElement("p");
    empty.className = "no-products";
    empty.textContent = "No products in this category.";
    productGrid.append(empty);
    return;
  }

  visibleProducts.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const art = document.createElement("div");
    art.className = "product-art";
    art.style.setProperty("--product-bg", product.color);

    const category = document.createElement("span");
    category.className = "product-category";
    category.textContent = product.category.toUpperCase();

    const icon = document.createElement("span");
    icon.className = "product-emoji";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = product.icon;
    art.append(category, icon);

    const info = document.createElement("div");
    info.className = "product-info";

    const nameBlock = document.createElement("div");
    const name = document.createElement("h3");
    name.textContent = product.name;
    const detail = document.createElement("p");
    detail.textContent = product.detail;
    nameBlock.append(name, detail);

    const price = document.createElement("strong");
    price.className = "product-price";
    price.textContent = formatMoney(product.price);
    info.append(nameBlock, price);

    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.className = "add-button";
    addButton.dataset.productId = String(product.id);
    addButton.textContent = cart[product.id] ? `Add another · ${cart[product.id]} in bag` : "＋ Add to bag";

    card.append(art, info, addButton);
    productGrid.append(card);
  });
}

function addToCart(id) {
  const product = products.find((item) => item.id === Number(id));
  if (!product) return;
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  renderAll();
}

function changeQuantity(id, delta) {
  const product = products.find((item) => item.id === Number(id));
  if (!product || !cart[id]) return;

  cart[id] += delta;
  if (cart[id] <= 0) {
    delete cart[id];
  }
  saveCart();
  renderAll();
}

function removeItem(id) {
  if (!Object.prototype.hasOwnProperty.call(cart, id)) return;
  delete cart[id];
  saveCart();
  renderAll();
}

function getTotals() {
  const subtotal = Object.keys(cart).reduce((sum, id) => {
    const product = products.find((item) => item.id === Number(id));
    return product ? sum + product.price * cart[id] : sum;
  }, 0);

  const delivery = subtotal > 0 && subtotal < 500 ? 40 : 0;
  return { subtotal, delivery, total: subtotal + delivery };
}

function getItemCount() {
  return Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
}

function renderCart() {
  cartItems.replaceChildren();
  const ids = Object.keys(cart).filter((id) => cart[id] > 0);

  const itemCount = getItemCount();
  document.getElementById("header-cart-count").textContent = String(itemCount);
  document.getElementById("cart-item-label").textContent =
    `${itemCount} ${itemCount === 1 ? "ITEM" : "ITEMS"}`;

  if (ids.length === 0) {
    const empty = document.createElement("div");
    empty.className = "cart-empty";

    const icon = document.createElement("span");
    icon.className = "empty-bag";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = "＋";

    const title = document.createElement("h3");
    title.textContent = "Your bag is waiting.";

    const copy = document.createElement("p");
    copy.textContent = "Add something lovely from the collection.";

    empty.append(icon, title, copy);
    cartItems.append(empty);
  } else {
    ids.forEach((id) => {
      const product = products.find((item) => item.id === Number(id));
      if (!product) return;

      const line = document.createElement("div");
      line.className = "cart-line";

      const thumb = document.createElement("span");
      thumb.className = "cart-thumb";
      thumb.style.setProperty("--product-bg", product.color);
      thumb.textContent = product.icon;
      thumb.setAttribute("aria-hidden", "true");

      const info = document.createElement("div");
      info.className = "cart-line-info";

      const name = document.createElement("h3");
      name.textContent = product.name;

      const unitPrice = document.createElement("p");
      unitPrice.textContent = formatMoney(product.price);

      const controls = document.createElement("div");
      controls.className = "quantity-controls";

      const minus = document.createElement("button");
      minus.type = "button";
      minus.dataset.action = "decrease";
      minus.dataset.id = id;
      minus.setAttribute("aria-label", `Decrease ${product.name} quantity`);
      minus.textContent = "−";

      const quantity = document.createElement("span");
      quantity.textContent = String(cart[id]);

      const plus = document.createElement("button");
      plus.type = "button";
      plus.dataset.action = "increase";
      plus.dataset.id = id;
      plus.setAttribute("aria-label", `Increase ${product.name} quantity`);
      plus.textContent = "+";

      controls.append(minus, quantity, plus);
      info.append(name, unitPrice, controls);

      const right = document.createElement("div");
      const lineTotal = document.createElement("strong");
      lineTotal.className = "cart-line-total";
      lineTotal.textContent = formatMoney(product.price * cart[id]);

      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "remove-item";
      remove.dataset.action = "remove";
      remove.dataset.id = id;
      remove.setAttribute("aria-label", `Remove ${product.name} from cart`);
      remove.textContent = "×";

      right.append(lineTotal, remove);
      line.append(thumb, info, right);
      cartItems.append(line);
    });
  }

  const totals = getTotals();
  document.getElementById("subtotal").textContent = formatMoney(totals.subtotal);
  document.getElementById("delivery").textContent = formatMoney(totals.delivery);
  document.getElementById("grand-total").textContent = formatMoney(totals.total);

  const deliveryNote = document.getElementById("delivery-note");
  if (totals.subtotal === 0) {
    deliveryNote.textContent = "Add items to see delivery details.";
  } else if (totals.subtotal < 500) {
    deliveryNote.textContent = `Add ${formatMoney(500 - totals.subtotal)} more for free delivery.`;
  } else {
    deliveryNote.textContent = "You've unlocked free delivery.";
  }

  checkoutButton.disabled = itemCount === 0;
}

function renderCheckoutPreview() {
  const dialogItems = document.getElementById("dialog-items");
  dialogItems.replaceChildren();

  Object.keys(cart).forEach((id) => {
    const product = products.find((item) => item.id === Number(id));
    if (!product || cart[id] <= 0) return;

    const row = document.createElement("div");
    row.className = "dialog-item";

    const label = document.createElement("span");
    label.textContent = `${product.name} × ${cart[id]}`;

    const amount = document.createElement("strong");
    amount.textContent = formatMoney(product.price * cart[id]);

    row.append(label, amount);
    dialogItems.append(row);
  });

  const totals = getTotals();
  document.getElementById("dialog-subtotal").textContent = formatMoney(totals.subtotal);
  document.getElementById("dialog-delivery").textContent = formatMoney(totals.delivery);
  document.getElementById("dialog-total").textContent = formatMoney(totals.total);
}

function renderAll() {
  renderProducts();
  renderCart();
}

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-product-id]");
  if (!button) return;
  addToCart(button.dataset.productId);
});

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const { action, id } = button.dataset;
  if (action === "increase") addToCart(id);
  if (action === "decrease") changeQuantity(id, -1);
  if (action === "remove") removeItem(id);
});

categoryFilter.addEventListener("change", renderProducts);

checkoutButton.addEventListener("click", () => {
  if (getItemCount() === 0) return;
  renderCheckoutPreview();
  checkoutDialog.showModal();
});

function closeCheckoutDialog() {
  if (checkoutDialog.open) checkoutDialog.close();
}

document.getElementById("close-dialog").addEventListener("click", closeCheckoutDialog);
document.getElementById("done-dialog").addEventListener("click", closeCheckoutDialog);

// Clicking the shaded backdrop closes the preview, but clicking inside does not.
checkoutDialog.addEventListener("click", (event) => {
  if (event.target === checkoutDialog) closeCheckoutDialog();
});

document.getElementById("year").textContent = String(new Date().getFullYear());
renderAll();
