#!/usr/bin/env node
// Генерируем из исходников во временной папке: checkout Box UI только читается.
import { cpSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(process.env.BOX_UI_DIR ?? join(root, '../../box-ui'));
const out = join(root, 'src/vendor/box-ui');
const check = process.argv.includes('--check');
if (process.argv.slice(2).some(arg => arg !== '--check')) throw new Error('Допустим только --check');
const temp = mkdtempSync(join(tmpdir(), 'edtech-box-ui-'));
try {
  const inputs = ['packages/tokens/scripts/build.mjs', 'packages/tokens/scripts/parse-figma.mjs',
    ...readdirSync(join(source, 'tokens/figma')).filter(f => /\.(txt|json)$/.test(f)).sort().map(f => `tokens/figma/${f}`)];
  const hash = createHash('sha256');
  for (const file of inputs) {
    const bytes = readFileSync(join(source, file));
    hash.update(file).update('\0').update(bytes).update('\0');
    mkdirSync(dirname(join(temp, file)), { recursive: true });
    cpSync(join(source, file), join(temp, file));
  }
  execFileSync(process.execPath, [join(temp, 'packages/tokens/scripts/build.mjs')], { stdio: 'pipe' });
  const expected = new Map();
  for (const file of ['primitives.css', 'theme.css', 'controls.css', 'adaptive.css']) {
    expected.set(`css/${file}`, readFileSync(join(temp, 'packages/tokens/dist/css', file), 'utf8'));
  }
  // Только CSS примитивов; TS-компоненты и иконки здесь никогда не обновляются.
  const styles = readFileSync(join(source, 'packages/react/src/styles.css'), 'utf8').replace(/^@import .*\n/gm, '');
  expected.set('css/components.css', styles);
  expected.set('TOKENS_SOURCE.json', JSON.stringify({ schema: 1, source: 'box-ui',
    inputsSha256: hash.digest('hex'), componentsCssSha256: createHash('sha256').update(styles).digest('hex'), inputs }, null, 2) + '\n');
  const drift = [];
  for (const [file, content] of expected) {
    let current;
    try { current = readFileSync(join(out, file), 'utf8'); } catch (error) { if (error.code !== 'ENOENT') throw error; }
    if (current === content) continue;
    drift.push(file);
    if (!check) { mkdirSync(dirname(join(out, file)), { recursive: true }); writeFileSync(join(out, file), content); }
  }
  if (check && drift.length) throw new Error(`Дрейф Box UI: ${drift.join(', ')}. Выполните npm run sync:box-ui и проверьте diff.`);
  console.log(check ? 'Box UI: снимок соответствует актуальным исходникам.' : `Box UI: обновлено файлов ${drift.length}; иконки и TS-компоненты не изменены.`);
} finally { rmSync(temp, { recursive: true, force: true }); }
