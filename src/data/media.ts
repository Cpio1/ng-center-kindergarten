import media from "@/generated/media.json";
import { withBasePath } from "@/lib/paths";

export type Photo = {
  name: string;
  src: string;
  width: number;
  height: number;
};
export type VideoSource = { src: string; type: string };
export type Video = { sources: VideoSource[]; poster: string | null };
export type Media = {
  hero: Photo | null;
  video: Video | null;
  /** main-page2 как фото — для раздела «Біз туралы» (если видео нет). */
  about: Photo | null;
  gallery: Photo[];
};

const raw = media as Media;
const photo = (p: Photo | null): Photo | null =>
  p ? { ...p, src: withBasePath(p.src) } : null;

/**
 * Список файлов формируется скриптом scripts/media-manifest.mjs при сборке.
 * В media.json пути хранятся от корня public ("/gallery/1.jpg"), а здесь к ним
 * один раз добавляется basePath (нужен для GitHub Pages; на Vercel он пустой).
 */
export const siteMedia: Media = {
  hero: photo(raw.hero),
  about: photo(raw.about),
  video: raw.video
    ? {
        sources: raw.video.sources.map((s) => ({ ...s, src: withBasePath(s.src) })),
        poster: withBasePath(raw.video.poster),
      }
    : null,
  gallery: raw.gallery.map((p) => ({ ...p, src: withBasePath(p.src) })),
};

/**
 * Какая часть главного фото остаётся в кадре (CSS object-position).
 * Если на фото обрезаются лица, сдвиньте значение, например "50% 25%" — выше.
 */
export const heroObjectPosition = { mobile: "50% 35%", desktop: "50% 40%" };

/** То же для фото main-page2 в разделе «Біз туралы». */
export const aboutObjectPosition = "50% 35%";
