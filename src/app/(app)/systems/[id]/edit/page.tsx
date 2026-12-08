import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { updateSystem } from "@/lib/actions/systems";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { SystemForm } from "../../system-form";

export const metadata: Metadata = { title: "Edycja systemu" };

export default async function EditSystemPage({ params }: { params: Promise<{ id: string }> }) {
  await requireUser();

  const { id } = await params;
  const systemId = Number(id);
  if (!Number.isSafeInteger(systemId)) {
    notFound();
  }

  const system = await prisma.system.findUnique({ where: { id: systemId } });
  if (!system) {
    notFound();
  }

  return (
    <div>
      <h1 className="mb-4 text-2xl font-semibold">Edycja systemu: {system.name}</h1>
      <SystemForm action={updateSystem.bind(null, system.id)} system={system} />
    </div>
  );
}
