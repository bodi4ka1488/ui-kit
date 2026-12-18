<!-- Згенеровано scripts/build.mjs з data/*.json. Не редагуйте вручну: змініть JSON і запустіть `node scripts/build.mjs`. -->
# Колір і контраст (CO)

WCAG-контраст, semantic tokens, палітри, dark mode. Правил: 27.

Severity: **MUST** — обов'язково; **SHOULD** — за замовчуванням, відхилення лише з причиною; **AVOID** — антипатерн.

### CO-001 · MUST — Забезпечуй контраст звичайного тексту до фону не менше 4.5:1.

- **Значення:** WCAG 2.2 SC 1.4.3 (AA): ≥ 4.5:1 для тексту < 24px regular / < 18.66px bold; поріг строгий (4.49:1 = fail); placeholder, label, helper-text теж підпадають
- **Чому:** Це мінімальний рівень AA, при якому текст читається людьми зі зниженим зором (~20/40) та на поганих екранах/при сонці. Сірий «стильний» текст #999 на білому (2.85:1) — типовий AI-slop і порушення.
- **Figma:** Перевіряй кожну пару text/background плагіном Stark, Contrast або A11y – Color Contrast Checker; фіксуй пари як Variables (text/primary на bg/default) і перевіряй у кожному mode (Light/Dark).
- **Код:** `:root{--bg:#ffffff;--text:#1f1f23;--text-muted:#5e5e66;} /* #5e5e66 на #fff ≈ 6.4:1 */ body{background:var(--bg);color:var(--text);} .muted{color:var(--text-muted);}`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html

### CO-002 · MUST — Для великого тексту використовуй мінімум 3:1, але тільки якщо він справді великий за визначенням WCAG.

- **Значення:** Large text = ≥ 18pt (24px) regular або ≥ 14pt (≈18.66px) bold → ≥ 3:1; все менше → 4.5:1
- **Чому:** Великі й жирні гліфи легше розпізнати при нижчому контрасті; але 20px regular ще НЕ є large text, і помилка тут часто зустрічається в hero-заголовках.
- **Figma:** У Text Styles познач, які стилі є large (Display/H1/H2 ≥ 24px або bold ≥ 18.66px); для решти в плагіні контрасту вмикай поріг AA normal (4.5:1).
- **Код:** `:root{--fg-subtle:#71717a;} /* ≈4.83:1 на #fff */ h1{font-size:2rem;color:var(--fg-subtle);} /* 32px — large, 3:1 достатньо */ .small-caption{font-size:.875rem;color:var(--fg-subtle);} /* 14px — потрібно 4.5:1 */`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html

### CO-003 · MUST — Роби межі інпутів, чекбоксів, іконок-кнопок, станів і значущої графіки з контрастом ≥ 3:1 до сусіднього кольору.

- **Значення:** WCAG 2.2 SC 1.4.11 (AA): ≥ 3:1 для UI components і graphical objects (межа інпуту, toggle, іконка, лінія графіка). Винятки: disabled-компоненти, нестилізовані браузером елементи, логотипи, декоративна графіка
- **Чому:** Інпут з бордером #e5e5e5 на білому (≈1.3:1) просто не видно — користувач не знаходить, куди клікати. Кнопка з текстом не потребує видимої рамки, але її текст — потребує 4.5:1.
- **Figma:** Розділи токени border/subtle (декоративні роздільники, можуть бути < 3:1) і border/interactive (межі контролів, ≥ 3:1); перевіряй плагіном контрасту колір бордера проти surface.
- **Код:** `:root{--border-subtle:#e4e4e7; /* тільки роздільники/картки */ --border-control:#8a8a93;} /* ≥3:1 на #fff */ input,select,textarea{border:1px solid var(--border-control);} hr{border-color:var(--border-subtle);}`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html

### CO-004 · MUST — Не передавай інформацію лише кольором — додавай текст, іконку, патерн або підкреслення.

- **Значення:** WCAG SC 1.4.1 (A). Посилання в абзаці: підкреслення АБО ≥ 3:1 до навколишнього тексту + додатковий сигнал на hover/focus (техніка G183). Помилки форм: іконка + текст повідомлення, не лише червоний бордер
- **Чому:** Близько 1 з 12 чоловіків має порушення кольорового зору; червоний/зелений статус без іконки та тексту для них не розрізняється, як і в ч/б друку.
- **Figma:** У компонентах Input/Badge/Alert додай обов'язковий slot іконки та текст статусу; перевір макет у режимі grayscale (плагін Color Blind або Stark Vision Simulator).
- **Код:** `a{color:var(--accent-text);text-decoration:underline;text-underline-offset:.15em;} .field[aria-invalid="true"]{border-color:var(--danger-border);} .field-error::before{content:"";/* + іконка */} /* текст помилки завжди поруч з полем */`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html · https://www.w3.org/WAI/WCAG22/Techniques/general/G183 · https://www.colourblindawareness.org/colour-blindness/

### CO-005 · SHOULD — Для довгого основного тексту (статті, документація) цілься в AAA 7:1, а не в мінімальні 4.5:1.

- **Значення:** WCAG SC 1.4.6 (AAA): ≥ 7:1 для звичайного тексту, ≥ 4.5:1 для large text
- **Чому:** 4.5:1 — це нижня межа, а не дизайн-ціль; довге читання з запасом контрасту менш втомлює і стійке до поганих дисплеїв.
- **Figma:** Для токена text/primary зафіксуй ≥ 7:1 до bg/default і bg/subtle у кожному mode; text/secondary — ≥ 4.5:1.
- **Код:** `:root{--text-primary:#1c1c21; /* ≈17:1 на #fff */ --text-secondary:#56565f;} /* ≈7.3:1 */ .prose{color:var(--text-primary);}`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html

### CO-006 · SHOULD — Використовуй APCA (Lc) як додаткову перевірку, особливо для темної теми й тонкого тексту, але звітуй відповідність по WCAG 2.2.

- **Значення:** APCA: Lc 90 — бажано для body text; Lc 75 — мінімум для колонок body text; Lc 60 — мінімум для іншого контентного тексту; Lc 45 — великий/жирний текст, заголовки; Lc 30 — абсолютний мінімум для тексту (placeholder, disabled), solid-іконки; Lc 15 — мінімум для розрізнюваної не-текстової графіки (divider). APCA — кандидат для WCAG 3 (draft), не нормативний
- **Чому:** Формула WCAG 2 відносна і погано працює на темних фонах (переоцінює контраст світлого тексту на темному); APCA враховує полярність і розмір шрифту.
- **Figma:** Плагін «APCA Contrast» / Polypane-подібні чекери; в описі Variable (Description) записуй і ratio, і Lc, напр. «text/secondary: 7.26:1 / Lc <значення з калькулятора>».
- **Код:** `/* приклад нотації в токенах */ :root{ --text-secondary:#56565f; /* WCAG 7.26:1 на #fff; APCA Lc — записати з калькулятора apcacontrast.com */ }`
- **Джерела:** https://git.apcacontrast.com/documentation/APCA_in_a_Nutshell.html · https://www.w3.org/TR/wcag-3.0/

### CO-007 · MUST — Будуй кольори в три шари токенів: primitive (сира палітра) → semantic (роль) → component; компоненти ніколи не посилаються на hex чи на blue-500 напряму.

- **Значення:** primitive: blue-50…blue-950 / gray-1…gray-12; semantic: bg, surface, text, border, accent, success, warning, danger, info (+ варіанти); component: button-primary-bg → var(--accent)
- **Чому:** Семантичні токени дозволяють змінити тему, бренд чи dark mode в одному місці; Material 3, IBM Carbon і Atlassian будують кольори саме через ролі, а не через сирі відтінки.
- **Figma:** Variables: колекція «Primitives» (без modes, hidden from publishing) + колекція «Semantic» з modes Light/Dark, де кожна змінна є alias на primitive; у компонентах застосовуй лише Semantic.
- **Код:** `:root{ /* primitive */ --blue-600:oklch(0.55 0.2 262);--gray-12:oklch(0.21 0.01 262); /* semantic */ --accent:var(--blue-600);--text:var(--gray-12); } .btn-primary{background:var(--accent);} /* не var(--blue-600), не #2563eb */`
- **Джерела:** https://m3.material.io/styles/color/roles · https://carbondesignsystem.com/elements/color/tokens/ · https://atlassian.design/foundations/color · https://help.figma.com/hc/en-us/articles/15343816063383-Modes-for-variables

### CO-008 · MUST — Визнач фіксований мінімальний набір семантичних ролей і не вигадуй нові кольори поза ним.

- **Значення:** bg/default, bg/subtle; surface/raised, surface/overlay; text/primary, text/secondary, text/disabled, text/on-accent; border/subtle, border/strong, border/focus; accent/{bg,bg-hover,text,border}; success|warning|danger|info/{bg-subtle,border,text,solid}. Аналоги: Carbon $background, $layer-01, $text-primary, $border-subtle-01, $support-error; Atlassian color.text.subtle, color.background.danger
- **Чому:** Обмежений словник ролей прибирає «випадкові» кольори, яких AI додає по одному на кожен компонент, і робить інтерфейс узгодженим.
- **Figma:** У Semantic-колекції групуй змінні через слеш (text/primary, status/danger/bg); ввімкни Scoping (Fill / Stroke / Text) щоб text-токени не потрапляли у fill фону.
- **Код:** `:root{ --bg:#fcfcfd;--surface:#ffffff; --text:#1c1c21;--text-secondary:#5e5e66;--text-disabled:#a1a1aa; --border:#e4e4e7;--border-strong:#8a8a93; --accent:#2f5bd3;--on-accent:#ffffff; --danger-bg:#fff0f0;--danger-text:#b42318;--danger-solid:#d92d20; }`
- **Джерела:** https://carbondesignsystem.com/elements/color/tokens/ · https://atlassian.design/foundations/color · https://m3.material.io/styles/color/roles

### CO-009 · SHOULD — Кожен колір палітри роби шкалою кроків із чітким призначенням кожного кроку, а не одним hex.

- **Значення:** Tailwind: 11 кроків 50,100…900,950 (v4 — в OKLCH). Radix: 12 кроків — 1 app bg; 2 subtle bg; 3 UI element bg; 4 hover; 5 active/selected; 6 subtle border; 7 interactive border; 8 strong border / focus ring; 9 solid (найчистіший); 10 solid hover; 11 low-contrast text (гарантує APCA Lc 60 на кроці 2); 12 high-contrast text (Lc 90 на кроці 2)
- **Чому:** Шкала з ролями кроків автоматично дає узгоджені hover/active/border/текст і передбачуваний контраст, замість ручного підбору відтінків.
- **Figma:** Primitives: групи gray/1…gray/12 (або blue/50…blue/950) для Light і окремі значення для Dark; Semantic aliases посилаються на конкретні кроки (bg/hover → gray/4).
- **Код:** `.card{background:var(--gray-2);border:1px solid var(--gray-6);color:var(--gray-12);} .btn{background:var(--accent-9);color:white;} .btn:hover{background:var(--accent-10);} .chip{background:var(--accent-3);color:var(--accent-11);} .chip:hover{background:var(--accent-4);}`
- **Джерела:** https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale · https://tailwindcss.com/docs/colors

### CO-010 · MUST — Для кожного кольору-заливки визначай парний «on»-колір для тексту/іконок поверх нього.

- **Значення:** Material 3: primary ↔ on-primary, primary-container ↔ on-primary-container, surface ↔ on-surface, error ↔ on-error. Пара має давати ≥ 4.5:1
- **Чому:** Пари гарантують контраст у всіх темах: коли змінюється заливка, автоматично змінюється і текст на ній.
- **Figma:** Створюй змінні парами (accent/bg + accent/on-bg) і використовуй їх у компоненті разом; в описі Variable вказуй пару.
- **Код:** `:root{--accent:#2f5bd3;--on-accent:#ffffff; --accent-container:#e6edff;--on-accent-container:#1a3a8f;} .btn{background:var(--accent);color:var(--on-accent);}`
- **Джерела:** https://m3.material.io/styles/color/roles

### CO-011 · SHOULD — Використовуй один акцентний колір і дозуй його: нейтральні займають більшість площі, акцент — лише основні дії та стан.

- **Значення:** Евристика 60-30-10: ~60% нейтральний фон, ~30% вторинні поверхні/текст, ~10% акцент. Один primary CTA на екран; статусні кольори — лише для статусів, не для декору
- **Чому:** Коли акцентом пофарбовано все, нічого не виділяється; різнобарвні картки та іконки — характерна ознака AI-slop. Обмеження кольору саме створює ієрархію.
- **Figma:** Перевір макет через Selection Colors (Edit → Select all with same fill) — якщо поза Semantic-змінними є кольори або акцент перевищує ~10% площі, урізай.
- **Код:** `:root{--accent:#2f5bd3;} /* акцент лише тут: */ .btn-primary,a,.nav-item[aria-current]{--_c:var(--accent);} /* іконки, картки, бейджі за замовчуванням — нейтральні */ .icon{color:var(--text-secondary);}`
- **Джерела:** https://www.refactoringui.com/previews/building-your-color-palette · https://m3.material.io/styles/color/system/overview

### CO-012 · SHOULD — Роби нейтральні (сірі) з легким відтінком бренду/температури замість чистого #808080-сірого.

- **Значення:** Refactoring UI: «greys don't have to be grey» — додай невелику насиченість (холодні — синюватий відтінок, теплі — жовто-коричневий). В OKLCH: chroma ≈ 0.005–0.02, hue = hue акценту
- **Чому:** Чисті сірі поруч із кольоровим акцентом виглядають мертво і «шаблонно»; тонований нейтральний ряд робить інтерфейс цілісним.
- **Figma:** У Primitives створи шкалу neutral/1…12 з однаковим hue та низьким chroma (плагін Color Designer / OKLCH palette plugin) і використовуй її замість дефолтних Figma greys.
- **Код:** `:root{--hue:262; --neutral-1:oklch(0.99 0.003 var(--hue)); --neutral-6:oklch(0.88 0.008 var(--hue)); --neutral-12:oklch(0.22 0.015 var(--hue));}`
- **Джерела:** https://www.refactoringui.com/previews/building-your-color-palette · https://www.radix-ui.com/colors

### CO-013 · AVOID — Уникай чистого #000 на чистому #FFF для великих текстових площ — використовуй майже-чорний текст і/або злегка тонований фон.

- **Значення:** Текст ≈ #1c1c21 / oklch(0.2–0.25 0.01 h) замість #000; фон #fff або #fcfcfd. Приклад: Radix gray 12 = #202020 у light-темі. Контраст усе одно ≫ 7:1
- **Чому:** Максимальний контраст 21:1 на великих площах дає різкий «вібруючий» ефект і швидше втомлює; майже-чорний зберігає AAA і виглядає м'якше та «дизайнерськіше». Це рекомендація естетики, WCAG чистий чорний не забороняє.
- **Figma:** Не використовуй #000000 у Primitives для тексту; text/primary → neutral/12. Пошук: Selection Colors → знайти #000000 і замінити на змінну.
- **Код:** `:root{--bg:#fcfcfd;--text:oklch(0.22 0.012 262);} body{background:var(--bg);color:var(--text);}`
- **Джерела:** https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale · https://www.refactoringui.com/previews/building-your-color-palette

### CO-014 · MUST — Проєктуй dark mode як окремий набір значень тих самих семантичних токенів, а не як інверсію light-теми.

- **Значення:** Ті самі ролі (bg, surface, text, accent…), інші значення; Radix і Material генерують окремі dark-шкали. Ніяких filter: invert()
- **Чому:** Інверсія ламає ієрархію (тіні, фото, бренд-кольори) і дає неправильний контраст; ролі мають залишатися тими ж, змінюються лише конкретні відтінки.
- **Figma:** Semantic-колекція з двома modes: Light і Dark; кожна змінна має alias на свій primitive у кожному mode. Перемикай mode на фреймі (Layer → Appearance → mode) для перевірки всіх екранів.
- **Код:** `:root{--bg:#fcfcfd;--text:#1c1c21;--accent:#2f5bd3;} [data-theme="dark"]{--bg:#111114;--text:#ececf0;--accent:#7c9cff;}`
- **Джерела:** https://help.figma.com/hc/en-us/articles/15343816063383-Modes-for-variables · https://developer.apple.com/design/human-interface-guidelines/dark-mode · https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale

### CO-015 · SHOULD — У темній темі не використовуй чистий #000 як основний фон і роби піднесені поверхні світлішими, а не з тінню.

- **Значення:** Material (M2): surface #121212; підвищення показується світлішим білим оверлеєм (≈5% на 1dp … ≈16% на 24dp). Material 3: surface-container-lowest → low → container → high → highest. Apple HIG: base vs elevated background colors
- **Чому:** На темному фоні тіні майже не видно, тому глибину передають світлішою поверхнею; темно-сірий фон також дозволяє показати тіні й зменшує контраст-«смаження» тексту.
- **Figma:** Dark mode змінні: bg/default = neutral-1 dark, surface/raised = neutral-2, surface/overlay = neutral-3; модалки й поповери беруть світліший крок, ніж сторінка.
- **Код:** `[data-theme=dark]{ --bg:#121212; --surface-1:color-mix(in oklch,#121212,white 5%); --surface-3:color-mix(in oklch,#121212,white 8%); --surface-24:color-mix(in oklch,#121212,white 16%);} .dialog{background:var(--surface-24);}`
- **Джерела:** https://m2.material.io/design/color/dark-theme · https://m3.material.io/styles/color/roles · https://developer.apple.com/design/human-interface-guidelines/dark-mode

### CO-016 · SHOULD — У темній темі використовуй світліші та менш насичені версії акцентних і статусних кольорів.

- **Значення:** Material (M2): у dark theme primary — тон 200 (десатурований), який дає ≥ 4.5:1 на всіх рівнях elevation; насичені кольори — лише точково. В OKLCH: підніми L (≈0.7–0.8) і зменш C
- **Чому:** Яскраві насичені кольори на темному фоні «вібрують» і втомлюють очі, а темні насичені — не проходять контраст.
- **Figma:** У Dark mode alias accent/text → blue/300 (або Radix blueDark/11), а не той самий blue/600, що в Light; перевір плагіном контраст проти найсвітлішої surface.
- **Код:** `:root{--accent-text:oklch(0.52 0.2 262);} [data-theme=dark]{--accent-text:oklch(0.78 0.12 262);}`
- **Джерела:** https://m2.material.io/design/color/dark-theme · https://developer.android.com/design/ui/wear/guides/m2-5/styles/color

### CO-017 · MUST — У темній темі дотримуйся тих самих порогів контрасту і використовуй трохи приглушений білий для тексту.

- **Значення:** Ті самі 4.5:1 / 3:1 / 3:1; Material (M2) радить ≥ 15.8:1 між текстом і базовим фоном, щоб на найсвітлішій elevated-поверхні body text усе ще мав ≥ 4.5:1. Текст ≈ #ececf0 замість #fff на великих блоках
- **Чому:** Темна тема не скасовує вимог WCAG; найчастіша помилка — сірий secondary-текст, який губиться на surface-3.
- **Figma:** Перевіряй контраст у Dark mode окремо, проти найсвітлішої surface (overlay/dialog), а не лише проти bg/default.
- **Код:** `[data-theme=dark]{--bg:#121212;--text:#ececf0;--text-secondary:#a9a9b3;} /* перевір обидва проти --surface-24 */`
- **Джерела:** https://m2.material.io/design/color/dark-theme · https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html

### CO-018 · MUST — Оголошуй підтримувані схеми через color-scheme і поважай prefers-color-scheme, з можливістю ручного перемикання.

- **Значення:** color-scheme: light dark (на :root і/або <meta name="color-scheme" content="light dark">); @media (prefers-color-scheme: dark); light-dark(<light>, <dark>) для пар значень; ручний вибір через [data-theme]
- **Чому:** color-scheme змушує браузер правильно фарбувати скролбари, form controls і канву (без білого спалаху); системна тема — очікувана поведінка для користувача.
- **Figma:** Назви modes так само, як CSS-теми (Light / Dark), щоб експорт Variables → CSS (через плагін або Dev Mode) мапився 1:1.
- **Код:** `:root{color-scheme:light dark; --bg:light-dark(#fcfcfd,#121212); --text:light-dark(#1c1c21,#ececf0);} [data-theme=light]{color-scheme:light;} [data-theme=dark]{color-scheme:dark;}`
- **Джерела:** https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme · https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme · https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/light-dark

### CO-019 · SHOULD — Генеруй палітри та похідні кольори в OKLCH, а не в HSL/hex, щоб однаковий крок мав однакову сприйману світлоту для всіх hue.

- **Значення:** oklch(L C H / a): L 0–1 (перцептивна світлота), C ≈ 0–0.37, H 0–360. Однакове L у різних hue = однакова яскравість (у HSL — ні). P3: базове sRGB-значення + розширене в @media (color-gamut: p3)
- **Чому:** У HSL жовтий і синій з l=50% мають зовсім різну світлоту, тому шкали «пливуть» і контраст непередбачуваний; OKLCH робить ряди 50–950 рівними і контраст — прогнозованим.
- **Figma:** Figma не має нативного OKLCH-пікера — використовуй плагін (напр. «OKLCH Color Picker» / «Supa Palette») для генерації Primitives, потім заносимо hex/значення у Variables.
- **Код:** `:root{--accent:oklch(0.57 0.18 262); --success:oklch(0.57 0.15 150);} /* та сама L → та сама вага */ @media (color-gamut:p3){:root{--accent:oklch(0.57 0.24 262);}}`
- **Джерела:** https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl · https://tailwindcss.com/docs/colors

### CO-020 · SHOULD — Роби hover/pressed/selected стани зсувом на наступний крок шкали (або ΔL в OKLCH), а не довільним новим кольором.

- **Значення:** Radix: bg 3 → hover 4 → active/selected 5; solid 9 → hover 10. OKLCH: hover ≈ ±0.04–0.1 L, через relative color: oklch(from var(--accent) calc(l - 0.08) c h). Hover не мусить сам проходити 3:1, але не може знижувати контраст компонента нижче порогу
- **Чому:** Систематичні зсуви дають передбачувані стани в обох темах; довільні кольори станів — джерело неузгодженості.
- **Figma:** Компоненти з variant property State = Default / Hover / Pressed / Focus / Disabled, кожен стан прив'язаний до своєї semantic-змінної (accent/bg, accent/bg-hover, accent/bg-active).
- **Код:** `.btn{background:var(--accent);} .btn:hover{background:oklch(from var(--accent) calc(l - 0.06) c h);} .btn:active{background:oklch(from var(--accent) calc(l - 0.12) c h);}`
- **Джерела:** https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale · https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl · https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html

### CO-021 · SHOULD — Роби disabled-стан явно впізнаваним, хоча WCAG звільняє його від вимог контрасту.

- **Значення:** WCAG 1.4.3 / 1.4.11: inactive components — виняток. Орієнтир APCA: Lc 30 як абсолютний мінімум для disabled-тексту. Використовуй окремі токени text/disabled, bg/disabled + cursor:not-allowed; не покладайся лише на opacity поверх кольорового фону
- **Чому:** Занадто бліда кнопка нечитабельна, а занадто схожа на активну — вводить в оману; користувач має зрозуміти, що це за контрол і чому він неактивний.
- **Figma:** Variant State=Disabled з semantic-змінними text/disabled і bg/disabled (не просто Layer opacity 40%), щоб у Dark mode він теж коректно виглядав.
- **Код:** `:root{--bg-disabled:#f1f1f3;--text-disabled:#a1a1aa;} .btn:disabled,.btn[aria-disabled=true]{background:var(--bg-disabled);color:var(--text-disabled);cursor:not-allowed;}`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html · https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html · https://git.apcacontrast.com/documentation/APCA_in_a_Nutshell.html

### CO-022 · MUST — Статусні кольори (success, warning, danger, info) використовуй лише для статусів і завжди з іконкою та текстом, з окремими тонами для фону, межі і тексту.

- **Значення:** На кожен статус: bg-subtle (Radix крок 3), border (6–7), solid (9), text (11). Warning: жовтий/помаранчевий solid майже ніколи не дає 4.5:1 з білим текстом → темний текст на жовтому або текст кроку 11 на bg-subtle. Carbon: $support-error, $support-success, $support-warning, $support-info
- **Чому:** Червоний текст на білому чи білий на жовтому часто не проходять контраст, а колір без іконки не читається людьми з CVD (див. 1.4.1).
- **Figma:** Semantic група status/{success,warning,danger,info}/{bg,border,solid,text} у двох modes; компонент Alert/Toast/Badge з обов'язковою іконкою.
- **Код:** `:root{--warning-bg:#fff8e6;--warning-border:#f5c451;--warning-text:#7a4b00;--warning-solid:#f5b100;--on-warning:#1c1c21;} .badge-warning{background:var(--warning-solid);color:var(--on-warning);} /* не білий! */`
- **Джерела:** https://carbondesignsystem.com/elements/color/tokens/ · https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale · https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html

### CO-023 · AVOID — Не використовуй градієнти як декор за замовчуванням; якщо градієнт потрібен — тонкий, з близьких hue, і текст на ньому проходить контраст у найгіршій точці.

- **Значення:** Максимум 2–3 стопи сусідніх hue; інтерполяція in oklch, щоб уникнути «брудної» сірої середини; ніяких фіолетово-синіх hero-градієнтів і градієнтного тексту в body. Контраст тексту міряти в найсвітлішій/найтемнішій точці під текстом
- **Чому:** Фіолетово-синій градієнт на hero/кнопках/тексті — найупізнаваніший маркер AI-згенерованого дизайну; градієнт також робить контраст тексту нерівномірним.
- **Figma:** Gradient fills тримай як окремі Color Styles (Variables поки не зберігають градієнти) з префіксом gradient/ і використовуй лише в позначених місцях (hero, ілюстрації).
- **Код:** `.hero{background:linear-gradient(in oklch 160deg,oklch(0.97 0.02 262),oklch(0.93 0.04 230));} /* уникай: background:linear-gradient(90deg,#8b5cf6,#3b82f6) на всьому підряд */`
- **Джерела:** https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl · https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/linear-gradient · https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html

### CO-024 · MUST — Для графіків бери перевірену colorblind-safe палітру, обмежену кількість категорій і дублюй колір підписами або патернами.

- **Значення:** Categorical: Okabe–Ito (8 кольорів) або IBM Carbon data-viz palette у встановленому порядку; sequential — один hue з рівномірною зміною світлоти (OKLCH L); diverging — два hue з нейтральним центром. Лінії/сегменти ≥ 3:1 до фону (SC 1.4.11); direct labels замість легенди, де можливо
- **Чому:** ~1 з 12 чоловіків і ~1 з 200 жінок мають порушення кольорового зору; пари red/green — найпоширеніша проблема у дашбордах.
- **Figma:** Окрема колекція Variables dataviz/cat-1…cat-8, dataviz/seq-1…seq-9 з modes Light/Dark; перевірка через плагін Color Blind (Protanopia/Deuteranopia/Tritanopia).
- **Код:** `:root{--cat-1:#0072B2;--cat-2:#E69F00;--cat-3:#009E73;--cat-4:#CC79A7; --cat-5:#56B4E9;--cat-6:#D55E00;--cat-7:#F0E442;--cat-8:#000000;} /* Okabe–Ito */`
- **Джерела:** https://jfly.uni-koeln.de/color/ · https://carbondesignsystem.com/data-visualization/color-palettes/ · https://www.colourblindawareness.org/colour-blindness/ · https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html

### CO-025 · MUST — Текст поверх фото чи відео завжди клади на scrim/overlay або підкладку, щоб контраст виконувався в найгіршій точці зображення.

- **Значення:** Затемнюючий градієнт/overlay (напр. rgba(0,0,0,.45–.65) або градієнт знизу) або solid-підкладка під текстом; контраст ≥ 4.5:1 (≥ 3:1 для large text) проти найсвітлішого пікселя під текстом
- **Чому:** Фото змінюються (CMS, responsive crop), і білий текст, що читався на макеті, стає невидимим на світлій ділянці; scrim робить контраст незалежним від зображення.
- **Figma:** Над Image fill додай шар Rectangle з Linear gradient (black 0% → 60%) як компонент «Scrim»; перевір контраст плагіном на найсвітлішій ділянці під текстом.
- **Код:** `.media-card{position:relative;} .media-card::after{content:"";position:absolute;inset:0; background:linear-gradient(to top,rgb(0 0 0/.65),rgb(0 0 0/0) 60%);} .media-card__text{position:relative;z-index:1;color:#fff;}`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html · https://m3.material.io/styles/color/roles

### CO-026 · SHOULD — Не задавай колір тексту через прозорість (alpha) на непередбачуваних фонах; рахуй контраст по фактично скомпонованому кольору.

- **Значення:** Для тексту — opaque токени (Radix кроки 11/12). Alpha-шкали (Radix a1–a12, rgb(0 0 0/.6)) — для overlay, hover-підсвічування, бордерів на кольорових/фото-фонах; контраст alpha-кольору перевіряти після змішування з реальним фоном
- **Чому:** Текст із opacity 60% має різний контраст на кожній поверхні й може провалити 4.5:1 на surface-3 у dark mode, хоча на білому проходив.
- **Figma:** Не став Layer opacity на текстові шари; використовуй змінні text/secondary з фіксованим hex. Alpha-змінні зберігай окремою групою (alpha/…) лише для fills/strokes.
- **Код:** `:root{--text-secondary:#5e5e66; /* а не rgb(0 0 0/.6) */ --hover-overlay:rgb(0 0 0/.05);} .row:hover{background:var(--hover-overlay);}`
- **Джерела:** https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale · https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html

### CO-027 · SHOULD — Перевіряй колір автоматично і на симуляції порушень зору перед здачею макета та коду.

- **Значення:** Figma: плагіни Stark / Contrast / Color Blind; браузер: Chrome DevTools → Rendering → Emulate vision deficiencies (protanopia, deuteranopia, tritanopia, achromatopsia, blurred vision), Lighthouse/axe для contrast; перевірка в обох темах і з forced-colors
- **Чому:** Око дизайнера звикає до палітри; автоматична перевірка ловить провали контрасту, а симуляція — проблеми з розрізненням кольорів.
- **Figma:** Чекліст перед handoff: (1) всі fills/strokes прив'язані до Variables; (2) контраст пар перевірено в Light і Dark mode; (3) екран переглянуто в симуляції Deuteranopia і Grayscale.
- **Код:** `@media (forced-colors:active){ .btn{border:1px solid ButtonText;} /* не губити межі в High Contrast */ }`
- **Джерела:** https://developer.chrome.com/docs/devtools/rendering/emulate-css · https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors · https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
