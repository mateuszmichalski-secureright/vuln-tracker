import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { environmentLabels } from "@/lib/labels";

export const metadata: Metadata = { title: "Systemy" };

export default async function SystemsPage() {
  await requireUser();

  const systems = await prisma.system.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { vulnerabilities: true } } },
  });

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Systemy</h1>
        <Link href="/systems/new" className="btn">
          Dodaj system
        </Link>
      </div>

      {systems.length === 0 ? (
        <p className="text-slate-600">Nie dodano jeszcze żadnego systemu.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Nazwa</th>
                <th>Środowisko</th>
                <th>Opis</th>
                <th>Podatności</th>
                <th>
                  <span className="sr-only">Akcje</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {systems.map((system) => (
                <tr key={system.id}>
                  <td className="font-medium">{system.name}</td>
                  <td>{environmentLabels[system.environment]}</td>
                  <td className="text-slate-600">{system.description}</td>
                  <td>{system._count.vulnerabilities}</td>
                  <td className="text-right">
                    <Link href={`/systems/${system.id}/edit`} className="link">
                      Edytuj
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
