import { CONCEPT_VALUES } from "./data.js";

// entries: [{ workload, concept }]; entries without a concept or a positive workload are ignored.
export function calculateCRG(entries) {
  let weightedSum = 0;
  let totalWorkload = 0;
  let count = 0;

  for (const { workload, concept } of entries) {
    if (!Object.hasOwn(CONCEPT_VALUES, concept) || !(workload > 0)) continue;
    weightedSum += CONCEPT_VALUES[concept] * workload;
    totalWorkload += workload;
    count += 1;
  }

  return {
    crg: totalWorkload > 0 ? weightedSum / totalWorkload : null,
    totalWorkload,
    count,
  };
}
