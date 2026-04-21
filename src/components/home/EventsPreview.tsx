"use client";

import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import { Link } from "@/i18n/navigation";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { events } from "@/data/events";
import { pickL } from "@/data/i18n";
import { formatPriceRub, cn } from "@/lib/utils";

const localeMap: Record<string, string> = {
  ru: "ru-RU",
  en: "en-GB",
  zh: "zh-CN",
};

export default function EventsPreview() {
  const t = useTranslations("home.events");
  const tc = useTranslations("common");
  const locale = useLocale();
  const intlLocale = localeMap[locale] ?? "en-GB";

  const upcoming = events.slice(0, 4);

  return (
    <AnimatedSection className="relative py-24 md:py-36 bg-zerno-surface/40 border-y border-zerno-surface-light">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
          <Link
            href="/events"
            className="self-start md:self-end group inline-flex items-center gap-2 text-sm tracking-wider uppercase text-zerno-gold hover:text-zerno-gold-light border-b border-zerno-gold/50 hover:border-zerno-gold pb-1 transition-colors"
          >
            {t("cta")}
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <ul className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-4">
          {upcoming.map((e, idx) => {
            const d = new Date(e.dateIso);
            const day = d.toLocaleDateString(intlLocale, { day: "2-digit" });
            const month = d
              .toLocaleDateString(intlLocale, { month: "short" })
              .replace(".", "");
            const time = d.toLocaleTimeString(intlLocale, {
              hour: "2-digit",
              minute: "2-digit",
            });
            const priceLabel =
              e.price === "free"
                ? locale === "en"
                  ? "Free"
                  : locale === "zh"
                  ? "免费"
                  : "Бесплатно"
                : formatPriceRub(e.price);

            return (
              <li
                key={e.id}
                className={cn(
                  "group relative flex flex-col overflow-hidden rounded-lg border border-zerno-surface-light bg-zerno-bg/60 hover:border-zerno-gold/60 transition-all duration-500",
                  "hover:-translate-y-1"
                )}
              >
                <Link href="/events" className="relative block aspect-[4/3]">
                  <Image
                    src={e.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover transition-transform duration-[1000ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zerno-bg/60 to-transparent" />
                  <div className="absolute top-4 left-4 flex items-baseline gap-2 bg-zerno-bg/70 backdrop-blur-md border border-zerno-gold/40 px-3 py-2 rounded">
                    <span className="font-display text-2xl text-zerno-gold leading-none">
                      {day}
                    </span>
                    <span className="text-[11px] uppercase tracking-widest text-zerno-text-muted">
                      {month}
                    </span>
                  </div>
                </Link>

                <div className="flex-1 p-5 flex flex-col">
                  <h3 className="font-display text-xl md:text-2xl text-zerno-text group-hover:text-zerno-gold transition-colors leading-snug">
                    {pickL(e.title, locale)}
                  </h3>
                  <p className="mt-3 text-sm text-zerno-text-muted leading-relaxed line-clamp-2">
                    {pickL(e.description, locale)}
                  </p>

                  <div className="mt-5 pt-4 border-t border-zerno-surface-light space-y-2 text-xs text-zerno-text-muted">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-zerno-gold/70" />
                      <span>{time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-zerno-gold/70" />
                      <span>{pickL(e.place, locale)}</span>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="font-display text-lg text-zerno-gold">
                      {priceLabel}
                    </span>
                    <Link
                      href="/events"
                      className="text-xs tracking-wider uppercase text-zerno-text-muted hover:text-zerno-gold transition-colors"
                    >
                      {tc("more")} →
                    </Link>
                  </div>
                </div>

                <span className="absolute top-4 right-4 text-[10px] tracking-[0.3em] uppercase text-zerno-gold/70">
                  /{String(idx + 1).padStart(2, "0")}
                </span>
              </li>
            );
          })}
        </ul>
      </Container>
    </AnimatedSection>
  );
}
