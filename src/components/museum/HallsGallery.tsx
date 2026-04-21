"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { halls } from "@/data/halls";
import { pickL } from "@/data/i18n";

export default function HallsGallery() {
  const t = useTranslations("museum");
  const locale = useLocale();

  return (
    <AnimatedSection className="py-24 md:py-36">
      <Container>
        <SectionHeading eyebrow={t("hero.eyebrow")} title={t("hallsTitle")} />

        <div className="mt-16 space-y-28 md:space-y-40">
          {halls.map((h, i) => {
            const reverse = i % 2 === 1;
            return (
              <motion.div
                key={h.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-120px" }}
                transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                className={`grid gap-10 lg:gap-20 lg:grid-cols-12 items-center ${
                  reverse ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="lg:col-span-6">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-zerno-surface-light">
                    <Image
                      src={h.image}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zerno-bg/50 to-transparent" />
                    <span className="absolute top-6 left-6 font-display text-5xl text-zerno-gold/80">
                      {h.number}
                    </span>
                  </div>
                </div>
                <div className="lg:col-span-6">
                  <p className="text-xs tracking-[0.3em] uppercase text-zerno-gold mb-3">
                    {t("hero.eyebrow")} · {h.number}
                  </p>
                  <h3 className="font-display text-4xl md:text-5xl text-zerno-text leading-[1.05] text-balance">
                    {pickL(h.title, locale)}
                  </h3>
                  <p className="mt-4 font-accent text-lg md:text-xl text-zerno-gold">
                    {pickL(h.subtitle, locale)}
                  </p>
                  <p className="mt-6 text-zerno-text-muted leading-relaxed">
                    {pickL(h.description, locale)}
                  </p>

                  <ul className="mt-8 space-y-5 border-t border-zerno-surface-light pt-6">
                    {h.highlights.map((item) => (
                      <li
                        key={pickL(item.title, locale)}
                        className="flex gap-4"
                      >
                        <ArrowRight className="w-4 h-4 text-zerno-gold mt-1.5 shrink-0" />
                        <div>
                          <p className="font-display text-lg text-zerno-text">
                            {pickL(item.title, locale)}
                          </p>
                          <p className="text-sm text-zerno-text-muted mt-1">
                            {pickL(item.description, locale)}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </AnimatedSection>
  );
}
