const $ = (id) => document.getElementById(id);
const icons = {
  file:"M5 3h9l5 5v13H5zM14 3v6h5M9 13h6m-6 4h5",
  menu:"M3 6h18M3 12h18M3 18h18", top:"M5 12l7-7 7 7M12 5v15",
  chart:"M4 3v17h17M9 15v-4m5 4V5m5 10V8",
  library:"M4 5h6v6H4zM14 5h6v6h-6zM4 15h6v6H4zM14 15h6v6h-6z",
  book:"M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  arrow:"M9 5l7 7-7 7", link:"M6 18L18 6M7 6h11v11",
  db:"M3 6a9 3.5 0 1 0 18 0 9 3.5 0 1 0-18 0v12a9 3.5 0 0 0 18 0V6M3 12a9 3.5 0 0 0 18 0",
  security:"M12 2l9 4c0 9-4 13-9 16-5-3-9-7-9-16zM8 12l3 3 5-6",
  software:"M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",
  systems:"M3 4h18v12H3zM12 16v4m-5 0h10",
  search:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6",
  sort:"M3 6h12M3 11h9M3 16h5M18 6v14l-4-4m4 4 4-4",
};
function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
}
document.querySelectorAll("[data-icon]").forEach(el => el.insertAdjacentHTML("afterbegin", icon(el.dataset.icon)));
let kind = "", topic = "";
const groups = [
  ["Database", "db", ["SIGMOD","VLDB","ICDE","WWW","SIGKDD","SIGIR"]],
  ["Software Engineering","software",["ICSE","ISSTA","FSE","ASE","OOPSLA","PLDI","POPL","FM","CAV"]],
  ["Security","security",["USENIX Security","CCS","S&P","NDSS","CRYPTO","EUROCRYPT"]],
  ["Systems","systems",["OSDI","SOSP","ASPLOS","USENIX ATC","EuroSys","NSDI","FAST","HPDC"]],
  ["Other conferences","library",[]], ["Journals","book",[]],
];
function choices(values, key) {
  return values.map(([name,count]) => `<button data-${key}="${escapeHtml(name)}">${escapeHtml(name)}<span>${count}</span></button>`).join("");
}
function counts(list) {
  const map = new Map();
  for (const name of list) map.set(name, (map.get(name) || 0) + 1);
  return [...map].sort(([a,n],[b,m]) => m-n || a.localeCompare(b));
}
function buildNav() {
  $("preprint-count").textContent = papers.filter(p => p.kind === "preprint").length;
  for (const p of papers) {
    if (p.kind === "preprint") continue;
    p.group = p.kind === "journal" ? 5 : groups.findIndex(g => g[2].includes(p.venue));
    if (p.group < 0) p.group = 4;
  }
  $("groups").innerHTML = groups.map(([name,type],i) => {
    const list = papers.filter(p => p.group === i);
    if (!list.length) return "";
    const rows = counts(list.map(p => p.venue));
    if (type === "security") {
      for (const venue of groups[i][2].slice(0, 4)) {
        if (!rows.some(([name]) => name === venue)) rows.push([venue, 0]);
      }
    }
    return `<details ${i === 0 ? "open" : ""}><summary>${icon(type)}${name}<span>${list.length}</span>${icon("arrow")}</summary>${choices(rows, "venue")}</details>`;
  }).join("");
  $("topics").innerHTML = choices(counts(papers.flatMap(p => p.topics)), "topic");
  $("updated").textContent = typeof scannedOn === "string" ? "Updated " + scannedOn : "";
}
function timeline(list) {
  const buckets = years.map(year => list.filter(p => p.year === year));
  const max = Math.max(1,...buckets.map(bucket => bucket.length));
  $("years").innerHTML = buckets.map((bucket,i) => {
    const year = years[i], n = bucket.length;
    const bars = ["preprint","journal","conference"].map(key => {
      const count = bucket.filter(p => p.kind === key).length;
      return count ? `<i class="${key}" style="height:${Math.max(2, count*78/max)}px"></i>` : "";
    });
    return `<button title="${year} · ${n} papers" data-year="${year}" aria-pressed="${String(year) === yearSelect.value}"><strong>${n || ""}</strong>${bars.join("")}<span>${year}</span></button>`;
  }).reverse().join("");
}
function sidebarOpen(open) {
  $("sidebar").classList.toggle("open", open);
  $("menu").setAttribute("aria-expanded", open);
}
$("menu").onclick = () => sidebarOpen(!$("sidebar").classList.contains("open"));
document.addEventListener("click", e => {
  if (!e.target.closest("aside, #menu")) sidebarOpen(false);
  const el = e.target.closest("button");
  if (!el) return;
  const d = el.dataset;
  if (d.year) yearSelect.value = yearSelect.value === d.year ? "all" : d.year;
  else if (d.kind) {
    kind = kind === d.kind ? "" : d.kind;
    venueSelect.value = kind === "preprint" ? "arXiv" : "all";
  } else if (d.venue) {
    venueSelect.value = venueSelect.value === d.venue ? "all" : d.venue;
    kind = venueSelect.value === "arXiv" ? "preprint" : "";
  }
  else if (d.topic) topic = topic === d.topic ? "" : d.topic;
  else return;
  sidebarOpen(false);
  render();
  window.scrollTo(0,0);
});
document.addEventListener("keydown", e => { if (e.key === "Escape") sidebarOpen(false); });
$("top").onclick = () => window.scrollTo(0,0);
window.addEventListener("scroll", () => { $("top").hidden = scrollY < 500; });
$("order").onchange = render;
const searchInput = document.getElementById("search");
const yearSelect = document.getElementById("year");
const venueSelect = document.getElementById("venue");
const papersContainer = document.getElementById("papers");
const showingText = document.getElementById("showing");
const totalText = document.getElementById("total");
const resetButton = document.getElementById("reset");
const years = [...new Set(papers.map((paper) => paper.year))].sort((a, b) => b - a);
const venues = [...new Set([...papers.map(p => p.venue), ...groups[2][2].slice(0, 4)])].sort((a, b) => a.localeCompare(b));

