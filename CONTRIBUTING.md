# Як поповнювати UI-KIT

Усе редагується в `data/*.json`. Після змін запустіть `node scripts/build.mjs`: скрипт перевірить дані й оновить файли скілів. Закомітьте і JSON, і згенеровані файли. CI (`.github/workflows/check.yml`) не пропустить PR, якщо дані невалідні або згенеровані файли застаріли.

## Правило (`data/rules.json`)

```json
{
  "id": "SP-031",
  "category": "spacing",
  "rule": "Коротке правило українською, одне речення в наказовому способі.",
  "value": "Конкретні числа або токени: 8, 16, 24 px",
  "why": "Чому так — 1–2 речення.",
  "figma": "Як це зробити у Figma (Auto Layout, Variables, Text styles…).",
  "css": "padding: var(--space-4);",
  "severity": "must",
  "sources": ["https://…"],
  "tags": ["8pt", "padding"]
}
```

- **id** — префікс категорії з `data/categories.json` + наступний вільний номер (`SP`, `LG`, `TY`, `CO`, `CM`, `MO`, `AC`, `AS`, `FG`).
- **severity**: `must` — обов'язково (стандарти, доступність); `should` — за замовчуванням, відхилення лише з причиною; `avoid` — антипатерн.
- **sources** — хоча б одне посилання на першоджерело (WCAG, Material, Apple HIG, Carbon, NN/g…). Якщо правило — власне рішення UI-KIT, напишіть про це у `why` і дайте посилання на найближче обґрунтування.
- Пишіть конкретно: «gap 16–24 px між картками», а не «достатній відступ».

## Нова категорія

Додайте об'єкт у `data/categories.json` (`id`, `prefix`, `title`, `summary`). Build створить `references/<id>.md`. Додайте рядок про цей файл у `plugins/ui-kit/skills/ui-standards/SKILL.md`.

## Дизайн-напрям (`data/directions.json`)

Поля: `id`, `name`, `nameUk`, `summary`, `goodFor`, `avoidFor`, `fonts {display, body, mono, displayWeight}`, `fontsHref` (URL Google Fonts CSS2), `colors {bg, surface, text, muted, accent, accentContrast, border}`, `radius`, `shadow`, `density`, `typeScaleRatio`, `layout`, `signature`, `doNot`.

Build перевіряє контраст: text/bg, text/surface, muted/bg, accentContrast/accent — не менше 4.5:1.

## Новий скіл

1. Створіть `plugins/ui-kit/skills/<назва>/SKILL.md`:

   ```md
   ---
   name: <назва>
   description: Що робить і КОЛИ його застосовувати (саме за цим текстом Claude вирішує, чи вмикати скіл).
   ---

   # Інструкції…
   ```

2. Додаткові файли (довідники, скрипти) кладіть поруч у папку скілу й посилайтеся на них відносними шляхами.
3. Підніміть `version` у `plugins/ui-kit/.claude-plugin/plugin.json` і в `.claude-plugin/marketplace.json`, щоб проєкти отримали оновлення.
4. Додайте скіл у таблицю в `README.md`.
