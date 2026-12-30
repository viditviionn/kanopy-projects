import {
  PROJECT_STATUSES,
  PROJECT_TYPES,
  type ProjectFilters,
} from "./project-types";

export type SearchParams = Promise<
  Record<string, string | string[] | undefined>
>;

/** Reads filters from the URL. Unknown values are ignored. */
export async function parseFilters(
  searchParams: SearchParams,
): Promise<ProjectFilters> {
  const params = await searchParams;
  return {
    query: typeof params.q === "string" ? params.q.trim() : "",
    type: PROJECT_TYPES.find((value) => value === params.type),
    status: PROJECT_STATUSES.find((value) => value === params.status),
  };
}

/** Returns "?q=...&type=..." or an empty string when nothing is set. */
export function toQueryString({ query, type, status }: ProjectFilters): string {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (type) params.set("type", type);
  if (status) params.set("status", status);
  return params.size ? `?${params}` : "";
}
