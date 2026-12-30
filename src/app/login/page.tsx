import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth, signIn } from "@/auth";
import { isAllowedEmail } from "@/lib/allowed-emails";

export const metadata: Metadata = { title: "Sign in | Kanopy Projects" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string | string[] }>;
}) {
  const { error } = await searchParams;
  const session = await auth();
  if (isAllowedEmail(session?.user?.email)) redirect("/projects");

  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-semibold tracking-tight">
          Kanopy Projects
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Sign in with your team Google account to continue.
        </p>

        {error && (
          <div
            role="alert"
            className="mt-6 rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-900 dark:border-red-800 dark:bg-red-950 dark:text-red-100"
          >
            {error === "AccessDenied" ? (
              <>
                <p className="font-semibold">
                  This account is not on the team list
                </p>
                <p className="mt-1">
                  Try another Google account, or ask an admin to add your email.
                </p>
              </>
            ) : (
              <p>Sign-in did not work. Please try again.</p>
            )}
          </div>
        )}

        <form
          className="mt-6"
          action={async () => {
            "use server";
            await signIn("google", { redirectTo: "/projects" });
          }}
        >
          <button
            type="submit"
            className="w-full cursor-pointer rounded-md bg-foreground px-4 py-2.5 font-medium text-background hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Sign in with Google
          </button>
        </form>
      </div>
    </main>
  );
}
