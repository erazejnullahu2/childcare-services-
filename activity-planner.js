"use strict";

// Plan javor demonstrues. Aktivitetet përshtaten nga një i rritur.
(() => {
  const plans = {
    little: [
      ["Ngjyra dhe prekje", "Prekni pëlhura të mëdha me tekstura të ndryshme.", 10],
      ["Këngë me gjeste", "Këndoni dhe përsëritni gjeste të thjeshta me duar.", 10],
      ["Libri me figura", "Shikoni figura të mëdha dhe emërtoni kafshët.", 10],
      ["Kulla e butë", "Vendosni njëra mbi tjetrën kuba të mëdhenj e të butë.", 15],
      ["Lëvizim me muzikë", "Lëvizni ngadalë me muzikë dhe pushoni kur ajo ndalet.", 10],
    ],
    preschool: [
      ["Pikturë me ngjyra", "Pikturoni një figurë me ngjyra të përshtatshme për fëmijë.", 20],
      ["Numërojmë së bashku", "Numëroni kuba të mëdhenj dhe renditini sipas ngjyrës.", 15],
      ["Tregim në grup", "Krijoni një tregim të shkurtër duke shtuar nga një fjali.", 20],
      ["Vëzhgojmë natyrën", "Vëzhgoni gjethet dhe përshkruani format e tyre me një të rritur.", 20],
      ["Ritëm dhe bashkëpunim", "Përsëritni ritme me duartrokitje në grup.", 15],
    ],
  };
  const days = ["E hënë", "E martë", "E mërkurë", "E enjte", "E premte"];

  function initActivityPlanner() {
    const container = document.querySelector("#programs .container");
    if (!container || document.getElementById("activity-planner")) return;

    const section = document.createElement("section");
    section.id = "activity-planner";
    section.className = "form-card";
    section.style.marginTop = "32px";
    // Vetëm tekst statik i projektit vendoset në këtë shabllon.
    section.innerHTML = `
      <h2>Planifikuesi javor i aktiviteteve</h2>
      <p>Zgjidh grupmoshën për të parë pesë ide për javën.</p>
      <div class="field">
        <label for="planner-age">Grupmosha</label>
        <select id="planner-age">
          <option value="little">1–2 vjeç</option>
          <option value="preschool">3–6 vjeç</option>
        </select>
      </div>
      <p id="planner-status" role="status" aria-live="polite"></p>
      <div class="content-grid" id="planner-results"></div>
      <p class="notice">Ide demonstrimi. Aktivitetet bëhen nën mbikëqyrjen e një të rrituri dhe përshtaten sipas nevojave të fëmijës.</p>
    `;
    container.append(section);

    const select = section.querySelector("#planner-age");
    const results = section.querySelector("#planner-results");
    const status = section.querySelector("#planner-status");

    function renderPlan() {
      const plan = plans[select.value] || plans.little;
      results.replaceChildren();

      plan.forEach(([title, description, minutes], index) => {
        const card = document.createElement("article");
        card.className = "content-card";
        const day = document.createElement("span");
        day.className = "tag";
        day.textContent = days[index];
        const heading = document.createElement("h3");
        heading.textContent = title;
        const detail = document.createElement("p");
        detail.textContent = description;
        const duration = document.createElement("p");
        duration.textContent = `Kohë e sugjeruar ${minutes} min`;
        card.append(day, heading, detail, duration);
        results.append(card);
      });

      status.textContent = `U shfaqën ${plan.length} aktivitete për grupmoshën ${select.selectedOptions[0].textContent}.`;
    }

    select.addEventListener("change", renderPlan);
    renderPlan();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initActivityPlanner, { once: true });
  } else {
    initActivityPlanner();
  }
})();
