"use strict";

const menuButton = document.querySelector(".menu-toggle");
const mainNavigation = document.querySelector(".primary-nav");

if (menuButton && mainNavigation) {
  function setMenuOpen(isOpen) {
    mainNavigation.classList.toggle("open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
  }

  menuButton.addEventListener("click", () => {
    setMenuOpen(!mainNavigation.classList.contains("open"));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mainNavigation.classList.contains("open")) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      mainNavigation.classList.contains("open") &&
      !mainNavigation.contains(event.target) &&
      !menuButton.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });

  mainNavigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuOpen(false);
  });
}

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const today = new Intl.DateTimeFormat("sq-XK", {
  day: "numeric",
  month: "long",
  year: "numeric",
}).format(new Date());

document.querySelectorAll("[data-today]").forEach((element) => {
  element.textContent = today;
});

const testimonials = [
  {
    quote: "Që nga dita e parë, e dimë se vajza jonë është në duar të sigurta. Ajo kthehet në shtëpi plot histori dhe ide të reja.",
    name: "Elira K.",
    role: "Prind i një fëmije 3 vjeç",
  },
  {
    quote: "Na pëlqen mënyra si ekipi dëgjon nevojat tona dhe e ndihmon djalin të ndihet i sigurt në grup.",
    name: "Arben M.",
    role: "Prind i një fëmije 4 vjeç",
  },
  {
    quote: "Çdo javë shohim sa shumë gjëra të reja zbulon. Komunikimi i përditshëm na jep qetësi.",
    name: "Bora L.",
    role: "Prind i një fëmije 2 vjeç",
  },
];

let currentTestimonial = 0;

const quoteElement = document.querySelector("[data-quote]");
const quoteName = document.querySelector("[data-quote-name]");
const quoteRole = document.querySelector("[data-quote-role]");
const previousButton = document.querySelector("[data-testimonial-prev]");
const nextButton = document.querySelector("[data-testimonial-next]");
let testimonialCounter = document.querySelector("[data-testimonial-count]");

if (!testimonialCounter && nextButton) {
  testimonialCounter = document.createElement("span");
  testimonialCounter.setAttribute("data-testimonial-count", "");
  testimonialCounter.setAttribute("aria-live", "polite");
  nextButton.insertAdjacentElement("afterend", testimonialCounter);
}

function showTestimonial(index) {
  if (!testimonials.length) return;

  currentTestimonial =
    ((index % testimonials.length) + testimonials.length) %
    testimonials.length;

  const testimonial = testimonials[currentTestimonial];

  if (quoteElement) quoteElement.textContent = testimonial.quote;
  if (quoteName) quoteName.textContent = testimonial.name;
  if (quoteRole) quoteRole.textContent = testimonial.role;

  if (testimonialCounter) {
    testimonialCounter.textContent =
      ` ${currentTestimonial + 1} / ${testimonials.length} `;
  }
}

previousButton?.addEventListener("click", () => {
  showTestimonial(currentTestimonial - 1);
});

nextButton?.addEventListener("click", () => {
  showTestimonial(currentTestimonial + 1);
});

showTestimonial(0);

const filterButtons = document.querySelectorAll("[data-filter]");
const programCards = [...document.querySelectorAll("[data-age]")];
const emptyState = document.querySelector("[data-empty]");
const filterStorageKey = "littleNestAgeFilter";

function applyAgeFilter(selectedAge) {
  filterButtons.forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.filter === selectedAge)
    );
  });

  let visibleCount = 0;

  programCards.forEach((card) => {
    const isVisible =
      selectedAge === "all" || card.dataset.age === selectedAge;

    card.hidden = !isVisible;

    if (isVisible) visibleCount += 1;
  });

  if (emptyState) emptyState.hidden = visibleCount > 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedAge = button.dataset.filter;

    if (!selectedAge) return;

    applyAgeFilter(selectedAge);

    try {
      localStorage.setItem(filterStorageKey, selectedAge);
    } catch {
      // Ruajtja lokale mund të jetë e bllokuar.
    }
  });
});

