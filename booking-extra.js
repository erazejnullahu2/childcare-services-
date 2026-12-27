"use strict";

// Kontrollon fushat e reja para se të ekzekutohen app.js dhe booking.js
document.querySelector("#booking-form").addEventListener("submit", (event) => {
    const form = event.currentTarget;
    const invalid = ["childName", "phone", "educator"]
        .map((name) => form.elements[name])
        .find((field) => !field.value.trim() || !field.checkValidity());

    if (invalid) {
        event.preventDefault();
        event.stopImmediatePropagation();
        invalid.focus();
        invalid.reportValidity();
        document.querySelector("#email-status").textContent =
            "Plotëso emrin e fëmijës, telefonin dhe edukatoren.";
    }
}, true);