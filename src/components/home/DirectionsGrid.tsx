"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import AnimatedSection from "@/components/shared/AnimatedSection";

type Direction = { key: string; title: string; desc: string; cta: string };

const META: Record<
  string,
  { href: string; image: string; overlay: string }
> = {
  museum: {
    href: "/museum",
    image:
      "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1400&q=80",
    overlay: "from-zerno-bg/10 to-zerno-bg/90",
  },
  restaurant: {
    href: "/restaurant",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=80",
    overlay: "from-zerno-bg/10 to-zerno-bg/90",
  },
  workshops: {
    href: "/workshops",
    image:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1400&q=80",
    overlay: "from-zerno-bg/10 to-zerno-bg/90",
  },
  conference: {
    href: "/conference",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1400&q=80",
    overlay: "from-zerno-bg/10 to-zerno-bg/90",
  },
};

export default function DirectionsGrid() {
  const t = useTranslations("home.directions");
  const items = t.raw("items") as Direction[];

  return (
    <AnimatedSection className="relative py-24 md:py-36 border-t border-zerno-surface-light">
      <Container>
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          align="center"
          className="mx-auto"
        />

        <div className="mt-16 grid gap-5 md:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => {
            const meta = META[item.key];
            if (!meta) return null;
            return (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.08,
                  ease: [0.25, 1, 0.5, 1],
                }}
              >
                <Link
                  href={meta.href}
                  className="group relative block h-[420px] md:h-[480px] lg:h-[560px] overflow-hidden rounded-lg border border-zerno-surface-light"
                >
                  <Image
                    src={meta.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.06]"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-b ${meta.overlay} transition-opacity duration-500`}
                  />
                  <div className="absolute inset-0 bg-zerno-bg/0 group-hover:bg-zerno-bg/20 transition-colors duration-500" />

                  <div className="absolute inset-0 p-7 flex flex-col justify-end">
                    <span className="absolute top-6 left-7 text-[10px] tracking-[0.3em] uppercase text-zerno-gold/80">
                      0{i + 1}
                    </span>

                    <h3 className="font-display text-3xl md:text-4xl text-zerno-text group-hover:text-zerno-gold transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-zerno-text-muted text-sm leading-relaxed">
                      {item.desc}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm tracking-wider uppercase text-zerno-gold">
                      {item.cta}
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </AnimatedSection>
  );
}
