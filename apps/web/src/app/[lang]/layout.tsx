import type { Metadata, Viewport } from "next";
import { Newsreader } from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { MotionProvider } from "@/components/motion";
import { defaultLocale, htmlLang, locales, ogLocale } from "@/i18n-config";
import { getDictionary, getLocale } from "./dictionaries";
import "../globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const openMono = localFont({
  variable: "--font-open-mono",
  src: [
    { path: "../fonts/OpenMono-Regular.woff2", weight: "400" },
    { path: "../fonts/OpenMono-Bold.woff2", weight: "700" },
  ],
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: "#0e0f11", colorScheme: "dark" };

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary();

  return {
    metadataBase: new URL("https://viincnt.com"),
    title: dict.meta.title,
    appleWebApp: { title: "viincnt" },
    description: dict.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [htmlLang[l], `/${l}`])),
        "x-default": `/${defaultLocale}`,
      },
    },
    openGraph: {
      type: "profile",
      url: `/${locale}`,
      siteName: "viincnt",
      title: dict.meta.title,
      description: dict.meta.description,
      locale: ogLocale[locale],
      images: [{ url: "/og-image.webp", width: 1200, height: 630, alt: dict.meta.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: ["/og-image.webp"],
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();

  return (
    <html
      lang={htmlLang[locale]}
      className={`${newsreader.variable} ${openMono.variable} scroll-smooth antialiased`}
    >
      <body className="bg-paper text-ink selection:bg-clay selection:text-paper min-h-dvh font-sans">
        <MotionProvider>{children}</MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
