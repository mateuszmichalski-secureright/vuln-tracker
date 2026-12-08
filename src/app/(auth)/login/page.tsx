import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Logowanie" };

export default async function LoginPage() {
  // zalogowany użytkownik nie potrzebuje formularza
  if (await getCurrentUser()) {
    redirect("/");
  }

  return (
    <>
      <h1 className="mb-4 text-lg font-semibold">Logowanie</h1>
      <LoginForm />
      <p className="mt-4 text-sm text-slate-600">
        Nie masz konta?{" "}
        <Link href="/register" className="text-blue-700 hover:underline">
          Zarejestruj się
        </Link>
      </p>
    </>
  );
}
