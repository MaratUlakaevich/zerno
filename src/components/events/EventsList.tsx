"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { events, type EventCategory } from "@/data/events";
import { pickL } from "@/data/i18n";
import { formatPriceRub, cn } from "@/lib/utils";

const FILTERS: ("all" | EventCategory)[] = [
  "all",
  "concert",
  "lecture",
  "dinner",
  "exhibition",
];

const localeMap: Record<string, string> = {
  ru: "ru-RU",
  en: "en-GB",
  zh: "zh-CN",
};

export default function EventsList() {
  const t = useTranslations("events.filter");
  const tc = useTranslations("common");
  const locale = useLocale();
  const intl = localeMap[locale] ?? "en-GB";
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");

  const list = useMemo(
    () =>
      events.filter((e) => filter === "all" || e.category === filter),
    [filter]
  );

  return (
    <AnimatedSection className="py-24 md:py-32">
      <Container>
        <div className="flex flex-wrap gap-3">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full border px-5 py-2.5 text-sm tracking-wider uppercase transition-all",
                filter === f
                  ? "bg-zerno-gold border-zerno-gold text-zerno-bg"
                  : "border-zerno-surface-light text-zerno-text-muted hover:text-zerno-gold hover:border-zerno-gold/60"
              )}
            >
              {t(f)}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.ul
            key={filter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="mt-12 space-y-5"
          >
            {list.map((e) => {
              const d = new Date(e.dateIso);
              const day = d.toLocaleDateString(intl, { day: "2-digit" });
              const month = d
                .toLocaleDateString(intl, { month: "short" })
                .replace(".", "");
              const time = d.toLocaleTimeString(intl, {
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
                  className="group grid lg:grid-cols-12 gap-5 lg:gap-8 rounded-lg border border-zerno-surface-light bg-zerno-surface/30 p-5 md:p-6 hover:border-zerno-gold/50 transition-colors"
                >
                  <div className="relative lg:col-span-3 aspect-[4/3] lg:aspect-auto lg:min-h-[200px] overflow-hidden rounded-md">
                    <Image
                      src={e.image}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 100vw, 25vw"
                      className="object-cover transition-transform duration-[1000ms] group-hover:scale-105"
                    />
                  </div>
                  <div className="lg:col-span-2 flex lg:flex-col items-start lg:items-center justify-between lg:justify-center text-center border-l-0 lg:border-l border-zerno-surface-light lg:px-4">
                    <div>
                      <p className="font-display text-5xl text-zerno-gold leading-none">
                        {day}
                      </p>
                      <p className="mt-2 text-xs uppercase tracking-[0.3em] text-zerno-text-muted">
                        {month}
                      </p>
                    </div>
                    <p className="text-sm text-zerno-text-muted lg:mt-4 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-zerno-gold/70" />
                      {time}
                    </p>
                  </div>
                  <div className="lg:col-span-5">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-zerno-gold">
                      {t(e.category)}
                    </span>
                    <h3 className="mt-3 font-display text-2xl md:text-3xl text-zerno-text group-hover:text-zerno-gold transition-colors leading-snug">
                      {pickL(e.title, locale)}
                    </h3>
                    <p className="mt-3 text-sm text-zerno-text-muted leading-relaxed">
                      {pickL(e.description, locale)}
                    </p>
                    <p className="mt-4 text-xs text-zerno-text-muted flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-zerno-gold/70" />
                      {pickL(e.place, locale)}
                    </p>
                  </div>
                  <div className="lg:col-span-2 flex flex-col items-start lg:items-end justify-between gap-4">
                    <span className="font-display text-2xl text-zerno-gold">
                      {priceLabel}
                    </span>
                    <button
                      type="button"
                      className="inline-flex items-center gap-2 rounded-full bg-zerno-gold text-zerno-bg px-5 py-2.5 text-sm tracking-wide hover:bg-zerno-gold-light transition-colors"
                    >
                      {tc("buy")}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </li>
              );
            })}
          </motion.ul>
        </AnimatePresence>
      </Container>
    </AnimatedSection>
  );
}
