const searchInput = document.getElementById("search");
const yearSelect = document.getElementById("year");
const venueSelect = document.getElementById("venue");
const papersContainer = document.getElementById("papers");
const showingText = document.getElementById("showing");
const totalText = document.getElementById("total");
const resetButton = document.getElementById("reset");
const readCount = document.getElementById("read-count");
const storageStatus = document.getElementById("storage-status");
const viewTabs = [...document.querySelectorAll(".view-tab")];
let currentView = "all";
let persistenceMode = "local";
let progressRevision = 0;
const STORAGE_KEY = "dbms-testing-paper-progress-v1";
const notesOpen = new Set();
const saveTimers = new Map();

function normalizeProgress(stored) {
  if (!stored || typeof stored !== "object" || Array.isArray(stored)) return {};
  return Object.fromEntries(
    Object.entries(stored).map(([id, state]) => [id, {
      read: Boolean(state && state.read),
      note: typeof state?.note === "string" ? state.note : "",
    }]),
  );
}

function loadProgress() {
  try {
    return normalizeProgress(JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"));
  } catch {
    return {};
  }
}

const paperProgress = loadProgress();

function replaceProgress(nextProgress) {
  for (const id of Object.keys(paperProgress)) delete paperProgress[id];
  Object.assign(paperProgress, nextProgress);
}

function getProgress(id) {
  return paperProgress[id] || { read: false, note: "" };
}

function saveLocalBackup() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(paperProgress));
    return true;
  } catch {
    return false;
  }
}

function getSavedLabel() {
  return persistenceMode === "server" ? "Saved" : "Saved in this browser";
}

async function saveProgress({ keepalive = false } = {}) {
  const localSaved = saveLocalBackup();
  if (persistenceMode === "local") return { ok: localSaved, localOnly: localSaved };

  try {
    const response = await fetch("/api/progress", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(paperProgress),
      keepalive,
    });
    if (!response.ok) throw new Error("Server save failed");
    return { ok: true, localOnly: false };
  } catch {
    return { ok: false, localOnly: localSaved };
  }
}

async function initializePersistence() {
  const localSnapshot = { ...paperProgress };
  const revisionAtStart = progressRevision;

  try {
    const response = await fetch("/api/progress", { cache: "no-store" });
    if (!response.ok) throw new Error("Server storage unavailable");
    const serverProgress = normalizeProgress(await response.json());
    persistenceMode = "server";

    if (progressRevision !== revisionAtStart) {
      replaceProgress({ ...serverProgress, ...paperProgress });
      await saveProgress();
    } else {
      const merged = { ...localSnapshot, ...serverProgress };
      replaceProgress(merged);
      if (Object.keys(merged).length > Object.keys(serverProgress).length) {
        await saveProgress();
      }
    }

    storageStatus.textContent = "Durable storage connected: data/progress.json";
    storageStatus.classList.remove("storage-warning");
  } catch {
    persistenceMode = "local";
    storageStatus.textContent = "Browser-only mode: run python server.py to save records in data/progress.json.";
    storageStatus.classList.add("storage-warning");
  }
  render();
}

const years = [...new Set(papers.map((paper) => paper.year))].sort((a, b) => b - a);
const venues = [...new Set(papers.map((paper) => paper.venue))].sort((a, b) => a.localeCompare(b));

for (const year of years) {
  yearSelect.add(new Option(year, year));
}

for (const venue of venues) {
  venueSelect.add(new Option(venue, venue));
}

totalText.textContent = `${papers.length} papers`;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function formatAuthors(authors) {
  if (authors.length <= 3) {
    return authors.join(", ");
  }
  return `${authors.slice(0, 3).join(", ")}, et al.`;
}

function paperCard(paper) {
  const state = getProgress(paper.id);
  const isNotesOpen = notesOpen.has(paper.id);
  const ccfTag = paper.ccf
    ? `<span class="tag ccf-tag" title="CCF-${paper.ccf} recommended venue">CCF-${paper.ccf}</span>`
    : "";
  const topics = paper.topics
    .map((topic) => `<span class="tag topic-tag">${escapeHtml(topic)}</span>`)
    .join("");

  return `
    <article class="paper-card${state.read ? " is-read" : ""}" data-paper-id="${paper.id}">
      <h2 class="paper-title">
        <a href="${escapeHtml(paper.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(paper.title)}</a>
      </h2>
      <div class="tags" aria-label="Paper metadata">
        <span class="tag venue-tag">${escapeHtml(paper.venue)}</span>
        <span class="tag year-tag">${paper.year}</span>
        ${ccfTag}
        ${topics}
      </div>
      <p class="authors" title="${escapeHtml(paper.authors.join(", "))}">${escapeHtml(formatAuthors(paper.authors))}</p>
      <div class="paper-actions">
        <label class="read-control">
          <input type="checkbox" data-action="read" data-id="${paper.id}" ${state.read ? "checked" : ""}>
          <span>Read</span>
        </label>
        <button class="notes-toggle${state.note ? " has-notes" : ""}" type="button" data-action="toggle-notes" data-id="${paper.id}" aria-expanded="${isNotesOpen}" aria-controls="notes-${paper.id}">
          <span>Notes</span><span class="note-dot" aria-hidden="true"></span>
        </button>
      </div>
      <div id="notes-${paper.id}" class="notes-panel" ${isNotesOpen ? "" : "hidden"}>
        <label class="sr-only" for="note-${paper.id}">Notes for ${escapeHtml(paper.title)}</label>
        <textarea id="note-${paper.id}" data-action="note" data-id="${paper.id}" rows="3" placeholder="Write your thoughts, questions, or reproduction notes…">${escapeHtml(state.note)}</textarea>
        <div class="notes-meta">
          <span class="note-status" data-id="${paper.id}" role="status">${state.note ? getSavedLabel() : "Notes save automatically"}</span>
          <span>Private to this computer</span>
        </div>
      </div>
    </article>`;
}

