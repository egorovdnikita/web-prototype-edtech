import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readFileSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(process.env.BOX_UI_DIR ?? join(root, '../../box-ui'));
test('Синхронизация: воспроизводимость, обнаружение дрейфа, сохранение иконок и TS', () => {
  const temp = mkdtempSync(join(tmpdir(), 'edtech-sync-test-'));
  try {
    mkdirSync(join(temp, 'scripts'));
    cpSync(join(root, 'scripts/sync-box-ui.mjs'), join(temp, 'scripts/sync-box-ui.mjs'));
    mkdirSync(join(temp, 'src/vendor/box-ui'), { recursive: true });
    const untouched = ['icons.json', 'components.tsx', 'VERSION'];
    for (const file of untouched) writeFileSync(join(temp, 'src/vendor/box-ui', file), 'не менять\n');
    const run = (...args) => spawnSync(process.execPath, [join(temp, 'scripts/sync-box-ui.mjs'), ...args], {
      env: { ...process.env, BOX_UI_DIR: source }, encoding: 'utf8',
    });
    assert.equal(run().status, 0);
    const css = join(temp, 'src/vendor/box-ui/css/theme.css');
    const expected = readFileSync(css, 'utf8');
    assert.equal(run('--check').status, 0);
    assert.equal(run().status, 0);
    assert.equal(readFileSync(css, 'utf8'), expected);
    writeFileSync(css, expected + '\n/* дрейф */');
    const drift = run('--check');
    assert.notEqual(drift.status, 0);
    assert.match(drift.stderr, /Дрейф Box UI: css\/theme.css/);
    assert.equal(readFileSync(css, 'utf8'), expected + '\n/* дрейф */');
    assert.equal(run().status, 0);
    assert.equal(readFileSync(css, 'utf8'), expected);
    for (const file of untouched) assert.equal(readFileSync(join(temp, 'src/vendor/box-ui', file), 'utf8'), 'не менять\n');
  } finally { rmSync(temp, { recursive: true, force: true }); }
});
