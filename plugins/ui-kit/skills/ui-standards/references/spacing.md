<!-- Згенеровано scripts/build.mjs з data/*.json. Не редагуйте вручну: змініть JSON і запустіть `node scripts/build.mjs`. -->
# Відступи (SP)

Базова одиниця, шкала spacing, padding/gap, ритм секцій. Правил: 16.

Severity: **MUST** — обов'язково; **SHOULD** — за замовчуванням, відхилення лише з причиною; **AVOID** — антипатерн.

### SP-001 · MUST — Будуй усі відстані на базовій одиниці 8px з half-step 4px для дрібних елементів (іконки, текст, щільні компоненти).

- **Значення:** base = 8px; half-step = 4px; усі padding/gap/margin/розміри — кратні 4 (переважно 8)
- **Чому:** Android/Material: «UI utilizes an 8 dp grid for layout, components, and spacing», а дрібні елементи вирівнюються по 4 dp. Одна база прибирає більшість довільних рішень і дає автоматичну консистентність.
- **Figma:** Налаштуй Big nudge = 8 (Preferences → Nudge amount). Усі Auto Layout padding/gap беруться тільки зі значень, кратних 4/8; для перевірки додай Layout guide → Uniform grid size 8 (і 4 для іконок).
- **Код:** `:root { --space-unit: 0.25rem; /* 4px */ } .card { padding: calc(var(--space-unit) * 4); /* 16px */ }`
- **Джерела:** https://developer.android.com/design/ui/mobile/guides/layout-and-content/grids-and-units · https://spec.fm/specifics/8-pt-grid · https://www.designsystems.com/space-grids-and-layouts/

### SP-002 · MUST — Використовуй лише фіксовану нелінійну шкалу spacing-токенів: дрібні кроки внизу, великі стрибки вгорі.

- **Значення:** 0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 160 px (IBM Carbon $spacing-01…13); Atlassian: 0, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80 px
- **Чому:** Усі зрілі системи (Carbon, Atlassian, Polaris) мають щільну шкалу на малих значеннях і розріджену на великих — різниця між сусідніми кроками має бути помітною оку. Polaris прямо зазначає: «units are more dense at a small scale, and less so as dimensions increase».
- **Figma:** Створи Variables collection «Spacing» з number-змінними space/0…space/13 (або space.100 = 8 тощо) і прив'язуй їх до Auto Layout gap та padding замість ручних чисел.
- **Код:** `:root{--space-1:.125rem;--space-2:.25rem;--space-3:.5rem;--space-4:.75rem;--space-5:1rem;--space-6:1.5rem;--space-7:2rem;--space-8:2.5rem;--space-9:3rem;--space-10:4rem;--space-11:5rem;--space-12:6rem;--space-13:10rem;}`
- **Джерела:** https://carbondesignsystem.com/elements/spacing/overview/ · https://atlassian.design/foundations/spacing · https://polaris-react.shopify.com/tokens/space

### SP-003 · AVOID — Не використовуй довільні значення поза шкалою (13px, 15px, 17px, 22px, 27px) — заокругли до найближчого токена.

- **Значення:** 13→12, 15/17→16, 22→24, 27→24 або 32; виняток — лише задокументований (напр. Wikimedia Codex 5px/6px як «exception to the scale»)
- **Чому:** Carbon: відхилення від шкали «should be avoided whenever possible». Довільні числа — головна ознака «AI-slop» верстки: відступи стають візуально випадковими.
- **Figma:** Не вводь числа вручну в Auto Layout — обирай змінну з колекції Spacing; у Dev Mode/Inspect перевіряй, що кожен gap/padding показує ім'я змінної, а не «сире» число.
- **Код:** `/* погано */ margin-top: 17px; /* добре */ margin-top: var(--space-5);`
- **Джерела:** https://carbondesignsystem.com/elements/spacing/overview/ · https://doc.wikimedia.org/codex/main/design-tokens/spacing.html · https://spec.fm/specifics/8-pt-grid

### SP-004 · MUST — Внутрішній відступ групи завжди менший за зовнішній (internal ≤ external): споріднені елементи ближче, неспоріднені — далі; заголовок ближче до свого контенту, ніж до попереднього блоку.

- **Значення:** label↔input 4–8px; між полями форми 16–24px; між групами/картками 24–32px; між секціями 64px+ (кожен рівень ≥ 1 крок шкали більший за попередній)
- **Чому:** Gestalt-принцип proximity (Atlassian): близькість показує, що елементи належать разом. Однакові відступи всередині і між групами створюють «ambiguous spacing» — неможливо зрозуміти структуру.
- **Figma:** Вклади Auto Layout фрейми: внутрішній фрейм групи з gap = space/100 (8), батьківський з gap = space/300 (24) і т.д. Gap батька завжди ≥ gap дитини.
- **Код:** `.field { display:grid; gap: var(--space-2); } .form { display:grid; gap: var(--space-6); } h2 { margin-block: var(--space-10) var(--space-4); }`
- **Джерела:** https://atlassian.design/foundations/spacing · https://rjseymour66.github.io/webdev/refactoring-ui/

### SP-005 · MUST — Однакові за значенням елементи (рядки списку, картки, пункти меню) отримують ідентичний spacing.

- **Значення:** один токен на весь список/сітку, напр. gap: 16px для карток, 8px для пунктів меню
- **Чому:** Atlassian: послідовний spacing у списках і таблицях створює передбачуваний ритм і підкреслює рівну важливість. Android: «inconsistently spacing like elements… can make designs appear haphazard».
- **Figma:** Розміщуй повторювані елементи в одному Auto Layout (або Grid flow) з єдиним gap-змінною; не розставляй їх вручну.
- **Код:** `.list { display:flex; flex-direction:column; gap: var(--space-3); }`
- **Джерела:** https://atlassian.design/foundations/spacing · https://developer.android.com/design/ui/mobile/guides/layout-and-content/content-structure

### SP-006 · SHOULD — Обирай діапазон токенів за масштабом задачі: small — всередині дрібних компонентів, medium — padding кнопок/карток, large — layout між блоками.

- **Значення:** small 0–8px (gap іконка↔текст, padding badge/icon button, всередині input); medium 12–24px (padding кнопок, картки — Polaris card padding 16px); large 32–80px (відступ від хедера, між блоками сторінки)
- **Чому:** Atlassian ділить шкалу на три категорії саме за призначенням; це не дає використати 48px всередині кнопки чи 8px між секціями.
- **Figma:** Розбий колекцію Spacing на групи space/small, space/medium, space/large і задай Variable scoping = Gap/Padding (number), щоб у пікері не було зайвого.
- **Код:** `.badge{padding:var(--space-2) var(--space-3);} .btn{padding:var(--space-4) var(--space-6);} .page-header{margin-block-end:var(--space-9);}`
- **Джерела:** https://atlassian.design/foundations/spacing · https://polaris-react.shopify.com/tokens/space

### SP-007 · SHOULD — Задай вертикальний ритм секцій великими токенами: на desktop 64–160px між секціями, на mobile 40–64px.

- **Значення:** desktop: 64 / 80 / 96 / 160px (Carbon $spacing-10…13); mobile: 40–64px (GOV.UK unit 9 = 40px small / 60px large screens); один і той самий токен для всіх однотипних секцій
- **Чому:** Великий і послідовний відступ між секціями — головний сигнал «новий розділ» без зайвих ліній і фонів. Carbon і GOV.UK використовують верх шкали саме для layout-відстаней.
- **Figma:** Сторінка = вертикальний Auto Layout з gap = space/section (змінна з modes Desktop=96, Mobile=48); кожна секція — фрейм з padding top/bottom з тієї ж змінної.
- **Код:** `.section { padding-block: var(--space-section, 6rem); } @media (width < 40rem) { :root { --space-section: 3rem; } }`
- **Джерела:** https://carbondesignsystem.com/elements/spacing/overview/ · https://design-system.service.gov.uk/styles/spacing/

### SP-008 · SHOULD — На малих екранах зменшуй тільки великі відступи на 1–2 кроки шкали, дрібні (≤ 16px) залишай незмінними.

- **Значення:** GOV.UK responsive scale (mobile / desktop ≥ 640px): 5/5, 10/10, 15/15, 15/20, 15/25, 20/30, 25/40, 30/50, 40/60px
- **Чому:** GOV.UK показує патерн: units 0–3 однакові на всіх екранах, великі скорочуються ~на третину. Carbon: токени не змінюються самі, але «acceptable to move a step or more at breakpoints».
- **Figma:** У колекції Spacing створи modes Mobile / Desktop: для space/small однакові значення, для space/large — менші в Mobile; перемикай mode на фреймі брейкпоінта.
- **Код:** `:root{--space-layout-l:2.5rem;} @media (width>=40rem){:root{--space-layout-l:4rem;}}`
- **Джерела:** https://design-system.service.gov.uk/styles/spacing/ · https://carbondesignsystem.com/elements/spacing/overview/

### SP-009 · SHOULD — Для layout-відступів використовуй fluid spacing через clamp() між двома viewport, замість стрибків на брейкпоінтах.

- **Значення:** Utopia defaults: viewport 360→1240px; space-s 18→20px, m 27→30, l 36→40, xl 54→60, 2xl 72→80, 3xl 108→120px; пари, напр. s-l 18→40px
- **Чому:** Utopia: інтерполяція між мобільною і десктопною шкалою дає пропорційні відступи на будь-якій ширині без проміжних брейкпоінтів.
- **Figma:** Малюй два ключові фрейми (360 і 1240/1440) з modes Min/Max у колекції Spacing; у специфікації позначай пару токенів (напр. space-s-l), а не одне число.
- **Код:** `--space-s: clamp(1.125rem, 1.0739rem + 0.2273vw, 1.25rem); --space-s-l: clamp(1.125rem, 0.5625rem + 2.5vw, 2.5rem);`
- **Джерела:** https://utopia.fyi/space/calculator/ · https://utopia.fyi/blog/designing-with-fluid-type-scales/

### SP-010 · MUST — Відстань між елементами задає батьківський контейнер (gap / stack), а не зовнішні margin самих компонентів.

- **Значення:** компонент: margin = 0; батько: gap або .stack > * + * { margin-block-start: var(--space) }
- **Чому:** Every Layout: margin — властивість стосунку двох сусідів, компонент не знає свого оточення; margin на кожному елементі дає подвійні відступи в кінці контейнера. Carbon Stack так само переносить spacing на батька.
- **Figma:** Компоненти без зовнішніх відступів (Hug contents, без «повітря» навколо); відстань між ними — тільки gap батьківського Auto Layout.
- **Код:** `.stack { display:flex; flex-direction:column; gap: var(--space-5); } /* або */ .stack > * + * { margin-block-start: var(--space, 1.5em); }`
- **Джерела:** https://every-layout.dev/layouts/stack/ · https://carbondesignsystem.com/elements/spacing/overview/

### SP-011 · SHOULD — У текстовому потоці роби відступ між абзацами рівним line-height тексту, щоб зберегти вертикальний ритм.

- **Значення:** line-height 1.5 → відступ між абзацами 1.5em/1.5rem (24px при 16px); WCAG 1.4.8: paragraph spacing ≥ 1.5× line spacing — як мінімум, який користувач має змогу встановити
- **Чому:** Every Layout використовує 1.5rem саме тому, що він збігається з line-height 1.5 body-тексту. Так текстовий блок «дихає» рівномірно.
- **Figma:** Text style з Line height 24 (для 16px) і Paragraph spacing 24; або текстові блоки у вертикальному Auto Layout з gap = 24.
- **Код:** `.prose { line-height: 1.5; } .prose > * + * { margin-block-start: 1.5em; }`
- **Джерела:** https://every-layout.dev/layouts/stack/ · https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html

### SP-012 · SHOULD — Дотримуйся 4px baseline: line-height тексту і висоти компонентів мають бути кратні 4.

- **Значення:** line-height: 16, 20, 24, 28, 32, 40px; висоти контролів 24, 32, 36, 40, 48px
- **Чому:** У вебі текст позиціонується через line-height, тож baseline grid реалізується саме кратними 4 line-height (designsystems.com, spec.fm). Android: «If using a baseline grid, stick to measurements of 4 and 8».
- **Figma:** Layout guide → Rows, Count Auto, Height 4, Gutter 0 (або Uniform grid 4) для перевірки; у Text styles задавай Line height у px, кратних 4.
- **Код:** `:root { --lh-body: 1.5rem; /* 24px */ --lh-small: 1.25rem; /* 20px */ }`
- **Джерела:** https://www.designsystems.com/space-grids-and-layouts/ · https://spec.fm/specifics/8-pt-grid · https://developer.android.com/design/ui/mobile/guides/layout-and-content/grids-and-units

### SP-013 · SHOULD — Розмір текстових компонентів визначай через padding + line-height (content-first), а не фіксованою висотою.

- **Значення:** кнопка: line-height 20 + padding-block 8×2 = 36px; line-height 24 + 12×2 = 48px
- **Чому:** designsystems.com: при content-first підході «enforce strict internal padding and allow element sizes to be dictated by their content»; spec.fm: розмір кнопки задається padding навколо тексту. Так компонент не ламається при довшому тексті чи іншому шрифті.
- **Figma:** Кнопка = Auto Layout, Width/Height = Hug contents, padding top/bottom = space/100, left/right = space/200; не став Fixed height.
- **Код:** `.btn { line-height: 1.25rem; padding: var(--space-3) var(--space-5); /* 8px 16px → 36px */ }`
- **Джерела:** https://www.designsystems.com/space-grids-and-layouts/ · https://spec.fm/specifics/8-pt-grid

### SP-014 · SHOULD — Щільність (density) змінюй кроками по 4px від базової висоти компонента, а не довільним зменшенням відступів.

- **Значення:** Material density scale 0, -1, -2, -3; крок 4px: height = base + 4 × scale (кнопка 36 → 32 → 28 → 24px)
- **Чому:** Material: інтервал density «set to 4px for visual consistency»; щільний режим — опціональний, для data-heavy інтерфейсів, тому дефолт лишається комфортним.
- **Figma:** Variables collection «Density» з modes Default / Compact; змінні control-height і padding-block для кожного режиму; перемикай mode на рівні фрейма.
- **Код:** `[data-density=compact] { --control-h: 2rem; --control-py: var(--space-2); } :root { --control-h: 2.25rem; --control-py: var(--space-3); }`
- **Джерела:** https://cdn.jsdelivr.net/npm/@material/density@14.0.0/README.md · https://material.io/design/layout/applying-density.html

### SP-015 · SHOULD — Використовуй whitespace як інструмент ієрархії: більше простору навколо елемента — більше акценту; не заповнюй порожнечу декором.

- **Значення:** ключовий блок (hero, CTA) отримує на 1–2 кроки шкали більший відступ, ніж звичайні блоки (напр. 96 vs 64px)
- **Чому:** Atlassian: «More space around an element sets it apart and gives it more emphasis»; контраст відступів веде користувача по сторінці. Рівномірно «напхана» сторінка без контрасту відступів виглядає шаблонно.
- **Figma:** Для акцентних секцій використовуй окрему змінну space/section-emphasis замість додаткових фонів, рамок і тіней.
- **Код:** `.section--hero { padding-block: var(--space-12); } .section { padding-block: var(--space-10); }`
- **Джерела:** https://atlassian.design/foundations/spacing

### SP-016 · AVOID — Уникай від'ємних margin для «підганяння» вигляду; якщо елемент має вийти за padding контейнера — використовуй явний bleed-патерн з токеном.

- **Значення:** negative tokens лише з тієї ж шкали (Atlassian space.negative.025…400 = -2…-32px) і лише через Bleed-примітив
- **Чому:** Atlassian рекомендує Bleed-примітив раніше за від'ємні токени: хаотичні negative margins ламають вирівнювання й ритм при зміні контенту.
- **Figma:** Замість зсуву шару за межі фрейма — постав для full-bleed дитини Ignore auto layout або винеси її в окремий фрейм без padding.
- **Код:** `.bleed { margin-inline: calc(var(--space-5) * -1); } /* тільки з токена, не -13px */`
- **Джерела:** https://atlassian.design/foundations/spacing
