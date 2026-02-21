import type { SocialLink } from "@/lib/content";
import { getDictionary, type Locale } from "@/lib/i18n";

type FooterProps = {
  locale: Locale;
  socials: SocialLink[];
  brandName: string;
};

export default function Footer({ locale, socials, brandName }: FooterProps) {
  const copy = getDictionary(locale);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#d8cebf] bg-[#efe8dd]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-6 md:flex-row md:items-center md:justify-between md:px-6">
        <p className="text-sm text-[#3d413e]">
          {year} {brandName}. {copy.footer.rightsReserved}.
        </p>

        <ul className="flex flex-wrap items-center gap-3">
          {socials.map((social) => (
            <li key={social.id}>
              <a
                className="rounded-full bg-white px-3 py-1 text-sm font-medium text-[#1f6a63] transition hover:bg-[#dfeee8]"
                href={social.url}
                rel="noopener noreferrer"
                target="_blank"
              >
                {social.platform}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
