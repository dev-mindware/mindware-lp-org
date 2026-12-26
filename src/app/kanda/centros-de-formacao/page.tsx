import type { Metadata } from "next";
import { ProductHeader, Footer } from "@/components/layout";
import { FinalCta, TrainingFaq, TrainingHero, TrainingPlan, TrainingSteps } from "@/components/kanda";
import { SITE_URL } from "@/constants/site";
import { TRAINING_CENTER_PLAN } from "@/data/kanda/plans";
import { DEMO_HASH, LOGIN_URL } from "@/data/kanda/site";
import { TRAINING_FAQ, TRAINING_NAV, TRAINING_PATH } from "@/data/kanda/training-center";

const URL = `${SITE_URL}${TRAINING_PATH}`;
const TITLE = "Software para Centros de Formação em Angola | Kanda";
const DESCRIPTION =
  "Inscrições, presenças, avaliações, pagamentos e certificados com QR Code num só sistema. Kanda para centros de formação, escolas de idiomas e de informática em Angola: 12.000 Kz por mês.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: TRAINING_PATH },
  openGraph: {
    type: "website",
    locale: "pt_AO",
    url: URL,
    siteName: "Mindware",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/kanda/ecras/financas.png", width: 4320, height: 2700, alt: "Kanda: pagamentos e finanças" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/kanda/ecras/financas.png"] },
};

const { monthly } = TRAINING_CENTER_PLAN;

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      "@id": `${URL}#plano`,
      name: "Kanda para centros de formação",
      description: DESCRIPTION,
      image: `${SITE_URL}/kanda/ecras/financas.png`,
      url: URL,
      brand: { "@type": "Brand", name: "Kanda" },
      isRelatedTo: { "@id": `${SITE_URL}/kanda/#software` },
      offers: {
        "@type": "Offer",
        url: URL,
        availability: "https://schema.org/InStock",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: String(monthly),
          priceCurrency: "AOA",
          unitCode: "MON",
        },
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: TRAINING_FAQ.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Kanda", item: `${SITE_URL}/kanda` },
        { "@type": "ListItem", position: 2, name: "Centros de formação" },
      ],
    },
  ],
};

export default function KandaTrainingCenterPage() {
  return (
    <div className="dark bg-[#0d0d0d] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ProductHeader
        product="Kanda"
        basePath={TRAINING_PATH}
        items={TRAINING_NAV}
        secondary={{ label: "Entrar", href: LOGIN_URL }}
        cta={{ label: "Pedir demonstração", href: `#${DEMO_HASH}` }}
      />
      <main>
        <TrainingHero monthly={monthly} />
        <TrainingSteps />
        <TrainingPlan plan={TRAINING_CENTER_PLAN} monthly={monthly} />
        <TrainingFaq />
        <FinalCta audience="training" />
      </main>
      <Footer />
    </div>
  );
}
