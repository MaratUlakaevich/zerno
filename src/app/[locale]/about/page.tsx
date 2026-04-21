import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import PageHero from "@/components/shared/PageHero";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { Wheat } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about.meta" });
  return { title: t("title"), description: t("description") };
}

const team = [
  {
    name: { ru: "Андрей Коротков", en: "Andrey Korotkov", zh: "安德烈·科罗特科夫" },
    role: { ru: "Шеф-повар", en: "Head chef", zh: "主厨" },
    photo:
      "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=600&h=750&q=80",
  },
  {
    name: { ru: "Анна Лапина", en: "Anna Lapina", zh: "安娜·拉皮娜" },
    role: { ru: "Шеф-пекарь", en: "Head baker", zh: "主烘焙师" },
    photo:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&h=750&q=80",
  },
  {
    name: { ru: "Игорь Поздеев", en: "Igor Pozdeev", zh: "伊戈尔·波兹杰耶夫" },
    role: { ru: "Куратор мастерских", en: "Workshops curator", zh: "工作坊策展人" },
    photo:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&h=750&q=80",
  },
  {
    name: { ru: "Мария Орехова", en: "Maria Orekhova", zh: "玛丽亚·奥列霍娃" },
    role: { ru: "Арт-директор", en: "Art director", zh: "艺术总监" },
    photo:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=600&h=750&q=80",
  },
];

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "about" });

  type Value = { title: string; desc: string };
  const values = t.raw("values") as Value[];

  return (
    <>
      <PageHero
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        lead={t("hero.lead")}
        image="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=2400&q=80"
      />

      {/* Mission */}
      <AnimatedSection className="py-24 md:py-36">
        <Container size="narrow">
          <div className="grid lg:grid-cols-12 gap-14 items-center">
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-44 h-44 rounded-full border border-zerno-gold/40 flex items-center justify-center">
                <Wheat className="w-16 h-16 text-zerno-gold" />
              </div>
            </div>
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow={t("hero.eyebrow")}
                title={t("mission.title")}
              />
              <p className="mt-8 font-accent text-xl md:text-2xl text-zerno-text-muted leading-relaxed">
                {t("mission.text")}
              </p>
            </div>
          </div>
        </Container>
      </AnimatedSection>

      {/* Values */}
      <AnimatedSection className="py-24 md:py-32 bg-zerno-surface/40 border-y border-zerno-surface-light">
        <Container>
          <ul className="grid md:grid-cols-3 gap-6 md:gap-8">
            {values.map((v, i) => (
              <li
                key={v.title}
                className="rounded-lg border border-zerno-surface-light p-8 hover:border-zerno-gold/40 transition-colors"
              >
                <span className="font-display text-5xl text-zerno-gold/40">
                  0{i + 1}
                </span>
                <h3 className="mt-4 font-display text-2xl text-zerno-text">
                  {v.title}
                </h3>
                <p className="mt-3 text-zerno-text-muted leading-relaxed">
                  {v.desc}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </AnimatedSection>

      {/* Team */}
      <AnimatedSection className="py-24 md:py-36">
        <Container>
          <SectionHeading
            eyebrow={t("hero.eyebrow")}
            title={t("team")}
            align="center"
            className="mx-auto"
          />
          <ul className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {team.map((m) => (
              <li key={m.name.ru} className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-zerno-surface-light">
                  <Image
                    src={m.photo}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-[1000ms] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zerno-bg/60 to-transparent" />
                </div>
                <h3 className="mt-5 font-display text-xl text-zerno-text">
                  {(m.name as Record<string, string>)[locale] ?? m.name.ru}
                </h3>
                <p className="text-sm text-zerno-text-muted">
                  {(m.role as Record<string, string>)[locale] ?? m.role.ru}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </AnimatedSection>
    </>
  );
}
