import type { NextConfig } from "next";

/**
 * Две цели сборки:
 *  • Vercel (по умолчанию) — серверная сборка с оптимизацией изображений;
 *  • GitHub Pages (GITHUB_PAGES=true) — статический экспорт в папку out.
 *    Основной адрес — собственный домен https://ngsenter.edu.kz (сайт в корне "/").
 *    Префикс пути задаётся только явно через NEXT_PUBLIC_BASE_PATH
 *    (например, "/ng-center-kindergarten" для адреса *.github.io без своего домена).
 */
const isGitHubPages = process.env.GITHUB_PAGES === "true";

/** Нормализует префикс: "" | "/" → "", "repo/" → "/repo". Пустая строка не заменяется значением по умолчанию. */
function normalizeBasePath(value: string | undefined): string {
  const trimmed = (value ?? "").trim().replace(/^\/+|\/+$/g, "");
  return trimmed ? `/${trimmed}` : "";
}

const basePath = isGitHubPages ? normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH) : "";

const DEFAULT_SITE_URL = "https://ngsenter.edu.kz";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || (isGitHubPages ? DEFAULT_SITE_URL : "")
).replace(/\/+$/, "");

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
        // Пустой basePath в конфигурацию не передаётся.
        ...(basePath ? { basePath } : {}),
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
