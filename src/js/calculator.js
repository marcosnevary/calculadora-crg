import { subjects2022, subjects2025, concept_to_grade } from "./data.js";

export function calculateCRG(form) {
  const curriculum = form.querySelector("#curriculum").value;
  const subjects = curriculum === "2022" ? subjects2022 : subjects2025;
  const totalSemesters = parseInt(form.querySelector("#semesterTotal").value);

  let weightedSum = 0;
  let totalWeight = 0;

  for (let i = 0; i < totalSemesters; i++) {
    const semester = subjects[i];
    for (const subject in semester) {
      const select = form.querySelector(`select[name="grade_${subject}"]`);
      if (select) {
        const workload = semester[subject];
        const concept = select.value;
        const grade = concept_to_grade[concept];
        weightedSum += grade * workload;
        totalWeight += workload;
      }
    }
  }

  const optionalSubjectsList = form.querySelector("#optionalSubjectsList");
  if (optionalSubjectsList) {
    for (let i = 0; i < optionalSubjectsList.children.length; i++) {
      const optionalSubjectDiv = optionalSubjectsList.children[i];
      const workloadInput = optionalSubjectDiv.querySelector(`input[name="optional_subject_workload_${i + 1}"]`);
      const gradeSelect = optionalSubjectDiv.querySelector(`select[name="optional_subject_grade_${i + 1}"]`);
      if (workloadInput && gradeSelect) {
        const workload = parseFloat(workloadInput.value);
        const concept = gradeSelect.value;
        const grade = concept_to_grade[concept];
        weightedSum += grade * workload;
        totalWeight += workload;
      }
    }
  }

  return totalWeight > 0 ? weightedSum / totalWeight : 0;
}
