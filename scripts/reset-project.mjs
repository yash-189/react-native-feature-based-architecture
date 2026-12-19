// Removes the events demo and leaves the architecture, auth and tooling.
// Run once when starting a real app from this template.
import { execSync } from 'node:child_process';
import { readFileSync, rmSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const remove = [
  'src/entities/event',
  'src/features/browse-events',
  'src/features/save-event',
  'src/mocks/data/events.ts',
  'src/mocks/handlers/events.ts',
  'src/app/(app)/events',
  'src/app/(app)/(tabs)/saved.tsx',
  '.maestro/browse-and-save.yaml',
];

for (const path of remove) {
  rmSync(new URL(path, root), { recursive: true, force: true });
  console.log(`removed ${path}`);
}

const write = (path, text) => {
  writeFileSync(new URL(path, root), text);
  console.log(`rewrote ${path}`);
};

write(
  'src/mocks/handlers/index.ts',
  "import { authHandlers } from './auth';\n\nexport const handlers = [...authHandlers];\n",
);

write(
  'src/app/(app)/(tabs)/index.tsx',
  `import { Screen, Text } from '@/shared/ui';

export default function HomeScreen() {
  return (
    <Screen>
      <Text variant="headline">Home</Text>
    </Screen>
  );
}
`,
);

const tabs = new URL('src/app/(app)/(tabs)/_layout.tsx', root);
writeFileSync(
  tabs,
  readFileSync(tabs, 'utf8').replace(/\s*\{ name: 'saved'[^}]*\},/, ''),
);

const keys = new URL('src/shared/lib/query.ts', root);
writeFileSync(
  keys,
  readFileSync(keys, 'utf8').replace(/\s*events: \{[\s\S]*?\n {2}\},/, ''),
);

const appLayout = new URL('src/app/(app)/_layout.tsx', root);
writeFileSync(
  appLayout,
  readFileSync(appLayout, 'utf8').replace(
    /\s*<Stack\.Screen\s+name="events\/\[id\]"[\s\S]*?\/>/,
    '',
  ),
);

// Tidy what the edits above left behind, and regenerate route types so
// the deleted routes stop type-checking.
execSync('npx biome check --write src', { stdio: 'inherit', cwd: root });
execSync('node scripts/gen-route-types.mjs', { stdio: 'inherit', cwd: root });

console.log(
  '\nDone. Run `npm run check` to confirm, then add your own entities.',
);
