import type { Metadata } from "next";
import { ProductHeader, Footer } from "@/components/layout";
import { WHATSAPP_URL } from "@/constants/site";
import { DEMO_HASH, LOGIN_URL, KANDA_NAV } from "@/data/kanda/site";
import { SCHOOL_PLANS } from "@/data/kanda/plans";
import {
  Ecosystem,
  Everywhere,
  Features,
  FinalCta,
  Hero,
  InlineCta,
  Plans,
  Security,
  Showcase,
  Story,
  Transformation,
  VideoLinks,
} from "@/components/kanda";

const TITLE = "Kanda | Software de Gestão para Instituições de Ensino em Angola";
const DESCRIPTION =
  "Software de gestão para escolas, colégios, institutos e centros de formação em Angola: propinas, matrículas, notas e pautas, secretaria, portal dos encarregados e prevenção do abandono escolar, num único sistema.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "software de gestão escolar",
    "software de gestão escolar Angola",
    "sistema de gestão escolar Luanda",
    "gestão de propinas",
    "pautas trimestrais",
    "portal do encarregado de educação",
    "software para colégios Angola",
    "software de gestão de instituições de ensino",
    "gestão de institutos e centros de formação Angola",
    "Kanda",
    "Mindware",
  ],
  alternates: { canonical: "/kanda" },
  openGraph: {
    type: "website",
    locale: "pt_AO",
    url: "https://www.mindware.ao/kanda",
    siteName: "Mindware",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/kanda/ecras/financas.png", width: 4320, height: 2700, alt: "Kanda — propinas e finanças da instituição" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/kanda/ecras/financas.png"],
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": "https://www.mindware.ao/kanda/#software",
  name: "Kanda",
  // nome antigo, para os motores de busca ligarem as duas designações
  alternateName: "MindSchool",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Web",
  url: "https://www.mindware.ao/kanda",
  description: DESCRIPTION,
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "AOA",
    lowPrice: String(Math.min(...SCHOOL_PLANS.flatMap((p) => (p.monthly === null ? [] : [p.monthly])))),
    highPrice: String(Math.max(...SCHOOL_PLANS.flatMap((p) => (p.monthly === null ? [] : [p.monthly])))),
    offerCount: String(SCHOOL_PLANS.length),
  },
  featureList: [
    "Gestão de propinas, facturas e comprovativos",
    "Matrículas e processos dos alunos",
    "Notas, pautas trimestrais e exames",
    "Portal do encarregado de educação e do aluno",
    "Prevenção do abandono escolar",
    "Relatórios financeiros e mapas do MED",
  ],
  publisher: { "@type": "Organization", name: "Mindware", url: "https://www.mindware.ao" },
};

export default function KandaPage() {
  return (
    <div className="dark bg-[#0d0d0d] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ProductHeader
        product="Kanda"
        basePath="/kanda"
        items={KANDA_NAV}
        secondary={{ label: "Entrar", href: LOGIN_URL }}
        cta={{ label: "Pedir demonstração", href: `#${DEMO_HASH}` }}
      />
      <main>
        <Hero />
        <Story />
        <Showcase />
        <InlineCta text="Quer ver estes ecrãs com os dados da sua instituição?" label="Experimentar demonstração" href={`#${DEMO_HASH}`} />
        <Ecosystem />
        <Features />
        <InlineCta text="Tem dúvidas sobre algum módulo?" label="Falar com a equipa" href={WHATSAPP_URL} />
        <Everywhere />
        <VideoLinks title="Veja o Kanda em vídeo" />
        <Security />
        <Plans />
        <InlineCta text="Prefere uma apresentação para a direcção da instituição?" label="Solicitar apresentação" href={`#${DEMO_HASH}`} />
        <Transformation />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
