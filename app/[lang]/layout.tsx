import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Plus_Jakarta_Sans } from "next/font/google";

import { PageFrame } from "@/components/layout/page-frame";
import { WelcomeScreen } from "@/components/layout/welcome-screen";
import { COMPANY } from "@/content/company";
import { HOME_META } from "@/content/home";
import { UI } from "@/content/ui";
import { LOCALE_DIR, LOCALES } from "@/lib/i18n/config";
import { getLocale } from "@/lib/i18n/locale";
import { SHARE_IMAGE, localeAlternates, openGraphFor } from "@/lib/seo/metadata";
import { SITE } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import "../globals.css";

const fontSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const fontArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
});

/** Both languages are built ahead of time; every page below inherits these. */
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

/** Site name, title template and description in the page's language. Pages fill in the rest. */
export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const name = COMPANY.name[locale];
  return {
    metadataBase: new URL(SITE.url),
    title: { default: HOME_META[locale].title, template: `%s | ${name}` },
    description: HOME_META[locale].description,
    applicationName: SITE.name,
    alternates: localeAlternates("/", locale),
    openGraph: { ...openGraphFor(HOME_META[locale], "/", locale), siteName: name },
    twitter: { card: "summary_large_image", images: [SHARE_IMAGE.url] },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: SITE.colors.ink,
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();
  return (
    <html
      lang={locale}
      dir={LOCALE_DIR[locale]}
      className={cn("antialiased", fontSans.variable, fontArabic.variable)}
    >
      {/* Browser extensions add attributes to <body> before React hydrates; this silences only that. */}
      <body className="min-h-dvh" suppressHydrationWarning>
        <WelcomeScreen />
        <a
          href="#main"
          className="sr-only z-50 bg-bone text-ink focus:not-sr-only focus:fixed focus:start-2 focus:top-2 focus:px-4 focus:py-3"
        >
          {UI[locale].skipToContent}
        </a>
        <PageFrame>{children}</PageFrame>
      </body>
    </html>
  );
}
