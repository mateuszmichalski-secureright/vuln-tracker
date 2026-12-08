// Konta testowe, na które można wejść bez hasła przyciskiem na stronie logowania.
// Działa tylko w trybie deweloperskim (npm run dev), żeby łatwo pokazać aplikację.
export const demoLoginEnabled = process.env.NODE_ENV !== "production";

export const demoAccounts = [
  { email: "admin@vulntracker.local", label: "administrator" },
  { email: "analityk@vulntracker.local", label: "analityk" },
  { email: "developer@vulntracker.local", label: "developer" },
];
