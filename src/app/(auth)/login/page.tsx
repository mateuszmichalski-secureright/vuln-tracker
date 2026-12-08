import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { demoLogin } from "@/lib/actions/auth";
import { getCurrentUser } from "@/lib/auth";
import { demoAccounts, demoLoginEnabled } from "@/lib/demo";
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

      {demoLoginEnabled && (
        <div className="mt-6 border-t border-slate-200 pt-4">
          <p className="mb-2 text-sm text-slate-600">Szybkie logowanie na konta testowe:</p>
          <form action={demoLogin} className="space-y-2">
            {demoAccounts.map((account) => (
              <button
                key={account.email}
                type="submit"
                name="email"
                value={account.email}
                className="btn-secondary w-full"
              >
                Wejdź jako {account.label}
              </button>
            ))}
          </form>
        </div>
      )}
    </>
  );
}
