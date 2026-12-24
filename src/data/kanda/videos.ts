import { SITE_URL } from "@/constants/site";

export type VideoChapter = {
  /** Segundo em que o capítulo começa. */
  start: number;
  title: string;
  text: string;
};

export type KandaVideo = {
  slug: string;
  title: string;
  description: string;
  /** Duração em segundos. */
  duration: number;
  /** Data da primeira publicação, com fuso horário. */
  uploadDate: string;
  intro: string;
  chapters: VideoChapter[];
};

const UPLOAD_DATE = "2026-12-24T20:00:00+01:00";

/**
 * Vídeos do Kanda, um por página em `/kanda/videos/[slug]`.
 * Os ficheiros estão em `public/kanda/videos/<slug>.mp4` e `.jpg` e ficam em
 * cache durante um ano: para substituir um vídeo já publicado, mude-lhe o nome.
 */
export const KANDA_VIDEOS: KandaVideo[] = [
  {
    slug: "o-que-e-o-kanda",
    title: "O que é o Kanda (antigo MindSchool)",
    description:
      "Conheça o Kanda, o sistema de gestão escolar da Mindware para Angola, antes chamado MindSchool: matrículas, notas, propinas e portal do encarregado.",
    duration: 67.5,
    uploadDate: UPLOAD_DATE,
    intro:
      "O Kanda é o sistema de gestão escolar da Mindware para escolas, colégios, institutos e centros de formação em Angola. Até Dezembro de 2026 chamava-se MindSchool: mudou o nome, o sistema é o mesmo.",
    chapters: [
      { start: 0, title: "O MindSchool agora é Kanda", text: "O nome mudou e o sistema continua o mesmo." },
      { start: 16, title: "Direcção", text: "Alunos, matrículas e propinas cobradas, mês a mês, num só painel." },
      { start: 27, title: "Secretaria", text: "Matrícula, turma e encarregado no mesmo registo do aluno." },
      { start: 34, title: "Professores", text: "As notas são lançadas no sistema e a média de cada turma aparece calculada." },
      { start: 42, title: "Finanças", text: "Quem pagou, quem deve e quanto: facturado contra cobrado." },
      { start: 50, title: "Famílias", text: "O encarregado vê notas, faltas e propinas no telemóvel, sem instalar nada." },
    ],
  },
  {
    slug: "controlar-propinas-em-atraso",
    title: "Como controlar propinas em atraso",
    description:
      "Veja em cinco passos como controlar propinas em atraso no Kanda: ver a dívida, enviar lembretes, receber o comprovativo, validar o pagamento e acompanhar.",
    duration: 66,
    uploadDate: UPLOAD_DATE,
    intro:
      "Para controlar propinas em atraso, a escola precisa de saber quem deve, avisar a tempo e confirmar cada pagamento. O vídeo mostra esse caminho no Kanda, em cinco passos.",
    chapters: [
      { start: 8, title: "Veja quanto está em atraso", text: "Em Propinas e Finanças, o painel separa o que foi facturado, o que entrou e o que falta." },
      { start: 17, title: "Envie lembretes aos encarregados", text: "O lembrete segue por e-mail. Esta função depende do plano da escola." },
      { start: 26, title: "A família vê o valor e o prazo", text: "O encarregado abre o Kanda no telemóvel, paga e envia o comprovativo." },
      { start: 34, title: "Valide o comprovativo", text: "Confirme o crédito no banco e aprove. A propina fica liquidada." },
      { start: 43, title: "Acompanhe a cobrança mês a mês", text: "Compare o facturado com o cobrado e leve o relatório em PDF para a reunião." },
    ],
  },
  {
    slug: "lancar-notas-e-fechar-pautas",
    title: "Como lançar notas e fechar pautas",
    description:
      "Aprenda a lançar notas e fechar pautas trimestrais no Kanda: o professor escreve as notas, a média é calculada e a Direcção homologa e tranca a pauta.",
    duration: 64,
    uploadDate: UPLOAD_DATE,
    intro:
      "O professor lança as notas, o Kanda calcula as médias e a Direcção fecha a pauta. O vídeo segue uma turma da 11.ª classe, da nota em falta até à pauta trancada.",
    chapters: [
      { start: 6, title: "Escolha a turma, a disciplina e o trimestre", text: "Em Avaliação, abra Lançamento de Notas." },
      { start: 13, title: "Lance as notas na grelha", text: "Cada nota fica guardada ao sair da célula. Não há botão de gravar." },
      { start: 21, title: "A média aparece sozinha", text: "A média trimestral (MT) é calculada com os pesos que a escola definir." },
      { start: 27, title: "Veja o que ainda falta", text: "Pautas Trimestrais mostra as notas pendentes. A pauta só fecha quando não falta nenhuma." },
      { start: 37, title: "A Direcção homologa e fecha", text: "A pauta fica trancada, com o nome de quem fechou e a data." },
      { start: 51, title: "Os boletins ficam disponíveis", text: "O encarregado consulta as notas no telemóvel." },
    ],
  },
  {
    slug: "kanda-para-encarregados",
    title: "Kanda para encarregados: notas, faltas e propinas no telemóvel",
    description:
      "Veja como o encarregado de educação acompanha notas, faltas e propinas no telemóvel com o Kanda, e como envia o comprovativo de pagamento à escola.",
    duration: 51,
    uploadDate: UPLOAD_DATE,
    intro:
      "Com o Kanda, o encarregado de educação acompanha o educando no navegador do telemóvel, sem instalar nada. O acesso é dado pela escola.",
    chapters: [
      { start: 8, title: "Notas", text: "A média do trimestre e as disciplinas positivas, sem esperar pela reunião de pais." },
      { start: 18, title: "Faltas", text: "A assiduidade e as faltas injustificadas, à vista." },
      { start: 26, title: "Propinas", text: "O valor a pagar e o prazo. Pagar a tempo evita a multa de mora." },
      { start: 34, title: "Comprovativo", text: "O encarregado envia o comprovativo. A escola valida e confirma por e-mail." },
    ],
  },
];

export const videoPath = (slug: string) => `/kanda/videos/${slug}`;
export const videoUrl = (slug: string) => `${SITE_URL}${videoPath(slug)}`;
export const videoFile = (slug: string) => `/kanda/videos/${slug}.mp4`;
export const videoPoster = (slug: string) => `/kanda/videos/${slug}.jpg`;

/** 67.5 → "1:08" */
export const formatTime = (seconds: number) => {
  const total = Math.round(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
};
