import { ShowcaseCatalog } from "../components/ShowcaseCatalog";
import { COPY, type Locale } from "../i18n/translations";

interface BlocksPageProps {
  locale: Locale;
}

export function BlocksPage({ locale }: BlocksPageProps) {
  const t = COPY[locale];
  return (
    <ShowcaseCatalog
      locale={locale}
      defaultGroup="block"
      title={t.blocks.title}
      subtitle={t.blocks.subtitle}
    />
  );
}
