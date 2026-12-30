# Kanopy Projects

Internal web app for the Kanopy team to search and view government and software projects. All project data is made-up sample data.

Built with Next.js (App Router), TypeScript, Tailwind CSS and Auth.js (`next-auth` v5 beta).

## Setup

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local` and fill in the values below.
3. In [Google Cloud Console](https://console.cloud.google.com/auth/clients), create an OAuth client of type **Web application** with this redirect URI:
   `http://localhost:3000/api/auth/callback/google`
4. If the Google app is in testing mode, add each person under **Audience > Test users**.
5. Start the app with `npm run dev` and open http://localhost:3000

Other commands: `npm run lint` and `npm run build`.

## Environment variables

| Name | Purpose |
| --- | --- |
| `AUTH_SECRET` | Encrypts sessions. Generate one with `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"` |
| `AUTH_GOOGLE_ID` | Google OAuth client ID |
| `AUTH_GOOGLE_SECRET` | Google OAuth client secret |
| `ALLOWED_EMAILS` | Comma-separated emails that may sign in. Spaces and letter case are ignored. |

Restart the server after changing these. Never commit `.env.local`; Git ignores it.

To run a production build outside Vercel, also set `AUTH_TRUST_HOST=true` and add that site's redirect URI to the Google client.

## How access control works

1. **Sign-in:** Google must report the email as verified, and it must be in `ALLOWED_EMAILS`. See `src/auth.ts`.
2. **Every request:** `requireTeamMember()` in `src/lib/access.ts` checks the session and the allow list again. Every protected page calls it, and so do the functions that read project data, so a new page cannot expose data by forgetting the check.
3. **Default is no access:** if `ALLOWED_EMAILS` is empty or missing, nobody can sign in.

Access does not rely on middleware/proxy. Someone removed from the list loses access on their next request once the server has restarted with the new value.

## Trade-offs

- **JSON file instead of a database:** simple and fast for 20 projects, but changing data needs a code change. Only `src/lib/projects.ts` reads the file, so it can be replaced later.
- **Allow list in an environment variable:** no admin screen to build, but changes need a restart or redeploy.
- **JWT sessions:** need no session storage, but one session cannot be revoked individually. Remove the email from the list instead.
- **Simple text search:** matches every word typed, with no typo tolerance, ranking or paging.
- **`next-auth` beta:** v5 supports the App Router well, but is still a beta. Check its release notes before upgrading.
