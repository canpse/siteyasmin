"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import {
  getDictionary,
  locales,
  switchLocaleInPath,
  type Locale,
} from "@/lib/i18n";

type LanguageSwitcherProps = {
  locale: Locale;
};

export default function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const labels = getDictionary(locale);

  return (
    <div
      aria-label={labels.nav.languageSwitcher}
      className="inline-flex items-center gap-1 rounded-full border border-[#cfc6b8] bg-white p-1"
      role="group"
    >
      {locales.map((option) => {
        const isActive = option === locale;
        const href = switchLocaleInPath(pathname || `/${locale}`, option);

        return (
          <Link
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide transition",
              isActive
                ? "bg-[#1f6a63] text-white"
                : "text-[#2f312f] hover:bg-[#ece6db]"
            )}
            href={href}
            key={option}
          >
            {option}
          </Link>
        );
      })}
    </div>
  );
}
