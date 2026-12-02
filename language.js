const translations = {
  en: {
    gallery: "Gallery",
    stock: "Stock",
    author: "Author",
    instagram: "Instagram:",
    language: "Change language",
    back: "Back",

    size: "Size:",
    materials: "Materials:",
    price: "Price:",
    year: "Year:",
    cm: "cm",
    currency: "UAH",

    // Кошик
    "add-to-cart": "Add to cart",
    "in-cart": "In cart ✓",
    "toast-added": "Painting added to cart",
    "cart-title": "Your Cart",
    "cart-total": "Total:",
    "cart-empty": "Your cart is currently empty.",
    "go-to-stock": "Explore available works",
    "placeholder-name": "Your Name",
    "placeholder-contact": "Instagram / Telegram / Phone",
    "checkout-btn": "Request Order",
    "order-success-title": "Thank you for your request!",
    "order-success-text": "I will reach out to you soon via",
    remove: "Remove",

    "art1-title": "Breakfast",
    "art1-description":
      "The painting is hand-painted and conveys the atmosphere of a peaceful morning and a calm mood.",
    "art1-materials": "canvas, oil paints",

    "art2-title": "Summer",
    "art2-description": "An original handmade painting.",
    "art2-materials": "canvas, oil paints",

    "art3-title": "Lemons",
    "art3-description": "An original handmade painting.",
    "art3-materials": "canvas, oil paints",

    "art12-title": "Sicilian oranges",
    "art12-description":
      "This painting was created in the summer of 2024. It captures the atmosphere of a warm, sunny day and the vivid sensation of the taste of oranges.",
    "art12-materials": "canvas, oil paints",

    "art9-title": "Fish in the Whirlpool",
    "art9-description":
      "This painting symbolizes inner peace and the feeling of not being alone.",
    "art9-materials": "canvas, acrylic",
  },

  ua: {
    gallery: "Галерея",
    stock: "В наявності",
    author: "Автор",
    instagram: "Instagram:",
    language: "Змінити мову",
    back: "Назад",

    size: "Розмір:",
    materials: "Матеріали:",
    price: "Ціна:",
    year: "Рік:",
    cm: "см",
    currency: "грн",

    // Кошик
    "add-to-cart": "Додати в кошик",
    "in-cart": "У кошику ✓",
    "toast-added": "Картину додано до кошика",
    "cart-title": "Кошик",
    "cart-total": "Разом:",
    "cart-empty": "Ваш кошик поки порожній.",
    "go-to-stock": "Переглянути роботи в наявності",
    "placeholder-name": "Ваше ім'я",
    "placeholder-contact": "Instagram / Telegram / Телефон",
    "checkout-btn": "Оформити замовлення",
    "order-success-title": "Дякую за замовлення!",
    "order-success-text": "Я зв'яжуся з вами найближчим часом за контактом",
    remove: "Видалити",

    "art1-title": "Breakfast",
    "art1-description":
      "Картина написана вручну, передає атмосферу спокійного ранку та спокійного настрою.",
    "art1-materials": "полотно, олійні фарби",

    "art2-title": "Літо",
    "art2-description": "Авторська картина, виконана вручну.",
    "art2-materials": "полотно, олійні фарби",

    "art3-title": "Натюрморт",
    "art3-description": "Авторська картина, виконана вручну.",
    "art3-materials": "полотно, олійні фарби",

    "art12-title": "Sicilian oranges",
    "art12-description":
      "Ця картина була написана влітку 2024 року. Вона передає атмосферу теплого сонячного дня та яскравого відчуття смаку апельсинів.",
    "art12-materials": "полотно, олійні фарби",

    "art9-title": "Fish in the Whirlpool",
    "art9-description":
      "Ця картина символізує душевний спокій та відчуття що ти не сам.",
    "art9-materials": "полотно, акрил",
  },
};

/* ЗМІНА МОВИ */

function changeLanguage(language) {
  localStorage.setItem("siteLanguage", language);

  document.documentElement.lang = language === "ua" ? "uk" : "en";

  document.querySelectorAll("[data-lang]").forEach((element) => {
    const key = element.dataset.lang;

    if (translations[language][key] !== undefined) {
      element.textContent = translations[language][key];
    }
  });
  if (typeof updateCartUI === "function") {
    updateCartUI();
  }
}

/* ПРИ КОЖНОМУ ВІДКРИТТІ НОВОЇ СТОРІНКИ */

document.addEventListener("DOMContentLoaded", () => {
  const savedLanguage = localStorage.getItem("siteLanguage") || "en";

  changeLanguage(savedLanguage);
});
