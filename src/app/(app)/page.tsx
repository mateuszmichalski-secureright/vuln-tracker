import { requireUser } from "@/lib/auth";
import { roleLabels } from "@/lib/labels";

export default async function HomePage() {
  const user = await requireUser();

  return (
    <div>
      <h1 className="text-2xl font-semibold">Witaj, {user.name}</h1>
      <p className="mt-2 text-slate-600">Twoja rola: {roleLabels[user.role]}.</p>
    </div>
  );
}
