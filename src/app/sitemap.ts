import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

// Генерируется при сборке (нужно для статического экспорта на GitHub Pages).
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${getSiteUrl()}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
