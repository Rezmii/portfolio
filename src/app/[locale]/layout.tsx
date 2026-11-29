import type { Metadata } from "next";
import { Newsreader, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { personalInfo, type Locale } from "@/data/portfolio";
import { SITE_URL } from "@/lib/site";

/* Wszystkie kroje z latin-ext — bez tego polskie znaki diakrytyczne
   spadają na krój systemowy i widać to w środku wyrazów. */
const display = Newsreader({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  display: "swap",
});

const sans = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const LOCALES: Locale[] = ["pl", "en"];

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const pl = locale === "pl";
  const title = "Bartosz Rezmer — Software Developer";
  /* pierwsze zdanie jak „Kim jestem” w ofercie i „O mnie” na LinkedInie (29.11.2026); opis EN musi mieć co najmniej 100 znaków,
     inaczej LinkedIn Post Inspector ostrzega */
  const description = pl
    ? "Oprogramowanie dla firm: panele webowe, aplikacje mobilne do pracy w terenie i narzędzia, które same przygotowują dokumenty, a także integracje i wdrożenia AI. Opisy projektów, liczby i zrzuty ekranu."
    : "Software for businesses: web panels, mobile apps for field work and tools that prepare documents on their own, as well as AI integrations and implementations. Project write-ups, numbers and screenshots.";
  return {
    /* adres strony, od którego Next liczy pełne adresy kanoniczne i obrazków podglądu (src/lib/site.ts) */
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: { pl: "/pl", en: "/en" },
    },
    /* podgląd linku na LinkedInie i w komunikatorach; obrazek — opengraph-image.tsx obok */
    openGraph: {
      type: "website",
      url: `/${locale}`,
      siteName: personalInfo.name,
      locale: pl ? "pl_PL" : "en_US",
      title,
      description,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!LOCALES.includes(locale as Locale)) notFound();

  return (
    <html lang={locale} className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="font-sans antialiased paper-grain">{children}</body>
    </html>
  );
}
