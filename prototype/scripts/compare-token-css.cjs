// Сравнение всех генерируемых правил Tailwind с выбранным коммитом (root 16px).
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const postcss = require('postcss');
const tailwind = require('tailwindcss');
const loadConfig = require('tailwindcss/loadConfig');
const escapeClass = require('tailwindcss/lib/util/escapeClassName').default;
const root = path.resolve(__dirname, '..');
const base = process.argv[2];
if (!base || !/^[a-f0-9]{7,40}$/.test(base)) throw new Error('Укажите SHA базового коммита');
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' });
const files = git('ls-tree', '-r', '--name-only', base, 'src').trim().split('\n');
// ls-tree из подпапки возвращает пути относительно prototype/.
const before = files.filter(f => /\.(tsx?|css)$/.test(f)).map(f => [f, git('show', `${base}:prototype/${f}`)]);
const after = before.map(([f]) => [f, fs.readFileSync(path.join(root, f), 'utf8')]);
const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'edtech-tailwind-'));
(async () => {
 try {
  fs.writeFileSync(path.join(temporary, 'before.ts'), git('show', `${base}:prototype/tailwind.config.ts`).replace('require("tailwindcss-animate")', `require(${JSON.stringify(require.resolve('tailwindcss-animate'))})`));
  const configs = [loadConfig(path.join(temporary, 'before.ts')), loadConfig(path.join(root, 'tailwind.config.ts'))];
  // Плагин остаётся в проекте; резолвинг временного конфига через абсолютный путь.
  const selectorMap = new Map();
  for (const [, text] of after) for (const m of text.matchAll(/text-\[length:var\(--(?:font-size|app-type)-(\d+)\)\]/g)) {
    selectorMap.set(escapeClass(m[0]), escapeClass(`text-[${m[1]}px]`));
  }
  for (const [, text] of after) for (const m of text.matchAll(/((?:min-|max-)?(?:w|h)|size)-\[var\(--size-(\d+)\)\]/g)) {
    selectorMap.set(escapeClass(m[0]), escapeClass(`${m[1]}-[${m[2]}px]`));
  }
  for (const [, text] of after) for (const m of text.matchAll(/(top|bottom|left|right|gap|p[trblxy]?|m[trblxy]?)-\[var\(--spacing-(\d+)\)\]/g)) {
    selectorMap.set(escapeClass(m[0]), escapeClass(`${m[1]}-[${m[2]}px]`));
  }
  const results = [];
  for (const [i, content] of [before, after].entries()) {
    const variables = {};
    for (const [file, text] of content) if (/primitives\.css$|styles\/app\.css$/.test(file)) {
      for (const m of text.matchAll(/(--[\w-]+):\s*([^;{}]+);/g)) if (!m[2].includes('var(')) variables[m[1]] = m[2].trim();
    }
    const css = await postcss([tailwind({ ...configs[i], content: content.filter(([f]) => /\.(tsx?|jsx?)$/.test(f)).map(([,raw]) => ({ raw, extension: 'tsx' })) })]).process('@tailwind utilities;', { from: undefined });
    const rules = new Map();
    css.root.walkRules(rule => {
      let selector = rule.selector;
      for (const [next, old] of selectorMap) selector = selector.split(next).join(old);
      let context = ''; for (let p = rule.parent; p && p.type !== 'root'; p = p.parent) context = `@${p.name} ${p.params}|` + context;
      const declarations = [];
      rule.walkDecls(d => {
        let value = d.value.replace(/var\((--[\w-]+)\)/g, (s, key) => variables[key] ?? s);
        value = value.replace(/calc\((-?[\d.]+)px \* -1\)/g, (_, n) => `${-Number(n)}px`);
        value = value.replace(/(-?[\d.]+)rem\b/g, (_, n) => `${Number(n) * 16}px`).replace(/\s+/g, ' ');
        declarations.push(`${d.prop}:${value}${d.important ? '!important' : ''}`);
      });
      rules.set(context + selector, declarations.join(';'));
    });
    results.push(rules);
  }
  const differences = [...new Set([...results[0].keys(), ...results[1].keys()])].filter(k => results[0].get(k) !== results[1].get(k));
  for (const k of differences) console.log(k, '\nдо:', results[0].get(k), '\nпосле:', results[1].get(k));
  console.log(`Tailwind: ${results[0].size} → ${results[1].size} правил; различий значений: ${differences.length} (root 16px).`);
  if (differences.length) process.exitCode = 1;
 } finally { fs.rmSync(temporary, { recursive: true, force: true }); }
})().catch(error => { console.error(error); process.exitCode = 1; });
