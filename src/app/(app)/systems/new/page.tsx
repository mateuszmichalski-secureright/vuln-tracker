import type { Metadata } from "next";
import { createSystem } from "@/lib/actions/systems";
import { requireUser } from "@/lib/auth";
import { SystemForm } from "../system-form";

export const metadata: Metadata = { title: "Nowy system" };

export default async function NewSystemPage() {
  await requireUser();

  return (
    <div>
      <h1 className="mb-4 text-2xl font-semibold">Nowy system</h1>
      <SystemForm action={createSystem} />
    </div>
  );
}
