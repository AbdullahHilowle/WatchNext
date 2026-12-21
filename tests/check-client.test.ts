import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterEach, beforeEach, expect, test } from 'vitest';

let cwd: string;
let chunks: string;
const env = {
  TMDB_READ_TOKEN: 'sample-film-marker',
  SUPABASE_SECRET_KEY: 'sample-db-marker',
};

beforeEach(() => {
  cwd = mkdtempSync(join(tmpdir(), 'watchnext-client-'));
  chunks = join(cwd, '.next/static/chunks');
  mkdirSync(chunks, { recursive: true });
});
afterEach(() => rmSync(cwd, { recursive: true, force: true }));

function check() {
  return spawnSync(process.execPath, [resolve('scripts/check-client.mjs')], {
    cwd,
    env: { NODE_ENV: 'test', ...env },
    encoding: 'utf8',
  });
}

test('accepts public configuration in a client chunk', () => {
  writeFileSync(join(chunks, 'main.js'), 'NEXT_PUBLIC_SUPABASE_URL');
  expect(check().status).toBe(0);
});

test('requires client JavaScript', () => {
  writeFileSync(join(chunks, 'styles.css'), 'body {}');
  expect(check().status).toBe(1);
});

test.each([...Object.keys(env), ...Object.values(env)])(
  'rejects %s without logging it',
  (marker) => {
    writeFileSync(join(chunks, 'main.js'), 'safe');
    writeFileSync(join(chunks, 'extra.js.map'), marker);
    const result = check();
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('Server-only secret marker');
    expect(result.stdout + result.stderr).not.toContain(marker);
  },
);
