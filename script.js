// Glamorris Gems — shop and cart.
// The cart is saved in the visitor's browser (localStorage) so it stays when they change pages.

const CART_KEY = "glamorris-cart";

function money(amount) {
  return "$" + amount.toFixed(2);
}

function findProduct(id) {
  return PRODUCTS.find(function (p) { return p.id === id; });
}

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY)) || {};
    // Drop anything that is no longer in the product list.
    const cart = {};
    Object.keys(saved).forEach(function (id) {
      const qty = parseInt(saved[id], 10);
      if (findProduct(id) && qty > 0) cart[id] = qty;
    });
    return cart;
  } catch (e) {
    return {};
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (e) {
    // Storage can be blocked in some private browsing modes; the cart still works on this page.
  }
}

function totalPairs(cart) {
  return Object.values(cart).reduce(function (sum, qty) { return sum + qty; }, 0);
}

// Any mix of pairs counts toward a bundle: every full bundle gets the bundle price,
// the leftover pairs are full price.
function priceFor(pairs) {
  const bundles = Math.floor(pairs / SHOP.bundleSize);
  const singles = pairs % SHOP.bundleSize;
  return bundles * SHOP.bundlePrice + singles * SHOP.singlePrice;
}

function updateCartCount(cart) {
  document.querySelectorAll(".cart-count").forEach(function (el) {
    el.textContent = totalPairs(cart);
  });
}

function addToCart(id, button) {
  const cart = loadCart();
  cart[id] = (cart[id] || 0) + 1;
  saveCart(cart);
  updateCartCount(cart);
  if (button) {
    button.textContent = "Added!";
    setTimeout(function () { button.textContent = "Add to cart"; }, 1200);
  }
}

function changeQty(id, change) {
  const cart = loadCart();
  cart[id] = (cart[id] || 0) + change;
  if (cart[id] <= 0) delete cart[id];
  saveCart(cart);
  renderCart();
}

function removeItem(id) {
  const cart = loadCart();
  delete cart[id];
  saveCart(cart);
  renderCart();
}

// ---------- Home page: product grid ----------
function renderProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;
  grid.innerHTML = "";

  if (PRODUCTS.length === 0) {
    const msg = document.createElement("p");
    msg.className = "empty-message";
    msg.textContent = "New designs are on their way. Check back soon!";
    grid.appendChild(msg);
    return;
  }

  PRODUCTS.forEach(function (product) {
    const card = document.createElement("article");
    card.className = "product-card";

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.alt || product.name;
    img.loading = "lazy";

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = money(SHOP.singlePrice);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "button small";
    button.textContent = "Add to cart";
    button.addEventListener("click", function () { addToCart(product.id, button); });

    card.append(img, name, price, button);
    grid.appendChild(card);
  });
}

