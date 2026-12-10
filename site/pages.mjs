const SITE = 'https://gcode.kozipot.xyz';
const DOWNLOAD = '/download/gcode-universal.html';
const APP = '/app/';
const CHECK = '/app/?tab=import';

const esc = (value) => String(value == null ? '' : value)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

function downloadButton(label = 'Скачать для офлайна', cls = 'btn btn-primary') {
  return `<a class="${cls}" href="${DOWNLOAD}" download="gcode-universal.html">${label}</a>`;
}

function layout({ title, description, path, active = '', body, info, extraHead = '' }) {
  const canonical = SITE + path;
  return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="G-CODE STUDIO">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta name="theme-color" content="#0b0b10">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/site.css">
${extraHead}
</head>
<body>
<a class="skip" href="#main">К содержимому</a>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="/" aria-label="G-CODE STUDIO на главную">
      <span class="brand-mark">G</span>
      <span class="brand-text"><b>G-CODE STUDIO</b><small>генератор и проверка G-кода</small></span>
    </a>
    <nav class="nav" aria-label="Основная навигация">
      <a href="/"${active === 'home' ? ' class="active"' : ''}>Главная</a>
      <a href="/check"${active === 'check' ? ' class="active"' : ''}>Проверка G-кода</a>
      <a href="/download"${active === 'download' ? ' class="active"' : ''}>Офлайн-версия</a>
    </nav>
    <div class="header-actions">
      <a class="btn btn-ghost" href="${APP}">Открыть онлайн</a>
      ${downloadButton('Скачать', 'btn btn-primary btn-small')}
    </div>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div>
      <a class="brand" href="/"><span class="brand-mark">G</span><span class="brand-text"><b>G-CODE STUDIO</b><small>v${esc(info.version)}</small></span></a>
      <p class="muted">Универсальный генератор и проверка G-кода. Работает локально, без регистрации.</p>
    </div>
    <div>
      <h2 class="footer-title">Инструмент</h2>
      <a href="${APP}">Открыть онлайн</a>
      <a href="/check">Проверка G-кода</a>
      <a href="${DOWNLOAD}" download="gcode-universal.html">Скачать для офлайна</a>
    </div>
    <div>
      <h2 class="footer-title">Ещё</h2>
      <a href="https://github.com/Kozipot/gcode-studio" target="_blank" rel="noopener">GitHub</a>
      <a href="https://github.com/Kozipot/gcode-studio/issues" target="_blank" rel="noopener">Ошибки и предложения</a>
      <a href="/download">Офлайн-версия</a>
    </div>
  </div>
  <div class="wrap footer-bottom">
    <span>© ${new Date().getFullYear()} G-CODE STUDIO</span>
    <span>Сделано для тех, кто работает с ЧПУ.</span>
  </div>
</footer>
</body>
</html>`;
}

function heroVisual() {
  return `<div class="hero-visual" aria-hidden="true">
  <div class="visual-bar"><span></span><span></span><span></span><em>3D · траектория</em></div>
  <svg viewBox="0 0 540 390" role="img" aria-label="Схема траектории обработки">
    <defs>
      <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ff8a2a"/><stop offset="1" stop-color="#ff5d1f"/>
      </linearGradient>
    </defs>
    <rect width="540" height="390" fill="#0b0b10"/>
    <g stroke="#242433" stroke-width="1">
      <path d="M40 60H500M40 120H500M40 180H500M40 240H500M40 300H500"/>
      <path d="M80 30V360M160 30V360M240 30V360M320 30V360M400 30V360M480 30V360"/>
    </g>
    <g fill="none" stroke="#5b5b78" stroke-width="1.2" opacity=".8">
      <path d="M120 250 L120 110 L390 110 L390 250 Z"/>
      <path d="M120 250 L390 110 M120 110 L390 250"/>
      <path d="M120 110 L120 72 L176 72 L176 110 M334 110 L334 72 L390 72 L390 110"/>
    </g>
    <g fill="none" stroke="url(#g1)" stroke-width="2">
      <path d="M136 236 L136 124 L374 124 L374 236 Z"/>
      <path d="M150 220 L150 140 L360 140 L360 220 Z"/>
    </g>
    <g fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="4 4" opacity=".85">
      <path d="M120 72 L176 72 M334 72 L390 72 M136 124 L150 140 M374 124 L360 140"/>
    </g>
    <g fill="#ffb27a">
      <circle cx="136" cy="236" r="4"/><circle cx="374" cy="236" r="4"/>
      <circle cx="136" cy="124" r="4"/><circle cx="374" cy="124" r="4"/>
    </g>
    <g fill="#8d8da8" font-family="system-ui,sans-serif" font-size="11">
      <text x="40" y="345">X</text><text x="475" y="345">Y</text><text x="40" y="45">Z</text>
    </g>
  </svg>
  <div class="visual-foot"><span>рабочая подача</span><span><i class="dot dot-blue"></i>быстрый ход</span><span>Z −1.5 мм</span></div>
</div>`;
}

export function homePage(info) {
  const body = `
<section class="hero wrap">
  <div class="hero-copy">
    <div class="eyebrow">Без регистрации · без интернета · один HTML</div>
    <h1>G-код для станка —<br><span>за несколько минут</span></h1>
    <p class="lead">Гравировка, таблички, карманы, отверстия и резьба. Соберите траекторию, проверьте её и скачайте готовую программу. Или откройте приложение в цеху, где нет сети.</p>
    <div class="actions">
      <a class="btn btn-primary btn-lg" href="${APP}">Открыть приложение</a>
      ${downloadButton('Скачать для офлайна', 'btn btn-ghost btn-lg')}
    </div>
    <div class="trust">
      <span>✓ 17+ проверок</span><span>✓ 2D/3D</span><span>✓ GRBL · Fanuc · LinuxCNC</span>
    </div>
  </div>
  ${heroVisual()}
</section>

<section class="wrap section" id="features">
  <div class="section-head">
    <span class="kicker">Что внутри</span>
    <h2>Один инструмент вместо пяти программ</h2>
    <p>От простой гравировки до проверки чужого G-кода перед запуском станка.</p>
  </div>
  <div class="cards">
    <article class="card"><div class="card-icon">✎</div><h3>Гравировка</h3><p>Текст, кириллица и латиница, таблички, рамки, шильдики. Штриховой шрифт уже встроен.</p></article>
    <article class="card"><div class="card-icon">◈</div><h3>Конструктор</h3><p>Несколько элементов на одной заготовке: карманы, отверстия, контуры, рельеф с разными высотами.</p></article>
    <article class="card"><div class="card-icon">⌁</div><h3>Импорт и проверка</h3><p>Вставьте чужой G-код: разбор, 3D-превью, чек-лист ошибок и проверка лимитов.</p></article>
    <article class="card"><div class="card-icon">◎</div><h3>Постпроцессоры</h3><p>GRBL, Mach3/4, LinuxCNC, Fanuc/Haas и свой вариант: WCS, дуги, M6/G43, N-строки.</p></article>
    <article class="card"><div class="card-icon">▣</div><h3>Резьба и сверление</h3><p>G84, G83, G76 и фрезерование наружной резьбы с расчётом подач.</p></article>
    <article class="card"><div class="card-icon">↧</div><h3>Работает офлайн</h3><p>Скачайте один HTML-файл и работайте без интернета, установки и лицензий.</p></article>
  </div>
</section>

<section class="wrap section">
  <div class="section-head">
    <span class="kicker">Как начать</span>
    <h2>Три сценария</h2>
  </div>
  <div class="steps">
    <div class="step"><b>01</b><h3>Сделать программу</h3><p>Откройте приложение, выберите гравировку или конструктор, задайте глубину и инструмент.</p><a href="${APP}">Открыть →</a></div>
    <div class="step"><b>02</b><h3>Проверить чужой код</h3><p>Вставьте G-код во вкладку импорта и посмотрите ошибки до запуска станка.</p><a href="${CHECK}">Проверить →</a></div>
    <div class="step"><b>03</b><h3>Забрать в цех</h3><p>Скачайте автономный HTML. Он откроется на рабочем компьютере без сети.</p><a href="/download">Скачать →</a></div>
  </div>
</section>

<section class="wrap">
  <div class="cta-band">
    <div><span class="kicker">Скачать</span><h2>Приложение в одном файле</h2><p>Версия ${esc(info.version)} · ${esc(info.size)} · без установки</p></div>
    <div class="actions">${downloadButton('Скачать для офлайна', 'btn btn-primary btn-lg')}<a class="btn btn-ghost btn-lg" href="/check">Проверка G-кода</a></div>
  </div>
</section>`;
  return layout({
    title: 'G-CODE STUDIO — генератор и проверка G-кода для ЧПУ',
    description: 'Онлайн-генератор G-кода для гравировки, фрезеровки и отверстий. Проверка G-кода, 2D/3D-превью, постпроцессоры GRBL, Fanuc и LinuxCNC. Скачать офлайн-версию одним HTML-файлом.',
    path: '/',
    active: 'home',
    body,
    info,
    extraHead: `<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'G-CODE STUDIO',
      url: SITE + '/',
      applicationCategory: 'EngineeringApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'RUB' },
      description: 'Генератор и проверка G-кода для ЧПУ с офлайн-версией.'
    })}</script>`
  });
}

export function checkPage(info) {
  const body = `
