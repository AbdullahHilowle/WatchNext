# Supabase

Local configuration and migrations live here. The baseline intentionally has no application tables; later stories add the schema and row-level security policies.

From the repository root, use Supabase CLI 3.7.0 and a running Docker Desktop. These steps are for the local stack only. Never link the CLI to a hosted project or use `--remote` for local development. No credentials are required.

Before starting, confirm Docker defaults to publishing ports on localhost only. If you cannot confirm this, leave the stack stopped. Get the machine owner's approval before changing Docker-wide settings. A custom bridge with a loopback binding alone did not prevent Docker Desktop from publishing Supabase ports on all interfaces.

Start from the repository root and immediately check both Docker and the host listeners:

```sh
supabase start
docker ps --filter label=com.supabase.cli.project=watchnext --format '{{.Names}} {{.Ports}}'
lsof -nP -iTCP:54320-54329 -sTCP:LISTEN
```

Every published WatchNext port must listen only on `127.0.0.1` or `::1`. If either check shows a wildcard (`*`, `0.0.0.0` or `[::]`), another non-loopback address, or you cannot verify the bindings, run `supabase stop` immediately. Only after both checks pass, generate the types:

```sh
npm run db:types
```

Open [Supabase Studio](http://127.0.0.1:54323) to inspect the database. The first start downloads local container images. Do not share the keys printed by the CLI.

## Reproducibility check

On the new, disposable local database only (reset deletes local data), run:

```sh
supabase db reset --no-seed
npm run db:types -- --check
```

The migration rebuilds the baseline and the check compares freshly generated TypeScript types against `src/lib/database.types.ts`. Commit the generated types after review; never edit them manually. If generation fails, the previous types file is preserved.

When finished, run `supabase stop` from this repository. Keep `.temp/`, `.branches/`, and files containing credentials out of Git.

See the [Supabase CLI local development guide](https://supabase.com/docs/guides/local-development).
