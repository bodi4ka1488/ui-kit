<!-- Згенеровано scripts/build.mjs з data/*.json. Не редагуйте вручну: змініть JSON і запустіть `node scripts/build.mjs`. -->
# Доступність (AC)

Семантика, фокус, клавіатура, alt, reflow, zoom. Правил: 17.

Severity: **MUST** — обов'язково; **SHOULD** — за замовчуванням, відхилення лише з причиною; **AVOID** — антипатерн.

### AC-001 · MUST — Спершу використовуй семантичний нативний HTML (button, a, input, select, dialog, details, nav), а ARIA — лише там, де нативного елемента немає.

- **Значення:** <button> для дій, <a href> для навігації; 0 клікабельних <div>/<span>. APG: «No ARIA is better than bad ARIA»; role не додає keyboard behavior.
- **Чому:** APG: ролі ARIA «не змушують браузер надавати keyboard behaviors чи стилі» — role є обіцянкою, яку треба виконати вручну; некоректна ARIA спотворює інтерфейс для assistive technologies.
- **Figma:** Називай шари та компоненти за семантикою (Button, Link, Nav, Dialog), а не «Frame 123»; в анотаціях вказуй HTML-елемент для кожного інтерактивного компонента (напр. плагін a11y annotation kit).
- **Код:** `<!-- так --> <button type="button" class="btn">Зберегти</button> <!-- ні --> <div class="btn" onclick="save()">Зберегти</div>`
- **Джерела:** https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/ · https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html

### AC-002 · MUST — Розмічай сторінку landmarks: header, nav, main (рівно один), aside, footer; кілька nav — з різними aria-label.

- **Значення:** 1 × <main> на сторінку; <nav aria-label="Основна">, <nav aria-label="Хлібні крихти">; WCAG 1.3.1 Info and Relationships (A).
- **Чому:** Landmarks дозволяють користувачам screen reader перестрибувати між регіонами сторінки; структура, видима очима, має бути доступна програмно (1.3.1).
- **Figma:** Анотуй регіони макету кольоровими рамками-landmarks (header/nav/main/footer) у handoff-шарі.
- **Код:** `<body><header>…<nav aria-label="Основна">…</nav></header> <main id="main">…</main> <footer>…</footer></body>`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html · https://www.a11yproject.com/checklist/

### AC-003 · MUST — Будуй ієрархію заголовків логічно: один h1 на сторінку, без пропуску рівнів (h2 → h4), і обирай рівень за структурою, а не за розміром шрифту.

- **Значення:** 1 × h1; рівні послідовні h1→h2→h3; візуальний розмір задається класом (.text-title-lg), а не тегом. A11y Project checklist: «Use only one h1 element per page or view», «Heading elements should be written in a logical sequence», «Don't skip heading levels».
- **Чому:** Користувачі screen reader навігують по заголовках як по змісту; пропущені рівні або заголовки «для стилю» ламають цю мапу (1.3.1).
- **Figma:** Text styles називай окремо від рівня (Display/Title/Body), а рівень h1–h6 вказуй анотацією на кожному заголовку.
- **Код:** `<h1 class="t-display">Тарифи</h1> <h2 class="t-title">Для команд</h2> <h3 class="t-title-sm">Що входить</h3>`
- **Джерела:** https://www.a11yproject.com/checklist/ · https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html

### AC-004 · MUST — Додавай skip link «Перейти до змісту» першим фокусованим елементом сторінки, видимим при фокусі.

- **Значення:** <a href="#main" class="skip-link"> — перший у DOM; видимий на :focus; WCAG 2.4.1 Bypass Blocks (A).
- **Чому:** Без нього клавіатурним користувачам доводиться проходити Tab-ом усю навігацію на кожній сторінці.
- **Figma:** Додай у шаблон сторінки variant header зі станом «skip link focused» і номер 1 в focus order annotation.
- **Код:** `.skip-link{position:absolute;left:var(--space-4);top:-100%} .skip-link:focus{top:var(--space-4)} <a class="skip-link" href="#main">Перейти до змісту</a>`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html · https://www.a11yproject.com/checklist/

### AC-005 · MUST — Роби видимий focus indicator для кожного інтерактивного елемента через :focus-visible: товщина ≥ 2px і контраст ≥ 3:1 між станом із фокусом і без.

- **Значення:** outline: 2px solid var(--focus-ring); outline-offset: 2px. WCAG 2.4.7 Focus Visible (AA); 2.4.13 Focus Appearance (AAA): площа ≥ периметр 2 CSS px навколо компонента + контраст ≥ 3:1 між focused/unfocused пікселями; 1.4.11 Non-text Contrast (AA) ≥ 3:1 до суміжних кольорів.
- **Чому:** Клавіатурні користувачі мають завжди бачити, де вони; кільце 2px з контрастом 3:1 читається і на світлому, і на темному фоні.
- **Figma:** Створи для кожного інтерактивного компонента variant State=Focus з однаковим focus ring (окремий effect/stroke style «focus/ring»), перевір контраст 3:1 контраст-плагіном.
- **Код:** `:root{--focus-ring:#1a5fff} :focus-visible{outline:2px solid var(--focus-ring);outline-offset:2px} /* для темних фонів — подвійне кільце */ .on-dark :focus-visible{outline-color:#fff;box-shadow:0 0 0 4px #000}`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html · https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html · https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html · https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible

### AC-006 · AVOID — Ніколи не прибирай outline (outline: none / 0) без рівноцінної видимої заміни.

- **Значення:** Дозволено: :focus:not(:focus-visible){outline:none} разом із :focus-visible-стилем. Заборонено: *:focus{outline:none} без заміни; box-shadow-заміна теж має давати ≥ 3:1. У Windows High Contrast box-shadow не видно — залишай outline: 2px solid transparent.
- **Чому:** Глобальний reset outline — одна з найчастіших причин провалу 2.4.7; :focus-visible дає змогу не показувати кільце при кліку мишею, зберігаючи його для клавіатури.
- **Figma:** У дизайн-рев'ю відхиляй компоненти без Focus variant; фіксуй правило в описі бібліотеки компонентів.
- **Код:** `button:focus:not(:focus-visible){outline:none} button:focus-visible{outline:2px solid var(--focus-ring);outline-offset:2px} .custom-ring:focus-visible{outline:2px solid transparent;box-shadow:0 0 0 3px var(--focus-ring)}`
- **Джерела:** https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible · https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html

### AC-007 · MUST — Не дозволяй sticky header/footer, cookie-банерам чи чатам повністю перекривати елемент у фокусі.

- **Значення:** WCAG 2.4.11 Focus Not Obscured (Minimum) (AA): компонент у фокусі не повністю схований author-created content. Техніка C43: scroll-padding-top ≥ висота sticky header.
- **Чому:** Якщо фокус потрапляє під sticky-шар, клавіатурний користувач не бачить, де він; F110 прямо описує sticky header/footer, що ховає фокус, як провал.
- **Figma:** Познач sticky-шари анотацією з їхньою висотою (напр. header 64px), щоб розробник задав scroll-padding; не проектуй постійні overlay-банери поверх контенту без кнопки закриття.
- **Код:** `:root{--header-h:64px} html{scroll-padding-top:calc(var(--header-h) + 16px);scroll-padding-bottom:80px}`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html

### AC-008 · MUST — Забезпечуй повну керованість з клавіатури: усі дії доступні через Tab/Shift+Tab/Enter/Space/Esc/стрілки, порядок фокусу відповідає візуальному та DOM-порядку, без keyboard trap.

- **Значення:** WCAG 2.1.1 Keyboard (A), 2.1.2 No Keyboard Trap (A), 2.4.3 Focus Order (A). tabindex лише 0 або -1; tabindex > 0 заборонено; не змінюй візуальний порядок через order/flex-direction:row-reverse без зміни DOM.
- **Чому:** Частина людей не користується мишею (моторні порушення, screen reader, power users); позитивний tabindex і CSS-перестановки ламають логічний порядок.
- **Figma:** Додавай focus order annotation (нумеровані маркери 1…n) на кожен екран і перевіряй, що порядок іде зліва направо, згори вниз відповідно до шарів.
- **Код:** `<!-- так --> <div role="tablist">…</div> <!-- з roving tabindex 0/-1 і стрілками --> <!-- ні --> <input tabindex="3"> .grid{display:grid} /* не міняй order для інтерактивних елементів */`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html · https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html · https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html

### AC-009 · MUST — Реалізуй модальні діалоги через <dialog> + showModal(): фокус переходить усередину, Esc закриває, решта сторінки inert, після закриття фокус повертається на елемент-тригер.

- **Значення:** showModal() → implicit aria-modal="true", решта сторінки inert, Esc закриває; autofocus на першому логічному елементі (часто — кнопка закриття); явна кнопка Close; без tabindex на <dialog>; aria-labelledby на заголовок; focus return → trigger.
- **Чому:** MDN: модальний діалог має робити решту сторінки inert, а Esc — закривати лише останній відкритий діалог; без повернення фокусу користувач губиться на початку сторінки (APG dialog pattern).
- **Figma:** Познач в анотації діалогу: initial focus (елемент), close methods (Esc, кнопка, backdrop), focus return target; додай Close-кнопку у кожен варіант модалки.
- **Код:** `<dialog id="d" aria-labelledby="d-title"><h2 id="d-title">Видалити?</h2><button autofocus>Скасувати</button></dialog> const t=document.activeElement; d.showModal(); d.addEventListener('close',()=>t.focus(),{once:true}); dialog::backdrop{background:rgb(0 0 0/.5)}`
- **Джерела:** https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog · https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inert · https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/

### AC-010 · MUST — Давай кожному зображенню доречний alt: інформативне — стисло передає зміст, функціональне (в посиланні/кнопці) — описує дію, декоративне — alt="".

- **Значення:** WCAG 1.1.1 Non-text Content (A). alt без «зображення/фото…»; декоративні SVG — aria-hidden="true"; складні графіки — короткий alt + текстовий опис/таблиця поруч; CSS background — лише для декору.
- **Чому:** Screen reader читає alt замість картинки; відсутній alt змушує читати ім'я файлу, а надмірний опис декору засмічує вивід.
- **Figma:** Для кожного image-шару в handoff додавай анотацію «alt: …» або «decorative»; іконки-декор позначай як decorative.
- **Код:** `<img src="team.jpg" alt="Команда з п'яти людей на робочій зустрічі"> <img src="divider.svg" alt=""> <a href="/"><img src="logo.svg" alt="Acme — на головну"></a>`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html · https://www.a11yproject.com/checklist/

### AC-011 · MUST — Давай кожній icon-only кнопці/посиланню доступне ім'я (aria-label або visually-hidden текст), а саму іконку ховай від assistive tech.

- **Значення:** <button aria-label="Закрити"><svg aria-hidden="true" focusable="false">…</svg></button>; WCAG 4.1.2 Name, Role, Value (A); 2.5.3 Label in Name (A) — якщо є видимий текст, accessible name має його містити. Tooltip ≠ accessible name.
- **Чому:** Без імені screen reader оголошує лише «кнопка», і користувач не знає, що вона робить; title/tooltip ненадійні як єдине джерело імені.
- **Figma:** Для кожного IconButton у компоненті додай property «aria-label» (text) і виводь його в анотації handoff.
- **Код:** `.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0} <button><svg aria-hidden="true">…</svg><span class="sr-only">Пошук</span></button>`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html · https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html

### AC-012 · MUST — Давай кожному полю форми видимий <label>, програмно пов'язаний з input; placeholder не замінює label.

- **Значення:** <label for="email">; required позначай текстом/символом з поясненням; формат-підказки через aria-describedby; autocomplete-атрибути для персональних даних. WCAG 3.3.2 Labels or Instructions (A), 1.3.1 (A).
- **Чому:** Placeholder зникає під час введення, має низький контраст і не завжди оголошується; пов'язаний label також збільшує зону кліку.
- **Figma:** Компонент Text field завжди має шар Label над полем (не лише placeholder); підказку і required-маркер роби окремими text layers.
- **Код:** `<label for="email">Email <span aria-hidden="true">*</span></label> <input id="email" type="email" autocomplete="email" required aria-describedby="email-hint"> <p id="email-hint">Надішлемо підтвердження</p>`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html · https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html

### AC-013 · MUST — Показуй помилки форм текстом поруч із полем, пов'язуй їх через aria-describedby + aria-invalid і оголошуй/фокусуй при сабміті.

- **Значення:** WCAG 3.3.1 Error Identification (A): поле з помилкою ідентифіковано і помилка описана текстом; 3.3.3 Error Suggestion (AA): пропонуй виправлення. Після submit — фокус на перше поле з помилкою або на error summary (role="alert" / aria-live).
- **Чому:** Червона рамка без тексту не сприймається людьми з дальтонізмом і не оголошується screen reader; текст «Невірний формат» без підказки не допомагає виправити.
- **Figma:** Проектуй State=Error для кожного поля: іконка + текст помилки + колір рамки; окремо — error summary вгорі форми; текст помилки пиши конкретно (що і як виправити).
- **Код:** `<input id="phone" aria-invalid="true" aria-describedby="phone-err"> <p id="phone-err" class="field-error">Введіть номер у форматі +380XXXXXXXXX</p> <div role="alert">2 помилки у формі</div>`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html · https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html

### AC-014 · MUST — Пиши текст посилань так, щоб він був зрозумілий сам по собі, без «тут», «детальніше», «click here»; посилання веде, кнопка діє.

- **Значення:** WCAG 2.4.4 Link Purpose (In Context) (A). «Детальніше про тарифи» замість «Детальніше»; однакові тексти → однакові цілі; посилання, що відкривають нову вкладку або файл, повідомляють про це (напр. «(PDF, 2 MB)»).
- **Чому:** Користувачі screen reader часто переглядають список усіх посилань поза контекстом — десять «Детальніше» нічого не означають.
- **Figma:** У картках з CTA пиши конкретні лейбли в самому макеті; якщо візуально потрібен короткий текст — анотуй повне accessible name.
- **Код:** `<a href="/pricing">Детальніше <span class="sr-only">про тарифи</span></a> <a href="/report.pdf">Річний звіт (PDF, 2 MB)</a>`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html · https://www.a11yproject.com/checklist/

### AC-015 · MUST — Забезпечуй reflow на ширині 320 CSS px без горизонтального скролу та збільшення тексту до 200% без втрати контенту; ніколи не блокуй zoom.

- **Значення:** WCAG 1.4.10 Reflow (AA): 320 CSS px ширина (= 1280px при 400% zoom), 256 CSS px висота для горизонтального контенту; винятки — таблиці, мапи, складні графіки. WCAG 1.4.4 Resize Text (AA): 200%. Типографіка в rem; заборонено maximum-scale=1 / user-scalable=no.
- **Чому:** Люди зі слабким зором збільшують масштаб; фіксовані px-контейнери і заблокований zoom роблять сайт непридатним для них.
- **Figma:** Додавай frame 320px до набору breakpoints і перевіряй, що Auto layout переносить контент (Wrap, Fill container) без обрізання; не фіксуй висоту текстових контейнерів.
- **Код:** `<meta name="viewport" content="width=device-width, initial-scale=1"> html{font-size:100%} body{font-size:1rem} .container{max-width:72rem;padding-inline:clamp(1rem,4vw,2rem)} .card{min-height:auto} /* не height:200px для тексту */`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/reflow.html · https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html

### AC-016 · MUST — Вказуй мову документа атрибутом lang на <html> і lang на фрагментах іншою мовою.

- **Значення:** <html lang="uk">; <span lang="en">design tokens</span>. WCAG 3.1.1 Language of Page (A), 3.1.2 Language of Parts (AA).
- **Чому:** Screen reader обирає вимову і голос за lang; без нього український текст читається англійським синтезатором. Також впливає на переноси (hyphens) і пошук.
- **Figma:** В анотації шаблону сторінки вказуй мову(и) сторінки; для багатомовних блоків — позначку lang на шарі.
- **Код:** `<html lang="uk"> p{hyphens:auto} /* працює лише з коректним lang */`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html · https://www.a11yproject.com/checklist/

### AC-017 · MUST — Не роби функціональність доступною лише через hover: будь-який hover-контент має з'являтися і на focus, бути dismissible (Esc), hoverable і persistent.

- **Значення:** WCAG 1.4.13 Content on Hover or Focus (AA): dismissible (Esc без зміни фокусу), hoverable (курсор можна перевести на tooltip), persistent (не зникає сам). Меню відкриваються по click/Enter, не лише :hover; приховані дії в картках видимі на :focus-within.
- **Чому:** На touch-пристроях hover немає, клавіатурні користувачі його не викликають, а tooltip, що зникає при спробі навести на нього, неможливо прочитати при збільшенні.
- **Figma:** Для кожного Hover-стану проектуй еквівалентний Focus-стан; дії, видимі лише на hover, на mobile-варіанті показуй завжди.
- **Код:** `.card .actions{opacity:0} .card:hover .actions,.card:focus-within .actions{opacity:1} @media (hover:none){.card .actions{opacity:1}}`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html · https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html