<section class="page-hero wrap">
  <div class="eyebrow">Диагностика перед запуском</div>
  <h1>Проверка G-кода онлайн</h1>
  <p class="lead">Вставьте программу, посмотрите траекторию и получите список проблем: отсутствие M30, неверные дуги, выход за лимит Z, быстрые ходы на глубине, опасная смена инструмента.</p>
  <div class="actions">
    <a class="btn btn-primary btn-lg" href="${CHECK}">Открыть проверку</a>
    ${downloadButton('Скачать для офлайна', 'btn btn-ghost btn-lg')}
  </div>
  <div class="trust"><span>✓ без регистрации</span><span>✓ код не отправляется на сервер</span><span>✓ GRBL · Fanuc · LinuxCNC</span></div>
</section>

<section class="wrap section split">
  <div class="prose">
    <h2>Что проверяет валидатор</h2>
    <ul class="check-list">
      <li>есть ли <code>M30</code> или <code>M2</code>;</li>
      <li>запущен ли шпиндель до первого реза;</li>
      <li>заданы ли <code>G21</code>, <code>G90</code>, <code>G17</code> и подача <code>F</code>;</li>
      <li>не выходит ли инструмент за лимит <code>Z</code>;</li>
      <li>нет ли быстрых ходов ниже поверхности;</li>
      <li>корректны ли дуги <code>G2/G3</code> — I/J или R;</li>
      <li>безопасна ли смена инструмента <code>M6</code>;</li>
      <li>сбалансированы ли скобки комментариев;</li>
      <li>нет ли микросегментов и дубликатов;</li>
      <li>помещается ли фреза в карман.</li>
    </ul>
    <p>Для параметрических программ с <code>#переменными</code>, <code>WHILE</code> и <code>IF/THEN</code> макросы раскрываются для предпросмотра и проверки.</p>
  </div>
  <aside class="aside-card">
    <h3>Быстрый старт</h3>
    <ol class="numbered">
      <li>Откройте приложение.</li>
      <li>Перейдите на вкладку «Импорт / проверка».</li>
      <li>Вставьте G-код.</li>
      <li>Нажмите «Проверить и показать».</li>
      <li>Исправьте ошибки из чек-листа.</li>
    </ol>
    <a class="btn btn-primary" href="${CHECK}">Открыть проверку</a>
  </aside>
