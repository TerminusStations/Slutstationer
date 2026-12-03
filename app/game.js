const STORAGE_KEY = "slutstationer.game";

const DECKS = {
  scene: [
    "The last departure of the night.",
    "A platform nobody is waiting on.",
    "The station is closing, and one light stays on.",
    "A departure board that shows a train from years ago.",
    "The quiet between two announcements.",
    "A tunnel you have to walk through when the trains stop.",
  ],
  constraint: [
    "No dialogue allowed in this chapter.",
    "One sentence must be exactly seven words.",
    "Write it entirely in the present tense.",
    "A character must change their mind about something.",
    "The word 'train' may not appear.",
    "End the chapter mid-sentence.",
  ],
  object: [
    "A ticket for a train that never ran.",
    "Someone else's coat, left on a bench.",
    "A key that fits a door nobody recognises.",
    "A phone with one unread message.",
    "An umbrella, dry on a rainy night.",
    "A photograph of a platform, taken long ago.",
  ],
};

const KIND_LABEL = { scene: "Scene card", constraint: "Constraint card", object: "Object card" };

const app = document.getElementById("app");

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null;
  } catch {
    return null;
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function draw(deck, exclude) {
  const pool = DECKS[deck].filter((c) => c !== exclude);
  return pool[Math.floor(Math.random() * pool.length)];
}

function esc(str) {
  const div = document.createElement("div");
  div.textContent = String(str);
  return div.innerHTML;
}

function brand() {
  return `<a class="brand" href="#" id="home-link">Slutstationer<span> /</span> the co-writing game</a>`;
}

function render(html) {
  app.innerHTML = brand() + html;
  const home = document.getElementById("home-link");
  if (home) home.addEventListener("click", (e) => { e.preventDefault(); renderHome(); });
}

function newStory({ title, authors, chapters, mode }) {
  return {
    v: 1,
    title,
    authors,
    chaptersTotal: chapters,
    mode,
    chapters: [],
    currentTurn: 0,
    status: "writing",
    card: null,
    cardRerolled: false,
    screen: "handoff",
  };
}

function renderHome() {
  const state = loadState();
  const resume = state && state.status === "writing"
    ? `<div class="story-card">
         <h3>${esc(state.title)}</h3>
         <p class="meta">${esc(state.authors.join(" & "))} · chapter ${state.chapters.length + 1} of ${state.chaptersTotal} · ${state.mode} mode</p>
         <button class="btn" id="resume-btn">Resume story</button>
       </div>`
    : "";

  render(`
    <h2 class="title">Two writers. One story. Neither knows how it ends.</h2>
    <p class="lead">Take turns writing chapters of the same story. In blind mode you see nothing of the other writer's chapters until the terminus — then you read the whole thing for the first time, together.</p>
    ${resume}
    <button class="btn btn--primary" id="new-btn">Start a new story</button>
  `);

  const newBtn = document.getElementById("new-btn");
  if (newBtn) newBtn.addEventListener("click", renderSetup);
  const resumeBtn = document.getElementById("resume-btn");
  if (resumeBtn) resumeBtn.addEventListener("click", () => renderTurn(loadState()));
}

function renderSetup() {
  render(`
    <h2 class="title">New story</h2>
    <label for="title">Title (you can change it later)</label>
    <input type="text" id="title" placeholder="e.g. Platform Nine, Past Midnight" maxlength="80">
    <label for="author-a">First author</label>
    <input type="text" id="author-a" placeholder="Name of author 1" maxlength="40">
    <label for="author-b">Second author</label>
    <input type="text" id="author-b" placeholder="Name of author 2" maxlength="40">
    <label for="chapters">Chapters on this line</label>
    <select id="chapters">
      ${[4, 6, 8, 10, 12].map((n) => `<option value="${n}" ${n === 6 ? "selected" : ""}>${n} chapters</option>`).join("")}
    </select>
    <label>Mode</label>
    <div class="radio-row">
      <label><input type="radio" name="mode" value="blind" checked> Blind — read everything only at the terminus</label>
      <label><input type="radio" name="mode" value="open"> Open — see previous chapters as you write</label>
    </div>
    <p class="warn">Prototype: pass-and-play on one device. Matchmaking and online turns come later.</p>
    <button class="btn btn--primary" id="start-btn">Begin at the first station</button>
  `);

  document.getElementById("start-btn").addEventListener("click", () => {
    const title = document.getElementById("title").value.trim() || "Untitled line";
    const a = document.getElementById("author-a").value.trim();
    const b = document.getElementById("author-b").value.trim();
    if (!a || !b) {
      alert("Both authors need a name — it goes in the byline.");
      return;
    }
    const state = newStory({
      title,
      authors: [a, b],
      chapters: parseInt(document.getElementById("chapters").value, 10),
      mode: document.querySelector('input[name="mode"]:checked').value,
    });
    state.card = drawRandomCard();
    saveState(state);
    renderHandoff(state);
  });
}

function drawRandomCard() {
  const decks = Object.keys(DECKS);
  const kind = decks[Math.floor(Math.random() * decks.length)];
  return { kind, text: draw(kind, null) };
}

function activeAuthor(state) {
  return state.authors[state.chapters.length % 2];
}

function renderHandoff(state) {
  const who = activeAuthor(state);
  const n = state.chapters.length + 1;
  render(`
    <div class="handoff">
      <p class="progress">Chapter ${n} of ${state.chaptersTotal}</p>
      <p class="hint">Pass the device to</p>
      <p class="who">${esc(who)}</p>
      <p class="hint">${state.mode === "blind" ? "Blind mode: they will not see the story so far." : "Open mode: they will read the story so far."}</p>
      <button class="btn btn--primary" id="begin-btn">I'm ${esc(who)} — write chapter ${n}</button>
    </div>
  `);
  document.getElementById("begin-btn").addEventListener("click", () => renderTurn(state));
}

function renderTurn(state) {
  const who = activeAuthor(state);
  const n = state.chapters.length + 1;
  const previous = state.chapters
    .map((c, i) => `
      <div class="chapter">
        <div class="byline">Chapter ${i + 1} — ${esc(c.author)} · <span class="card">${esc(c.card.text)}</span></div>
        <p>${esc(c.text)}</p>
      </div>`)
    .join("");

  render(`
    <p class="progress">Chapter ${n} of ${state.chaptersTotal} · ${esc(state.title)}</p>
    <h2 class="title">${esc(who)} is writing</h2>
    ${state.mode === "open" && state.chapters.length ? `<h3>So far</h3>${previous}<hr class="divider">` : ""}
    ${state.mode === "blind" && state.chapters.length === 0 ? `<p class="notice">Blind mode: your opening chapter sets the tone. The next writer won't see it until the terminus.</p>` : ""}
    ${state.mode === "blind" && state.chapters.length > 0 ? `<p class="notice">Blind mode: you can't read the other chapters. ${state.chapters.length} chapter${state.chapters.length === 1 ? "" : "s"} are already written. Write as if the reader has followed everything.</p>` : ""}
    <div class="card-draw" id="card-box">
      <span class="kind">${KIND_LABEL[state.card.kind]}${state.cardRerolled ? " · rerolled" : ""}</span>
      <div class="text">“${esc(state.card.text)}”</div>
    </div>
    ${!state.cardRerolled ? `<button class="btn btn--ghost btn--small" id="reroll-btn">Reroll card (once)</button>` : ""}
    <label for="chapter-text">Your chapter</label>
    <textarea id="chapter-text" placeholder="Write your chapter…"></textarea>
    <p class="warn" id="len-warn" hidden>A chapter needs at least 120 characters.</p>
    <div class="row spread">
      <button class="btn btn--ghost btn--small" id="quit-btn">Abandon story</button>
      <button class="btn btn--primary" id="submit-btn">${n === state.chaptersTotal ? "Write the terminus" : "Hand over to the next station"}</button>
    </div>
  `);

  document.getElementById("reroll-btn").addEventListener("click", () => {
    state.card = draw(state.card.kind, state.card.text);
    state.cardRerolled = true;
    saveState(state);
    renderTurn(state);
  });

  document.getElementById("quit-btn").addEventListener("click", () => {
    if (confirm("Abandon this story? It will be deleted.")) {
      localStorage.removeItem(STORAGE_KEY);
      renderHome();
    }
  });

  document.getElementById("submit-btn").addEventListener("click", () => {
    const text = document.getElementById("chapter-text").value.trim();
    if (text.length < 120) {
      document.getElementById("len-warn").hidden = false;
      return;
    }
    state.chapters.push({ author: who, text, card: state.card });
    state.currentTurn = n;
    state.card = null;
    state.cardRerolled = false;
    if (n >= state.chaptersTotal) {
      state.status = "done";
      state.screen = "terminus";
      saveState(state);
      renderTerminus(state);
    } else {
      state.screen = "handoff";
      saveState(state);
      renderHandoff(state);
    }
  });
}

function storyToMarkdown(state) {
  const lines = [
    `# ${state.title}`,
    "",
    `*A Slutstationer story by ${state.authors.join(" & ")} — ${state.chaptersTotal} chapters, ${state.mode} mode.*`,
    "",
  ];
  state.chapters.forEach((c, i) => {
    lines.push(`## Chapter ${i + 1} — ${c.author}`, "", `*Card: “${c.card.text}”*`, "", c.text, "");
  });
  lines.push("---", "", "*Written on the Slutstationer line. Every story ends at a terminus.*");
  return lines.join("\n");
}

function renderTerminus(state) {
  const full = state.chapters
    .map((c, i) => `
      <div class="chapter">
        <div class="byline">Chapter ${i + 1} — ${esc(c.author)} · <span class="card">${esc(c.card.text)}</span></div>
        <p>${esc(c.text)}</p>
      </div>`)
    .join("");

  render(`
    <p class="progress">Terminus · all stations passed</p>
    <h2 class="title">${esc(state.title)}</h2>
    <p class="lead">The complete story, read together for the first time.</p>
    ${full}
    <hr class="divider">
    <div class="row spread">
      <button class="btn btn--ghost btn--small" id="export-btn">Export as Markdown</button>
      <button class="btn btn--primary" id="again-btn">Start a new line</button>
    </div>
  `);

  document.getElementById("export-btn").addEventListener("click", () => {
    const blob = new Blob([storyToMarkdown(state)], { type: "text/markdown" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${state.title.replace(/[^\w\- ]+/g, "").trim().replace(/\s+/g, "-").toLowerCase() || "slutstationer-story"}.md`;
    a.click();
    URL.revokeObjectURL(a.href);
  });

  document.getElementById("again-btn").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    renderSetup();
  });
}

function init() {
  const state = loadState();
  if (state && state.status === "writing") {
    if (state.screen === "handoff") renderHandoff(state);
    else if (state.screen === "terminus") renderTerminus(state);
    else renderTurn(state);
  } else {
    renderHome();
  }
}

init();
