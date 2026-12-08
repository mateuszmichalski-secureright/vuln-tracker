"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { Environment } from "@/generated/prisma/enums";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";

export type SystemFormState = {
  errors?: { name?: string[]; environment?: string[]; description?: string[] };
  values?: Record<string, string>;
};

const systemSchema = z.object({
  name: z.string().trim().min(2, "Nazwa musi mieć co najmniej 2 znaki.").max(100, "Nazwa może mieć najwyżej 100 znaków."),
  environment: z.enum(Environment, "Wybierz środowisko."),
  description: z.string().trim().max(1000, "Opis może mieć najwyżej 1000 znaków."),
});

function readForm(formData: FormData) {
  return {
    name: String(formData.get("name") ?? ""),
    environment: String(formData.get("environment") ?? ""),
    description: String(formData.get("description") ?? ""),
  };
}

export async function createSystem(prevState: SystemFormState, formData: FormData): Promise<SystemFormState> {
  await requireUser();

  const values = readForm(formData);
  const result = systemSchema.safeParse(values);
  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors, values };
  }

  const sameName = await prisma.system.findUnique({ where: { name: result.data.name } });
  if (sameName) {
    return { errors: { name: ["System o tej nazwie już istnieje."] }, values };
  }

  await prisma.system.create({
    data: { ...result.data, description: result.data.description || null },
  });

  revalidatePath("/systems");
  redirect("/systems");
}

export async function updateSystem(id: number, prevState: SystemFormState, formData: FormData): Promise<SystemFormState> {
  await requireUser();

  const values = readForm(formData);
  const result = systemSchema.safeParse(values);
  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors, values };
  }

  const sameName = await prisma.system.findUnique({ where: { name: result.data.name } });
  if (sameName && sameName.id !== id) {
    return { errors: { name: ["System o tej nazwie już istnieje."] }, values };
  }

  await prisma.system.update({
    where: { id },
    data: { ...result.data, description: result.data.description || null },
  });

  revalidatePath("/systems");
  redirect("/systems");
}
