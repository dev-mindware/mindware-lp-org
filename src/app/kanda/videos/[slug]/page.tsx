import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductHeader, Footer } from "@/components/layout";
import { InlineCta, VideoLinks, VideoPlayer } from "@/components/kanda";
import { SITE_URL } from "@/constants/site";
import { DEMO_HASH, KANDA_NAV, LOGIN_URL } from "@/data/kanda/site";
import { KANDA_VIDEOS, videoFile, videoPath, videoPoster, videoUrl, type KandaVideo } from "@/data/kanda/videos";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return KANDA_VIDEOS.map(({ slug }) => ({ slug }));
}

const findVideo = (slug: string) => KANDA_VIDEOS.find((video) => video.slug === slug);

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const video = findVideo((await params).slug);
  if (!video) return {};
  const image = { url: videoPoster(video.slug), width: 1920, height: 1080, alt: video.title };
  return {
    title: { absolute: `${video.title} | Kanda` },
    description: video.description,
    alternates: { canonical: videoPath(video.slug) },
    openGraph: {
      type: "video.other",
      locale: "pt_AO",
      url: videoUrl(video.slug),
      siteName: "Mindware",
      title: video.title,
      description: video.description,
      images: [image],
      videos: [{ url: videoFile(video.slug), width: 1920, height: 1080, type: "video/mp4" }],
    },
    twitter: { card: "summary_large_image", title: video.title, description: video.description, images: [image.url] },
  };
}

const schemaFor = (video: KandaVideo) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "VideoObject",
      "@id": `${videoUrl(video.slug)}#video`,
      name: video.title,
      description: video.description,
      thumbnailUrl: [`${SITE_URL}${videoPoster(video.slug)}`],
      uploadDate: video.uploadDate,
      duration: `PT${Math.round(video.duration)}S`,
      contentUrl: `${SITE_URL}${videoFile(video.slug)}`,
      url: videoUrl(video.slug),
      inLanguage: "pt-AO",
      about: { "@id": `${SITE_URL}/kanda/#software` },
      publisher: { "@type": "Organization", name: "Mindware", url: SITE_URL },
      hasPart: video.chapters.map((chapter, i) => ({
        "@type": "Clip",
        name: chapter.title,
        startOffset: chapter.start,
        endOffset: video.chapters[i + 1]?.start ?? Math.floor(video.duration),
        url: `${videoUrl(video.slug)}?t=${chapter.start}`,
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Kanda", item: `${SITE_URL}/kanda` },
        { "@type": "ListItem", position: 2, name: video.title },
      ],
    },
  ],
});

export default async function KandaVideoPage({ params }: { params: Params }) {
  const video = findVideo((await params).slug);
  if (!video) notFound();

  return (
    <div className="dark bg-[#0d0d0d] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFor(video)) }} />
      <ProductHeader
        product="Kanda"
        basePath="/kanda"
        items={KANDA_NAV}
        secondary={{ label: "Entrar", href: LOGIN_URL }}
        cta={{ label: "Pedir demonstração", href: `/kanda#${DEMO_HASH}` }}
      />
      <main>
        <article className="mx-auto max-w-5xl px-5 pt-28 pb-16 sm:px-8">
          <Link href="/kanda" className="text-sm font-bold text-[#b57bff] hover:text-[#d9c2ff]">
            Kanda, gestão escolar
          </Link>
          <h1 className="mt-3 mb-6 text-3xl leading-tight font-black tracking-tight text-balance sm:text-4xl">{video.title}</h1>
          <VideoPlayer video={video} />
          <p className="mt-5 text-sm text-white/55">Os ecrãs mostram uma escola fictícia, com dados de demonstração.</p>
        </article>
        <InlineCta text="Quer ver o Kanda com os dados da sua escola?" label="Pedir demonstração" href={`/kanda#${DEMO_HASH}`} />
        <VideoLinks title="Outros vídeos do Kanda" except={video.slug} />
      </main>
      <Footer />
    </div>
  );
}
