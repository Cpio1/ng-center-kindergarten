"use client";

import { useEffect, useState } from "react";
import { whatsappUrl } from "@/data/kindergarten";
import { useLanguage } from "@/i18n/LanguageProvider";
import { WhatsAppIcon } from "./WhatsAppIcon";

/**
 * Плавающая кнопка WhatsApp. На первом экране и в «Байланыс» есть свои кнопки WhatsApp,
 * поэтому там она скрывается и не перекрывает карточки и кнопку 2GIS.
 */
export function WhatsAppFloat() {
  const { t, lang } = useLanguage();
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const targets = ["home", "contacts"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    const inView = new Map<Element, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => inView.set(e.target, e.isIntersecting));
        setHidden([...inView.values()].some(Boolean));
      },
      // Секция считается «на экране», когда занимает нижнюю часть окна — там, где кнопка.
      { rootMargin: "0px 0px -12% 0px", threshold: 0 },
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <a
      href={whatsappUrl(lang)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.a11y.whatsappFloat}
      title={t.a11y.whatsappFloat}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className={`group fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 grid size-14 place-items-center rounded-full bg-[#1fb35a] text-white shadow-[0_4px_0_0_#128c4a,0_16px_30px_-10px_rgb(18_140_74/0.75)] transition-[opacity,transform] duration-300 hover:-translate-y-0.5 sm:size-15 ${
        hidden ? "pointer-events-none translate-y-4 opacity-0" : "opacity-100"
      }`}
    >
      <span
        aria-hidden
        className="animate-pulse-ring absolute inset-0 rounded-full bg-[#25d366]/40"
      />
      <WhatsAppIcon className="relative size-7" />
    </a>
  );
}
