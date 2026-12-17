# 🎓 Calculadora de CRG

Calculadora do Coeficiente de Rendimento Geral (CRG) para o curso de Ciência da Computação da Universidade Federal do Pará (UFPA). Suporta as grades curriculares de 2022 e 2025: o estudante marca o conceito de cada disciplina obrigatória já cursada, adiciona optativas se quiser, e o CRG é recalculado na hora. Os dados ficam salvos no navegador (`localStorage`).

## Rodando localmente

O projeto é HTML, CSS e JavaScript puros, sem build. Como os scripts são módulos ES, é preciso servir por HTTP:

```sh
python3 -m http.server 8000
```

e abrir <http://localhost:8000>.

## Estrutura

- `index.html` – estrutura da página.
- `src/css/style.css` – aparência (tema claro e escuro).
- `src/assets/` – brasão oficial da UFPA (colorido e branco, para o tema escuro), baixado de <https://ufpa.br/brasao/>.
- `src/js/data.js` – disciplinas obrigatórias de cada grade e valores dos conceitos.
- `src/js/calculator.js` – cálculo do CRG.
- `src/js/ui.js` – renderização da interface.
- `src/js/main.js` – estado, persistência e eventos.
- `docs/crg.md` – regra de cálculo e decisões.
