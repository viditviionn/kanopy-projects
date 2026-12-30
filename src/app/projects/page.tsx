import type { Metadata } from "next";
import Form from "next/form";
import Link from "next/link";
import { signOut } from "@/auth";
import { requireTeamMember } from "@/lib/access";
import {
  formatBudget,
  formatDate,
  STATUS_LABELS,
  TYPE_LABELS,
} from "@/lib/format";
import { PROJECT_STATUSES, PROJECT_TYPES } from "@/lib/project-types";
import { searchProjects } from "@/lib/projects";
import {
  parseFilters,
  toQueryString,
  type SearchParams,
} from "@/lib/search-params";

export const metadata: Metadata = { title: "Projects | Kanopy Projects" };

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";
const field = `mt-1 h-10 w-full rounded-md border border-zinc-400 bg-background px-3 dark:border-zinc-600 ${focusRing}`;
const muted = "text-zinc-600 dark:text-zinc-400";

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { email } = await requireTeamMember();

  const filters = await parseFilters(searchParams);
  const { query, type, status } = filters;
  const queryString = toQueryString(filters);
  const projects = await searchProjects(filters);

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-semibold tracking-tight">
            Kanopy Projects
          </h1>
          <span className="rounded-md bg-amber-100 px-2 py-0.5 text-sm font-medium text-amber-900 dark:bg-amber-950 dark:text-amber-200">
            Sample data
          </span>
        </div>
        <form
          className="flex flex-wrap items-center gap-3 text-sm"
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/login" });
          }}
        >
          <span className={`break-all ${muted}`}>{email}</span>
          <button
            type="submit"
            className={`cursor-pointer rounded-md border border-zinc-300 px-3 py-1.5 font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900 ${focusRing}`}
          >
            Sign out
          </button>
        </form>
      </header>

      <main>
        {/* The key resets the fields when the URL changes, e.g. Back or Clear. */}
        <Form
          key={queryString}
          action="/projects"
          role="search"
          className="mt-8 grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_11rem_11rem_auto]"
        >
          <label className="text-sm font-medium sm:col-span-2 lg:col-span-1">
            Search
            <input
              type="search"
              name="q"
              defaultValue={query}
              placeholder="Title, organization, summary or technology"
              className={`${field} font-normal placeholder:text-zinc-500 dark:placeholder:text-zinc-400`}
            />
          </label>
          <label className="text-sm font-medium">
            Type
            <select
              name="type"
              defaultValue={type ?? ""}
              className={`${field} font-normal`}
            >
              <option value="">All types</option>
              {PROJECT_TYPES.map((value) => (
                <option key={value} value={value}>
                  {TYPE_LABELS[value]}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium">
            Status
            <select
              name="status"
              defaultValue={status ?? ""}
              className={`${field} font-normal`}
            >
              <option value="">All statuses</option>
              {PROJECT_STATUSES.map((value) => (
                <option key={value} value={value}>
                  {STATUS_LABELS[value]}
                </option>
              ))}
            </select>
          </label>
          <button
            type="submit"
            className={`h-10 cursor-pointer rounded-md bg-foreground px-5 font-medium text-background hover:opacity-90 sm:col-span-2 lg:col-span-1 ${focusRing}`}
          >
            Search
          </button>
        </Form>

        <div className="mt-8 flex items-center justify-between gap-4 text-sm">
          <p role="status" className={muted}>
            {projects.length} {projects.length === 1 ? "project" : "projects"}{" "}
            found
          </p>
          {queryString && (
            <Link
              href="/projects"
              className={`font-medium underline underline-offset-4 ${focusRing}`}
            >
              Clear search and filters
            </Link>
          )}
        </div>

        {projects.length === 0 ? (
          <div className="mt-4 rounded-lg border border-dashed border-zinc-300 px-6 py-16 text-center dark:border-zinc-700">
            <h2 className="font-semibold">No projects match your search</h2>
            <p className={`mt-1 text-sm ${muted}`}>
              Try fewer words, or choose a different type or status.
            </p>
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-zinc-200 rounded-lg border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
            {projects.map((project) => (
              <li key={project.id} className="p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h2 className="text-lg font-semibold">
                    <Link
                      href={`/projects/${project.id}${queryString}`}
                      className={`underline-offset-4 hover:underline ${focusRing}`}
                    >
                      {project.title}
                    </Link>
                  </h2>
                  <p className="text-sm font-medium">
                    {TYPE_LABELS[project.type]} ·{" "}
                    {STATUS_LABELS[project.status]}
                  </p>
                </div>
                <p className={`text-sm ${muted}`}>{project.organization}</p>
                <p className="mt-2">{project.summary}</p>
                <p className={`mt-3 text-sm ${muted}`}>
                  {project.technologies.join(", ")}
                </p>
                <p className={`mt-1 text-sm ${muted}`}>
                  {formatBudget(project.budget)} ·{" "}
                  {formatDate(project.startDate)} to{" "}
                  {formatDate(project.endDate)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
