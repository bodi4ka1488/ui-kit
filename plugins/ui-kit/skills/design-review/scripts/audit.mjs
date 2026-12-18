#!/usr/bin/env node
// UI-KIT audit: евристичний сканер стилів і розмітки на типові порушення стандартів.
// Використання: node audit.mjs <папка> [--json]
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname, basename, relative, resolve } from 'node:path';

const root = resolve(process.argv[2] || '.');
const asJson = process.argv.includes('--json');
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'build', '.next', '.nuxt', '.svelte-kit', '.astro', 'out', 'coverage', 'vendor', '.turbo', '.vercel']);
const EXT = new Set(['.css', '.scss', '.sass', '.less', '.html', '.htm', '.jsx', '.tsx', '.js', '.ts', '.vue', '.svelte', '.astro']);
const MARKUP = new Set(['.html', '.htm', '.jsx', '.tsx', '.vue', '.svelte', '.astro']);

// Дозволені px: шкала відступів, шкала шрифтів, тонкі лінії, розміри контролів/іконок, breakpoints, контейнери;
// а також будь-які розміри layout ≥ 64px, кратні 8 (8pt grid).
const ALLOWED_PX = new Set([0, 1, 2, 3, 4, 8, 12, 14, 16, 18, 20, 24, 28, 30, 32, 36, 40, 44, 48, 56, 60, 64, 72, 80, 96, 128,
  320, 375, 390, 640, 720, 768, 1024, 1200, 1280, 1440, 1536, 9999]);

const files = [];
(function walk(dir) {
  let entries;
  try { entries = readdirSync(dir); } catch { return; }
  for (const name of entries) {
    if (SKIP_DIRS.has(name)) continue;
    const p = join(dir, name);
    let st;
    try { st = statSync(p); } catch { continue; }
    if (st.isDirectory()) walk(p);
    else if (EXT.has(extname(name)) && !/\.min\./.test(name) && st.size < 1_000_000) files.push(p);
  }
})(root);

const findings = [];
const add = (category, severity, file, line, message, snippet) =>
  findings.push({ category, severity, file: relative(root, file).replace(/\\/g, '/'), line, message, snippet: snippet.trim().slice(0, 140) });

const isTokenFile = (f) => /token|theme|variables|direction|palette/i.test(basename(f));
let hasReducedMotion = false;
let hasAnimation = false;
let hasFocusVisible = false;
const outlineNone = [];

