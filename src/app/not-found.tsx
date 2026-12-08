import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <h1 className="text-2xl font-semibold">Nie znaleziono strony</h1>
      <p className="mt-2 text-slate-600">Strona nie istnieje albo została usunięta.</p>
      <Link href="/" className="link mt-4 inline-block">
        Wróć na stronę główną
      </Link>
    </main>
  );
}
