import type { Metadata } from "next";
import { signOut } from "@/auth";
import { requireTeamMember } from "@/lib/access";
import { searchProjects } from "@/lib/projects";

export const metadata: Metadata = { title: "Projects | Kanopy Projects" };

export default async function ProjectsPage() {
  const { email } = await requireTeamMember();
  const projects = await searchProjects();

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
        <form
          className="flex flex-wrap items-center gap-3 text-sm"
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/login" });
          }}
        >
          <span className="text-zinc-600 dark:text-zinc-400">{email}</span>
          <button
            type="submit"
            className="cursor-pointer rounded-md border border-zinc-300 px-3 py-1.5 font-medium hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-zinc-700 dark:hover:bg-zinc-900"
          >
            Sign out
          </button>
        </form>
      </div>
      <p className="mt-6">
        You are signed in. {projects.length} sample projects are available.
      </p>
    </main>
  );
}
