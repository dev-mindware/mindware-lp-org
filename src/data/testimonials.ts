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
];
