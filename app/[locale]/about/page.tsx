import {
  getLocalizedList,
  getLocalizedText,
  getSiteContent,
} from "@/lib/content";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

type AboutPageProps = {
  params: Promise<{ locale: string }>;
};

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const safeLocale = locale as Locale;
  const copy = getDictionary(safeLocale);
  const site = getSiteContent();

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#1a2b2d]">
          {copy.about.title}
        </h1>
        <p className="max-w-3xl text-[#3e4540]">
          {getLocalizedText(site.about.shortBio, safeLocale)}
        </p>
        <p className="max-w-3xl text-[#4f5752]">
          {getLocalizedText(site.about.longBio, safeLocale)}
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-[#d8cebf] bg-white p-5">
          <h2 className="text-xl font-bold text-[#1d302f]">{copy.about.tools}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-[#414844]">
            {site.about.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </article>

        <article className="rounded-2xl border border-[#d8cebf] bg-white p-5">
          <h2 className="text-xl font-bold text-[#1d302f]">{copy.about.loveDrawing}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-[#414844]">
            {getLocalizedList(site.about.loves, safeLocale).map((item, index) => (
              <li key={`${item}-${index}`}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="rounded-2xl border border-[#d8cebf] bg-white p-5">
        <h2 className="text-xl font-bold text-[#1d302f]">{copy.about.faq}</h2>
        <a
          className="mt-3 inline-flex rounded-xl border border-[#cfc6b8] px-4 py-2 font-semibold text-[#2f3431] transition hover:bg-[#ece6db]"
          href={site.about.faqUrl}
          rel="noopener noreferrer"
          target="_blank"
        >
          FAQ
        </a>
      </section>
    </div>
  );
}
