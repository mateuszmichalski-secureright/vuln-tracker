import Link from "next/link";
import { logout } from "@/lib/actions/auth";
import { requireUser } from "@/lib/auth";
import { roleLabels } from "@/lib/labels";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();

  return (
    <>
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center gap-6 px-4 py-3">
          <Link href="/" className="font-semibold">
            VulnTracker
          </Link>
          <nav className="flex gap-4 text-sm">
            <Link href="/vulnerabilities" className="hover:underline">
              Podatności
            </Link>
            <Link href="/systems" className="hover:underline">
              Systemy
            </Link>
          </nav>
          <div className="ml-auto flex items-center gap-4 text-sm">
            <span className="text-slate-600">
              {user.name} ({roleLabels[user.role]})
            </span>
            <form action={logout}>
              <button type="submit" className="text-slate-700 underline hover:text-slate-900">
                Wyloguj
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
    </>
  );
}
