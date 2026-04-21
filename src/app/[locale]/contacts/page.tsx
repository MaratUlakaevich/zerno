import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import Container from "@/components/ui/Container";
import AnimatedSection from "@/components/shared/AnimatedSection";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contacts.meta" });
  return { title: t("title"), description: t("description") };
}

export default async function ContactsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "contacts" });
  const tf = await getTranslations({ locale, namespace: "footer" });

  const items = [
    {
      Icon: MapPin,
      label: t("addressLabel"),
      value: tf("address"),
    },
    {
      Icon: Clock,
      label: t("hoursLabel"),
      value: tf("hours"),
    },
    {
      Icon: Phone,
      label: t("phoneLabel"),
      value: "+7 (351) 200-00-00",
    },
    {
      Icon: Mail,
      label: t("emailLabel"),
      value: "hello@zerno-space.ru",
    },
  ];

  return (
    <>
      <PageHero
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        lead={t("hero.lead")}
        image="https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=2400&q=80"
      />

      <AnimatedSection className="py-24 md:py-32">
        <Container>
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20">
            <ul className="space-y-7">
              {items.map(({ Icon, label, value }) => (
                <li key={label} className="flex gap-5 border-b border-zerno-surface-light pb-7 last:border-0">
                  <span className="w-12 h-12 shrink-0 rounded-full border border-zerno-gold/40 flex items-center justify-center text-zerno-gold">
                    <Icon className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs tracking-[0.3em] uppercase text-zerno-text-muted">
                      {label}
                    </p>
                    <p className="mt-2 font-display text-2xl text-zerno-text">
                      {value}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="relative aspect-[4/5] lg:aspect-auto rounded-lg overflow-hidden border border-zerno-surface-light">
              <Image
                src="https://images.unsplash.com/photo-1502209524164-acea936639a2?auto=format&fit=crop&w=1400&q=80"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-zerno-bg/30" />
              <div className="absolute inset-0 grid place-items-center">
                <div className="text-center bg-zerno-bg/80 backdrop-blur-md border border-zerno-gold/30 rounded-lg px-8 py-7">
                  <MapPin className="w-7 h-7 text-zerno-gold mx-auto" />
                  <p className="mt-3 font-display text-xl text-zerno-text">
                    {tf("address")}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.3em] text-zerno-text-muted">
                    Челябинск · Урал · Россия
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 grid md:grid-cols-2 gap-6 border-t border-zerno-surface-light pt-12">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-zerno-gold mb-3">
                {t("getThere")}
              </p>
              <p className="text-zerno-text-muted leading-relaxed">
                {t("byCar")}
              </p>
            </div>
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-zerno-gold mb-3">
                &nbsp;
              </p>
              <p className="text-zerno-text-muted leading-relaxed">
                {t("byPublic")}
              </p>
            </div>
          </div>
        </Container>
      </AnimatedSection>
    </>
  );
}
