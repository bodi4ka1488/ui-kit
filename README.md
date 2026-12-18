# UI-KIT

Стандарти дизайну без AI-slop для будь-якого вебпроєкту. Тут одна таблиця правил (відступи, сітка, типографіка, колір, компоненти, motion, доступність, анти-AI-slop, Figma-підхід), каталог дизайн-напрямів і плагін Claude Code, який застосовує все це під час верстки.

- **Сторінка з таблицею** — `index.html` (GitHub Pages): пошук, фільтри, прев'ю напрямів, токени.
- **Джерело правди** — `data/*.json`. Сторінку і скіли генерують саме з цих файлів.
- **Плагін** — `plugins/ui-kit`, чотири скіли:

| Скіл | Коли спрацьовує | Що робить |
|---|---|---|
| `design-direction` | старт проєкту, немає `DESIGN.md`, «обери стиль» | пропонує напрями, підключає токени, створює `DESIGN.md` |
| `figma-layout` | верстка сторінок і компонентів | дерево frames → Auto Layout → flex/grid, лише токени, всі стани |
| `ui-standards` | будь-яка робота з UI | тримає всі правила таблиці, довідники в `references/` |
| `design-review` | перед «готово», «перевір дизайн» | сканер коду `scripts/audit.mjs` + чекліст + звіт |

## Підключення в проєкт

У Claude Code в будь-якому проєкті:

```
/plugin marketplace add <github-user>/UI-KIT
/plugin install ui-kit@ui-kit
```

Далі достатньо сказати, наприклад: «Зроби лендинг для кав'ярні, напрям обери з UI-KIT». Щоб підтягнути нові правила з репозиторію: `/plugin marketplace update ui-kit`.

Підключити для всієї команди без ручних команд — додайте в `.claude/settings.json` проєкту:

```json
{
  "extraKnownMarketplaces": {
    "ui-kit": { "source": { "source": "github", "repo": "<github-user>/UI-KIT" } }
  },
  "enabledPlugins": { "ui-kit@ui-kit": true }
}
```

## Структура

```
data/
  rules.json         таблиця правил (джерело правди)
  categories.json    категорії й префікси ID
  directions.json    дизайн-напрями
  tokens.json        базові токени (spacing, type, radius, shadow, motion…)
scripts/build.mjs    перевірка даних + генерація файлів скілів
plugins/ui-kit/      плагін Claude Code (скіли; references/ і directions/ генеруються)
.claude-plugin/      marketplace.json
index.html, assets/  сторінка GitHub Pages
```

## Робота з репозиторієм

```bash
node scripts/build.mjs          # перевірити data/*.json і перегенерувати файли скілів
node scripts/build.mjs --check  # лише перевірка (так само запускає CI)
npx serve .                     # переглянути сторінку локально (через file:// дані не завантажаться)
```

Як додати правило, напрям або скіл — у [CONTRIBUTING.md](CONTRIBUTING.md).

## GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → `main` / `/ (root)`. Сторінка визначає адресу репозиторію сама (для кнопок «Редагувати на GitHub»). Для власного домену вкажіть її в `<meta name="repo">` в `index.html`.
