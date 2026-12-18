// UI-KIT site: читає data/*.json і рендерить таблицю правил, напрями, токени.
const $ = (sel, el = document) => el.querySelector(sel);
const h = (tag, attrs = {}, ...children) => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'style') el.style.cssText = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat()) if (c != null && c !== false) el.append(c.nodeType ? c : String(c));
  return el;
};

const SEV_LABEL = { must: 'Must', should: 'Should', avoid: 'Avoid' };
const COLOR_KEYS = ['bg', 'surface', 'text', 'muted', 'accent', 'accentContrast', 'border'];
const state = { cat: 'all', sev: 'all', q: '' };
let data;

// ---------- repo link ----------
function repoUrl() {
  const meta = $('meta[name="repo"]')?.content?.trim();
  if (meta) return meta.replace(/\/$/, '');
  const m = location.hostname.match(/^([\w-]+)\.github\.io$/);
  if (m) {
    const repo = location.pathname.split('/').filter(Boolean)[0];
    return repo ? `https://github.com/${m[1]}/${repo}` : `https://github.com/${m[1]}/${m[1]}.github.io`;
  }
  return '';
}

// ---------- toast & copy ----------
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('is-on'), 2000);
}
async function copy(text, msg = 'Скопійовано') {
  try {
    await navigator.clipboard.writeText(text);
    toast(msg);
  } catch {
    toast('Не вдалося скопіювати — виділіть текст вручну');
  }
}

// ---------- tabs ----------
function initTabs() {
  const tabs = [...document.querySelectorAll('.tab')];
  const select = (tab, focus) => {
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      $('#' + t.getAttribute('aria-controls')).hidden = !on;
    }
    if (focus) tab.focus();
    const view = tab.dataset.view;
    if (view !== 'rules') history.replaceState(null, '', '#' + view);
    else if (['#directions', '#tokens', '#install'].includes(location.hash)) history.replaceState(null, '', location.pathname);
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); select(tabs[(i + d + tabs.length) % tabs.length], true); }
    });
  });
  return (view) => select(tabs.find((t) => t.dataset.view === view) || tabs[0]);
}

// ---------- rules ----------
function ruleToMarkdown(r) {
  return [
    `**${r.id} (${r.severity.toUpperCase()})** ${r.rule}`,
    `- Значення: ${r.value}`,
    `- Чому: ${r.why}`,
    `- Figma: ${r.figma}`,
    `- Код: \`${r.css}\``,
    `- Джерела: ${r.sources.join(', ')}`,
  ].join('\n');
}

function renderRule(r) {
  const tpl = $('#rule-tpl').content.firstElementChild.cloneNode(true);
  tpl.id = r.id;
  $('.rule__id', tpl).textContent = r.id;
  $('.rule__text', tpl).textContent = r.rule;
  $('.rule__value', tpl).textContent = r.value;
  const sev = $('.sev', tpl);
  sev.textContent = SEV_LABEL[r.severity];
  sev.classList.add('sev--' + r.severity);
  for (const f of ['value', 'why', 'figma', 'css']) $(`[data-f="${f}"]`, tpl).textContent = r[f];
  $('[data-f="sources"]', tpl).append(
    h('ul', { class: 'sources' }, r.sources.map((s) => h('li', {}, h('a', { href: s, target: '_blank', rel: 'noopener' }, s.replace(/^https?:\/\/(www\.)?/, '')))))
  );
  $('[data-f="tags"]', tpl).append(h('span', { class: 'tags' }, r.tags.map((t) => h('span', { class: 'tag' }, t))));
  $('[data-act="link"]', tpl).addEventListener('click', () => copy(location.href.split('#')[0] + '#' + r.id, 'Посилання скопійовано'));
  $('[data-act="md"]', tpl).addEventListener('click', () => copy(ruleToMarkdown(r), 'Правило скопійовано як Markdown'));
  tpl.addEventListener('toggle', () => { if (tpl.open) history.replaceState(null, '', '#' + r.id); });
  return tpl;
}

function matches(r) {
  if (state.cat !== 'all' && r.category !== state.cat) return false;
  if (state.sev !== 'all' && r.severity !== state.sev) return false;
  if (!state.q) return true;
  const hay = [r.id, r.rule, r.value, r.why, r.figma, r.css, ...r.tags].join(' ').toLowerCase();
  return state.q.split(/\s+/).every((w) => hay.includes(w));
}

function renderRules() {
  const box = $('#rules');
  box.replaceChildren();
  let total = 0;
  for (const c of data.categories) {
    if (state.cat !== 'all' && state.cat !== c.id) continue;
    const list = data.rules.filter((r) => r.category === c.id && matches(r));
    if (!list.length) continue;
    total += list.length;
    box.append(h('h3', { class: 'cat-heading' }, c.title, h('small', {}, `${c.prefix}, ${list.length}`)));
    for (const r of list) box.append(renderRule(r));
  }
  $('#rules-empty').hidden = total > 0;
  $('#result-count').textContent = `Показано ${total} з ${data.rules.length} правил`;
}

