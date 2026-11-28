# Portfolio — Bartosz Rezmer

Strona z opisami projektów, nad którymi pracowałem: systemy audytowe (w tym aplikacja mobilna do pracy w terenie), panel izby gospodarczej i sklep B2B hurtowni. Kod większości z nich jest zamknięty, więc portfolio pokazuje to, co pokazać można — kontekst, decyzje, liczby i zrzuty ekranu.

**Na żywo:** [portfolio.brezit.pl](https://portfolio.brezit.pl)

## Jak to jest zbudowane

- **Next.js 16** (App Router, Turbopack) i **React 19**
- **Tailwind CSS 4** — cały system projektowy jako zmienne w `src/app/globals.css`
- **TypeScript**
- Pięć zależności produkcyjnych łącznie. Galeria i podgląd zdjęć są napisane od zera, bez zewnętrznej biblioteki lightboxa.

Strony są generowane statycznie: dwa języki × cztery projekty plus dwie strony główne. Każda ma własny adres kanoniczny i obrazek podglądu linku (LinkedIn, komunikatory), też tworzony przy budowaniu — z tej samej treści co strona.

## Dwujęzyczność

Język jest segmentem ścieżki (`/pl`, `/en`), nie stanem w przeglądarce — dzięki temu każdy adres da się wysłać komuś bezpośrednio, a wyszukiwarki widzą obie wersje. `/` przekierowuje na `/pl`.

Cała treść w obu językach leży w jednym pliku: **`src/data/portfolio.ts`**. Typ `L = Record<Locale, string>` wymusza, żeby każdy tekst miał obie wersje — brakującego tłumaczenia nie da się przeoczyć, bo projekt się nie zbuduje.

## Struktura

```
src/
  app/
    [locale]/
      layout.tsx              # kroje pisma, <html lang>, metadane, adres kanoniczny
      opengraph-image.tsx     # obrazek podglądu linku do strony głównej
      page.tsx                # strona główna: nagłówek + indeks projektów
      project/[id]/
        page.tsx              # case study: liczby, opis, galeria
        opengraph-image.tsx   # obrazek podglądu linku do projektu
    globals.css               # zmienne systemu projektowego
  components/
    gallery.tsx               # siatka miniatur + podgląd pełnoekranowy
    locale-switch.tsx         # przełącznik języka
    og-card.tsx               # wygląd obrazków podglądu linków (1200×630)
  data/
    portfolio.ts              # ← cała treść, jedyny plik do edycji przy zmianach
  lib/
    site.ts                   # adres strony (NEXT_PUBLIC_SITE_URL)
public/
  projects/<projekt>/*.webp   # zrzuty ekranu
  cv.pdf, cv-en.pdf
```

## Jak dodać projekt

Dopisz obiekt do tablicy `projects` w `src/data/portfolio.ts`. Nic poza tym plikiem nie wymaga zmian — strona projektu, wpis na liście i trasa statyczna powstają automatycznie.

Pola, które warto wypełnić świadomie:

- `metrics` — liczby, nie opisy funkcji. To one niosą treść na liście i w nagłówku case study.
- `body` — markdown w układzie: punkt wyjścia → co zbudowałem → efekt.
- `images[].caption` — podpis pod zrzutem. Zrzut bez podpisu wymaga od czytelnika zgadywania, co ogląda. Pierwszy zrzut trafia też na obrazek podglądu linku.
- `imagesNote` — linijka nad galerią, np. że zrzuty są z wersji demo z przykładowymi danymi.
- `liveIsOpen` — `true` tylko wtedy, gdy da się kliknąć i użyć bez logowania. Wtedy przycisk jest wyróżniony.

## System projektowy

Ciepły papier zamiast bieli, głęboki atrament, jeden akcent w terakocie. Krój szeryfowy (Newsreader) na nagłówki, IBM Plex Sans na tekst, IBM Plex Mono na metadane — wszystkie z zakresem `latin-ext`, żeby polskie znaki diakrytyczne nie spadały na krój systemowy.

Kolory i kroje są zdefiniowane raz, w `@theme` w `globals.css`. Zmiana akcentu w całym serwisie to jedna linijka.

## Dostępność

- Podgląd zdjęć obsługuje klawiaturę: `Esc` zamyka, strzałki przewijają
- Widoczny obrys fokusa na wszystkich elementach interaktywnych
- Animacje wyłączają się przy `prefers-reduced-motion`
- Alternatywne opisy zdjęć biorą się z podpisów

## Uruchomienie

```bash
npm install
npm run dev
```

```bash
npm run build
```

Budowanie tworzy obrazki podglądu linków i pobiera do nich kroje z Google Fonts. Jeśli kończy się tam błędem `fetch failed` / `ETIMEDOUT`, Node zrezygnował z połączenia po domyślnych 250 ms na próbę (wolne łącze albo sieć bez IPv6) — buduj z dłuższym limitem: `NODE_OPTIONS=--network-family-autoselection-attempt-timeout=2000 npm run build`.

Adres strony, od którego liczą się adresy kanoniczne i adresy obrazków podglądu, ustawia zmienna `NEXT_PUBLIC_SITE_URL` (domyślnie `https://portfolio.brezit.pl`). Innych zmiennych nie ma.
