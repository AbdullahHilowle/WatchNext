# WatchNext

WatchNext will suggest movies, anime and TV shows based on a title you enjoyed. This first milestone is a local landing page. No API keys or database are needed to view the landing page.

## Run locally

Use Node.js 22.22.2 (with nvm, run `nvm use` in this directory).

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) or the URL printed by Next.js.

## Project layout

- `src/app` contains App Router pages, shared layout and global styles. The root page is `page.tsx`.
- `src/components` contains reusable UI, including the landscape illustration.
- `src/lib/server` is reserved for server integrations.

## Local database

For the local Supabase setup, migrations, and TypeScript type generation, see [Supabase](supabase/README.md).

## Check a change

Run `npm run check` for all three checks, then `npm run build` for a production build.

| Command                | What it checks                                        |
| ---------------------- | ----------------------------------------------------- |
| `npm run typecheck`    | Next.js route types and TypeScript contracts          |
| `npm run lint`         | JavaScript, TypeScript, React Hooks and Next.js rules |
| `npm run format:check` | Consistent formatting without modifying files         |

Use `npm run format` to apply Prettier locally.

## Before sharing changes

Use the Node version in `.nvmrc`. After `npm ci`, install Gitleaks (on macOS, `brew install gitleaks`) and run `npx playwright install chromium --only-shell`. For a fresh clone with no custom hook directory, enable the local hook with `git config --local core.hooksPath .githooks`.

- `npm run scan` checks the committed history through HEAD for private paths and likely secrets, including files removed in later commits.
- `npm run verify` runs type checks, lint, formatting, Vitest, a production build and Chromium tests on port 3210. Run this while editing to check work before committing.
- The hook blocks direct updates to main. Push the checked-out feature branch with a clean working tree. The hook runs both commands and stops on the first failure. It also rejects tag pushes. Branch deletions other than main skip tests.
- GitHub Actions runs **WatchNext checks** on pull requests into main, merge queues and main updates. It saves browser screenshots for seven days. Require a pull request and this check in GitHub branch rules to enforce it across clones.
