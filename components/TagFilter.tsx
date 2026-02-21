import { getDictionary, tagIds, tagLabels, type Locale, type TagId } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import LocaleLink from "@/components/LocaleLink";

type TagFilterProps = {
  locale: Locale;
  activeTag: TagId | null;
};

export default function TagFilter({ locale, activeTag }: TagFilterProps) {
  const copy = getDictionary(locale);

  return (
    <div className="flex flex-wrap gap-2">
      <LocaleLink
        className={cn(
          "rounded-full border px-3 py-1.5 text-sm font-semibold transition",
          !activeTag
            ? "border-[#1f6a63] bg-[#1f6a63] text-white"
            : "border-[#cfc6b8] bg-white text-[#2f312f] hover:bg-[#ece6db]"
        )}
        href="/portfolio"
        locale={locale}
      >
        {copy.portfolio.all}
      </LocaleLink>

      {tagIds.map((tag) => (
        <LocaleLink
          className={cn(
            "rounded-full border px-3 py-1.5 text-sm font-semibold transition",
            activeTag === tag
              ? "border-[#1f6a63] bg-[#1f6a63] text-white"
              : "border-[#cfc6b8] bg-white text-[#2f312f] hover:bg-[#ece6db]"
          )}
          href={`/portfolio?tag=${tag}`}
          key={tag}
          locale={locale}
        >
          {tagLabels[locale][tag]}
        </LocaleLink>
      ))}
    </div>
  );
}
