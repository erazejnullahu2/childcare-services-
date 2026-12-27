import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getFirestore, collection, addDoc }
    from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const db = getFirestore(initializeApp({
    apiKey: "AIzaSyBXWxwtHTVVJopEOVia2_cIqIztOgYAJ5I",
    authDomain: "little-nest-10e4d.firebaseapp.com",
    projectId: "little-nest-10e4d",
    appId: "1:970566507010:web:a20d5b4d0ca9534229e51b",
}));

const form = document.querySelector("#booking-form");
const { educator, childAge } = form.elements;

// Edukatorja dhe grupmosha plotësojnë njëra-tjetrën
const EDUCATORS = {
    "0-1": "Vjosa Ujkani",
    "1-2": "Suela Salihu",
    "3-4": "Suela Selimi",
    "5-6": "Era Zejnullahu",
    "6-7": "Vlera Tali",
};
if (![...childAge.options].some((o) => o.value === "6-7")) {
    childAge.add(new Option("6–7 vjeç", "6-7"));
}
childAge.addEventListener("change", () => {
    educator.value = EDUCATORS[childAge.value] || "";
});
educator.addEventListener("change", () => {
    childAge.value = Object.keys(EDUCATORS).find((age) => EDUCATORS[age] === educator.value) || "";
});

// Ruaj kërkesën që ta shohë edukatorja
form.addEventListener("submit", () => {
    const value = (name) => form.elements[name].value.trim();
    const valid = value("parentName").length >= 2 &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email")) &&
        value("childAge") &&
        document.querySelector("#consent").checked;
    if (!valid) return;

    const data = {};
    ["parentName", "childName", "email", "phone", "educator", "childAge", "visitDate", "message"]
        .forEach((name) => { data[name] = value(name); });

    addDoc(collection(db, "messages"), { ...data, created: Date.now() })
        .catch((error) => {
            document.querySelector("#email-status").textContent =
                "Mesazhi nuk arriti te edukatorja: " + error.code;
        });
}, true);
