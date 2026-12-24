import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import { ScrollToTop } from "@/components/ui/scroll-to-top";
import { Analytics } from "@vercel/analytics/next";
import { socialProfiles } from "./sitemap";
import { PHONE_JSON_LD } from "@/constants/site";

const satoshi = localFont({
  src: [
    {
      path: "../fonts/Satoshi-Variable.ttf",
      style: "normal",
    },
    {
      path: "../fonts/Satoshi-VariableItalic.ttf",
      style: "italic",
    },
  ],
  variable: "--font-satoshi",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mindware.ao"),
  title: {
    default: "Mindware | Empresa de Tecnologia em Angola",
    template: "%s | Mindware",
  },
  description:
    "Mindware: empresa de tecnologia em Angola especializada em desenvolvimento web, apps móveis, branding e email profissional. Soluções digitais para empresas em Luanda.",
  keywords: [
    "empresa de tecnologia em Angola",
    "desenvolvimento web em Angola",
    "criação de sites profissionais em Luanda",
    "desenvolvimento de aplicativos móveis em Angola",
    "empresa de software em Angola",
    "transformação digital para empresas",
    "design UX/UI em Angola",
    "agência digital em Luanda",
    "desenvolvimento de sistemas sob medida",
    "consultoria em tecnologia Angola",
  ],
  authors: [{ name: "Mindware", url: "https://www.mindware.ao" }],
  creator: "Mindware",
  publisher: "Mindware",
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    type: "website",
    locale: "pt_AO",
    url: "https://www.mindware.ao",
    siteName: "Mindware",
    title: "Mindware | Empresa de Tecnologia em Angola",
    description:
      "Mindware: empresa de tecnologia em Angola especializada em desenvolvimento web, apps móveis, branding e email profissional. Soluções digitais para empresas em Luanda.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Mindware — Transformando Ideias em Realidade Digital",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mindware | Empresa de Tecnologia em Angola",
    description:
      "Soluções digitais premium: websites, apps, branding e email profissional para empresas em Angola.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD: tells Google which social profiles and entity details belong to this Organization
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.mindware.ao/#organization",
        name: "Mindware",
        url: "https://www.mindware.ao",
        logo: {
          "@type": "ImageObject",
          url: "https://www.mindware.ao/icon.png",
          width: 512,
          height: 512,
        },
        description:
          "Empresa de tecnologia, software de facturação certificado pela AGT (Mindgest), desenvolvimento web e soluções digitais em Angola.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Luanda",
          addressCountry: "AO",
        },
        sameAs: Object.values(socialProfiles),
        contactPoint: {
          "@type": "ContactPoint",
          telephone: PHONE_JSON_LD,
          contactType: "customer support",
          areaServed: "AO",
          availableLanguage: ["Portuguese", "English"],
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://www.mindware.ao/#website",
        url: "https://www.mindware.ao",
        name: "Mindware",
        publisher: {
          "@id": "https://www.mindware.ao/#organization",
        },
        inLanguage: "pt-AO",
      },
    ],
  };

  return (
    <html lang="pt" suppressHydrationWarning>
      <head>
        <meta
          name="google-site-verification"
          content="mIQkIZQqVY4KID4F5fVH2d6VQsDGWrOo0MTltCKSNUc"
        />
        <meta name="geo.region" content="AO" />
        <meta name="geo.placename" content="Luanda" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body
        className={`${satoshi.className} antialiased font-sans flex min-h-screen flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SmoothScrollProvider>
            <main className="grow">{children}</main>
            <Analytics />
            <ScrollToTop />
          </SmoothScrollProvider>
        </ThemeProvider>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-5CJH9HWL"
          strategy="afterInteractive"
        />
        {/* `gtm.start` é o que dispara os accionadores "All Pages" do GTM */}
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
      </body>
    </html>
  );
}
