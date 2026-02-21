import commissionsJson from "@/content/commissions.json";
import portfolioJson from "@/content/portfolio.json";
import siteJson from "@/content/site.json";
import socialsJson from "@/content/socials.json";
import {
  type CommissionStatus,
  isCommissionStatus,
  type Locale,
  type TagId,
} from "@/lib/i18n";

export type LocalizedText = Record<Locale, string>;

export type LocalizedList = Record<Locale, string[]>;

export type LocalizedProduct = {
  en: string;
  pt: string;
};

export type SiteContent = {
  brand: {
    name: string;
    tagline: LocalizedText;
  };
  hero: {
    intro: LocalizedText;
  };
  commissionStatus: CommissionStatus;
  about: {
    shortBio: LocalizedText;
    longBio: LocalizedText;
    tools: string[];
    loves: LocalizedList;
    faqUrl: string;
  };
  contact: {
    email: string;
    preferredContact: LocalizedText;
  };
};

export type SocialLink = {
  id: string;
  platform: string;
  handle: string;
  url: string;
  primary: boolean;
};

export type PortfolioItem = {
  slug: string;
  title: LocalizedText;
  year: number;
  tags: TagId[];
  image: string;
  width: number;
  height: number;
  alt_en: string;
  alt_pt: string;
  description: LocalizedText;
  originalUrl: string;
  featured: boolean;
};

export type PricingRow = {
  id: string;
  name: LocalizedText;
  basePrice: string;
  notes: LocalizedText;
};

export type CommissionContent = {
  pricing: PricingRow[];
  canDo: LocalizedList;
  wontDo: LocalizedList;
  process: LocalizedList;
  shop: {
    kofiUrl: string;
    featuredProducts: Array<{
      id: string;
      name: LocalizedProduct;
      url: string;
    }>;
  };
  formTemplate: {
    subjectPrefix: LocalizedText;
    footerNote: LocalizedText;
  };
};

const siteContent = siteJson as SiteContent;
const socials = socialsJson as SocialLink[];
const portfolio = portfolioJson as PortfolioItem[];
const commissions = commissionsJson as CommissionContent;

if (!isCommissionStatus(siteContent.commissionStatus)) {
  throw new Error("Invalid commissionStatus in /content/site.json");
}

export function getSiteContent(): SiteContent {
  return siteContent;
}

export function getSocialLinks(): SocialLink[] {
  return socials;
}

export function getPortfolioItems(): PortfolioItem[] {
  return portfolio;
}

export function getFeaturedPortfolioItems(limit = 6): PortfolioItem[] {
  return portfolio.filter((item) => item.featured).slice(0, limit);
}

export function getPortfolioBySlug(slug: string): PortfolioItem | undefined {
  return portfolio.find((item) => item.slug === slug);
}

export function getPortfolioByTag(tag: TagId | null): PortfolioItem[] {
  if (!tag) {
    return portfolio;
  }

  return portfolio.filter((item) => item.tags.includes(tag));
}

export function getLocalizedText(text: LocalizedText, locale: Locale): string {
  return text[locale] ?? text.pt ?? text.en;
}

export function getLocalizedList(list: LocalizedList, locale: Locale): string[] {
  return list[locale] ?? list.pt ?? list.en;
}

export function getCommissionContent(): CommissionContent {
  return commissions;
}
