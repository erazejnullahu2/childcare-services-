import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
  getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  sendPasswordResetEmail, onAuthStateChanged, signOut, updateProfile,
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc }
  from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
const firebaseConfig = {
  apiKey: "AIzaSyBXWxwtHTVVJopEOVia2_cIqIztOgYAJ5I",
  authDomain: "little-nest-10e4d.firebaseapp.com",
  projectId: "little-nest-10e4d",
  storageBucket: "little-nest-10e4d.firebasestorage.app",
  messagingSenderId: "970566507010",
  appId: "1:970566507010:web:a20d5b4d0ca9534229e51b"
};



const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const $ = (id) => document.getElementById(id);

const EDUCATORS = {
  "0-1": "Vjosa Ujkani",
  "1-2": "Suela Salihu",
  "3-4": "Suela Selimi",
  "5-6": "Era Zejnullahu",
  "6-7": "Vlera Tali"
};
const FEE = "300 € ";

let signUp = true;
$("switch").onclick = () => {
  signUp = !signUp;
  $("auth-title").textContent = signUp ? "Krijo llogari" : "Kyçu";
  $("auth-submit").textContent = signUp ? "Sign up" : "Log in";
  $("switch").textContent = signUp ? "Ke llogari? Log in" : "S'ke llogari? Sign up";
  $("name-field").hidden = signUp ? false : true;
  $("name").required = signUp;
  $("forgot").hidden = signUp;
  $("msg").textContent = "";
};

$("auth-form").onsubmit = async (event) => {
  event.preventDefault();
  const email = $("email").value.trim();
  try {
    if (signUp) {
      const name = $("name").value.trim();
      const { user } = await createUserWithEmailAndPassword(auth, email, $("password").value);
      await updateProfile(user, { displayName: name });
      $("p-name").value = name;
      // Përshëndetja: përdor të njëjtat ID si te booking.js
      emailjs.send("service_y1k77wp", "template_2wqk0yf", { email }, { publicKey: "T7i5JYEh3F0VdXl_E" })
        .catch(console.log);
    } else {
      await signInWithEmailAndPassword(auth, email, $("password").value);
    }
    $("auth-form").reset();
  } catch (error) {
    $("msg").textContent = signUp
      ? "Regjistrimi dështoi: " + error.code
      : "Email-i ose fjalëkalimi nuk është i saktë.";
  }
};

$("forgot").onclick = async () => {
  const email = $("email").value.trim();
  if (!email) {
    $("msg").textContent = "Shkruaj email-in, pastaj kliko Forgot password.";
    return;
  }
  try {
    await sendPasswordResetEmail(auth, email);
    $("msg").textContent = "Nëse email-i është i regjistruar, do të marrësh një link.";
  } catch (error) {
    $("msg").textContent = "Gabim: " + error.code;
  }
};

function showChildInfo() {
  const age = $("p-age").value;
  $("p-educator").value = EDUCATORS[age] || "";
  $("p-fee").value = age ? FEE : "";
}
$("p-age").onchange = showChildInfo;

$("profile-form").onsubmit = async (event) => {
  event.preventDefault();
  const age = $("p-age").value;
  try {
    await setDoc(doc(db, "children", auth.currentUser.uid), {
      parentName: $("p-name").value.trim(),
      childName: $("p-child").value.trim(),
      email: auth.currentUser.email,
      age,
      educator: EDUCATORS[age],
    });
    $("msg").textContent = "Të dhënat u ruajtën.";
    location.href = "dashboard.html";
  } catch (error) {
    $("msg").textContent = "Ruajtja dështoi: " + error.code;
  }
};

$("logout").onclick = () => signOut(auth);

onAuthStateChanged(auth, async (user) => {
  $("auth-form").hidden = !!user;
  $("profile-form").hidden = !user;
  $("teacher-card").hidden = !!user;
  $("msg").textContent = "";
  if (!user) {
    $("profile-form").reset();
    return;
  }
  try {
    if ((await getDoc(doc(db, "teachers", user.uid))).exists()) {
      location.href = "teacher.html";
      return;
    }

    const saved = (await getDoc(doc(db, "children", user.uid))).data() || {};
    $("p-name").value = saved.parentName || user.displayName || $("p-name").value;
    $("p-age").value = saved.age || "";
    $("p-child").value = saved.childName || "";
    showChildInfo();
  } catch (error) {
    $("msg").textContent = "Leximi dështoi: " + error.code;
  }
});
$("teacher-form").onsubmit = async (event) => {
  event.preventDefault();
  $("t-msg").textContent = "";
  try {
    const { user } = await signInWithEmailAndPassword(auth, $("t-email").value.trim(), $("t-password").value);
    if ((await getDoc(doc(db, "teachers", user.uid))).exists()) {
      location.href = "teacher.html";
    } else {
      await signOut(auth);
      $("t-msg").textContent = "Kjo llogari nuk është mësimdhënës.";
    }
  } catch (error) {
    $("t-msg").textContent = "Kyçja dështoi: " + error.code;
  }
};

$("t-forgot").onclick = async () => {
  try {
    await sendPasswordResetEmail(auth, $("t-email").value.trim());
    $("t-msg").textContent = "Nëse email-i është i regjistruar, do të marrësh një link.";
  } catch {
    $("t-msg").textContent = "Shkruaj email-in, pastaj kliko Forgot password.";
  }
};
