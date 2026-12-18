---
name: figma-layout
description: Верстка як за макетом Figma — спершу дерево frames з Auto Layout (direction, gap, padding, hug/fill/fixed), потім токени, компоненти з variants і стани, адаптив за frames 390/768/1280/1440. Використовуй під час верстки сторінок, секцій і компонентів, коли переносиш макет з Figma в код або коли користувач хоче, щоб «було як у Figma».
---

# Верстка за Figma-логікою

Дизайнер у Figma не ставить відступи «на око»: кожен frame має Auto Layout, кожне число береться з variables. Код має повторювати цю структуру.

## 1. Спершу дерево frames (текстом, до коду)

```
Page / Home  (fill, vertical, gap 0)
├─ Section / Hero  (fill, vertical, padding space-section × gutter, gap space-8)
│  ├─ Stack / Copy  (fill, max 720, vertical, gap space-4)
│  │  ├─ Text / Display-xl
│  │  └─ Text / Body-lg (measure 66ch)
│  └─ Row / Actions  (hug, horizontal, gap space-3)
│     ├─ Button / Primary / lg
│     └─ Button / Secondary / lg
└─ Section / Features …
```

Для кожного frame вкажи: **direction**, **gap**, **padding**, **sizing** (hug/fill/fixed, min/max), **alignment**. Значення — лише токени.

## 2. Відповідність Figma ↔ CSS

| Figma | CSS |
|---|---|
| Auto Layout vertical / horizontal | `display:flex; flex-direction:column / row` |
| Gap між елементами | `gap: var(--space-N)` |
| Spacing mode: Space between | `justify-content: space-between` |
| Padding | `padding: var(--space-N) var(--space-M)` |
| Hug contents | `width: fit-content` / `flex: 0 0 auto` |
| Fill container | `flex: 1 1 0` (головна вісь) або `align-self: stretch` / `width: 100%` |
| Fixed width | `width: <токен>` (рідко; частіше `max-width`) |
| Min / Max width | `min-width` / `max-width` |
| Wrap | `flex-wrap: wrap` або CSS Grid `repeat(auto-fit, minmax(…, 1fr))` |
| Absolute position у frame | `position:absolute` всередині `position:relative` — лише для оверлеїв, бейджів, декору |
| Layout grid (columns) | `display:grid; grid-template-columns: repeat(12, 1fr); column-gap: var(--gutter)` |
| Variables (modes) | CSS custom properties; light/dark через `[data-theme]` або `prefers-color-scheme` |
| Text styles | класи/компоненти типографіки, що беруть `--text-*`, `--leading-*`, `--font-*` |
| Component + Variants | компонент із props (`variant`, `size`, `state`) |
| Interactive components | `:hover`, `:focus-visible`, `:active`, `[disabled]`, `aria-*` |

## 3. Компоненти

- Компонент = Figma component: props відповідають variant-властивостям (`variant=primary|secondary|ghost`, `size=sm|md|lg`).
- Кожен інтерактивний компонент має всі стани: default, hover, focus-visible, active, disabled, loading, а для полів ще error і filled.
- Внутрішній padding компонента менший за gap між компонентами в групі, а той менший за відступ між секціями.

## 4. Адаптив = кілька frames

Проєктуй frames 390 (mobile), 768 (tablet), 1280/1440 (desktop). Між ними змінюються кількість колонок, gutters, розмір display-шрифту (clamp) і напрямок рядів (row → column). Відступи всередині компонентів не змінюються.

## 5. Деталі

Правила з джерелами: `../ui-standards/references/figma-workflow.md`, `spacing.md`, `layout.md`. Токени: `../ui-standards/assets/tokens.css`.
