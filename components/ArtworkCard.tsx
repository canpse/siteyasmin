import Image from "next/image";

import type { PortfolioItem } from "@/lib/content";
import { getLocalizedText } from "@/lib/content";
import { getDictionary, tagLabels, type Locale } from "@/lib/i18n";

import LocaleLink from "@/components/LocaleLink";

type ArtworkCardProps = {
  locale: Locale;
  artwork: PortfolioItem;
};

export default function ArtworkCard({ locale, artwork }: ArtworkCardProps) {
  const copy = getDictionary(locale);

  return (
    <article className="overflow-hidden rounded-2xl border border-[#d8cebf] bg-white shadow-sm">
      <LocaleLink href={`/portfolio/${artwork.slug}`} locale={locale}>
        <div className="relative aspect-[4/3] overflow-hidden bg-[#ece7de]">
          <Image
            alt={locale === "pt" ? artwork.alt_pt : artwork.alt_en}
            className="h-full w-full object-cover transition duration-300 hover:scale-[1.02]"
            height={artwork.height}
            src={artwork.image}
            width={artwork.width}
          />
        </div>
      </LocaleLink>

      <div className="space-y-3 p-4">
        <LocaleLink
          className="text-lg font-bold text-[#1a2b2d] underline-offset-4 hover:underline"
          href={`/portfolio/${artwork.slug}`}
          locale={locale}
        >
          {getLocalizedText(artwork.title, locale)}
        </LocaleLink>

        <p className="text-sm text-[#4e524f]">
          {copy.portfolio.year}: {artwork.year}
        </p>

        <ul className="flex flex-wrap gap-2">
          {artwork.tags.map((tag) => (
            <li
              className="rounded-full border border-[#d8cebf] bg-[#f9f5ee] px-2.5 py-1 text-xs text-[#343734]"
              key={tag}
            >
              {tagLabels[locale][tag]}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
