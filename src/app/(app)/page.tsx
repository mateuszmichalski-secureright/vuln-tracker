import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { roleLabels } from "@/lib/labels";

export default async function HomePage() {
  const user = await requireUser();

  return (
    <div>
      <h1 className="text-2xl font-semibold">Witaj, {user.name}</h1>
      <p className="mt-2 text-slate-600">Twoja rola: {roleLabels[user.role]}.</p>

      <ul className="mt-6 list-disc space-y-1 pl-5">
        <li>
          <Link href="/vulnerabilities" className="link">
            Lista podatności
          </Link>
        </li>
        <li>
          <Link href="/vulnerabilities/new" className="link">
            Zgłoś nową podatność
          </Link>
        </li>
        <li>
          <Link href="/systems" className="link">
            Systemy
          </Link>
        </li>
      </ul>
    </div>
  );
}
