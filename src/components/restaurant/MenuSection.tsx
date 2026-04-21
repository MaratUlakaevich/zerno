"use client";

import { useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { menu, type MenuCategory } from "@/data/menu";
import { pickL } from "@/data/i18n";
import { formatPriceRub, cn } from "@/lib/utils";

const CATS: MenuCategory[] = ["breakfast", "mains", "desserts", "drinks"];

export default function MenuSection() {
  const t = useTranslations("restaurant.menu");
  const locale = useLocale();
  const [cat, setCat] = useState<MenuCategory>("breakfast");

  const items = menu.filter((m) => m.category === cat);

  return (
    <AnimatedSection className="py-24 md:py-36">
      <Container>
        <SectionHeading title={t("title")} align="center" className="mx-auto" />

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {CATS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={cn(
                "rounded-full border px-6 py-2.5 text-sm tracking-wider uppercase transition-all",
                cat === c
                  ? "bg-zerno-gold border-zerno-gold text-zerno-bg"
                  : "border-zerno-surface-light text-zerno-text-muted hover:border-zerno-gold/60 hover:text-zerno-gold"
              )}
            >
              {t(`categories.${c}`)}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={cat}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {items.map((m) => (
              <article
                key={m.id}
                className="group relative overflow-hidden rounded-lg border border-zerno-surface-light bg-zerno-bg/40 hover:border-zerno-gold/50 transition-colors"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={m.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-[900ms] group-hover:scale-105"
                  />
                  {m.tag && (
                    <span className="absolute top-4 left-4 rounded-full bg-zerno-bg/85 backdrop-blur-sm border border-zerno-gold/50 px-3 py-1 text-[10px] tracking-[0.2em] uppercase text-zerno-gold">
                      {m.tag}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-xl text-zerno-text group-hover:text-zerno-gold transition-colors leading-tight">
                      {pickL(m.name, locale)}
                    </h3>
                    <span className="font-display text-lg text-zerno-gold shrink-0">
                      {formatPriceRub(m.price)}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-zerno-text-muted leading-relaxed">
                    {pickL(m.description, locale)}
                  </p>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </Container>
    </AnimatedSection>
  );
}
