"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Users, Sparkles, Utensils, Award } from "lucide-react";
import Container from "@/components/ui/Container";
import AnimatedSection from "@/components/shared/AnimatedSection";

const ICONS = [Users, Sparkles, Utensils, Award];

type Feature = { title: string; desc: string };

export default function Features() {
  const t = useTranslations("conference");
  const features = t.raw("features") as Feature[];

  return (
    <AnimatedSection className="py-24 md:py-36">
      <Container>
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-20 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden border border-zerno-surface-light">
              <Image
                src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1400&q=80"
                alt=""
                fill
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zerno-bg/50 to-transparent" />
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <ul className="grid sm:grid-cols-2 gap-6">
              {features.map((f, i) => {
                const Icon = ICONS[i] ?? Users;
                return (
                  <motion.li
                    key={f.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.6,
                      delay: i * 0.08,
                      ease: [0.25, 1, 0.5, 1],
                    }}
                    className="rounded-lg border border-zerno-surface-light p-7 hover:border-zerno-gold/40 transition-colors bg-zerno-surface/30"
                  >
                    <Icon className="w-7 h-7 text-zerno-gold" />
                    <h3 className="mt-5 font-display text-2xl text-zerno-text">
                      {f.title}
                    </h3>
                    <p className="mt-2 text-sm text-zerno-text-muted leading-relaxed">
                      {f.desc}
                    </p>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </div>
      </Container>
    </AnimatedSection>
  );
}
