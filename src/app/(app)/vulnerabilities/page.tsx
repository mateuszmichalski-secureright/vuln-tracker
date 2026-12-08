import type { Metadata } from "next";
import Link from "next/link";
import { PriorityBadge, StatusBadge } from "@/components/badges";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = { title: "Podatności" };

export default async function VulnerabilitiesPage() {
  await requireUser();

  // najnowsze zgłoszenia na górze
  const vulnerabilities = await prisma.vulnerability.findMany({
    orderBy: { id: "desc" },
    include: {
      system: { select: { name: true } },
      assignee: { select: { name: true } },
    },
  });

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Podatności</h1>
        <Link href="/vulnerabilities/new" className="btn">
          Zgłoś podatność
        </Link>
      </div>

      {vulnerabilities.length === 0 ? (
        <p className="text-slate-600">Nie zgłoszono jeszcze żadnej podatności.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Tytuł</th>
                <th>System</th>
                <th>Priorytet</th>
                <th>Status</th>
                <th>Osoba przypisana</th>
                <th>Termin naprawy</th>
              </tr>
            </thead>
            <tbody>
              {vulnerabilities.map((vulnerability) => (
                <tr key={vulnerability.id}>
                  <td>
                    <Link href={`/vulnerabilities/${vulnerability.id}`} className="link">
                      {vulnerability.title}
                    </Link>
                  </td>
                  <td>{vulnerability.system.name}</td>
                  <td>
                    <PriorityBadge priority={vulnerability.priority} />
                  </td>
                  <td>
                    <StatusBadge status={vulnerability.status} />
                  </td>
                  <td>{vulnerability.assignee?.name ?? "–"}</td>
                  <td>{vulnerability.dueDate ? formatDate(vulnerability.dueDate) : "–"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
