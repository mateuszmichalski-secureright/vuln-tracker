# VulnTracker

Prosta aplikacja webowa do zgłaszania podatności w systemach IT i śledzenia ich naprawy. Projekt zaliczeniowy.

Technologie: Next.js (App Router), TypeScript, Tailwind CSS, Prisma, SQLite.

## Uruchomienie

Wymagany Node.js 22.18 lub nowszy.

```bash
npm install
cp .env.example .env
npm run setup
npm run dev
```

Aplikacja działa pod adresem http://localhost:3000.

`npm run setup` tworzy bazę danych i dodaje konta testowe, a `npm run db:reset` czyści bazę i dodaje je od nowa.

## Konta testowe

Hasło do wszystkich kont: `Demo123!`

| E-mail | Rola |
| --- | --- |
| admin@vulntracker.local | Administrator |
| analityk@vulntracker.local | Analityk bezpieczeństwa |
| developer@vulntracker.local | Developer |

Można też założyć własne konto – dostaje rolę Developer.

## Plan etapów

1. Szkielet projektu, baza danych, rejestracja i logowanie – [raport](docs/raport-etap-1.md)
2. Systemy i podatności (priorytety, statusy, przypisywanie osób)
3. Komentarze, wyszukiwanie i filtry, uprawnienia zależne od roli, usuwanie
4. Pulpit ze statystykami, zmiana ról przez administratora, poprawki i dokumentacja końcowa
