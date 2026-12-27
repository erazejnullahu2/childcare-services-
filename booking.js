"use strict";

const form = document.querySelector("#booking-form");
const dateInput = document.querySelector("#visit-date");
const dateError = document.querySelector("#date-error");
const messageInput = document.querySelector("#message");
const messageCount = document.querySelector("#message-count");

// Data e sotme në formatin VVVV-MM-DD (sipas orës lokale)
const todayValue = new Date().toLocaleDateString("en-CA");
dateInput.min = todayValue;

// Nuk lejohen datat e kaluara dhe fundjava
dateInput.addEventListener("change", () => {
    dateError.textContent = "";
    if (!dateInput.value) return;

    const day = new Date(dateInput.value + "T00:00").getDay();

    if (dateInput.value < todayValue) {
        dateError.textContent = "Zgjidh një datë nga sot e tutje.";
        dateInput.value = "";
    } else if (day === 0 || day === 6) {
        dateError.textContent = "Punojmë vetëm nga e hëna në të premte.";
        dateInput.value = "";
    }
});

// Numëruesi i karaktereve te mesazhi
function updateCount() {
    messageCount.textContent = `${messageInput.value.length} / 500`;
}
messageInput.addEventListener("input", updateCount);

// Pas dërgimit, pastro numëruesin dhe gabimin e datës
form.addEventListener("reset", () => {
    dateError.textContent = "";
    setTimeout(updateCount);
});
// Email përshëndetës
form.addEventListener("submit", () => {
    const name = form.elements.parentName.value.trim();
    const email = form.elements.email.value.trim();
    const status = document.querySelector("#email-status");
    status.textContent = "";

    const valid = name.length >= 2 &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
        form.elements.childAge.value &&
        document.querySelector("#consent").checked;
    if (!valid) return;

    emailjs.send("service_y1k77wp", "template_2wqk0yf", { email }, {
        publicKey: "T7i5JYEh3F0VdXl_E",
        limitRate: { throttle: 30000 },
    })
        .then(() => { status.textContent = "Të dërguam një email përshëndetës."; })
        .catch((err) => {
            console.log(err);
            status.textContent = "Gabim: " + err.status + " " + err.text;
        });
}, true);