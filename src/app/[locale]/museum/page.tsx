import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import PageHero from "@/components/shared/PageHero";
import HallsGallery from "@/components/museum/HallsGallery";
import TicketForm from "@/components/museum/TicketForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "museum.meta" });
  return { title: t("title"), description: t("description") };
}

export default async function MuseumPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "museum" });

  return (
    <>
      <PageHero
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        lead={t("hero.lead")}
        image="https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=2400&q=80"
        meta={
          <div className="flex flex-wrap gap-4 text-sm text-zerno-text-muted">
            <span className="rounded-full border border-zerno-surface-light px-5 py-2">
              {t("info.hours")}
            </span>
            <span className="rounded-full border border-zerno-surface-light px-5 py-2">
              {t("info.closed")}
            </span>
            <span className="rounded-full border border-zerno-surface-light px-5 py-2">
              {t("info.duration")}
            </span>
          </div>
        }
      />
      <HallsGallery />
      <TicketForm />
    </>
  );
}
