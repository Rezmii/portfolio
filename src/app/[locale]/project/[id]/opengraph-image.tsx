import { OG_SIZE, ogCard } from "@/components/og-card";
import { personalInfo, projects, type Locale } from "@/data/portfolio";
import { SITE_HOST } from "@/lib/site";

// Podgląd linku do strony projektu: tytuł i jednozdaniowe podsumowanie projektu z tej samej treści co na stronie
// (zrzuty ekranu są w WebP, którego podglądy linków nie wszędzie pokazują — dlatego karta z tekstem).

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
  return ogCard({
    kicker: `${personalInfo.name} · ${SITE_HOST}`,
    title: project ? project.title[l] : personalInfo.name,
    lines: project ? [project.summary[l]] : [],
  });
}
