import type { Metadata } from "next";
import Link from "next/link";
import { createVulnerability } from "@/lib/actions/vulnerabilities";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { VulnerabilityForm } from "../vulnerability-form";

export const metadata: Metadata = { title: "Zgłoś podatność" };

export default async function NewVulnerabilityPage() {
  await requireUser();

  const [systems, users] = await Promise.all([
    prisma.system.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
    prisma.user.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
  ]);

  return (
    <div>
      <h1 className="mb-4 text-2xl font-semibold">Zgłoś podatność</h1>
      {systems.length === 0 ? (
        <p className="text-slate-600">
          Najpierw{" "}
          <Link href="/systems/new" className="link">
            dodaj system
          </Link>
          , w którym wykryto podatność.
        </p>
      ) : (
        <VulnerabilityForm action={createVulnerability} systems={systems} users={users} />
      )}
    </div>
  );
}
