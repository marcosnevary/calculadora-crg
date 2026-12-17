import { CURRICULA } from "./data.js";
import { calculateCRG } from "./calculator.js";
import {
  renderCurriculumPicker,
  moveCurriculumIndicator,
  renderSemesters,
  toggleSemester,
  updateSemesterProgress,
  renderElectives,
  renderSummary,
} from "./ui.js";

const STORAGE_KEY = "calculadora-crg:v1";
const DEFAULT_CURRICULUM = "2022";

const elements = {
  curriculumPicker: document.getElementById("curriculum-picker"),
  semesters: document.getElementById("semesters"),
  electives: document.getElementById("electives"),
  addElective: document.getElementById("add-elective"),
  reset: document.getElementById("reset"),
  summary: {
    container: document.getElementById("summary"),
    value: document.getElementById("crg-value"),
    detail: document.getElementById("crg-detail"),
  },
};

const state = loadState();

function loadState() {
  const empty = { curriculum: DEFAULT_CURRICULUM, grades: {}, electives: {}, openSemesters: {} };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Object.hasOwn(CURRICULA, saved.curriculum)) return { ...empty, ...saved };
  } catch {
    // Corrupted or inaccessible storage: start fresh.
  }
  return empty;
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Private browsing can block storage; the calculator still works for this visit.
  }
}

const currentGrades = () => (state.grades[state.curriculum] ??= {});
const currentElectives = () => (state.electives[state.curriculum] ??= []);

function collectEntries() {
  const grades = currentGrades();
  const mandatory = CURRICULA[state.curriculum].semesters
    .flat()
    .map((subject) => ({ workload: subject.workload, concept: grades[subject.code] }));
  const electives = currentElectives().map((elective) => ({
    workload: Number(elective.workload),
    concept: elective.concept,
  }));
  return [...mandatory, ...electives];
}

function refreshSummary() {
  renderSummary(elements.summary, calculateCRG(collectEntries()));
}

function renderCurriculum() {
  renderSemesters(elements.semesters, state.curriculum, currentGrades(), state.openSemesters);
  renderElectives(elements.electives, currentElectives());
  refreshSummary();
}

elements.curriculumPicker.addEventListener("change", (event) => {
  state.curriculum = event.target.value;
  moveCurriculumIndicator(elements.curriculumPicker, state.curriculum);
  saveState();
  renderCurriculum();
});

elements.semesters.addEventListener("change", (event) => {
  const { name, value } = event.target;
  const grades = currentGrades();
  if (value) grades[name] = value;
  else delete grades[name];

  saveState();
  updateSemesterProgress(elements.semesters, state.curriculum, grades);
  refreshSummary();
});

elements.semesters.addEventListener("click", (event) => {
  const summary = event.target.closest(".semester > summary");
  if (!summary) return;

  event.preventDefault();
  const semester = summary.parentElement;
  state.openSemesters[semester.dataset.semester] = toggleSemester(semester);
  saveState();
});

function findElective(target) {
  const row = target.closest(".elective");
  return row && currentElectives().find((elective) => elective.id === row.dataset.id);
}

elements.electives.addEventListener("input", (event) => {
  const elective = findElective(event.target);
  if (!elective) return;

  const { field } = event.target.dataset;
  if (field) elective[field] = event.target.value;
  else if (event.target.type === "radio") elective.concept = event.target.value;

  saveState();
  refreshSummary();
});

elements.electives.addEventListener("click", (event) => {
  const button = event.target.closest('[data-action="remove"]');
  if (!button) return;

  const elective = findElective(button);
  state.electives[state.curriculum] = currentElectives().filter((item) => item !== elective);
  saveState();
  renderElectives(elements.electives, currentElectives());
  refreshSummary();
});

elements.addElective.addEventListener("click", () => {
  currentElectives().push({ id: crypto.randomUUID(), name: "", workload: "", concept: "" });
  saveState();
  renderElectives(elements.electives, currentElectives());
  elements.electives.querySelector(".elective:last-child [data-field='name']").focus();
});

elements.reset.addEventListener("click", () => {
  if (!confirm(`Apagar todos os conceitos e optativas da grade ${state.curriculum}?`)) return;
  delete state.grades[state.curriculum];
  delete state.electives[state.curriculum];
  saveState();
  renderCurriculum();
});

renderCurriculumPicker(elements.curriculumPicker, state.curriculum);
renderCurriculum();
