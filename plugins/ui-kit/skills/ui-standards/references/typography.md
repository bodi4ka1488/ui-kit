<!-- Згенеровано scripts/build.mjs з data/*.json. Не редагуйте вручну: змініть JSON і запустіть `node scripts/build.mjs`. -->
# Типографіка (TY)

Type scale, line-height, measure, пари шрифтів, ієрархія. Правил: 30.

Severity: **MUST** — обов'язково; **SHOULD** — за замовчуванням, відхилення лише з причиною; **AVOID** — антипатерн.

### TY-001 · MUST — Будуй усі розміри тексту з однієї modular type scale з одним ratio, а не підбирай розміри «на око».

- **Значення:** 1.125 (Major Second) або 1.2 (Minor Third) для щільних UI, дашбордів, адмінок; 1.25 (Major Third) для звичайних продуктових і контентних сайтів; 1.333 (Perfect Fourth) і вище для editorial, лендінгів з великим hero. Повний список ratio на typescale.com: 1.067 / 1.125 / 1.2 / 1.25 / 1.333 / 1.414 / 1.5 / 1.618
- **Чому:** Один ratio дає передбачуваний ритм і чітку ієрархію; випадкові розміри (15, 17, 19, 22) — типова ознака AI-slop. Малий ratio лишає більше «сходинок» у вузькому діапазоні, великий дає драматичний контраст заголовків.
- **Figma:** Порахуй шкалу (typescale.com або плагін), занеси розміри у Number variables колекції `type/size` і зроби з них Text styles; інших розмірів у файлі не використовуй.
- **Код:** `:root { --type-ratio: 1.25; --text-base: 1rem; --text-lg: calc(var(--text-base) * var(--type-ratio)); --text-xl: calc(var(--text-lg) * var(--type-ratio)); }`
- **Джерела:** https://typescale.com/ · https://utopia.fyi/type/calculator/

### TY-002 · SHOULD — Зафіксуй обмежений набір іменованих size-токенів (6–9 кроків) і округлюй їх до цілих px.

- **Значення:** Приклад ratio 1.25 від 16px: 12.8→13 / 16 / 20 / 25 / 31.25→31 / 39 / 48.8→49 px. Референс M3 (sp): Display 57/45/36, Headline 32/28/24, Title 22/16/14, Body 16/14/12, Label 14/12/11. Референс Carbon: 14, 16, 20, 28, 32, 42, 54 px
- **Чому:** Обмежена шкала змушує приймати рішення через ієрархію, а не через новий розмір; дробові px дають розмиті значення в коді і Figma.
- **Figma:** Variables collection `type/size` з кроками `xs, sm, base, lg, xl, 2xl, 3xl, 4xl`; Text styles за ролями (Display/L, Headline/M, Body/L, Label/S) посилаються на ці variables.
- **Код:** `:root { --text-xs: 0.8125rem; --text-base: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.9375rem; --text-3xl: 2.4375rem; --text-4xl: 3.0625rem; }`
- **Джерела:** https://github.com/material-components/material-components-android/blob/master/docs/theming/Typography.md · https://carbondesignsystem.com/elements/typography/type-sets/ · https://typescale.com/

### TY-003 · MUST — Став основний body text не менше 16px (1rem); для текстових сторінок допустимо 17–20px.

- **Значення:** body ≥ 16px; Butterick: 15–25px для вебу; M3 body-large = 16sp; Carbon body-02 = 16px/24px; Apple iOS Body = 17pt (leading 22pt)
- **Чому:** 16px — дефолт браузера і нижня межа комфортного читання; менший body змушує користувачів зумити і виглядає як «шаблонний» UI.
- **Figma:** Text style `Body/Large` = 16, `Body/Medium` = 14 лише для щільних UI-елементів (таблиці, допоміжні описи), не для статей.
- **Код:** `body { font-size: var(--text-base, 1rem); }`
- **Джерела:** https://practicaltypography.com/point-size.html · https://carbondesignsystem.com/elements/typography/type-sets/ · https://developer.apple.com/design/human-interface-guidelines/typography

### TY-004 · MUST — Не опускай жоден текст нижче мінімуму платформи: 12px для вебу як робоча межа, 11px лише для коротких label.

- **Значення:** Мінімум: web ≈ 12px (caption, legal); Apple мінімум: iOS/iPadOS 11pt, macOS 10pt, watchOS 12pt, visionOS 12pt; M3 найменший стиль Label Small = 11sp
- **Чому:** Дрібний текст різко втрачає читабельність, особливо з низьким контрастом; дизайн-системи фіксують мінімум, щоб його не «ламали» локально.
- **Figma:** Найменший Text style у бібліотеці = `Caption` 12 (або `Label/S` 11); не створюй стилів дрібніше.
- **Код:** `:root { --text-min: 0.75rem; } .caption { font-size: var(--text-min); }`
- **Джерела:** https://developer.apple.com/design/human-interface-guidelines/typography · https://github.com/material-components/material-components-android/blob/master/docs/theming/Typography.md

### TY-005 · MUST — Для body text став line-height ≈ 1.5 і збільшуй його для широких колонок.

- **Значення:** body: 1.4–1.6 (дефолт 1.5); Butterick: 120–145% від кеглю; Carbon 16/24 = 1.5, 14/20 ≈ 1.43; Refactoring UI: вузька колонка ~1.5, широка — до 2
- **Чому:** Достатній інтерліньяж допомагає оку знайти початок наступного рядка; WCAG 1.4.12 вимагає, щоб верстка витримувала 1.5× без втрат.
- **Figma:** У Text style задавай Line height у % (150%), не залишай `Auto` — Auto залежить від метрик шрифту і дає невідтворювані значення.
- **Код:** `:root { --leading-body: 1.5; } body { line-height: var(--leading-body); } /* unitless */`
- **Джерела:** https://practicaltypography.com/line-spacing.html · https://www.refactoringui.com/previews/line-height-is-proportional · https://carbondesignsystem.com/elements/typography/type-sets/

### TY-006 · SHOULD — Зменшуй line-height зі зростанням кеглю: заголовки щільніші за body.

- **Значення:** Заголовки 24–40px: 1.15–1.3; display ≥ 48px: 1.0–1.15; small/caption ≤ 14px: 1.4–1.6. Carbon: 28/36 ≈ 1.29, 32/40 = 1.25, 42/50 ≈ 1.19, 54/64 ≈ 1.19; Refactoring UI: великі заголовки — близько 1
- **Чому:** Line-height обернено пропорційний розміру: великий заголовок з 1.5 «розсипається» на окремі рядки, дрібний текст з 1.1 злипається.
- **Figma:** Кожен Text style має власний Line height у %: Display 110%, Headline 120–125%, Title 130%, Body 150%; не копіюй 150% у заголовки.
- **Код:** `:root { --leading-tight: 1.1; --leading-snug: 1.25; --leading-normal: 1.5; } h1 { line-height: var(--leading-tight); }`
- **Джерела:** https://www.refactoringui.com/previews/line-height-is-proportional · https://carbondesignsystem.com/elements/typography/type-sets/

### TY-007 · MUST — Обмежуй ширину текстового блоку (measure) до 45–75 символів, ціль — близько 66.

- **Значення:** 45–75 ch (ідеал ~60–70); Baymard: 50–60 оптимально, до 75 прийнятно, max-width ≈ 70ch / 34em; Butterick: 45–90; WCAG 1.4.8 (AAA): ≤ 80 символів (≤ 40 для CJK)
- **Чому:** Задовгі рядки ускладнюють повернення погляду на початок наступного рядка, закороткі рвуть ритм читання. Повноширинний текст на десктопі — класична помилка шаблонів.
- **Figma:** Текстові фрейми статей мають Fixed width ≈ 600–680px для 16–18px шрифту; перевір, що в рядку ≈ 60–70 знаків.
- **Код:** `:root { --measure: 65ch; } .prose { max-inline-size: var(--measure); }`
- **Джерела:** https://baymard.com/blog/line-length-readability · https://practicaltypography.com/line-length.html · https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html

### TY-008 · SHOULD — Для великих заголовків (≥ 32px) трохи стискай трекінг; для body залишай 0.

- **Значення:** Стартові значення: ≥ 32px → −0.01em…−0.02em; ≥ 48px display → до −0.03em; body 16px → 0. Підбирай під конкретний шрифт, перевіряй візуально
- **Чому:** Шрифти спейсяться під текстові кеглі, тому на великих розмірах проміжки виглядають завеликими; Butterick зазначає, що з великих lowercase-заголовків трекінг прибирають, а Apple-шрифти автоматично змінюють tracking з кеглем.
- **Figma:** У Text style `Display/*` Letter spacing −1%…−3% (Figma задає у %), у `Body/*` — 0%.
- **Код:** `:root { --tracking-tight: -0.02em; --tracking-normal: 0; } .display { letter-spacing: var(--tracking-tight); }`
- **Джерела:** https://practicaltypography.com/letterspacing.html · https://developer.apple.com/design/human-interface-guidelines/typography

### TY-009 · MUST — Завжди додавай позитивний трекінг до тексту в UPPERCASE і small caps.

- **Значення:** letter-spacing: +0.05em…+0.12em (Butterick: +5–12%); для дрібного (≤ 14px) uppercase label — ближче до 0.08–0.1em
- **Чому:** Великі літери спроєктовані стояти поруч із малими, тож у суцільних капсах вони злипаються; трекінг повертає розбірливість.
- **Figma:** Окремий Text style `Label/Caps` з Text case = Upper і Letter spacing 6–10%; не роби капс вручну, набираючи великі літери.
- **Код:** `:root { --tracking-caps: 0.08em; } .overline { text-transform: uppercase; letter-spacing: var(--tracking-caps); }`
- **Джерела:** https://practicaltypography.com/letterspacing.html · https://practicaltypography.com/all-caps.html

### TY-010 · SHOULD — Для дрібного тексту (≤ 14px) допустимий легкий позитивний трекінг, але не стискай його ніколи.

- **Значення:** 14px → ~+0.01em (Carbon: body-01 / heading-01 14px з letter-spacing 0.16px); 16px+ → 0
- **Чому:** На малих кеглях літери злипаються; легке розрідження покращує розбірливість, а негативний трекінг на дрібному тексті шкодить читанню.
- **Figma:** `Body/Small`, `Label/*` — Letter spacing 0–1%; ніколи не мінусові значення.
- **Код:** `.text-sm { font-size: 0.875rem; letter-spacing: 0.01em; }`
- **Джерела:** https://carbondesignsystem.com/elements/typography/type-sets/ · https://practicaltypography.com/letterspacing.html

### TY-011 · AVOID — Не набирай капсом нічого довшого за один рядок: абзаци, довгі заголовки, кнопки з реченнями.

- **Значення:** ALL CAPS лише для коротких label, overline, nav, badge (≤ 1 рядок, бажано ≤ 3–4 слова)
- **Чому:** Капс читається повільніше і сприймається як «крик»; Butterick: капс підходить для заголовків коротших за рядок і лейблів, але не для абзаців.
- **Figma:** Text case = Upper тільки у стилях `Label/Caps` і `Overline`; у Body/Headline стилях — Original.
- **Код:** `.overline { text-transform: uppercase; } /* не для p, h1–h3 */`
- **Джерела:** https://practicaltypography.com/all-caps.html · https://practicaltypography.com/headings.html

### TY-012 · MUST — Використовуй 2–3 накреслення: regular для тексту, medium/semibold для акценту, bold — за потреби; уникай thin/light у UI.

- **Значення:** 400 (або 500) — основний текст; 600 або 700 — акцент/заголовки; < 400 (100–300) — не для UI і не для дрібного тексту. Apple: Regular/Medium/Semibold/Bold, уникати Ultralight/Thin/Light
- **Чому:** Забагато ваг розмиває ієрархію; тонкі ваги погано видно на малих кеглях і при низькому контрасті.
- **Figma:** Variables `type/weight`: `regular=400`, `medium=500`, `semibold=600`, `bold=700`; у Text styles — тільки ці значення.
- **Код:** `:root { --weight-regular: 400; --weight-medium: 500; --weight-semibold: 600; --weight-bold: 700; }`
- **Джерела:** https://developer.apple.com/design/human-interface-guidelines/typography · https://medium.com/refactoring-ui/7-practical-tips-for-cheating-at-design-40c736799886

### TY-013 · MUST — Використовуй максимум 2 гарнітури (часто достатньо однієї родини/superfamily), плюс опційно monospace для коду.

- **Значення:** 1 гарнітура для UI; 2 — заголовки + текст; 3-я лише mono для коду/даних. Для українських сайтів обов’язкова підтримка Cyrillic (включно з ґ, є, і, ї, ’)
- **Чому:** Apple HIG: забагато гарнітур затемнює ієрархію і робить інтерфейс неконсистентним; Google Fonts Knowledge: родина або superfamily часто дає достатньо контрасту без пари.
- **Figma:** Variables `type/family`: `sans`, `serif` (опційно), `mono` як String variables; у Text styles посилайся тільки на них.
- **Код:** `:root { --font-sans: "Your Sans", system-ui, sans-serif; --font-display: var(--font-sans); --font-mono: ui-monospace, monospace; }`
- **Джерела:** https://developer.apple.com/design/human-interface-guidelines/typography · https://fonts.google.com/knowledge/choosing_type/pairing_typefaces_within_a_family_superfamily

### TY-014 · SHOULD — Поєднуй гарнітури за принципом «контраст класифікації + схожі пропорції», найпростіше — всередині superfamily.

- **Значення:** Пара serif + sans (або display + text) зі схожою x-height, шириною і контрастом штрихів; для другої гарнітури — лише заголовки, body в одній гарнітурі
- **Чому:** Google Fonts Knowledge: «sibling»-пара має схожу x-height, контраст і ширину; дві схожі, але не однакові sans виглядають як помилка, а не як рішення.
- **Figma:** Перевір пару на реальному макеті: Body 16 + Headline 32 поруч, порівняй x-height; збережи як Text styles з різними family variables.
- **Код:** `h1, h2, h3 { font-family: var(--font-display); } body { font-family: var(--font-sans); }`
- **Джерела:** https://fonts.google.com/knowledge/choosing_type/pairing_typefaces · https://fonts.google.com/knowledge/choosing_type/pairing_typefaces_within_a_family_superfamily

### TY-015 · MUST — Будуй ієрархію комбінацією size + weight + color, а не лише збільшенням розміру.

- **Значення:** Primary: темний колір + 600/700; secondary: той самий розмір, 400 + приглушений колір; tertiary: менший розмір + приглушений колір. 2–3 кольори тексту на інтерфейс
- **Чому:** Refactoring UI: опора лише на розмір дає завеликий головний і задрібний другорядний текст; вага і колір працюють не менше за розмір.
- **Figma:** Color variables `text/primary`, `text/secondary`, `text/tertiary` + Text styles; ієрархію в компоненті збирай з них, без нових розмірів.
- **Код:** `:root { --text-primary: oklch(0.2 0 0); --text-secondary: oklch(0.45 0 0); } .meta { color: var(--text-secondary); }`
- **Джерела:** https://medium.com/refactoring-ui/7-practical-tips-for-cheating-at-design-40c736799886 · https://rjseymour66.github.io/webdev/refactoring-ui/

### TY-016 · MUST — Приглушений (secondary) текст усе одно має проходити WCAG-контраст; приглушуй кольором, а не тонким накресленням.

- **Значення:** Звичайний текст ≥ 4.5:1; великий текст (≥ 24px regular або ≥ 18.5px bold) ≥ 3:1; 4.499:1 — не проходить. Placeholder і disabled-підписи теж перевіряй
- **Чому:** Світло-сірий текст на білому — найчастіша проблема «стильних» AI-макетів; WCAG 1.4.3 — жорсткий поріг AA.
- **Figma:** Перевіряй пари `text/*` × `bg/*` плагіном контрасту (Stark, Contrast) і фіксуй тільки ті variables, що проходять 4.5:1.
- **Код:** `:root { --text-secondary: #5f6368; } /* перевір ≥ 4.5:1 до --bg */`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html · https://developer.apple.com/design/human-interface-guidelines/typography

### TY-017 · SHOULD — Обмеж кількість рівнів заголовків у контенті до 3 (краще 2) і роби різницю між ними помітною.

- **Значення:** Контент статті: H2 + H3 (+ H4 як виняток); сусідні рівні відрізняються щонайменше на 1 крок шкали або вагою
- **Чому:** Butterick: «Limit yourself to three levels of headings. Two is better.» — читач має орієнтуватися лише по заголовках.
- **Figma:** Text styles `Heading/1–3`; глибші рівні оформлюй як `Title`/`Label` стилі, а не новими розмірами.
- **Код:** `h2 { font-size: var(--text-2xl); } h3 { font-size: var(--text-xl); } h4 { font-size: var(--text-base); font-weight: var(--weight-semibold); }`
- **Джерела:** https://practicaltypography.com/headings.html

### TY-018 · SHOULD — Над заголовком роби більше простору, ніж під ним, щоб заголовок «належав» тексту нижче.

- **Значення:** Стартово: margin-top ≈ 1.5–2em, margin-bottom ≈ 0.5em (співвідношення верх:низ ≈ 2–4:1); відступ навколо заголовка більший за відступ між абзацами
- **Чому:** Butterick: простір під заголовком має бути меншим, ніж над ним, і більшим за міжабзацний; інакше заголовок «висить» між секціями (закон близькості).
- **Figma:** В Auto layout секції: gap над заголовком (spacing variable `space/8`) більший за gap між заголовком і текстом (`space/3`).
- **Код:** `.prose :is(h2, h3) { margin-block: 2em 0.5em; }`
- **Джерела:** https://practicaltypography.com/space-above-and-below.html

### TY-019 · SHOULD — Розділяй абзаци вертикальним відступом (або відступом першого рядка, але не обома одразу).

- **Значення:** margin між абзацами ≈ 0.75–1em (≈ 0.5–0.75 від line-height); WCAG 1.4.12: верстка має витримувати paragraph spacing 2× font-size
- **Чому:** Чіткий проміжок між абзацами полегшує сканування; WCAG 1.4.8 (AAA) рекомендує міжабзацний проміжок ≥ 1.5× міжрядкового.
- **Figma:** Paragraph spacing у Text style (наприклад 16 для Body 16) або gap в Auto layout між текстовими шарами.
- **Код:** `.prose > * + * { margin-block-start: var(--space-paragraph, 1em); }`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html · https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html

### TY-020 · AVOID — Вирівнюй основний текст по початку рядка (left/start); центруй лише короткі заголовки й фрази.

- **Значення:** text-align: start для абзаців і списків; center — лише для ≤ 2–3 рядків (hero-заголовок, підпис, CTA-блок)
- **Чому:** Butterick: цілі текстові блоки не слід центрувати — рвані обидва краї ускладнюють читання і вирівнювання з іншими елементами; центрований довгий текст — типова ознака шаблонного лендінгу.
- **Figma:** Text align = Left для Body стилів; Center лише як override у короткому hero-тексті.
- **Код:** `body { text-align: start; } .hero__title { text-align: center; max-inline-size: 20ch; }`
- **Джерела:** https://practicaltypography.com/centered-text.html

### TY-021 · AVOID — Не використовуй text-align: justify для вебтексту.

- **Значення:** text-align: justify — заборонено для body; якщо все ж потрібно — тільки з hyphens: auto і коректним lang
- **Чому:** WCAG 1.4.8 (AAA) вимагає можливості не мати вирівнювання по обох краях; Butterick: justify без переносів дає «річки» пробілів, а браузерна justification примітивна.
- **Figma:** Не використовуй Text align = Justified у стилях; у Figma він не відтворює поведінку браузера.
- **Код:** `.prose { text-align: start; hyphens: manual; }`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html · https://practicaltypography.com/justified-text.html

### TY-022 · SHOULD — Для адаптивної типографіки використовуй fluid type через clamp() з rem + vw, і max-розмір не більше 2.5× від min.

- **Значення:** Utopia default: viewport 360→1240px, base 18→20px, ratio 1.2→1.25; приклад step 0: clamp(1.125rem, 1.0739rem + 0.2273vw, 1.25rem); правило: max ≤ 2.5 × min
- **Чому:** Fluid type прибирає стрибки між брейкпоінтами; при max ≤ 2.5× min текст ще можна збільшити до 200% зумом (WCAG 1.4.4), а rem поважає налаштування шрифту користувача.
- **Figma:** Variables `type/size` з двома Modes: `mobile` (360) і `desktop` (1240) — min і max значення кожного кроку; проміжні розміри дає clamp() у коді.
- **Код:** `:root { --step-0: clamp(1.125rem, 1.0739rem + 0.2273vw, 1.25rem); --step-4: clamp(2.25rem, 1.8rem + 2vw, 3.5rem); }`
- **Джерела:** https://utopia.fyi/type/calculator/ · https://www.smashingmagazine.com/2023/11/addressing-accessibility-concerns-fluid-type/

### TY-023 · MUST — Задавай font-size у rem і ніколи не використовуй лише vw для тексту; текст має збільшуватися до 200% без втрати контенту.

- **Значення:** font-size: rem (базово 1rem = 16px користувача); заборонено font-size: Nvw без rem-складової; не фіксуй html { font-size } у px; WCAG 1.4.4: 200% без втрат
- **Чому:** WCAG F94 — відмова через текст лише у viewport units (не масштабується зумом); px на root ігнорує системні налаштування розміру шрифту.
- **Figma:** У Figma розміри в px, але в токенах/handoff документуй їх у rem (px / 16).
- **Код:** `html { font-size: 100%; } h1 { font-size: clamp(2rem, 1.5rem + 2vw, 3rem); } /* не font-size: 4vw */`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html · https://www.smashingmagazine.com/2023/11/addressing-accessibility-concerns-fluid-type/

### TY-024 · MUST — Не фіксуй висоту текстових контейнерів: верстка має витримувати користувацькі text spacing без обрізання.

- **Значення:** WCAG 1.4.12 (AA): line-height 1.5×, paragraph spacing 2×, letter-spacing 0.12×, word-spacing 0.16× від font-size — без втрати контенту
- **Чому:** Користувачі з дислексією і слабким зором перевизначають інтервали; фіксовані height і overflow: hidden обрізають текст.
- **Figma:** Текстові шари та кнопки — Auto layout з Hug contents по висоті, не Fixed height.
- **Код:** `.btn { min-block-size: 2.75rem; padding-block: 0.5em; } /* min-height замість height */`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html

### TY-025 · MUST — Завантажуй вебшрифти як WOFF2 з font-display: swap (або optional), сабсетом і preload лише критичних файлів.

- **Значення:** Формат: тільки WOFF2; font-display: swap (текст одразу у fallback) або optional (без layout shift, блок ≤ 100ms); preload — 1–2 найважливіші файли; unicode-range/сабсет: latin + cyrillic; size-adjust для fallback, щоб зменшити CLS
- **Чому:** web.dev: WOFF2 дає найкраще стиснення, сабсетинг суттєво зменшує розмір, size-adjust зменшує CLS; невидимий текст під час завантаження шрифту — погіршення UX.
- **Figma:** Не застосовно у Figma; у handoff вкажи точні файли шрифтів, накреслення і потрібні subsets (cyrillic-ext для ґ/ї).
- **Код:** `@font-face { font-family: "Brand"; src: url(brand.woff2) format("woff2"); font-display: swap; unicode-range: U+0000-00FF, U+0400-045F, U+0490-0491; }`
- **Джерела:** https://web.dev/articles/font-best-practices

### TY-026 · SHOULD — Використовуй variable font, коли потрібно 3+ накреслення однієї гарнітури; для 1–2 накреслень — статичні файли.

- **Значення:** ≥ 3 weights/styles → один variable WOFF2 (font-weight: 100 900); 1–2 weights → окремі статичні WOFF2
- **Чому:** web.dev: variable font замінює кілька файлів, але сам більший за одне накреслення, тому вигідний лише при багатьох стилях.
- **Figma:** Якщо шрифт variable — у Text styles використовуй тільки дозволені weight-токени (400/500/600/700), не довільні проміжні значення осі.
- **Код:** `@font-face { font-family: "Brand"; src: url(brand-var.woff2) format("woff2"); font-weight: 100 900; font-display: swap; }`
- **Джерела:** https://web.dev/articles/font-best-practices

### TY-027 · MUST — Для чисел у таблицях, цінах, лічильниках і таймерах вмикай tabular lining figures і вирівнюй колонки по правому краю.

- **Значення:** font-variant-numeric: tabular-nums lining-nums; text-align: end для числових колонок; slashed-zero для кодів/ID; у прозі — proportional-nums
- **Чому:** Tabular figures мають однакову ширину, тож розряди стоять один під одним, а значення, що оновлюються, не «стрибають».
- **Figma:** Text → Type details (OpenType features) → Numbers: Tabular / Lining; збережи як окремий стиль `Body/Tabular`.
- **Код:** `.num, td.number { font-variant-numeric: tabular-nums lining-nums; text-align: end; }`
- **Джерела:** https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric

### TY-028 · SHOULD — Застосовуй text-wrap: balance до заголовків і text-wrap: pretty до абзаців, щоб уникнути «висячих» слів.

- **Значення:** h1–h3, підписи, цитати: balance (Chromium ≤ 6 рядків, Firefox ≤ 10); абзаци: pretty (повільніший алгоритм, менше orphans)
- **Чому:** Одне слово в останньому рядку заголовка — видима ознака недбалої верстки; balance вирівнює довжини рядків майже без витрат продуктивності.
- **Figma:** У Figma автоматичного balance немає: перевір заголовки на mobile і desktop ширинах, додай ручні переноси (Shift+Enter) лише в макеті, не в контенті.
- **Код:** `h1, h2, h3, figcaption { text-wrap: balance; } p { text-wrap: pretty; }`
- **Джерела:** https://developer.mozilla.org/en-US/docs/Web/CSS/text-wrap

### TY-029 · MUST — Став font-size полів вводу ≥ 16px на мобільних і не блокуй зум через maximum-scale.

- **Значення:** input, select, textarea: ≥ 16px (rendered size); заборонено user-scalable=no / maximum-scale=1 як «фікс» автозуму
- **Чому:** iOS Safari автоматично зумить сторінку при фокусі на полі з font-size < 16px; блокування зуму вирішує симптом, але порушує доступність.
- **Figma:** Компонент Input використовує Text style `Body/Large` (16) для значення і placeholder на всіх брейкпоінтах.
- **Код:** `input, select, textarea { font-size: max(1rem, 16px); }`
- **Джерела:** https://weblog.west-wind.com/posts/2023/Apr/17/Preventing-iOS-Textbox-Auto-Zooming-and-ViewPort-Sizing · https://css-tricks.com/?p=339455

### TY-030 · SHOULD — Описуй типографіку як рольові Text styles (Display / Headline / Title / Body / Label × L/M/S), прив’язані до variables, з тими самими іменами в CSS-токенах.

- **Значення:** Ролі M3: display, headline, title, body, label × large/medium/small (15 стилів максимум); кожен стиль = family + size + line-height + weight + tracking
- **Чому:** Рольові назви (не «Text 18 Bold») переживають зміну шкали і дають 1:1 відповідність Figma ↔ код; Figma підтримує variables для font family, weight, size, line height, letter spacing, paragraph spacing.
- **Figma:** Collections `type/*` (Number/String variables) → Text styles `Body/Large` тощо. Увага: variables для line-height і letter-spacing — числа в px, тому % задавай прямо у стилі або тримай px-значення per mode.
- **Код:** `.text-body-lg { font: var(--weight-regular) var(--text-base)/var(--leading-body) var(--font-sans); letter-spacing: var(--tracking-normal); }`
- **Джерела:** https://github.com/material-components/material-components-android/blob/master/docs/theming/Typography.md · https://www.figma.com/best-practices/typography-systems-in-figma/ · https://frontendmasters.com/blog/figma-typography-variables/
