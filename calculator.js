"use strict";

(() => {
  const form = document.querySelector("#cost-form");
  if (!form) return;

  const output = document.querySelector("#cost-output");
  const error = document.querySelector("#cost-error");
  const currency = new Intl.NumberFormat("sq-XK", {
    style: "currency",
    currency: "EUR",
  });
  const number = new Intl.NumberFormat("sq-XK", { maximumFractionDigits: 1 });

  function calculateEstimate(hours, days, rate, weeks) {
    // Llogaritja në centë shmang gabimet e zakonshme të numrave dhjetorë.
    const dailyCents = Math.round(hours * Math.round(rate * 100));
    const weeklyCents = dailyCents * days;
    return {
      dailyCents,
      weeklyCents,
      totalCents: weeklyCents * weeks,
      totalHours: hours * days * weeks,
    };
  }

  function renderEstimate() {
    const hours = Number(form.elements.hours.value);
    const days = Number(form.elements.days.value);
    const rate = Number(form.elements.rate.value);
    const weeks = Number(form.elements.weeks.value);
    const valid = form.checkValidity() && [hours, days, rate, weeks].every(Number.isFinite);
    output.hidden = !valid;
    error.hidden = valid;
    if (!valid) return;

    const estimate = calculateEstimate(hours, days, rate, weeks);
    document.querySelector("#daily").textContent = currency.format(estimate.dailyCents / 100);
    document.querySelector("#weekly").textContent = currency.format(estimate.weeklyCents / 100);
    document.querySelector("#total").textContent = currency.format(estimate.totalCents / 100);
    document.querySelector("#total-hours").textContent = number.format(estimate.totalHours);
  }

  form.addEventListener("input", renderEstimate);
  form.addEventListener("change", renderEstimate);
  form.addEventListener("submit", (event) => event.preventDefault());
  form.addEventListener("reset", () => setTimeout(renderEstimate, 0));
  renderEstimate();
})();
