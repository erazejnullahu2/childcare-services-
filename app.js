"use strict";

// Little Nest demo: shared behaviors for all five static pages.
const menuButton = document.querySelector(".menu-toggle");
const mainNavigation = document.querySelector(".primary-nav");

if (menuButton && mainNavigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = mainNavigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

// Data objects + array methods: the testimonials are rendered from reusable data.
const testimonials = [
  { quote: "Që nga dita e parë, e dimë se vajza jonë është në duar të sigurta. Ajo kthehet në shtëpi plot histori dhe ide të reja.", name: "Elira K.", role: "Prind i një fëmije 3 vjeç" },
  { quote: "Na pëlqen mënyra si ekipi dëgjon nevojat tona dhe e ndihmon djalin të ndihet i sigurt në grup.", name: "Arben M.", role: "Prind i një fëmije 4 vjeç" },
  { quote: "Çdo javë shohim sa shumë gjëra të reja zbulon. Komunikimi i përditshëm  na jep qetësi.", name: "Bora L.", role: "Prind i një fëmije 2 vjeç" },
];
let currentTestimonial = 0;
const quoteElement = document.querySelector("[data-quote]");
const quoteName = document.querySelector("[data-quote-name]");

function showTestimonial(index) {
  currentTestimonial = (index + testimonials.length) % testimonials.length;
  const testimonial = testimonials[currentTestimonial];
  
  if (quoteElement && quoteName) {
    quoteElement.textContent = testimonial.quote;
    quoteName.textContent = testimonial.name;
    document.querySelector("[data-quote-role]").textContent = testimonial.role;
  }
}

document.querySelector("[data-testimonial-prev]")?.addEventListener("click", () => showTestimonial(currentTestimonial - 1));
document.querySelector("[data-testimonial-next]")?.addEventListener("click", () => showTestimonial(currentTestimonial + 1));

// Filter the program cards using filter() and update button accessibility state.
const filterButtons = document.querySelectorAll("[data-filter]");
const programCards = [...document.querySelectorAll("[data-age]")];
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedAge = button.dataset.filter;
    filterButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    const visibleCards = programCards.filter((card) => selectedAge === "all" || card.dataset.age === selectedAge);
    programCards.forEach((card) => { card.hidden = !visibleCards.includes(card); });
    const emptyState = document.querySelector("[data-empty]");
    if (emptyState) emptyState.hidden = visibleCards.length > 0;
  });
});

// Small client-side validation: no personal information is sent or stored.
const bookingForm = document.querySelector("#booking-form");
if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = bookingForm.elements.parentName.value.trim();
    const email = bookingForm.elements.email.value.trim();
    const age = bookingForm.elements.childAge.value;
    const consent = document.querySelector("#consent").checked;
    const errors = {
      name: name.length >= 2 ? "" : "Shkruaj një emër me së paku 2 shkronja.",
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Shkruaj një email të vlefshëm.",
      age: age ? "" : "Zgjidh grupmoshën.",
      consent: consent ? "" : "Duhet të japësh pëlqimin për këtë kërkesë demonstrimi.",
    };
    document.querySelector("#name-error").textContent = errors.name;
    document.querySelector("#email-error").textContent = errors.email;
    document.querySelector("#age-error").textContent = errors.age;
    document.querySelector("#consent-error").textContent = errors.consent;
    const firstInvalid = bookingForm.querySelector(".error:not(:empty)");
    if (firstInvalid) {
      const fieldIds = { "name-error": "parent-name", "email-error": "email", "age-error": "child-age", "consent-error": "consent" };
      const associatedField = document.getElementById(fieldIds[firstInvalid.id]);
      associatedField?.focus();
      return;
    }
    const feedback = document.querySelector("#form-feedback");
    feedback.textContent = `Faleminderit, ${name}! Kërkesa u kontrollua me sukses. Ky prototip nuk dërgon apo ruan të dhëna.`;
    feedback.hidden = false;
    bookingForm.reset();
    // Callback example: clear the friendly status after several seconds.
    window.setTimeout(() => { feedback.hidden = true; }, 7000);
  });
}

// reduce() example for a compact aggregate used by the page and developer console.
const programSummary = programCards.reduce((summary, card) => {
  summary[card.dataset.age] = (summary[card.dataset.age] || 0) + 1;
  return summary;
}, {});
console.log("Little Nest program cards by age group:", programSummary);

// jQuery enhancement for the homepage FAQ: keep one answer open at a time.
// The native <details>/<summary> controls remain usable if jQuery is unavailable.
if (window.jQuery) {
  jQuery(".faq-list details").on("toggle", function () {
    if (this.open) {
      jQuery(this).siblings("details[open]").prop("open", false);
    }
  });
}




// Filtrimi i programeve sipas moshës (Personi 3)
const filterButtons = document.querySelectorAll("[data-filter]");
const programCards = [...document.querySelectorAll("[data-age]")];

filterButtons.forEach((item) => {
  item.setAttribute("aria-pressed", String(item === button));
});

const visibleCards = programCards.filter((card) => {
  return selectedAge === "all" || card.dataset.age === selectedAge;
});

programCards.forEach((card) => {
  card.hidden = !visibleCards.includes(card);
});

const emptyState = document.querySelector("[data-empty]");

if (emptyState) {
  emptyState.hidden = visibleCards.length >0;
}
