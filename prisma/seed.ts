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

  console.log("Dodano konta testowe.");
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
