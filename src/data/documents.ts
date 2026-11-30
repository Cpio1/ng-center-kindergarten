import { withBasePath } from "@/lib/paths";

/**
 * Документы мини-центра.
 *
 * Как добавить документ (в массив list ниже):
 *  • PDF-файл положите в public/documents/ и укажите url: "/documents/имя-файла.pdf", type: "pdf";
 *  • ссылку на Google Drive, Cloud Mail.ru или другой сервис укажите целиком, type: "link".
 *
 * Пример:
 *  {
 *    id: "charter",
 *    titleKz: "Жарғы",
 *    titleRu: "Устав",
 *    url: "/documents/charter.pdf",
 *    type: "pdf",
 *  },
 */
export type KindergartenDocument = {
  id: string;
  titleKz: string;
  titleRu: string;
  url: string;
  type: "pdf" | "link";
};

const list: KindergartenDocument[] = [];

/** Локальные PDF ("/documents/...") получают basePath для GitHub Pages; внешние ссылки не меняются. */
export const documents: KindergartenDocument[] = list.map((d) => ({
  ...d,
  url: withBasePath(d.url),
}));
