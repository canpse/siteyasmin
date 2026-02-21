import CommissionForm from "@/components/CommissionForm";
import CommissionStatusBadge from "@/components/CommissionStatusBadge";
import PricingTable from "@/components/PricingTable";

import {
  getCommissionContent,
  getLocalizedList,
  getLocalizedText,
  getSiteContent,
} from "@/lib/content";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

type CommissionsPageProps = {
  params: Promise<{ locale: string }>;
};

export default async function CommissionsPage({ params }: CommissionsPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const safeLocale = locale as Locale;
  const copy = getDictionary(safeLocale);

  const site = getSiteContent();
  const commissions = getCommissionContent();
  const canDo = getLocalizedList(commissions.canDo, safeLocale);
  const wontDo = getLocalizedList(commissions.wontDo, safeLocale);
  const process = getLocalizedList(commissions.process, safeLocale);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#1a2b2d]">
          {copy.commissions.title}
        </h1>
        <p className="text-[#59615c]">{copy.commissions.subtitle}</p>
        <CommissionStatusBadge locale={safeLocale} status={site.commissionStatus} />
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-[#1d302f]">{copy.commissions.pricing}</h2>
        <PricingTable locale={safeLocale} rows={commissions.pricing} />
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-[#d8cebf] bg-white p-5">
          <h2 className="text-xl font-bold text-[#1d302f]">{copy.commissions.whatIDo}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-[#414844]">
            {canDo.map((item, index) => (
              <li key={`${item}-${index}`}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="rounded-2xl border border-[#d8cebf] bg-white p-5">
          <h2 className="text-xl font-bold text-[#1d302f]">{copy.commissions.whatIWontDo}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-[#414844]">
            {wontDo.map((item, index) => (
              <li key={`${item}-${index}`}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="rounded-2xl border border-[#d8cebf] bg-white p-5">
        <h2 className="text-xl font-bold text-[#1d302f]">{copy.commissions.process}</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-[#414844]">
          {process.map((step, index) => (
            <li key={`${step}-${index}`}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="rounded-2xl border border-[#d8cebf] bg-white p-5">
        <h2 className="text-xl font-bold text-[#1d302f]">{copy.commissions.shop}</h2>
        <a
          className="mt-3 inline-flex rounded-xl bg-[#2a4b7a] px-4 py-2 font-semibold text-white transition hover:bg-[#213d64]"
          href={commissions.shop.kofiUrl}
          rel="noopener noreferrer"
          target="_blank"
        >
          Ko-fi
        </a>

        <h3 className="mt-5 text-lg font-semibold text-[#1f2b2d]">
          {copy.commissions.featuredProducts}
        </h3>
        <ul className="mt-2 space-y-2">
          {commissions.shop.featuredProducts.map((product) => (
            <li key={product.id}>
              <a
                className="text-[#1f6a63] underline-offset-4 hover:underline"
                href={product.url}
                rel="noopener noreferrer"
                target="_blank"
              >
                {getLocalizedText(product.name, safeLocale)}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-[#1d302f]">{copy.commissions.formTitle}</h2>
        <CommissionForm
          defaultPreferredContact={getLocalizedText(site.contact.preferredContact, safeLocale)}
          email={site.contact.email}
          footerNote={getLocalizedText(commissions.formTemplate.footerNote, safeLocale)}
          locale={safeLocale}
          subjectPrefix={getLocalizedText(commissions.formTemplate.subjectPrefix, safeLocale)}
        />
      </section>
    </div>
  );
}
