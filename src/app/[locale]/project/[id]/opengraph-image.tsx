import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { OG_SIZE, ogCard } from "@/components/og-card";
import { personalInfo, projects, type Locale } from "@/data/portfolio";
import { SITE_HOST } from "@/lib/site";

// Podgląd linku do strony projektu: tytuł, trzy pierwsze liczby (te same co na liście projektów) i pierwszy zrzut
// ekranu z galerii, wklejony w obrazek PNG. LinkedIn w dokumentacji wymienia dla obrazka podglądu tylko JPG, PNG
// i GIF (testy z 2024–2026 dają dla WebP sprzeczne wyniki), więc samego pliku zrzutu nie podajemy jako podglądu.
// Pierwszy zrzut projektu musi być w JPG albo PNG: silnik obrazków wbudowany w Next 16.1 (@vercel/og 0.7) wywraca
// się na WebP („u2 is not iterable”) — przy WebP karta pokazuje zamiast zrzutu podsumowanie projektu.
// Adres obrazka dostaje od Nexta dopisek ?<hash> liczony z treści TEGO pliku, nie z gotowego obrazka. LinkedIn
// zapamiętuje podgląd po adresie, więc po zmianie wyglądu w og-card.tsx trzeba zmienić też ten plik (choćby
// datę w tej linijce), inaczej LinkedIn zostanie przy starym obrazku. Ostatnio: 29.11.2026 (wymiar 1200×627).

export const alt = "Projekt — Bartosz Rezmer";
export const size = OG_SIZE;
export const contentType = "image/png";

/* obrazki powstają przy budowaniu (pliki statyczne), a nie przy każdym żądaniu — bez pobierania krojów na żywo */
export const dynamic = "force-static";
export function generateStaticParams() {
  return (["pl", "en"] as Locale[]).flatMap((locale) => projects.map((project) => ({ locale, id: project.id })));
}

const MIME: Record<string, string> = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg" };

export default async function Image({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  const l = (locale === "en" ? "en" : "pl") as Locale;
  const project = projects.find((candidate) => candidate.id === id);
  const first = project?.images[0];
  const mime = first ? MIME[extname(first.src).toLowerCase()] : undefined;
  const screenshot =
    first && mime
      ? `data:${mime};base64,${(await readFile(join(process.cwd(), "public", first.src))).toString("base64")}`
      : undefined;
  return ogCard({
    label: `Portfolio · ${personalInfo.name}`,
    site: SITE_HOST,
    title: project ? project.title[l] : personalInfo.name,
    titleSize: 46,
    /* bez zrzutu (projekt bez galerii) zamiast niego jednozdaniowe podsumowanie */
    lines: project && !screenshot ? [project.summary[l]] : [],
    metrics: project ? project.metrics.slice(0, 3).map((metric) => ({ value: metric.value, label: metric.label[l] })) : [],
    screenshot,
  });
}
