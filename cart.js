/* ========================================= */
/*         БАЗА ТОВАРІВ У НАЯВНОСТІ          */
/* ========================================= */

const stockCatalog = {
  art1: {
    id: "art1",
    titleKey: "art1-title",
    defaultTitle: "Breakfast",
    price: 2900,
    size: "25 × 25",
    image: "images/art1.JPG",
    url: "art1.html",
  },
  art9: {
    id: "art9",
    titleKey: "art9-title",
    defaultTitle: "Fish in the Whirlpool",
    price: 3100,
    size: "50 × 40",
    image: "images/art9.JPG",
    url: "art9.html",
  },
  art6: {
    id: "art6",
    titleKey: "art6-title",
    defaultTitle: "Lemons",
    price: 3500, // Зміни ціну на актуальну для art6
    size: "30 × 40",
    image: "images/art6.PNG",
    url: "art6.html",
  },
  art12: {
    id: "art12",
    titleKey: "art12-title",
    defaultTitle: "Sicilian oranges",
    price: 5600,
    size: "25 × 25",
    image: "images/art12.PNG",
    url: "art12.html",
  },
};

/* ========================================= */
/*            СТАН КОШИКА                    */
/* ========================================= */

function getCart() {
  try {
    return JSON.parse(localStorage.getItem("artGalleryCart")) || [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("artGalleryCart", JSON.stringify(cart));
  updateCartUI();
}

function getLang() {
  return localStorage.getItem("siteLanguage") || "en";
}

function t(key, fallback) {
  const lang = getLang();
  if (typeof translations !== "undefined" && translations[lang] && translations[lang][key]) {
    return translations[lang][key];
  }
  return fallback;
}

/* ========================================= */
/*         ДІЇ З ТОВАРАМИ В КОШИКУ           */
/* ========================================= */

function addToCart(artId) {
  const product = stockCatalog[artId];
  if (!product) return;

  const cart = getCart();
  const exists = cart.some((item) => item.id === artId);

  if (!exists) {
    cart.push({ id: artId });
    saveCart(cart);
    showToast(t("toast-added", "Added to cart"));
  } else {
    openCart();
  }
}

function removeFromCart(artId) {
  const cart = getCart().filter((item) => item.id !== artId);
  saveCart(cart);
}

function openCart() {
  const drawer = document.getElementById("cart-drawer");
  const overlay = document.getElementById("cart-overlay");
  if (drawer && overlay) {
    drawer.classList.add("open");
    overlay.classList.add("open");
  }
}

function closeCart() {
  const drawer = document.getElementById("cart-drawer");
  const overlay = document.getElementById("cart-overlay");
  if (drawer && overlay) {
    drawer.classList.remove("open");
    overlay.classList.remove("open");
  }
}

/* ========================================= */
/*      СТВОРЕННЯ ІНТЕРФЕЙСУ КОШИКА          */
/* ========================================= */

function injectCartHTML() {
  if (document.getElementById("cart-drawer")) return;

  const cartHTML = `
    <div id="cart-overlay" class="cart-overlay" onclick="closeCart()"></div>

    <aside id="cart-drawer" class="cart-drawer" aria-hidden="true">
      <div class="cart-header">
        <h2 data-lang="cart-title">${t("cart-title", "Your Cart")}</h2>
        <button type="button" class="close-cart" onclick="closeCart()" aria-label="Close">×</button>
      </div>

      <div id="cart-items" class="cart-items"></div>

      <div id="cart-footer" class="cart-footer">
        <div class="cart-total-row">
          <span data-lang="cart-total">${t("cart-total", "Total:")}</span>
          <span id="cart-total-price">0 UAH</span>
        </div>

        <form id="checkout-form" class="checkout-form" onsubmit="submitOrder(event)">
          <input
            type="text"
            id="buyer-name"
            required
            placeholder="${t("placeholder-name", "Your Name")}"
            data-placeholder-lang="placeholder-name"
          />
          <input
            type="text"
            id="buyer-contact"
            required
            placeholder="${t("placeholder-contact", "Instagram / Telegram / Phone")}"
            data-placeholder-lang="placeholder-contact"
          />
          <button type="submit" class="checkout-btn" data-lang="checkout-btn">
            ${t("checkout-btn", "Place Order")}
          </button>
        </form>
      </div>
    </aside>

    <div id="cart-toast" class="cart-toast"></div>
  `;

  document.body.insertAdjacentHTML("beforeend", cartHTML);
}

/* ========================================= */
/*       ОНОВЛЕННЯ ВІДОБРАЖЕННЯ КОШИКА       */
/* ========================================= */

function updateCartUI() {
  const cart = getCart();
  const currency = t("currency", "UAH");
  const cm = t("cm", "cm");

  // 1. Лічильник на кнопці в шапці
  const badge = document.getElementById("cart-badge");
  if (badge) {
    badge.textContent = cart.length;
    badge.style.display = cart.length > 0 ? "inline-flex" : "none";
  }

  // 2. Стан усіх кнопок "Додати в кошик" на сторінці
  document.querySelectorAll("[data-add-to-cart]").forEach((btn) => {
    const id = btn.dataset.addToCart;
    const inCart = cart.some((item) => item.id === id);

    if (inCart) {
      btn.classList.add("in-cart");
      btn.textContent = t("in-cart", "In cart ✓");
    } else {
      btn.classList.remove("in-cart");
      btn.textContent = t("add-to-cart", "Add to cart");
    }
  });

  // 3. Вміст висувної панелі кошика
  const itemsContainer = document.getElementById("cart-items");
  const footer = document.getElementById("cart-footer");
  const totalPriceEl = document.getElementById("cart-total-price");

  if (!itemsContainer || !footer) return;

  if (cart.length === 0) {
    footer.style.display = "none";
    itemsContainer.innerHTML = `
      <div class="cart-empty">
        <p data-lang="cart-empty">${t("cart-empty", "Your cart is currently empty.")}</p>
        <a href="stock.html" class="cart-empty-link" data-lang="go-to-stock">
          ${t("go-to-stock", "Explore available works")}
        </a>
      </div>
    `;
    return;
  }

  footer.style.display = "block";
  let total = 0;

  itemsContainer.innerHTML = cart
    .map((item) => {
      const product = stockCatalog[item.id];
      if (!product) return "";
      total += product.price;
      const title = t(product.titleKey, product.defaultTitle);

      return `
        <div class="cart-item">
          <a href="${product.url}" class="cart-item-img-link">
            <img src="${product.image}" alt="${title}" />
          </a>
          <div class="cart-item-info">
            <a href="${product.url}" class="cart-item-title">${title}</a>
            <span class="cart-item-meta">${product.size} ${cm}</span>
            <span class="cart-item-price">${product.price} ${currency}</span>
          </div>
          <button
            type="button"
            class="cart-item-remove"
            onclick="removeFromCart('${product.id}')"
            title="${t("remove", "Remove")}"
          >×</button>
        </div>
      `;
    })
    .join("");

  if (totalPriceEl) {
    totalPriceEl.textContent = `${total} ${currency}`;
  }
}

/* ========================================= */
/*          ОФОРМЛЕННЯ ЗАМОВЛЕННЯ            */
/* ========================================= */

function submitOrder(event) {
  event.preventDefault();

  const name = document.getElementById("buyer-name").value.trim();
  const contact = document.getElementById("buyer-contact").value.trim();
  const cart = getCart();
  if (!name || !contact || cart.length === 0) return;

  const currency = t("currency", "UAH");
  let total = 0;
  const titles = cart.map((item) => {
    const p = stockCatalog[item.id];
    total += p.price;
    return `${t(p.titleKey, p.defaultTitle)} (${p.price} ${currency})`;
  });

  // Очищаємо кошик після оформлення
  localStorage.removeItem("artGalleryCart");
  document.getElementById("checkout-form").reset();
  updateCartUI();

  const itemsContainer = document.getElementById("cart-items");
  const footer = document.getElementById("cart-footer");
  footer.style.display = "none";

  itemsContainer.innerHTML = `
    <div class="order-success">
      <h3>${t("order-success-title", "Thank you for your order!")}</h3>
      <p>${t("order-success-text", "I will contact you shortly via")} <b>${contact}</b>.</p>
      <div class="order-summary">
        <small>${titles.join("<br>")}</small>
        <p><b>${t("cart-total", "Total:")} ${total} ${currency}</b></p>
      </div>
    </div>
  `;
}

/* ========================================= */
/*         СПЛИВАЮЧЕ ПОВІДОМЛЕННЯ            */
/* ========================================= */

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("cart-toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

/* ========================================= */
/*             ІНІЦІАЛІЗАЦІЯ                 */
/* ========================================= */

document.addEventListener("DOMContentLoaded", () => {
  injectCartHTML();
  updateCartUI();
});