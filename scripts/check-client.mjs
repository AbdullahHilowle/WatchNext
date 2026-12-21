import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';

const root = '.next/static';
const names = ['TMDB_READ_TOKEN', 'SUPABASE_SECRET_KEY'];
const markers = [
  ...names,
  ...names.map((name) => process.env[name]).filter(Boolean),
];

let foundJavaScript = false;
for (const entry of readdirSync(root, {
  recursive: true,
  withFileTypes: true,
})) {
  if (!entry.isFile()) continue;
  const bytes = readFileSync(join(entry.parentPath, entry.name));
  if (markers.some((marker) => bytes.includes(marker))) {
    // Never print matched content or asset names into CI logs.
    throw new Error('Server-only secret marker found in client assets.');
  }
  if (entry.name.endsWith('.js') && bytes.length > 0) foundJavaScript = true;
}
if (!foundJavaScript)
  throw new Error(
    'No client JavaScript found. Run the production build first.',
  );
