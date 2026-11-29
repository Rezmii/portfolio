import { ImageResponse } from "next/og";

/* Obrazek podglądu linku (Open Graph) w układzie strony (globals.css, src/app/[locale]/page.tsx): papier z siatką
   milimetrową u góry, pasek z etykietą w kroju maszynowym, tytuł w Newsreaderze, rola i podpisy liczb w IBM Plex
   Mono wersalikami, zdjęcie 4:5 w ramce jak w nagłówku strony. Linie, oczka siatki i odstępy są dwa razy większe
   niż na stronie, bo obrazek ma 1200 px szerokości, a LinkedIn i komunikatory pokazują go mniej więcej o połowę
   mniejszy. Domyślny krój obrazków nie ma polskich liter (ą, ę, ż…), dlatego kroje strony pobieramy z Google Fonts
   przy budowaniu — tylko ze znakami, które są na obrazku. */

/* 1200×627 (1,91:1) — wymiar z dokumentacji LinkedIna. 28.11.2026 przy 1200×630 część podglądów projektów
   LinkedIn zapamiętał w wersji 160 px (rozmyte); obrazki pobrane od razu po publikacji, kiedy nowe wdrożenie
   jeszcze się rozchodziło. Po zmianie wyglądu: zmiana daty w obu plikach opengraph-image.tsx (od ich treści
   zależy adres obrazka), publikacja, kilka minut przerwy, potem Post Inspector. */
export const OG_SIZE = { width: 1200, height: 627 };

/* barwy z @theme w src/app/globals.css */
const COLORS = {
  paper: "#f5f2eb",
  paperSunk: "#ece7dc",
  ink: "#17191d",
  inkSoft: "#575c66",
  inkFaint: "#8e939e",
  rule: "#dad4c6",
  ruleSoft: "#e6e1d5",
  accent: "#b4462a",
};

async function googleFont(family: string, weight: number, text: string): Promise<ArrayBuffer> {
  const query = `family=${family.replaceAll(" ", "+")}:wght@${weight}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(`https://fonts.googleapis.com/css2?${query}`)).text();
  const file = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
  if (!file) throw new Error(`Google Fonts nie zwrócił kroju ${family} ${weight}`);
  return (await fetch(file)).arrayBuffer();
}

export type OgMetric = { value: string; label: string };

