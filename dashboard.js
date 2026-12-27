import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore, doc, getDoc, collection, addDoc, getDocs }
  from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const app = initializeApp({
  apiKey: "AIzaSyBXWxwtHTVVJopEOVia2_cIqIztOgYAJ5I",
  authDomain: "little-nest-10e4d.firebaseapp.com",
  projectId: "little-nest-10e4d",
  appId: "1:970566507010:web:a20d5b4d0ca9534229e51b",
});
const auth = getAuth(app);
const db = getFirestore(app);
const $ = (id) => document.getElementById(id);
const today = new Date().toLocaleDateString("en-CA");

const SPEECHES = {
  "Vjosa Ujkani": "I vogli im, çdo buzëqeshje jotja e bën ditën tonë më të ndritshme.",
  "Suela Salihu": "Çdo hap i vogël është fitore. Provo përsëri, ne jemi me ty!",
  "Suela Selimi": "Pyet, luaj dhe zbulo. Kurioziteti yt është superfuqia jote!",
  "Era Zejnullahu": "Ti mund të mësosh gjithçka, pak nga pak, me guxim dhe zemër të mirë.",
};

async function showList(name, format) {
  const snapshot = await getDocs(collection(db, "children", auth.currentUser.uid, name));
  const items = snapshot.docs.map((d) => d.data()).sort((a, b) => b.created - a.created);
  $(name).replaceChildren(...items.map((item) => {
    const li = document.createElement("li");
    li.textContent = format(item);
    return li;
  }));
}
const showAbsences = () => showList("absences", (a) => `${a.date}: ${a.reason}`);
const showReviews = () => showList("reviews", (r) => `${r.stars}/5: ${r.text}`);

async function send(form, name, data, done, refresh) {
  const button = form.querySelector("button");
  button.disabled = true;
  try {
    await addDoc(collection(db, "children", auth.currentUser.uid, name), { ...data, created: Date.now() });
    form.reset();
    $("date").value = today;
    await refresh();
    $("msg").textContent = done;
  } catch (error) {
    $("msg").textContent = "Gabim: " + error.code;
  }
  button.disabled = false;
}

$("date").value = today;
$("absence-form").onsubmit = (event) => {
  event.preventDefault();
  send(event.target, "absences", { date: $("date").value, reason: $("reason").value.trim() },
    "Mungesa u ruajt.", showAbsences);
};
$("review-form").onsubmit = (event) => {
  event.preventDefault();
  send(event.target, "reviews", { stars: $("stars").value, text: $("review").value.trim() },
    "Faleminderit për vlerësimin!", showReviews);
};

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    location.href = "contact.html";
    return;
  }
  try {
    const child = (await getDoc(doc(db, "children", user.uid))).data();
    if (!child) {
      location.href = "contact.html";
      return;
    }
    $("hello").textContent = "Mirë se vini, " + child.parentName;
    $("teacher").textContent = "Mesazh nga " + child.educator;
    $("speech").textContent = SPEECHES[child.educator] || "";
    const payment = (await getDoc(doc(db, "payments", user.uid))).data();
    $("paid").textContent = payment?.lastMonth || "Nuk ka pagesë të regjistruar";
    await Promise.all([showAbsences(), showReviews()]);
  } catch (error) {
    $("msg").textContent = "Leximi dështoi: " + error.code;
  }
});
