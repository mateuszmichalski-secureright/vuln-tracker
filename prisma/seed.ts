// Dane testowe: konta użytkowników, systemy i przykładowe podatności.
// Uruchomienie: npm run db:seed (uwaga: usuwa dotychczasowe dane)
import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client";
import { hashPassword } from "../src/lib/password";

const prisma = new PrismaClient({
  adapter: new PrismaBetterSqlite3({ url: process.env.DATABASE_URL ?? "file:./prisma/dev.db" }),
});

// wspólne hasło wszystkich kont testowych (podane w README)
const PASSWORD = "Demo123!";

// termin naprawy za podaną liczbę dni (sama data, bez godziny)
function inDays(days: number) {
  const date = new Date();
  date.setUTCHours(0, 0, 0, 0);
  date.setUTCDate(date.getUTCDate() + days);
  return date;
}

async function main() {
  // najpierw podatności, bo odwołują się do systemów i użytkowników
  await prisma.vulnerability.deleteMany();
  await prisma.system.deleteMany();
  await prisma.session.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await hashPassword(PASSWORD);

  const anna = await prisma.user.create({
    data: { name: "Anna Kowalska", email: "admin@vulntracker.local", role: "ADMIN", passwordHash },
  });
  const piotr = await prisma.user.create({
    data: { name: "Piotr Nowak", email: "analityk@vulntracker.local", role: "ANALYST", passwordHash },
  });
  const katarzyna = await prisma.user.create({
    data: { name: "Katarzyna Wiśniewska", email: "developer@vulntracker.local", role: "DEVELOPER", passwordHash },
  });
  const tomasz = await prisma.user.create({
    data: { name: "Tomasz Zieliński", email: "t.zielinski@vulntracker.local", role: "DEVELOPER", passwordHash },
  });

  const portal = await prisma.system.create({
    data: {
      name: "Portal klienta",
      environment: "PRODUCTION",
      description: "Serwis internetowy dla klientów: logowanie, faktury, zgłoszenia.",
    },
  });
  const payments = await prisma.system.create({
    data: { name: "API płatności", environment: "PRODUCTION", description: "Usługa REST obsługująca płatności online." },
  });
  const crm = await prisma.system.create({
    data: { name: "CRM Sprzedaż", environment: "PRODUCTION", description: "System do obsługi klientów działu sprzedaży." },
  });
  const intranet = await prisma.system.create({
    data: { name: "Intranet", environment: "PRODUCTION", description: "Wewnętrzny portal dla pracowników." },
  });
  const shop = await prisma.system.create({
    data: {
      name: "Sklep internetowy (staging)",
      environment: "STAGING",
      description: "Wersja testowa nowego sklepu internetowego.",
    },
  });

  await prisma.vulnerability.createMany({
    data: [
      {
        title: "Hasła w starej tabeli użytkowników zapisane jako MD5",
        description:
          "Część kont w CRM ma hasła zapisane jako skrót MD5 bez soli. Trzeba wymusić zmianę hasła i przejść na bezpieczny algorytm (bcrypt lub scrypt).",
        systemId: crm.id,
        priority: "HIGH",
        status: "RESOLVED",
        reporterId: piotr.id,
        assigneeId: tomasz.id,
        dueDate: inDays(-1),
      },
      {
        title: "Domyślne hasło do panelu administracyjnego",
        description:
          "Panel administracyjny intranetu był dostępny z domyślnym hasłem producenta. Hasło zostało zmienione, a dostęp do panelu ograniczony do sieci wewnętrznej.",
        systemId: intranet.id,
        priority: "CRITICAL",
        status: "CLOSED",
        reporterId: piotr.id,
        assigneeId: tomasz.id,
        dueDate: inDays(-10),
      },
      {
        title: "Ujawnianie wersji serwera w nagłówkach HTTP",
        description:
          "Odpowiedzi API zawierają nagłówki Server i X-Powered-By z dokładną wersją oprogramowania, co ułatwia dobranie gotowego exploita.",
        systemId: payments.id,
        priority: "LOW",
        status: "CLOSED",
        reporterId: anna.id,
        assigneeId: katarzyna.id,
      },
      {
        title: "Wygasający certyfikat TLS",
        description: "Certyfikat TLS intranetu wygasa w ciągu kilku dni. Trzeba go odnowić i wdrożyć na serwerze.",
        systemId: intranet.id,
        priority: "HIGH",
        status: "RESOLVED",
        reporterId: anna.id,
        assigneeId: katarzyna.id,
        dueDate: inDays(-2),
      },
      {
        title: "Nieaktualna biblioteka jQuery 1.12",
        description:
          "Sklep korzysta z jQuery 1.12.4, która ma znane podatności XSS (m.in. CVE-2020-11022). Trzeba zaktualizować bibliotekę do wersji 3.5 lub nowszej.",
        systemId: shop.id,
        priority: "MEDIUM",
        status: "OPEN",
        reporterId: piotr.id,
        dueDate: inDays(21),
      },
      {
        title: "Brak nagłówka Content-Security-Policy",
        description:
          "Strona płatności nie wysyła nagłówka Content-Security-Policy, przez co ewentualny błąd XSS jest łatwiejszy do wykorzystania.",
        systemId: payments.id,
        priority: "LOW",
        status: "OPEN",
        reporterId: anna.id,
      },
      {
        title: "Brak limitu prób logowania",
        description:
          "Formularz logowania nie ogranicza liczby nieudanych prób, co pozwala odgadywać hasła metodą brute force.",
        systemId: portal.id,
        priority: "MEDIUM",
        status: "OPEN",
        reporterId: piotr.id,
        dueDate: inDays(30),
      },
      {
        title: "Stored XSS w formularzu zgłoszeń",
        description:
          "Treść zgłoszenia jest wyświetlana bez escapowania HTML. Wpisanie znacznika <script> powoduje wykonanie skryptu u pracownika, który otworzy zgłoszenie.",
        systemId: portal.id,
        priority: "HIGH",
        status: "IN_PROGRESS",
        reporterId: piotr.id,
        assigneeId: katarzyna.id,
        dueDate: inDays(5),
      },
      {
        title: "SQL injection w wyszukiwarce zamówień",
        description:
          "Parametr q w wyszukiwarce zamówień jest doklejany do zapytania SQL bez parametryzacji. Wpisanie ' OR 1=1 -- zwraca zamówienia wszystkich klientów.",
        systemId: shop.id,
        priority: "HIGH",
        status: "OPEN",
        reporterId: piotr.id,
        assigneeId: tomasz.id,
        dueDate: inDays(7),
      },
      {
        title: "Podgląd cudzych faktur po zmianie numeru w adresie (IDOR)",
        description:
          "Po zmianie identyfikatora w adresie /faktury/{id} zalogowany klient widzi faktury innych klientów. Brakuje sprawdzenia, czy faktura należy do zalogowanego użytkownika.",
        systemId: portal.id,
        priority: "CRITICAL",
        status: "OPEN",
        reporterId: anna.id,
        assigneeId: tomasz.id,
        dueDate: inDays(3),
      },
      {
        title: "Log4Shell (CVE-2021-44228) w module raportów",
        description:
          "Moduł raportów korzysta z biblioteki Log4j 2.14. Atakujący może wykonać dowolny kod na serwerze, wysyłając spreparowany tekst (np. w nagłówku User-Agent). Trzeba zaktualizować Log4j do wersji 2.17.1 lub nowszej.",
        systemId: crm.id,
        priority: "CRITICAL",
        status: "IN_PROGRESS",
        reporterId: piotr.id,
        assigneeId: katarzyna.id,
        dueDate: inDays(2),
      },
    ],
  });

  console.log("Dodano konta testowe, systemy i podatności.");
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
