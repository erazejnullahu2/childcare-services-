import { useState, useEffect, useRef } from "react";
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
      "Çdo javë shohim sa shumë gjëra të reja zbulon. Komunikimi i përditshëm  na jep qetësi.",
    name: "Bora L.",
    role: "Prind i një fëmije 2 vjeç",
  },
];
function Header({ page }) {
  const [open, setOpen] = useState(false);
  const links = [
    ["index", "Kryefaqja"],
    ["services", "Shërbimet"],
    ["programs", "Programet"],
    ["about", "Rreth nesh"],
    ["contact", "Kontakti"],
  ];
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <a
          className="brand"
          href="index.html"
          aria-label="Little Nest, faqja kryesore"
        >
          <span className="brand-mark">✿</span>
          <span>
            little nest<small>kujdes me dashuri</small>
          </span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen(!open)}
        >
          Menu <span aria-hidden="true">☰</span>
        </button>
        <nav
          id="primary-nav"
          className={"primary-nav" + (open ? " open" : "")}
          aria-label="Navigimi kryesor"
        >
          {links.map(([id, label]) => (
            <a
              key={id}
              className={page === id ? "active" : undefined}
              aria-current={page === id ? "page" : undefined}
              href={id + ".html"}
            >
              {label}
            </a>
          ))}
          <a className="button button-small" href="contact.html#booking">
            Rezervo vizitë <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className={"site-footer"}>
      {" "}
      <div className={"container footer-top"}>
        {" "}
        <div>
          {" "}
          <a className={"brand"} href={"index.html"}>
            <span className={"brand-mark"}>{"✿"}</span>
            <span>
              {"little nest"}
              <small>{"kujdes me dashuri"}</small>
            </span>
          </a>{" "}
          <p>{"Një fillim i butë për hapa të mëdhenj."}</p>{" "}
        </div>{" "}
        <div>
          {" "}
          <strong>{"Eksploro"}</strong>{" "}
          <a href={"services.html"}>{"Shërbimet"}</a>{" "}
          <a href={"programs.html"}>{"Programet"}</a>{" "}
          <a href={"about.html"}>{"Rreth nesh"}</a>{" "}
        </div>{" "}
        <div>
          {" "}
          <strong>{"Na gjej"}</strong> <span>{"Prishtinë, Kosovë"}</span>{" "}
          <a href={"tel:+38344123456"}>{"+383 44 123 456"}</a>{" "}
          <a href={"mailto:pershendetje@littlenest.test"}>
            {"pershendetje@littlenest.test"}
          </a>{" "}
        </div>{" "}
        <div>
          {" "}
          <strong>{"Orari"}</strong> <span>{"Hënë – Premte"}</span>{" "}
          <span>{"07:30 – 17:30"}</span>{" "}
          <a href={"contact.html"}>{"Kontakti & harta →"}</a>{" "}
        </div>{" "}
      </div>{" "}
      <div className={"container footer-bottom"}>
        {" "}
        <span>
          {"© "}
          <span>{new Date().getFullYear()}</span>
          {" Little Nest. Projekt demonstrues për qëllime mësimore."}
        </span>{" "}
        <a href={"contact.html#privacy"}>{"Privatësia"}</a>{" "}
      </div>{" "}
    </footer>
  );
}
function Hero() {
  return (
    <section className={"hero container"}>
      {" "}
      <div className={"hero-copy"}>
        {" "}
        <p className={"eyebrow"}>
          <span className={"dot"}></span>
          {" Kujdes i ngrohtë për familjen tuaj"}
        </p>{" "}
        <h1>
          {"Një vend i sigurt"}
          <br />
          {"ku "}
          <em>{"vogëlushët lulëzojnë."}</em>
        </h1>{" "}
        <p className={"hero-text"}>
          {
            "Kujdes i kujdesshëm, lojë kuptimplote dhe mësim i hershëm — që fëmijët të ndihen si në shtëpi dhe prindërit të kenë qetësi."
          }
        </p>{" "}
        <div className={"hero-actions"}>
          {" "}
          <a className={"button"} href={"contact.html#booking"}>
            {"Planifiko një vizitë "}
            <span aria-hidden={"true"}>{"→"}</span>
          </a>{" "}
          <a className={"text-link"} href={"services.html"}>
            {"Zbulo shërbimet "}
            <span aria-hidden={"true"}>{"↗"}</span>
          </a>{" "}
        </div>{" "}
        <div className={"trust-row"}>
          {" "}
          <div className={"avatars"} aria-hidden={"true"}>
            <span>{"👩🏻"}</span>
            <span>{"👨🏽"}</span>
            <span>{"👩🏾"}</span>{" "}
          </div>{" "}
          <p>
            <strong>{"Familje të lumtura"}</strong>
            <br />
            <span>{"kujdes i krijuar me zemër"}</span>
          </p>{" "}
        </div>{" "}
      </div>{" "}
      <div
        className={"hero-art"}
        role={"img"}
        aria-label={"Ilustrim i një shtëpie të ngrohtë kujdesi për fëmijë"}
      >
        {" "}
        <div className={"sun"}></div>{" "}
        <div className={"art-card card-one"}>
          <span>{"🌱"}</span>
          <small>{"Rritemi së bashku"}</small>
        </div>{" "}
        <div className={"art-card card-two"}>
          <span>{"🧸"}</span>
          <small>{"Siguri dhe dashuri"}</small>
        </div>{" "}
        <div className={"house"}>
          {" "}
          <div className={"roof"}></div>{" "}
          <div className={"house-body"}>
            {" "}
            <div className={"window"}>{"☀"}</div>{" "}
            <div className={"door"}></div>{" "}
            <div className={"house-sign"}>{"little nest"}</div>{" "}
          </div>{" "}
        </div>{" "}
        <div className={"flower flower-a"}>{"✿"}</div>{" "}
        <div className={"flower flower-b"}>{"✿"}</div>{" "}
      </div>{" "}
    </section>
  );
}

