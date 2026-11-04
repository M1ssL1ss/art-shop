const translations = {
  en: {
    gallery: "Gallery",
    stock: "Stock",
    author: "Author",
    instagram: "Instagram:",
    language: "Change language",

    size: "Size:",
    materials: "Materials:",
    price: "Price:",
    year: "Year:",
    cm: "cm",
    currency: "UAH",

    "art1-title": "Breakfast",
    "art1-description": "The painting is hand-painted and conveys the atmosphere of a peaceful morning and a calm mood.",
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

    size: "Розмір:",
    materials: "Матеріали:",
    price: "Ціна:",
    year: "Рік:",
    cm: "см",
    currency: "грн",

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
}

/* ПРИ КОЖНОМУ ВІДКРИТТІ НОВОЇ СТОРІНКИ */

document.addEventListener("DOMContentLoaded", () => {
  const savedLanguage = localStorage.getItem("siteLanguage") || "en";

  changeLanguage(savedLanguage);
});
