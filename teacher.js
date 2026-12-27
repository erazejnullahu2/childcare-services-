import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, sendPasswordResetEmail, signOut }
  from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore, doc, getDoc, collection, addDoc, getDocs, query, where }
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
const say = (text) => { $("msg").textContent = text; };
let teacher = "";
let students = [];

$("login-form").onsubmit = async (event) => {
  event.preventDefault();
  say("");
  try {
    await signInWithEmailAndPassword(auth, $("email").value.trim(), $("password").value);
  } catch {
    say("Email-i ose fjalëkalimi nuk është i saktë.");
  }
};
$("forgot").onclick = async () => {
  try {
    await sendPasswordResetEmail(auth, $("email").value.trim());
    say("Nëse email-i është i regjistruar, do të marrësh një link.");
  } catch {
    say("Shkruaj një email të saktë.");
  }
};
$("logout").onclick = () => signOut(auth);

async function showAbsences() {
  $("absences").replaceChildren();
  const id = $("student").value;
  if (!id) return;
  const snapshot = await getDocs(collection(db, "children", id, "absences"));
  $("absences").replaceChildren(...snapshot.docs.map((d) => {
    const li = document.createElement("li");
    li.textContent = `${d.data().date}: ${d.data().reason}`;
    return li;
  }));
}
$("student").onchange = showAbsences;

$("comment-form").onsubmit = async (event) => {
  event.preventDefault();
  const student = students.find((s) => s.id === $("student").value);
  const text = $("comment").value.trim();
  if (!student || !text) return;
  try {
    await addDoc(collection(db, "children", student.id, "comments"), { teacher, text, created: Date.now() });
  } catch (error) {
    say("Ruajtja dështoi: " + error.code);
    return;
  }
  $("comment").value = "";
  try {
    await emailjs.send("service_y1k77wp", "template_6mzmyep",
      { email: student.email, child: student.childName, teacher, comment: text },
      { publicKey: "T7i5JYEh3F0VdXl_E" });
    say("Komenti u ruajt dhe email-i u dërgua.");
  } catch (error) {
    say("Komenti u ruajt, por email-i dështoi: " + error.text);
  }
};

onAuthStateChanged(auth, async (user) => {
  $("login-form").hidden = !!user;
  $("panel").hidden = true;
  if (!user) return;
  try {
    const profile = (await getDoc(doc(db, "teachers", user.uid))).data();
    if (!profile) {
      say("Kjo llogari nuk është llogari mësimdhënësi.");
      await signOut(auth);
      return;
    }
    teacher = profile.name;
    const inbox = await getDocs(query(collection(db, "messages"), where("educator", "==", teacher)));
$("inbox").replaceChildren(...inbox.docs.map((d) => d.data()).sort((a, b) => b.created - a.created).map((m) => {
  const li = document.createElement("li");
  li.textContent = `${m.parentName} (fëmija: ${m.childName}, ${m.childAge} vjeç), tel. ${m.phone}, ${m.email}, data: ${m.visitDate || "pa datë"}. ${m.message}`;
  return li;
}));
    const snapshot = await getDocs(query(collection(db, "children"), where("educator", "==", teacher)));
    students = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })).filter((s) => s.email);
    $("student").replaceChildren(...students.map((s) => new Option(`${s.childName} (prindi: ${s.parentName})`, s.id)));
    $("hello").textContent = "Mirë se vini, " + teacher;
    $("panel").hidden = false;
    say(students.length ? "" : "Ende s'ka nxënës të regjistruar.");
    await showAbsences();
  } catch (error) {
    say("Leximi dështoi: " + error.code);
  }
});
