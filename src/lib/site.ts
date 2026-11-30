/** Основной (канонический) адрес сайта. */
export const PRIMARY_SITE_URL = "https://ngsenter.edu.kz";

/**
 * Адрес сайта для метаданных, sitemap и Open Graph (без завершающего слеша).
 * Порядок: переменная NEXT_PUBLIC_SITE_URL → в production основной домен ngsenter.edu.kz
 * (в том числе на Vercel, чтобы canonical всегда указывал на основной домен) →
 * http://localhost:3000 только при локальной разработке.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  if (process.env.NODE_ENV === "production") return PRIMARY_SITE_URL;
  return "http://localhost:3000";
}

/** Плавная прокрутка к секции с учётом режима уменьшенной анимации. */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  if (window.location.hash !== `#${id}`) {
    window.history.pushState(
      null,
      "",
      id === "home" ? window.location.pathname : `#${id}`,
    );
  }
}