function renderCategories() {
  const ul = $('#cat-list');
  const items = [{ id: 'all', title: 'Усі категорії', count: data.rules.length }, ...data.categories.map((c) => ({ ...c, count: data.rules.filter((r) => r.category === c.id).length }))];
  ul.replaceChildren(...items.map((c) => h('li', {},
    h('button', {
      type: 'button', class: 'cat', 'aria-pressed': String(state.cat === c.id), title: c.summary || null,
      onclick: () => { state.cat = c.id; renderCategories(); renderRules(); },
    }, h('span', {}, c.title), h('span', { class: 'cat__count' }, c.count))
  )));
}

// ---------- directions ----------
function directionCss(d) {
  const f = d.fonts;
  const kebab = (k) => k.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());
  return [
    `/* UI-KIT direction: ${d.name} (${d.nameUk}) */`,
    d.fontsHref ? `@import url("${d.fontsHref}");` : null,
    ':root {',
    `  --font-display: "${f.display}", Georgia, serif;`,
    `  --font-body: "${f.body}", system-ui, sans-serif;`,
    `  --font-mono: ${f.mono ? `"${f.mono}", ` : ''}ui-monospace, monospace;`,
    `  --font-display-weight: ${f.displayWeight || 600};`,
    `  --type-ratio: ${d.typeScaleRatio};`,
    ...COLOR_KEYS.map((k) => `  --color-${kebab(k)}: ${d.colors[k]};`),
    `  --radius-base: ${d.radius};`,
    `  --shadow-base: ${d.shadow};`,
    '}',
  ].filter(Boolean).join('\n');
}

function directionPrompt(d) {
  return `Використай дизайн-напрям UI-KIT «${d.nameUk}» (\`${d.id}\`): скіл design-direction, потім figma-layout і ui-standards.`;
}

function renderDirections() {
  const box = $('#directions-grid');
  const hrefs = new Set(data.directions.map((d) => d.fontsHref).filter(Boolean));
  for (const href of hrefs) document.head.append(h('link', { rel: 'stylesheet', href }));
  box.replaceChildren(...data.directions.map((d) => {
    const c = d.colors;
    const vars = [
      `--d-bg:${c.bg}`, `--d-surface:${c.surface}`, `--d-text:${c.text}`, `--d-muted:${c.muted}`,
      `--d-accent:${c.accent}`, `--d-accent-contrast:${c.accentContrast}`, `--d-border:${c.border}`,
      `--d-radius:${d.radius}`, `--d-shadow:${d.shadow}`,
      `--d-display:"${d.fonts.display}", Georgia, serif`, `--d-body:"${d.fonts.body}", system-ui, sans-serif`,
      `--d-mono:${d.fonts.mono ? `"${d.fonts.mono}", ` : ''}ui-monospace, monospace`,
      `--d-display-weight:${d.fonts.displayWeight || 600}`,
    ].join(';');
    return h('article', { class: 'dir', id: 'dir-' + d.id },
      h('div', { class: 'dir__preview', style: vars, 'aria-hidden': 'true' },
        h('p', { class: 'dir__kicker' }, d.name),
        h('p', { class: 'dir__title' }, d.nameUk),
        h('p', { class: 'dir__body' }, d.summary),
        h('div', { class: 'dir__card' },
          h('span', { class: 'dir__btn' }, 'Головна дія'),
          h('span', { class: 'dir__btn dir__btn--alt' }, 'Другорядна')),
        h('div', { class: 'dir__swatches' }, COLOR_KEYS.map((k) => h('span', { style: `background:${c[k]}`, title: `${k} ${c[k]}` })))
      ),
      h('div', { class: 'dir__meta' },
        h('h3', { class: 'dir__name' }, d.nameUk, h('code', {}, d.id)),
        h('p', { class: 'dir__summary' }, d.summary),
        h('dl', { class: 'dir__list' },
          h('dt', {}, 'Шрифти'), h('dd', {}, [d.fonts.display, d.fonts.body, d.fonts.mono].filter(Boolean).join(' / ')),
          h('dt', {}, 'Підходить'), h('dd', {}, (d.goodFor || []).join(', ')),
          h('dt', {}, 'Не підходить'), h('dd', {}, (d.avoidFor || []).join(', ')),
          h('dt', {}, 'Композиція'), h('dd', {}, d.layout),
          h('dt', {}, 'Прийоми'), h('dd', {}, d.signature.join('; ')),
          h('dt', {}, 'Не робити'), h('dd', {}, d.doNot.join('; '))),
        h('div', { class: 'dir__actions' },
          h('button', { type: 'button', class: 'btn', onclick: () => copy(directionPrompt(d), 'Промпт скопійовано') }, 'Копіювати промпт'),
          h('button', { type: 'button', class: 'btn btn--ghost', onclick: () => copy(directionCss(d), 'CSS скопійовано') }, 'Копіювати CSS'))
      )
    );
  }));
}

