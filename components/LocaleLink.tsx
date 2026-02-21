import Link from "next/link";
import type { ReactNode } from "react";

import { type Locale, withLocalePath } from "@/lib/i18n";

type LocaleLinkProps = {
  locale: Locale;
  href: string;
  className?: string;
  children: ReactNode;
};

export default function LocaleLink({
  locale,
  href,
  className,
  children,
}: LocaleLinkProps) {
  return (
    <Link className={className} href={withLocalePath(locale, href)}>
      {children}
    </Link>
  );
}
