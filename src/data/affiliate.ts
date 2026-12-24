export const AFFILIATE_PORTAL_URL = "https://parceiros.mindware.ao";
export const AFFILIATE_PORTAL_DOMAIN = "parceiros.mindware.ao";
export const AFFILIATE_REGISTER_URL = `${AFFILIATE_PORTAL_URL}/auth/register`;
export const AFFILIATE_LOGIN_URL = `${AFFILIATE_PORTAL_URL}/auth/login`;

/** Secções navegáveis do header contextual dos Afiliados. */
export const AFFILIATE_NAV = [
  { name: "Comissões", hash: "comissoes" },
  { name: "Níveis", hash: "niveis" },
  { name: "Planos", hash: "planos-afiliado" },
  { name: "Carteira", hash: "carteira" },
  { name: "FAQ", hash: "faq-afiliado" },
];

export const AFFILIATE_HERO = {
  eyebrow: "Mindgest Partners Program",
  title: {
    line1: "Ganhe comissões.",
    highlight: "Cresça connosco.",
  },
  description:
    "Uma plataforma simples para gerir as suas referências, acompanhar comissões em tempo real e receber os seus ganhos de forma segura — com progressão automática de nível.",
  pills: [
    "Comissões automáticas",
    "Ranking de parceiros",
    "Pagamentos rápidos",
  ],
} as const;

export const COMMISSION_RULES = {
  firstPayment: {
    label: "Primeiro pagamento",
    rate: "20%",
    detail:
      "Do valor pago pelo cliente no primeiro mês ou na primeira anuidade — em todos os planos (o PRO exige Certificação Comercial).",
  },
  recurring: {
    label: "Pagamentos recorrentes",
    rate: "15% → 38%",
    detail:
      "Nas renovações seguintes, mensais ou anuais. Começa em 15% e sobe automaticamente até 38% conforme o seu nível de parceiro.",
  },
} as const;

export type PartnerTier = {
  id: string;
  name: string;
  icon: string;
  clients: string;
  clientsMin: number;
  recurring: string;
  bonus: string;
  total: string;
  highlighted?: boolean;
};

export const PARTNER_TIERS: PartnerTier[] = [
  {
    id: "base",
    name: "Base",
    icon: "○",
    clients: "< 15 clientes",
    clientsMin: 0,
    recurring: "15%",
    bonus: "0%",
    total: "15%",
  },
  {
    id: "silver",
    name: "Prata",
    icon: "◈",
    clients: "15 – 39 clientes",
    clientsMin: 15,
    recurring: "15%",
    bonus: "+5%",
    total: "20%",
  },
  {
    id: "gold",
    name: "Ouro",
    icon: "★",
    clients: "40 – 99 clientes",
    clientsMin: 40,
    recurring: "15%",
    bonus: "+12%",
    total: "27%",
    highlighted: true,
  },
  {
    id: "platinum",
    name: "Platina",
    icon: "◇",
    clients: "100 – 249 clientes",
    clientsMin: 100,
    recurring: "15%",
    bonus: "+18%",
    total: "33%",
  },
  {
    id: "elite",
    name: "Elite",
    icon: "♛",
    clients: "250+ clientes",
    clientsMin: 250,
    recurring: "15%",
    bonus: "+23%",
    total: "38%",
  },
];

export const AFFILIATE_PLANS = [
  {
    id: "base",
    name: "BASE",
    price: "5.445,22 Kz",
    period: "/mês",
    description: "Ideal para pequenas empresas e profissionais singulares.",
    note: null as string | null,
  },
  {
    id: "smart",
    name: "SMART",
    price: "11.998,22 Kz",
    period: "/mês",
    description: "Plano completo com funcionalidades avançadas para crescer.",
    note: null as string | null,
  },
  {
    id: "pro",
    name: "PRO",
    price: "19.998,22 Kz",
    period: "/mês",
    description: "Plano corporativo de alto desempenho.",
    note: "Apenas parceiros com Certificação Comercial activa.",
  },
] as const;

export const WALLET_BALANCES = [
  {
    id: "pending",
    label: "Saldo Pendente",
    example: "Kz 25.000,00",
    description:
      "Comissões de serviços que ainda aguardam aprovação da equipa Mindware.",
  },
  {
    id: "available",
    label: "Saldo Disponível",
    example: "Kz 45.000,00",
    description:
      "Fundos prontos para levantamento. As comissões das subscrições Mindgest entram aqui assim que o pagamento do cliente é confirmado.",
  },
  {
    id: "lifetime",
    label: "Total Ganho",
    example: "Kz 45.000,00",
    description:
      "Histórico acumulado de todas as comissões creditadas desde que se juntou ao programa.",
  },
] as const;

