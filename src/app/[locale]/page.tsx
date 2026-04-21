import { setRequestLocale } from "next-intl/server";
import HeroSlider from "@/components/home/HeroSlider";
import AboutSection from "@/components/home/AboutSection";
import DirectionsGrid from "@/components/home/DirectionsGrid";
import EventsPreview from "@/components/home/EventsPreview";
import ReviewsCarousel from "@/components/home/ReviewsCarousel";
import ContactSection from "@/components/home/ContactSection";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <HeroSlider />
      <AboutSection />
      <DirectionsGrid />
      <EventsPreview />
      <ReviewsCarousel />
      <ContactSection />
    </>
  );
}
