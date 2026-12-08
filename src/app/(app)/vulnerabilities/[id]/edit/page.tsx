import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { updateVulnerability } from "@/lib/actions/vulnerabilities";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { VulnerabilityForm } from "../../vulnerability-form";

export const metadata: Metadata = { title: "Edycja podatności" };

export default async function EditVulnerabilityPage({ params }: { params: Promise<{ id: string }> }) {
  await requireUser();

  const { id } = await params;
  const vulnerabilityId = Number(id);
  if (!Number.isSafeInteger(vulnerabilityId)) {
    notFound();
  }

  const [vulnerability, systems, users] = await Promise.all([
    prisma.vulnerability.findUnique({ where: { id: vulnerabilityId } }),
    prisma.system.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
    prisma.user.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
  ]);
  if (!vulnerability) {
    notFound();
  }

  return (
    <div>
      <h1 className="mb-4 text-2xl font-semibold">Edycja podatności</h1>
      <VulnerabilityForm
        action={updateVulnerability.bind(null, vulnerability.id)}
        systems={systems}
        users={users}
        vulnerability={vulnerability}
      />
    </div>
  );
}
