import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer, { FloatingContact } from "@/components/Footer";
import { CurrencyProvider } from "@/components/CurrencyProvider";
import { JsonLd, organizationJsonLd } from "@/components/JsonLd";
import { SITE_URL, LOCALES, type Locale } from "@/lib/constants";

export const instant = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isVi = locale === "vi";
  return {
    title: isVi
      ? "TMP Travel — Khám phá Việt Nam, đặt hành trình của bạn"
      : "TMP Travel — Explore Vietnam, Book Your Journey",
    description: isVi
      ? "Đặt tour, đưa đón sân bay và xe riêng có tài xế tại Việt Nam. Tour Jeep Mũi Né, Địa đạo Củ Chi, Miền Tây và hơn nữa — TMP Travel."
      : "Book Vietnam tours, airport transfers and private cars with a driver. Mui Ne Jeep Tour, Cu Chi Tunnels, Mekong Delta and more — TMP Travel.",
    alternates: {
      canonical: `${SITE_URL}/${locale}`,
      languages: { en: `${SITE_URL}/en`, vi: `${SITE_URL}/vi` },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!LOCALES.includes(locale as Locale)) notFound();
  const loc = locale as Locale;
  return (
    <CurrencyProvider>
      <JsonLd data={organizationJsonLd(SITE_URL)} />
      <Header locale={loc} />
      <main className="flex-1">{children}</main>
      <Footer locale={loc} />
      <FloatingContact locale={loc} />
    </CurrencyProvider>
  );
}
