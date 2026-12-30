import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireTeamMember } from "@/lib/access";
import {
  formatBudget,
  formatDate,
  STATUS_LABELS,
  TYPE_LABELS,
} from "@/lib/format";
import { getProjectById } from "@/lib/projects";
import {
  parseFilters,
  toQueryString,
  type SearchParams,
} from "@/lib/search-params";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: SearchParams;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProjectById((await params).id);
  return { title: `${project?.title ?? "Project not found"} | Kanopy Projects` };
}

export default async function ProjectPage({ params, searchParams }: Props) {
  await requireTeamMember();

  const project = await getProjectById((await params).id);
  if (!project) notFound();

  const backHref = `/projects${toQueryString(await parseFilters(searchParams))}`;
  const details = [
    ["Type", TYPE_LABELS[project.type]],
    ["Status", STATUS_LABELS[project.status]],
    ["Budget", formatBudget(project.budget)],
    ["Location", project.location],
    ["Start date", formatDate(project.startDate)],
    ["End date", formatDate(project.endDate)],
    ["Technologies", project.technologies.join(", ")],
    ["Project ID", project.id],
  ];

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
      <Link
        href={backHref}
        className="text-sm font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        Back to projects
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-semibold tracking-tight">
          {project.title}
        </h1>
        <span className="rounded-md bg-amber-100 px-2 py-0.5 text-sm font-medium text-amber-900 dark:bg-amber-950 dark:text-amber-200">
          Sample data
        </span>
      </div>
      <p className="mt-1 text-zinc-600 dark:text-zinc-400">
        {project.organization}
      </p>

      <p className="mt-6 text-lg">{project.summary}</p>
      <p className="mt-4 leading-7">{project.description}</p>

      <dl className="mt-8 grid gap-x-8 gap-y-5 border-t border-zinc-200 pt-6 sm:grid-cols-2 dark:border-zinc-800">
        {details.map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-zinc-600 dark:text-zinc-400">
              {label}
            </dt>
            <dd className="mt-0.5 font-medium">{value}</dd>
          </div>
        ))}
      </dl>
    </main>
  );
}
