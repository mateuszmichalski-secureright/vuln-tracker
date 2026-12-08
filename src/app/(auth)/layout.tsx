export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto max-w-sm px-4 py-16">
      <p className="mb-6 text-center text-2xl font-semibold">VulnTracker</p>
      <div className="rounded border border-slate-200 bg-white p-6">{children}</div>
    </main>
  );
}
