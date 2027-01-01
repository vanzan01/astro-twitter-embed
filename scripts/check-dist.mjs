// Builds to a temporary folder and fails when the committed dist/ differs from that build.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const committed = join(root, 'dist');
const tsc = createRequire(import.meta.url).resolve('typescript/bin/tsc');

const filesIn = (dir) =>
  existsSync(dir)
    ? readdirSync(dir, { recursive: true }).filter((name) => statSync(join(dir, name)).isFile())
    : [];

// Beside dist/, so the source maps get the same relative paths as `npm run build` writes.
const fresh = mkdtempSync(join(root, '.dist-check-'));

try {
  const build = spawnSync(process.execPath, [tsc, '--outDir', fresh], { cwd: root, stdio: 'inherit' });
  if (build.status !== 0) {
    console.error('check:dist failed: the build did not succeed.');
    process.exitCode = 1;
  } else {
    const built = new Set(filesIn(fresh));
    const shipped = new Set(filesIn(committed));
    const problems = [...new Set([...built, ...shipped])].sort().flatMap((name) => {
      if (!shipped.has(name)) return [`missing from dist/: ${name}`];
      if (!built.has(name)) return [`not made by the build: dist/${name}`];
      const same = readFileSync(join(fresh, name)).equals(readFileSync(join(committed, name)));
      return same ? [] : [`differs from the build: dist/${name}`];
    });

    if (problems.length > 0) {
      console.error(`check:dist failed:\n  ${problems.join('\n  ')}\nRun \`npm run build\` and commit dist/.`);
      process.exitCode = 1;
    } else {
      console.log(`check:dist passed: ${built.size} files in dist/ match a fresh build.`);
    }
  }
} finally {
  rmSync(fresh, { recursive: true, force: true });
}
