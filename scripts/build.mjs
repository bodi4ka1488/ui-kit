#!/usr/bin/env node
// UI-KIT build: data/*.json → файли скілів у plugins/ui-kit.
//   node scripts/build.mjs          — перевірити дані й згенерувати файли
//   node scripts/build.mjs --check  — лише перевірити (CI): дані валідні і згенеровані файли актуальні
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');
const PLUGIN = join(ROOT, 'plugins', 'ui-kit');
const SKILLS = join(PLUGIN, 'skills');
const GENERATED_NOTE = '<!-- Згенеровано scripts/build.mjs з data/*.json. Не редагуйте вручну: змініть JSON і запустіть `node scripts/build.mjs`. -->';

const readJson = (p) => JSON.parse(readFileSync(join(ROOT, p), 'utf8'));
const categories = readJson('data/categories.json');
const rules = readJson('data/rules.json');
const directions = readJson('data/directions.json');
const tokens = readJson('data/tokens.json');

// ---------- validation ----------
const errors = [];
const warnings = [];
const SEVERITIES = ['must', 'should', 'avoid'];
const REQUIRED = ['id', 'category', 'rule', 'value', 'why', 'figma', 'css', 'severity', 'sources', 'tags'];
const catById = Object.fromEntries(categories.map((c) => [c.id, c]));
const seen = new Set();

