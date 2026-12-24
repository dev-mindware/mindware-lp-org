import type { Metadata } from "next";
import { Header, Footer } from "@/components/layout";
import { Hero } from "@/components/sections/hero";
import { MindgestHighlight } from "@/components/sections/mindgest-highlight";
import { KandaHighlight } from "@/components/sections/kanda-highlight";
import { About } from "@/components/sections/about";
import { Stats } from "@/components/sections/stats";
import { Services } from "@/components/sections/services";
import { AffiliateHighlight } from "@/components/sections/affiliate-highlight";
import { Testimonials } from "@/components/sections/testimonials";
import { FAQ } from "@/components/sections/faq";
import { CTA } from "@/components/sections/cta";
import { LegacyHashRedirect } from "@/components/sections/legacy-hash-redirect";

import { faqs } from "@/data/faqs";

export const metadata: Metadata = {
  description:
    "Empresa de tecnologia em Angola, criadora do Mindgest (facturação) e do Kanda (gestão escolar). Desenvolvimento web, apps móveis e branding em Luanda.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  const homeJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <LegacyHashRedirect />
      <Header />
      <Hero />
      <MindgestHighlight />
      <KandaHighlight />
      <About />
      <Stats />
      <Services />
      <AffiliateHighlight />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </>
  );
}
