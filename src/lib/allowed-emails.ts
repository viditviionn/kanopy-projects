import "server-only";

/** An empty or missing ALLOWED_EMAILS denies everyone. */
export function isAllowedEmail(email: string | null | undefined): boolean {
  const normalized = email?.trim().toLowerCase();
  if (!normalized) return false;

  return (process.env.ALLOWED_EMAILS ?? "")
    .split(",")
    .map((entry) => entry.trim().toLowerCase())
    .includes(normalized);
}
