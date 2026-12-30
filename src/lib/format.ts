import type { ProjectStatus, ProjectType } from "./project-types";

export const TYPE_LABELS: Record<ProjectType, string> = {
  government: "Government",
  software: "Software",
};

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  planned: "Planned",
  active: "Active",
  "on-hold": "On hold",
  completed: "Completed",
};

export const formatBudget = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);

export const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