for (const r of rules) {
  const where = r.id || JSON.stringify(r).slice(0, 60);
  for (const f of REQUIRED) {
    if (r[f] === undefined || r[f] === null || r[f] === '') errors.push(`${where}: немає поля "${f}"`);
  }
  if (seen.has(r.id)) errors.push(`${where}: id повторюється`);
  seen.add(r.id);
  const cat = catById[r.category];
  if (!cat) errors.push(`${where}: невідома категорія "${r.category}" (див. data/categories.json)`);
  else if (!new RegExp(`^${cat.prefix}-\\d{3}$`).test(r.id)) errors.push(`${where}: id має бути у форматі ${cat.prefix}-NNN`);
  if (!SEVERITIES.includes(r.severity)) errors.push(`${where}: severity має бути одним з ${SEVERITIES.join('/')}`);
  if (!Array.isArray(r.sources) || r.sources.length === 0) errors.push(`${where}: потрібне хоча б одне джерело`);
  else for (const s of r.sources) if (!/^https?:\/\//.test(s)) errors.push(`${where}: джерело не URL: ${s}`);
  if (!Array.isArray(r.tags)) errors.push(`${where}: tags має бути масивом`);
}

function luminance(hex) {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a, b) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

const DIR_REQUIRED = ['id', 'name', 'nameUk', 'summary', 'fonts', 'colors', 'radius', 'shadow', 'density', 'typeScaleRatio', 'layout', 'signature', 'doNot'];
const COLOR_KEYS = ['bg', 'surface', 'text', 'muted', 'accent', 'accentContrast', 'border'];
const dirIds = new Set();
for (const d of directions) {
  const where = `direction ${d.id}`;
  for (const f of DIR_REQUIRED) if (d[f] === undefined) errors.push(`${where}: немає поля "${f}"`);
  if (dirIds.has(d.id)) errors.push(`${where}: id повторюється`);
  dirIds.add(d.id);
  if (!/^[a-z0-9-]+$/.test(d.id || '')) errors.push(`${where}: id лише a-z, 0-9, -`);
  const c = d.colors || {};
  for (const k of COLOR_KEYS) if (!/^#[0-9a-fA-F]{6}$/.test(c[k] || '')) errors.push(`${where}: colors.${k} має бути #RRGGBB`);
  if (COLOR_KEYS.every((k) => /^#[0-9a-fA-F]{6}$/.test(c[k] || ''))) {
    const checks = [
      ['text', 'bg', 4.5], ['text', 'surface', 4.5], ['accentContrast', 'accent', 4.5], ['muted', 'bg', 4.5],
    ];
    for (const [fg, bg, min] of checks) {
      const ratio = contrast(c[fg], c[bg]);
      if (ratio < min) errors.push(`${where}: контраст ${fg}/${bg} = ${ratio.toFixed(2)}:1 < ${min}:1 (WCAG 1.4.3)`);
    }
    const accentOnBg = contrast(c.accent, c.bg);
    if (accentOnBg < 3) warnings.push(`${where}: accent на bg = ${accentOnBg.toFixed(2)}:1 — не використовуйте accent для тексту чи меж контролів`);
  }
}

if (warnings.length) console.warn(warnings.map((w) => `warn  ${w}`).join('\n'));
if (errors.length) {
  console.error(errors.map((e) => `error ${e}`).join('\n'));
  console.error(`\n${errors.length} помилок. Нічого не згенеровано.`);
  process.exit(1);
}

// ---------- generation ----------
const out = new Map(); // path → content

const sevLabel = { must: 'MUST', should: 'SHOULD', avoid: 'AVOID' };
const byCat = (id) => rules.filter((r) => r.category === id).sort((a, b) => a.id.localeCompare(b.id));
const oneLine = (s) => String(s).replace(/\s*\n\s*/g, ' ').trim();

function ruleBlock(r) {
  return [
    `### ${r.id} · ${sevLabel[r.severity]} — ${oneLine(r.rule)}`,
    '',
    `- **Значення:** ${oneLine(r.value)}`,
    `- **Чому:** ${oneLine(r.why)}`,
    `- **Figma:** ${oneLine(r.figma)}`,
    `- **Код:** \`${oneLine(r.css).replace(/`/g, "'")}\``,
    `- **Джерела:** ${r.sources.join(' · ')}`,
    '',
  ].join('\n');
}

for (const c of categories) {
  const list = byCat(c.id);
  const body = [
    GENERATED_NOTE,
    `# ${c.title} (${c.prefix})`,
    '',
    `${c.summary} Правил: ${list.length}.`,
    '',
    'Severity: **MUST** — обов\'язково; **SHOULD** — за замовчуванням, відхилення лише з причиною; **AVOID** — антипатерн.',
    '',
    ...list.map(ruleBlock),
  ].join('\n');
  out.set(join(SKILLS, 'ui-standards', 'references', `${c.id}.md`), body);
}

const checklist = [
  GENERATED_NOTE,
  '# Чекліст UI-KIT',
  '',
  'Короткий список для перевірки макета чи сторінки. Повне формулювання, значення і джерела — у `references/<категорія>.md` скілу ui-standards.',
  '',
  ...categories.flatMap((c) => {
    const list = byCat(c.id);
    if (!list.length) return [];
    return [
      `## ${c.title}`,
      '',
      ...list.map((r) => `- [ ] **${r.id}** ${sevLabel[r.severity]} — ${oneLine(r.rule)} _(${oneLine(r.value)})_`),
      '',
    ];
  }),
].join('\n');
out.set(join(SKILLS, 'ui-standards', 'references', 'checklist.md'), checklist);
out.set(join(SKILLS, 'design-review', 'checklist.md'), checklist);

// tokens.css
const cssName = (k) => String(k).replace(/\./g, '-');
const groups = [
  ['space', 'space'], ['fontSize', 'text'], ['lineHeight', 'leading'], ['measure', 'measure'],
  ['radius', 'radius'], ['shadow', 'shadow'], ['size', 'size'], ['container', 'container'],
  ['duration', 'duration'], ['easing', 'ease'], ['zIndex', 'z'],
];
const tokenCss = [
  '/* UI-KIT base tokens. Згенеровано з data/tokens.json — не редагуйте вручну. */',
  '/* Breakpoints (не можна використати var() у @media): ' +
    Object.entries(tokens.breakpoint).map(([k, v]) => `${k} ${v}`).join(', ') + ' */',
  ':root {',
  ...groups.flatMap(([group, prefix]) => [
    `  /* ${group} */`,
    ...Object.entries(tokens[group]).map(([k, v]) => `  --${prefix}-${cssName(k)}: ${v};`),
  ]),
  `  --space-section: ${tokens.section.fluid};`,
  '}',
  '',
  '@media (prefers-reduced-motion: reduce) {',
  '  *, *::before, *::after {',
  '    animation-duration: 0.01ms !important;',
  '    animation-iteration-count: 1 !important;',
  '    transition-duration: 0.01ms !important;',
  '    scroll-behavior: auto !important;',
  '  }',
  '}',
  '',
].join('\n');
out.set(join(SKILLS, 'ui-standards', 'assets', 'tokens.css'), tokenCss);
out.set(join(SKILLS, 'ui-standards', 'assets', 'tokens.json'), JSON.stringify(tokens, null, 2) + '\n');

// directions
const fontStack = (name, fallback) => (name ? `"${name}", ${fallback}` : fallback);
export function directionCss(d) {
  const f = d.fonts || {};
  const c = d.colors;
  return [
    `/* UI-KIT direction: ${d.name} (${d.nameUk}). Згенеровано з data/directions.json. */`,
    d.fontsHref ? `@import url("${d.fontsHref}");` : `/* Підключіть шрифти: ${[f.display, f.body, f.mono].filter(Boolean).join(', ')} (Google Fonts) */`,
    ':root {',
    `  --font-display: ${fontStack(f.display, 'Georgia, serif')};`,
    `  --font-body: ${fontStack(f.body, 'system-ui, sans-serif')};`,
    `  --font-mono: ${fontStack(f.mono, 'ui-monospace, monospace')};`,
    `  --font-display-weight: ${f.displayWeight || 600};`,
    `  --type-ratio: ${d.typeScaleRatio};`,
    ...COLOR_KEYS.map((k) => `  --color-${k.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase())}: ${c[k]};`),
    `  --radius-base: ${d.radius};`,
    `  --shadow-base: ${d.shadow};`,
    `  /* density: ${d.density} */`,
    '}',
    '',
  ].join('\n');
}

const dirDir = join(SKILLS, 'design-direction', 'directions');
for (const d of directions) out.set(join(dirDir, `${d.id}.css`), directionCss(d));

const dirMd = [
  GENERATED_NOTE,
  '# Дизайн-напрями UI-KIT',
  '',
  'Оберіть ОДИН напрям на проєкт. Токени напряму — у `directions/<id>.css`; базові відступи, motion і розміри — у `../ui-standards/assets/tokens.css`.',
  '',
  ...directions.flatMap((d) => [
    `## ${d.nameUk} — \`${d.id}\` (${d.name})`,
    '',
    oneLine(d.summary),
    '',
    `- **Підходить:** ${(d.goodFor || []).join(', ')}`,
    `- **Не підходить:** ${(d.avoidFor || []).join(', ')}`,
    `- **Шрифти:** display — ${d.fonts.display} (${d.fonts.displayWeight || 600}); body — ${d.fonts.body}${d.fonts.mono ? `; mono — ${d.fonts.mono}` : ''}`,
    `- **Кольори:** ${COLOR_KEYS.map((k) => `${k} \`${d.colors[k]}\``).join(', ')}`,
    `- **Форма:** radius \`${d.radius}\`, shadow \`${d.shadow}\`, density ${d.density}, type ratio ${d.typeScaleRatio}`,
    `- **Композиція:** ${oneLine(d.layout)}`,
    `- **Впізнавані прийоми:** ${d.signature.join('; ')}`,
    `- **Не робити:** ${d.doNot.join('; ')}`,
    '',
  ]),
].join('\n');
out.set(join(SKILLS, 'design-direction', 'directions.md'), dirMd);

// ---------- write or check ----------
let stale = [];
for (const [path, content] of out) {
  const current = existsSync(path) ? readFileSync(path, 'utf8') : null;
  if (current === content) continue;
  if (CHECK) stale.push(path);
  else {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, content);
  }
}
// remove direction css for deleted directions
if (existsSync(dirDir)) {
  for (const file of readdirSync(dirDir)) {
    if (!out.has(join(dirDir, file))) {
      if (CHECK) stale.push(join(dirDir, file));
      else rmSync(join(dirDir, file));
    }
  }
}

const rel = (p) => p.slice(ROOT.length + 1).replace(/\\/g, '/');
if (CHECK) {
  if (stale.length) {
    console.error('Згенеровані файли застаріли — запустіть `node scripts/build.mjs` і закомітьте:\n' + stale.map((p) => '  ' + rel(p)).join('\n'));
    process.exit(1);
  }
  console.log(`OK: ${rules.length} правил, ${directions.length} напрямів, файли актуальні.`);
} else {
  const counts = categories.map((c) => `${c.prefix} ${byCat(c.id).length}`).join(', ');
  console.log(`OK: ${rules.length} правил (${counts}), ${directions.length} напрямів → ${out.size} файлів.`);
}
