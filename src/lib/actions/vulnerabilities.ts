"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { Priority, Status } from "@/generated/prisma/enums";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";

export type VulnerabilityFormState = {
  errors?: {
    title?: string[];
    description?: string[];
    systemId?: string[];
    priority?: string[];
    status?: string[];
    assigneeId?: string[];
    dueDate?: string[];
  };
  values?: Record<string, string>;
};

const vulnerabilitySchema = z.object({
  title: z.string().trim().min(5, "Tytuł musi mieć co najmniej 5 znaków.").max(200, "Tytuł może mieć najwyżej 200 znaków."),
  description: z
    .string()
    .trim()
    .min(10, "Opis musi mieć co najmniej 10 znaków.")
    .max(5000, "Opis może mieć najwyżej 5000 znaków."),
  systemId: z.coerce.number().int().min(1, "Wybierz system."),
  priority: z.enum(Priority, "Wybierz priorytet."),
  // puste pole daje 0, czyli podatność bez przypisanej osoby
  assigneeId: z.coerce.number().int().min(0),
  dueDate: z.iso.date("Podaj poprawną datę.").or(z.literal("")),
});

// przy edycji można też zmienić status
const updateSchema = vulnerabilitySchema.extend({
  status: z.enum(Status, "Wybierz status."),
});

function readForm(formData: FormData) {
  return {
    title: String(formData.get("title") ?? ""),
    description: String(formData.get("description") ?? ""),
    systemId: String(formData.get("systemId") ?? ""),
    priority: String(formData.get("priority") ?? ""),
    status: String(formData.get("status") ?? ""),
    assigneeId: String(formData.get("assigneeId") ?? ""),
    dueDate: String(formData.get("dueDate") ?? ""),
  };
}

export async function createVulnerability(
  prevState: VulnerabilityFormState,
  formData: FormData,
): Promise<VulnerabilityFormState> {
  const user = await requireUser();

  const values = readForm(formData);
  const result = vulnerabilitySchema.safeParse(values);
  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors, values };
  }
  const { assigneeId, dueDate, ...data } = result.data;

  const vulnerability = await prisma.vulnerability.create({
    data: {
      ...data,
      assigneeId: assigneeId || null,
      dueDate: dueDate ? new Date(dueDate) : null,
      reporterId: user.id,
    },
  });

  revalidatePath("/vulnerabilities");
  redirect(`/vulnerabilities/${vulnerability.id}`);
}

export async function updateVulnerability(
  id: number,
  prevState: VulnerabilityFormState,
  formData: FormData,
): Promise<VulnerabilityFormState> {
  await requireUser();

  const values = readForm(formData);
  const result = updateSchema.safeParse(values);
  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors, values };
  }
  const { assigneeId, dueDate, ...data } = result.data;

  await prisma.vulnerability.update({
    where: { id },
    data: {
      ...data,
      assigneeId: assigneeId || null,
      dueDate: dueDate ? new Date(dueDate) : null,
    },
  });

  revalidatePath("/vulnerabilities");
  redirect(`/vulnerabilities/${id}`);
}
