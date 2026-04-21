"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Calendar, Clock, Users, ArrowRight } from "lucide-react";
import type { Workshop } from "@/data/workshops";
import { pickL } from "@/data/i18n";
import { formatPriceRub } from "@/lib/utils";

const localeMap: Record<string, string> = {
  ru: "ru-RU",
  en: "en-GB",
  zh: "zh-CN",
};

type Props = { workshop: Workshop; onSignUp: (id: string) => void };

export default function WorkshopCard({ workshop: w, onSignUp }: Props) {
  const t = useTranslations("workshops");
  const locale = useLocale();
  const intl = localeMap[locale] ?? "en-GB";

  const d = new Date(w.dateIso);
  const date = d.toLocaleDateString(intl, {
    day: "numeric",
    month: "long",
  });
  const time = d.toLocaleTimeString(intl, {
    hour: "2-digit",
    minute: "2-digit",
  });
  const hours = Math.round(w.durationMin / 60);

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-zerno-surface-light bg-zerno-bg/40 hover:border-zerno-gold/50 transition-all hover:-translate-y-1">
      <div className="relative aspect-[4/3]">
        <Image
          src={w.image}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-[1000ms] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zerno-bg/60 to-transparent" />
        <span className="absolute top-4 left-4 rounded-full bg-zerno-bg/85 backdrop-blur-sm border border-zerno-gold/40 px-3 py-1 text-[10px] tracking-[0.2em] uppercase text-zerno-gold">
          {t(`levels.${w.level}`)}
        </span>
      </div>

      <div className="flex-1 p-6 flex flex-col">
        <h3 className="font-display text-2xl text-zerno-text group-hover:text-zerno-gold transition-colors leading-snug">
          {pickL(w.title, locale)}
        </h3>
        <p className="mt-2 text-sm font-accent italic text-zerno-gold/90">
          {pickL(w.mentor, locale)}
        </p>
        <p className="mt-4 text-sm text-zerno-text-muted leading-relaxed line-clamp-3">
          {pickL(w.description, locale)}
        </p>

        <dl className="mt-6 pt-5 border-t border-zerno-surface-light grid grid-cols-2 gap-3 text-xs text-zerno-text-muted">
          <div className="flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-zerno-gold/70" />
            <span>{date}, {time}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-zerno-gold/70" />
            <span>{hours}ч</span>
          </div>
          <div className="col-span-2 flex items-center gap-2">
            <Users className="w-3.5 h-3.5 text-zerno-gold/70" />
            <span>
              {w.seatsLeft} {locale === "ru" ? "мест осталось" : locale === "zh" ? "个名额剩余" : "seats left"}
            </span>
          </div>
        </dl>

        <div className="mt-5 flex items-center justify-between">
          <span className="font-display text-2xl text-zerno-gold">
            {formatPriceRub(w.price)}
          </span>
          <button
            type="button"
            onClick={() => onSignUp(w.id)}
            className="group/btn inline-flex items-center gap-2 text-sm tracking-wider uppercase text-zerno-gold border-b border-zerno-gold/50 hover:border-zerno-gold pb-1 transition-colors"
          >
            {t("signUp")}
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
          </button>
        </div>
      </div>
    </article>
  );
}
