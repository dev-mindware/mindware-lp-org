import { whatsappUrl } from "@/constants/site";
import { TRAINING_CENTER_PLAN } from "./plans";

export const TRAINING_PATH = TRAINING_CENTER_PLAN.page;

export const TRAINING_WHATSAPP_URL = whatsappUrl("Olá! Quero saber mais sobre o Kanda para centros de formação.");

export const TRAINING_NAV = [
  { name: "Como funciona", hash: "como-funciona" },
  { name: "Preço", hash: "preco" },
  { name: "Perguntas", hash: "perguntas" },
];

export const TRAINING_FAQ = [
  {
    question: "Serve para que tipo de centro?",
    answer:
      "Para cursos livres, idiomas, informática e formação profissional, incluindo cursos de curta duração. Pode ter várias turmas ou edições do mesmo curso abertas durante o ano.",
  },
  {
    question: "Já tenho os formandos numa folha de Excel. Tenho de escrever tudo de novo?",
    answer: "Não. Pode importar a lista de formandos a partir do Excel.",
  },
  {
    question: "Para que serve o QR Code do certificado?",
    answer:
      "Quem recebe o certificado, por exemplo uma empresa, lê o código com o telemóvel e abre a página do Kanda que confirma o documento.",
  },
  {
    question: "E se o centro passar dos 300 formandos?",
    answer: "Junta um pacote de mais 200 formandos por 8.000 Kz por mês, sem mudar de plano.",
  },
  {
    question: "Como é a demonstração?",
    answer: "Mostramos o Kanda com um curso do seu próprio centro, da inscrição ao certificado.",
  },
];
