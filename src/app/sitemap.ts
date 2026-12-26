import { MetadataRoute } from "next";
import { SITE_URL, WHATSAPP_URL } from "@/constants/site";
import { TRAINING_PATH } from "@/data/kanda/training-center";
import { KANDA_VIDEOS, videoFile, videoPoster, videoUrl } from "@/data/kanda/videos";

const BASE_URL = SITE_URL;

// ─── Social Media Profiles ────────────────────────────────────────────────────
// Listed separately – not part of the XML sitemap (Google ignores external URLs)
// but exported for use in metadata/JSON-LD structured data.
export const socialProfiles = {
  facebook: "https://www.facebook.com/profile.php?id=61574905379786",
  instagram: "https://www.instagram.com/mind.ware/",
  linkedin: "https://www.linkedin.com/company/mindware-ces",
  whatsapp: WHATSAPP_URL,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    // ─── Core Pages ─────────────────────────────────────────────────────────
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/mindgest`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/kanda`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${BASE_URL}${TRAINING_PATH}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...KANDA_VIDEOS.map((video) => ({
      url: videoUrl(video.slug),
      lastModified: video.uploadDate,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      videos: [
        {
          title: video.title,
          description: video.description,
          thumbnail_loc: `${BASE_URL}${videoPoster(video.slug)}`,
          content_loc: `${BASE_URL}${videoFile(video.slug)}`,
          duration: Math.round(video.duration),
          publication_date: video.uploadDate,
        },
      ],
    })),
    {
      url: `${BASE_URL}/service`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/affiliate`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/fyi`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.82,
    },

    // ─── Blog Categories ────────────────────────────────────────────────────
    {
      url: `${BASE_URL}/blog/categories/inteligencia-artificial`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.65,
    },
    {
      url: `${BASE_URL}/blog/categories/front-end`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.65,
    },
    {
      url: `${BASE_URL}/blog/categories/back-end`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.65,
    },
    {
      url: `${BASE_URL}/blog/categories/soft-skills`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.62,
    },

    // ─── Blog Posts (known static paths from build) ──────────────────────────
    {
      url: `${BASE_URL}/blog/como-escolher-software-gestao-escolar-angola`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/categories/gestao-escolar`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.65,
    },
    {
      url: `${BASE_URL}/blog/como-ia-muda-aprendizado-programacao`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/blog/alem-do-copilot-workflows-agenticos`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/blog/visao-computacional-com-python`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.6,
    },

    // ─── Legal Pages ────────────────────────────────────────────────────────
    {
      url: `${BASE_URL}/privacy-policy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/terms-of-service`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    // A política de cookies vive dentro da política de privacidade.

    // ─── Downloadable Resources ──────────────────────────────────────────────
    {
      url: `${BASE_URL}/Guia%20Fiscal%20Angola.pdf`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}
