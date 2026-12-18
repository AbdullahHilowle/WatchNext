import { execFileSync } from 'node:child_process';

const paths = execFileSync(
  'git',
  [
    'log',
    'HEAD',
    '--full-history',
    '-m',
    '--no-renames',
    '--format=',
    '--name-only',
    '-z',
  ],
  { encoding: 'utf8' },
).split('\0');
const privatePath =
  /(^|\/)(agents\.md|\.env(?!\.example$)[^/]*|\.npmrc|\.DS_Store|[^/]+\.(pem|key|p12|log)|id_(rsa|ed25519)|node_modules|\.next|\.vercel|coverage|playwright-report|test-results|Shared AI Memory)(\/|$)/i;
for (const path of new Set(paths)) {
  if (privatePath.test(path)) {
    throw new Error(
      'Private or generated file in Git history. Review locally before sharing.',
    );
  }
}
