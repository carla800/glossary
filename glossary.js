// © 2026 Effe Run. All rights reserved.
//
// EN: Depends on translations.js (must be loaded first): termCategories,
//     termOrder and i18n are defined there.
// IT: Dipende da translations.js (deve caricare per primo): termCategories,
//     termOrder e i18n sono definiti lì.

// ─── Constants ────────────────────────────────────────────────────────────────

/**
 * EN: localStorage key used to persist the active language across sessions.
 * IT: Chiave localStorage usata per mantenere la lingua attiva tra le sessioni.
 */
const LANG_STORAGE_KEY = "glossario-lang";

// ─── State ─────────────────────────────────────────────────────────────────────

/** EN: Active category filter. / IT: Filtro categoria attivo. */
let activeFilter = "all";

/** EN: Current search query. / IT: Query di ricerca corrente. */
let searchVal = "";

/** EN: Active language code; persisted in localStorage. / IT: Codice lingua attivo; persistito in localStorage. */
let lang = localStorage.getItem(LANG_STORAGE_KEY) || "it";

// ─── Helpers ───────────────────────────────────────────────────────────────────

/**
 * EN: Escapes special HTML characters to prevent injection.
 *     Returns the value unchanged if falsy (null, undefined, empty string).
 *
 * IT: Fa l'escape dei caratteri HTML speciali per prevenire injection.
 *     Restituisce il valore invariato se falsy (null, undefined, stringa vuota).
 *
 * @param {string|null|undefined} str - Raw string / Stringa grezza
 * @returns {string|null|undefined} HTML-escaped string / Stringa con escape HTML
 */
function esc(str) {
  if (!str) return str;
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

/**
 * EN: Returns the full term list for the given locale. For each term, locale-specific
 *     fields (def, example, note, and optionally term/full) are read from i18n.terms[id][locale],
 *     falling back to the Italian entry if the locale key is missing.
 *     Shared fields (term, full) are read from the top level of the term entry when not
 *     overridden by the locale.
 *
 * IT: Restituisce la lista completa dei termini per la locale richiesta. Per ogni termine,
 *     i campi specifici per lingua (def, example, note, e opzionalmente term/full) vengono
 *     letti da i18n.terms[id][locale], tornando alla voce italiana se la chiave locale manca.
 *     I campi condivisi (term, full) vengono letti dal livello superiore della voce termine
 *     quando non sovrascritti dalla locale.
 *
 * @param {string} locale - Locale code (e.g. "it", "en") / Codice locale
 * @returns {{ id: string, cat: string, term: string, full: string|null, def: string, example: string|null, note: string|null }[]} Term list / Lista termini
 */
function getTerms(locale) {
  return termOrder.map((id) => {
    const t = i18n.terms[id];
    const loc = t[locale] ?? t.it;
    return {
      id,
      cat: termCategories[id],
      term: loc.term ?? t.term,
      full: loc.full ?? t.full ?? null,
      def: loc.def,
      example: loc.example ?? null,
      note: loc.note ?? null,
    };
  });
}

/**
 * EN: Returns the display label for a given category key in the current locale.
 * IT: Restituisce l'etichetta visualizzata per una chiave categoria nella locale corrente.
 *
 * @param {string} cat - Category key / Chiave categoria
 * @param {{ filterWeb: string, filterGamedev: string, filterGenerale: string }} ui - UI strings / Stringhe UI
 * @returns {string} Display label / Etichetta visualizzata
 */
function catLabel(cat, ui) {
  const labels = {
    web: ui.filterWeb,
    gamedev: ui.filterGamedev,
    generale: ui.filterGenerale,
  };
  return labels[cat] || cat;
}

// ─── Rendering ────────────────────────────────────────────────────────────────

/**
 * EN: Updates all static UI text elements (title, eyebrow, placeholder, filters,
 *     footer) to match the currently active language.
 *
 * IT: Aggiorna tutti gli elementi di testo UI statici (titolo, eyebrow, placeholder,
 *     filtri, footer) per corrispondere alla lingua attualmente attiva.
 */
function applyStaticTexts() {
  const ui = i18n.ui[lang];
  document.documentElement.lang = lang;
  document.getElementById("lang-toggle").textContent = ui.langToggle;
  document.getElementById("eyebrow").textContent = ui.eyebrow;
  document.getElementById("title-main").textContent = ui.title;
  document.getElementById("title-accent").textContent = ui.titleAccent;
  document.getElementById("subtitle").textContent = ui.subtitle;
  document.getElementById("search").placeholder = ui.searchPlaceholder;
  document.getElementById("search-label").textContent = ui.searchLabel;
  document.getElementById("filter-all").textContent = ui.filterAll;
  document.getElementById("filter-web").textContent = ui.filterWeb;
  document.getElementById("filter-gamedev").textContent = ui.filterGamedev;
  document.getElementById("filter-generale").textContent = ui.filterGenerale;
  document.title = ui.title + " " + ui.titleAccent;
  document.getElementById("footer-text").textContent = ui.footer;
}

/**
 * EN: Filters the term list by active category and search query, then
 *     re-renders the card grid and updates the result count.
 *
 * IT: Filtra la lista dei termini per categoria attiva e query di ricerca,
 *     poi ridisegna la griglia delle card e aggiorna il contatore risultati.
 */
function render() {
  const ui = i18n.ui[lang];
  const terms = getTerms(lang);
  const q = searchVal.toLowerCase();
  const filtered = terms.filter((t) => {
    const matchCat = activeFilter === "all" || t.cat === activeFilter;
    const matchQ =
      !q ||
      t.term.toLowerCase().includes(q) ||
      t.full?.toLowerCase().includes(q) ||
      t.def.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  document.getElementById("count").textContent =
    filtered.length === 1 ? ui.countOne : ui.countMany(filtered.length);

  const grid = document.getElementById("grid");
  if (!filtered.length) {
    grid.innerHTML = `<div class="empty">${ui.empty}</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (t) => `
    <div class="card" onclick="this.classList.toggle('open')">
      <div class="card-header">
        <div class="card-left">
          <span class="term">${esc(t.term)}</span>
          ${t.full ? `<span class="full">${esc(t.full)}</span>` : ""}
        </div>
        <div class="card-right">
          <span class="cat cat-${t.cat}">${catLabel(t.cat, ui)}</span>
          <svg class="chevron" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round"
            stroke-linejoin="round">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </div>
      </div>
      <div class="card-body">
        <p class="def">${esc(t.def)}</p>
        ${t.example ? `<p class="example">${esc(t.example)}</p>` : ""}
        ${t.note ? `<p class="note">${esc(t.note)}</p>` : ""}
      </div>
    </div>
  `,
    )
    .join("");
}

// ─── Event listeners ──────────────────────────────────────────────────────────

document.getElementById("search").addEventListener("input", (e) => {
  searchVal = e.target.value;
  render();
});

document.getElementById("filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".tag-btn");
  if (!btn) return;
  activeFilter = btn.dataset.cat;
  document
    .querySelectorAll(".tag-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  render();
});

document.getElementById("lang-toggle").addEventListener("click", () => {
  lang = lang === "it" ? "en" : "it";
  localStorage.setItem(LANG_STORAGE_KEY, lang);
  applyStaticTexts();
  render();
});

// ─── Init ──────────────────────────────────────────────────────────────────────

applyStaticTexts();
render();
