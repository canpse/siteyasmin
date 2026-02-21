import CommissionForm from "@/components/CommissionForm";

import {
  getCommissionContent,
  getLocalizedText,
  getSiteContent,
  getSocialLinks,
} from "@/lib/content";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

type ContactPageProps = {
  params: Promise<{ locale: string }>;
};

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const safeLocale = locale as Locale;
  const copy = getDictionary(safeLocale);
  const site = getSiteContent();
  const socials = getSocialLinks();
  const commissions = getCommissionContent();

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#1a2b2d]">
          {copy.contact.title}
        </h1>
        <p className="text-[#59615c]">{copy.contact.subtitle}</p>
      </header>

      <section className="rounded-2xl border border-[#d8cebf] bg-white p-5">
        <h2 className="text-xl font-bold text-[#1d302f]">{copy.contact.socials}</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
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

        <p className="mt-5 text-sm text-[#4a514c]">
          {copy.contact.preferredContact}: {getLocalizedText(site.contact.preferredContact, safeLocale)}
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-[#1d302f]">{copy.contact.commissionCta}</h2>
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
