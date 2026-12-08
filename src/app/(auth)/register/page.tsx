import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { RegisterForm } from "./register-form";

export const metadata: Metadata = { title: "Rejestracja" };

export default async function RegisterPage() {
  if (await getCurrentUser()) {
    redirect("/");
  }

  return (
    <>
      <h1 className="mb-4 text-lg font-semibold">Rejestracja</h1>
      <RegisterForm />
      <p className="mt-4 text-sm text-slate-600">
        Masz już konto?{" "}
        <Link href="/login" className="text-blue-700 hover:underline">
          Zaloguj się
        </Link>
      </p>
    </>
  );
}
