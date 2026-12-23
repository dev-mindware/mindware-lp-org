import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      // Allow Google to crawl PDFs (Guia Fiscal Angola)
      {
        userAgent: "Googlebot",
        allow: ["/", "/*.pdf$"],
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://www.mindware.ao/sitemap.xml",
    host: "https://www.mindware.ao",
  };
}
