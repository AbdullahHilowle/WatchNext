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
- `npm run verify` runs type checks, lint, formatting, Vitest, a production build, the client bundle check and Chromium tests on port 3210.
- After a build, `npm run check:client` scans `.next/static` for the names `TMDB_READ_TOKEN` and `SUPABASE_SECRET_KEY` and any nonempty values exported for them. CI uses synthetic values to catch accidental inlining. The check requires JavaScript and detects literal matches only. Encoded values and runtime responses are outside its scope.
- The hook blocks direct updates to main. Push the checked-out feature branch with a clean working tree. The hook runs both commands and stops on the first failure. It also rejects tag pushes. Branch deletions other than main skip tests.
- GitHub Actions runs **WatchNext checks** on pull requests into main, merge queues and main updates. CI requires at least one Playwright PNG under `test-results/` and retains the `browser-screenshots` artifact for seven days. Require a pull request and this check in GitHub branch rules to enforce it across clones.

## Run the test suites

- **Unit** — Run `npm test` to check the rendered landing page heading and the bundle scanner with Vitest.
- **Browser** — After installing Chromium as described above, run `npm run build && npm run test:e2e`. Playwright starts the production app on port 3210 and checks the response, title, heading and phone layout.
- **Database** — With the local Supabase configuration and stack running on localhost, use Supabase CLI 3.7.0 from the repository root to run `supabase test db supabase/tests/database`. The pgTAP test checks that the API's `public` schema exists and rolls back its transaction. No database reset is needed.

Locally, run the database suite separately from `npm run verify`. CI starts a fresh database on the runner, applies migrations and runs pgTAP automatically.

If the CLI test image is unavailable, run the same test offline with Docker and Perl's `prove` in Bash or Zsh. This checks the SQL and TAP assertions independently of the CLI runner.

```sh
(
  set -e
  runner=$(mktemp)
  trap 'rm -f "$runner"' EXIT
  cat > "$runner" <<'SH'
exec docker exec -i supabase_db_watchnext psql -XAtq -v ON_ERROR_STOP=1 -U postgres -d postgres < "$1"
SH
  prove --exec "sh $runner" supabase/tests/database/baseline.test.sql
)
```
