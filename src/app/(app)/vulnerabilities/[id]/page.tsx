import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PriorityBadge, StatusBadge } from "@/components/badges";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = { title: "Szczegóły podatności" };

export default async function VulnerabilityPage({ params }: { params: Promise<{ id: string }> }) {
  await requireUser();

  const { id } = await params;
  const vulnerabilityId = Number(id);
  if (!Number.isSafeInteger(vulnerabilityId)) {
    notFound();
  }

  const vulnerability = await prisma.vulnerability.findUnique({
    where: { id: vulnerabilityId },
    include: {
      system: { select: { name: true } },
      reporter: { select: { name: true } },
      assignee: { select: { name: true } },
    },
  });
  if (!vulnerability) {
    notFound();
  }

  return (
    <div className="max-w-3xl">
      <Link href="/vulnerabilities" className="link text-sm">
        Wróć do listy podatności
      </Link>

      <div className="mt-2 flex items-start justify-between gap-4">
        <h1 className="text-2xl font-semibold">{vulnerability.title}</h1>
        <Link href={`/vulnerabilities/${vulnerability.id}/edit`} className="btn">
          Edytuj
        </Link>
      </div>

      <dl className="mt-4 grid grid-cols-[max-content_1fr] gap-x-6 gap-y-2 rounded border border-slate-200 bg-white p-4 text-sm">
        <dt className="text-slate-600">System</dt>
        <dd>{vulnerability.system.name}</dd>
        <dt className="text-slate-600">Priorytet</dt>
        <dd>
          <PriorityBadge priority={vulnerability.priority} />
        </dd>
        <dt className="text-slate-600">Status</dt>
        <dd>
          <StatusBadge status={vulnerability.status} />
        </dd>
        <dt className="text-slate-600">Osoba przypisana</dt>
        <dd>{vulnerability.assignee?.name ?? "nieprzypisana"}</dd>
        <dt className="text-slate-600">Termin naprawy</dt>
        <dd>{vulnerability.dueDate ? formatDate(vulnerability.dueDate) : "brak"}</dd>
        <dt className="text-slate-600">Zgłaszający</dt>
        <dd>{vulnerability.reporter.name}</dd>
        <dt className="text-slate-600">Data zgłoszenia</dt>
        <dd>{formatDate(vulnerability.createdAt)}</dd>
        <dt className="text-slate-600">Ostatnia zmiana</dt>
        <dd>{formatDate(vulnerability.updatedAt)}</dd>
      </dl>

      <h2 className="mt-6 mb-2 text-lg font-semibold">Opis</h2>
      <p className="whitespace-pre-wrap rounded border border-slate-200 bg-white p-4 text-sm">
        {vulnerability.description}
      </p>
    </div>
  );
}
