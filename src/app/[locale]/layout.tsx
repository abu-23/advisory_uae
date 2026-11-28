import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Suspense } from "react";
import { LocaleSwitch } from "@/components/LocaleSwitch";
import { dirFor, routing } from "@/i18n/routing";
import { plexArabic, plexSans } from "../fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Advisr UAE",
  description: "Compare UAE business service companies.",
  robots: { index: false, follow: false },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("common");

  return (
    <html lang={locale} dir={dirFor(locale)} className={`${plexSans.variable} ${plexArabic.variable}`}>
      <body>
        <NextIntlClientProvider>
          <div className="sample-banner" role="note">
            {t("sampleBanner")}
          </div>
          <header className="topbar">
            <div className="topbar-inner">
              <a href={`/${locale}`} className="brand">
                {t("brand")}
              </a>
              <Suspense>
                <LocaleSwitch label={t("switchLanguage")} title={t("switchLanguageLabel")} />
              </Suspense>
            </div>
          </header>
          <main className="page">{children}</main>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
