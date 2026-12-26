/**
 * Planos do Kanda para a página pública. Espelha o catálogo da API
 * (`mindschool-api/src/modules/subscriptions/catalog.ts`: `DEFAULT_PLANS`,
 * `DEFAULT_ADDONS`, `BILLING_PERIODS`) e os textos do frontend
 * (`plan-benefits.ts`). Ao mudar o catálogo, actualizar também aqui.
 */

export type PlanCode = "cobranca" | "essencial" | "profissional" | "enterprise" | "centro_formacao";

export type Plan = {
  code: PlanCode;
  name: string;
  /** Preço mensal em Kz; `null` = sob consulta (preço ainda provisório no catálogo). */
  monthly: number | null;
  tagline: string;
  /** Para quem é o plano (aparece no modal). */
  audience: string;
  limits: string[];
  /** Plano anterior cujas funcionalidades este já inclui. */
  includes?: string;
  features: { group: string; items: string[] }[];
  notIncluded?: string[];
  badge?: string;
  trial?: boolean;
  /** Página própria do plano, quando existe. */
  page?: string;
};

/** O anual paga 10 de 12 meses (2 meses grátis), como `BILLING_PERIODS` na API. */
export const ANNUAL_BILLED_MONTHS = 10;
export const TRIAL_DAYS = 14;

export const SCHOOL_PLANS: Plan[] = [
  {
    code: "essencial",
    name: "Essencial",
    monthly: 20000,
    tagline: "A escola inteira organizada, da matrícula à pauta.",
    audience: "Escolas e colégios até 300 alunos que querem sair do papel e do Excel.",
    limits: ["300 alunos", "15 utilizadores", "30 professores", "20 turmas", "1 ano lectivo activo", "5 GB de armazenamento"],
    features: [
      {
        group: "Gestão académica",
        items: [
          "Turmas, matrículas e horários",
          "Lançamento de notas e pautas trimestrais",
          "Assiduidade, certificados e declarações",
          "Dias lectivos e feriados do ano lectivo",
        ],
      },
      {
        group: "Fluxos oficiais do MED",
        items: ["Conselhos de turma e exames finais", "Transições de classe e boletins", "Mapas do MED e biblioteca escolar"],
      },
      { group: "Admissões", items: ["Candidaturas online, provas de acesso e decisões"] },
      { group: "Finanças", items: ["Cobrança de propinas, pagamentos e recibos"] },
      { group: "Famílias", items: ["Portal do aluno e do encarregado"] },
    ],
    trial: true,
  },
  {
    code: "profissional",
    name: "Profissional",
    monthly: 49900,
    tagline: "Para escolas que querem antecipar problemas, não reagir a eles.",
    audience: "Colégios até 1.500 alunos que precisam de controlo pedagógico e operacional fino.",
    limits: ["1.500 alunos", "50 utilizadores", "150 professores", "100 turmas", "3 anos lectivos activos", "25 GB de armazenamento"],
    includes: "Essencial",
    features: [
      {
        group: "Acompanhamento",
        items: ["Alerta de risco de abandono escolar", "Assiduidade docente com QR Code", "Relatórios avançados"],
      },
      {
        group: "Pedagogia",
        items: ["Provas online, exames e recurso completos", "Aulas, substituições e sumários"],
      },
      {
        group: "Organização",
        items: ["Calendário geral da escola e actividades", "Integração com o Google Calendar", "Gestão de salas e conflitos de sala"],
      },
      { group: "Serviços escolares", items: ["Saúde e psicopedagogia, transporte e extracurriculares"] },
    ],
    badge: "Recomendado",
  },
  {
    code: "enterprise",
    name: "Enterprise",
    monthly: 99900,
    tagline: "Para grupos escolares que gerem várias escolas como uma só.",
    audience: "Grupos com várias escolas ou instituições sem limite de alunos.",
    limits: ["Alunos ilimitados", "Utilizadores ilimitados", "Professores ilimitados", "Turmas ilimitadas", "50 GB de armazenamento"],
    includes: "Profissional",
    features: [
      { group: "Várias escolas", items: ["Gestão multi-escola com painel do grupo"] },
      { group: "Inteligência", items: ["BI & Analytics: tendências por ano lectivo e por mês"] },
      {
        group: "Automação",
        items: ["Cobrança automática por e-mail aos encarregados", "Gerador automático de horários sem conflitos"],
      },
      { group: "Documentos", items: ["Arquivo documental: pesquisa, retenção e pacotes de descarga"] },
      { group: "Suporte", items: ["Suporte dedicado com SLA, por contrato"] },
    ],
  },
];

/** Também é o plano da página própria `/kanda/centros-de-formacao`. */
export const TRAINING_CENTER_PLAN = {
  code: "centro_formacao",
  name: "Centro de Formação",
  monthly: 12000,
  tagline: "Feito para cursos livres, idiomas e formação profissional.",
  audience: "Centros de formação, escolas de idiomas e de informática, cursos de curta duração.",
  limits: ["300 formandos", "10 utilizadores", "20 formadores", "20 turmas ou edições", "3 GB de armazenamento"],
  features: [
    {
      group: "Incluído",
      items: [
        "Formandos, cursos, turmas/edições e inscrições",
        "Formadores, módulos, horários simples e assiduidade",
        "Avaliações simplificadas e conclusão directa da formação",
        "Certificados de formação e declarações com QR Code",
        "Mensalidades, comprovativos, pagamentos e facturação",
        "Portal do formando e comunicados",
      ],
    },
  ],
  page: "/kanda/centros-de-formacao",
} satisfies Plan;

/**
 * Opções de entrada. O Cobrança fica sem preço (provisório no catálogo); o
 * Centro de Formação mostra o preço por decisão comercial.
 */
export const OTHER_PLANS: Plan[] = [
  {
    code: "cobranca",
    name: "Cobrança",
    monthly: null,
    tagline: "Comece pela cobrança a meio do ano lectivo.",
    audience: "Escolas com o ano a decorrer que querem resolver primeiro as propinas e migrar o resto depois.",
    limits: ["300 alunos", "5 utilizadores", "15 turmas"],
    features: [
      {
        group: "Incluído",
        items: [
          "Cobrança de propinas, pagamentos e faturas-recibo",
          "Lembretes de cobrança aos encarregados por e-mail",
          "Raio-X da Cobrança: quanto a escola tem por receber",
          "Admissões online grátis de Junho a Agosto",
          "Roteiro de migração faseada para o Essencial ou Profissional",
        ],
      },
    ],
    notIncluded: ["Gestão académica: notas, pautas, horários, professores e documentos"],
  },
  TRAINING_CENTER_PLAN,
];

export const ADDONS = [
  { name: "Cobrança & comunicação por e-mail", monthly: 9500, text: "Lembretes de propinas, avisos e multas por e-mail com modelos da instituição." },
  { name: "+10 utilizadores", monthly: 5000, text: "Mais 10 contas internas (secretaria, professores, finanças)." },
  { name: "+200 alunos", monthly: 8000, text: "Mais 200 alunos sem mudar de plano." },
];

/** Formatação fixa (não depende do ICU do servidor/navegador, para não divergir na hidratação). */
export const formatKz = (v: number) => `${Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")} Kz`;
