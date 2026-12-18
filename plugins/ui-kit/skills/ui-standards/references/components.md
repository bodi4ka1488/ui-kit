<!-- Згенеровано scripts/build.mjs з data/*.json. Не редагуйте вручну: змініть JSON і запустіть `node scripts/build.mjs`. -->
# Компоненти й стани (CM)

Розміри, target size, кнопки, форми, radius, elevation, стани. Правил: 30.

Severity: **MUST** — обов'язково; **SHOULD** — за замовчуванням, відхилення лише з причиною; **AVOID** — антипатерн.

### CM-001 · MUST — Робіть кожну інтерактивну ціль (кнопку, іконку, чекбокс, лінк-іконку) не меншою за 24×24 CSS px, а для основних дій і touch-інтерфейсів — 44×44 px.

- **Значення:** мінімум 24×24 CSS px (WCAG 2.5.8, AA); ціль 44×44 px (WCAG 2.5.5, AAA; Apple HIG 44×44 pt); Material/Android — 48×48 dp. Якщо ціль < 24 px — коло Ø24 px навколо її центру не має перетинати інші цілі.
- **Чому:** Маленькі цілі спричиняють промахи у людей з тремором, на тачскрінах і в русі. 24 px — юридичний мінімум AA, 44–48 — комфортний розмір, який задають Apple та Google.
- **Figma:** У Component задайте мінімальну висоту фрейму через Auto Layout (min height 44) або додайте прозорий hit-area шар 44×44 навколо іконки; для icon-button створіть Variant size=sm/md/lg, де найменший не < 24.
- **Код:** `:root{--target-min:24px;--target-comfort:44px} .icon-btn{min-inline-size:var(--target-comfort);min-block-size:var(--target-comfort);display:inline-grid;place-items:center} /* візуально 16px іконка, клікабельна зона 44px */`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html · https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced · https://developer.apple.com/design/tips/ · https://developer.android.com/develop/ui/compose/accessibility/api-defaults

### CM-002 · MUST — Використовуйте фіксовану шкалу висот кнопок (sm 32 / md 40 / lg 48 px) і один розмір у межах однієї групи кнопок.

- **Значення:** IBM Carbon: xs 24, sm 32, md 40, lg 48, xl 64, 2xl 80 px. Практичний дефолт для сайту: 40 px (desktop), 48 px (mobile / hero CTA).
- **Чому:** Довільні висоти (37, 42, 45 px) — типовий AI-slop, що ламає вертикальний ритм. Обмежена шкала дає передбачувану ієрархію та вирівнювання з полями вводу.
- **Figma:** Component «Button» з Variant property size=sm|md|lg; висота задається Auto Layout vertical padding + line-height, а не fixed height, щоб текст не обрізався. Не робіть detach для зміни висоти.
- **Код:** `:root{--control-h-sm:32px;--control-h-md:40px;--control-h-lg:48px} .btn{block-size:var(--control-h-md)} .btn[data-size=sm]{block-size:var(--control-h-sm)} .btn[data-size=lg]{block-size:var(--control-h-lg)}`
- **Джерела:** https://carbondesignsystem.com/components/button/style/ · https://carbondesignsystem.com/components/button/usage/

### CM-003 · SHOULD — Задавайте кнопкам горизонтальний padding не менше 16 px і фіксований gap між іконкою та текстом.

- **Значення:** padding-inline ≥ 16 px (Carbon: 16 px зліва для всіх типів); gap іконка↔текст 8 px; іконка в кнопці 16 px (Carbon standard), 20 px (expressive). Мінімальна ширина кнопки ≈ 2× висоти.
- **Чому:** Тісний padding робить кнопку схожою на тег, а надто широкий — на банер. Сталий padding/gap з токенів дає однакову «вагу» всім кнопкам системи.
- **Figma:** Auto Layout: horizontal padding 16, item spacing 8, hug contents по ширині; іконку робіть Instance swap property, видимість — Boolean property «hasIcon».
- **Код:** `:root{--btn-px:16px;--btn-gap:8px;--icon-sm:16px} .btn{display:inline-flex;align-items:center;gap:var(--btn-gap);padding-inline:var(--btn-px);min-inline-size:calc(var(--control-h-md)*2)} .btn svg{inline-size:var(--icon-sm);block-size:var(--icon-sm)}`
- **Джерела:** https://carbondesignsystem.com/components/button/style/

### CM-004 · MUST — Залишайте лише одну primary-кнопку на екран (або на самостійну секцію/діалог); решта дій — secondary, tertiary чи ghost.

- **Значення:** 1 primary на view; header, modal і side panel рахуються окремо (Carbon). Група кнопок — 2–3 дії, більше → overflow/menu.
- **Чому:** Кілька головних CTA конкурують між собою і роблять наступний крок неочевидним (GOV.UK, Carbon). Чітка ієрархія — головна відмінність від «усе синє й важливе» AI-дизайну.
- **Figma:** Variant property hierarchy=primary|secondary|tertiary|ghost|danger; у рев'ю макета перевіряйте, що на фреймі лише один instance з hierarchy=primary.
- **Код:** `.btn--primary{background:var(--color-action-primary);color:var(--color-on-primary)} .btn--secondary{background:var(--color-surface);border:1px solid var(--color-border-strong)} .btn--ghost{background:transparent;color:var(--color-action-primary)}`
- **Джерела:** https://carbondesignsystem.com/components/button/usage/ · https://design-system.service.gov.uk/components/button/

### CM-005 · SHOULD — Будуйте ієрархію кнопок з фіксованих ролей: primary (головна дія), secondary (парна негативна дія типу «Скасувати»), tertiary/ghost (допоміжні), danger (руйнівні).

- **Значення:** primary → filled; secondary → outlined/tonal; tertiary → outlined або text; ghost → text-only; danger → червоний у варіантах primary/tertiary/ghost. Не ставте дві high-emphasis кнопки в одну групу.
- **Чому:** Коли вага кнопки відповідає важливості дії, користувач сканує інтерфейс без читання. Carbon прямо забороняє дві high-emphasis кнопки поруч.
- **Figma:** Один master Component «Button» з Variants hierarchy × size × state; кольори через Variables (color/action/primary тощо), а не hex у шарах.
- **Код:** `:root{--btn-primary-bg:var(--color-action-primary);--btn-danger-bg:var(--color-danger)} .btn--danger{background:var(--btn-danger-bg);color:var(--color-on-danger)} .btn-group{display:flex;gap:var(--space-2)}`
- **Джерела:** https://carbondesignsystem.com/components/button/usage/

### CM-006 · MUST — Для руйнівних дій (видалення, скасування підписки) використовуйте danger-стиль, точну назву дії і крок підтвердження — не покладайтеся лише на червоний колір.

- **Значення:** Підпис: «Видалити проєкт», а не «Так»/«OK»; підтвердження з danger-кнопкою на фінальному кроці; danger-кнопка не може бути icon-only (Carbon).
- **Чому:** Колір не сприймають люди з дальтонізмом і скрінрідери; текст і контекст мають пояснювати наслідок (GOV.UK). Підтвердження захищає від незворотних помилок.
- **Figma:** Variant hierarchy=danger з усіма state; у прототипі підключіть Overlay з діалогом підтвердження (Interactive components / Prototype → Open overlay).
- **Код:** `.btn--danger{background:var(--color-danger);color:var(--color-on-danger)} .btn--danger:hover{background:var(--color-danger-hover)}`
- **Джерела:** https://design-system.service.gov.uk/components/button/ · https://carbondesignsystem.com/components/button/usage/

### CM-007 · MUST — Пишіть підписи кнопок як дієслово + об'єкт у sentence case («Зберегти зміни», «Додати адресу»), без загальних «OK», «Надіслати», «Клікніть тут».

- **Значення:** Формат: дієслово (+ іменник); 1–3 слова; sentence case; короткі стандартні дії («Скасувати», «Закрити», «Видалити») можна без іменника; не обрізати — переносити на 2 рядок.
- **Чому:** Кнопка має описувати результат натискання (GOV.UK, Carbon). Іменник без дієслова або «OK» змушує читати контекст, щоб зрозуміти, що станеться.
- **Figma:** Text property «label» на Component — щоб змінювати підпис без detach; у Description компонента зафіксуйте правило «verb + noun, sentence case».
- **Код:** `.btn{text-transform:none;white-space:normal;text-align:start} /* не використовуйте text-transform:uppercase як дефолт */`
- **Джерела:** https://carbondesignsystem.com/components/button/usage/ · https://design-system.service.gov.uk/components/button/

### CM-008 · SHOULD — Вирівнюйте кнопки в групі послідовно: однаковий розмір і ширина, фіксоване місце primary — у діалогах і майстрах справа, у вертикальному стеку зверху.

- **Значення:** Carbon: full-page форми — primary зліва; dialogs/wizards — primary справа; вертикальний стек — primary зверху; 2–3 кнопки в групі; gap 8–16 px.
- **Чому:** Стабільне розташування дозволяє користувачу знаходити головну дію без пошуку; хаотичний порядок кнопок між екранами — частий AI-slop.
- **Figma:** Component «Button group» з Auto Layout (direction horizontal/vertical як Variant), item spacing з Variable space/2; primary — останній елемент для варіанта dialog.
- **Код:** `.dialog__actions{display:flex;justify-content:flex-end;gap:var(--space-2)} .stack-actions{display:flex;flex-direction:column;gap:var(--space-2)}`
- **Джерела:** https://carbondesignsystem.com/components/button/usage/

### CM-009 · MUST — Робіть висоту полів вводу (input, select, date picker) рівною висоті кнопок того ж розміру, щоб вони стояли в один рядок без зсувів.

- **Значення:** Carbon text input: sm 32 / md 40 / lg 48 px — та сама шкала, що й у кнопок. Спільний токен --control-h-*.
- **Чому:** Поле і кнопка поруч (пошук, підписка) з різною висотою виглядають зламано. Один набір control-height токенів гарантує вирівнювання.
- **Figma:** Обидва компоненти беруть висоту з однієї Number Variable (control/height/md); Variant size у Input і Button мають ідентичні значення.
- **Код:** `:root{--control-h-md:40px} .input,.select,.btn{block-size:var(--control-h-md)} .input{padding-inline:var(--space-3);border:1px solid var(--color-border-input)}`
- **Джерела:** https://carbondesignsystem.com/components/text-input/style/ · https://carbondesignsystem.com/components/button/style/

### CM-010 · SHOULD — Розміщуйте helper text під полем з малим відступом і пов'язуйте його з полем через aria-describedby.

- **Значення:** label margin-bottom 8 px, helper text margin-top 4 px (Carbon); helper — 1 рядок, вторинний колір тексту з контрастом ≥ 4.5:1.
- **Чому:** Підказка, розміщена поруч із полем, читається в момент введення; програмний зв'язок дає її скрінрідерам. Сталі відступи 8/4 тримають label, поле й підказку однією групою.
- **Figma:** У Text field: Auto Layout vertical з item spacing 8 між label і input та окремим 4 для helper (вкладений Auto Layout); helper — Boolean + Text property.
- **Код:** `.field{display:grid;gap:var(--space-2)} .field__helper{margin-block-start:calc(var(--space-1) - var(--space-2));color:var(--color-text-secondary);font:var(--text-helper)}`
- **Джерела:** https://carbondesignsystem.com/components/text-input/style/

### CM-011 · MUST — Показуйте повідомлення про помилку біля поля (між label/hint і полем або одразу під полем) з червоною рамкою поля та іконкою, і не очищуйте введене значення.

- **Значення:** GOV.UK: помилка після label і hint, над input, червона рамка; NN/g: колір + іконка + легкий фоновий tint; aria-invalid="true" + aria-describedby на текст помилки.
- **Чому:** Помилка біля поля не змушує запам'ятовувати текст під час виправлення; іконка дублює колір для дальтоніків; збережене значення дозволяє виправити без повторного введення.
- **Figma:** Variant state=error у Text field: border color → Variable color/border/danger, показ Error text (Boolean property) з іконкою 16 px.
- **Код:** `.input[aria-invalid=true]{border-color:var(--color-danger);box-shadow:0 0 0 1px var(--color-danger)} .field__error{display:flex;gap:var(--space-1);color:var(--color-text-danger)}`
- **Джерела:** https://design-system.service.gov.uk/components/error-message/ · https://www.nngroup.com/articles/errors-forms-design-guidelines/

### CM-012 · MUST — Формулюйте помилки конкретно: що не так і як виправити, словами з label поля; без «Невірне значення», «Помилка», «Будь ласка».

- **Значення:** Порожнє поле → інструкція («Введіть ім'я»); неправильне → опис («Ім'я має бути до 35 символів»); заборонено: «An error occurred», «This field is required», «invalid», «please», «sorry».
- **Чому:** Загальні повідомлення не допомагають виправити помилку (GOV.UK). Повтор слів з label пов'язує текст з полем і для зору, і для скрінрідера.
- **Figma:** У Text property «errorText» Component Description додайте шаблони повідомлень; не залишайте у макетах lorem/«Error».
- **Код:** `/* контент, не стилі: <p id="email-error" class="field__error">Введіть email у форматі name@example.com</p> */`
- **Джерела:** https://design-system.service.gov.uk/components/error-message/

### CM-013 · SHOULD — Запускайте inline-валідацію після того, як користувач покинув поле (blur), а не під час набору; при submit показуйте error summary зверху з посиланнями на поля.

- **Значення:** Валідація: on blur → після показу помилки можна перевіряти on input, щоб прибрати її; on submit — error summary + фокус на нього; ті самі тексти в summary і біля поля.
- **Чому:** Помилка під час набору карає користувача до того, як він закінчив (NN/g). Summary без помилок біля полів недостатній, а однакові тексти в обох місцях знижують когнітивне навантаження (GOV.UK).
- **Figma:** У прототипі: Interactive component Text field з переходом state=default → focus → error On blur (While hovering/On click як імітація); окремий Component «Error summary».
- **Код:** `.error-summary{border:2px solid var(--color-danger);padding:var(--space-4)} .error-summary:focus{outline:var(--focus-ring)}`
- **Джерела:** https://www.nngroup.com/articles/errors-forms-design-guidelines/ · https://design-system.service.gov.uk/components/error-message/ · https://design-system.service.gov.uk/components/error-summary/

### CM-014 · SHOULD — Позначайте кожне обов'язкове поле (зірочка з поясненням або слово «обов'язково»), а не лише фразою «усі поля обов'язкові» зверху; опційні поля — «(необов'язково)».

- **Значення:** Зірочка * контрастна (не світло-сіра), з легендою «* — обов'язкове поле»; атрибут required/aria-required; альтернатива (GOV.UK): питати лише потрібне і маркувати «(optional)».
- **Чому:** NN/g: користувачі пропускають загальні примітки і змушені вгадувати, що обов'язкове. Явне маркування зменшує помилки на submit.
- **Figma:** Boolean property «required» у Text field, що показує * поруч із label; Boolean «optional» додає суфікс у label.
- **Код:** `.field label[data-required]::after{content:" *";color:var(--color-text-danger)} .field__optional{color:var(--color-text-secondary)}`
- **Джерела:** https://www.nngroup.com/articles/required-fields/

### CM-015 · AVOID — Уникайте disabled-кнопок для «ще не заповненої» форми: залишайте кнопку активною і показуйте помилки при натисканні; якщо disabled неминуча — поясніть причину поруч.

- **Значення:** GOV.UK: disabled — лише якщо дослідження показали користь; disabled-стан не потребує контрасту за WCAG, тому не несіть ним важливу інформацію.
- **Чому:** Disabled-кнопки мають низький контраст і не пояснюють, чого бракує, тож користувач застрягає (GOV.UK).
- **Figma:** Variant state=disabled існує, але в Description компонента позначте «використовувати лише з поясненням»; у макетах форм — state=default + error-сценарій.
- **Код:** `.btn:disabled,.btn[aria-disabled=true]{opacity:1;background:var(--color-disabled-bg);color:var(--color-disabled-fg);cursor:not-allowed}`
- **Джерела:** https://design-system.service.gov.uk/components/button/

### CM-016 · MUST — Проєктуйте для кожного інтерактивного компонента повний набір станів: default, hover, focus-visible, active/pressed, disabled, loading, selected/checked, error.

- **Значення:** Мінімум для кнопки: default, hover, focus-visible, pressed, disabled, loading; для полів: + filled, error, read-only; для toggle/tab/chip: + selected.
- **Чому:** AI-згенерований UI зазвичай має лише default і hover, тому фокус клавіатури, завантаження й помилки виглядають зламано. Повний набір станів — контракт між дизайном і кодом.
- **Figma:** Variant property state=default|hover|focus|pressed|disabled|loading (+ selected як Boolean); Interactive components: While hovering → hover, While pressing → pressed, On click → loading.
- **Код:** `.btn{background:var(--btn-bg)} .btn:hover{--btn-bg:var(--btn-bg-hover)} .btn:active{--btn-bg:var(--btn-bg-pressed)} .btn:focus-visible{outline:var(--focus-ring);outline-offset:2px} .btn[aria-busy=true]{cursor:progress} .chip[aria-pressed=true]{--btn-bg:var(--color-selected)}`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html · https://carbondesignsystem.com/components/button/usage/

### CM-017 · SHOULD — У стані loading кнопка зберігає свою ширину, показує спінер (з текстом або замість нього) і блокує повторне надсилання.

- **Значення:** Ширина фіксується (без стрибка layout); aria-busy="true" + aria-disabled; спінер розміром з іконку (16–20 px); захист від double-submit і на клієнті, і на сервері (GOV.UK).
- **Чому:** Без зворотного зв'язку користувачі натискають повторно й створюють дублікати; зміна ширини кнопки зсуває сусідні елементи.
- **Figma:** Variant state=loading: label прихований через opacity 0 (щоб Auto Layout зберіг ширину) + Spinner instance по центру (Absolute position).
- **Код:** `.btn[aria-busy=true]{position:relative;color:transparent;pointer-events:none} .btn[aria-busy=true]::after{content:"";position:absolute;inset:0;margin:auto;inline-size:var(--icon-sm);block-size:var(--icon-sm);border:2px solid currentColor;border-radius:50%;border-inline-end-color:transparent;color:var(--btn-fg);animation:spin .8s linear infinite}`
- **Джерела:** https://design-system.service.gov.uk/components/button/

### CM-018 · SHOULD — Обирайте індикатор завантаження за тривалістю: < 1 с — нічого; до 10 с — skeleton (для сторінок/блоків) або spinner (2–10 с, для дрібних дій); > 10 с — progress bar з оцінкою часу.

- **Значення:** NN/g: < 1 s індикатор не потрібен; spinner — 2–10 s; skeleton — < 10 s, бажано для full-page; > 10 s — progress bar з явною оцінкою тривалості. Skeleton має повторювати реальний layout (не лише header/footer).
- **Чому:** Індикатор на миттєвих діях додає мерехтіння, а відсутність прогресу на довгих — паніку. Skeleton, що повторює форму контенту, зменшує відчуття очікування.
- **Figma:** Для кожного екрану-шаблону робіть Variant content=loaded|loading|empty|error; Skeleton — окремий Component з прямокутниками тих самих розмірів і радіусів, що й реальні блоки.
- **Код:** `.skeleton{background:var(--color-skeleton);border-radius:var(--radius-sm)} @media (prefers-reduced-motion:no-preference){.skeleton{animation:pulse 1.5s ease-in-out infinite}}`
- **Джерела:** https://www.nngroup.com/articles/skeleton-screens/ · https://www.nngroup.com/articles/response-times-3-important-limits/

### CM-019 · MUST — Проєктуйте empty state для кожного списку/таблиці/дашборду: пояснення статусу, що тут з'явиться, і пряма дія (CTA), щоб це заповнити.

- **Значення:** Структура: заголовок-статус («Ще немає проєктів») + 1 речення пояснення + 1 primary або secondary CTA («Створити проєкт»); не показувати «Немає даних», поки йде завантаження.
- **Чому:** Порожній контейнер не дає зрозуміти, чи щось зламалось, вантажиться чи просто порожньо (NN/g). Empty state — момент навчити функції і повести до ключової дії.
- **Figma:** Component «Empty state» з Text properties title/description, Instance swap для ілюстрації/іконки та Boolean для CTA; використовуйте як Variant content=empty у шаблонах.
- **Код:** `.empty{display:grid;justify-items:center;gap:var(--space-3);padding-block:var(--space-8);text-align:center;color:var(--color-text-secondary)}`
- **Джерела:** https://www.nngroup.com/articles/empty-state-interface-design/

### CM-020 · SHOULD — Використовуйте toast лише для коротких некритичних підтверджень; помилки, що вимагають дії, показуйте inline і не ховайте за автозакриттям.

- **Значення:** Toast: 1 рядок, автозакриття не раніше ніж через 5 s (Carbon), завжди з кнопкою закриття; toast з дією — не зникає сам; role="status"/aria-live="polite" (WCAG 4.1.3); не ставити лінки в автозникаючі toast.
- **Чому:** Toast зникає раніше, ніж повільні читачі встигнуть його прочитати, і перекриває контент (Carbon). Критичні повідомлення мають залишатися, доки користувач не відреагує.
- **Figma:** Component «Toast» з Variants kind=success|info|warning|error і Boolean «action»; у прототипі — After delay 5000 ms → Close overlay лише для варіантів без action.
- **Код:** `.toast{position:fixed;inset-block-end:var(--space-4);inset-inline-end:var(--space-4);box-shadow:var(--shadow-overlay);border-radius:var(--radius-md)} /* <div role="status" aria-live="polite">Зміни збережено</div> */`
- **Джерела:** https://carbondesignsystem.com/components/notification/usage/ · https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html

### CM-021 · SHOULD — Відкривайте modal лише для критичних попереджень, обов'язкового вводу для продовження або коротких покрокових задач; не використовуйте його для промо, розсилок і помилок форми.

- **Значення:** Дозволено: підтвердження незворотної дії, логін для продовження, wizard. Заборонено: newsletter popup, нерелевантний контент, checkout-переривання, помилки полів, modal у modal.
- **Чому:** Modal блокує основний контент і додає крок закриття; часті некритичні модалки привчають ігнорувати й важливі (NN/g).
- **Figma:** Component «Dialog» з Variants size=sm|md|lg; у прототипі — Open overlay з Close when clicking outside лише для нерізких дій; без вкладених overlays.
- **Код:** `dialog{max-inline-size:min(560px,100% - 2*var(--space-4));border-radius:var(--radius-lg);box-shadow:var(--shadow-overlay)} dialog::backdrop{background:var(--color-scrim)}`
- **Джерела:** https://www.nngroup.com/articles/modal-nonmodal-dialog/

### CM-022 · MUST — Використовуйте обмежену шкалу радіусів (одна «родина») і прив'язуйте радіус до розміру компонента, а не обирайте його довільно.

- **Значення:** Material 3 токени: none 0, extra-small 4, small 8, medium 12, large 16, extra-large 28 px, full (pill). Типово: chip/tag 4–8, button/input 8, card 12–16, dialog 16–28. Не змішуйте 6/10/14 px поза шкалою.
- **Чому:** Різні радіуси на сусідніх елементах (кнопка 6, картка 20, поле 3) — характерна ознака згенерованого дизайну; єдина шкала дає впізнаваний «характер» форми.
- **Figma:** Number Variables radius/none…radius/full; у компонентах corner radius прив'язаний до Variable, а не введений числом.
- **Код:** `:root{--radius-none:0;--radius-xs:4px;--radius-sm:8px;--radius-md:12px;--radius-lg:16px;--radius-xl:28px;--radius-full:9999px} .btn,.input{border-radius:var(--radius-sm)} .card{border-radius:var(--radius-lg)}`
- **Джерела:** https://raw.githubusercontent.com/material-components/material-web/main/tokens/versions/v0_192/_md-sys-shape.scss · https://developer.android.com/reference/kotlin/androidx/compose/material3/ShapeDefaults

### CM-023 · SHOULD — Для вкладених заокруглених елементів рахуйте внутрішній радіус як зовнішній мінус відступ (і товщина рамки), щоб кути були концентричними.

- **Значення:** inner = outer − padding − border-width; не менше 0. Приклад: картка 16 px з padding 8 → вкладене зображення 8 px. Якщо padding ≥ outer, внутрішній радіус ставте з шкали (напр. 4) — не однаковий із зовнішнім.
- **Чому:** Однакові радіуси на вкладених поверхнях дають візуально «товщий» кут і виглядають від'єднаними; концентричні кути сприймаються як акуратні.
- **Figma:** Внутрішньому шару задайте corner radius через Variable/expression (outer − padding) або окремий токен; перевіряйте zoom 400% на кутах.
- **Код:** `.card{--card-r:var(--radius-lg);--card-p:var(--space-2);border-radius:var(--card-r);padding:var(--card-p)} .card>img{border-radius:max(0px,calc(var(--card-r) - var(--card-p)))}`
- **Джерела:** https://cloudfour.com/thinks/the-math-behind-nesting-rounded-corners/ · https://frontendmasters.com/blog/the-classic-border-radius-advice-plus-an-unusual-trick/

### CM-024 · SHOULD — Обмежте elevation кількома рівнями з чіткими ролями: flat/sunken для фону, raised для карток, overlay для меню, popover, діалогів.

- **Значення:** Atlassian: sunken, default, raised, overlay (+ overflow shadow для скролу). Material 3: 6 рівнів 0/1/3/6/8/12 dp. Для сайту достатньо 3–4 токенів shadow-sm/md/lg/overlay.
- **Чому:** Коли кожен елемент має власну тінь, зникає ієрархія глибини. Фіксовані рівні пояснюють, що над чим лежить.
- **Figma:** Effect styles (або Variables для shadow) elevation/raised, elevation/overlay; компонентам призначаються стилі, а не ручні drop shadow.
- **Код:** `:root{--shadow-raised:0 1px 2px hsl(220 30% 20% / .12),0 1px 3px hsl(220 30% 20% / .08);--shadow-overlay:0 4px 8px hsl(220 30% 20% / .12),0 12px 24px hsl(220 30% 20% / .12)} .card--raised{box-shadow:var(--shadow-raised)} .menu,.popover{box-shadow:var(--shadow-overlay)}`
- **Джерела:** https://atlassian.design/foundations/elevation · https://raw.githubusercontent.com/material-components/material-web/main/tokens/versions/v0_192/_md-sys-elevation.scss

### CM-025 · SHOULD — Будуйте тіні з кількох шарів з єдиним джерелом світла і тонованим (не чистим чорним) кольором; вищий рівень — більше зміщення і blur, нижча непрозорість.

- **Значення:** Одне джерело світла (зверху/трохи зліва), стале співвідношення y/x; 2–4 шари з подвоєнням offset/blur (1→2→4→8 px); колір — hsl відтінку фону зі зниженою lightness, а не rgba(0,0,0,.5).
- **Чому:** Одна розмита чорна тінь виглядає брудною і «плаває»; шарові тіні з відтінком фону виглядають природно (Josh Comeau).
- **Figma:** Effect style з кількома Drop shadow шарами; колір тіні — Variable shadow/color, що змінюється між light/dark Modes.
- **Код:** `:root{--shadow-color:220 40% 30%} .card{box-shadow:0 1px 1px hsl(var(--shadow-color) / .08),0 2px 2px hsl(var(--shadow-color) / .08),0 4px 4px hsl(var(--shadow-color) / .08),0 8px 8px hsl(var(--shadow-color) / .08)}`
- **Джерела:** https://www.joshwcomeau.com/css/designing-shadows/

### CM-026 · SHOULD — Для групування контенту використовуйте border або whitespace, а тінь — лише для елементів, що реально піднімаються над поверхнею (draggable, overlay).

- **Значення:** Flat card = border 1 px + фон surface; raised тільки для переміщуваних карток або однієї фокусної точки; у dark mode глибину показуйте світлішою поверхнею, а не тінню.
- **Чому:** Atlassian радить border/whitespace замість raised для групування; тіні погано видно в dark mode. «Тінь на всьому» — класичний AI-slop.
- **Figma:** Variant elevation=flat|raised у Card; flat використовує stroke Variable color/border/subtle, raised — Effect style; surface кольори з Modes light/dark.
- **Код:** `.card{background:var(--color-surface);border:1px solid var(--color-border-subtle);box-shadow:none} @media (prefers-color-scheme:dark){.card--raised{background:var(--color-surface-raised)}}`
- **Джерела:** https://atlassian.design/foundations/elevation

### CM-027 · AVOID — Не вкладайте картку в картку і не загортайте в картки однорідні списки, результати пошуку чи порівняння — використовуйте list/table/grid.

- **Значення:** Картки — для різнорідного контенту і перегляду (browsing); вся картка клікабельна, вторинні дії відокремлені; однакова ширина, висота за контентом. Всередині картки групуйте divider-ом або відступом, не другою карткою.
- **Чому:** Картки займають більше місця і ускладнюють сканування й порівняння (NN/g); подвійні рамки/тіні створюють візуальний шум без нової ієрархії.
- **Figma:** Component «Card» з slot-структурою (media, header, body, actions через Instance swap); вкладені секції — Auto Layout з divider, не інший Card instance.
- **Код:** `.card .card{border:0;box-shadow:none;padding:0} /* аварійний reset; краще не вкладати */ .card__section+.card__section{border-block-start:1px solid var(--color-border-subtle)}`
- **Джерела:** https://www.nngroup.com/articles/cards-component/ · https://atlassian.design/foundations/elevation

### CM-028 · SHOULD — Використовуйте іконки зі шкали 16/20/24 px, узгоджені з розміром тексту поряд, і центруйте їх оптично відносно рядка тексту.

- **Значення:** 16 px — біля тексту 14–16 px і в кнопках (Carbon standard); 20 px — expressive/великі кнопки; 24 px — навігація, самостійні icon-button. Один набір іконок і одна товщина stroke; колір через currentColor.
- **Чому:** Іконки різних розмірів і стилів (суміш наборів) одразу видають згенерований дизайн; іконка, вирівняна по baseline замість центру рядка, виглядає зміщеною.
- **Figma:** Компоненти іконок у фреймах 16/20/24 з однаковим padding (live area); у кнопках — Instance swap property; Auto Layout align center забезпечує вертикальне центрування.
- **Код:** `:root{--icon-sm:16px;--icon-md:20px;--icon-lg:24px} .icon{inline-size:var(--icon-sm);block-size:var(--icon-sm);flex:none;fill:currentColor} .inline-icon{display:inline-flex;align-items:center;gap:var(--space-1)}`
- **Джерела:** https://carbondesignsystem.com/components/button/style/ · https://carbondesignsystem.com/elements/icons/usage/

### CM-029 · SHOULD — У таблицях вирівнюйте числа (і їхні заголовки) праворуч з tabular-nums, текст — ліворуч; ніколи не центруйте дані.

- **Значення:** Числа/суми → right + font-variant-numeric: tabular-nums (або по десятковій крапці при різній точності); текст → left; заголовок колонки повторює вирівнювання даних.
- **Чому:** Вирівнювання праворуч з моноширинними цифрами дозволяє порівнювати порядки величин одним поглядом; центр ламає сканування колонки.
- **Figma:** Component «Table cell» з Variant type=text|numeric, де numeric має text align right і OpenType feature Tabular figures; header cell має той самий Variant.
- **Код:** `td.num,th.num{text-align:end;font-variant-numeric:tabular-nums} td,th{text-align:start}`
- **Джерела:** https://eui.elastic.co/docs/components/tables/layout-guidelines/ · https://alistapart.com/article/web-typography-tables/ · https://spectrum.adobe.com/page/table

### CM-030 · SHOULD — Обмежуйте основну навігацію кількома пунктами одного рівня (bottom nav — 3–5) і завжди показуйте активний пункт не лише кольором.

- **Значення:** Mobile bottom navigation: 3–5 пунктів (Android/Material); більше → меню/drawer; активний стан = колір + індикатор (підкреслення/pill/жирність) + aria-current="page".
- **Чому:** Забагато пунктів розмиває пріоритети і не вміщується на мобільному; активний стан лише кольором не бачать дальтоніки (WCAG 1.4.1).
- **Figma:** Component «Nav item» з Variant state=default|hover|active|focus; активний варіант має окремий indicator-шар; Nav bar — Auto Layout з 3–5 instances.
- **Код:** `.nav a[aria-current=page]{color:var(--color-text-primary);font-weight:600;box-shadow:inset 0 -2px 0 var(--color-action-primary)}`
- **Джерела:** https://developer.android.com/develop/ui/compose/components/navigation-bar · https://developer.android.com/design/ui/mobile/guides/layout-and-content/layout-and-nav-patterns · https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
