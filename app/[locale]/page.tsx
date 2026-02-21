import ArtworkCard from "@/components/ArtworkCard";
import CommissionStatusBadge from "@/components/CommissionStatusBadge";
import LocaleLink from "@/components/LocaleLink";

import {
  getCommissionContent,
  getFeaturedPortfolioItems,
  getLocalizedText,
  getSiteContent,
  getSocialLinks,
} from "@/lib/content";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const safeLocale = locale as Locale;
  const copy = getDictionary(safeLocale);
  const site = getSiteContent();
  const commissions = getCommissionContent();
  const featured = getFeaturedPortfolioItems(6);
  const socials = getSocialLinks();

  return (
    <div className="space-y-10">
      <section className="grid gap-6 rounded-3xl border border-[#d8cebf] bg-white p-6 md:grid-cols-[1.4fr_1fr] md:p-8">
        <div className="space-y-4">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#1a2b2d] md:text-5xl">
            {site.brand.name}
          </h1>
          <p className="max-w-2xl text-lg text-[#3e433f]">
            {getLocalizedText(site.brand.tagline, safeLocale)}
          </p>
          <p className="max-w-2xl text-[#58605b]">
            {getLocalizedText(site.hero.intro, safeLocale)}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <LocaleLink
              className="rounded-xl bg-[#1f6a63] px-4 py-2 font-semibold text-white transition hover:bg-[#18554f]"
              href="/portfolio"
              locale={safeLocale}
            >
              {copy.common.viewPortfolio}
            </LocaleLink>
            <LocaleLink
              className="rounded-xl border border-[#cfc6b8] bg-white px-4 py-2 font-semibold text-[#2e3230] transition hover:bg-[#ece6db]"
              href="/commissions"
              locale={safeLocale}
            >
              {copy.common.commissionMe}
            </LocaleLink>
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-[#e0d6c8] bg-[#f7f2ea] p-5">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#49514c]">
            Commission Status
          </p>
          <CommissionStatusBadge locale={safeLocale} status={site.commissionStatus} />
          <p className="text-sm text-[#5a625d]">{copy.home.miniShopDescription}</p>
          <a
            className="inline-flex rounded-xl bg-[#2a4b7a] px-4 py-2 font-semibold text-white transition hover:bg-[#213d64]"
            href={commissions.shop.kofiUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            {copy.common.shopOnKofi}
          </a>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-3">
          <h2 className="text-2xl font-bold text-[#1d302f]">{copy.home.featuredWorks}</h2>
          <LocaleLink
            className="text-sm font-semibold text-[#1f6a63] underline-offset-4 hover:underline"
            href="/portfolio"
            locale={safeLocale}
          >
            {copy.common.viewPortfolio}
          </LocaleLink>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((item) => (
            <ArtworkCard artwork={item} key={item.slug} locale={safeLocale} />
          ))}
        </div>
      </section>

      <section className="grid gap-4 rounded-3xl border border-[#d8cebf] bg-white p-6 md:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="text-xl font-bold text-[#1d302f]">{copy.home.followMe}</h2>
          <p className="mt-2 text-sm text-[#59615c]">
            Instagram is the primary channel for updates and new artwork posts.
          </p>
        </div>

        <ul className="flex flex-wrap items-center gap-2">
          {socials.map((social) => (
            <li key={social.id}>
              <a
                className="inline-flex rounded-full border border-[#cfc6b8] px-3 py-1.5 text-sm font-medium text-[#2f3431] transition hover:bg-[#ece6db]"
                href={social.url}
                rel="noopener noreferrer"
                target="_blank"
              >
                {social.platform}: {social.handle}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
