# Raport z etapu 1

## Co zostało zrobione

- utworzenie projektu Next.js (TypeScript, Tailwind CSS, ESLint)
- baza danych SQLite obsługiwana przez Prismę, tabele: `User`, `Session`, `System`, `Vulnerability`
- rejestracja konta (nowe konto dostaje rolę Developer)
- logowanie i wylogowanie – hasła zapisywane jako skrót scrypt z solą, sesja zapisana w bazie i w ciasteczku httpOnly
- strony aplikacji dostępne tylko po zalogowaniu
- role użytkowników: administrator, analityk bezpieczeństwa, developer
- skrypt z danymi testowymi (konta z różnymi rolami)

## Plan na etap 2

- lista systemów, dodawanie i edycja systemów
- zgłaszanie podatności: system, priorytet, status, osoba przypisana, termin naprawy
- lista podatności i strona ze szczegółami
