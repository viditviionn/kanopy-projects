import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">
        Project not found
      </h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        There is no project with this ID.
      </p>
      <Link
        href="/projects"
        className="mt-6 font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        View all projects
      </Link>
    </main>
  );
}
