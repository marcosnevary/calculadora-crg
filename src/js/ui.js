import { CURRICULA, CONCEPT_LABELS } from "./data.js";

const decimalFormat = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const integerFormat = new Intl.NumberFormat("pt-BR");

const icon = (paths) =>
  `<svg class="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

const CODE_ICON = icon('<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>');
const WORKLOAD_ICON = icon('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>');
const SUBJECTS_ICON = icon(
  '<path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/>',
);

const CONCEPT_OPTIONS = [
  { value: "", text: "–", label: "Não cursada" },
  ...Object.entries(CONCEPT_LABELS).map(([value, label]) => ({ value, text: value, label })),
];

function escapeHtml(text) {
  return String(text).replace(
    /[&<>"']/g,
    (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char],
  );
}

function conceptPicker(name, selected, legend) {
  const options = CONCEPT_OPTIONS.map(
    ({ value, text, label }) => `
      <label class="concept ${value ? `concept-${value}` : ""}" title="${label}">
        <input type="radio" name="${escapeHtml(name)}" value="${value}" ${value === (selected ?? "") ? "checked" : ""} />
        <span class="concept-face" aria-hidden="true">${text}</span>
        <span class="visually-hidden">${label}</span>
      </label>`,
  ).join("");

  return `
    <fieldset class="concepts">
      <legend class="visually-hidden">${escapeHtml(legend)}</legend>
      ${options}
    </fieldset>`;
}

export function renderCurriculumPicker(container, selectedId) {
  const ids = Object.keys(CURRICULA);
  container.insertAdjacentHTML(
    "beforeend",
    `<span class="segmented-indicator" aria-hidden="true"></span>` +
      ids
        .map(
          (id) => `
            <label class="segment">
              <input type="radio" name="curriculum" value="${id}" ${id === selectedId ? "checked" : ""} />
              <span>Grade ${id}</span>
            </label>`,
        )
        .join(""),
  );
  container.style.setProperty("--count", ids.length);
  container.style.setProperty("--index", ids.indexOf(selectedId));
}

export function moveCurriculumIndicator(container, selectedId) {
  const previousIndex = Number(container.style.getPropertyValue("--index"));
  const index = Object.keys(CURRICULA).indexOf(selectedId);
  container.dataset.direction = index > previousIndex ? "forward" : "backward";
  container.style.setProperty("--index", index);
}

function progressText(gradedCount, total) {
  return gradedCount === total ? "Completo" : `${gradedCount} de ${total}`;
}

export function renderSemesters(container, curriculumId, grades, openSemesters) {
  const { semesters } = CURRICULA[curriculumId];
  const hasGrade = (subject) => Boolean(grades[subject.code]);

  container.innerHTML = semesters
    .map((subjects, index) => {
      const gradedCount = subjects.filter(hasGrade).length;
      // Until the student opens or hides a semester, open the ones reached so far,
      // keeping later ones out of the way.
      const isOpen =
        openSemesters[index] ?? (index === 0 || gradedCount > 0 || semesters[index - 1].some(hasGrade));
      const rows = subjects
        .map(
          (subject) => `
            <li class="subject">
              <div class="subject-info">
                <span class="subject-name">${escapeHtml(subject.name)}</span>
                <span class="subject-meta">
                  <span class="meta-item" title="Código">${CODE_ICON}${subject.code}</span>
                  <span class="meta-item" title="Carga horária">${WORKLOAD_ICON}${subject.workload} h</span>
                </span>
              </div>
              ${conceptPicker(subject.code, grades[subject.code], `Conceito em ${subject.name}`)}
            </li>`,
        )
        .join("");

      return `
        <details class="card semester" data-semester="${index}" ${isOpen ? "open" : ""}>
          <summary>
            <span class="semester-title">${index + 1}º semestre</span>
            <span class="semester-progress ${gradedCount === subjects.length ? "is-complete" : ""}">
              ${progressText(gradedCount, subjects.length)}
            </span>
          </summary>
          <ul class="subject-list">${rows}</ul>
        </details>`;
    })
    .join("");
}

const SEMESTER_ANIMATION_MS = 250;
const SUBJECT_LIST_OFFSET_PX = 6;
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

// Animated in JS because CSS can only transition <details> to a height of `auto`
// through `interpolate-size`, which Safari and Firefox don't support yet.
export function toggleSemester(semester) {
  const willOpen = !semester.open || semester.classList.contains("is-collapsing");
  const list = semester.querySelector(".subject-list");
  const startHeight = semester.getBoundingClientRect().height;
  const startOpacity = semester.open ? Number(getComputedStyle(list).opacity) : 0;
  [semester, list].flatMap((element) => element.getAnimations()).forEach((animation) => animation.cancel());

  semester.open = true;
  semester.classList.add("is-animating");
  semester.classList.toggle("is-collapsing", !willOpen);
  const borders = semester.offsetHeight - semester.clientHeight;
  const closedHeight = semester.querySelector("summary").offsetHeight + borders;
  const endHeight = willOpen ? semester.offsetHeight : closedHeight;

  const timing = { duration: reducedMotion.matches ? 0 : SEMESTER_ANIMATION_MS, easing: "ease-out" };
  const endOpacity = willOpen ? 1 : 0;
  const offset = (opacity) => `translateY(${(1 - opacity) * -SUBJECT_LIST_OFFSET_PX}px)`;

  list.animate(
    { opacity: [startOpacity, endOpacity], transform: [offset(startOpacity), offset(endOpacity)] },
    timing,
  );
  const animation = semester.animate({ height: [`${startHeight}px`, `${endHeight}px`] }, timing);
  animation.onfinish = () => {
    semester.open = willOpen;
    semester.classList.remove("is-animating", "is-collapsing");
  };
  return willOpen;
}

export function updateSemesterProgress(container, curriculumId, grades) {
  CURRICULA[curriculumId].semesters.forEach((subjects, index) => {
    const badge = container.querySelector(`[data-semester="${index}"] .semester-progress`);
    const gradedCount = subjects.filter((subject) => grades[subject.code]).length;
    badge.textContent = progressText(gradedCount, subjects.length);
    badge.classList.toggle("is-complete", gradedCount === subjects.length);
  });
}

export function renderElectives(container, electives) {
  container.innerHTML = electives
    .map(
      (elective, index) => `
        <li class="elective" data-id="${elective.id}">
          <div class="elective-fields">
            <input type="text" class="input" data-field="name" placeholder="Optativa ${index + 1}" aria-label="Nome da optativa ${index + 1}" />
            <label class="workload-input">
              <input type="number" class="input" data-field="workload" min="1" step="1" inputmode="numeric" placeholder="CH" aria-label="Carga horária da optativa ${index + 1}" />
              <span aria-hidden="true">h</span>
            </label>
          </div>
          ${conceptPicker(`elective-${elective.id}`, elective.concept, `Conceito na optativa ${index + 1}`)}
          <button type="button" class="icon-button" data-action="remove" aria-label="Remover optativa ${index + 1}">×</button>
        </li>`,
    )
    .join("");

  // User-typed values are assigned as properties so they never pass through innerHTML.
  electives.forEach((elective) => {
    const row = container.querySelector(`[data-id="${elective.id}"]`);
    row.querySelector('[data-field="name"]').value = elective.name;
    row.querySelector('[data-field="workload"]').value = elective.workload;
  });
}

export function renderSummary(elements, { crg, totalWorkload, count }) {
  elements.container.hidden = crg === null;
  if (crg === null) return;

  elements.value.textContent = decimalFormat.format(crg);
  elements.detail.innerHTML = `
    <span class="meta-item">${SUBJECTS_ICON}${count} ${count === 1 ? "disciplina" : "disciplinas"}</span>
    <span class="meta-item">${WORKLOAD_ICON}${integerFormat.format(totalWorkload)} h</span>`;
}