export const WITHDRAWAL_STEPS = [
  {
    step: "01",
    title: "Aceda à Carteira",
    description: "No portal do afiliado, abra a secção Wallet.",
  },
  {
    step: "02",
    title: "Solicite o levantamento",
    description:
      "Escolha o valor (mínimo 5.000 Kz). O montante fica retido durante o processamento.",
  },
  {
    step: "03",
    title: "Análise administrativa",
    description:
      "A equipa analisa o pedido. Em caso de aprovação, a transferência é feita e o comprovativo fica no painel.",
  },
  {
    step: "04",
    title: "Receba na sua conta",
    description:
      "Em 24h a 48h úteis. Se rejeitado (IBAN incorrecto, etc.), o valor regressa ao Saldo Disponível com justificação.",
  },
] as const;

export const CERTIFICATION = {
  title: "Certificação Comercial",
  eligibility: "Nível Prata — 15+ clientes activos",
  benefits: [
    "Acesso à promoção do plano PRO",
    "Suporte comercial avançado",
    "Ferramentas exclusivas de parceiro certificado",
  ],
  process:
    "Quando atingir a elegibilidade, submeta o pedido no painel. Um gestor Mindware analisa a candidatura e activa a conta como Parceiro Comercial Certificado.",
} as const;

export const AFFILIATE_FAQS = [
  {
    question: "O meu nível desce se perder clientes?",
    answer:
      "Sim. O número de clientes activos é recalculado periodicamente. Se ficar abaixo do limiar do seu nível actual, a comissão ajusta-se no processamento seguinte.",
  },
  {
    question: "Os clientes anuais contam para o meu nível?",
    answer:
      "Sim. Qualquer subscrição activa (mensal ou anual) atribuída ao seu perfil conta para o total de clientes activos.",
  },
  {
    question: "Quanto tempo demora um levantamento?",
    answer:
      "Após submeter o pedido, a equipa financeira processa a transferência e associa o comprovativo ao painel. O prazo é de 24h a 48h úteis.",
  },
  {
    question: "Como são contabilizados os clientes activos?",
    answer:
      "De forma única por identificador de cliente (NIF). A progressão de nível é recalculada automaticamente a cada novo pagamento validado.",
  },
  {
    question: "Qual é o valor mínimo de levantamento?",
    answer:
      "5.000 Kz. Não é possível submeter um pedido abaixo deste valor. Certifique-se também de que o Banco e IBAN estão correctos nas definições de perfil.",
  },
] as const;

export type SoftwareShot = {
  id: string;
  label: string;
  urlDisplay: string;
  /** Path under /public — null means placeholder */
  src: string | null;
  alt: string;
};

export const SOFTWARE_SHOTS: SoftwareShot[] = [
  {
    id: "login",
    label: "Portal — Login",
    urlDisplay: AFFILIATE_PORTAL_DOMAIN,
    src: "/affiliate-login.png",
    alt: "Ecrã de login do portal de afiliados Mindware com formulário de acesso e destaque do programa",
  },
  {
    id: "wallet",
    label: "Carteira digital",
    urlDisplay: `${AFFILIATE_PORTAL_DOMAIN}/wallet`,
    src: null,
    alt: "Vista da carteira digital do afiliado (imagem em breve)",
  },
  {
    id: "ranking",
    label: "Ranking & níveis",
    urlDisplay: `${AFFILIATE_PORTAL_DOMAIN}/ranking`,
    src: null,
    alt: "Painel de ranking e níveis de parceiro (imagem em breve)",
  },
  {
    id: "withdraw",
    label: "Levantamentos",
    urlDisplay: `${AFFILIATE_PORTAL_DOMAIN}/withdrawals`,
    src: null,
    alt: "Fluxo de solicitação de levantamento (imagem em breve)",
  },
];

export const GETTING_STARTED = [
  {
    step: "01",
    title: "Crie a sua conta",
    description:
      "Registe-se no portal com nome, e-mail e palavra-passe (o telefone é opcional). Recebe um e-mail com os próximos passos e a conta fica pendente até a equipa a aprovar.",
  },
  {
    step: "02",
    title: "Indique clientes",
    description:
      "Apresente o Mindgest a empresas. Cada cliente activo conta para o seu nível.",
  },
  {
    step: "03",
    title: "Receba comissões",
    description:
      "Ficam disponíveis assim que o pagamento do cliente é confirmado. Pode levantar a partir de 5.000 Kz.",
  },
] as const;

/** Calculado sobre o plano SMART (11.998,22 Kz/mês) com pagamento mensal. */
export const EARNINGS_EXAMPLES = [
  { label: "1 cliente, primeiro pagamento (20%)", value: "2.399,64 Kz" },
  { label: "1 cliente, cada mês seguinte no nível Base (15%)", value: "1.799,73 Kz" },
  { label: "1 cliente, cada mês seguinte no nível Elite (38%)", value: "4.559,32 Kz" },
  { label: "10 clientes, cada mês seguinte no nível Base (15%)", value: "17.997,30 Kz" },
] as const;
