# Server code

Keep database clients, TMDB requests and credentials here. Import `server-only` in modules that access secrets so Next.js rejects accidental imports into client components. A folder name alone does not enforce this boundary.
