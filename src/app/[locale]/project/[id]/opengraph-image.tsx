import { OG_SIZE, ogCard } from "@/components/og-card";
import { personalInfo, projects, type Locale } from "@/data/portfolio";
import { SITE_HOST } from "@/lib/site";

// Podgląd linku do strony projektu w układzie wpisu z listy projektów: tytuł, jednozdaniowe podsumowanie i trzy
// pierwsze liczby — te same co na stronie głównej. Zrzutu ekranu tu nie ma: zrzuty są w WebP, a LinkedIn w
// dokumentacji wymienia tylko JPG, PNG i GIF (testy z 2024–2026 dają sprzeczne wyniki).

export const alt = "Projekt — Bartosz Rezmer";
export const size = OG_SIZE;
export const contentType = "image/png";

/* obrazki powstają przy budowaniu (pliki statyczne), a nie przy każdym żądaniu — bez pobierania krojów na żywo */
export const dynamic = "force-static";
export function generateStaticParams() {
  return (["pl", "en"] as Locale[]).flatMap((locale) => projects.map((project) => ({ locale, id: project.id })));
}

export default async function Image({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  const l = (locale === "en" ? "en" : "pl") as Locale;
  const project = projects.find((candidate) => candidate.id === id);
  const title = project ? project.title[l] : personalInfo.name;
  return ogCard({
    label: `Portfolio · ${personalInfo.name}`,
    site: SITE_HOST,
    title,
    titleSize: title.length > 34 ? 54 : 62,
    lines: project ? [project.summary[l]] : [],
    metrics: project ? project.metrics.slice(0, 3).map((metric) => ({ value: metric.value, label: metric.label[l] })) : [],
  });
}
