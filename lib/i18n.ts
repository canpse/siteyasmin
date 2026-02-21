export const locales = ["en", "pt"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "pt";

export const localeHtmlLang: Record<Locale, string> = {
  en: "en",
  pt: "pt-BR",
};

export const tagIds = [
  "warrior-cats",
  "ginga",
  "other-animals",
  "sketch",
  "finished",
] as const;

export type TagId = (typeof tagIds)[number];

export const commissionStatuses = ["open", "closed", "waitlist"] as const;

export type CommissionStatus = (typeof commissionStatuses)[number];

export const tagLabels: Record<Locale, Record<TagId, string>> = {
  en: {
    "warrior-cats": "Warrior Cats",
    ginga: "Ginga",
    "other-animals": "Other Animals",
    sketch: "Sketch",
    finished: "Finished",
  },
  pt: {
    "warrior-cats": "Warrior Cats",
    ginga: "Ginga",
    "other-animals": "Outros Animais",
    sketch: "Rascunho",
    finished: "Finalizado",
  },
};

type Dictionary = {
  nav: {
    home: string;
    portfolio: string;
    commissions: string;
    about: string;
    contact: string;
    languageSwitcher: string;
  };
  common: {
    viewPortfolio: string;
    commissionMe: string;
    shopOnKofi: string;
    copy: string;
    copied: string;
    openMailDraft: string;
  };
  home: {
    featuredWorks: string;
    followMe: string;
    miniShopTitle: string;
    miniShopDescription: string;
  };
  portfolio: {
    title: string;
    subtitle: string;
    all: string;
    empty: string;
    year: string;
    originalPost: string;
  };
  commissions: {
    title: string;
    subtitle: string;
    pricing: string;
    whatIDo: string;
    whatIWontDo: string;
    process: string;
    shop: string;
    featuredProducts: string;
    formTitle: string;
    notes: string;
  };
  about: {
    title: string;
    tools: string;
    loveDrawing: string;
    faq: string;
  };
  contact: {
    title: string;
    subtitle: string;
    socials: string;
    commissionCta: string;
    preferredContact: string;
  };
  status: {
    open: string;
    closed: string;
    waitlist: string;
  };
  form: {
    name: string;
    email: string;
    preferredContact: string;
    description: string;
    references: string;
    openMailDraft: string;
    copyMessage: string;
    emailUnavailable: string;
    missingEmailHint: string;
  };
  footer: {
    rightsReserved: string;
  };
};

const dictionaries: Record<Locale, Dictionary> = {
  en: {
    nav: {
      home: "Home",
      portfolio: "Portfolio",
      commissions: "Commissions",
      about: "About",
      contact: "Contact",
      languageSwitcher: "Switch language",
    },
    common: {
      viewPortfolio: "View Portfolio",
      commissionMe: "Commission Me",
      shopOnKofi: "Shop on Ko-fi",
      copy: "Copy",
      copied: "Copied",
      openMailDraft: "Open email draft",
    },
    home: {
      featuredWorks: "Featured works",
      followMe: "Follow me",
      miniShopTitle: "Shop and support",
      miniShopDescription:
        "Use the Ko-fi page for ready-to-buy items and updates.",
    },
    portfolio: {
      title: "Portfolio",
      subtitle: "Filter by category and open each piece for full details.",
      all: "All",
      empty: "No artwork found for this filter yet.",
      year: "Year",
      originalPost: "Original post",
    },
    commissions: {
      title: "Commissions & Shop",
      subtitle: "Clear process, clear prices, no backend required.",
      pricing: "Base pricing",
      whatIDo: "What I do",
      whatIWontDo: "What I won't do",
      process: "Process",
      shop: "Shop",
      featuredProducts: "Featured products",
      formTitle: "Commission request",
      notes: "Notes",
    },
    about: {
      title: "About",
      tools: "Tools",
      loveDrawing: "What I love drawing",
      faq: "FAQ",
    },
    contact: {
      title: "Contact",
      subtitle: "Choose the channel that feels easiest for you.",
      socials: "Social links",
      commissionCta: "Ready to request a commission?",
      preferredContact: "Preferred contact",
    },
    status: {
      open: "Open",
      closed: "Closed",
      waitlist: "Waitlist",
    },
    form: {
      name: "Name",
      email: "Email",
      preferredContact: "Preferred contact",
      description: "Description",
      references: "References link",
      openMailDraft: "Open email draft",
      copyMessage: "Copy message",
      emailUnavailable: "Email draft unavailable",
      missingEmailHint: "Set an email in /content/site.json to enable mailto.",
    },
    footer: {
      rightsReserved: "All rights reserved",
    },
  },
  pt: {
    nav: {
      home: "Inicio",
      portfolio: "Portfolio",
      commissions: "Comissoes",
      about: "Sobre",
      contact: "Contato",
      languageSwitcher: "Trocar idioma",
    },
    common: {
      viewPortfolio: "Ver portfolio",
      commissionMe: "Encomendar arte",
      shopOnKofi: "Loja no Ko-fi",
      copy: "Copiar",
      copied: "Copiado",
      openMailDraft: "Abrir rascunho de email",
    },
    home: {
      featuredWorks: "Trabalhos em destaque",
      followMe: "Acompanhe",
      miniShopTitle: "Loja e apoio",
      miniShopDescription:
        "Use a pagina do Ko-fi para itens prontos e novidades.",
    },
    portfolio: {
      title: "Portfolio",
      subtitle: "Filtre por categoria e abra cada obra para detalhes completos.",
      all: "Todos",
      empty: "Nenhuma obra encontrada para este filtro.",
      year: "Ano",
      originalPost: "Post original",
    },
    commissions: {
      title: "Comissoes e Loja",
      subtitle: "Processo claro, precos claros e sem backend.",
      pricing: "Tabela base",
      whatIDo: "O que eu faco",
      whatIWontDo: "O que eu nao faco",
      process: "Processo",
      shop: "Loja",
      featuredProducts: "Produtos em destaque",
      formTitle: "Pedido de comissao",
      notes: "Observacoes",
    },
    about: {
      title: "Sobre",
      tools: "Ferramentas",
      loveDrawing: "O que eu amo desenhar",
      faq: "FAQ",
    },
    contact: {
      title: "Contato",
      subtitle: "Escolha o canal que for mais confortavel para voce.",
      socials: "Redes sociais",
      commissionCta: "Pronta para pedir uma comissao?",
      preferredContact: "Contato preferido",
    },
    status: {
      open: "Aberto",
      closed: "Fechado",
      waitlist: "Lista de espera",
    },
    form: {
      name: "Nome",
      email: "Email",
      preferredContact: "Contato preferido",
      description: "Descricao",
      references: "Link de referencias",
      openMailDraft: "Abrir rascunho de email",
      copyMessage: "Copiar mensagem",
      emailUnavailable: "Rascunho por email indisponivel",
      missingEmailHint:
        "Defina um email em /content/site.json para habilitar o mailto.",
    },
    footer: {
      rightsReserved: "Todos os direitos reservados",
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function isTagId(value: string): value is TagId {
  return tagIds.includes(value as TagId);
}

export function isCommissionStatus(value: string): value is CommissionStatus {
  return commissionStatuses.includes(value as CommissionStatus);
}

export function withLocalePath(locale: Locale, path = "/"): string {
  if (path === "/") {
    return `/${locale}`;
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  if (
    normalizedPath === `/${locale}` ||
    normalizedPath.startsWith(`/${locale}/`)
  ) {
    return normalizedPath;
  }

  return `/${locale}${normalizedPath}`;
}

export function switchLocaleInPath(pathname: string, nextLocale: Locale): string {
  const parts = pathname.split("/").filter(Boolean);

  if (parts.length === 0) {
    return `/${nextLocale}`;
  }

  if (isLocale(parts[0])) {
    parts[0] = nextLocale;
    return `/${parts.join("/")}`;
  }

  return `/${nextLocale}/${parts.join("/")}`;
}

export function getStatusLabel(status: CommissionStatus, locale: Locale): string {
  return getDictionary(locale).status[status];
}