// ---------- Cart page ----------
function renderCart() {
  const list = document.getElementById("cart-items");
  if (!list) return;

  const cart = loadCart();
  updateCartCount(cart);
  list.innerHTML = "";

  const ids = Object.keys(cart);
  const summary = document.getElementById("cart-summary");

  if (ids.length === 0) {
    const msg = document.createElement("p");
    msg.className = "empty-message";
    msg.textContent = "Your cart is empty.";
    list.appendChild(msg);
    summary.hidden = true;
    return;
  }

  ids.forEach(function (id) {
    const product = findProduct(id);
    const qty = cart[id];

    const row = document.createElement("div");
    row.className = "cart-row";

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.alt || product.name;

    const info = document.createElement("div");
    info.className = "cart-info";
    const name = document.createElement("h3");
    name.textContent = product.name;
    const each = document.createElement("p");
    each.textContent = money(SHOP.singlePrice) + " each";
    info.append(name, each);

    const controls = document.createElement("div");
    controls.className = "qty-controls";
    const minus = document.createElement("button");
    minus.type = "button";
    minus.textContent = "−";
    minus.setAttribute("aria-label", "One less " + product.name);
    minus.addEventListener("click", function () { changeQty(id, -1); });
    const count = document.createElement("span");
    count.textContent = qty;
    const plus = document.createElement("button");
    plus.type = "button";
    plus.textContent = "+";
    plus.setAttribute("aria-label", "One more " + product.name);
    plus.addEventListener("click", function () { changeQty(id, 1); });
    controls.append(minus, count, plus);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove";
    remove.textContent = "Remove";
    remove.addEventListener("click", function () { removeItem(id); });

    row.append(img, info, controls, remove);
    list.appendChild(row);
  });

  const pairs = totalPairs(cart);
  const regular = pairs * SHOP.singlePrice;
  const total = priceFor(pairs);
  const savings = regular - total;

  summary.hidden = false;
  document.getElementById("summary-qty").textContent = pairs;
  document.getElementById("summary-regular").textContent = money(regular);
  document.getElementById("summary-total").textContent = money(total);
  document.getElementById("savings-row").hidden = savings <= 0;
  document.getElementById("summary-savings").textContent = "-" + money(savings);

  const tip = document.getElementById("bundle-tip");
  const toNextBundle = SHOP.bundleSize - (pairs % SHOP.bundleSize);
  if (toNextBundle < SHOP.bundleSize) {
    tip.hidden = false;
    const pairWord = "pair" + (toNextBundle === 1 ? "" : "s");
    tip.textContent = pairs < SHOP.bundleSize
      ? "Add " + toNextBundle + " more " + pairWord + " to get " + SHOP.bundleSize + " for $" + SHOP.bundlePrice + "."
      : "Add " + toNextBundle + " more " + pairWord + " to complete another " + SHOP.bundleSize + " for $" + SHOP.bundlePrice + " bundle.";
  } else {
    tip.hidden = true;
  }

  const freeShipping = total > SHOP.freeShippingOver;
  document.getElementById("shipping-row").hidden = !freeShipping;
  const shipTip = document.getElementById("shipping-tip");
  shipTip.hidden = freeShipping;
  if (!freeShipping) {
    // How many more pairs until the order is over the free shipping amount
    let more = 1;
    while (priceFor(pairs + more) <= SHOP.freeShippingOver) more++;
    shipTip.textContent = "Add " + more + " more pair" + (more === 1 ? "" : "s") +
      " to get free shipping (orders over $" + SHOP.freeShippingOver + ").";
  }

  document.getElementById("checkout-button").hidden = !SHOP.checkoutReady;
  document.getElementById("checkout-soon").hidden = SHOP.checkoutReady;
}

// ---------- Sparkles in the top banner ----------
function fillSparkles(box, count, minSize, maxSize, minDur, maxDur) {
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.className = "sparkle";
    s.style.left = (Math.random() * 100) + "%";
    s.style.top = (Math.random() * 100) + "%";
    s.style.setProperty("--size", (minSize + Math.random() * (maxSize - minSize)) + "px");
    s.style.setProperty("--dur", (minDur + Math.random() * (maxDur - minDur)) + "s");
    s.style.setProperty("--delay", (Math.random() * maxDur) + "s");
    box.appendChild(s);
  }
}

function addSparkles() {
  // Bright sparkles in the top banner
  const hero = document.querySelector(".sparkles");
  if (hero) fillSparkles(hero, 28, 6, 18, 2, 5);

  // Softer silver twinkles across the rest of the page, each one every few seconds
  const page = document.createElement("div");
  page.className = "page-sparkles";
  page.setAttribute("aria-hidden", "true");
  document.body.prepend(page);
  fillSparkles(page, 22, 5, 11, 4, 8);
}

// ---------- Start ----------
addSparkles();
document.querySelectorAll(".year").forEach(function (el) {
  el.textContent = new Date().getFullYear();
});
updateCartCount(loadCart());
renderProducts();
renderCart();
