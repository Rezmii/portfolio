// Cała treść portfolio. Edytując projekt, ruszasz wyłącznie ten plik.

export type Locale = "pl" | "en";

/** Tekst w obu językach. */
export type L = Record<Locale, string>;

export interface ProjectImage {
  src: string;
  caption: L;
}

export interface Metric {
  value: string;
  label: L;
}

export interface Project {
  id: string;
  /** Zakres dzialania projektu; "obecnie" znaczy, ze wciaz zyje. */
  year: L;
  title: L;
  /** Jedno zdanie na liście projektów. */
  summary: L;
  role: L;
  stack: string[];
  metrics: Metric[];
  /** Case study w markdownie: punkt wyjścia, co zbudowałem, efekt. */
  body: L;
  images: ProjectImage[];
  /** Podpis nad galerią — np. że zrzuty są z wersji demo z przykładowymi danymi. */
  imagesNote?: L;
  liveUrl?: string;
  /** true = da się kliknąć i użyć bez logowania */
  liveIsOpen?: boolean;
  repoIsPrivate?: boolean;
}

export const projects: Project[] = [
  /* ---------------------------------------------------------------- */
  {
    id: "audyty-architektoniczne",
    year: { pl: "2025 — obecnie", en: "2025 — present" },
    title: {
      pl: "System audytów architektonicznych",
      en: "Built-environment accessibility audit system",
    },
    summary: {
      pl: "Trzy aplikacje do audytowania dostępności budynków: mobilna do pracy w terenie, serwis generujący dokumenty i panel webowy. Sprzedawany klientowi w modelu abonamentowym.",
      en: "Three applications for auditing building accessibility: a mobile app for field work, a document generation service and a web panel. Sold to a client on a subscription.",
    },
    role: {
      pl: "Projekt, wdrożenie i utrzymanie całości",
      en: "Design, implementation and maintenance of the whole system",
    },
    stack: [
      "React Native",
      "Expo",
      "Supabase",
      "PostgreSQL",
      "RLS",
      "Zustand",
      "React Query",
      "Zod",
      "Next.js",
    ],
    metrics: [
      {
        value: "100+",
        label: {
          pl: "audytów budynków z raportem w Nautilu",
          en: "building audits with a report at Nautil",
        },
      },
      {
        value: "36",
        label: {
          pl: "audytów u klienta zewnętrznego",
          en: "audits at the external client",
        },
      },
      {
        value: "15 000+",
        label: {
          pl: "ocenionych wymogów",
          en: "requirements rated",
        },
      },
      {
        value: "27",
        label: {
          pl: "plików testowych na awarie",
          en: "test files covering failures",
        },
      },
    ],
    body: {
      pl: `
### Punkt wyjścia

Audyt dostępności budynku robi się na miejscu — często w piwnicy, na klatce schodowej albo w obiekcie, w którym zasięg jest szczątkowy. Poprzednia aplikacja nie radziła sobie z tym w ogóle: przy słabym połączeniu gubiła dane audytu praktycznie za każdym razem, a to oznaczało powtórny wyjazd w teren.

### Co zbudowałem

System składa się z trzech osobnych aplikacji, które razem obsługują cały cykl: zebranie danych w terenie, wygenerowanie dokumentu i pracę na wynikach przy komputerze.

**Odporność wysyłki.** Wysyłka ponawia się z wykładniczym backoffem i pełnym jitterem, z klasyfikacją błędów — problem sieci, 5xx i 429 kwalifikują się do ponowienia, 401, 403 i 413 nie, bo ponawianie ich nic nie da. Liczba równoległych żądań jest ograniczona, żeby telefon nie wyczerpał pamięci przy wysyłce kilkudziesięciu zdjęć.

**Przerwanie w połowie.** Osobny problem: system operacyjny potrafi ubić aplikację w trakcie wysyłki i wtedy nie wykonuje się żaden kod obsługi błędu. Po ponownym uruchomieniu aplikacja nie zgaduje, co się stało — sprawdza stan po stronie serwera. To istotne, bo istnieje okno, w którym serwer przyjął audyt, a odpowiedź nie zdążyła wrócić; komunikat „nie wysłano" byłby wtedy nieprawdą i audytorka wysłałaby wszystko drugi raz.

**Wielu klientów z jednej bazy kodu.** Kolorystyka, typografia, limity i uprawnienia pochodzą z konfiguracji, nie z osobnych gałęzi. Kolejnego klienta podłącza się ustawieniami. Konto audytora jest przypisane do urządzenia, żeby jeden dostęp nie krążył po firmie.

**Raport i plan likwidacji barier.** Po wysłaniu audytu serwer składa raport w Wordzie — stronę tytułową, tabele ocen z numeracją punktów, zdjęcia i zalecenia — i odkłada go na współdzielony dysk. Poprawki robi się w panelu, a raport generuje od nowa. Z niespełnionych wymogów powstaje też harmonogram likwidacji barier w arkuszu: działania, priorytety i szacunkowe koszty proponuje model AI na podstawie zaleceń z szablonu, a audytor je sprawdza.

### Efekt

Utrata danych przestała się zdarzać. Od maja 2026 Nautil robi w systemie swoje audyty budynków: do listopada 2026 ponad 100 z gotowym raportem, ponad 15 000 ocenionych wymogów i ponad 8000 zdjęć. Klient zewnętrzny korzysta z niego od marca 2026 we własnej instalacji i pod własną marką — w listopadzie 2026 miał 36 audytów i czterech audytorów z własnymi kontami. Płaci za wdrożenie, abonament i stanowiska; w ustaleniu tego modelu brałem udział.
`,
      en: `
### Starting point

A building accessibility audit is done on site — often in a basement, a stairwell or a place with barely any signal. The previous app could not handle that: on a weak connection it lost the audit data in practice every time, which meant driving out to the site again.

### What I built

The system is three separate applications covering the full cycle: collecting data in the field, generating the document and working on the results at a desk.

**Upload resilience.** Uploads retry with exponential backoff and full jitter, with error classification — network failures, 5xx and 429 are worth retrying, 401, 403 and 413 are not. The number of parallel requests is bounded so the phone does not run out of memory while sending dozens of photos.

**Interrupted mid-upload.** A separate problem: the operating system can kill the app during an upload, and then no error-handling code runs at all. On restart the app does not guess what happened — it checks the state on the server. That matters, because there is a window in which the server accepted the audit but the response never came back; a "not sent" message would be a lie, and the auditor would submit everything a second time.

**Several clients from one codebase.** Colours, typography, limits and permissions come from configuration rather than separate branches. Adding another client is a matter of settings. An auditor account is bound to a device, so a single login does not circulate around the company.

**The report and the barrier removal plan.** Once an audit is sent, the server assembles a Word report — title page, rating tables with numbered points, photos and recommendations — and puts it on a shared drive. Corrections are made in the panel and the report is generated again. Unmet requirements also produce a barrier removal schedule as a spreadsheet: an AI model proposes the actions, priorities and estimated costs from the template's recommendations, and the auditor reviews them.

### Outcome

Data loss stopped happening. Since May 2026 Nautil has run its own building audits in the system: by November 2026, over 100 with a finished report, over 15,000 requirements rated and over 8,000 photos. The external client has used it since March 2026 in its own installation, under its own brand — by November 2026 it had 36 audits and four auditors with their own accounts. It pays an implementation fee, a subscription and per-seat licences; I took part in setting that model.
`,
    },
    images: [
      {
        src: "/projects/audyty-architektoniczne/mobile-app.jpg",
        caption: {
          pl: "Aplikacja na telefon: kokpit z licznikiem audytów z licencji i audytem w toku, kategoria ze zdjęciami i przyciskiem do sklonowania obszaru, ocena wymogu ze standardowym zaleceniem z normy i pomiarem audytora.",
          en: "The phone app: the dashboard with the licence's audit counter and the audit in progress, a category with photos and a button to clone the area, and a requirement rated with the standard recommendation from the norm and the auditor's measurement.",
        },
      },
      {
        src: "/projects/audyty-architektoniczne/dashboard.webp",
        caption: {
          pl: "Pulpit panelu: liczba audytów, audyty w bieżącym miesiącu i te z błędem generowania raportu, wykres z ostatnich dwunastu miesięcy i użycie szablonów.",
          en: "The panel dashboard: audit counts, audits this month and those with a report generation error, a twelve-month chart and template usage.",
        },
      },
      {
        src: "/projects/audyty-architektoniczne/audit-list.webp",
        caption: {
          pl: "Lista audytów z wyszukiwaniem po budynku, adresie, autorze i szablonie oraz statusem synchronizacji z aplikacją.",
          en: "The audit list, searchable by building, address, author and template, with the sync status from the app.",
        },
      },
      {
        src: "/projects/audyty-architektoniczne/audit-categories.webp",
        caption: {
          pl: "Poprawki w audycie: kategorie z postępem ocen, zdjęciami i numerem punktu w raporcie. Ocenę, komentarz albo zdjęcie poprawia się tutaj, a raport generuje od nowa.",
          en: "Corrections in an audit: categories with rating progress, photos and their point number in the report. A rating, comment or photo is corrected here and the report is generated again.",
        },
      },
      {
        src: "/projects/audyty-architektoniczne/report.webp",
        caption: {
          pl: "Zakładka raportu: plik Worda na współdzielonym dysku, ostrzeżenie o nieocenionych wymogach, wybór oprawy dokumentu, ponowne generowanie i harmonogram likwidacji barier.",
          en: "The report tab: the Word file on a shared drive, a warning about unrated requirements, the choice of document layout, regeneration and the barrier removal schedule.",
        },
      },
      {
        src: "/projects/audyty-architektoniczne/template-editor.webp",
        caption: {
          pl: "Edytor szablonu budynku: kategorie, podkategorie i wymogi, a przy wymogu zalecenie, jego typ, kosztowność, czas i grupy osób, których bariera dotyczy.",
          en: "The building template editor: categories, subcategories and requirements, each with a recommendation, its type, cost, time and the groups of people the barrier affects.",
        },
      },
      {
        src: "/projects/audyty-architektoniczne/barrier-schedule.webp",
        caption: {
          pl: "Harmonogram likwidacji barier w arkuszu: działania z priorytetem, szacunkowym kosztem i dostępem alternatywnym. Działania i kwoty proponuje model AI na podstawie zaleceń z szablonu, a audytor je sprawdza.",
          en: "The barrier removal schedule as a spreadsheet: actions with a priority, an estimated cost and alternative access. An AI model proposes the actions and amounts from the template's recommendations, and the auditor reviews them.",
        },
      },
    ],
    imagesNote: {
      pl: "Zrzuty z wersji demonstracyjnej, z przykładowymi danymi.",
      en: "Screenshots from the demo version, with sample data.",
    },
    liveUrl: "https://panelarch.nautil.pl",
    repoIsPrivate: true,
  },

  /* ---------------------------------------------------------------- */
  {
    id: "panel-audytow-cyfrowych",
    year: { pl: "2025 — obecnie", en: "2025 — present" },
    title: {
      pl: "Panel audytów dostępności cyfrowej",
      en: "Digital accessibility audit platform",
    },
    summary: {
      pl: "Platforma, która zastąpiła generator raportów zbudowany w arkuszu Google. Korzysta z niej cały zespół audytorski, klienci mają osobny panel.",
      en: "A platform that replaced a report generator built in Google Sheets. Used by the whole audit team, with a separate panel for clients.",
    },
    role: {
      pl: "Projekt, wdrożenie i utrzymanie całości",
      en: "Design, implementation and maintenance of the whole system",
    },
    stack: [
      "Next.js",
      "React",
      "Prisma",
      "PostgreSQL",
      "NextAuth",
      "Google Cloud Storage",
      "Gemini",
      "Sentry",
      "Jest",
      "axe-core",
    ],
    metrics: [
      {
        value: "234",
        label: {
          pl: "audyty w pierwszym roku",
          en: "audits in the first year",
        },
      },
      {
        value: "8",
        label: {
          pl: "audytorów pracuje w panelu na co dzień",
          en: "auditors work in the panel day to day",
        },
      },
      {
        value: "20 → 5",
        label: {
          pl: "minut na wygenerowanie raportu",
          en: "minutes to generate a report",
        },
      },
      {
        value: "150",
        label: { pl: "plików testowych", en: "test files" },
      },
    ],
    body: {
      pl: `
### Punkt wyjścia

Audyty powstawały w arkuszu Google z dopisanym skryptem. Każda nowa funkcja oznaczała grzebanie w formułach, interfejs był powolny, a wygenerowanie gotowego raportu zajmowało dwadzieścia minut.

### Co zbudowałem

Aplikację webową, która przejęła cały proces: 103 endpointy, 24 modele danych, 95 migracji bazy w czternaście miesięcy.

**Stopniowa migracja zamiast skokowej.** Napisałem dwukierunkową synchronizację z arkuszem, żeby zespół mógł przechodzić na nowy panel we własnym tempie i wracać do starego procesu, gdyby coś nie zadziałało. Nikt nie musiał zaczynać poniedziałku od nowego narzędzia.

**Wsparcie AI oparte o własną bazę wiedzy.** Zbudowałem bazę z W3C Techniques i ACT Rules, z wyszukiwaniem wektorowym i uczeniem na przykładach wskazanych przez audytorów — podpowiedzi opierają się na tym, co zespół uznał za dobre, a nie na wiedzy ogólnej. Do tego licznik kosztów generacji i cache odpowiedzi, żeby wiadomo było, ile to realnie kosztuje.

**Dokumenty.** Raporty DOCX, arkusze, dokumenty VPAT, ocena deklaracji dostępności i sprawdzanie, czy zakres raportu pokrywa się z zakresem umowy. Kryteria WCAG 2.1 i 2.2 oraz EN 301 549.

**Od skanu do reaudytu.** Skaner axe-core sprawdza wybrane podstrony na serwerze, a do audytu trafiają tylko znaleziska zatwierdzone przez audytora. Audytować można też aplikacje mobilne i pliki: PDF panel sprawdza wstępnie w przeglądarce, łącznie z warunkami PDF/UA, bez wysyłania pliku na serwer. Reaudyt porównuje wynik z poprzednim audytem, a klient w swoim panelu zadaje pytania przy konkretnym błędzie i oznacza naprawy.

### Efekt

Czas generowania raportu spadł z dwudziestu minut do pięciu. Przy 234 audytach w pierwszym roku to około 58 godzin pracy audytorów, które wróciły do zespołu. W listopadzie 2026 w panelu pracowało ośmiu audytorów i było w nim 261 audytów — 194 stron internetowych i 67 aplikacji mobilnych — z ponad 6900 opisanymi błędami i ponad 120 ocenionymi deklaracjami dostępności. Nautil oferuje ten sam panel innym zespołom audytorskim jako Nautil Control.
`,
      en: `
### Starting point

Audits were produced in a Google Sheet with a script bolted on. Every new feature meant digging through formulas, the interface was slow, and producing a finished report took twenty minutes.

### What I built

A web application that took over the whole process: 103 API endpoints, 24 data models and 95 database migrations over fourteen months.

**Gradual migration rather than a cutover.** I wrote two-way synchronisation with the spreadsheet so the team could move at its own pace and fall back to the old process if something went wrong. Nobody had to start a Monday with a new tool.

**AI support built on an in-house knowledge base.** I compiled a knowledge base from W3C Techniques and ACT Rules, with vector search and few-shot learning on examples chosen by the auditors — suggestions draw on what the team considered good, not on general knowledge. Plus generation cost tracking and response caching, so the running cost is visible.

**Documents.** DOCX reports, spreadsheets, VPAT documents, accessibility statement assessment, and checking that the report scope matches the contract scope. WCAG 2.1 and 2.2 criteria, and EN 301 549.

**From scan to re-audit.** An axe-core scanner checks selected subpages on the server, and only findings the auditor approves go into the audit. Mobile apps and files can be audited too: the panel pre-checks a PDF in the browser, including the PDF/UA conditions, without sending the file to the server. A re-audit compares the result with the previous audit, and the client asks questions about a specific error and marks fixes in their own panel.

### Outcome

Report generation dropped from twenty minutes to five. Across 234 audits in the first year that is roughly 58 hours of auditor time returned to the team. In November 2026 eight auditors worked in the panel, and it held 261 audits — of 194 websites and 67 mobile apps — with over 6,900 described errors and over 120 assessed accessibility statements. Nautil offers the same panel to other audit teams as Nautil Control.
`,
    },
    images: [
      {
        src: "/projects/panel-audytow-cyfrowych/error-list.jpg",
        caption: {
          pl: "Lista błędów audytu: liczniki według wagi i błędy pogrupowane według zasad WCAG — z numerem, obszarem strony, miniaturą zrzutu i stanem naprawy. Nad tabelą skaner automatyczny i narzędzia AI.",
          en: "The audit's error list: counters by severity and errors grouped by WCAG principle — with a number, page area, screenshot thumbnail and fix status. Above the table, the automatic scanner and the AI tools.",
        },
      },
      {
        src: "/projects/panel-audytow-cyfrowych/error-dialog.webp",
        caption: {
          pl: "Okno błędu: zrzuty strony z zaznaczeniem, kryteria WCAG, waga, obszar i rola osoby, która ma błąd naprawić. Opis i sposób naprawy napisało AI, audytor je sprawdza.",
          en: "An error window: annotated page screenshots, WCAG criteria, severity, area and the role of whoever should fix it. The description and fix guidance were written by AI; the auditor reviews them.",
        },
      },
      {
        src: "/projects/panel-audytow-cyfrowych/criteria.webp",
        caption: {
          pl: "Kryteria sukcesu WCAG 2.2 AA przeliczane z listy błędów: spełnione, niespełnione i niedotyczące, z błędami przypisanymi do każdego kryterium.",
          en: "WCAG 2.2 AA success criteria recalculated from the error list: met, not met and not applicable, with the errors assigned to each criterion.",
        },
      },
      {
        src: "/projects/panel-audytow-cyfrowych/statement-check.webp",
        caption: {
          pl: "Automatyczne sprawdzenie deklaracji dostępności: braki w elementach wymaganych przez art. 10 ustawy i w strukturze deklaracji. Werdykt, który trafia do raportu, zatwierdza audytor.",
          en: "Automatic check of an accessibility statement: gaps in the elements required by Article 10 of the Polish act and in the statement's structure. The verdict that goes into the report is approved by the auditor.",
        },
      },
      {
        src: "/projects/panel-audytow-cyfrowych/recipient-summary.webp",
        caption: {
          pl: "Wynik audytu w panelu klienta: procent zgodności, rozkład wag błędów i najczęściej naruszane wytyczne — te same dane co u audytora, tylko do odczytu.",
          en: "The audit result in the client panel: the conformance percentage, the severity breakdown and the most frequently failed guidelines — the same data the auditor sees, read-only.",
        },
      },
      {
        src: "/projects/panel-audytow-cyfrowych/recipient-overview.webp",
        caption: {
          pl: "Zestawienie audytów w panelu klienta: mediana zgodności, błędy oznaczone jako naprawione i postęp napraw w każdym audycie.",
          en: "The summary of audits in the client panel: median conformance, errors marked as fixed and the fixing progress of each audit.",
        },
      },
    ],
    imagesNote: {
      pl: "Zrzuty z wersji demonstracyjnej, z przykładowymi danymi.",
      en: "Screenshots from the demo version, with sample data.",
    },
    liveUrl: "https://panel.nautil.pl",
    repoIsPrivate: true,
  },

  /* ---------------------------------------------------------------- */
  {
    id: "panel-izby",
    year: { pl: "2025 — obecnie", en: "2025 — present" },
    title: {
      pl: "Panel zarządzania izbą gospodarczą",
      en: "Industry association management panel",
    },
    summary: {
      pl: "System prowadzenia członkostwa izby: nabór z podpisem kwalifikowanym, komunikaty, wydarzenia, certyfikaty i integracja ze stroną klienta.",
      en: "A system for running an association's membership: applications with a qualified e-signature, announcements, events, certificates and integration with the client's website.",
    },
    role: {
      pl: "Projekt, wdrożenie, kontakt z klientem",
      en: "Design, implementation, direct client contact",
    },
    stack: [
      "Next.js",
      "Prisma",
      "PostgreSQL",
      "BullMQ",
      "Redis",
      "PM2",
      "docxtemplater",
      "pdf-lib",
      "PHP",
    ],
    metrics: [
      {
        value: "192",
        label: {
          pl: "firmy członkowskie w bazie",
          en: "member companies in the database",
        },
      },
      {
        value: "3 h → 3 s",
        label: {
          pl: "na komplet dokumentów przy przyjęciu członka",
          en: "to prepare the documents when admitting a member",
        },
      },
      {
        value: "33",
        label: { pl: "modele danych", en: "data models" },
      },
      {
        value: "50",
        label: { pl: "migracji bazy", en: "database migrations" },
      },
    ],
    body: {
      pl: `
### Punkt wyjścia

Izba prowadziła sprawy członkowskie ręcznie: dokumenty w Wordzie, numeracja zgłoszeń pilnowana na piechotę, komunikacja rozsypana po skrzynkach mailowych. Przy blisko dwustu firmach członkowskich to przestaje się skalować.

### Co zbudowałem

**Nabór.** Kandydat wypełnia formularz, system generuje deklarację w PDF. Kandydat podpisuje ją podpisem kwalifikowanym i odsyła, a aplikacja weryfikuje obecność podpisu, zanim zgłoszenie trafi do administratora. Przyjęcie kandydata to jedno kliknięcie: panel nadaje numer członka, składa komplet pism PDF z datą uchwały, zakłada konto z danymi dostępowymi i wysyła wszystko z mailem powitalnym — trzy sekundy zamiast trzech godzin pracy biura.

**Komunikaty i masowa wysyłka.** Komunikat przechodzi od szkicu przez zatwierdzenie do wysyłki i dostaje numer, a roczny spis składa się sam. Maile do wszystkich członków idą przez kolejkę na Redisie, obsługiwaną przez osobny proces. Jest log wysyłek i wznawianie po restarcie — wysyłka do dwustu odbiorców nie może zależeć od tego, czy ktoś nie zrestartuje serwera w złym momencie.

**Wydarzenia i certyfikaty.** Rejestracje z ceną, którą panel ustala sam po NIP-ie firmy — dla członków, dla pozostałych i z pulą bezpłatnych miejsc na firmę — do tego lista rezerwowa, statusy płatności i mailingi do uczestników. Certyfikaty dla wszystkich uczestników naraz, z własną numeracją, która musi być ciągła i niepowtarzalna, i z poprawną odmianą „uczestniczył / uczestniczyła”.

**Integracja ze stroną klienta.** Napisałem wtyczkę do WordPressa, która pobiera z panelu listę członków i zapisy na wydarzenia i pokazuje je na publicznej stronie izby. Dane są dzięki temu w jednym miejscu, a strona nie wymaga ręcznej aktualizacji.

### Jak pracowałem

To projekt na zamówienie klienta zewnętrznego. Brałem udział w przygotowaniu oferty i prowadzę bieżące ustalenia bezpośrednio z izbą — bez pośrednika po drodze.

Projekt zrobiony dla jednej izby stał się produktem: Nautil oferuje go innym izbom i stowarzyszeniom jako Nautil Hub.
`,
      en: `
### Starting point

The association ran its membership by hand: Word documents, application numbering tracked manually, communication scattered across mailboxes. At close to two hundred member companies that stops scaling.

### What I built

**Applications.** A candidate fills in a form and the system generates a declaration as a PDF. The candidate signs it with a qualified e-signature and sends it back, and the application verifies that the signature is present before the submission reaches an administrator. Admitting a member is one click: the panel assigns a member number, assembles the full set of PDF letters with the resolution date, creates the account with its credentials and sends it all with a welcome email — three seconds instead of three hours of office work.

**Announcements and bulk mail.** An announcement goes from draft through approval to sending and gets a number, and the yearly index builds itself. Messages to all members go through a Redis-backed queue handled by a separate worker process, with a send log and resumption after a restart — a send to two hundred recipients cannot depend on nobody restarting the server at the wrong moment.

**Events and certificates.** Registrations priced by the panel itself from the company's tax ID — member rate, non-member rate and a pool of free places per company — plus a waiting list, payment statuses and mailings to attendees. Certificates for all attendees at once, with their own numbering, which has to stay continuous and unique, and the correct grammatical gender in the Polish wording.

**Integration with the client's website.** I wrote a WordPress plugin that pulls the member list and event sign-ups from the panel and displays them on the association's public site, so the data lives in one place and the website needs no manual updating.

### How I worked

This was built to order for an external client. I took part in preparing the offer and handle day-to-day arrangements directly with the association, with no intermediary.

A project built for one association became a product: Nautil offers it to other chambers and associations as Nautil Hub.
`,
    },
    images: [
      {
        src: "/projects/panel-izby/submissions.jpg",
        caption: {
          pl: "Panel biura izby: liczba zgłoszeń, członków i plików wspólnych, zakładki modułów i zgłoszenia ze statusami — w trakcie, zweryfikowane, przyjęte.",
          en: "The association office's panel: the number of applications, members and shared files, module tabs and applications with their status — in progress, verified, accepted.",
        },
      },
      {
        src: "/projects/panel-izby/forms.jpg",
        caption: {
          pl: "Platforma formularzy izby: deklaracja członkowska, wniosek o patronat i dwie ankiety konkursowe — każdy formularz z własnym obiegiem.",
          en: "The association's forms platform: a membership declaration, a patronage request and two competition surveys — each form with its own workflow.",
        },
      },
      {
        src: "/projects/panel-izby/declaration.webp",
        caption: {
          pl: "Deklaracja członkowska w pięciu krokach, z zapisem postępu.",
          en: "The membership declaration in five steps, with progress saved.",
        },
      },
      {
        src: "/projects/panel-izby/events.webp",
        caption: {
          pl: "Szkolenia i konferencje: status, termin, limit miejsc i liczba zgłoszeń przy każdym wydarzeniu.",
          en: "Trainings and conferences: status, date, seat limit and number of registrations for each event.",
        },
      },
      {
        src: "/projects/panel-izby/event-registrations.webp",
        caption: {
          pl: "Zapisy na konferencję: potwierdzone zgłoszenia, lista rezerwowa i wpłaty. Cenę — dla członka albo bezpłatną z puli firmy — panel ustala sam po NIP-ie.",
          en: "Conference registrations: confirmed sign-ups, the waiting list and payments. The panel sets the price — member rate or a free place from the company's pool — from the tax ID.",
        },
      },
      {
        src: "/projects/panel-izby/member-panel.webp",
        caption: {
          pl: "Panel członka: prośba o sprawdzenie danych firmy, pliki indywidualne — dokumenty przyjęcia, faktura za składkę — i pliki wspólne izby.",
          en: "The member panel: a request to check the company details, individual files — admission documents, the membership fee invoice — and the association's shared files.",
        },
      },
    ],
    imagesNote: {
      pl: "Zrzuty z wersji demonstracyjnej, z przykładowymi danymi.",
      en: "Screenshots from the demo version, with sample data.",
    },
    liveUrl: "https://panel-izba.nautil.pl/",
    liveIsOpen: true,
    repoIsPrivate: true,
  },

  /* ---------------------------------------------------------------- */
  // --- UKRYTE: Produkt Hub. Odkomentuj ponizszy blok, aby przywrocic. ---
//   {
//     id: "produkt-hub",
//     year: { pl: "2026 — obecnie", en: "2026 — present" },
//     title: {
//       pl: "Produkt Hub — dobór produktów oparty o RAG",
//       en: "Produkt Hub — RAG-based product selection",
//     },
//     summary: {
//       pl: "Projekt własny. Użytkownik opisuje swój problem zwykłym językiem, a narzędzie dobiera z katalogu producenta pojedyncze produkty i całe systemy powłok.",
//       en: "A personal project. The user describes their problem in plain language and the tool selects individual products and complete coating systems from the manufacturer's catalogue.",
//     },
//     role: { pl: "Projekt własny, całość", en: "Personal project, end to end" },
//     stack: [
//       "Next.js",
//       "React",
//       "TypeScript",
//       "Supabase",
//       "pgvector",
//       "Gemini",
//       "PostgreSQL",
//     ],
//     metrics: [
//       {
//         value: "2",
//         label: {
//           pl: "metody wyszukiwania w jednym rankingu",
//           en: "search methods in one ranking",
//         },
//       },
//       {
//         value: "0,645",
//         label: {
//           pl: "próg trafności odpowiedzi",
//           en: "answer relevance threshold",
//         },
//       },
//       {
//         value: "4",
//         label: { pl: "języki interfejsu", en: "interface languages" },
//       },
//     ],
//     body: {
//       pl: `
// ### Skąd pomysł
// 
// Rozmawiałem ze słoweńskim producentem chemii budowlanej i po przejrzeniu jego strony doszedłem do wniosku, że katalog jest nie do przejścia dla kogoś spoza branży. Rzadko wybiera się jeden produkt — zwykle trzeba złożyć system z trzech, a bez wiedzy fachowej nie wiadomo, od czego zacząć.
// 
// ### Co zbudowałem
// 
// **Wyszukiwanie hybrydowe.** Zapytanie idzie równolegle przez wyszukiwanie wektorowe po znaczeniu i pełnotekstowe po słowach. Dwa niezależne rankingi scalam metodą Reciprocal Rank Fusion, więc słabość jednej metody nadrabia druga — semantyka radzi sobie z opisem problemu, pełnotekstowe z konkretnymi symbolami produktów.
// 
// **Narzędzie, które nie zgaduje.** Jeśli najlepsze dopasowanie jest poniżej progu trafności, narzędzie nie wypycha wyników na siłę. Mówi, że nie ma trafnego dopasowania, i podpowiada, co doprecyzować — na przykład podłoże i środowisko. To była świadoma decyzja: pewna, ale błędna odpowiedź jest w tym zastosowaniu gorsza niż brak odpowiedzi.
// 
// **Dane i wdrożenie.** Cały potok od karty technicznej producenta w PDF, przez czyszczenie, po indeksowanie. Baza jest wielodostępna z Row Level Security od pierwszego dnia — anonimowy użytkownik widzi wyłącznie publiczny katalog, a zapytania ofertowe czyta tylko serwer. Jest też wersja do osadzenia na stronie klienta i interfejs w czterech językach.
// 
// ### Gdzie to jest
// 
// Demo jest publiczne i działa bez logowania. Producent zapytał o wdrożenie u siebie, model rozliczeń i integrację z własnymi narzędziami — rozmowy trwają.
// `,
//       en: `
// ### Where it came from
// 
// I was talking to a Slovenian construction chemicals manufacturer, and after going through their website I concluded the catalogue is impenetrable for anyone outside the trade. You rarely pick a single product — usually you have to assemble a system of three, and without domain knowledge there is no obvious place to start.
// 
// ### What I built
// 
// **Hybrid search.** A query runs through vector search by meaning and full-text search by words in parallel. The two independent rankings are merged with Reciprocal Rank Fusion, so each method covers the other's weakness — semantics handles a described problem, full-text handles specific product codes.
// 
// **A tool that does not guess.** If the best match falls below the relevance threshold, the tool does not push results anyway. It says there is no good match and suggests what to specify — the substrate and the environment, for instance. That was a deliberate decision: in this context a confident wrong answer is worse than no answer.
// 
// **Data and deployment.** The full pipeline from the manufacturer's technical data sheets in PDF, through cleaning, to indexing. The database is multi-tenant with Row Level Security from day one — anonymous users see only the public catalogue, and enquiries are readable by the server alone. There is also an embeddable version for the client's website and an interface in four languages.
// 
// ### Where it is
// 
// The demo is public and works without logging in. The manufacturer asked about deploying it, the commercial model and integration with their own tools — talks are ongoing.
// `,
//     },
//     images: [],
//     liveUrl: "https://produkt-hub.vercel.app",
//     liveIsOpen: true,
//     repoIsPrivate: true,
//   },
  /* ---------------------------------------------------------------- */
  {
    id: "sklep-pasmanteria",
    year: { pl: "2025 — obecnie", en: "2025 — present" },
    title: {
      pl: "Sklep B2B hurtowni pasmanteryjnej",
      en: "B2B store for a haberdashery wholesaler",
    },
    summary: {
      pl: "Przeniesienie hurtowni z PrestaShopu na WooCommerce i spięcie sklepu z magazynem RAKS. Dwadzieścia dwa tysiące produktów, sprzedaż wyłącznie firmom, przepięcie bez utraty zamówień.",
      en: "Moving a wholesaler from PrestaShop to WooCommerce and wiring the store to the RAKS warehouse system. Twenty-two thousand products, business customers only, cut over without losing orders.",
    },
    role: {
      pl: "Prowadzenie całości: rozpoznanie, dobór narzędzi i wykonawców, integracja, kod, przepięcie i utrzymanie",
      en: "Ownership of the whole project: research, choosing tools and vendors, integration, code, cutover and maintenance",
    },
    stack: [
      "WooCommerce",
      "WordPress",
      "PHP",
      "MySQL",
      "B2BKing",
      "RAKS SQL",
      "Firebird",
      "LiteSpeed",
      "Redis",
    ],
    metrics: [
      {
        value: "22 000",
        label: { pl: "produktów w katalogu", en: "products in the catalogue" },
      },
      {
        value: "6 200",
        label: { pl: "kont klientów B2B", en: "B2B customer accounts" },
      },
      {
        value: "5,9 → 1,2 s",
        label: { pl: "wczytanie panelu sklepu", en: "store admin load time" },
      },
      {
        value: "21 000",
        label: {
          pl: "przekierowań ze starych adresów",
          en: "redirects from old URLs",
        },
      },
    ],
    body: {
      pl: `
### Punkt wyjścia

Hurtownia pasmanteryjna sprzedająca wyłącznie firmom — nici, włóczki, taśmy, guziki. Sklep stał na PrestaShopie, był przestarzały i działał wolno, a prawda o stanach i cenach żyła w magazynie RAKS SQL na serwerze w siedzibie klienta. Trzeba było przenieść sklep na WooCommerce, zachować dwustronną wymianę z magazynem i nie zatrzymać przy tym firmy, która przyjmuje kilkanaście zamówień dziennie.

### Co zrobiłem

**Rozpoznanie i dobór wykonawców.** Ustaliłem, jak przeprowadzić migrację, a potem znalazłem i poprowadziłem firmy do tych części, których nie chciałem brać na siebie w pojedynkę: przeniesienia bazy z PrestaShopu i integracji z RAKS. Znalazłem też wtyczkę dającą sklepowi tryb hurtowy i nowy hosting spełniający wymagania katalogu tej wielkości. Import katalogu i kont klientów ze starego sklepu ruszył w październiku 2025.

**Warstwa logiczna sklepu.** Ceny netto ukryte przed niezalogowanymi, rejestracja z numerem NIP i ręczną weryfikacją konta, rabaty progowe, minimalne ilości i wielokrotności sprzedaży, własne statusy zamówień, strefy wysyłki. Część z tego nie dała się ustawić klikaniem — dopisywałem własne fragmenty w PHP.

**Integracja z magazynem.** Integrator to zamknięte oprogramowanie zewnętrznej firmy: część w PHP po stronie sklepu, część jako skompilowana usługa na serwerze klienta. Mimo że środowisko było mi nieznane, wchodziłem w ten kod i naprawiałem błędy blokujące sprzedaż, odnotowując każdą zmianę, żeby dało się ją odtworzyć po aktualizacji. Tak zamknięte zostały między innymi zamówienia nietrafiające do magazynu, numer NIP z przedrostkiem „PL" zakładający istniejącego klienta jako nowego kontrahenta, rabat hurtowy nieschodzący z faktury i grosze różnicy między sklepem a dokumentem sprzedaży.

**Przepięcie.** Stary sklep działał i przyjmował zamówienia do ostatniego dnia. Pierwsze uruchomienie 15 czerwca 2026 wycofałem tego samego dnia, bo integrator przestał przekazywać dane do magazynu — ruch wrócił na stary sklep i klienci nie odczuli przerwy. Po dwóch dniach przyczyna była znaleziona: dwie wersje sterownika bazy w jednym katalogu. 18 czerwca sklep ruszył produkcyjnie.

**Wydajność.** Sklep działał wolno i w panelu, i dla klientów. Pomiary rozdzieliły to na dwa niezależne problemy i obaliły osiem powszechnych podejrzeń, w tym te o zbyt dużej bazie i nadmiarze wtyczek. Panel zszedł z 5,9 do 1,2 sekundy po przeniesieniu sprawdzania aktualizacji do zadania w tle, a najcięższe zapytanie katalogu z 422 do 23 milisekund po dołożeniu brakujących indeksów.

**Porządki po migracji.** Ze starego sklepu przyjechały rzeczy, które ujawniły się dopiero miesiące później: uśpione promocje ożywające przy każdym zapisie produktu — ponad 1500 realnych przecen ukrytych wśród 34 tysięcy pustych wpisów; blisko 2000 wariantów kolorystycznych z zamrożonym stanem „brak"; 118 kont klientów założonych już po wykonaniu kopii bazy. Ponad 21 tysięcy starych adresów produktów i kategorii przekierowałem na nowe.

### Jak pracowałem

To najmniej programistyczny z moich projektów i najbardziej rozciągnięty poza kod. Praca polegała w dużej mierze na rozpoznaniu, doborze i prowadzeniu wykonawców, wchodzeniu w cudze zamknięte środowisko i odpowiadaniu za przepięcie działającego biznesu. Nadzorowałem też wykonanie warstwy wizualnej przez innych pracowników firmy. Firma od migracji i integracji dowoziła nierówno, więc znaczną część przenoszenia i porównywania danych wykonałem sam.
`,
      en: `
### Starting point

A haberdashery wholesaler selling to businesses only — threads, yarns, tapes, buttons. The store ran on PrestaShop, was dated and slow, while the truth about stock and prices lived in RAKS SQL, a warehouse system on a server at the client's premises. The store had to move to WooCommerce, keep the two-way exchange with the warehouse, and not stop a company taking a dozen-odd orders a day.

### What I did

**Research and choosing vendors.** I worked out how to run the migration, then found and directed the firms for the parts I did not want to carry alone: moving the database off PrestaShop and integrating with RAKS. I also found the plugin that gives the store a wholesale mode, and new hosting that could carry a catalogue of this size. The import of the catalogue and customer accounts from the old store started in October 2025.

**The store's logic.** Net prices hidden from anonymous visitors, registration with a tax ID and manual account approval, tiered discounts, minimum quantities and sale multiples, custom order statuses, shipping zones. Some of it could not be configured by clicking — I wrote my own PHP snippets for those.

**Warehouse integration.** The connector is closed third-party software: part PHP on the store side, part a compiled service on the client's server. Although the environment was unfamiliar to me, I went into that code and fixed the faults that were blocking sales, recording every change so it could be reapplied after an update. That closed, among others, orders never reaching the warehouse, a tax ID carrying a "PL" prefix registering an existing customer as a new one, wholesale discounts missing from invoices, and penny-level differences between the store and the sales document.

**The cutover.** The old store kept running and taking orders until the last day. I rolled back the first go-live on 15 June 2026 the same day, because the connector stopped passing data to the warehouse — traffic returned to the old store and customers noticed no interruption. Two days later the cause was found: two versions of a database driver in one directory. On 18 June the store went live for good.

**Performance.** The store was slow both in the admin and for customers. Measurement split that into two independent problems and disproved eight common suspicions, including the ones about an oversized database and too many plugins. The admin went from 5.9 to 1.2 seconds once update checks moved to a background job, and the heaviest catalogue query from 422 to 23 milliseconds once the missing indexes were added.

**Cleaning up after the migration.** Things arrived from the old store and surfaced only months later: dormant promotions that woke up whenever a product was saved — over 1,500 real markdowns hidden among 34,000 empty records; close to 2,000 colour variants frozen as out of stock; 118 customer accounts created after the database copy was taken. I redirected over 21,000 old product and category URLs to their new addresses.

### How I worked

This is the least code-heavy of my projects and the one that reached furthest beyond code. Much of the work was research, selecting and directing vendors, working inside someone else's closed environment, and owning the cutover of a running business. I also supervised the visual layer, which was built by colleagues at my company. The migration and integration vendor delivered unevenly, so I did a large share of the data transfer and verification myself.
`,
    },
    images: [
      {
        src: "/projects/pasmanteria/sklep-1.jpg",
        caption: {
          pl: "Strona główna. Nad katalogiem informacja, że hurtownia sprzedaje wyłącznie podmiotom gospodarczym.",
          en: "Home page. A notice above the catalogue states the wholesaler sells to businesses only.",
        },
      },
      {
        src: "/projects/pasmanteria/sklep-2.webp",
        caption: {
          pl: "Kategoria włóczek. Katalog ma 34 kategorie z zagnieżdżonymi podkategoriami.",
          en: "A yarn category. The catalogue has 34 categories with nested subcategories.",
        },
      },
      {
        src: "/projects/pasmanteria/sklep-3.webp",
        caption: {
          pl: "Lista produktów po zalogowaniu. Ceny netto przy każdym kaflu, a nad katalogiem pasek liczący, ile brakuje do rabatu hurtowego.",
          en: "Product listing after logging in. Net prices on every tile, and above the catalogue a bar counting how much is left to the wholesale discount.",
        },
      },
      {
        src: "/projects/pasmanteria/sklep-4.webp",
        caption: {
          pl: "Karta produktu. Cena zasłonięta do momentu zalogowania — tak działa cały sklep.",
          en: "Product page. The price stays hidden until login — that is how the whole store works.",
        },
      },
      {
        src: "/projects/pasmanteria/sklep-5.webp",
        caption: {
          pl: "Widok mobilny listy produktów.",
          en: "Mobile view of the product listing.",
        },
      },
      {
        src: "/projects/pasmanteria/sklep-produkt.webp",
        caption: {
          pl: "Karta produktu po zalogowaniu: cena netto, a pod opisem lista kolorów — każdy ma własną cenę, stan magazynowy i pole ilości.",
          en: "Product page after logging in: the net price, and below the description the colour list — each with its own price, stock level and quantity field.",
        },
      },
    ],
  },

];

