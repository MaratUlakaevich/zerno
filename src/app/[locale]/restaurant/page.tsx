import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import PageHero from "@/components/shared/PageHero";
import MenuSection from "@/components/restaurant/MenuSection";
import ReservationForm from "@/components/restaurant/ReservationForm";
import DeliveryForm from "@/components/restaurant/DeliveryForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "restaurant.meta" });
  return { title: t("title"), description: t("description") };
}

export default async function RestaurantPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "restaurant.hero" });

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        lead={t("lead")}
        image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2400&q=80"
      />
      <MenuSection />
      <ReservationForm />
      <DeliveryForm />
    </>
  );
}
