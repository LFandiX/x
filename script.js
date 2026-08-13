// Palet aksen per kategori — dipetakan ke variabel CSS
const ACCENTS = {
  magenta:      { solid: "var(--magenta)",      soft: "rgba(229, 0, 90, 0.16)" },
  violet:       { solid: "var(--violet)",       soft: "rgba(116, 49, 245, 0.18)" },
  lifender:     { solid: "var(--lifender)",     soft: "rgba(128, 131, 250, 0.18)" },
  burgundy:     { solid: "var(--burgundy)",     soft: "rgba(121, 21, 72, 0.28)" },
  blue:         { solid: "var(--blue)",         soft: "rgba(30, 34, 170, 0.28)" },
  "soft-magenta": { solid: "var(--soft-magenta)", soft: "rgba(252, 154, 196, 0.18)" },
};

function accentOf(key) {
  return ACCENTS[key] || ACCENTS.violet;
}

function renderChips() {
  const nav = document.getElementById("chipNav");
  nav.innerHTML = APP_CATEGORIES.map((cat) => {
    const a = accentOf(cat.accent);
    return `
      <button class="chip" data-target="${cat.id}">
        <span class="chip-dot" style="background:${a.solid}"></span>
        ${cat.title}
      </button>`;
  }).join("");

  nav.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    document.getElementById(btn.dataset.target)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function renderSections() {
  const root = document.getElementById("sections");
  root.innerHTML = APP_CATEGORIES.map((cat) => {
    const a = accentOf(cat.accent);
    const cards = cat.apps.map((app) => {
      const letter = app.name.trim().charAt(0).toUpperCase();
      return `
        <a class="app-card" href="${app.url}" target="_blank" rel="noopener"
           data-name="${app.name.toLowerCase()}" data-desc="${(app.desc || "").toLowerCase()}">
          <span class="app-icon" style="background:${a.soft}; color:${a.solid}">${letter}</span>
          <span class="app-text">
            <span class="app-name">${app.name}</span>
            <span class="app-desc">${app.desc || ""}</span>
          </span>
        </a>`;
    }).join("");

    return `
      <section class="category" id="${cat.id}">
        <div class="category-head">
          <span class="category-dot" style="background:${a.solid}"></span>
          <h2 class="category-title">${cat.title}</h2>
          <span class="category-count">${cat.apps.length}</span>
        </div>
        <div class="card-grid">${cards}</div>
      </section>`;
  }).join("");
}

function setupSearch() {
  const input = document.getElementById("searchInput");
  const empty = document.getElementById("emptyState");

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    let anyVisible = false;

    document.querySelectorAll(".category").forEach((section) => {
      let sectionHasMatch = false;
      section.querySelectorAll(".app-card").forEach((card) => {
        const match = !q || card.dataset.name.includes(q) || card.dataset.desc.includes(q);
        card.style.display = match ? "" : "none";
        if (match) sectionHasMatch = true;
      });
      section.style.display = sectionHasMatch ? "" : "none";
      if (sectionHasMatch) anyVisible = true;
    });

    empty.hidden = anyVisible;
  });
}

function tickClock() {
  const el = document.getElementById("clock");
  const update = () => {
    const now = new Date();
    el.textContent = now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
  };
  update();
  setInterval(update, 15000);
}

function greetByTime() {
  const hour = new Date().getHours();
  const eyebrow = document.querySelector(".hero-eyebrow");
  if (!eyebrow) return;
  if (hour < 11) eyebrow.textContent = "Selamat pagi";
  else if (hour < 15) eyebrow.textContent = "Selamat siang";
  else if (hour < 19) eyebrow.textContent = "Selamat sore";
  else eyebrow.textContent = "Selamat malam";
}

renderChips();
renderSections();
setupSearch();
tickClock();
greetByTime();
