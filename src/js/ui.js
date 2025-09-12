import { subjects2022, subjects2025 } from "./data.js";

const form = document.getElementById("form");

export function generateSemesterForm(semesterIndex, totalSemesters, curriculum, hasOptionalSubjects) {
  const subjects = curriculum === "2022" ? subjects2022 : subjects2025;
  const stepDiv = document.createElement("div");
  stepDiv.classList.add("step");
  stepDiv.id = `step${semesterIndex + 2}`;

  let innerHTML = `<h2>Conceitos do ${semesterIndex + 1}° Semestre</h2>`;
  const semester = subjects[semesterIndex];

  for (const subject in semester) {
    innerHTML += `<div class="form-group">`;
    innerHTML += `<label for="grade_${subject}">${subject}</label>`;
    innerHTML += `<select id="grade_${subject}" name="grade_${subject}" required>`;
    innerHTML += `<option value="E">E</option>`;
    innerHTML += `<option value="B">B</option>`;
    innerHTML += `<option value="R">R</option>`;
    innerHTML += `<option value="I">I</option>`;
    innerHTML += `</select>`;
    innerHTML += `</div>`;
  }

  if (semesterIndex < totalSemesters - 1) {
    innerHTML += `<button type="button" class="button" onclick="nextStep('step${
      semesterIndex + 3
    }')">Continuar</button>`;
  } else {
    if (hasOptionalSubjects) {
      innerHTML += `<button type="button" class="button" onclick="showOptionalSubjects()">Cadastrar Optativas</button>`;
    } else {
      innerHTML += `<button type="submit" class="button">Calcular CRG</button>`;
    }
  }

  stepDiv.innerHTML = innerHTML;
  stepDiv.style.display = "none";
  form.appendChild(stepDiv);
}

export function nextStep(stepId) {
  document.querySelectorAll(".step").forEach((div) => (div.style.display = "none"));
  const stepElement = document.getElementById(stepId);
  if (stepElement) {
    stepElement.style.display = "block";
  }
}

export function showOptionalSubjects() {
  document.querySelectorAll(".step").forEach((div) => (div.style.display = "none"));

  let optionalSubjectsDiv = document.createElement("div");
  optionalSubjectsDiv.classList.add("step");
  optionalSubjectsDiv.id = "optionalSubjectsStep";

  optionalSubjectsDiv.innerHTML = `
    <h2>Cadastro de Optativas</h2>
    <div id="optionalSubjectsList"></div>
    <button type="button" class="button" onclick="addOptionalSubject()">Adicionar Optativa</button>
    <br><br>
    <button type="submit" class="button">Calcular CRG</button>
  `;

  form.appendChild(optionalSubjectsDiv);
  optionalSubjectsDiv.style.display = "block";
  addOptionalSubject();
}

export function addOptionalSubject() {
  const list = document.getElementById("optionalSubjectsList");
  const index = list.children.length + 1;
  const div = document.createElement("div");
  div.classList.add("form-group");
  div.innerHTML = `
    <h3>Optativa ${index}</h3>
    <label>Carga Horária:</label>
    <input type="number" name="optional_subject_workload_${index}" min="0" required>
    <label>Conceito:</label>
    <select name="optional_subject_grade_${index}" required>
      <option value="E">E</option>
      <option value="B">B</option>
      <option value="R">R</option>
      <option value="I">I</option>
    </select>
  `;
  list.appendChild(div);
}

export function displayResult(crg) {
  const resultDiv = document.getElementById("result");
  if (resultDiv) {
    resultDiv.innerHTML = `${crg.toFixed(2)}`;
  }
}
