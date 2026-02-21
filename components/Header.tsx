import { getDictionary, type Locale } from "@/lib/i18n";

import LanguageSwitcher from "@/components/LanguageSwitcher";
import LocaleLink from "@/components/LocaleLink";

type HeaderProps = {
  locale: Locale;
  brandName: string;
};

const navItems = [
  { href: "/", key: "home" },
  { href: "/portfolio", key: "portfolio" },
  { href: "/commissions", key: "commissions" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;

export default function Header({ locale, brandName }: HeaderProps) {
  const copy = getDictionary(locale);

  return (
    <header className="sticky top-0 z-30 border-b border-[#d8cebf] bg-[#f9f5ee]/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 md:px-6">
        <LocaleLink
          className="font-sans text-xl font-extrabold tracking-tight text-[#1a2b2d]"
          href="/"
          locale={locale}
        >
          {brandName}
        </LocaleLink>

        <nav aria-label="Main" className="flex flex-wrap items-center gap-3 text-sm">
          {navItems.map((item) => (
            <LocaleLink
              className="rounded-full px-3 py-2 font-medium text-[#2f312f] transition hover:bg-[#ece6db]"
              href={item.href}
              key={item.key}
              locale={locale}
            >
              {copy.nav[item.key]}
            </LocaleLink>
          ))}
        </nav>

        <LanguageSwitcher locale={locale} />
      </div>
    </header>
  );
}