for (const file of files) {
  const ext = extname(file);
  const text = readFileSync(file, 'utf8');
  if (/prefers-reduced-motion|motion-safe|motion-reduce|useReducedMotion/.test(text)) hasReducedMotion = true;
  if (/focus-visible/.test(text)) hasFocusVisible = true;
  const tokenFile = isTokenFile(file);
  const lines = text.split(/\r?\n/);

  lines.forEach((line, i) => {
    const n = i + 1;
    const isCustomProp = /^\s*--[\w-]+\s*:/.test(line);

    if (/@keyframes|animation\s*:|animate-\w|transition\s*:/.test(line)) hasAnimation = true;

    // 1. px поза шкалою
    if (!tokenFile && !isCustomProp && !/@media|@container|url\(|data:image|viewBox|https?:/.test(line)) {
      for (const m of line.matchAll(/(?<![\w.#-])(-?\d+(?:\.\d+)?)px\b/g)) {
        const v = Math.abs(parseFloat(m[1]));
        if (!ALLOWED_PX.has(v) && !(v >= 64 && v % 8 === 0)) add('spacing', 'should', file, n, `Значення ${m[0]} поза шкалою 4/8 — візьміть токен (--space-*, --text-*, --size-*)`, line);
      }
      for (const m of line.matchAll(/\b[\w:-]+-\[(\d+(?:\.\d+)?)px\]/g)) {
        add('spacing', 'should', file, n, `Tailwind arbitrary value ${m[0]} — використайте значення зі шкали`, line);
      }
    }

    // 2. сирі кольори
    if (!tokenFile && !isCustomProp) {
      const colors = line.match(/(?<![\w&/])#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b|\brgba?\(\s*\d|\bhsla?\(\s*\d/g);
      if (colors && !/<meta|theme-color|mask-icon/.test(line)) add('color', 'should', file, n, `Сирий колір ${colors[0]} — використайте semantic token var(--color-*)`, line);
    }

    // 3. outline none
    if (/outline\s*:\s*(none|0)\b|outline-none\b|focus:outline-none/.test(line)) outlineNone.push([file, n, line]);

    // 4. transition all / layout-властивості
    if (/transition\s*:\s*all\b|\btransition-all\b/.test(line)) add('motion', 'avoid', file, n, '`transition: all` — перелічіть конкретні властивості (transform, opacity, color)', line);
    if (/transition(-property)?\s*:[^;]*\b(width|height|top|left|right|bottom|margin|padding)\b/.test(line)) add('motion', 'avoid', file, n, 'Анімація layout-властивості — анімуйте transform/opacity', line);

    // 5. шрифти за замовчуванням
    if (/font-family\s*:|fontFamily|--font-/.test(line) && /\b(Inter|Roboto|Open Sans|Arial|Helvetica|Poppins|Montserrat)\b/.test(line) && !/fallback|,\s*(Arial|Helvetica)\s*,\s*sans-serif/.test(line)) {
      add('anti-ai-slop', 'should', file, n, 'Шрифт «за замовчуванням» — переконайтеся, що це свідомий вибір напряму (DESIGN.md)', line);
    }

    // 6. gradient text і типові AI-градієнти
    if (/background-clip\s*:\s*text|bg-clip-text/.test(line)) add('anti-ai-slop', 'avoid', file, n, 'Gradient text — типова ознака AI-slop; використайте колір чи вагу шрифту', line);
    if (/\b(from|via|to)-(purple|violet|indigo|fuchsia|pink)-\d{3}\b/.test(line) || /linear-gradient\([^)]*(purple|violet|indigo|#8b5cf6|#7c3aed|#6366f1|#a855f7|#ec4899)/i.test(line)) {
      add('anti-ai-slop', 'avoid', file, n, 'Фіолетово-рожевий градієнт — найвпізнаваніша ознака AI-дизайну', line);
    }
    if (/backdrop-filter\s*:\s*blur|backdrop-blur/.test(line)) add('anti-ai-slop', 'should', file, n, 'Glassmorphism (backdrop blur) — доречно лише для оверлеїв, не для звичайних карток', line);

    // 7. розмітка
    if (MARKUP.has(ext)) {
      if (/\p{Extended_Pictographic}/u.test(line) && !/^\s*(\/\/|\/\*|\*|<!--)/.test(line)) add('anti-ai-slop', 'avoid', file, n, 'Emoji в розмітці — замініть на SVG-іконку з одного набору', line);
      if (/<img\b(?![^>]*\balt=)[^>]*>/i.test(line)) add('accessibility', 'must', file, n, '<img> без alt (декоративне — alt="")', line);
      if (/<(div|span)\b[^>]*\bon[Cc]lick\b/.test(line)) add('accessibility', 'must', file, n, 'Клік на div/span — використайте <button> або <a>', line);
      if (/<a\b[^>]*>\s*(тут|here|click here|детальніше|read more)\s*<\/a>/i.test(line)) add('accessibility', 'should', file, n, 'Неінформативний текст посилання', line);
      if (/tabindex\s*=\s*["{]?\s*[1-9]/i.test(line)) add('accessibility', 'avoid', file, n, 'Додатний tabindex ламає порядок фокусу', line);
    }
  });
}

if (outlineNone.length && !hasFocusVisible) {
  for (const [file, n, line] of outlineNone) add('accessibility', 'must', file, n, 'outline прибрано, а :focus-visible ніде не задано — фокус невидимий', line);
}
if (hasAnimation && !hasReducedMotion) {
  findings.push({ category: 'motion', severity: 'must', file: '(проєкт)', line: 0, message: 'Є анімації/transition, але немає prefers-reduced-motion', snippet: '' });
}

const order = { must: 0, avoid: 1, should: 2 };
findings.sort((a, b) => order[a.severity] - order[b.severity] || a.file.localeCompare(b.file) || a.line - b.line);

if (asJson) {
  console.log(JSON.stringify({ root, files: files.length, findings }, null, 2));
} else {
  console.log(`UI-KIT audit: ${files.length} файлів у ${root}`);
  if (!findings.length) console.log('Порушень не знайдено. Пройдіть ще ручний чекліст.');
  const summary = {};
  for (const f of findings) {
    summary[f.severity] = (summary[f.severity] || 0) + 1;
    console.log(`${f.severity.toUpperCase().padEnd(6)} [${f.category}] ${f.file}${f.line ? ':' + f.line : ''} — ${f.message}${f.snippet ? `\n         ${f.snippet}` : ''}`);
  }
  if (findings.length) console.log(`\nРазом: ${Object.entries(summary).map(([k, v]) => `${k} ${v}`).join(', ')}`);
}
process.exitCode = findings.some((f) => f.severity === 'must') ? 1 : 0;
