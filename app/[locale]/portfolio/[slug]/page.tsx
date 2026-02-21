import Image from "next/image";
import { notFound } from "next/navigation";

import LocaleLink from "@/components/LocaleLink";

import { getLocalizedText, getPortfolioBySlug } from "@/lib/content";
import { getDictionary, isLocale, tagLabels, type Locale } from "@/lib/i18n";

type PortfolioDetailPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export default async function PortfolioDetailPage({
  params,
}: PortfolioDetailPageProps) {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const safeLocale = locale as Locale;
  const copy = getDictionary(safeLocale);
  const item = getPortfolioBySlug(slug);

  if (!item) {
    notFound();
  }

  return (
    <article className="space-y-6">
      <LocaleLink
        className="inline-flex rounded-full border border-[#cfc6b8] bg-white px-3 py-1.5 text-sm font-semibold text-[#2f3431] transition hover:bg-[#ece6db]"
        href="/portfolio"
        locale={safeLocale}
      >
        {copy.portfolio.title}
      </LocaleLink>

      <header className="space-y-3">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#1a2b2d] md:text-4xl">
          {getLocalizedText(item.title, safeLocale)}
        </h1>
        <p className="text-[#59615c]">
          {copy.portfolio.year}: {item.year}
        </p>
        <ul className="flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <li
              className="rounded-full border border-[#d8cebf] bg-[#f9f5ee] px-2.5 py-1 text-xs text-[#343734]"
              key={tag}
            >
              {tagLabels[safeLocale][tag]}
            </li>
          ))}
        </ul>
      </header>

      <div className="overflow-hidden rounded-3xl border border-[#d8cebf] bg-white">
        <div className="relative aspect-[4/3]">
          <Image
            alt={safeLocale === "pt" ? item.alt_pt : item.alt_en}
            className="h-full w-full object-cover"
            height={item.height}
            priority
            src={item.image}
            width={item.width}
          />
        </div>
      </div>

      <p className="max-w-3xl text-[#404742]">
        {getLocalizedText(item.description, safeLocale)}
      </p>

      <a
        className="inline-flex rounded-xl bg-[#1f6a63] px-4 py-2 font-semibold text-white transition hover:bg-[#18554f]"
        href={item.originalUrl}
        rel="noopener noreferrer"
        target="_blank"
      >
        {copy.portfolio.originalPost}
      </a>
    </article>
  );
}
