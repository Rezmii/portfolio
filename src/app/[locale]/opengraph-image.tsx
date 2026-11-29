import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { OG_SIZE, ogCard } from "@/components/og-card";
import { personalInfo, ui, type Locale } from "@/data/portfolio";
import { SITE_HOST } from "@/lib/site";

// Podgląd linku do strony głównej (/pl, /en) w układzie jej nagłówka: imię i nazwisko, rola, linijka o zawartości
// i zdjęcie — te same teksty co na stronie. LinkedIn bez obrazka podglądu odrzucał link w „Wyróżnionych” (08.2026).
// Adres obrazka dostaje od Nexta dopisek ?<hash> liczony z treści TEGO pliku, nie z gotowego obrazka. LinkedIn
// zapamiętuje podgląd po adresie, więc po zmianie wyglądu w og-card.tsx trzeba zmienić też ten plik (choćby
// datę w tej linijce), inaczej LinkedIn zostanie przy starym obrazku. Ostatnio: 29.11.2026 (wymiar 1200×627).

export const alt = `${personalInfo.name} — ${personalInfo.role.pl}`;
export const size = OG_SIZE;
export const contentType = "image/png";

/* obrazki powstają przy budowaniu (pliki statyczne), a nie przy każdym żądaniu — bez pobierania krojów na żywo */
export const dynamic = "force-static";
export function generateStaticParams() {
  return (["pl", "en"] as Locale[]).map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const l = (locale === "en" ? "en" : "pl") as Locale;
  const avatar = await readFile(join(process.cwd(), "public", personalInfo.avatarUrl));
  return ogCard({
    label: "Portfolio",
    site: SITE_HOST,
    title: personalInfo.name,
    titleSize: 100,
    role: personalInfo.role[l],
    lines: [ui.ogTagline[l]],
    photo: `data:image/jpeg;base64,${avatar.toString("base64")}`,
  });
}
