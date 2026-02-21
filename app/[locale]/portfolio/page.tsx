import ArtworkCard from "@/components/ArtworkCard";
import TagFilter from "@/components/TagFilter";

import { getPortfolioByTag } from "@/lib/content";
import {
  getDictionary,
  isLocale,
  isTagId,
  type Locale,
  type TagId,
} from "@/lib/i18n";
import { notFound } from "next/navigation";

type PortfolioPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ tag?: string | string[] }>;
};

export default async function PortfolioPage({
  params,
  searchParams,
}: PortfolioPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const safeLocale = locale as Locale;
  const copy = getDictionary(safeLocale);

  const { tag } = await searchParams;
  const tagValue = Array.isArray(tag) ? tag[0] : tag;
  const activeTag: TagId | null = tagValue && isTagId(tagValue) ? tagValue : null;

  const items = getPortfolioByTag(activeTag);

  return (
    <div className="space-y-6">
      <section className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#1a2b2d]">
          {copy.portfolio.title}
        </h1>
        <p className="text-[#59615c]">{copy.portfolio.subtitle}</p>
      </section>

      <TagFilter activeTag={activeTag} locale={safeLocale} />

      {items.length === 0 ? (
        <p className="rounded-2xl border border-[#d8cebf] bg-white p-6 text-[#4f544f]">
          {copy.portfolio.empty}
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <ArtworkCard artwork={item} key={item.slug} locale={safeLocale} />
          ))}
        </div>
      )}
    </div>
  );
}
