// Data po polsku, np. 5.01.2026 (czas polski, niezależnie od strefy serwera)
export function formatDate(date: Date) {
  return date.toLocaleDateString("pl-PL", { timeZone: "Europe/Warsaw" });
}
