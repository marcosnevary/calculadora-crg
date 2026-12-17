// Mandatory components as listed on SIGAA. "Atividades complementares" are left out:
// they get a descriptive record instead of a concept (Res. 4.399/2013, art. 57, § 5º).
const byName = new Intl.Collator("pt-BR").compare;

const toSubjects = (semesters) =>
  semesters.map((semester) =>
    semester
      .map(([code, name, workload]) => ({ code, name, workload }))
      .sort((a, b) => byName(a.name, b.name)),
  );

export const CURRICULA = {
  2022: {
    semesters: toSubjects([
      [
        ["EN05209", "Algoritmos", 68],
        ["EN01208", "Álgebra Linear para Computação", 68],
        ["EN01209", "Cálculo Computacional I", 68],
        ["EN02196", "Física para Computação", 68],
        ["EN05210", "Sistemas de Computação", 68],
        ["EN05211", "Laboratório de Sistemas de Computação", 34],
      ],
      [
        ["EN01205", "Cálculo Computacional II", 68],
        ["EN01210", "Matemática Discreta para Computação", 68],
        ["EN05168", "Programação de Computadores I", 68],
        ["EN07051", "Probabilidade e Estatística", 68],
        ["EN05212", "Metodologia de Trabalho Científico em Computação", 34],
        ["FH01181", "Filosofia das Ciências", 34],
        ["FH02086", "Sociologia Aplicada à Informática", 34],
      ],
      [
        ["EN05214", "Projeto de Algoritmos I", 68],
        ["EN01211", "Matemática Concreta", 68],
        ["EN05215", "Linguagens Formais, Autômatos e Computabilidade", 68],
        ["EN05177", "Sistemas Operacionais", 68],
        ["EN05213", "Laboratório de Sistemas Operacionais", 34],
        ["FH05090", "Psicologia Aplicada à Informática", 34],
      ],
      [
        ["EN05217", "Projeto de Algoritmos II", 68],
        ["EN05174", "Análise de Algoritmos", 68],
        ["EN05219", "Programação II", 68],
        ["EN05218", "Programação em Lógica", 68],
        ["EN05264", "Matemática Computacional I", 68],
        ["EN05230", "Elementos de Direito", 34],
      ],
      [
        ["EN05173", "Grafos", 68],
        ["EN05175", "Banco de Dados I", 68],
        ["EN05176", "Engenharia de Software", 68],
        ["EN05187", "Inteligência Artificial", 68],
        ["EN05216", "Paradigmas de Linguagens de Programação", 68],
        ["EN05220", "Fundamentos de Comunicação Digital", 68],
      ],
      [
        ["EN05180", "Redes de Computadores", 68],
        ["EN05181", "Banco de Dados II", 68],
        ["EN05221", "Análise e Projeto de Software", 68],
        ["EN05222", "Elementos de Gerência de Projetos de Software", 34],
        ["EN05231", "Empreendedorismo em Informática", 34],
        ["EN05232", "Educação Ambiental", 34],
        ["EN05189", "Estágio Supervisionado", 340],
      ],
      [
        ["EN05182", "Computação Gráfica", 68],
        ["EN05225", "Simulação Discreta", 68],
        ["EN05226", "Laboratório de Engenharia de Software", 68],
        ["EN05233", "Administração da Informática", 68],
        ["EN05223", "Laboratório de Redes de Computadores", 34],
        ["EN05188", "Trabalho de Conclusão de Curso I", 34],
      ],
      [
        ["EN05227", "Sistemas Distribuídos", 68],
        ["EN05229", "Laboratório de Sistemas Distribuídos", 34],
        ["EN05228", "Redes Multimídia", 68],
        ["EN05234", "Informática e Sociedade", 68],
        ["EN05195", "Trabalho de Conclusão de Curso II", 68],
      ],
    ]),
  },
  2025: {
    semesters: toSubjects([
      [
        ["COMP001", "Algoritmos", 60],
        ["COMP004", "Fundamentos de Matemática", 60],
        ["COMP050", "Álgebra Linear", 60],
        ["COMP007", "Organização e Arquitetura de Computadores", 60],
        ["COMP048", "Laboratório de Organização e Arquitetura de Computadores", 30],
        ["COMP006", "Introdução ao Trabalho Acadêmico-Científico", 30],
      ],
      [
        ["COMP012", "Programação de Computadores I", 60],
        ["COMP008", "Cálculo I", 60],
        ["COMP011", "Matemática Discreta", 60],
        ["COMP018", "Probabilidade e Estatística", 60],
        ["COMP017", "Interação Humano-Computador", 60],
        ["COMP009", "Direito para Computação", 30],
      ],
      [
        ["COMP016", "Estruturas de Dados I", 60],
        ["COMP019", "Programação de Computadores II", 60],
        ["COMP051", "Cálculo II", 60],
        ["COMP053", "Linguagens Formais e Autômatos", 60],
        ["COMP024", "Sistemas Operacionais", 60],
        ["COMP052", "Laboratório de Sistemas Operacionais", 30],
      ],
      [
        ["COMP022", "Estruturas de Dados II", 60],
        ["COMP014", "Banco de Dados I", 60],
        ["COMP015", "Engenharia de Software I", 60],
        ["COMP054", "Cálculo Numérico", 60],
        ["COMP055", "Otimização Matemática", 60],
        ["COMP056", "Programação Paralela", 60],
      ],
      [
        ["COMP025", "Análise de Algoritmos", 60],
        ["COMP020", "Banco de Dados II", 60],
        ["COMP021", "Engenharia de Software II", 60],
        ["COMP023", "Redes de Computadores I", 60],
        ["COMP031", "Fundamentos de Cibersegurança", 60],
        ["COMP057", "Sistemas Embarcados", 60],
      ],
      [
        ["COMP027", "Inteligência Artificial", 60],
        ["COMP028", "Redes de Computadores II", 60],
        ["COMP060", "Laboratório de Redes de Computadores", 30],
        ["COMP032", "Práticas de Engenharia de Software Moderna", 60],
        ["COMP058", "Computação Gráfica", 60],
        ["COMP035", "Atividades de Extensão I", 80],
        ["COMP059", "Estágio Supervisionado", 240],
      ],
      [
        ["COMP061", "Aprendizado de Máquina", 60],
        ["COMP064", "Sistemas Distribuídos", 60],
        ["COMP063", "Laboratório de Sistemas Distribuídos", 30],
        ["COMP037", "Metodologia do Trabalho Científico para Computação", 30],
        ["COMP039", "Orientação Acadêmica", 60],
        ["COMP062", "Atividades de Extensão II", 90],
      ],
      [
        ["COMP045", "Trabalho de Curso", 60],
        ["COMP043", "Tópicos Especiais", 60],
        ["COMP036", "Empreendedorismo e Inovação para Computação", 60],
        ["COMP038", "Tecnologia e Sociedade", 60],
        ["COMP046", "Componentes Curriculares Flexibilizados", 240],
        ["COMP044", "Atividades de Extensão III", 90],
      ],
    ]),
  },
};

export const CONCEPT_VALUES = {
  E: 10,
  B: 7.5,
  R: 5,
  I: 2.5,
};

export const CONCEPT_LABELS = {
  E: "Excelente",
  B: "Bom",
  R: "Regular",
  I: "Insuficiente",
};
