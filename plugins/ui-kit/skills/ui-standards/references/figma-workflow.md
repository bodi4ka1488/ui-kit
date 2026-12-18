<!-- Згенеровано scripts/build.mjs з data/*.json. Не редагуйте вручну: змініть JSON і запустіть `node scripts/build.mjs`. -->
# Figma-підхід (FG)

Frames, Auto Layout → flex, Variables → tokens, Components → компоненти. Правил: 16.

Severity: **MUST** — обов'язково; **SHOULD** — за замовчуванням, відхилення лише з причиною; **AVOID** — антипатерн.

### FG-001 · MUST — Працюй у порядку «дизайн перед кодом»: wireframe → tokens → components → pages.

- **Значення:** 1) сірий wireframe ключових екранів (desktop + mobile); 2) Variables + Text styles; 3) бібліотека components з Variants; 4) сторінки зібрані лише з instances; 5) код
- **Чому:** Токени й компоненти, визначені до сторінок, гарантують, що кожен екран будується з однієї системи і переноситься в код без довільних значень.
- **Figma:** Сторінки файлу: «00 Direction», «01 Wireframes», «02 Tokens», «03 Components», «04 Pages», «05 Handoff».
- **Код:** `/* порядок у коді той самий: */ @layer tokens, base, components, pages;`
- **Джерела:** https://www.figma.com/resource-library/how-to-use-design-tokens-in-figma/ · https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md

### FG-002 · MUST — Створюй окремий top-level frame на кожен breakpoint і проєктуй мобільну версію так само ретельно, як desktop.

- **Значення:** Desktop 1440 (контент max 1200–1280), Laptop 1280, Tablet 768, Mobile 390 (перевірка 375/360); breakpoints у коді: 640 / 768 / 1024 / 1280
- **Чому:** Макет з явними станами для кожної ширини прибирає здогадки при верстці і змушує вирішити, як перебудовується композиція, а не просто стискається.
- **Figma:** Frame tool → presets Desktop/Tablet/Phone; назви «Home / Desktop 1440», «Home / Mobile 390»; однакова структура шарів у всіх frames.
- **Код:** `.container { max-width: 1280px; margin-inline: auto; padding-inline: var(--page-margin); } @media (min-width: 768px) { :root { --page-margin: 40px; } }`
- **Джерела:** https://www.figma.com/best-practices/everything-you-need-to-know-about-layout-grids/ · https://help.figma.com/hc/en-us/articles/360040451373

### FG-003 · MUST — Кожен контейнер будуй як Auto Layout frame і переноси його 1:1 у flexbox: direction, gap, padding, alignment.

- **Значення:** Vertical → flex-direction: column; Horizontal → row; Gap 16 → gap: var(--space-4); Padding 24/32 → padding: var(--space-6) var(--space-8); Alignment top-left → align-items/justify-content: flex-start
- **Чому:** Auto Layout описує ті самі властивості, що й CSS flexbox, тому макет, зібраний на Auto Layout, верстається без «підгонки пікселів».
- **Figma:** Shift+A на виділених шарах; у Design panel: direction, gap between items, padding (uniform / horizontal-vertical / per side), alignment grid.
- **Код:** `.stack { display: flex; flex-direction: column; gap: var(--space-4); padding: var(--space-6) var(--space-8); align-items: flex-start; }`
- **Джерела:** https://help.figma.com/hc/en-us/articles/360040451373

### FG-004 · MUST — Явно задавай кожному шару режим розміру Hug, Fill або Fixed і відображай його в CSS.

- **Значення:** Hug contents → width: fit-content / flex: 0 0 auto; Fill container → flex: 1 1 0 (по головній осі) або align-self: stretch (по поперечній) / width: 100%; Fixed 320 → width: 320px (або токен)
- **Чому:** Режим розміру визначає, як елемент поводиться при зміні ширини; якщо його не задати, верстальник вгадує, і адаптивність ламається.
- **Figma:** Width/Height dropdown → Hug contents / Fill container / Fixed; дочірній Fill робить батьківський frame Fixed по цій осі; Fill недоступний для top-level frames.
- **Код:** `.btn { width: fit-content; } .row > .grow { flex: 1 1 0; min-width: 0; } .col > .full { align-self: stretch; } .sidebar { flex: 0 0 280px; }`
- **Джерела:** https://help.figma.com/hc/en-us/articles/360040451373

### FG-005 · SHOULD — Обмежуй гнучкі елементи через min/max width, а не фіксовану ширину.

- **Значення:** Текстові блоки max 60–75ch (≈ 560–720px); контейнер сторінки max 1200–1280px; кнопки min-width 120px; картки в сітці min 280px
- **Чому:** Min/max дозволяє елементу тягнутися (Fill), але не ставати нечитабельно широким чи надто вузьким — це основа адаптивної поведінки.
- **Figma:** Width dropdown → Add min width / Add max width (працює разом з Hug/Fill); прив'язуй значення до Number variables.
- **Код:** `.prose { max-width: 68ch; } .btn { min-width: 120px; } .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: var(--space-6); }`
- **Джерела:** https://help.figma.com/hc/en-us/articles/360040451373

### FG-006 · SHOULD — Використовуй абсолютне позиціонування лише для оверлеїв, а все інше тримай у потоці Auto Layout.

- **Значення:** Absolute дозволено: бейдж на аватарі, кнопка закриття, sticky/fixed header, tooltip, декоративний елемент; заборонено: позиціонувати звичайний контент координатами
- **Чому:** Figma прямо порівнює «Ignore auto layout» з absolute positioning у CSS; контент поза потоком не адаптується і накладається на інших ширинах.
- **Figma:** Виділи шар у Auto Layout frame → «Ignore auto layout» (колишнє Absolute position) → задай Constraints (напр. Top + Right) відносно батька.
- **Код:** `.avatar { position: relative; } .avatar__badge { position: absolute; top: calc(var(--space-1) * -1); right: calc(var(--space-1) * -1); }`
- **Джерела:** https://help.figma.com/hc/en-us/articles/360040451373 · https://help.figma.com/hc/en-us/articles/360039957734

### FG-007 · SHOULD — Розрізняй числовий gap, Auto gap і Wrap та переноси їх у відповідні flex/grid-властивості.

- **Значення:** Gap 24 → gap: var(--space-6); Auto (Between/Evenly/Around) → justify-content: space-between / space-evenly / space-around; Wrap → flex-wrap: wrap + row-gap; Grid flow → display: grid
- **Чому:** Figma документує, що режими Auto gap відповідають CSS space-between/evenly/around, тож явний вибір режиму дає однозначну верстку.
- **Figma:** У полі gap → dropdown Auto → Between / Evenly / Around; для переносу — кнопка Wrap; для двовимірної сітки — Auto Layout Grid.
- **Код:** `.nav { display: flex; justify-content: space-between; align-items: center; } .tags { display: flex; flex-wrap: wrap; gap: var(--space-2) var(--space-3); }`
- **Джерела:** https://help.figma.com/hc/en-us/articles/360040451373

### FG-008 · MUST — Вкладай frames як дерево компонентів і давай кожному семантичну назву замість «Frame 427».

- **Значення:** Page → Section (Hero, Features) → Container → Block (Card, Form) → Element (Button, Input); назви шарів = майбутні класи/компоненти (hero, hero__media); Groups не використовуй для layout
- **Чому:** Структура шарів, що повторює DOM, дозволяє верстати прямо з панелі Layers і робить Dev Mode зрозумілим розробнику.
- **Figma:** Ctrl/Cmd+Alt+G — Frame selection замість Group; перейменування Ctrl/Cmd+R; кожен рівень вкладеності — окремий Auto Layout frame.
- **Код:** `<section class="hero"><div class="container hero__inner"><div class="hero__text">…</div><figure class="hero__media">…</figure></div></section>`
- **Джерела:** https://help.figma.com/hc/en-us/articles/360040451373 · https://help.figma.com/hc/en-us/articles/39747637290263-Components-collection-Tips-for-component-management

### FG-009 · MUST — Організуй Variables у три рівні: primitive → semantic → component, де вищий рівень лише посилається (alias) на нижчий.

- **Значення:** Primitives: color/olive/700 = #4B5320, space/4 = 16; Semantic: color/accent → {color/olive/700}, space/stack-m → {space/4}; Component: button/bg → {color/accent}
- **Чому:** Alias-ланцюжок дозволяє змінити бренд-колір в одному місці; Figma документує aliasing змінних для реалізації design tokens, а поділ на рівні — усталена практика спільноти.
- **Figma:** Local variables → окремі collections «Primitives», «Semantic», «Component»; у Semantic значення задається через Create alias; Primitives приховай від публікації (Hide from publishing).
- **Код:** `:root { --olive-700: #4B5320; --color-accent: var(--olive-700); --button-bg: var(--color-accent); }`
- **Джерела:** https://help.figma.com/hc/en-us/articles/14506821864087-Overview-of-variables-collections-and-modes · https://www.figma.com/resource-library/how-to-use-design-tokens-in-figma/

### FG-010 · SHOULD — Використовуй modes змінних для тем (Light/Dark) і розмірів (Desktop/Mobile) замість дублювання стилів.

- **Значення:** Collection «Semantic» → modes Light, Dark; collection «Layout» → modes Desktop, Mobile (напр. text/xl 72 → 40, page-margin 80 → 20)
- **Чому:** Mode перемикає значення всіх змінних колекції одночасно — у коді це одна заміна custom properties через атрибут або media query.
- **Figma:** У Variables → «+» біля назви mode; на frame у Layer panel обери mode колекції (Apply variable mode) і перевір той самий макет у Dark/Mobile.
- **Код:** `:root { --text-xl: 40px; --page-margin: 20px; } @media (min-width: 1024px) { :root { --text-xl: 72px; --page-margin: 80px; } } [data-theme='dark'] { --color-bg: #0F1720; }`
- **Джерела:** https://help.figma.com/hc/en-us/articles/15343816063383 · https://help.figma.com/hc/en-us/articles/14506821864087-Overview-of-variables-collections-and-modes

### FG-011 · MUST — Оформлюй усю типографіку через Text styles і переноси кожен стиль у набір type-токенів.

- **Значення:** Стиль = family + weight + size + line-height + letter-spacing; назви «Display/XL», «Heading/L», «Body/M», «Label/S»; 6–9 стилів на весь сайт
- **Чому:** Text styles дозволяють повторно застосовувати набір властивостей (розмір, line-height), а один стиль = одна CSS-змінна, тож немає «майже однакових» кеглів.
- **Figma:** Text → Style → «+» Create style; значення size/line-height прив'язуй до Number variables, щоб працювали modes Desktop/Mobile.
- **Код:** `:root { --text-heading-l: 600 var(--fs-heading-l)/1.15 var(--font-display); --tracking-heading-l: -0.01em; } h2 { font: var(--text-heading-l); letter-spacing: var(--tracking-heading-l); }`
- **Джерела:** https://www.figma.com/best-practices/typography-systems-in-figma/

### FG-012 · MUST — Будуй повторювані елементи як Components з Variants і component properties, що відповідають props у коді.

- **Значення:** Button: Variant property variant=primary|secondary|ghost, size=sm|md|lg, state=default|hover|focus|disabled; Boolean property hasIcon; Text property label; Instance swap property icon
- **Чому:** Variants і властивості компонента (variant, text, boolean, instance swap) — пряма модель API компонента, тож розробник отримує готовий список props.
- **Figma:** Create component (Ctrl/Cmd+Alt+K) → Add variant → Properties panel: «+» → Variant / Boolean / Text / Instance swap; назви властивостей як у коді (camelCase).
- **Код:** `.btn { padding: var(--btn-pad-y) var(--btn-pad-x); background: var(--button-bg); } .btn[data-variant='secondary'] { --button-bg: transparent; } .btn[data-size='lg'] { --btn-pad-y: var(--space-4); }`
- **Джерела:** https://help.figma.com/hc/en-us/articles/5579474826519-Explore-component-properties · https://www.figma.com/blog/bridging-design-and-code-with-variants/

### FG-013 · SHOULD — Називай компоненти, стилі й змінні через slash naming, що однозначно перекладається в назви CSS-змінних і компонентів.

- **Значення:** Component: Button/Primary/Large; Text style: Heading/L; Variable: color/text/muted → --color-text-muted; space/4 → --space-4
- **Чому:** Figma використовує «/» для побудови ієрархії в Assets і бібліотеці; та сама структура дає передбачувані назви токенів у коді.
- **Figma:** Перейменуй з «/» (напр. «Card/Product/Compact»); у бібліотеці увімкни Show subfolders; у Variables групи створюються тим самим «/».
- **Код:** `:root { --color-text-muted: #5E6660; --color-bg-surface: #FFFFFF; --radius-md: 6px; }`
- **Джерела:** https://help.figma.com/hc/en-us/articles/39747637290263-Components-collection-Tips-for-component-management

### FG-014 · SHOULD — Накладай на кожен breakpoint-frame колонкову layout-сітку і вирівнюй блоки строго по ній.

- **Значення:** Desktop 1440: 12 cols, gutter 24, margin 80 (або max-width 1280 по центру); Tablet 768: 8 cols, gutter 20, margin 40; Mobile 390: 4 cols, gutter 16, margin 20
- **Чому:** Колонкова сітка задає спільну систему вирівнювання для всіх секцій і прямо відображається в CSS Grid.
- **Figma:** Layout guide (колишній Layout grid) → Columns, Stretch, Count/Gutter/Margin; збережи як style або прив'яжи gutter/margin до Number variables.
- **Код:** `.grid-12 { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--grid-gutter, 24px); padding-inline: var(--page-margin); } .span-7 { grid-column: span 7; }`
- **Джерела:** https://help.figma.com/hc/en-us/articles/360040450513 · https://www.figma.com/best-practices/everything-you-need-to-know-about-layout-grids/

### FG-015 · SHOULD — Експортуй токени у формат W3C Design Tokens (DTCG) JSON і генеруй з нього CSS custom properties.

- **Значення:** { "color": { "olive": { "700": { "$type": "color", "$value": { "colorSpace": "srgb", "components": [0.294,0.325,0.125], "hex": "#4b5320" } } }, "accent": { "$value": "{color.olive.700}" } } } — стабільна версія специфікації 2025.10
- **Чому:** DTCG — перший стабільний відкритий формат токенів, який читають різні інструменти, тож одна джерельна правда живить і Figma, і будь-який стек.
- **Figma:** Експорт Variables через плагін/REST API у DTCG JSON; зберігай файл tokens.json у репозиторії поруч з кодом.
- **Код:** `/* згенеровано з tokens.json */ :root { --color-olive-700: #4b5320; --color-accent: var(--color-olive-700); }`
- **Джерела:** https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/ · https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/

### FG-016 · SHOULD — Готуй handoff через Dev Mode: code syntax для змінних, анотації поведінки та статус «Ready for dev».

- **Значення:** Кожна змінна має Code syntax (Web: var(--color-accent)); анотації для hover/focus/disabled, поведінки на breakpoints, анімацій і порожніх/помилкових станів; Measurements для нетипових відступів
- **Чому:** Dev Mode показує змінні в Inspect і може виводити CSS custom properties, якщо задано code syntax; анотації передають те, що не видно в статичному макеті.
- **Figma:** Variables → Edit variable → Code syntax → Web; у Dev Mode — інструменти Annotate і Measure; позначай секції «Ready for dev».
- **Код:** `.btn:focus-visible { outline: 2px solid var(--color-accent); outline-offset: 2px; } /* стан з анотації */`
- **Джерела:** https://help.figma.com/hc/en-us/articles/15023124644247 · https://www.figma.com/blog/annotations-in-dev-mode/