for (const year of years) {
  yearSelect.add(new Option(year, year));
}

for (const venue of venues) {
  venueSelect.add(new Option(venue, venue));
}

totalText.textContent = papers.length;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

buildNav();

papersContainer.addEventListener("click", event => {
  const card = event.target.closest(".paper-card");
  if (!card || event.target.closest("a, .abstract-body, button:not([data-expand])")) return;
  if (!event.target.closest("button") && !window.getSelection().isCollapsed) return;
  const panel = card.querySelector(".abstract-body");
  panel.hidden = !panel.hidden;
  for (const button of card.querySelectorAll("[data-expand]")) {
    button.setAttribute("aria-expanded", String(!panel.hidden));
  }
  const label = card.querySelector(".abstract-label");
  label.textContent = panel.hidden ? label.dataset.closed : "Hide abstract";
  if (!panel.hidden && panel.getBoundingClientRect().top > innerHeight - 120) {
    card.scrollIntoView({block:"start"});
  }
});

function paperCard(paper) {
  const ccfTag = paper.ccf
    ? `<span class="tag ccf-tag" title="CCF-${paper.ccf} recommended venue">CCF-${paper.ccf}</span>`
    : '<span class="tag preprint-label">Preprint</span>';
  const topics = paper.topics
    .map((topic) => `<button class="tag topic-tag" data-topic="${escapeHtml(topic)}">${escapeHtml(topic)}</button>`)
    .join("");

  const toggle = `data-expand aria-controls="abstract-${paper.id}" aria-expanded="false"`;
  const source = paper.abstractSource;
  const abstractLabel = paper.abstract ? "Abstract" : "Abstract pending";
  const sourceName = source ? new URL(source).hostname.replace(/^(www|api)\./, "") : "";
  return `
    <article class="paper-card" data-paper-id="${paper.id}">
      <h2 class="paper-title">
        <button ${toggle}>${escapeHtml(paper.title)}</button>
      </h2>
      <p class="authors">${escapeHtml(paper.authors.join(", "))}</p>
      <div class="tags" aria-label="Paper metadata">
        <button class="tag venue-tag" data-venue="${escapeHtml(paper.venue)}">${escapeHtml(paper.venue)}</button>
        <span class="tag year-tag">${paper.year}</span>
        ${ccfTag}
        ${topics}
        ${paper.arxiv ? `<a class="tag preprint-label" target="_blank" rel="noopener noreferrer" href="${escapeHtml(paper.arxiv)}">arXiv ↗</a>` : ""}
        ${paper.official && paper.official !== paper.url ? `<a class="tag official" target="_blank" rel="noopener noreferrer" href="${escapeHtml(paper.official)}">${paper.accepted ? "Accepted" : "Conference page"} ↗</a>` : ""}
        <div class="actions">
          <button ${toggle} class="abstract-toggle${paper.abstract ? '' : ' pending'}"><span class="abstract-label" data-closed="${abstractLabel}">${abstractLabel}</span>${icon("arrow")}</button>
          <a href="${escapeHtml(paper.url)}" target="_blank" rel="noopener noreferrer">${paper.accepted && paper.official === paper.url ? "Accepted" : "Paper"}${icon("link")}</a>
        </div>
      </div>
      <div class="abstract-body" id="abstract-${paper.id}" hidden>
        ${paper.abstract ? `<p>${escapeHtml(paper.abstract)}</p>
          <a href="${escapeHtml(source)}" target="_blank" rel="noopener noreferrer">Abstract source · ${escapeHtml(sourceName)} ${icon("link")}</a>`
          : `<p>No abstract is available in the catalog yet. <a href="${escapeHtml(paper.url)}" target="_blank" rel="noopener noreferrer">Check the ${paper.accepted ? "conference" : "paper"} page ${icon("link")}</a></p>`}
      </div>
    </article>`;
}

