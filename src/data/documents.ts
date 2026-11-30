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

/**
 * Общая папка с документами в облаке (кнопка «Құжаттарды қарау / Посмотреть документы»).
 * Открывается в новой вкладке. Чтобы скрыть карточку, укажите null.
 */
export const documentsFolder: { url: string; provider: string } | null = {
  url: "https://cloud.mail.ru/public/bLaE/kFuCS9SW4",
  provider: "Cloud Mail.ru",
};

const list: KindergartenDocument[] = [];

/** Локальные PDF ("/documents/...") получают basePath для GitHub Pages; внешние ссылки не меняются. */
export const documents: KindergartenDocument[] = list.map((d) => ({
  ...d,
  url: withBasePath(d.url),
}));