/* ================================================================== */

export const personalInfo = {
  name: "Bartosz Rezmer",
  email: "bartoszrezmer20@gmail.com",
  github: "https://github.com/Rezmii",
  linkedin: "https://www.linkedin.com/in/bartosz-rezmer/",
  avatarUrl: "/avatar.jpg",
  cv: { pl: "/cv.pdf", en: "/cv-en.pdf" } as L,
  role: { pl: "Software Developer", en: "Software Developer" } as L,
  intro: {
    pl: "Tworzę oprogramowanie dla firm: panele webowe, aplikacje mobilne do pracy w terenie i narzędzia, które same przygotowują dokumenty, a także integracje i wdrożenia AI. Dwa z systemów, które zbudowałem, kupują klienci zewnętrzni. Pracuję samodzielnie i z klientami rozmawiam bezpośrednio — od ustalenia wymagań po uruchomienie i późniejsze zmiany.",
    en: "I build software for businesses: web panels, mobile apps for field work and tools that prepare documents on their own, as well as AI integrations and implementations. Two of the systems I built are sold to external clients. I work independently and deal with clients directly — from setting requirements through launch to the changes that come later.",
  } as L,
};

/* ================================================================== */

export const ui: Record<string, L> = {
  projectsHeading: { pl: "Projekty", en: "Projects" },
  projectsNote: {
    pl: "Kod większości z nich jest zamknięty — poniżej opisy, liczby i zrzuty ekranu.",
    en: "Most of the code is proprietary — below are write-ups, numbers and screenshots.",
  },
  cvLink: { pl: "CV (PDF)", en: "Résumé (PDF)" },
  /** linijka na obrazku podglądu linku do strony głównej (opengraph-image.tsx) — jak w opisie strony */
  ogTagline: { pl: "Opisy projektów, liczby i zrzuty ekranu", en: "Project write-ups, numbers and screenshots" },
  backToIndex: { pl: "Wszystkie projekty", en: "All projects" },
  role: { pl: "Rola", en: "Role" },
  stack: { pl: "Technologie", en: "Stack" },
  liveOpen: { pl: "Otwórz demo", en: "Open the demo" },
  liveClosed: { pl: "Aplikacja produkcyjna", en: "Production app" },
  liveClosedNote: { pl: "wymaga logowania", en: "requires a login" },
  repoPrivate: { pl: "Repozytorium prywatne", en: "Private repository" },
  screenshots: { pl: "Zrzuty ekranu", en: "Screenshots" },
  galleryHint: { pl: "Kliknij, aby powiększyć", en: "Click to enlarge" },
  close: { pl: "Zamknij", en: "Close" },
  prev: { pl: "Poprzedni", en: "Previous" },
  next: { pl: "Następny", en: "Next" },
  footerNote: {
    pl: "Strona zbudowana w Next.js. Kod jest publiczny.",
    en: "Built with Next.js. The source is public.",
  },
};