function getReadCount() {
  return papers.filter((paper) => getProgress(paper.id).read).length;
}

function updateReadCount() {
  readCount.textContent = getReadCount();
}

function switchView(view) {
  currentView = view;
  for (const tab of viewTabs) {
    const isActive = tab.dataset.view === view;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-pressed", String(isActive));
  }
  render();
}

function render() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const selectedYear = yearSelect.value;
  const selectedVenue = venueSelect.value;

  const filtered = papers.filter((paper) => {
    const searchable = [
      paper.title,
      paper.venue,
      paper.authors.join(" "),
      paper.topics.join(" "),
    ].join(" ").toLocaleLowerCase();

    return (currentView !== "read" || getProgress(paper.id).read)
      && (!query || searchable.includes(query))
      && (selectedYear === "all" || String(paper.year) === selectedYear)
      && (selectedVenue === "all" || paper.venue === selectedVenue);
  });

  const viewTotal = currentView === "read" ? getReadCount() : papers.length;
  const viewLabel = currentView === "read" ? " read papers" : " papers";
  showingText.textContent = `Showing ${filtered.length} of ${viewTotal}${viewLabel}`;
  updateReadCount();
  resetButton.hidden = !query && selectedYear === "all" && selectedVenue === "all";

  if (!filtered.length) {
    const hasNoReadPapers = currentView === "read" && viewTotal === 0;
    papersContainer.innerHTML = `
      <div class="empty-state">
        <h2>${hasNoReadPapers ? "No read papers yet" : currentView === "read" ? "No matching read papers" : "No papers found"}</h2>
        <p>${hasNoReadPapers ? "Mark a paper as Read and it will appear here." : "Try a different keyword, year, or venue."}</p>
      </div>`;
    return;
  }

  papersContainer.innerHTML = filtered.map(paperCard).join("");
}

function resetFilters() {
  searchInput.value = "";
  yearSelect.value = "all";
  venueSelect.value = "all";
  render();
  searchInput.focus();
}

function findPaperElement(selector, id) {
  return [...papersContainer.querySelectorAll(selector)]
    .find((element) => element.dataset.id === id);
}

function setNoteStatus(id, text, isError = false) {
  const status = findPaperElement(".note-status", id);
  if (status) {
    status.textContent = text;
    status.dataset.error = String(isError);
  }
}

function describeSaveResult(result) {
  if (result.ok) return getSavedLabel();
  if (result.localOnly) return "Server unavailable — browser backup saved";
  return "Could not save — server and browser storage are unavailable";
}

async function flushNote(id) {
  clearTimeout(saveTimers.get(id));
  saveTimers.delete(id);
  const result = await saveProgress();
  setNoteStatus(id, describeSaveResult(result), !result.ok);
  return result.ok;
}

function updateNoteIndicator(id) {
  const button = findPaperElement(".notes-toggle", id);
  if (button) {
    button.classList.toggle("has-notes", Boolean(getProgress(id).note.trim()));
  }
}

papersContainer.addEventListener("change", async (event) => {
  const checkbox = event.target.closest('[data-action="read"]');
  if (!checkbox) return;

  const id = checkbox.dataset.id;
  paperProgress[id] = { ...getProgress(id), read: checkbox.checked };
  progressRevision += 1;
  checkbox.closest(".paper-card").classList.toggle("is-read", checkbox.checked);
  const result = await saveProgress();
  if (!result.ok) setNoteStatus(id, describeSaveResult(result), true);
  if (currentView === "read" && !checkbox.checked) {
    render();
  } else {
    updateReadCount();
  }
});

papersContainer.addEventListener("click", (event) => {
  const button = event.target.closest('[data-action="toggle-notes"]');
  if (!button) return;

  const id = button.dataset.id;
  const panel = document.getElementById(`notes-${id}`);
  const shouldOpen = panel.hidden;
  panel.hidden = !shouldOpen;
  button.setAttribute("aria-expanded", String(shouldOpen));

  if (shouldOpen) {
    notesOpen.add(id);
    document.getElementById(`note-${id}`).focus();
  } else {
    notesOpen.delete(id);
  }
});

papersContainer.addEventListener("input", (event) => {
  const textarea = event.target.closest('[data-action="note"]');
  if (!textarea) return;

  const id = textarea.dataset.id;
  paperProgress[id] = { ...getProgress(id), note: textarea.value };
  progressRevision += 1;
  updateNoteIndicator(id);
  setNoteStatus(id, "Saving…");
  clearTimeout(saveTimers.get(id));
  saveTimers.set(id, setTimeout(() => flushNote(id), 350));
});

papersContainer.addEventListener("focusout", (event) => {
  const textarea = event.target.closest('[data-action="note"]');
  if (textarea && saveTimers.has(textarea.dataset.id)) {
    flushNote(textarea.dataset.id);
  }
});

window.addEventListener("pagehide", () => {
  for (const timer of saveTimers.values()) clearTimeout(timer);
  saveTimers.clear();
  saveProgress({ keepalive: true });
});

for (const tab of viewTabs) {
  tab.addEventListener("click", () => switchView(tab.dataset.view));
}

searchInput.addEventListener("input", render);
yearSelect.addEventListener("change", render);
venueSelect.addEventListener("change", render);
resetButton.addEventListener("click", resetFilters);

render();
initializePersistence();
