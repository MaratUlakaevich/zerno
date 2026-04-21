"use client";

import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { Star, Quote, ArrowLeft, ArrowRight } from "lucide-react";
import { useRef } from "react";
import type { Swiper as SwiperType } from "swiper";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { reviews } from "@/data/reviews";
import { pickL } from "@/data/i18n";

import "swiper/css";

export default function ReviewsCarousel() {
  const t = useTranslations("home.reviews");
  const locale = useLocale();
  const ref = useRef<SwiperType | null>(null);

  return (
    <AnimatedSection className="relative py-24 md:py-36">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => ref.current?.slidePrev()}
              aria-label="prev"
              className="w-11 h-11 rounded-full border border-zerno-surface-light text-zerno-text-muted hover:text-zerno-gold hover:border-zerno-gold/60 transition-colors flex items-center justify-center"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => ref.current?.slideNext()}
              aria-label="next"
              className="w-11 h-11 rounded-full border border-zerno-surface-light text-zerno-text-muted hover:text-zerno-gold hover:border-zerno-gold/60 transition-colors flex items-center justify-center"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-14">
          <Swiper
            modules={[Autoplay, Navigation]}
            onSwiper={(s) => (ref.current = s)}
            autoplay={{ delay: 7000, disableOnInteraction: false }}
            spaceBetween={24}
            slidesPerView={1}
            loop
            breakpoints={{
              768: { slidesPerView: 2 },
              1280: { slidesPerView: 3 },
            }}
          >
            {reviews.map((r) => (
              <SwiperSlide key={r.id} className="!h-auto">
                <article className="relative h-full flex flex-col bg-zerno-surface/60 border border-zerno-surface-light rounded-lg p-7 md:p-8 hover:border-zerno-gold/40 transition-colors">
                  <Quote className="w-8 h-8 text-zerno-gold/40" />
                  <p className="mt-5 font-accent text-lg md:text-xl leading-relaxed text-zerno-text flex-1">
                    {pickL(r.text, locale)}
                  </p>

                  <div className="mt-8 pt-6 border-t border-zerno-surface-light flex items-center gap-4">
                    <Image
                      src={r.avatar}
                      alt=""
                      width={52}
                      height={52}
                      className="rounded-full object-cover w-13 h-13 border border-zerno-gold/40"
                    />
                    <div className="flex-1">
                      <p className="font-display text-lg text-zerno-text">
                        {pickL(r.name, locale)}
                      </p>
                      <p className="text-xs text-zerno-text-muted uppercase tracking-wider">
                        {pickL(r.role, locale)}
                      </p>
                    </div>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={
                            i < r.rating
                              ? "w-3.5 h-3.5 fill-zerno-gold text-zerno-gold"
                              : "w-3.5 h-3.5 text-zerno-surface-light"
                          }
                        />
                      ))}
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
    </AnimatedSection>
  );
}
