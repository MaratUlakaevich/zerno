"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { heroSlides } from "@/data/hero";
import { ChevronDown, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

type Slide = {
  eyebrow: string;
  title: string;
  subtitle: string;
  cta: string;
};

export default function HeroSlider() {
  const t = useTranslations("home.hero");
  const tc = useTranslations("common");
  const slides = t.raw("slides") as Slide[];

  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-black text-zerno-text">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={1200}
        autoplay={{ delay: 6500, disableOnInteraction: false }}
        loop
        pagination={{
          clickable: true,
          bulletClass:
            "swiper-pagination-bullet !bg-zerno-text/40 !opacity-100 !w-8 !h-0.5 !rounded-none transition-all",
          bulletActiveClass:
            "swiper-pagination-bullet-active !bg-zerno-gold !w-14",
        }}
        className="h-full w-full"
      >
        {heroSlides.map((s, i) => {
          const text = slides[i] ?? slides[0];
          return (
            <SwiperSlide key={s.id} className="relative">
              <div className="absolute inset-0">
                <Image
                  src={s.image}
                  alt=""
                  fill
                  priority={i === 0}
                  sizes="100vw"
                  className="object-cover ken-burns"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/35 to-zerno-bg" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
              </div>

              <div className="relative h-full flex items-center">
                <div className="mx-auto w-full max-w-[1400px] px-5 lg:px-10 pt-24">
                  <motion.div
                    key={i + (text?.title ?? "")}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease: [0.25, 1, 0.5, 1] }}
                    className="max-w-2xl lg:max-w-3xl"
                  >
                    <p className="text-zerno-gold tracking-[0.3em] uppercase text-xs md:text-sm">
                      {text.eyebrow}
                    </p>
                    <h1 className="mt-6 font-display text-5xl md:text-7xl lg:text-[92px] leading-[0.98] whitespace-pre-line text-balance">
                      {text.title}
                    </h1>
                    <p className="mt-6 md:mt-8 font-accent text-xl md:text-2xl text-zerno-text/85 max-w-xl leading-relaxed">
                      {text.subtitle}
                    </p>
                    <div className="mt-10 flex flex-wrap items-center gap-4">
                      <Link
                        href={s.href}
                        className="group inline-flex items-center gap-3 rounded-full bg-zerno-gold text-zerno-bg px-7 py-4 text-sm font-medium tracking-wide transition-all hover:bg-zerno-gold-light shadow-[0_12px_30px_-8px_rgba(200,169,110,0.6)]"
                      >
                        {text.cta}
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                      <Link
                        href="/contacts"
                        className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-zerno-text/80 hover:text-zerno-gold transition-colors border-b border-zerno-text/30 hover:border-zerno-gold pb-1"
                      >
                        {tc("more")}
                      </Link>
                    </div>
                  </motion.div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      {/* Scroll hint */}
      <div className="pointer-events-none absolute bottom-6 inset-x-0 flex flex-col items-center text-zerno-text-muted z-10">
        <span className="text-[10px] tracking-[0.4em] uppercase">scroll</span>
        <ChevronDown className="w-4 h-4 mt-1 animate-bounce" />
      </div>
    </section>
  );
}
