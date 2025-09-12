import { generateSemesterForm, nextStep, showOptionalSubjects, addOptionalSubject, displayResult } from "./ui.js";
import { calculateCRG } from "./calculator.js";

const form = document.getElementById("form");
const continueButton = document.getElementById("continue-button");

continueButton.addEventListener("click", () => {
  const curriculum = document.getElementById("curriculum").value;
  const totalSemesters = parseInt(document.getElementById("semesterTotal").value);
  const optionals = document.querySelector('input[name="optionals"]:checked').value;

  document.getElementById("step1").style.display = "none";
  for (let i = 0; i < totalSemesters; i++) {
    const hasOptionalSubjects = optionals === "yes";
    generateSemesterForm(i, totalSemesters, curriculum, hasOptionalSubjects);
  }

  document.getElementById("step2").style.display = "block";
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const crg = calculateCRG(form);
  displayResult(crg);
  nextStep("result-step");
});

window.nextStep = nextStep;
window.showOptionalSubjects = showOptionalSubjects;
window.addOptionalSubject = addOptionalSubject;
