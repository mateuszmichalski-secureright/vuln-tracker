import type { Priority, Status } from "@/generated/prisma/enums";
import { priorityLabels, statusLabels } from "@/lib/labels";

const priorityColors: Record<Priority, string> = {
  CRITICAL: "bg-red-100 text-red-800",
  HIGH: "bg-orange-100 text-orange-800",
  MEDIUM: "bg-yellow-100 text-yellow-800",
  LOW: "bg-slate-100 text-slate-700",
};

const statusColors: Record<Status, string> = {
  OPEN: "bg-sky-100 text-sky-800",
  IN_PROGRESS: "bg-violet-100 text-violet-800",
  RESOLVED: "bg-teal-100 text-teal-800",
  CLOSED: "bg-emerald-100 text-emerald-800",
};

export function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <span className={`whitespace-nowrap rounded px-2 py-0.5 text-xs font-medium ${priorityColors[priority]}`}>
      {priorityLabels[priority]}
    </span>
  );
}

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`whitespace-nowrap rounded px-2 py-0.5 text-xs font-medium ${statusColors[status]}`}>
      {statusLabels[status]}
    </span>
  );
}