/** karta podglądu: pasek u góry (etykieta i adres strony), nagłówek jak na stronie, opcjonalnie liczby i zdjęcie */
export async function ogCard({
  label,
  site,
  title,
  titleSize,
  role,
  lines = [],
  metrics = [],
  photo,
  screenshot,
}: {
  /** lewa strona paska, wersalikami */
  label: string;
  /** prawa strona paska — adres strony */
  site: string;
  title: string;
  titleSize: number;
  /** pod tytułem, wersalikami w kolorze akcentu */
  role?: string;
  lines?: string[];
  metrics?: OgMetric[];
  /** zdjęcie jako adres data: */
  photo?: string;
  /** zrzut ekranu jako adres data: — wtedy liczby idą w kolumnie pod tytułem, a zrzut stoi po prawej */
  screenshot?: string;
}) {
  const text = [label, site, title, role ?? "", ...lines, ...metrics.flatMap((metric) => [metric.value, metric.label])].join(" ");
  /* wersaliki rysuje textTransform, więc w wycinku kroju muszą być też wielkie litery */
  const glyphs = text + text.toLocaleUpperCase("pl");
  const [display, sans, mono] = await Promise.all([
    googleFont("Newsreader", 400, glyphs),
    googleFont("IBM Plex Sans", 400, glyphs),
    googleFont("IBM Plex Mono", 400, glyphs),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          background: COLORS.paper,
          fontFamily: "Plex Sans",
          color: COLORS.ink,
        }}
      >
        {/* siatka milimetrowa jak .blueprint-grid na stronie: zanika ku dołowi */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: OG_SIZE.width,
            height: OG_SIZE.height,
            backgroundImage: `linear-gradient(to right, ${COLORS.ruleSoft} 2px, transparent 2px), linear-gradient(to bottom, ${COLORS.ruleSoft} 2px, transparent 2px)`,
            backgroundSize: "64px 64px",
            maskImage: "linear-gradient(to bottom, black 0%, transparent 85%)",
          }}
        />

        {/* pasek górny jak na stronie: etykieta po lewej, adres po prawej, cienka linia pod spodem */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            height: 92,
            margin: "0 72px",
            borderBottom: `2px solid ${COLORS.ruleSoft}`,
            fontFamily: "Plex Mono",
            fontSize: 20,
            color: COLORS.inkFaint,
          }}
        >
          <div style={{ display: "flex", textTransform: "uppercase", letterSpacing: 3 }}>{label}</div>
          <div style={{ display: "flex", letterSpacing: 1 }}>{site}</div>
        </div>

        <div style={{ display: "flex", flex: 1, alignItems: "center", padding: "0 72px" }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div
              style={{
                display: "flex",
                fontFamily: "Newsreader",
                fontSize: titleSize,
                lineHeight: 1.04,
                letterSpacing: -titleSize * 0.02,
                color: COLORS.ink,
              }}
            >
              {title}
            </div>
            {role ? (
              <div
                style={{
                  display: "flex",
                  marginTop: 20,
                  fontFamily: "Plex Mono",
                  fontSize: 26,
                  letterSpacing: 5,
                  textTransform: "uppercase",
                  color: COLORS.accent,
                }}
              >
                {role}
              </div>
            ) : null}
            {lines.map((line) => (
              <div
                key={line}
                style={{ display: "flex", marginTop: role ? 36 : 22, fontSize: 27, lineHeight: 1.45, color: COLORS.inkSoft }}
              >
                {line}
              </div>
            ))}
            {metrics.length > 0 ? (
              <div style={{ display: "flex", flexDirection: screenshot ? "column" : "row", marginTop: screenshot ? 30 : 34 }}>
                {metrics.map((metric, index) => (
                  <div
                    key={metric.value + metric.label}
                    style={
                      screenshot
                        ? { display: "flex", flexDirection: "column", marginTop: index > 0 ? 22 : 0 }
                        : { display: "flex", flexDirection: "column", width: 320, marginRight: 32 }
                    }
                  >
                    <div
                      style={{
                        display: "flex",
                        fontFamily: "Newsreader",
                        fontSize: screenshot ? 42 : 50,
                        lineHeight: 1,
                        color: COLORS.accent,
                      }}
                    >
                      {metric.value}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        marginTop: screenshot ? 8 : 12,
                        fontFamily: "Plex Mono",
                        fontSize: screenshot ? 16 : 18,
                        lineHeight: 1.35,
                        letterSpacing: 1.5,
                        textTransform: "uppercase",
                        color: COLORS.inkFaint,
                      }}
                    >
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          {photo ? (
            /* zdjęcie 4:5 przycięte od góry, lekko odbarwione, w ramce odsuniętej od zdjęcia — jak w nagłówku strony */
            <div style={{ display: "flex", position: "relative", width: 256, height: 320, marginLeft: 72 }}>
              <div
                style={{
                  position: "absolute",
                  top: -16,
                  left: -16,
                  width: 288,
                  height: 352,
                  border: `2px solid ${COLORS.rule}`,
                }}
              />
              {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renderuje zwykły <img> */}
              <img
                src={photo}
                alt=""
                width={256}
                height={320}
                style={{ objectFit: "cover", objectPosition: "top", filter: "grayscale(35%)" }}
              />
            </div>
          ) : null}

          {screenshot ? (
            /* zrzut ekranu jak miniatura w galerii projektu: 16:10, przycięty od góry, w cienkiej ramce */
            <div
              style={{
                display: "flex",
                width: 560,
                height: 350,
                marginLeft: 48,
                border: `2px solid ${COLORS.rule}`,
                borderRadius: 4,
                overflow: "hidden",
                background: COLORS.paperSunk,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renderuje zwykły <img> */}
              <img src={screenshot} alt="" width={556} height={346} style={{ objectFit: "cover", objectPosition: "top" }} />
            </div>
          ) : null}
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Newsreader", data: display, style: "normal", weight: 400 },
        { name: "Plex Sans", data: sans, style: "normal", weight: 400 },
        { name: "Plex Mono", data: mono, style: "normal", weight: 400 },
      ],
    },
  );
}
