/**
 * Префикс пути сайта (Next.js basePath).
 *  • Собственный домен ngsenter.edu.kz, Vercel, локально: "" (сайт в корне домена);
 *  • *.github.io без своего домена: задаётся явно через NEXT_PUBLIC_BASE_PATH (next.config.ts).
 */
export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "")
  .trim()
  .replace(/\/+$/, "");

/**
 * Добавляет basePath к локальному пути из public (например, "/gallery/1.jpg").
 * next/image и <video> не добавляют basePath к строковым адресам сами.
 * Внешние ссылки, якоря, data:/blob:/mailto:/tel: и уже префиксованные пути не меняются —
 * повторный вызов безопасен (без двойного префикса).
 */
export function withBasePath(src: string): string;
export function withBasePath(src: string | null): string | null;
export function withBasePath(src: string | null): string | null {
  if (!src || !basePath) return src;
  if (!src.startsWith("/") || src.startsWith("//")) return src;
  if (src === basePath || src.startsWith(`${basePath}/`)) return src;
  return `${basePath}${src}`;
}