</section>

<section class="wrap section">
  <div class="section-head"><span class="kicker">Важно</span><h2>Что проверка не делает</h2></div>
  <div class="notice">
    <p>Это статическая проверка G-кода и геометрии, а не симулятор станка. Она не учитывает люфты, жёсткость, реальные обороты, состояние фрезы и особенности конкретного контроллера. Перед запуском всё равно проверьте программу в симуляторе и на безопасной заготовке.</p>
  </div>
</section>

<section class="wrap section faq">
  <div class="section-head"><span class="kicker">FAQ</span><h2>Частые вопросы</h2></div>
  <details><summary>Код отправляется на сервер?</summary><p>Нет. Разбор, превью и проверка выполняются локально в браузере. Можно скачать офлайн-версию и работать без сети.</p></details>
  <details><summary>Какие контроллеры поддерживаются?</summary><p>Есть пресеты Universal, GRBL, Mach3/Mach4, LinuxCNC и Fanuc/Haas. Для GRBL валидатор отдельно предупреждает, что M6 не поддерживается.</p></details>
  <details><summary>Можно проверить параметрическую программу?</summary><p>Да. Простые макросы Macro B с переменными и WHILE раскрываются для предпросмотра и проверки. Сложные макросы могут требовать ручной проверки.</p></details>
  <details><summary>Есть ли английская версия?</summary><p>Пока интерфейс русский. Английская версия — в планах.</p></details>
