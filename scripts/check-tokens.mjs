// Fails on design values written outside src/shared/theme: raw colors,
// raw radius, raw type. Each has one owner; a literal elsewhere drifts.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const SRC = new URL('../src', import.meta.url).pathname;
const OWNER = join(SRC, 'shared/theme');
const SKIP = [join(SRC, 'mocks')];

const RULES = [
  { re: /#[0-9a-fA-F]{3,8}\b/, why: 'raw hex color' },
  { re: /\brgba?\(/, why: 'raw rgb color' },
  {
    re: /borderRadius:\s*\d/,
    why: 'raw borderRadius (use rounded-card / -control / -field)',
  },
  {
    re: /\b(fontSize|fontWeight|fontFamily|lineHeight):\s*['"\d]/,
    why: 'raw type (use a Text variant)',
  },
  {
    re: /\b(text-(xs|sm|base|lg|[2-9]?xl)|font-(thin|light|normal|medium|semibold|bold|black))\b/,
    why: 'Tailwind type class (use a Text variant)',
  },
  {
    re: /\brounded-(sm|md|lg|xl|2xl|3xl|full|none)\b/,
    why: 'size radius class (use a role)',
  },
];

function* files(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (path === OWNER || SKIP.includes(path)) continue;
    if (statSync(path).isDirectory()) yield* files(path);
    else if (/\.tsx?$/.test(name) && !/\.test\.tsx?$/.test(name)) yield path;
  }
}

const problems = [];
for (const file of files(SRC)) {
  readFileSync(file, 'utf8')
    .split('\n')
    .forEach((line, i) => {
      if (line.trim().startsWith('//')) return;
      for (const { re, why } of RULES) {
        if (re.test(line)) {
          problems.push(
            `  ${relative(SRC, file)}:${i + 1}  ${why}\n    ${line.trim()}`,
          );
        }
      }
    });
}

if (problems.length) {
  console.error(
    `Design values outside src/shared/theme:\n\n${problems.join('\n')}\n`,
  );
  console.error(
    'Use a token class, a Text variant, or useColor() for string props.',
  );
  process.exit(1);
}
