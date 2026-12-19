// Expo Router writes typed-route declarations (.expo/types/router.d.ts)
// only while the dev server runs. A fresh clone or CI has none, and tsc
// then accepts any route string. This starts the server just long enough
// to write them.
import { spawn } from 'node:child_process';
import { existsSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join } from 'node:path';

const TYPES = new URL('../.expo/types/router.d.ts', import.meta.url);
const PORT = '8199';
const TIMEOUT_MS = 90_000;

const APP_DIR = new URL('../src/app', import.meta.url).pathname;

function newestRouteChange(dir) {
  let newest = statSync(dir).mtimeMs;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    const stat = statSync(path);
    newest = Math.max(
      newest,
      stat.isDirectory() ? newestRouteChange(path) : stat.mtimeMs,
    );
  }
  return newest;
}

// Locally, skip the server when no route changed since the types were
// written. CI and `--force` always regenerate.
const fresh =
  existsSync(TYPES) && statSync(TYPES).mtimeMs > newestRouteChange(APP_DIR);
if (fresh && !process.env.CI && !process.argv.includes('--force')) {
  console.log('Route types are up to date.');
  process.exit(0);
}

const startedAt = Date.now();
rmSync(TYPES, { force: true });

const server = spawn('npx', ['expo', 'start', '--port', PORT], {
  env: { ...process.env, CI: '1' },
  stdio: 'ignore',
  detached: true,
});

const stop = () => {
  try {
    process.kill(-server.pid, 'SIGTERM');
  } catch {}
};

const timer = setInterval(() => {
  if (existsSync(TYPES) && statSync(TYPES).mtimeMs >= startedAt) {
    clearInterval(timer);
    stop();
    console.log('Route types written to .expo/types/router.d.ts');
    process.exit(0);
  }
  if (Date.now() - startedAt > TIMEOUT_MS) {
    clearInterval(timer);
    stop();
    console.error('Timed out waiting for Expo to write route types.');
    process.exit(1);
  }
}, 500);