</section>

<section class="wrap">
  <div class="cta-band">
    <div><span class="kicker">Перед станком</span><h2>Проверьте программу сейчас</h2><p>Это бесплатно и не требует регистрации.</p></div>
    <div class="actions"><a class="btn btn-primary btn-lg" href="${CHECK}">Проверить G-код</a>${downloadButton('Скачать для офлайна', 'btn btn-ghost btn-lg')}</div>
  </div>
</section>`;
  return layout({
    title: 'Проверка G-кода онлайн — ошибки, лимиты и дуги | G-CODE STUDIO',
    description: 'Проверьте G-код перед запуском станка: M30, шпиндель, подача, лимит Z, быстрые ходы, дуги G2/G3, M6 и параметрические программы. Бесплатно, без регистрации, код не отправляется на сервер.',
    path: '/check',
    active: 'check',
    body,
    info,
    extraHead: `<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        { '@type': 'Question', name: 'Код отправляется на сервер?', acceptedAnswer: { '@type': 'Answer', text: 'Нет. Проверка выполняется локально в браузере.' } },
        { '@type': 'Question', name: 'Какие контроллеры поддерживаются?', acceptedAnswer: { '@type': 'Answer', text: 'Universal, GRBL, Mach3/Mach4, LinuxCNC и Fanuc/Haas.' } }
      ]
    })}</script>`
  });
}

export function downloadPage(info) {
  const body = `
<section class="page-hero wrap">
  <div class="eyebrow">Офлайн-версия</div>
  <h1>G-CODE STUDIO без интернета</h1>
  <p class="lead">Один HTML-файл. Скачайте, положите на флешку или рабочий стол и открывайте двойным щелчком. Ни установки, ни регистрации, ни подключения к сети.</p>
  <div class="actions">
    ${downloadButton('Скачать HTML', 'btn btn-primary btn-lg')}
    <a class="btn btn-ghost btn-lg" href="${APP}">Открыть онлайн</a>
  </div>
</section>

<section class="wrap section download-grid">
  <div class="file-card">
    <div class="file-icon">HTML</div>
    <div class="file-meta">
      <h2>gcode-universal.html</h2>
      <p>Версия <b>${esc(info.version)}</b> · ${esc(info.size)} · собрано ${esc(info.date)}</p>
      <p class="hash">SHA-256: <code>${esc(info.sha.slice(0, 24))}…</code></p>
    </div>
    ${downloadButton('Скачать для офлайна')}
  </div>
  <div class="prose">
    <h2>Как пользоваться</h2>
    <ol class="numbered">
      <li>Нажмите «Скачать для офлайна».</li>
      <li>Сохраните файл, например, в <code>C:\\CNC\\gcode-studio.html</code>.</li>
      <li>Откройте его в Chrome, Edge или Firefox двойным щелчком.</li>
      <li>Работайте без интернета. Проект сохраняется в браузере.</li>
    </ol>
    <h2>Что важно знать</h2>
    <ul>
      <li>Файл автономный: стили, шрифты и логика внутри.</li>
      <li>Данные не уходят в сеть; проект хранится в <code>localStorage</code> браузера.</li>
      <li>Для обновления скачайте новый файл и замените старый.</li>
      <li>Перед запуском программы на станке проверьте её в симуляторе.</li>
    </ul>
  </div>
</section>

<section class="wrap section">
  <div class="notice">
    <h2>Если компьютер в цеху без интернета</h2>
    <p>Скачайте файл на компьютере с сетью, перенесите на флешке и откройте на рабочем ПК. Никакие библиотеки, CDN и лицензии не нужны.</p>
    <p><a href="/check">Как проверить G-код →</a></p>
  </div>
</section>`;
  return layout({
    title: 'Скачать G-CODE STUDIO для офлайна — один HTML-файл',
    description: 'Скачайте G-CODE STUDIO одним HTML-файлом для работы без интернета. Генератор и проверка G-кода для ЧПУ, без установки и регистрации.',
    path: '/download',
    active: 'download',
    body,
    info
  });
}
