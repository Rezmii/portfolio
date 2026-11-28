/* Adres strony, względem którego Next dolicza odnośniki kanoniczne, wersje językowe i podgląd linku (Open Graph).
   Domena portfolio od 27.11.2026: portfolio.brezit.pl (Vercel + CNAME w OVH); wcześniej domyślnie stała tu
   niezarejestrowana bartoszrezmer.pl, przez co adresy kanoniczne prowadziły donikąd. Inną domenę można podać przez
   NEXT_PUBLIC_SITE_URL w ustawieniach hostingu. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio.brezit.pl";

/** domena bez „https://” — do podpisu na obrazkach podglądu */
export const SITE_HOST = new URL(SITE_URL).host;