if (filterButtons.length) {
  let savedFilter = null;

  try {
    savedFilter = localStorage.getItem(filterStorageKey);
  } catch {
    // Përdor filtrin fillestar.
  }

  const initialFilter =
    [...filterButtons].find(
      (button) => button.dataset.filter === savedFilter
    ) ||
    [...filterButtons].find(
      (button) => button.getAttribute("aria-pressed") === "true"
    ) ||
    [...filterButtons].find(
      (button) => button.dataset.filter === "all"
    ) ||
    filterButtons[0];

  if (initialFilter.dataset.filter) {
    applyAgeFilter(initialFilter.dataset.filter);
  }
}

const bookingForm = document.querySelector("#booking-form");

if (bookingForm) {
  const nameField = bookingForm.elements.namedItem("parentName");
  const emailField = bookingForm.elements.namedItem("email");
  const ageField = bookingForm.elements.namedItem("childAge");
  const consentField = bookingForm.querySelector("#consent");
  const feedback = document.querySelector("#form-feedback");

  let feedbackTimer;
  const touched = new Set();

  const fields = [
    { input: nameField, errorId: "name-error", key: "name" },
    { input: emailField, errorId: "email-error", key: "email" },
    { input: ageField, errorId: "age-error", key: "age" },
    { input: consentField, errorId: "consent-error", key: "consent" },
  ].filter((field) => field.input);

  function getErrors() {
    const name = nameField?.value.trim() || "";
    const email = emailField?.value.trim() || "";

    return {
      name:
        name.length >= 2
          ? ""
          : "Shkruaj një emër me së paku 2 shkronja.",

      email:
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
          ? ""
          : "Shkruaj një email të vlefshëm.",

      age:
        ageField?.value
          ? ""
          : "Zgjidh grupmoshën.",

      consent:
        !consentField || consentField.checked
          ? ""
          : "Duhet të japësh pëlqimin për këtë kërkesë demonstrimi.",
    };
  }

  function renderFieldError(field, message) {
    const errorElement = document.getElementById(field.errorId);

    if (errorElement) {
      errorElement.textContent = message;
    }

    if (message) {
      field.input.setAttribute("aria-invalid", "true");
    } else {
      field.input.removeAttribute("aria-invalid");
    }
  }

  function hideFeedback() {
    window.clearTimeout(feedbackTimer);

    if (feedback) {
      feedback.hidden = true;
    }
  }

  fields.forEach((field) => {
    const validate = () => {
      hideFeedback();

      if (touched.has(field.key)) {
        renderFieldError(field, getErrors()[field.key]);
      }
    };

    field.input.addEventListener("blur", () => {
      touched.add(field.key);
      renderFieldError(field, getErrors()[field.key]);
    });

    field.input.addEventListener("input", validate);
    field.input.addEventListener("change", validate);
  });

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    hideFeedback();

    const errors = getErrors();

    fields.forEach((field) => {
      touched.add(field.key);
      renderFieldError(field, errors[field.key]);
    });

    const firstInvalid = fields.find((field) => errors[field.key]);

    if (firstInvalid) {
      firstInvalid.input.focus();
      return;
    }

    const name = nameField?.value.trim() || "";

    if (feedback) {
      feedback.textContent =
        `Faleminderit, ${name}! Kërkesa u kontrollua me sukses. ` +
        "Ky prototip nuk dërgon apo ruan të dhëna.";

      feedback.hidden = false;

      feedbackTimer = window.setTimeout(hideFeedback, 7000);
    }

    bookingForm.reset();
    touched.clear();

    fields.forEach((field) => {
      renderFieldError(field, "");
    });
  });
}

document.querySelectorAll(".faq-list").forEach((list) => {
  list.querySelectorAll("details").forEach((detail) => {
    detail.addEventListener("toggle", () => {
      if (!detail.open) return;

      list.querySelectorAll("details[open]").forEach((other) => {
        if (other !== detail) {
          other.open = false;
        }
      });
    });
  });
});
