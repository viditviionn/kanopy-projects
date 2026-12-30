export const PROJECT_TYPES = ["government", "software"] as const;
export const PROJECT_STATUSES = [
  "planned",
  "active",
  "on-hold",
  "completed",
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export type Project = {
  id: string;
  title: string;
  type: ProjectType;
  organization: string;
  status: ProjectStatus;
  /** US dollars */
  budget: number;
  /** YYYY-MM-DD */
  startDate: string;
  /** YYYY-MM-DD */
  endDate: string;
  location: string;
  technologies: string[];
  summary: string;
  description: string;
};

export type ProjectFilters = {
  query?: string;
  type?: ProjectType;
  status?: ProjectStatus;
};
