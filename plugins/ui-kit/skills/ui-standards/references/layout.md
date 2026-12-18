<!-- Згенеровано scripts/build.mjs з data/*.json. Не редагуйте вручну: змініть JSON і запустіть `node scripts/build.mjs`. -->
# Сітка й layout (LG)

Колонки, gutters, breakpoints, ширини контейнерів, вирівнювання. Правил: 14.

Severity: **MUST** — обов'язково; **SHOULD** — за замовчуванням, відхилення лише з причиною; **AVOID** — антипатерн.

### LG-001 · MUST — Використовуй колонкову сітку 4 / 8 / 12 колонок для mobile / tablet / desktop.

- **Значення:** Material: 0–599dp → 4 колонки; 600–904dp → 8; 905dp+ → 12 (MDC layout grid: phone 4, tablet 8, desktop 12)
- **Чому:** 4/8/12 діляться між собою, тож блоки (1/2, 1/3, 1/4) переносяться між брейкпоінтами без «рваних» ширин; це стандарт Material і більшості веб-систем.
- **Figma:** На фреймах Mobile/Tablet/Desktop додай Layout guide → Columns, Type = Stretch, Count = 4 / 8 / 12; збережи як Grid style («Grid/Mobile», «Grid/Desktop»).
- **Код:** `.grid { display:grid; grid-template-columns: repeat(var(--cols,4), minmax(0,1fr)); gap: var(--gutter); } @media (width>=600px){.grid{--cols:8}} @media (width>=905px){.grid{--cols:12}}`
- **Джерела:** https://m2.material.io/design/layout/responsive-layout-grid.html · https://app.unpkg.com/@material/layout-grid@14.0.0/files/README.md · https://developer.android.com/design/ui/mobile/guides/layout-and-content/content-structure

### LG-002 · SHOULD — Для адаптивних макетів у стилі Material 3 орієнтуйся на window size classes, а не на конкретні пристрої.

- **Значення:** Compact < 600dp; Medium 600–839dp; Expanded 840–1199dp; Large 1200–1599dp; Extra-large ≥ 1600dp
- **Чому:** Window size classes — «opinionated viewport breakpoints» Material/Android; вони описують доступну ширину вікна (split-screen, foldable, desktop), а не модель телефону.
- **Figma:** Створи ключові фрейми під кожен клас (напр. 360, 600, 840, 1200, 1600) з власним Grid style і mode змінних.
- **Код:** `@media (width >= 600px) {/* medium */} @media (width >= 840px) {/* expanded */} @media (width >= 1200px) {/* large */} @media (width >= 1600px) {/* extra-large */}`
- **Джерела:** https://developer.android.com/develop/adaptive-apps/guides/use-window-size-classes

### LG-003 · MUST — Задай бічні margins сторінки за брейкпоінтом: 16px на mobile, 24–32px на tablet і більше.

- **Значення:** M3/Android: compact 16dp; medium/expanded 24dp (spacer між panes 24dp); Material 2 grid: 0–599dp → 16dp, 600–904dp → 32dp; Carbon: md/lg/xlg 16px + 16px column padding, max 24px
- **Чому:** Android: «A standard margin value for compact sizing is 16 dp, but margins should adapt to accommodate larger screens» — контент і дії мають триматися в межах margins.
- **Figma:** У Layout guide Columns (Stretch) поле Margin = 16 на Mobile, 24/32 на Tablet; прив'яжи його до змінної layout/margin з modes по брейкпоінтах.
- **Код:** `:root { --page-margin: 1rem; } @media (width >= 600px) { :root { --page-margin: 1.5rem; } } .container { padding-inline: var(--page-margin); }`
- **Джерела:** https://developer.android.com/design/ui/mobile/guides/layout-and-content/content-structure · https://www.sap.com/design-system/fiori-design-android/v25-11/foundations/adaptive-layout/window-size-classes · https://m2.material.io/design/layout/responsive-layout-grid.html

### LG-004 · SHOULD — Для щільних продуктових інтерфейсів (dashboard, SaaS) можна брати IBM Carbon 2x Grid як готову сітку з точними числами.

- **Значення:** sm 320px: 4 cols, margin 0; md 672px: 8 cols, margin 16; lg 1056px: 16 cols, margin 16; xlg 1312px: 16 cols, margin 16; max 1584px: 16 cols, margin 24; column padding 16 → gutter 32px (wide); narrow 16px; condensed 1px; mini unit 8px
- **Чому:** Carbon 2x Grid побудований на 8px mini unit і подвоєннях, тому сітка, spacing і типографіка узгоджені між собою.
- **Figma:** Grid style на 16 колонок, Type = Stretch, Gutter = 32 (wide) / 16 (narrow), Margin = 16 (24 на 1584+).
- **Код:** `.cds-grid { display:grid; grid-template-columns: repeat(16, minmax(0,1fr)); column-gap: 2rem; padding-inline: 1rem; max-inline-size: 99rem; margin-inline:auto; }`
- **Джерела:** https://carbondesignsystem.com/elements/2x-grid/overview/ · https://carbondesignsystem.com/elements/2x-grid/usage/

### LG-005 · MUST — Обери один набір брейкпоінтів на проєкт, mobile-first (min-width), і не вигадуй нові під окремі пристрої.

- **Значення:** Tailwind (веб-дефолт): sm 640, md 768, lg 1024, xl 1280, 2xl 1536px; або Material 600/840/1200/1600; або Carbon 320/672/1056/1312/1584
- **Чому:** Змішані або «піксель-у-піксель під iPhone» брейкпоінти дають некерований CSS і непередбачувані проміжні стани.
- **Figma:** Збережи брейкпоінти як number-змінні (bp/sm=640…) і створи по одному фрейму на брейкпоінт, а не на модель пристрою.
- **Код:** `@media (width >= 40rem) {} @media (width >= 48rem) {} @media (width >= 64rem) {} @media (width >= 80rem) {} @media (width >= 96rem) {}`
- **Джерела:** https://tailwindcss.com/docs/responsive-design · https://developer.android.com/develop/adaptive-apps/guides/use-window-size-classes · https://carbondesignsystem.com/elements/2x-grid/overview/

### LG-006 · SHOULD — Компоненти адаптуй під ширину свого контейнера (container queries), а сторінку — під viewport.

- **Значення:** Tailwind container sizes: @xs 320, @sm 384, @md 448, @lg 512, @xl 576, @2xl 672, @3xl 768px …
- **Чому:** Картка в сайдбарі і в основній колонці має різну доступну ширину при тому самому viewport; container queries роблять компонент незалежним від сторінки.
- **Figma:** Перевіряй компонент у кількох ширинах батька (Fill container + min/max width) і використовуй Auto Layout Wrap для рядків, що переносяться.
- **Код:** `.card-wrap { container-type: inline-size; } @container (width >= 28rem) { .card { grid-template-columns: 1fr 2fr; } }`
- **Джерела:** https://tailwindcss.com/docs/responsive-design · https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout

### LG-007 · MUST — Обмеж максимальну ширину контейнера сторінки і центруй його; не розтягуй контент на всю ширину великих моніторів.

- **Значення:** типово 1024–1280px (Tailwind max-w-5xl 1024 … max-w-7xl 1280); GOV.UK default max page width 1020px; Carbon max breakpoint 1584px
- **Чому:** На 1920–2560px рядки й сітки без обмеження стають нечитабельними, а погляд «бігає» між краями.
- **Figma:** Desktop фрейм 1440: Layout guide Columns з Type = Center і фіксованою шириною колонок або Stretch з Margin = (1440−1280)/2 = 80.
- **Код:** `.container { max-inline-size: 80rem; margin-inline: auto; padding-inline: var(--page-margin); }`
- **Джерела:** https://tailwindcss.com/docs/max-width · https://design-system.service.gov.uk/styles/layout/ · https://carbondesignsystem.com/elements/2x-grid/overview/

### LG-008 · SHOULD — Проєктуй mobile-first з однієї колонки; на desktop основний текстовий контент став у колонку 2/3 (або 2/3 + 1/3 сайдбар).

- **Значення:** mobile: 1 колонка на всю ширину між margins; desktop: two-thirds (8 з 12 колонок) для основного контенту
- **Чому:** GOV.UK: макети two-thirds і two-thirds + one-third тримають довжину рядка в межах «no more than 75 characters per line».
- **Figma:** На Desktop фреймі контентний блок займає 8 з 12 колонок (span 8), сайдбар — 4; на Mobile обидва Fill container у вертикальному Auto Layout.
- **Код:** `.main { grid-column: 1 / -1; } @media (width >= 64rem) { .main { grid-column: span 8; } .aside { grid-column: span 4; } }`
- **Джерела:** https://design-system.service.gov.uk/styles/layout/

### LG-009 · MUST — Вирівнюй весь контент секції по одному лівому краю (margin/колонці); текст не «висить» у gutter і не має випадкових зсувів.

- **Значення:** один keyline = край контентної колонки; заголовок, текст, кнопка, зображення секції стартують з однієї x-координати
- **Чому:** Android: «body content and actions must stay within and align with these margins»; Carbon: «type never hangs into the gutter». Множинні ліві краї — ознака неохайної, згенерованої верстки.
- **Figma:** Увімкни Columns grid і перевір, що всі шари секції прилипають до тієї ж лінії колонки; у вкладених фреймах не додавай зайвий padding-left.
- **Код:** `.section > * { margin-inline: 0; } /* без локальних padding-left, вирівнювання дає .container */`
- **Джерела:** https://developer.android.com/design/ui/mobile/guides/layout-and-content/content-structure · https://carbondesignsystem.com/elements/2x-grid/usage/

### LG-010 · SHOULD — Використовуй один gutter на всю сітку сторінки та один spacer між панелями; gap карток у сітці = gutter.

- **Значення:** Carbon gutter 32px (wide) / 16px (narrow); Material spacer між panes 24dp; карткові сітки — gap 16–24px
- **Чому:** Коли gap карток не збігається з gutter колонок, картки «з'їжджають» з сітки, і ритм ламається.
- **Figma:** Gutter у Layout guide і gap Auto Layout/Grid flow прив'язані до однієї змінної layout/gutter.
- **Код:** `:root { --gutter: 1.5rem; } .grid { column-gap: var(--gutter); row-gap: var(--gutter); }`
- **Джерела:** https://carbondesignsystem.com/elements/2x-grid/usage/ · https://www.sap.com/design-system/fiori-design-android/v25-11/foundations/adaptive-layout/window-size-classes

### LG-011 · SHOULD — Понад максимальну ширину контейнера дозволь бічним margins рости автоматично, а контент залишай центрованим і фіксованим.

- **Значення:** Material 2: 905–1239dp — body 840dp (fluid margins), 1240–1439dp — margin 200dp; Carbon: margins можуть розширюватись вище 1584px
- **Чому:** Так на широких екранах зростає «повітря», а не довжина рядків і розміри карток.
- **Figma:** Desktop XL фрейм (1920): Columns Type = Center, ширина колонок як на 1440, margins рахуються автоматично.
- **Код:** `.container { inline-size: min(100% - 2 * var(--page-margin), 80rem); margin-inline: auto; }`
- **Джерела:** https://m2.material.io/design/layout/responsive-layout-grid.html · https://carbondesignsystem.com/elements/2x-grid/usage/

### LG-012 · MUST — У Figma налаштовуй сітку через Layout guides (Columns Stretch + Margin + Gutter) і будуй вміст тільки на Auto Layout — як «макет, що перекладається в CSS».

- **Значення:** Columns: Type Stretch, Count 4/8/12, Margin 16/24/…, Gutter 16/24/32; Auto Layout: gap, padding (T/R/B/L), Hug / Fill / Fixed, Wrap, min/max width
- **Чому:** Figma Auto Layout напряму відповідає flexbox (gap, padding, hug = fit-content, fill = flex:1), тож макет переноситься в код без «на око».
- **Figma:** Frame → Layout guide (+) → Columns → Stretch; збережи як Grid style; усі групи — Auto Layout (Shift+A); padding/gap — тільки змінні Spacing.
- **Код:** `.row { display:flex; gap: var(--space-4); padding: var(--space-5) var(--space-6); } .fill { flex: 1; } .hug { inline-size: fit-content; }`
- **Джерела:** https://help.figma.com/hc/en-us/articles/360040450513-Create-layout-guides · https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout · https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma

### LG-013 · AVOID — Не роби колонкову сітку надто дрібною і не використовуй її для мікровідступів — дрібні відстані бери зі spacing-шкали.

- **Значення:** максимум 12 колонок для сайту (16 — лише для щільних product UI як Carbon); відступи < gutter — тільки токени 4–16px
- **Чому:** Android: «Avoid being too granular with the layout grid. Instead, use the baseline grid to provide consistent spacing units».
- **Figma:** Не створюй 24-колонкові сітки «для гнучкості»; дрібне вирівнювання перевіряй Uniform grid 4/8.
- **Код:** `/* погано */ grid-template-columns: repeat(24, 1fr); /* добре */ grid-template-columns: repeat(12, minmax(0,1fr));`
- **Джерела:** https://developer.android.com/design/ui/mobile/guides/layout-and-content/content-structure

### LG-014 · AVOID — Не задавай фіксованих px-ширин блокам і тексту; використовуй max-width-«толерантність» і fluid ширини.

- **Значення:** max-inline-size: 60ch / 80rem; width: 100% або minmax(0,1fr); ch для тексту, rem для контейнерів
- **Чому:** Every Layout: max-inline-size задає допуск, а не жорстку ширину, і ch прив'язаний до шрифту — px-ширини ламаються при зміні шрифту чи масштабу.
- **Figma:** Замість Fixed width став Fill container + Max width; Fixed лишай тільки для іконок, аватарів та медіа з заданим aspect ratio.
- **Код:** `/* погано */ .text { width: 743px; } /* добре */ .text { max-inline-size: var(--measure); }`
- **Джерела:** https://every-layout.dev/rudiments/axioms/ · https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout
