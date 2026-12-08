// Data w formacie dd.mm.rrrr (czas polski, niezależnie od strefy serwera)
export function formatDate(date: Date) {
  return date.toLocaleDateString("pl-PL", { timeZone: "Europe/Warsaw" });
}
