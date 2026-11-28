import { ImageResponse } from "next/og";

/* Obrazek podglądu linku (Open Graph) w wyglądzie strony: papier, czerń, rudy akcent, Newsreader w tytule
   i IBM Plex Sans w tekście. Domyślny krój obrazków nie ma polskich liter (ą, ę, ż…), dlatego kroje strony pobieramy
   z Google Fonts przy budowaniu — tylko ze znakami, które są na obrazku. */

export const OG_SIZE = { width: 1200, height: 630 };

const COLORS = {
  paper: "#f5f2eb",
  ink: "#17191d",
  inkSoft: "#575c66",
  rule: "#dad4c6",
  accent: "#b4462a",
};

async function googleFont(family: string, weight: number, text: string): Promise<ArrayBuffer> {
  const query = `family=${family.replaceAll(" ", "+")}:wght@${weight}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(`https://fonts.googleapis.com/css2?${query}`)).text();
  const file = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
  if (!file) throw new Error(`Google Fonts nie zwrócił kroju ${family} ${weight}`);
  return (await fetch(file)).arrayBuffer();
}

/** karta podglądu: mały nadtytuł, duży tytuł, linijki tekstu, opcjonalnie zdjęcie po prawej */
export async function ogCard({
  kicker,
  title,
  lines,
  photo,
}: {
  kicker: string;
  title: string;
  lines: string[];
  photo?: string;
}) {
  const text = [kicker, title, ...lines].join(" ");
  const [display, sans] = await Promise.all([googleFont("Newsreader", 500, text), googleFont("IBM Plex Sans", 500, text)]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          background: COLORS.paper,
          padding: "64px 72px",
          fontFamily: "Plex",
          borderTop: `10px solid ${COLORS.accent}`,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", flex: 1 }}>
          <div style={{ display: "flex", fontSize: 26, color: COLORS.accent, letterSpacing: 1 }}>{kicker}</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontFamily: "Newsreader", fontSize: title.length > 30 ? 64 : 84, lineHeight: 1.08, color: COLORS.ink }}>
              {title}
            </div>
            {lines.map((line) => (
              <div key={line} style={{ display: "flex", fontSize: 32, lineHeight: 1.35, color: COLORS.inkSoft, marginTop: 20 }}>
                {line}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", width: 120, height: 4, background: COLORS.rule }} />
        </div>
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element -- ImageResponse renderuje zwykły <img>
          <img
            src={photo}
            alt=""
            width={300}
            height={300}
            style={{ borderRadius: 150, marginLeft: 56, border: `6px solid ${COLORS.rule}` }}
          />
        ) : null}
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Newsreader", data: display, style: "normal", weight: 500 },
        { name: "Plex", data: sans, style: "normal", weight: 500 },
      ],
    },
  );
}
