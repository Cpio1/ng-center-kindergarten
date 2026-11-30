import type { NextConfig } from "next";

/**
 * Две цели сборки:
 *  • Vercel (по умолчанию) — серверная сборка с оптимизацией изображений;
 *  • GitHub Pages (GITHUB_PAGES=true) — статический экспорт в папку out
 *    с префиксом пути /ng-center-kindergarten.
 */
const isGitHubPages = process.env.GITHUB_PAGES === "true";

const basePath = isGitHubPages
  ? (process.env.NEXT_PUBLIC_BASE_PATH?.trim() || "/ng-center-kindergarten").replace(/\/+$/, "")
  : "";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (isGitHubPages ? "https://cpio1.github.io/ng-center-kindergarten" : "");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Значения доступны и на сервере, и в браузере (через process.env.NEXT_PUBLIC_*).
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    ...(siteUrl ? { NEXT_PUBLIC_SITE_URL: siteUrl } : {}),
  },
  ...(isGitHubPages
    ? {
        output: "export" as const,
        basePath,
        trailingSlash: true,
      }
    : {}),
  images: isGitHubPages
    ? { unoptimized: true }
    : {
        formats: ["image/avif", "image/webp"],
        qualities: [70, 80],
        deviceSizes: [360, 480, 640, 768, 1024, 1280, 1600, 1920],
        imageSizes: [96, 160, 256, 320, 420],
        minimumCacheTTL: 60 * 60 * 24 * 30,
      },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
