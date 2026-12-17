# CRG calculation

The CRG is the workload-weighted average of the concepts obtained over the whole academic path (Res. CONSEPE 4.399/2013, art. 101):

```
CRG = Σ (concept value × workload) / Σ workload
```

Concept values used: E = 10, B = 7.5, R = 5, I = 2.5. Resolution 4.399/2013 does not define this conversion (it defers to the Regimento Geral), so these values are inherited from the first version of the project and have not been checked against an official source.

## Which components count

- Only components the student marked with a concept. Components left as "–" (not taken) are ignored, so a partial path gives the CRG so far.
- Mandatory components come from the SIGAA curriculum pages ([2022](https://sigaa.ufpa.br/sigaa/link/public/curso/curriculo/10456474), [2025](https://sigaa.ufpa.br/sigaa/link/public/curso/curriculo/16804201)), with their total workload.
- "Atividades complementares" are excluded: they get a descriptive record instead of a concept (Res. 4.399/2013, art. 57, § 5º).
- Optional components are entered by hand (workload + concept), since the 2022 curriculum offers 30+ of them and the 2025 one fills its flexible workload outside the fixed list.

## Decisions

- **Subjects are keyed by SIGAA code, not by name.** Names repeat or get mistyped (the first version listed "Projeto de Algoritmos 1" in both the 3rd and 4th semesters, so one grade was counted twice and the other ignored); codes are unique per curriculum.
- **Single page with live result instead of a step-by-step wizard.** The student sees every semester at once, can fix any grade without restarting, and doesn't need to declare a "current semester" upfront: the CRG reflects whatever is marked.
- **State is saved in `localStorage`, per curriculum.** Re-entering ~50 grades every visit was the main friction; no backend is needed for a single-user tool.
- **Which semesters are open is saved too, but shared by all curricula.** Both curricula have the same 8 semesters, and a student comparing them expects the semesters they hid to stay hidden after switching. Until the student opens or hides a semester, the ones reached so far start open.
