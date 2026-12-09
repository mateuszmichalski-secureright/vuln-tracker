# VulnTracker

Prosta aplikacja webowa do zgłaszania podatności w systemach IT i śledzenia ich naprawy. Projekt zaliczeniowy.

Technologie: Next.js (App Router), TypeScript, Tailwind CSS, Prisma, SQLite.

## Co już działa (etap 2 z 4)

- rejestracja, logowanie i wylogowanie
- role użytkowników: administrator, analityk bezpieczeństwa, developer
- systemy: lista, dodawanie i edycja
- podatności: lista, zgłaszanie, szczegóły i edycja – priorytet, status naprawy, osoba przypisana, termin naprawy

## Uruchomienie

### W przeglądarce, bez instalowania (GitHub Codespaces)

Wystarczy konto na GitHubie (może być darmowe):

**[Otwórz w GitHub Codespaces](https://codespaces.new/mateuszmichalski-secureright/vuln-tracker?quickstart=1)**

1. Kliknij link, a potem **Create codespace** (przy kolejnym wejściu: **Resume this codespace**).
2. Poczekaj kilka minut – instalują się zależności i powstaje baza z danymi testowymi. Potem otworzy się edytor, a w terminalu uruchomi się aplikacja.
3. Gdy pojawi się komunikat o aplikacji na porcie 3000, kliknij **Open in Browser** (po polsku: **Otwórz w przeglądarce**). Jeśli komunikat zniknął, otwórz na dole edytora zakładkę **PORTS** (**PORTY**) i kliknij ikonę globusa przy porcie 3000.
4. Na stronie logowania kliknij np. „Wejdź jako administrator”.

Codespace działa w ramach darmowego miesięcznego limitu konta, które go utworzyło. Zatrzymuje się sam po 30 minutach bezczynności, a usunąć go można na stronie https://github.com/codespaces.

### Na własnym komputerze

Wymagany Node.js 22.18 lub nowszy.

```bash
npm install
cp .env.example .env
npm run setup
npm run dev
```

Aplikacja działa pod adresem http://localhost:3000.

`npm run setup` tworzy bazę danych i dodaje dane testowe (konta, systemy i podatności), a `npm run db:reset` czyści bazę i dodaje je od nowa.

## Konta testowe

Na stronie logowania są przyciski „Wejdź jako …”, które logują na konta testowe bez wpisywania hasła (działają tylko w trybie deweloperskim, czyli po `npm run dev`).

Hasło do wszystkich kont: `Demo123!`

| E-mail | Rola |
| --- | --- |
| admin@vulntracker.local | Administrator |
| analityk@vulntracker.local | Analityk bezpieczeństwa |
| developer@vulntracker.local | Developer |

Można też założyć własne konto – dostaje rolę Developer.

## Plan etapów

1. Szkielet projektu, baza danych, rejestracja i logowanie – [raport](docs/raport-etap-1.md)
2. Systemy i podatności (priorytety, statusy, przypisywanie osób) – [raport](docs/raport-etap-2.md)
3. Komentarze, wyszukiwanie i filtry, uprawnienia zależne od roli, usuwanie
4. Pulpit ze statystykami i listą „Moje zadania”, zmiana ról przez administratora, poprawki i dokumentacja końcowa
