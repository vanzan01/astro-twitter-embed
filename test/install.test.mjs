import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, lstatSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));

// Stands in for a git install. --install-links packs the folder as npm packs a
// git checkout (only `files`), where a plain folder install would just symlink it.
test('installs with install scripts off and imports', () => {
  const project = mkdtempSync(join(tmpdir(), 'astro-twitter-embed-install-'));
  try {
    writeFileSync(join(project, 'package.json'), '{ "private": true, "type": "module" }\n');
    execFileSync(
      process.execPath,
      [process.env.npm_execpath, 'install', '--ignore-scripts', '--install-links', '--no-audit', '--no-fund', root],
      { cwd: project, stdio: 'inherit' },
    );

    const installed = join(project, 'node_modules', 'astro-twitter-embed');
    assert.equal(lstatSync(installed).isSymbolicLink(), false);
    assert.equal(existsSync(join(installed, 'src')), false);

    const name = execFileSync(
      process.execPath,
      ['--input-type=module', '-e', "const m = await import('astro-twitter-embed'); console.log(m.default().name)"],
      { cwd: project, encoding: 'utf8' },
    );
    assert.equal(name.trim(), 'astro-twitter-embed');
  } finally {
    rmSync(project, { recursive: true, force: true });
  }
});
