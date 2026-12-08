import type { Environment, Priority, Role, Status } from "@/generated/prisma/enums";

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

export const priorityLabels: Record<Priority, string> = {
  CRITICAL: "Krytyczny",
  HIGH: "Wysoki",
  MEDIUM: "Średni",
  LOW: "Niski",
};

export const statusLabels: Record<Status, string> = {
  OPEN: "Otwarta",
  IN_PROGRESS: "W naprawie",
  RESOLVED: "Naprawiona",
  CLOSED: "Zamknięta",
};
