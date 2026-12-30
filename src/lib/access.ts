import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { isAllowedEmail } from "./allowed-emails";

/**
 * The single access check for protected pages and data functions.
 * The allow list is read again on every request, so removing someone
 * takes effect without waiting for their session to expire.
 */
export const requireTeamMember = cache(async () => {
  const session = await auth();
  const email = session?.user?.email;

  if (!email) redirect("/login");
  if (!isAllowedEmail(email)) redirect("/login?error=AccessDenied");

  return { email };
});
