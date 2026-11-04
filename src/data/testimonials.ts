export interface Testimonial {
  name: string;
  role: string;
  content: string;
  avatar: string;
  initials: string;
  video?: {
    src: string;
    externalUrl?: string;
    description: string;
    type?: "iframe" | "video";
  };
}

export const testimonials: Testimonial[] = [
  {
    name: "Nilse Andrade",
    role: "Consultor Imobiliário, REMAX",
    content:
      "A Mindware entrega soluções e plataformas digitais de excelência que fortalecem a confiança e impulsionam os melhores negócios no setor imobiliário.",
    avatar: "/testimonials/nilse-andrade.jpg",
    initials: "NA",
    video: {
      src: "/api/videos/nilse",
      externalUrl:
        "https://drive.google.com/file/d/1Yu0SxoZ1LfX6wrkpYpq9nR71ExheBJrg/view?usp=sharing",
      description:
        "Nilse Andrade compartilha como a tecnologia e as soluções da Mindware potenciam resultados de excelência na REMAX.",
      type: "video",
    },
  },
  {
    name: "Eraldina Santos",
    role: "Influenciadora Digital",
    content:
      "A Mindware combina inovação tecnológica e excelência de uma forma única. A experiência e a visão digital que trazem para o mercado fazem toda a diferença.",
    avatar: "/testimonials/eraldina-santos.jpg",
    initials: "ES",
    video: {
      src: "/api/videos/eraldina",
      externalUrl:
        "https://drive.google.com/file/d/1jJdCt2OoE_7rRaiSVPcxOQYiI-FKVDFb/view?usp=drive_link",
      description:
        "Eraldina Santos compartilha a sua experiência e visão sobre as soluções e o impacto digital da Mindware.",
      type: "video",
    },
  },
  {
    name: "Alex Ferreira",
    role: "CTO, FinTech Corp",
    content:
      "A Mindware transformou nosso sistema legado em uma plataforma moderna e elegante. A atenção aos detalhes na experiência do usuário é incomparável no setor.",
    avatar: "https://i.pravatar.cc/150?u=alex",
    initials: "AF",
    video: {
      src: "/screen3.mp4",
      description:
        "Alex Ferreira compartilha sua experiência com a Mindware e como a transformação digital impactou sua empresa.",
    },
  },
  {
    name: "Sara Lima",
    role: "Fundadora, StartUp Inc",
    content:
      "A velocidade de desenvolvimento foi incrível. Fomos do conceito ao MVP em menos de 3 meses sem sacrificar a qualidade do código.",
    avatar: "https://i.pravatar.cc/150?u=sara",
    initials: "SL",
  },
  {
    name: "Marcos Torres",
    role: "VP de Engenharia, ScaleUp",
    content:
      "A equipe de consultoria identificou gargalos que nem sabíamos que existiam. A estratégia de otimização implementada economizou 40% em custos de nuvem.",
    avatar: "https://i.pravatar.cc/150?u=marcos",
    initials: "MT",
  },
  {
    name: "Emília Chen",
    role: "Diretora de Produto, TechVentures",
    content:
      "Trabalhar com a Mindware foi como ter uma extensão da nossa própria equipe. A expertise em tecnologias web modernas acelerou nossa transformação digital.",
    avatar: "https://i.pravatar.cc/150?u=emilia",
    initials: "EC",
  },
  {
    name: "Davi Rodrigues",
    role: "CEO, NextGen Solutions",
    content:
      "O retorno sobre o investimento desde a parceria com a Mindware tem sido excepcional. Eles entregaram uma solução robusta e escalável que cresce com o nosso negócio.",
    avatar: "https://i.pravatar.cc/150?u=davi",
    initials: "DR",
  },
  {
    name: "Raquel Kim",
    role: "Head de Inovação, GlobalTech",
    content:
      "A Mindware não constrói apenas software — eles constroem soluções. A abordagem estratégica nos ajudou a repensar toda a nossa experiência de usuário para melhor.",
    avatar: "https://i.pravatar.cc/150?u=raquel",
    initials: "RK",
  },
];
