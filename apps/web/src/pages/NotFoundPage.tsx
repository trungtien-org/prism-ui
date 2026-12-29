import { Optical404 } from "@trungtien-org/prism-ui";
import type { Locale } from "../i18n/translations";
import { useRouter } from "../lib/router";

interface NotFoundPageProps {
  rawPath: string;
  locale: Locale;
}

export function NotFoundPage({ rawPath, locale }: NotFoundPageProps) {
  const { navigate } = useRouter();
  return (
    <div className="mx-auto w-full max-w-4xl py-12">
      <Optical404
        pathLabel={rawPath}
        locale={locale}
        onReturnHome={() => navigate("/")}
        onNavigateSuggestion={(path) => navigate(path)}
      />
    </div>
  );
}
