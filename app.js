"use strict";

// Menyja për telefon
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

// Datë e formatuar për elementet që kanë data-today
const todayElements = document.querySelectorAll("[data-today]");
const today = new Intl.DateTimeFormat("sq-XK", {
  day: "numeric",
  month: "long",
  year: "numeric",
}).format(new Date());

todayElements.forEach((element) => {
  element.textContent = today;
});

const testimonials = [
  {
    quote:
      "Që nga dita e parë, e dimë se vajza jonë është në duar të sigurta. Ajo kthehet në shtëpi plot histori dhe ide të reja.",
    name: "Elira K.",
    role: "Prind i një fëmije 3 vjeç",
  },
  {
    quote:
      "Na pëlqen mënyra si ekipi dëgjon nevojat tona dhe e ndihmon djalin të ndihet i sigurt në grup.",
    name: "Arben M.",
    role: "Prind i një fëmije 4 vjeç",
  },
  {
    quote:
      "Çdo javë shohim sa shumë gjëra të reja zbulon. Komunikimi i përditshëm na jep qetësi.",
    name: "Bora L.",
    role: "Prind i një fëmije 2 vjeç",
  },
];

const preparedTestimonials = testimonials.map((testimonial) => ({
  quote: testimonial.quote.trim().replace(/\s+/g, " "),
  name: testimonial.name.trim(),
  role: testimonial.role.trim(),
}));

let currentTestimonial = 0;

const quoteElement = document.querySelector("[data-quote]");
const quoteName = document.querySelector("[data-quote-name]");
const quoteRole = document.querySelector("[data-quote-role]");

function showTestimonial(index) {
  if (preparedTestimonials.length === 0) return;

  currentTestimonial =
    (index + preparedTestimonials.length) % preparedTestimonials.length;

  const testimonial = preparedTestimonials[currentTestimonial];

  if (quoteElement) quoteElement.textContent = testimonial.quote;
  if (quoteName) quoteName.textContent = testimonial.name;
  if (quoteRole) quoteRole.textContent = testimonial.role;
}

document
  .querySelector("[data-testimonial-prev]")
  ?.addEventListener("click", () => {
    showTestimonial(currentTestimonial - 1);
  });

document
  .querySelector("[data-testimonial-next]")
  ?.addEventListener("click", () => {
    showTestimonial(currentTestimonial + 1);
  });

const filterButtons = document.querySelectorAll("[data-filter]");
const programCards = [...document.querySelectorAll("[data-age]")];

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedAge = button.dataset.filter;

    filterButtons.forEach((item) => {
      item.setAttribute("aria-pressed", String(item === button));
    });

    const visibleCards = programCards.filter(
      (card) =>
        selectedAge === "all" || card.dataset.age === selectedAge,
    );

    programCards.forEach((card) => {
      card.hidden = !visibleCards.includes(card);
    });

    const emptyState = document.querySelector("[data-empty]");

    if (emptyState) {
      emptyState.hidden = visibleCards.length > 0;
    }
  });
});

const bookingForm = document.querySelector("#booking-form");

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = bookingForm.elements.parentName.value.trim();
    const email = bookingForm.elements.email.value.trim();
    const age = bookingForm.elements.childAge.value;
    const consentField = document.querySelector("#consent");
    const consent = consentField ? consentField.checked : true;

const emailIsValid = email.includes("@") && email.includes(".");

const errors = {
  name: name.length >= 2? "" : "Shkruaj një emër me së paku 2 shkronja.",

  email: emailIsValid? "": "Shkruaj një email të vlefshëm.",

  age: age? "": "Zgjidh grupmoshën.",

  consent: consent? "": "Duhet të japësh pëlqimin për këtë kërkesë demonstrimi.",
};

    const errorFields = [
      ["name-error", "parent-name", errors.name],
      ["email-error", "email", errors.email],
      ["age-error", "child-age", errors.age],
      ["consent-error", "consent", errors.consent],
    ];

    errorFields.forEach(([errorId, fieldId, message]) => {
      const errorElement = document.getElementById(errorId);
      const fieldElement = document.getElementById(fieldId);

      if (errorElement) {
        errorElement.textContent = message;
      }

      if (fieldElement) {
        if (message) {
          fieldElement.setAttribute("aria-invalid", "true");
        } else {
          fieldElement.removeAttribute("aria-invalid");
        }
      }
    });

    const firstInvalid = errorFields.find(([, , message]) => message);

    if (firstInvalid) {
      const fieldElement = document.getElementById(firstInvalid[1]);
      fieldElement?.focus();
      return;
    }

    const feedback = document.querySelector("#form-feedback");

    if (feedback) {
      feedback.textContent =
        `Faleminderit, ${name}! Kërkesa u kontrollua me sukses. ` +
        "Ky prototip nuk dërgon apo ruan të dhëna.";
      feedback.hidden = false;
    }

    bookingForm.reset();

    window.setTimeout(() => {
      if (feedback) {
        feedback.hidden = true;
      }
    }, 7000);
  });
}

const programSummary = programCards.reduce((summary, card) => {
  const ageGroup = card.dataset.age || "e papërcaktuar";
  summary[ageGroup] = (summary[ageGroup] || 0) + 1;
  return summary;
}, {});

console.log("Little Nest program cards by age group:", programSummary);

if (window.jQuery) {
  jQuery(".faq-list details").on("toggle", function () {
    if (this.open) {
      jQuery(this).siblings("details[open]").prop("open", false);
    }
  });
}