function Stats() {
  return (
    <section className={"stats-band"}>
      {" "}
      <div className={"container stats"}>
        {" "}
        <div>
          {" "}
          <strong>{"1–6"}</strong>
          <span>{"vjeç, grupmosha jonë"}</span>{" "}
        </div>{" "}
        <div>
          {" "}
          <strong>{"8:1"}</strong>
          <span>{"raport i kujdesshëm"}</span>{" "}
        </div>{" "}
        <div>
          {" "}
          <strong>{"5 ditë"}</strong>
          <span>{"aktivitete çdo javë"}</span>{" "}
        </div>{" "}
        <div>
          {" "}
          <strong>{"100%"}</strong>
          <span>{"kujdes me zemër"}</span>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}

function ServicesPreview() {
  return (
    <section className={"section container"}>
      {" "}
      <div className={"section-heading"}>
        {" "}
        <div>
          {" "}
          <p className={"eyebrow"}>{"Kujdes që përshtatet"}</p>{" "}
          <h2>
            {"Ditë të mbushura me"}
            <br />
            <em>{"lojë, zbulim e buzëqeshje."}</em>
          </h2>{" "}
        </div>{" "}
        <a className={"text-link"} href={"services.html"}>
          {"Të gjitha shërbimet "}
          <span>{"→"}</span>
        </a>{" "}
      </div>{" "}
      <div className={"service-grid"}>
        {" "}
        <article className={"service-card peach"}>
          <span className={"icon-bubble"}>{"☀️"}</span>{" "}
          <p className={"card-kicker"}>{"01 / Kujdes ditor"}</p>{" "}
          <h3>{"Ditë e sigurt, ritëm i qetë"}</h3>{" "}
          <p>
            {
              "Rutina të ngrohta, ushqime të shëndetshme dhe vëmendje për secilin fëmijë."
            }
          </p>{" "}
          <a
            href={"services.html#daycare"}
            aria-label={"Mëso për kujdesin ditor"}
          >
            {"Mëso më shumë "}
            <span>{"↗"}</span>
          </a>{" "}
        </article>{" "}
        <article className={"service-card mint"}>
          <span className={"icon-bubble"}>{"🎨"}</span>{" "}
          <p className={"card-kicker"}>{"02 / Zhvillim i hershëm"}</p>{" "}
          <h3>{"Mësojmë duke luajtur"}</h3>{" "}
          <p>
            {"Art, gjuhë, muzikë dhe zbulime të vogla që ndërtojnë vetëbesim."}
          </p>{" "}
          <a href={"programs.html"}>
            {"Mëso më shumë "}
            <span>{"↗"}</span>
          </a>{" "}
        </article>{" "}
        <article className={"service-card lilac"}>
          <span className={"icon-bubble"}>{"🫶"}</span>{" "}
          <p className={"card-kicker"}>{"03 / Kujdes fleksibil"}</p>{" "}
          <h3>{"Mbështetje për rutinën tuaj"}</h3>{" "}
          <p>{"Orar i zgjatur dhe kujdes i planifikuar me familjen tuaj."}</p>{" "}
          <a href={"services.html#flexible"}>
            {"Mëso më shumë "}
            <span>{"↗"}</span>
          </a>{" "}
        </article>{" "}
      </div>{" "}
    </section>
  );
}

function AboutPreview() {
  return (
    <section className={"split-section"}>
      {" "}
      <div className={"container split"}>
        {" "}
        <div className={"play-art"}>
          {" "}
          <div className={"play-circle"}>
            {"☁️"}
            <br />
            <span>
              {"play"}
              <br />
              {"learn"}
              <br />
              {"grow"}
            </span>{" "}
          </div>{" "}
          <div className={"toy toy-a"}>{"🪁"}</div>{" "}
          <div className={"toy toy-b"}>{"🧩"}</div>{" "}
          <div className={"toy toy-c"}>{"🌼"}</div>{" "}
        </div>{" "}
        <div className={"split-copy"}>
          {" "}
          <p className={"eyebrow"}>{"Më shumë se kujdes"}</p>{" "}
          <h2>
            {"Vëmendje e vogël."}
            <br />
            <em>{"Ndikim i madh."}</em>
          </h2>{" "}
          <p>
            {
              "Fëmijët mësojnë më së miri kur ndihen të sigurt, të dëgjuar dhe të lirë të eksplorojnë. Ekipi ynë krijon hapësirë për të gjitha këto — çdo ditë."
            }
          </p>{" "}
          <ul className={"check-list"}>
            {" "}
            <li>
              {"Hapësirë e pastër, e sigurt dhe e përshtatshme për fëmijë"}
            </li>{" "}
            <li>{"Aktivitete sipas moshës dhe interesave"}</li>{" "}
            <li>
              {"Lidhje e përditshme me prindërit përmes përditësimeve"}
            </li>{" "}
          </ul>
          <a className={"button button-outline"} href={"about.html"}>
            {"Njih ekipin tonë "}
            <span>{"→"}</span>
          </a>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}

function Testimonials() {
  const [current, setCurrent] = useState(0);
  const item = testimonials[current];
  return (
    <section className={"section container"}>
      {" "}
      <div className={"section-heading"}>
        {" "}
        <div>
          {" "}
          <p className={"eyebrow"}>{"Fjalë nga prindërit"}</p>{" "}
          <h2>
            {"Besim që ndërtohet"}
            <br />
            <em>{"çdo mëngjes."}</em>
          </h2>{" "}
        </div>{" "}
        <div className={"slider-controls"}>
          <button
            className={"icon-button"}
            onClick={() =>
              setCurrent(
                (i) => (i + testimonials.length - 1) % testimonials.length,
              )
            }
            aria-label={"Dëshmia e mëparshme"}
          >
            {"←"}
          </button>{" "}
          <button
            className={"icon-button"}
            onClick={() => setCurrent((i) => (i + 1) % testimonials.length)}
            aria-label={"Dëshmia tjetër"}
          >
            {"→"}
          </button>{" "}
        </div>{" "}
      </div>{" "}
      <div className={"testimonial"} aria-live={"polite"}>
        {" "}
        <div className={"quote-mark"}>{"“"}</div>{" "}
        <blockquote data-quote={""}>{item.quote}</blockquote>{" "}
        <div className={"quote-by"}>
          <span className="person-dot">{item.name[0]}</span>{" "}
          <p>
            <strong data-quote-name={""}>{item.name}</strong>
            <br />
            <small data-quote-role={""}>{item.role}</small>
          </p>{" "}
          <span className={"stars"} aria-label={"5 nga 5 yje"}>
            {"★★★★★"}
          </span>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}

function FAQ() {
  const [active, setActive] = useState(null);
  const faq = [
    [
      "Si mund ta vizitoj qendrën?",
      "Plotëso formularin e vizitës në faqen e kontaktit. Ekipi ynë do të të kontaktojë për të gjetur një orar\n              të përshtatshëm.",
    ],
    [
      "Çfarë duhet të sjellë fëmija?",
      "Një palë rroba rezervë, shishe uji dhe çdo send që e ndihmon fëmijën të ndihet rehat. Detajet i\n              koordinojmë para ditës së parë.",
    ],
    [
      "A ofroni ushqim?",
      "Po, ofrojmë ushqime të lehta dhe ujë gjatë ditës. Nevojat ushqimore dhe alergjitë diskutohen me prindërit\n              paraprakisht.",
    ],
  ];
  return (
    <section className={"faq-section"}>
      {" "}
      <div className={"container faq-layout"}>
        {" "}
        <div>
          {" "}
          <p className={"eyebrow"}>{"Pyetje të shpeshta"}</p>{" "}
          <h2>
            {"Ke pyetje?"}
            <br />
            <em>{"Jemi këtu."}</em>
          </h2>{" "}
          <p>
            {
              "Na shkruaj nëse dëshiron më shumë informacion për përshtatjen ose regjistrimin."
            }
          </p>{" "}
          <a className={"text-link"} href={"contact.html"}>
            {"Na kontakto "}
            <span>{"→"}</span>
          </a>{" "}
        </div>{" "}
        <div className={"faq-list"}>
          {" "}
          {faq.map(([question, answer], i) => (
            <details key={question} open={active === i}>
              <summary
                onClick={(e) => {
                  e.preventDefault();
                  setActive(active === i ? null : i);
                }}
              >
                {question}
              </summary>
              <p>{answer}</p>
            </details>
          ))}{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}

function CallToAction() {
  return (
    <section className={"cta container"}>
      {" "}
      <div>
        {" "}
        <p className={"eyebrow"}>{"Hapi i parë është i lehtë"}</p>{" "}
        <h2>
          {"Ejani të na njihni."}
          <br />
          <em>{"Çaji është nga ne."}</em>
        </h2>{" "}
      </div>{" "}
      <a className={"button"} href={"contact.html#booking"}>
        {"Rezervo vizitë "}
        <span>{"→"}</span>
      </a>{" "}
      <span className={"cta-flower"} aria-hidden={"true"}>
        {"✿"}
      </span>{" "}
    </section>
  );
}

const programs = [
  {
    age: "little",
    icon: "🧸",
    tag: "1–2 vjeç",
    title: "Shqisa dhe zbulim",
    description:
      "Prekje, tinguj, ngjyra dhe objekte të sigurta për\n                        eksplorim. Aktivitetet nxisin kuriozitetin dhe koordinimin.",
  },
  {
    age: "little",
    icon: "📚",
    tag: "1–3 vjeç",
    title: "Fjalët e para",
    description:
      "Këngë, tregime të shkurtra dhe biseda të ngrohta që\n                        ndihmojnë zhvillimin e gjuhës në ritmin e fëmijës.",
  },
  {
    age: "preschool",
    icon: "🎨",
    tag: "3–6 vjeç",
    title: "Atelie krijuese",
    description:
      "Vizatim, punë me materiale të ndryshme dhe projekte të\n                        vogla ku procesi është më i rëndësishëm se rezultati.",
  },
  {
    age: "preschool",
    icon: "🌿",
    tag: "3–6 vjeç",
    title: "Eksploruesit e vegjël",
    description:
      "Vëzhgojmë natyrën, bëjmë pyetje dhe provojmë ide me\n                        lojëra të thjeshta shkencore.",
  },
  {
    age: "preschool",
    icon: "🎵",
    tag: "2–6 vjeç",
    title: "Muzikë dhe lëvizje",
    description:
      "Ritëm, këngë dhe lëvizje për koordinim, vetëbesim dhe\n                        gëzim në grup.",
  },
  {
    age: "preschool",
    icon: "🤝",
    tag: "3–6 vjeç",
    title: "Miqësi dhe bashkëpunim",
    description:
      "Lojëra në grup që ushtrojnë pritjen e radhës, komunikimin\n                        dhe zgjidhjen e problemeve bashkë.",
  },
];
function Programs() {
  const [age, setAge] = useState("all");
  const visible = programs.filter((card) => age === "all" || card.age === age);
  return (
    <main id="main">
      {" "}
      <section className={"page-intro"}>
        {" "}
        <span className={"tag"}>
          {"Çdo fëmijë rritet në mënyrën e vet"}
        </span>{" "}
        <h1>{"Mësojmë duke luajtur. Rritemi me kuriozitet."}</h1>{" "}
        <p>
          {
            " Aktivitete të përshtatura sipas moshës që nxisin gjuhën, lëvizjen, krijimtarinë dhe miqësinë. "
          }
        </p>{" "}
      </section>{" "}
      <section className={"services-section"} id={"programs"}>
        {" "}
        <div
          className="filter-bar"
          role="group"
          aria-label="Filtro programet sipas moshës"
        >
          {[
            ["all", "Të gjitha"],
            ["little", "1–2 vjeç"],
            ["preschool", "3–6 vjeç"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              className="filter-btn"
              aria-pressed={age === id}
              onClick={() => setAge(id)}
            >
              {label}
            </button>
          ))}
        </div>{" "}
        <div className="content-grid">
          {visible.map((card) => (
            <article
              className="content-card"
              key={card.title}
              data-age={card.age}
            >
              <span className="icon-bubble" aria-hidden="true">
                {card.icon}
              </span>
              <span className="tag">{card.tag}</span>
              <h2>{card.title}</h2>
              <p>{card.description}</p>
            </article>
          ))}
        </div>{" "}
        {visible.length === 0 && (
          <p>Nuk u gjet asnjë program për këtë grupmoshë.</p>
        )}{" "}
        <div className={"notice"}>
          {
            " Programet janë shembuj demonstrues për projektin. Planet reale të zhvillimit dhe sigurisë do të përshtateshin me profesionistë dhe nevojat individuale. "
          }
        </div>{" "}
      </section>{" "}
    </main>
  );
}

function Contact() {
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState("");
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("parentName") || "").trim();
    const email = String(data.get("email") || "").trim();
    const age = data.get("childAge");
    const next = {
      name: name.length >= 2 ? "" : "Shkruaj një emër me së paku 2 shkronja.",
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ? ""
        : "Shkruaj një email të vlefshëm.",
      age: age ? "" : "Zgjidh grupmoshën.",
      consent: data.has("consent")
        ? ""
        : "Duhet të japësh pëlqimin për këtë kërkesë demonstrimi.",
    };
    setErrors(next);
    clearTimeout(timer.current);
    setFeedback("");
    const first = Object.keys(next).find((k) => next[k]);
    if (first) {
      form.elements
        .namedItem(
          {
            name: "parentName",
            email: "email",
            age: "childAge",
            consent: "consent",
          }[first],
        )
        ?.focus();
      return;
    }
    setFeedback(
      `Faleminderit, ${name}! Kërkesa u kontrollua me sukses. Ky prototip nuk dërgon apo ruan të dhëna.`,
    );
    form.reset();
    timer.current = setTimeout(() => setFeedback(""), 7000);
  }
  return (
    <main id={"main"}>
      {" "}
      <section className={"page-hero"}>
        {" "}
        <div className={"container"}>
          {" "}
          <p className={"breadcrumb"}>
            <a href={"index.html"}>{"Kryefaqja"}</a>
            {" / Kontakti"}
          </p>{" "}
          <p className={"eyebrow"}>{"Jemi një mesazh larg"}</p>{" "}
          <h1>
            {"Le të takohemi."}
            <br />
            <em>{"Vogëlushët janë të mirëpritur."}</em>
          </h1>{" "}
          <p>
            {
              "Na trego çfarë po kërkon për familjen tënde. Mund të pyesësh për një vizitë, programet ose rutinën ditore."
            }
          </p>{" "}
        </div>{" "}
      </section>{" "}
      <section className={"page-body container"}>
        {" "}
        <div className={"form-layout"}>
          {" "}
          <aside>
            {" "}
            <div className={"contact-card"}>
              {" "}
              <h2>{"Na gjen këtu"}</h2>{" "}
              <div className={"contact-line"}>
                <strong>{"Adresa"}</strong>
                {"Rr. Shembull, Prishtinë, Kosovë"}
              </div>{" "}
              <div className={"contact-line"}>
                <strong>{"Telefoni"}</strong>
                <a href={"tel:+38344123456"}>{"+383 44 123 456"}</a>
              </div>{" "}
              <div className={"contact-line"}>
                <strong>{"Email"}</strong>
                <a href={"mailto:pershendetje@littlenest.test"}>
                  {"pershendetje@littlenest.test"}
                </a>
              </div>{" "}
              <div className={"contact-line"}>
                <strong>{"Orari"}</strong>
                {"Hënë – Premte, 07:30 – 17:30"}
              </div>{" "}
            </div>{" "}
            <div
              className={"map-panel"}
              role={"img"}
              aria-label={"Ilustrim dekorativ i lokacionit, adresa shembull"}
            >
              {" "}
              <div>
                <span className={"map-pin"}>{"📍"}</span>{" "}
                <p>{"Prishtinë, Kosovë"}</p>{" "}
                <p>{"Lokacion ilustrues për projektin"}</p>{" "}
              </div>{" "}
            </div>{" "}
          </aside>{" "}
          <section className={"form-card"} id={"booking"}>
            {" "}
            <p className={"eyebrow"}>{"Rezervo një vizitë"}</p>{" "}
            <h2>{"Na shkruaj pak për ju"}</h2>{" "}
            <p className={"legal-note"}>
              {
                "Fushat me * janë të nevojshme. Ky formular demonstrues nuk dërgon të dhëna në server."
              }
            </p>{" "}
            <form id="booking-form" noValidate onSubmit={submit}>
              {" "}
              <div className={"form-grid"}>
                {" "}
                <div className={"field"}>
                  <label htmlFor={"parent-name"}>{"Emri i prindit *"}</label>
                  <input
                    id={"parent-name"}
                    name={"parentName"}
                    autoComplete={"name"}
                    required
                    minLength={"2"}
                    aria-describedby={"name-error"}
                  />
                  <span className={"error"} id={"name-error"}>
                    {errors.name}
                  </span>
                </div>{" "}
                <div className={"field"}>
                  <label htmlFor={"email"}>{"Email *"}</label>
                  <input
                    id={"email"}
                    name={"email"}
                    type={"email"}
                    autoComplete={"email"}
                    required
                    aria-describedby={"email-error"}
                  />
                  <span className={"error"} id={"email-error"}>
                    {errors.email}
                  </span>
                </div>{" "}
                <div className={"field"}>
                  <label htmlFor={"child-age"}>{"Mosha e fëmijës *"}</label>
                  <select
                    id={"child-age"}
                    name={"childAge"}
                    required
                    aria-describedby={"age-error"}
                  >
                    {" "}
                    <option value={""}>{"Zgjidh moshën"}</option>{" "}
                    <option value={"1-2"}>{"1–2 vjeç"}</option>{" "}
                    <option value={"3-4"}>{"3–4 vjeç"}</option>{" "}
                    <option value={"5-6"}>{"5–6 vjeç"}</option>{" "}
                  </select>
                  <span className={"error"} id={"age-error"}>
                    {errors.age}
                  </span>
                </div>{" "}
                <div className={"field"}>
                  <label htmlFor={"visit-date"}>{"Data e preferuar"}</label>
                  <input id={"visit-date"} name={"visitDate"} type={"date"} />
                </div>{" "}
                <div className={"field full"}>
                  <label htmlFor={"interest"}>
                    {"Për çfarë dëshiron të flasim?"}
                  </label>
                  <select id={"interest"} name={"interest"}>
                    {" "}
                    <option>{"Kujdes ditor"}</option>{" "}
                    <option>{"Programet"}</option>{" "}
                    <option>{"Kujdes fleksibil"}</option>{" "}
                    <option>{"Tjetër"}</option>{" "}
                  </select>
                </div>{" "}
                <div className={"field full"}>
                  <label htmlFor={"message"}>{"Mesazhi yt"}</label>
                  <textarea
                    id={"message"}
                    name={"message"}
                    maxLength={"500"}
                    placeholder={"Pyetjet ose nevojat tuaja..."}
                  ></textarea>
                </div>{" "}
                <div className={"field full"}>
                  <label>
                    <input
                      type={"checkbox"}
                      id={"consent"}
                      name="consent"
                      required
                    />
                    {
                      " Pajtohem që ekipi demonstrues të më kontaktojë për këtë kërkesë. *"
                    }
                  </label>
                  <span className={"error"} id={"consent-error"}>
                    {errors.consent}
                  </span>
                </div>{" "}
              </div>{" "}
              <div className={"form-actions"}>
                <button className={"button"} type={"submit"}>
                  {"Dërgo kërkesën "}
                  <span>{"→"}</span>
                </button>
              </div>{" "}
              <p
                id={"form-feedback"}
                className={"success-message"}
                role={"status"}
                aria-live="polite"
                hidden={!feedback}
              >
                {feedback}
              </p>{" "}
            </form>{" "}
          </section>{" "}
        </div>{" "}
        <section
          id={"privacy"}
          className={"privacy-copy"}
          style={{ marginTop: "55px" }}
        >
          {" "}
          <h2 style={{ font: "600 24px var(--serif)", color: "var(--ink)" }}>
            {"Privatësia"}
          </h2>{" "}
          <p>
            {
              "Formulari është demonstrues dhe të dhënat nuk ruhen e nuk dërgohen askund. Mos vendos të dhëna reale të ndjeshme. Në një shërbim real, kjo faqe do të shpjegonte qartë përdorimin dhe ruajtjen e të dhënave."
            }
          </p>{" "}
        </section>{" "}
      </section>{" "}
    </main>
  );
}

function Services() {
  return (
    <main id="main">
      {" "}
      <section className={"page-intro"}>
        {" "}
        <span className={"tag"}>{"Shërbimet tona"}</span>{" "}
        <h1>{"Kujdes i veçantë për çdo fëmijë"}</h1>{" "}
        <p>
          {
            " Në Little Nest ofrojmë shërbime të ndryshme për kujdesin, edukimin dhe zhvillimin e fëmijëve. Qëllimi ynë është t'u ofrojmë prindërve siguri dhe fëmijëve një ambient të dashur. "
          }
        </p>{" "}
      </section>{" "}
      <section className={"services-section"} id={"services"}>
        {" "}
        <div className={"section-heading"}>
          {" "}
          <span className={"tag"}>{"Çfarë ofrojmë?"}</span>{" "}
          <h2>{"Shërbimet tona kryesore"}</h2>{" "}
          <p>
            {
              " Zgjidhni shërbimin që i përshtatet më së miri nevojave të fëmijës suaj. "
            }
          </p>{" "}
        </div>{" "}
        <div className={"content-grid"}>
          {" "}
          <article className={"content-card"}>
            {" "}
            <span className={"icon-bubble"} aria-hidden={"true"}>
              {" ☀️ "}
            </span>{" "}
            <span className={"tag"}>{"Ditore · 1–6 vjeç"}</span>{" "}
            <h2>{"Kujdes ditor"}</h2>{" "}
            <p>
              {
                " Një ditë me lojë, aktivitete, pushim dhe komunikim të rregullt me prindërit. "
              }
            </p>{" "}
            <a className={"text-link"} href={"contact.html#booking"}>
              {" Pyet për vende → "}
            </a>{" "}
          </article>{" "}
          <article className={"content-card"}>
            {" "}
            <span className={"icon-bubble"} aria-hidden={"true"}>
              {" 🧸 "}
            </span>{" "}
            <span className={"tag"}>{"Sipas orarit"}</span>{" "}
            <h2>{"Kujdes individual"}</h2>{" "}
            <p>
              {
                " Kujdes i përshtatur sipas nevojave të fëmijës, me vëmendje dhe përkujdesje individuale. "
              }
            </p>{" "}
            <a className={"text-link"} href={"contact.html#booking"}>
              {" Pyet për shërbimin → "}
            </a>{" "}
          </article>{" "}
          <article className={"content-card"}>
            {" "}
            <span className={"icon-bubble"} aria-hidden={"true"}>
              {" 🎨 "}
            </span>{" "}
            <span className={"tag"}>{"Kreativitet dhe argëtim"}</span>{" "}
            <h2>{"Aktivitete edukative"}</h2>{" "}
            <p>
              {
                " Vizatim, ngjyrosje, punime kreative dhe lojëra që ndihmojnë në zhvillimin e aftësive të fëmijëve. "
              }
            </p>{" "}
            <a className={"text-link"} href={"contact.html#booking"}>
              {" Mëso më shumë → "}
            </a>{" "}
          </article>{" "}
          <article className={"content-card"}>
            {" "}
            <span className={"icon-bubble"} aria-hidden={"true"}>
              {" 📚 "}
            </span>{" "}
            <span className={"tag"}>{"Të mësuarit përmes lojës"}</span>{" "}
            <h2>{"Mbështetje në mësim"}</h2>{" "}
            <p>
              {
                " Aktivitete të thjeshta edukative që ndihmojnë fëmijët të zhvillojnë gjuhën, kujtesën dhe aftësitë njohëse. "
              }
            </p>{" "}
            <a className={"text-link"} href={"contact.html#booking"}>
              {" Pyet për vende → "}
            </a>{" "}
          </article>{" "}
          <article className={"content-card"}>
            {" "}
            <span className={"icon-bubble"} aria-hidden={"true"}>
              {" 🌳 "}
            </span>{" "}
            <span className={"tag"}>{"Aktivitete në natyrë"}</span>{" "}
            <h2>{"Lojëra dhe argëtim"}</h2>{" "}
            <p>
              {
                " Aktivitete argëtuese dhe lojëra që nxisin bashkëpunimin, lëvizjen dhe socializimin e fëmijëve. "
              }
            </p>{" "}
            <a className={"text-link"} href={"contact.html#booking"}>
              {" Mëso më shumë → "}
            </a>{" "}
          </article>{" "}
          <article className={"content-card"}>
            {" "}
            <span className={"icon-bubble"} aria-hidden={"true"}>
              {" 💛 "}
            </span>{" "}
            <span className={"tag"}>{"Kujdes dhe mirëqenie"}</span>{" "}
            <h2>{"Përkujdesje e përditshme"}</h2>{" "}
            <p>
              {
                " Vëmendje ndaj nevojave të përditshme të fëmijëve, duke përfshirë pushimin, ushqimin dhe higjienën. "
              }
            </p>{" "}
            <a className={"text-link"} href={"contact.html#booking"}>
              {" Kontakto tani → "}
            </a>{" "}
          </article>{" "}
        </div>{" "}
      </section>{" "}
      <section className={"why-us"}>
        {" "}
        <span className={"tag"}>{"Pse Little Nest?"}</span>{" "}
        <h2>{"Një ambient ku fëmijët ndihen mirë"}</h2>{" "}
        <ul>
          {" "}
          <li>{"Ambient i sigurt dhe miqësor."}</li>{" "}
          <li>{"Aktivitete të përshtatshme për moshën."}</li>{" "}
          <li>{"Kujdes dhe vëmendje ndaj çdo fëmije."}</li>{" "}
          <li>{"Komunikim i vazhdueshëm me prindërit."}</li>{" "}
        </ul>{" "}
        <a href={"contact.html#booking"} className={"button"}>
          {" Rezervo një shërbim "}
        </a>{" "}
      </section>{" "}
    </main>
  );
}

function About() {
  return (
    <main id="main">
      {" "}
      <section className={"page-intro"}>
        {" "}
        <span className={"tag"}>{"Rreth Little Nest"}</span>{" "}
        <h1>{"Një vend i vogël me shumë dashuri"}</h1>{" "}
        <p>
          {
            " Little Nest është një platformë e krijuar për t'i ndihmuar prindërit të gjejnë shërbime të përshtatshme dhe të besueshme për kujdesin ndaj fëmijëve. "
          }
        </p>{" "}
      </section>{" "}
      <section className={"about-story"}>
        {" "}
        <div className={"section-heading"}>
          {" "}
          <span className={"tag"}>{"Historia jonë"}</span>{" "}
          <h2>{"Kush jemi ne?"}</h2>{" "}
        </div>{" "}
        <p>
          {
            " Little Nest lindi nga ideja për të krijuar një hapësirë ku prindërit mund të informohen më lehtë për mundësitë e kujdesit ndaj fëmijëve. Ne besojmë se kujdesi cilësor fillon me përkushtim, mirëkuptim dhe një ambient ku çdo fëmijë ndihet i pranuar dhe i vlerësuar. "
          }
        </p>{" "}
      </section>{" "}
      <section className={"content-grid"}>
        {" "}
        <article className={"content-card"}>
          {" "}
          <span className={"icon-bubble"} aria-hidden={"true"}>
            {" 💛 "}
          </span>{" "}
          <span className={"tag"}>{"Misioni ynë"}</span> <h2>{"Misioni"}</h2>{" "}
          <p>
            {
              " Misioni ynë është t'u ofrojmë prindërve qasje të lehtë në informacione për shërbimet e kujdesit ndaj fëmijëve dhe të promovojmë një ambient të sigurt, mbështetës dhe edukativ. "
            }
          </p>{" "}
        </article>{" "}
        <article className={"content-card"}>
          {" "}
          <span className={"icon-bubble"} aria-hidden={"true"}>
            {" 🌱 "}
          </span>{" "}
          <span className={"tag"}>{"E ardhmja jonë"}</span> <h2>{"Vizioni"}</h2>{" "}
          <p>
            {
              " Vizioni ynë është të bëhemi një platformë e dobishme për familjet, duke lehtësuar gjetjen e shërbimeve cilësore dhe duke mbështetur zhvillimin e fëmijëve. "
            }
          </p>{" "}
        </article>{" "}
      </section>{" "}
      <section className={"values-section"}>
        {" "}
        <div className={"section-heading"}>
          {" "}
          <span className={"tag"}>{"Ajo që na dallon"}</span>{" "}
          <h2>{"Vlerat tona"}</h2>{" "}
          <p>
            {
              " Parimet që udhëheqin mënyrën se si e konceptojmë kujdesin ndaj fëmijëve. "
            }
          </p>{" "}
        </div>{" "}
        <div className={"content-grid"}>
          {" "}
          <article className={"content-card"}>
            {" "}
            <span className={"icon-bubble"} aria-hidden={"true"}>
              {" 🛡️ "}
            </span>{" "}
            <h2>{"Siguria"}</h2>{" "}
            <p>
              {" Siguria dhe mirëqenia e fëmijëve janë gjithmonë prioritet. "}
            </p>{" "}
          </article>{" "}
          <article className={"content-card"}>
            {" "}
            <span className={"icon-bubble"} aria-hidden={"true"}>
              {" ❤️ "}
            </span>{" "}
            <h2>{"Kujdesi"}</h2>{" "}
            <p>
              {" Çdo fëmijë meriton vëmendje, respekt dhe përkujdesje. "}
            </p>{" "}
          </article>{" "}
          <article className={"content-card"}>
            {" "}
            <span className={"icon-bubble"} aria-hidden={"true"}>
              {" 🤝 "}
            </span>{" "}
            <h2>{"Bashkëpunimi"}</h2>{" "}
            <p>
              {
                " Komunikimi dhe bashkëpunimi me prindërit janë shumë të rëndësishëm. "
              }
            </p>{" "}
          </article>{" "}
        </div>{" "}
      </section>{" "}
      <section className={"our-goal"}>
        {" "}
        <span className={"tag"}>{"Qëllimi ynë"}</span>{" "}
        <h2>{"Kujdesi fillon me një hap të vogël"}</h2>{" "}
        <p>
          {
            " Synojmë që çdo prind të ndihet më i informuar dhe çdo fëmijë të ketë mundësinë të rritet në një ambient të dashur dhe mbështetës. "
          }
        </p>{" "}
        <a href={"services.html"} className={"button"}>
          {" Shiko shërbimet "}
        </a>{" "}
      </section>{" "}
      <div className={"notice"}>
        {
          " Little Nest është prototip universitar. Emrat, ekipi, adresa dhe ofertat janë shembullore. "
        }
      </div>{" "}
    </main>
  );
}
function Home() {
  return (
    <main id="main">
      <Hero />
      <Stats />
      <ServicesPreview />
      <AboutPreview />
      <Testimonials />
      <FAQ />
      <CallToAction />
    </main>
  );
}
export default function App() {
  const page =
    location.pathname
      .split("/")
      .pop()
      ?.replace(/\.html$/, "") || "index";
  const pages = {
    index: Home,
    services: Services,
    programs: Programs,
    about: About,
    contact: Contact,
  };
  const Page = pages[page] || Home;
  useEffect(() => {
    if (location.hash) {
      requestAnimationFrame(() =>
        document
          .getElementById(decodeURIComponent(location.hash.slice(1)))
          ?.scrollIntoView(),
      );
    }
  }, []);
  return (
    <>
      <a className="skip-link" href="#main">
        Kalo te përmbajtja
      </a>
      <Header page={page} />
      <Page />
      <Footer />
    </>
  );
}
