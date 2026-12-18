<!-- Згенеровано scripts/build.mjs з data/*.json. Не редагуйте вручну: змініть JSON і запустіть `node scripts/build.mjs`. -->
# Анти-AI-slop (AS)

Ознаки шаблонного «AI-дизайну» і що робити замість них. Правил: 19.

Severity: **MUST** — обов'язково; **SHOULD** — за замовчуванням, відхилення лише з причиною; **AVOID** — антипатерн.

### AS-001 · MUST — Перед будь-яким кодом зафіксуй один естетичний напрям і компактну систему токенів, виведену з теми проєкту.

- **Значення:** Бриф (аудиторія, головна дія) → 1 напрям (напр. editorial / swiss / neo-brutal) → 4–6 названих hex-кольорів, 1–2 гарнітури з ролями, концепт сітки; перевір кожен пункт: «чи це не дефолт?»
- **Чому:** LLM без вказівок сходяться до «безпечного середнього» з тренувальних даних (distributional convergence), тому без явного рішення результат виглядає як тисячі інших сайтів.
- **Figma:** Окрема сторінка «00 Direction» з moodboard, палітрою у Variables (collection «Primitives») і Text styles до того, як малювати перший макет.
- **Код:** `:root { --color-bg: #FBFAF7; --color-text: #141414; --color-accent: #B3261E; --font-display: 'Libre Caslon Display', serif; --font-body: 'Source Serif 4', serif; }`
- **Джерела:** https://claude.com/blog/improving-frontend-design-through-skills · https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md

### AS-002 · AVOID — Не використовуй фіолетово-індиговий градієнт у рожевий на білому фоні та indigo-кнопки за замовчуванням.

- **Значення:** Палітра з теми бренду: 1 домінантний колір (60%), нейтралі (30%), 1 різкий акцент (≤10%); заборонено #6366F1/#4F46E5/#8B5CF6 → #EC4899 як «дефолт»
- **Чому:** Purple gradient on white — найвпізнаваніший маркер AI-сайтів; indigo став дефолтом через Tailwind UI і масово відтворюється моделями.
- **Figma:** У collection «Primitives» заведи лише кольори з брифу; semantic-змінна color/accent посилається (alias) на один primitive, а не на градієнт.
- **Код:** `:root { --color-accent: var(--olive-700); } .btn-primary { background: var(--color-accent); color: var(--color-on-accent); }`
- **Джерела:** https://claude.com/blog/improving-frontend-design-through-skills · https://www.adriankrebs.ch/blog/design-slop/ · https://dev.to/alanwest/why-every-ai-built-website-looks-the-same-blame-tailwinds-indigo-500-3h2p

### AS-003 · AVOID — Не став Inter, Roboto, Open Sans, Lato, Arial чи system-ui як єдиний шрифт — обери виразну пару display + body.

- **Значення:** Display з характером (напр. Libre Caslon Display, Bodoni Moda, Bricolage Grotesque, Young Serif) + спокійний body (Source Serif 4, Karla, IBM Plex Sans, DM Sans); max 2 родини + опційний mono
- **Чому:** Anthropic прямо називає ці шрифти «never use» для дизайну з характером; Inter у центрованому hero — один із найчастіших патернів design slop.
- **Figma:** Text styles «Display/XL…», «Body/M…» з різними font family; перевір у Assets, що жоден стиль не посилається на Inter/Roboto.
- **Код:** `:root { --font-display: 'Bricolage Grotesque', sans-serif; --font-body: 'DM Sans', sans-serif; } h1,h2 { font-family: var(--font-display); } body { font-family: var(--font-body); }`
- **Джерела:** https://claude.com/blog/improving-frontend-design-through-skills · https://www.adriankrebs.ch/blog/design-slop/

### AS-004 · AVOID — Уникай «другої хвилі» AI-дефолтів: модних LLM-шрифтів і нових шаблонних палітр.

- **Значення:** Не автоматично: Space Grotesk, Instrument Serif, Geist, Syne, Fraunces; кремовий фон + теракотовий акцент; майже чорний (#111) + кислотно-зелений/вермільйон акцент; serif-italic акцентне слово в Inter-заголовку
- **Чому:** Після того як моделі навчились уникати Inter і фіолетового, вони зійшлися до нових повторюваних виборів — ці комбінації вже теж читаються як згенеровані.
- **Figma:** Додай у файл сторінку «Anti-patterns» зі списком заборонених комбінацій; перевіряй палітру Variables проти неї при рев'ю.
- **Код:** `/* замість --accent: #C2410C на #FAF3E7 */ :root { --color-bg: #F2EFE9; --color-accent: #4B5320; }`
- **Джерела:** https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md · https://www.adriankrebs.ch/blog/design-slop/

### AS-005 · AVOID — Не використовуй emoji як іконки в навігації, фічах чи кнопках.

- **Значення:** Один SVG-набір (напр. Lucide, Phosphor, Tabler) з однаковою товщиною штриха 1.5–2px і розмірами 16/20/24px, або взагалі без іконок, якщо текст зрозумілий
- **Чому:** Emoji рендеряться по-різному на різних ОС, не керуються кольором теми і є прямим маркером design slop у sidebar/nav.
- **Figma:** Іконки як components «Icon/Name» в одному frame 24×24 з однаковим stroke; вставляються через Instance swap property.
- **Код:** `.icon { width: var(--icon-size, 20px); height: var(--icon-size, 20px); stroke: currentColor; stroke-width: 1.75; fill: none; }`
- **Джерела:** https://www.adriankrebs.ch/blog/design-slop/

### AS-006 · AVOID — Не центруй усе: обирай вирівнювання свідомо і будуй асиметричні композиції.

- **Значення:** Hero і текст — по лівому краю; асиметричні спліти 7/5 або 8/4 з 12 колонок; центр лише для коротких одиничних елементів (≤2 рядки)
- **Чому:** Центрований hero з generic sans — один із найчастіших патернів у проаналізованих AI-лендингах; центрування всього вбиває ритм і читабельність довгих рядків.
- **Figma:** Layout guide 12 columns; hero-frame з horizontal Auto Layout, ліва колонка Fill, права Fixed/Fill з min width; Alignment top-left.
- **Код:** `.hero { display: grid; grid-template-columns: 7fr 5fr; gap: var(--space-8); text-align: left; align-items: end; }`
- **Джерела:** https://www.adriankrebs.ch/blog/design-slop/ · https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md

### AS-007 · AVOID — Не будуй блок фіч як 3 (або 6) однакові картки «іконка + заголовок + 2 рядки».

- **Значення:** Альтернативи: 1 головна фіча великим блоком + список решти; таблиця порівняння; реальні скріншоти з підписами; нумерований список лише для справжньої послідовності
- **Чому:** Сітка однакових карток з іконкою зверху — один із найчастіших патернів у дослідженні ~1500 Show HN-лендингів і не показує, яка фіча важливіша.
- **Figma:** Замість одного component «Feature card» × 3 — кілька різних layout-варіантів секції (Variants «Features/Lead+List», «Features/Table»).
- **Код:** `.features { display: grid; grid-template-columns: 2fr 1fr; gap: var(--space-6); } .features__lead { grid-row: span 2; }`
- **Джерела:** https://www.adriankrebs.ch/blog/design-slop/ · https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md

### AS-008 · MUST — Пиши конкретний текст замість маркетингового наповнювача на кшталт «Unlock the power of…».

- **Значення:** Заголовок = хто + що отримує + конкретика (число, строк, об'єкт); заборонені слова: unlock, seamless, revolutionize, next-level, supercharge, «інноваційні рішення»; CTA — дієслово дії («Забронювати стіл», не «Get started →»)
- **Чому:** Слова — частина дизайну: абстрактні обіцянки не дають користувачу причини діяти й одразу видають шаблон; узгоджені назви дій (Publish → Published) підвищують ясність.
- **Figma:** Не використовуй Lorem ipsum: у макеті — реальний або чернетковий текст клієнта; Text property у компонентах з реальним значенням за замовчуванням.
- **Код:** `/* копірайт не стилізується — але обмеж довжину: */ .hero__title { max-width: 18ch; } .hero__lead { max-width: 60ch; }`
- **Джерела:** https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md

### AS-009 · AVOID — Не зловживай glassmorphism, backdrop-blur і кольоровими glow-тінями.

- **Значення:** Максимум 1 скляна поверхня в системі і лише функційно (sticky header над контентом); glow/кольорові box-shadow — 0
- **Чому:** Glass-панелі та великі кольорові glow входять до вимірюваних маркерів design slop і знижують контраст тексту на фоні.
- **Figma:** Effect styles обмеж до 2–3 «Elevation/1–3»; Background blur не додавай у бібліотеку як стандартний стиль.
- **Код:** `.site-header { background: color-mix(in srgb, var(--color-bg) 92%, transparent); backdrop-filter: blur(8px); } /* і більше ніде */`
- **Джерела:** https://www.adriankrebs.ch/blog/design-slop/

### AS-010 · AVOID — Не використовуй градієнтний текст і декоративні градієнтні заливки як фон за замовчуванням.

- **Значення:** Текст — суцільним кольором з токена; градієнт допустимий максимум в 1 місці і лише якщо він є частиною бренду або несе зміст (напр. шкала даних)
- **Чому:** «Gradients everywhere» — один із найчастіших патернів в аналізі Show HN-лендингів; Anthropic окремо застерігає від gradient washes як декору.
- **Figma:** Fill styles — лише solid-кольори через Variables; gradient fills не створюй як стилі бібліотеки.
- **Код:** `h1 { color: var(--color-text); } /* не: background-clip: text; background-image: linear-gradient(...) */`
- **Джерела:** https://www.adriankrebs.ch/blog/design-slop/ · https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md

### AS-011 · AVOID — Не давай кожному блоку однаковий великий radius і м'яку тінь — визнач шкалу радіусів і тіні лише для elevation.

- **Значення:** Radius-шкала від напряму (напр. 0 / 4 / 8 або 2 / 6 / 12), радіус залежить від розміру елемента; тінь лише для overlay (dropdown, modal, toast); картки в потоці — border 1px або фон surface
- **Чому:** «SaaS card kit» з однаковими заокругленими картками й однаковою тінню — типова ознака згенерованого інтерфейсу, яка знеособлює будь-який бренд.
- **Figma:** Variables типу Number: radius/sm, radius/md, radius/lg; Effect styles «Elevation/Overlay» лише для плаваючих шарів.
- **Код:** `:root { --radius-sm: 2px; --radius-md: 6px; --shadow-overlay: 0 8px 24px rgb(0 0 0 / .12); } .card { border: 1px solid var(--color-border); border-radius: var(--radius-md); box-shadow: none; }`
- **Джерела:** https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md

### AS-012 · AVOID — Прибери беззмістовні декоративні blobs, розмиті кулі й абстрактні фонові плями.

- **Значення:** Фон або нейтральний, або несе зміст: фото продукту, патерн з айдентики, сітка, текстура матеріалу; hero відкривається найхарактернішим об'єктом зі світу теми
- **Чому:** Атмосфера має відповідати естетиці проєкту, а не бути загальним декором; рішення, що не служать брифу, треба вирізати.
- **Figma:** Шари-прикраси без функції видаляй до handoff; фонові патерни — як окремий component «Bg/Pattern» з айдентики.
- **Код:** `.hero { background: var(--color-bg) url('/img/product-texture.avif') right / contain no-repeat; }`
- **Джерела:** https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md · https://claude.com/blog/improving-frontend-design-through-skills

### AS-013 · MUST — Ніколи не вигадуй відгуки, логотипи клієнтів чи статистику — лише реальні дані або явні плейсхолдери.

- **Значення:** Відгук = ім'я + посада + компанія (+ фото/посилання); цифри з джерелом і датою; поки даних немає — плейсхолдер «[TODO: відгук клієнта]», а не «10 000+ happy users»
- **Чому:** NN/g: користувачі скептично ставляться до відгуків на сайті компанії й більше довіряють конкретним авторам з посадою; фейкова соціальна доказовість — deceptive pattern; банер зі статистикою — маркер design slop.
- **Figma:** Component «Testimonial» з обов'язковими Text properties name/role/company; плейсхолдери позначай Annotation «потрібні реальні дані».
- **Код:** `.testimonial__meta { font: var(--text-body-s); color: var(--color-muted); } /* name, role, company — обов'язкові поля */`
- **Джерела:** https://www.nngroup.com/articles/social-proof-ux/ · https://www.adriankrebs.ch/blog/design-slop/

### AS-014 · AVOID — Не роби темну тему з неоновими акцентами за замовчуванням — тема обирається за контекстом продукту.

- **Значення:** Світла тема за замовчуванням, якщо бриф не вимагає іншого; у темній: не #111 + кислотний акцент, body text ≥ 4.5:1 до фону (WCAG 1.4.3), без сірого тексту низького контрасту
- **Чому:** Постійна темна тема з сірим текстом і капсовими лейблами — вимірюваний маркер design slop; низький контраст body-тексту погіршує читабельність.
- **Figma:** Collection «Semantic» з modes Light / Dark; Dark — свідомо спроєктований mode, а не інверсія; перевір контраст плагіном.
- **Код:** `:root { --color-bg: #FFFFFF; --color-text: #0F2233; } [data-theme='dark'] { --color-bg: #0F1720; --color-text: #E6EDF3; }`
- **Джерела:** https://www.adriankrebs.ch/blog/design-slop/ · https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md · https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html

### AS-015 · SHOULD — Використовуй один домінантний колір і один різкий акцент замість рівномірно розподіленої палітри.

- **Значення:** 1 accent + нейтральна шкала (5–7 кроків) + семантичні стани (success/warning/danger) лише для статусів; співвідношення ≈ 60/30/10
- **Чому:** Домінантні кольори з різкими акцентами працюють краще за «боязкі» рівномірні палітри; надлишок кольорів руйнує візуальну ієрархію.
- **Figma:** Semantic collection: color/accent, color/accent-contrast, color/text, color/muted, color/border, color/bg, color/surface — без додаткових «accent-2…5».
- **Код:** `:root { --color-accent: #00695C; --color-on-accent: #FFFFFF; } a, .btn-primary { --c: var(--color-accent); }`
- **Джерела:** https://claude.com/blog/improving-frontend-design-through-skills · https://www.nngroup.com/articles/visual-hierarchy-ux-definition/

### AS-016 · AVOID — Не використовуй стокові 3D-ілюстрації й generic-ізометричних людей — показуй реальний предмет.

- **Значення:** Пріоритет: реальні скріншоти продукту → власні фото → схеми/діаграми з реальними даними → кастомна ілюстрація в стилі бренду
- **Чому:** Hero має відкриватися найхарактернішим елементом світу проєкту; стокова 3D-графіка однакова на тисячах сайтів і нічого не пояснює.
- **Figma:** Image fills з реальними скріншотами (Fill → Image, Crop) у frame з фіксованим aspect ratio; ілюстрації — лише як components бренду.
- **Код:** `.media { aspect-ratio: 16 / 10; object-fit: cover; border-radius: var(--radius-md); }`
- **Джерела:** https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md

### AS-017 · MUST — Побудуй чітку ієрархію контенту: один головний елемент на екрані і не більше трьох розмірів тексту в секції.

- **Значення:** 1 H1 на сторінку; ≤ 3 кеглі на секцію; type scale з ratio 1.2–1.414; squint test — головне має читатися при розфокусуванні
- **Чому:** NN/g визначає ієрархію через контраст, масштаб і групування та радить обмежувати кількість розмірів; один запам'ятовуваний елемент сильніший за рівномірний «шум».
- **Figma:** Text styles за шкалою (Display/XL, Heading/L, Body/M, Body/S); у Dev Mode перевір, що кожен текст має стиль, а не «Mixed».
- **Код:** `:root { --text-xl: clamp(2.5rem, 5vw + 1rem, 4.5rem); --text-l: 1.75rem; --text-m: 1.125rem; --text-s: 0.875rem; }`
- **Джерела:** https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ · https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md

### AS-018 · AVOID — Не повторюй одну й ту саму структуру секції по всій сторінці — змінюй ритм і щільність.

- **Значення:** Чергуй: full-bleed ↔ contained, щільна ↔ повітряна, текст-ліворуч ↔ медіа-ліворуч, список ↔ таблиця ↔ цитата; не більше 2 однакових layout-ів підряд
- **Чому:** Шаблон «бейдж → H1 → підзаголовок → 2 кнопки → сітка карток» у кожній секції робить сторінку монотонною і впізнавано згенерованою.
- **Figma:** Окремі section-components з різними Variants (Layout=Split/Stack/Table/Quote); на сторінці фрейми секцій з різним padding (space/16 vs space/32).
- **Код:** `.section { padding-block: var(--section-pad, var(--space-24)); } .section--dense { --section-pad: var(--space-16); } .section--bleed { max-width: none; }`
- **Джерела:** https://www.adriankrebs.ch/blog/design-slop/ · https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md

### AS-019 · AVOID — Прибери дрібні шаблонні «підписи» AI-дизайну, якщо вони не несуть інформації.

- **Значення:** Без: pill-бейджа над H1; капсових трекінгових eyebrow над кожним заголовком; стрілок → на кожній кнопці; мета-рядків «A · B · C»; кольорових смуг зверху/зліва карток; fade-up анімації на кожній секції; нумерації 1-2-3 там, де немає послідовності
- **Чому:** Ці прийоми виміряні як часті маркери design slop і прямо перелічені Anthropic як «tells»; рух краще давати як одну оркестровану подію або відповідь на дію користувача.
- **Figma:** У компонентах ці елементи — Boolean property вимкнена за замовчуванням; Smart animate/анімації лише для реальних взаємодій.
- **Код:** `@media (prefers-reduced-motion: no-preference) { .hero > * { animation: rise .5s ease-out both; animation-delay: calc(var(--i) * 80ms); } } /* лише hero, не кожна секція */`
- **Джерела:** https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md · https://www.adriankrebs.ch/blog/design-slop/
