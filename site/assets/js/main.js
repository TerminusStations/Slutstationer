const AGE_KEY = "slutstationer.ageOk";

const state = { zines: [], rentals: [] };

async function loadJson(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`${path}: ${res.status}`);
  return res.json();
}

function esc(str) {
  const div = document.createElement("div");
  div.textContent = String(str);
  return div.innerHTML;
}

function tile({ cover, meta, title, summary, footer }) {
  return `
    <article class="tile">
      <img src="${esc(cover)}" alt="" loading="lazy">
      <div class="tile__body">
        <span class="tile__meta">${meta}</span>
        <h4>${esc(title)}</h4>
        <p>${esc(summary)}</p>
        <div class="tile__footer">${footer}</div>
      </div>
    </article>`;
}

function renderZines(list) {
  const grid = document.getElementById("zine-grid");
  const empty = document.getElementById("archive-empty");
  if (!grid) return;
  grid.innerHTML = list
    .map((z) =>
      tile({
        cover: z.cover,
        meta: [z.creator, z.year, z.format].filter(Boolean).join(" · "),
        title: z.title,
        summary: z.summary,
        footer: `${(z.themes || []).map((t) => `<span class="badge">${esc(t)}</span>`).join(" ")}
                 ${z.mature ? '<span class="badge">18+</span>' : ""}`,
      })
    )
    .join("");
  if (empty) empty.hidden = list.length > 0;
}

function renderRentals(list) {
  const grid = document.getElementById("rental-grid");
  const empty = document.getElementById("rental-empty");
  if (!grid) return;
  grid.innerHTML = list
    .map((r) =>
      tile({
        cover: r.preview,
        meta: [r.type === "video" ? "Video" : "Photo set", r.creator, r.size].filter(Boolean).join(" · "),
        title: r.title,
        summary: `Rental window: ${r.rentalDays} days`,
        footer: `<strong>€${r.priceEur}</strong>
                 ${(r.tags || []).map((t) => `<span class="badge">${esc(t)}</span>`).join(" ")}
                 ${r.mature ? '<span class="badge">18+</span>' : ""}`,
      })
    )
    .join("");
  if (empty) empty.hidden = list.length > 0;
}

function storageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function storageSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}

function setupAgeGate() {
  const gate = document.getElementById("age-gate");
  if (!gate) return;
  if (storageGet(AGE_KEY) === "1") {
    gate.hidden = true;
    return;
  }
  gate.hidden = false;
  document.getElementById("age-yes").addEventListener("click", () => {
    storageSet(AGE_KEY, "1");
    gate.hidden = true;
  });
}

function normalise(s) {
  return (s || "").toString().toLowerCase();
}

function setupArchivePage() {
  const search = document.getElementById("archive-search");
  const yearSel = document.getElementById("archive-year");
  if (!search || !yearSel) return;

  [...new Set(state.zines.map((z) => z.year).filter(Boolean))]
    .sort()
    .forEach((y) => {
      const opt = document.createElement("option");
      opt.value = y;
      opt.textContent = y;
      yearSel.appendChild(opt);
    });

  const apply = () => {
    const q = normalise(search.value);
    const y = yearSel.value;
    renderZines(
      state.zines.filter((z) => {
        const hay = normalise([z.title, z.creator, z.summary, ...(z.themes || [])].join(" "));
        return hay.includes(q) && (!y || String(z.year) === y);
      })
    );
  };
  search.addEventListener("input", apply);
  yearSel.addEventListener("change", apply);
  apply();
}

function setupRentalsPage() {
  const search = document.getElementById("rental-search");
  const typeSel = document.getElementById("rental-type");
  if (!search || !typeSel) return;

  const apply = () => {
    const q = normalise(search.value);
    const t = typeSel.value;
    renderRentals(
      state.rentals.filter((r) => {
        const hay = normalise([r.title, r.creator, r.size, ...(r.tags || [])].join(" "));
        return hay.includes(q) && (!t || r.type === t);
      })
    );
  };
  search.addEventListener("input", apply);
  typeSel.addEventListener("change", apply);
  apply();
}

async function init() {
  setupAgeGate();
  try {
    const [zines, rentals] = await Promise.all([loadJson("data/zines.json"), loadJson("data/rentals.json")]);
    state.zines = zines;
    state.rentals = rentals;
  } catch (err) {
    console.error("Failed to load content data:", err);
  }

  const latest = document.getElementById("latest-zines");
  if (latest) {
    latest.innerHTML = state.zines
      .slice(0, 3)
      .map((z) =>
        tile({
          cover: z.cover,
          meta: [z.creator, z.year].filter(Boolean).join(" · "),
          title: z.title,
          summary: z.summary,
          footer: `<a href="archive.html">View in archive →</a>${z.mature ? ' <span class="badge">18+</span>' : ""}`,
        })
      )
      .join("");
  }

  setupArchivePage();
  setupRentalsPage();
}

init();
