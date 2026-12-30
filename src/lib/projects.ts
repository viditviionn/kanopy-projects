import "server-only";

import { requireTeamMember } from "./access";
import data from "@/data/projects.json";
import type { Project, ProjectFilters } from "./project-types";

const projects = data as Project[];

/** Every word in the query must appear in the title, organization, summary or technologies. */
export async function searchProjects({
  query = "",
  type,
  status,
}: ProjectFilters = {}): Promise<Project[]> {
  await requireTeamMember();

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);

  return projects.filter((project) => {
    if (type && project.type !== type) return false;
    if (status && project.status !== status) return false;

    const text = [
      project.title,
      project.organization,
      project.summary,
      ...project.technologies,
    ]
      .join(" ")
      .toLowerCase();
    return words.every((word) => text.includes(word));
  });
}

export async function getProjectById(id: string): Promise<Project | null> {
  await requireTeamMember();

  return projects.find((project) => project.id === id) ?? null;
}
