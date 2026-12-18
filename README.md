# WatchNext

WatchNext will suggest movies, anime and TV shows based on a title you enjoyed. This first milestone is a local landing page. No API keys or database are needed.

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

## Check a change

Run `npm run check` for all three checks, then `npm run build` for a production build.

| Command                | What it checks                                        |
| ---------------------- | ----------------------------------------------------- |
| `npm run typecheck`    | Next.js route types and TypeScript contracts          |
| `npm run lint`         | JavaScript, TypeScript, React Hooks and Next.js rules |
| `npm run format:check` | Consistent formatting without modifying files         |

Use `npm run format` to apply Prettier locally.
