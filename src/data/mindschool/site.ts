export const APP_URL = "https://mindschool.mindware.ao";
export const LOGIN_URL = APP_URL;

/** Âncora do formulário de pedido de demonstração (Cena 10). */
export const DEMO_HASH = "demonstracao";

/** Secções navegáveis do header contextual do MindSchool. */
export const MINDSCHOOL_NAV = [
  { name: "Produto", hash: "produto" },
  { name: "Ecossistema", hash: "ecossistema" },
  { name: "Funcionalidades", hash: "funcionalidades" },
  { name: "Planos", hash: "planos" },
  { name: "Demonstração", hash: DEMO_HASH },
];

export type Shot = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

const desktop = (file: string, alt: string, scale: 2 | 3 = 2): Shot => ({
  src: `/mindschool/${file}`,
  width: 1440 * scale,
  height: 900 * scale,
  alt,
});

/** Capturas reais do MindSchool (instituição de demonstração, dados fictícios). */
export const SHOTS = {
  // os ecrãs do portátil (hero e showcase) são capturados a 3x para aguentar o zoom da câmara
  dashboard: desktop("dashboard.png", "Painel de direcção do MindSchool com alunos, propinas e alertas", 3),
  alunos: desktop("alunos.png", "Lista de alunos do MindSchool com processo, turma e encarregado", 3),
  pautas: desktop("pautas.png", "Pautas trimestrais e homologação no MindSchool", 3),
  financas: desktop("financas.png", "Propinas e taxas escolares: facturado, cobrado e em atraso", 3),
  calendario: desktop("calendario.png", "Calendário escolar do MindSchool"),
  relatorios: desktop("relatorios.png", "Relatório financeiro do MindSchool com exportação em PDF"),
  risco: desktop("risco.png", "Prevenção de abandono escolar com semáforo de risco"),
  importacao: desktop("importacao.png", "Importação em massa de alunos e turmas a partir de Excel"),
  movelInicio: {
    src: "/mindschool/movel-inicio.png",
    width: 780,
    height: 1688,
    alt: "Área do encarregado no telemóvel: propinas por pagar e comprovativos",
  },
  movelAproveitamento: {
    src: "/mindschool/movel-aproveitamento.png",
    width: 780,
    height: 1688,
    alt: "Aproveitamento do aluno no telemóvel: médias e assiduidade",
  },
  tablet: {
    src: "/mindschool/tablet-financas.png",
    width: 1668,
    height: 2224,
    alt: "Propinas e finanças do MindSchool num tablet",
  },
} satisfies Record<string, Shot>;

/** Capítulos do Product Showcase (Cena 04): o ecrã do MacBook muda a cada um. */
export const SHOWCASE = [
  {
    id: "painel",
    kicker: "01 · Direcção",
    title: "A instituição inteira num só painel",
    description:
      "Alunos activos, propinas cobradas, alunos em risco e as maiores dívidas, actualizados sem ninguém montar um relatório.",
    points: ["Indicadores do mês e do ano", "Dívidas por antiguidade", "Pedidos pendentes à secretaria"],
    shot: SHOTS.dashboard,
  },
  {
    id: "alunos",
    kicker: "02 · Secretaria",
    title: "Cada aluno, com o processo completo",
    description:
      "Matrícula, turma, encarregado e documentos no mesmo registo. Pesquise por nome, processo ou BI em segundos.",
    points: ["Matrículas e renovações", "Ligação ao encarregado", "Importação a partir de Excel"],
    shot: SHOTS.alunos,
  },
  {
    id: "pautas",
    kicker: "03 · Pedagogia",
    title: "Pautas que se calculam sozinhas",
    description:
      "O professor lança as notas, o sistema calcula médias, fecha as pautas trimestrais e prepara a homologação.",
    points: ["Lançamento por turma e disciplina", "Pautas trimestrais e boletins", "Reapreciação de notas"],
    shot: SHOTS.pautas,
  },
  {
    id: "financas",
    kicker: "04 · Finanças",
    title: "Saiba quem pagou, quem deve e quanto",
    description:
      "Facturas, multas de mora, recibos e validação de comprovativos. Facturado contra cobrado, mês a mês.",
    points: ["Validação de comprovativos", "Multicaixa Express e transferência", "Exportação de relatórios"],
    shot: SHOTS.financas,
  },
] as const;
