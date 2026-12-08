import type { Environment, Role } from "@/generated/prisma/enums";

// Polskie nazwy wartości z bazy danych
export const roleLabels: Record<Role, string> = {
  ADMIN: "Administrator",
  ANALYST: "Analityk bezpieczeństwa",
  DEVELOPER: "Developer",
};

export const environmentLabels: Record<Environment, string> = {
  PRODUCTION: "Produkcyjne",
  STAGING: "Testowe",
  DEVELOPMENT: "Deweloperskie",
};
