// Статическая проверка ссылок во всём UI, включая снимок компонентов.
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const walk = dir => readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(join(dir, e.name)) : /\.(css|tsx?|mjs)$/.test(e.name) ? [join(dir, e.name)] : []);
const files = [...walk(join(root, 'src')), join(root, 'tailwind.config.ts')];
const contents = files.map(file => [file, readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')]);
const definitions = new Set(['--font-inter']); // next/font
for (const [, text] of contents) for (const m of text.matchAll(/(--[\w-]+)\s*:/g)) definitions.add(m[1]);
const errors = [];
for (const [file, text] of contents) for (const m of text.matchAll(/var\((--[\w-]+)\s*[,)]/g)) {
  if (!definitions.has(m[1])) errors.push(`${file.slice(root.length + 1)}: ${m[1]}`);
}
for (const [file, text] of contents) {
  if (file.includes('/vendor/')) continue;
  const relative = file.slice(root.length + 1);
  // Metadata — внешний API: CSS var там не разрешаются.
  const ui = relative === 'src/app/layout.tsx' ? text.replace('themeColor: "#ffffff"', '') : text;
  if (/["'`]#[\da-f]{3,8}\b|\b(?:rgb|rgba|hsl|hsla)\(/i.test(ui)) errors.push(`${relative}: цвет вне роли Box UI`);
  if (/text-\[\d+px\]/.test(ui)) errors.push(`${relative}: размер текста вне токенов`);
}
const modes = readFileSync(join(root, 'src/lib/style.ts'), 'utf8');
const theme = readFileSync(join(root, 'src/vendor/box-ui/css/theme.css'), 'utf8');
for (const [constant, attr] of [['FONT', 'font'], ['RADIUS', 'radius']]) {
  const mode = modes.match(new RegExp(`export const ${constant} = "([^"]+)"`))?.[1];
  if (!mode || !theme.includes(`[data-${attr}="${mode}"]`)) errors.push(`Мода ${constant}: ${mode}`);
}
for (const mode of [...modes.matchAll(/(?:soc|hist): "([^"]+)"/g)].map(m => m[1])) {
  if (!theme.includes(`[data-accent="${mode}"]`)) errors.push(`Мода accent: ${mode}`);
}
if (errors.length) throw new Error(`Неопределённые токены:\n${[...new Set(errors)].join('\n')}`);
console.log(`Ссылки токенов: ${files.length} файлов, ${definitions.size} определений; неизвестных ссылок нет.`);
