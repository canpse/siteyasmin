import type { ReactNode } from "react";
import { notFound } from "next/navigation";

import Footer from "@/components/Footer";
import Header from "@/components/Header";

import { getSiteContent, getSocialLinks } from "@/lib/content";
import {
  isLocale,
  localeHtmlLang,
  locales,
  type Locale,
} from "@/lib/i18n";

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const safeLocale = locale as Locale;
  const site = getSiteContent();
  const socials = getSocialLinks();

  return (
    <div className="min-h-screen bg-[#f9f5ee] text-[#202422]" lang={localeHtmlLang[safeLocale]}>
      <Header brandName={site.brand.name} locale={safeLocale} />
      <main className="mx-auto w-full max-w-6xl px-4 py-8 md:px-6 md:py-10">
        {children}
      </main>
      <Footer brandName={site.brand.name} locale={safeLocale} socials={socials} />
    </div>
  );
}
