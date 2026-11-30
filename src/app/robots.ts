import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

// Генерируется при сборке (нужно для статического экспорта на GitHub Pages).
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const url = getSiteUrl();
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${url}/sitemap.xml`,
    host: url,
  };
}
