"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { createSession, deleteSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { demoAccounts, demoLoginEnabled } from "@/lib/demo";
import { hashPassword, verifyPassword } from "@/lib/password";

export type AuthState = {
  error?: string;
  errors?: { name?: string[]; email?: string[]; password?: string[] };
  values?: { name?: string; email?: string };
};

const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Podaj imię i nazwisko (co najmniej 3 znaki).")
    .max(100, "Imię i nazwisko może mieć najwyżej 100 znaków."),
  email: z.email("Podaj poprawny adres e-mail.").max(100, "Adres e-mail może mieć najwyżej 100 znaków."),
  password: z.string().min(8, "Hasło musi mieć co najmniej 8 znaków."),
});

export async function register(prevState: AuthState, formData: FormData): Promise<AuthState> {
  const name = String(formData.get("name") ?? "");
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  const result = registerSchema.safeParse({ name, email, password });
  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors, values: { name, email } };
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return { errors: { email: ["Konto z tym adresem e-mail już istnieje."] }, values: { name, email } };
  }

  // nowe konto dostaje domyślną rolę DEVELOPER (ustawioną w schemacie bazy)
  const user = await prisma.user.create({
    data: {
      name: result.data.name,
      email,
      passwordHash: await hashPassword(password),
    },
  });

  await createSession(user.id);
  redirect("/");
}

export async function login(prevState: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return { error: "Nieprawidłowy e-mail lub hasło.", values: { email } };
  }

  await createSession(user.id);
  redirect("/");
}

// Wejście na konto testowe jednym kliknięciem (tylko w trybie deweloperskim)
export async function demoLogin(formData: FormData) {
  const account = demoAccounts.find((a) => a.email === formData.get("email"));
  if (!demoLoginEnabled || !account) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({ where: { email: account.email } });
  if (!user) {
    redirect("/login");
  }

  await createSession(user.id);
  redirect("/");
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}
