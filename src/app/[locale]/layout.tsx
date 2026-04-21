import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { inter, playfair, cormorant } from "@/app/fonts";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import GrainOverlay from "@/components/shared/GrainOverlay";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: {
    default: "Зерно — креативное пространство",
    template: "%s | Зерно",
  },
  description:
    "Музей, ресторан, мастер-классы и конференц-зал в самом сердце Челябинска.",
  icons: { icon: "/favicon.ico" },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${playfair.variable} ${cormorant.variable}`}
    >
      <body className="min-h-screen bg-zerno-bg text-zerno-text antialiased">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Header />
          <main className="relative">{children}</main>
          <Footer />
          <GrainOverlay />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
