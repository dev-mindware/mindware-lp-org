import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // 90 só para capturas de ecrã com texto pequeno (mockups da página Kanda)
    qualities: [75, 90],
    minimumCacheTTL: 31536000,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },

  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "framer-motion",
      "clsx",
      "tailwind-merge",
      "@radix-ui/react-avatar",
      "@radix-ui/react-dropdown-menu",
      "@radix-ui/react-slot",
    ],
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/api/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store, no-cache, must-revalidate",
          },
        ],
      },
      {
        source: "/:all*(svg|jpg|png|webp|avif|ico|mp4|woff|woff2|ttf)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },

  async redirects() {
    return [
      // A política de cookies passou a ser uma secção da política de
      // privacidade — mantém os links antigos válidos.
      {
        source: "/cookie-policy",
        destination: "/privacy-policy#cookies",
        permanent: true,
      },
      // O MindSchool passou a chamar-se Kanda — mantém válidos os links antigos
      // da página e das imagens partilhadas nas redes sociais.
      // A página tem regra própria: com `:path*` vazio o destino seria `/kanda/`,
      // que obriga o Google a um segundo salto até `/kanda`.
      {
        source: "/mindschool",
        destination: "/kanda",
        permanent: true,
      },
      {
        source: "/mindschool/:path+",
        destination: "/kanda/:path+",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
