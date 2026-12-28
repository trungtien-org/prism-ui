import { ShowcaseCatalog } from "../components/ShowcaseCatalog";
import { COPY, type Locale } from "../i18n/translations";

interface ComponentsPageProps {
  locale: Locale;
}

export function ComponentsPage({ locale }: ComponentsPageProps) {
  const t = COPY[locale];
  return (
    <ShowcaseCatalog
      locale={locale}
      defaultGroup="ui"
      title={t.components.title}
      subtitle={t.components.subtitle}
    />
  );
}