// ---------- tokens ----------
function renderTokens() {
  const t = data.tokens;
  const px = (v) => parseFloat(v) || 0;
  const group = (title, rows) => h('section', { class: 'tok-group' }, h('h3', {}, title), rows);
  const row = (name, value, visual) => h('div', { class: 'tok-row' }, h('code', {}, name), h('span', { class: 'v' }, value), visual || h('span'));
  const kebab = (k) => String(k).replace('.', '-');
  $('#tokens-list').replaceChildren(
    group('Відступи', Object.entries(t.space).map(([k, v]) => row(`--space-${kebab(k)}`, v, h('span', { class: 'tok-bar', style: `width:${px(v)}px` })))),
    group('Розмір тексту', Object.entries(t.fontSize).map(([k, v]) => row(`--text-${k}`, v, h('span', { class: 'tok-type', style: `font-size:${v}` }, 'Типографіка')))),
    group('Radius', Object.entries(t.radius).map(([k, v]) => row(`--radius-${k}`, v, h('span', { class: 'tok-box', style: `border-radius:${v}` })))),
    group('Shadow', Object.entries(t.shadow).map(([k, v]) => row(`--shadow-${k}`, `рівень ${k}`, h('span', { class: 'tok-shadow', style: `box-shadow:${v}` })))),
    group('Розміри контролів', Object.entries(t.size).map(([k, v]) => row(`--size-${k}`, v, h('span', { class: 'tok-bar', style: `width:${px(v)}px;height:${Math.min(px(v), 48)}px` })))),
    group('Motion', [
      ...Object.entries(t.duration).map(([k, v]) => row(`--duration-${k}`, v)),
      ...Object.entries(t.easing).map(([k, v]) => row(`--ease-${k}`, v.replace('cubic-bezier', 'cb'))),
    ]),
    group('Breakpoints і контейнери', [
      ...Object.entries(t.breakpoint).map(([k, v]) => row(`bp ${k}`, v)),
      ...Object.entries(t.container).map(([k, v]) => row(`--container-${k}`, v)),
    ]),
  );
}

// ---------- install ----------
function renderInstall() {
  const repo = repoUrl();
  const slug = repo ? repo.replace('https://github.com/', '') : '<github-user>/UI-KIT';
  $('#install-cmd').textContent = `/plugin marketplace add ${slug}\n/plugin install ui-kit@ui-kit`;
  for (const pre of document.querySelectorAll('[data-copy]')) {
    pre.append(h('button', { type: 'button', class: 'btn btn--ghost', onclick: () => copy($('code', pre).textContent, 'Команди скопійовано') }, 'Копіювати'));
  }
  if (repo) {
    $('#repo-links').append(
      h('a', { class: 'btn', href: `${repo}/edit/main/data/rules.json`, target: '_blank', rel: 'noopener' }, 'Редагувати rules.json на GitHub'),
      h('a', { class: 'btn btn--ghost', href: `${repo}/new/main/plugins/ui-kit/skills`, target: '_blank', rel: 'noopener' }, 'Новий скіл на GitHub'),
    );
  }
}

// ---------- boot ----------
async function boot() {
  const load = (p) => fetch(p, { cache: 'no-cache' }).then((r) => { if (!r.ok) throw new Error(p); return r.json(); });
  try {
    const [categories, rules, directions, tokens] = await Promise.all(
      ['data/categories.json', 'data/rules.json', 'data/directions.json', 'data/tokens.json'].map(load)
    );
    data = { categories, rules, directions, tokens };
  } catch (e) {
    $('#rules').replaceChildren(h('p', { class: 'empty' },
      'Не вдалося завантажити дані. Відкрийте сторінку через сервер (напр. `npx serve .`), а не як file://.'));
    return;
  }

  $('#stats').replaceChildren(
    ...[['Правил', data.rules.length], ['Категорій', data.categories.length], ['Напрямів', data.directions.length],
      ['Must', data.rules.filter((r) => r.severity === 'must').length]]
      .map(([k, v]) => h('div', {}, h('dt', {}, k), h('dd', {}, v)))
  );

  const selectView = initTabs();
  renderCategories();
  renderRules();
  renderDirections();
  renderTokens();
  renderInstall();

  let timer;
  $('#search').addEventListener('input', (e) => {
    clearTimeout(timer);
    timer = setTimeout(() => { state.q = e.target.value.trim().toLowerCase(); renderRules(); }, 120);
  });
  $('#severity').addEventListener('change', (e) => { state.sev = e.target.value; renderRules(); });

  const hash = decodeURIComponent(location.hash.slice(1));
  if (['directions', 'tokens', 'install'].includes(hash)) selectView(hash);
  else if (hash) {
    const el = document.getElementById(hash);
    if (el?.tagName === 'DETAILS') { el.open = true; el.scrollIntoView({ block: 'center' }); }
  }
}

boot();
