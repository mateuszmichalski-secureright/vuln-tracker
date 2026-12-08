// Dane testowe – konta użytkowników z różnymi rolami.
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

async function main() {
  await prisma.system.deleteMany();
  await prisma.session.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await hashPassword(PASSWORD);

  await prisma.user.createMany({
    data: [
      { name: "Anna Kowalska", email: "admin@vulntracker.local", role: "ADMIN", passwordHash },
      { name: "Piotr Nowak", email: "analityk@vulntracker.local", role: "ANALYST", passwordHash },
      { name: "Katarzyna Wiśniewska", email: "developer@vulntracker.local", role: "DEVELOPER", passwordHash },
      { name: "Tomasz Zieliński", email: "t.zielinski@vulntracker.local", role: "DEVELOPER", passwordHash },
    ],
  });

  await prisma.system.createMany({
    data: [
      {
        name: "Portal klienta",
        environment: "PRODUCTION",
        description: "Serwis internetowy dla klientów: logowanie, faktury, zgłoszenia.",
      },
      {
        name: "API płatności",
        environment: "PRODUCTION",
        description: "Usługa REST obsługująca płatności online.",
      },
      {
        name: "CRM Sprzedaż",
        environment: "PRODUCTION",
        description: "System do obsługi klientów działu sprzedaży.",
      },
      {
        name: "Intranet",
        environment: "PRODUCTION",
        description: "Wewnętrzny portal dla pracowników.",
      },
      {
        name: "Sklep internetowy (staging)",
        environment: "STAGING",
        description: "Wersja testowa nowego sklepu internetowego.",
      },
    ],
  });

  console.log("Dodano konta testowe i systemy.");
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
