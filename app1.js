<<<<<<< HEAD
"use strict";

const testimonials = [
  { quote: "Që nga dita e parë, e dimë se vajza jonë është në duar të mira. Ajo kthehet në shtëpi plot histori dhe ide të reja.",
    name: "Elira K.",
    role: "Prind i një fëmije 3 vjeç"
  },

  { quote: "Na pëlqen mënyra si ekipi dëgjon nevojat tona dhe e ndihmon djalin të ndihet i sigurt në grup.",
    name: "Arben M.",
    role: "Prind i një fëmije 4 vjeç" 
  },
  
  { quote: "Çdo javë shohim sa shumë gjëra të reja zbulon. Komunikimi i përditshëm na jep qetësi.",
    name: "Bora L.",
    role: "Prind i një fëmije 2 vjeç"
  },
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
=======
"use strict";

const testimonials = [
  { quote: "Që nga dita e parë, e dimë se vajza jonë është në duar të mira. Ajo kthehet në shtëpi plot histori dhe ide të reja.",
    name: "Elira K.",
    role: "Prind i një fëmije 3 vjeç"
  },

  { quote: "Na pëlqen mënyra si ekipi dëgjon nevojat tona dhe e ndihmon djalin të ndihet i sigurt në grup.",
    name: "Arben M.",
    role: "Prind i një fëmije 4 vjeç" 
  },
  
  { quote: "Çdo javë shohim sa shumë gjëra të reja zbulon. Komunikimi i përditshëm na jep qetësi.",
    name: "Bora L.",
    role: "Prind i një fëmije 2 vjeç"
  },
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
>>>>>>> e7939fd26470a15c1823209f2dadfbeda010b153
