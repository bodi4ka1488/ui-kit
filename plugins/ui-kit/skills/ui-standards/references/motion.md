<!-- Згенеровано scripts/build.mjs з data/*.json. Не редагуйте вручну: змініть JSON і запустіть `node scripts/build.mjs`. -->
# Motion (MO)

Тривалості, easing, reduced motion, що анімувати. Правил: 13.

Severity: **MUST** — обов'язково; **SHOULD** — за замовчуванням, відхилення лише з причиною; **AVOID** — антипатерн.

### MO-001 · MUST — Задавай тривалість анімації за розміром і дистанцією руху: мікровзаємодії 100–150ms, середні зміни 200–300ms, великі переходи до 400ms, UI-анімації довші за 500ms не використовуй.

- **Значення:** NN/g: 100–500ms загалом; ~100ms для checkbox/toggle; 200–300ms для modal; 400ms — лише великі рухи на великих екранах. M3 tokens: short1–4 = 50/100/150/200ms, medium1–4 = 250/300/350/400ms, long1–4 = 450–600ms, extra-long1–4 = 700–1000ms. Carbon: fast-01 70ms, fast-02 110ms, moderate-01 150ms, moderate-02 240ms, slow-01 400ms, slow-02 700ms (лише background dimming).
- **Чому:** За NN/g, від 500ms анімація «відчувається як гальмо» для користувача, а надто довгі анімації трапляються значно частіше, ніж надто короткі. Більша дистанція/масштаб потребує трохи більшого часу, щоб рух виглядав природно.
- **Figma:** У Prototype → Animation (Smart Animate / Move in / Dissolve) задавай duration лише зі шкали токенів (100/150/200/300/400ms); зафіксуй шкалу як Variables (number) «motion/duration/*» і підписуй її в анотаціях до handoff.
- **Код:** `:root{--dur-xs:100ms;--dur-sm:150ms;--dur-md:250ms;--dur-lg:400ms} .toggle{transition:transform var(--dur-xs) var(--ease-standard)} .modal{transition:opacity var(--dur-md) var(--ease-enter),transform var(--dur-md) var(--ease-enter)}`
- **Джерела:** https://www.nngroup.com/articles/animation-duration/ · https://m3.material.io/styles/motion/easing-and-duration/tokens-specs · https://raw.githubusercontent.com/material-components/material-web/main/tokens/versions/v0_192/_md-sys-motion.scss · https://carbondesignsystem.com/elements/motion/overview/

### MO-002 · SHOULD — Роби вихід (exit/dismiss) елемента коротшим за його появу (enter).

- **Значення:** Exit коротший за enter (за прикладом NN/g ≈ 67–83%): напр. popup 300ms появи → 200–250ms зникнення (приклад NN/g); у токенах — на 1 крок коротше (enter medium2 300ms → exit short4 200ms / medium1 250ms).
- **Чому:** Поява має дати час зорієнтуватися, а при закритті користувач уже знає, що відбувається, і чекає на наступну дію. NN/g прямо рекомендує трохи довшу тривалість для елементів, що з'являються.
- **Figma:** Для overlay задавай окремі interactions: Open overlay — 300ms Ease out, Close overlay — 200ms Ease in; підпиши обидві тривалості в анотації компонента.
- **Код:** `.sheet{transition:transform var(--dur-sm) var(--ease-exit)} .sheet[data-open]{transition:transform var(--dur-md) var(--ease-enter)}`
- **Джерела:** https://www.nngroup.com/articles/animation-duration/ · https://m3.material.io/styles/motion/easing-and-duration/tokens-specs

### MO-003 · MUST — Використовуй decelerate (ease-out) для появи, accelerate (ease-in) для зникнення і standard для руху в межах екрана; linear — лише для безперервних індикаторів (spinner, progress) та зміни кольору/opacity в циклі.

- **Значення:** M3: standard cubic-bezier(0.2,0,0,1); standard-decelerate cubic-bezier(0,0,0,1); standard-accelerate cubic-bezier(0.3,0,1,1); emphasized-decelerate cubic-bezier(0.05,0.7,0.1,1); emphasized-accelerate cubic-bezier(0.3,0,0.8,0.15). Carbon productive: standard cubic-bezier(0.2,0,0.38,0.9), entrance cubic-bezier(0,0,0.38,0.9), exit cubic-bezier(0.2,0,1,0.9).
- **Чому:** Елемент, що входить, має «пригальмовувати» до фінальної позиції (виглядає швидко і м'яко), а той, що виходить, — розганятися і зникати, не привертаючи уваги. Linear-рух у просторі виглядає механічно.
- **Figma:** Prototype → Animation → Easing: Ease out для Open/Navigate-in, Ease in для Close/Back, Ease in and out для Smart Animate у межах екрана; для точності обирай Custom bezier і вписуй значення токенів.
- **Код:** `:root{--ease-standard:cubic-bezier(0.2,0,0,1);--ease-enter:cubic-bezier(0.05,0.7,0.1,1);--ease-exit:cubic-bezier(0.3,0,0.8,0.15)} .toast{animation:toast-in var(--dur-md) var(--ease-enter)}`
- **Джерела:** https://raw.githubusercontent.com/material-components/material-web/main/tokens/versions/v0_192/_md-sys-motion.scss · https://m3.material.io/styles/motion/easing-and-duration/tokens-specs · https://carbondesignsystem.com/elements/motion/overview/

### MO-004 · SHOULD — Розділяй motion на productive (за замовчуванням, для робочих задач) і expressive (лише для рідкісних важливих моментів) та не змішуй довільні криві в одному продукті.

- **Значення:** Carbon expressive: standard cubic-bezier(0.4,0.14,0.3,1), entrance cubic-bezier(0,0,0.3,1), exit cubic-bezier(0.4,0.14,1,1). Productive значно швидший за expressive. Максимум 2 набори кривих (productive + expressive) на продукт.
- **Чому:** Carbon: productive motion «ефективний, ненав'язливий» для виконання задач, expressive — для значущих моментів (відкриття сторінки, рух, що несе сенс), і його слід «резервувати для рідкісних важливих моментів». Довільні криві в кожному компоненті — ознака AI-slop.
- **Figma:** Створи Variables collection «motion» з modes productive/expressive; у Smart Animate використовуй лише Custom bezier з цієї колекції; позначай expressive-переходи анотацією «expressive».
- **Код:** `:root{--ease-productive:cubic-bezier(0.2,0,0.38,0.9);--ease-expressive:cubic-bezier(0.4,0.14,0.3,1)} .hero-reveal{transition:transform var(--dur-lg) var(--ease-expressive)}`
- **Джерела:** https://carbondesignsystem.com/elements/motion/overview/

### MO-005 · MUST — Анімуй лише transform (translate/scale/rotate) та opacity; не анімуй width/height/top/left/margin/padding.

- **Значення:** Дозволено: transform, opacity (+ filter/clip-path обережно). Заборонено для анімації: top/right/bottom/left, width/height, margin, padding. web.dev: top/left-версія втратила ~50% кадрів, transform — ~1%.
- **Чому:** Властивості, що викликають layout/paint, змушують браузер перераховувати сторінку кожен кадр і дають ривки; transform/opacity виконуються на етапі compositing. Також вони не створюють layout shift (CLS).
- **Figma:** У Smart Animate змінюй між variants лише Position/Scale/Rotation/Opacity; уникай анімації Auto layout padding/size-хаків, які в коді стануть анімацією height. Розкриття accordion анотуй як «height: instant, content: fade/translate».
- **Код:** `.card:hover{transform:translateY(-2px)} .panel{transform:scaleY(.96);opacity:0;transition:transform var(--dur-sm) var(--ease-standard),opacity var(--dur-sm) linear} /* НЕ: transition: height .3s, top .3s */`
- **Джерела:** https://web.dev/articles/animations-guide · https://web.dev/articles/cls

### MO-006 · AVOID — Не став will-change «про всяк випадок»: додавай його точково лише при підтвердженій проблемі продуктивності і знімай після анімації.

- **Значення:** will-change: transform | opacity — лише на елементах, які реально анімуються; 0 глобальних правил типу * { will-change }.
- **Чому:** web.dev не радить використовувати will-change на ранньому етапі оптимізації, бо створення зайвих шарів саме спричиняє проблеми продуктивності.
- **Figma:** Не застосовується в Figma; у handoff-анотації позначай лише «важкі» анімовані елементи (напр. drawer), щоб розробник перевірив їх у Performance panel.
- **Код:** `.drawer.is-animating{will-change:transform} /* знімати клас на transitionend */`
- **Джерела:** https://web.dev/articles/animations-guide

### MO-007 · MUST — Підтримуй prefers-reduced-motion: при reduce прибирай увесь некритичний рух (parallax, zoom, slide, autoplay), залишаючи миттєву зміну стану або короткий opacity-fade.

- **Значення:** @media (prefers-reduced-motion: reduce) → transform-анімації = none, scroll-behavior: auto, autoplay video off; допустимий fade ≤ 150ms. WCAG 2.3.3 Animation from Interactions (AAA): motion, спричинений взаємодією, можна вимкнути, якщо він не essential.
- **Чому:** Для людей з вестибулярними розладами parallax і рух фону/переднього плану з різною швидкістю викликає запаморочення, нудоту, мігрень — web.dev називає зменшення анімації для них «медичною необхідністю».
- **Figma:** Роби окремий prototype flow або variant mode «Reduced motion» (Instant / Dissolve замість Smart Animate з рухом) і додай анотацію поведінки при reduce до кожного анімованого компонента.
- **Код:** `@media (prefers-reduced-motion: reduce){ *,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important} } /* краще: вмикати рух лише в (prefers-reduced-motion: no-preference) */`
- **Джерела:** https://web.dev/articles/prefers-reduced-motion · https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion · https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html

### MO-008 · MUST — Перевіряй reduced motion і в JS-анімаціях (Web Animations API, GSAP, Framer Motion, scroll-бібліотеки) через matchMedia і реагуй на зміну налаштування.

- **Значення:** window.matchMedia('(prefers-reduced-motion: reduce)') + listener 'change'; CSS media query НЕ впливає на WAAPI/JS-анімації.
- **Чому:** web.dev зазначає, що зміни в CSS не зупиняють анімації Web Animations API, тому їх треба зупиняти/перезапускати з JS. Також через media на <source>/<link> можна не завантажувати анімовані ресурси взагалі.
- **Figma:** В анотації до кожної Lottie/JS-анімації вказуй статичний fallback-кадр (окремий frame «reduced»).
- **Код:** `const mq = matchMedia('(prefers-reduced-motion: reduce)'); const apply = () => mq.matches ? anim.cancel() : anim.play(); mq.addEventListener('change', apply); apply(); <picture><source srcset="hero.gif" media="(prefers-reduced-motion: no-preference)"><img src="hero.png" alt="…"></picture>`
- **Джерела:** https://web.dev/articles/prefers-reduced-motion

### MO-009 · MUST — Не запускай декоративні анімації, що автоматично стартують і тривають або повторюються понад 5 секунд, без видимого контролу Pause/Stop.

- **Значення:** WCAG 2.2.2 Pause, Stop, Hide (Level A): рух/blink/scroll, що стартує автоматично, триває > 5 s і показується поряд з іншим контентом, повинен мати механізм pause/stop/hide. Carousel autoplay → кнопка Pause + пауза при hover/focus.
- **Чому:** Нескінченний рух відволікає, заважає читати людям з порушеннями уваги та когнітивними порушеннями і є порушенням рівня A. Нескінченні градієнтні «blob»-анімації та marquee — типовий AI-slop.
- **Figma:** Для carousel/marquee/video hero додавай у макет видиму кнопку Pause/Play як частину компонента; в анотації вказуй «autoplay: off by default або stop після 5s».
- **Код:** `<button type="button" aria-pressed="false" class="marquee-toggle">Пауза</button> .marquee[data-paused]{animation-play-state:paused} .marquee:hover,.marquee:focus-within{animation-play-state:paused}`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html · https://www.a11yproject.com/checklist/

### MO-010 · AVOID — Ніколи не роби блимання/спалахів частіше за 3 рази на секунду.

- **Значення:** WCAG 2.3.1 Three Flashes or Below Threshold (Level A): ≤ 3 flashes за будь-який 1 s (або нижче general/red flash thresholds).
- **Чому:** Спалахи понад 3 Hz можуть спровокувати епілептичні напади; це один з небагатьох критеріїв, порушення якого шкодить фізично, а не лише ускладнює використання.
- **Figma:** Не використовуй After delay-цикли з інтервалом < 333ms між контрастними станами; позначай будь-який blink/flash-ефект анотацією для перевірки.
- **Код:** `/* Заборонено: */ .alert{animation:blink 200ms steps(2) infinite} /* Замість: статичний колір + іконка + текст */`
- **Джерела:** https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html

### MO-011 · MUST — Анімуй лише з функціональною метою — feedback на дію, зміна стану, орієнтація (звідки прийшов/куди зник елемент), фокус уваги; декоративний рух прибирай.

- **Значення:** Чек-лист перед додаванням анімації: (1) показує результат дії? (2) пояснює просторовий зв'язок? (3) привертає увагу до важливого? Якщо всі «ні» — без анімації. Не більше 1 expressive-анімації на екран.
- **Чому:** Carbon, M3 і Apple HIG трактують motion як засіб комунікації, а не прикрасу; UI має бути зрозумілим і без анімації. Однакові fade-up на кожній секції, «плаваючі» картки та glow-пульсації — найвпізнаваніші ознаки AI-generated дизайну.
- **Figma:** До кожної interaction у Prototype додавай коментар-анотацію з метою (feedback / orientation / attention); переходи без мети ставь Instant.
- **Код:** `/* feedback: */ .btn:active{transform:scale(.98);transition:transform 70ms var(--ease-standard)} /* НЕ: .section{animation:fadeUp 800ms} на кожному блоці */`
- **Джерела:** https://carbondesignsystem.com/elements/motion/overview/ · https://m3.material.io/styles/motion/overview · https://developer.apple.com/design/human-interface-guidelines/motion

### MO-012 · SHOULD — Обмежуй scroll-triggered анімації: без parallax і scroll-jacking, reveal лише один раз, з невеликим зсувом, і контент мусить бути видимим без JS та до завершення анімації.

- **Значення:** Рекомендація бази (house rule): reveal = opacity 0→1 + translateY ≤ 16px, ≤ 300ms, once: true; scroll-behavior native; 0 parallax-шарів при reduced motion. Заборонено перехоплювати wheel/touch-скрол.
- **Чому:** web.dev вказує parallax як головний тригер вестибулярних реакцій; контент, схований до спрацювання IntersectionObserver, ламається без JS, у print і в screen readers, а також затримує сприйняття.
- **Figma:** Не імітуй scroll-reveal у прототипі через After delay; в анотації секції пиши «reveal: none | fade-once»; parallax-шари не проектуй.
- **Код:** `@media (prefers-reduced-motion: no-preference){ .js .reveal:not(.is-visible){opacity:0;transform:translateY(16px)} .reveal{transition:opacity 300ms var(--ease-enter),transform 300ms var(--ease-enter)} }`
- **Джерела:** https://web.dev/articles/prefers-reduced-motion · https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html

### MO-013 · MUST — Не допускай непередбачуваних layout shifts: резервуй місце під зображення, embeds, банери та асинхронний контент, а зміни розміру роби через transform.

- **Значення:** CLS ≤ 0.1 (75-й перцентиль, mobile і desktop). Shifts протягом 500ms після discrete input (tap/click/keypress) не враховуються. <img width height> або aspect-ratio; skeleton того ж розміру, що й контент.
- **Чому:** Раптовий зсув контенту змушує промахуватися по кнопках і втрачати місце читання; web.dev рекомендує transform: scale()/translate() замість зміни width/height/top/left.
- **Figma:** Проектуй loading/skeleton variants того ж розміру, що й loaded-стан (fixed height в Auto layout); для зображень задавай фіксований aspect ratio фрейму.
- **Код:** `img,video{max-width:100%;height:auto} .media{aspect-ratio:16/9} <img src="a.jpg" width="1200" height="675" alt="…"> .banner-slot{min-height:64px}`
- **Джерела:** https://web.dev/articles/cls