function render() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const selectedYear = yearSelect.value;
  const selectedVenue = venueSelect.value;

  const matches = papers.filter((paper) => {
    const searchable = [
      paper.title, paper.doi, paper.year, paper.arxiv, paper.url,
      paper.venue, paper.abstract,
      paper.authors.join(" "),
      paper.topics.join(" "),
    ].join(" ").toLocaleLowerCase();

    return query.split(/\s+/).every(word => searchable.includes(word))
      && (!kind || kind === paper.kind)
      && (!topic || paper.topics.includes(topic))
      && (selectedVenue === "all" || paper.venue === selectedVenue);
  });

  timeline(matches);
  const filtered = matches.filter(p => selectedYear === "all" || selectedYear === String(p.year));
  if ($("order").value === "asc") filtered.sort((a,b) => a.year-b.year);
  if ($("order").value === "venue") filtered.sort((a,b) => a.venue.localeCompare(b.venue));
  document.querySelectorAll("button[data-venue],button[data-topic],button[data-kind]").forEach(el => {
    const d = el.dataset;
    const active = d.venue === selectedVenue || d.topic === topic || d.kind === kind;
    el.setAttribute("aria-pressed", active);
    if (active && d.venue && el.closest("details")) el.closest("details").open = true;
  });

  const labels = {journal: "Journals", conference: "Conferences", preprint: "arXiv"};
  showingText.innerHTML = `Showing <b>${filtered.length}</b> of <b>${papers.length}</b> papers${topic ? " · " + escapeHtml(topic) : ""}${kind ? " · " + labels[kind] : ""}`;
  resetButton.hidden = !topic && !kind && !query && selectedYear === "all" && selectedVenue === "all";

  $("all").setAttribute("aria-pressed", resetButton.hidden);
  if (!filtered.length) {
    papersContainer.innerHTML = `
      <div class="empty-state">
        <h2>No papers found</h2>
        <p>${selectedVenue !== "all" && !papers.some(p => p.venue === selectedVenue) ? "This venue is monitored. No eligible papers have been indexed yet." : "Try a different keyword, year, or venue."}</p>
      </div>`;
    return;
  }

  papersContainer.innerHTML = filtered.map((p,i) => {
    const group = $("order").value === "venue" && p.venue !== filtered[i-1]?.venue;
    return (group ? `<h2 class="group-title">${escapeHtml(p.venue)}</h2>` : "") + paperCard(p);
  }).join("");
}

function resetFilters() {
  topic = kind = "";
  searchInput.value = "";
  yearSelect.value = "all";
  venueSelect.value = "all";
  render();
  searchInput.focus();
}

searchInput.addEventListener("input", () => { render(); window.scrollTo(0,0); });
yearSelect.addEventListener("change", () => { render(); window.scrollTo(0,0); });
venueSelect.addEventListener("change", () => {
  kind = venueSelect.value === "arXiv" ? "preprint" : "";
  render();
  window.scrollTo(0,0);
});
$("all").onclick = () => { resetFilters(); sidebarOpen(false); window.scrollTo(0,0); };
resetButton.addEventListener("click", resetFilters);

render();
$("years").scrollLeft = $("years").scrollWidth;
