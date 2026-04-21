"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import AnimatedSection from "@/components/shared/AnimatedSection";

type Stat = { value: string; label: string };

export default function AboutSection() {
  const t = useTranslations("home.about");
  const stats = t.raw("stats") as Stat[];

  return (
    <AnimatedSection className="relative py-24 md:py-36">
      <Container>
        <div className="grid gap-16 lg:gap-24 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative aspect-[4/5] w-full max-w-lg mx-auto lg:mx-0">
              <div className="absolute -inset-4 md:-inset-6 border border-zerno-gold/30 rounded-lg pointer-events-none" />
              <Image
                src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80"
                alt=""
                fill
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover rounded-lg"
              />
              <div className="absolute -bottom-5 -right-5 md:-bottom-8 md:-right-8 bg-zerno-bg border border-zerno-gold/40 rounded-lg px-6 py-5 max-w-[240px] shadow-xl shadow-black/50">
                <p className="font-accent italic text-zerno-gold text-lg leading-snug">
                  «Каждое зерно помнит больше,<br />чем иной из нас.»
                </p>
                <p className="mt-3 text-xs tracking-[0.25em] uppercase text-zerno-text-muted">
                  — из аудиогида
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <SectionHeading
              eyebrow={t("eyebrow")}
              title={t("title")}
              lead={t("lead")}
            />
            <div className="mt-8 space-y-5 text-zerno-text-muted leading-relaxed">
              <p>{t("p1")}</p>
              <p>{t("p2")}</p>
            </div>

            <ul className="mt-12 grid grid-cols-2 gap-6 border-t border-zerno-surface-light pt-8">
              {stats.map((s, i) => (
                <motion.li
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.1,
                    ease: [0.25, 1, 0.5, 1],
                  }}
                >
                  <span className="block font-display text-4xl md:text-5xl text-gold-gradient">
                    {s.value}
                  </span>
                  <span className="mt-2 block text-sm text-zerno-text-muted">
                    {s.label}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </AnimatedSection>
  );
}
