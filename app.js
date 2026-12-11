// Локализация RU / EN / UA
const translations = {
  ru: {
    nav_pricing: 'Тарифы',
    nav_docs: 'Документация',
    nav_support: 'Поддержка',
    nav_cabinet: 'Кабинет',
    hero_line1: 'Знай больше.',
    hero_line2: 'Побеждай с',
    hero_sub: 'Поднимите свой игровой процесс на новый уровень. Контроль, скорость и точность — всё уже внутри.',
    cta_register: 'Создать аккаунт',
    cta_docs: 'Документация',
    feat_badge: 'Архитектура',
    feat_title: 'Создано для полного контроля',
    feat_desc: 'Минимальная нагрузка на систему, гибкая настройка профилей и мгновенная синхронизация конфигураций.',
    f1_t: 'Нулевая задержка',
    f1_d: 'Оптимизированный рендер-пайплайн без просадок FPS даже в нагруженных сценах и динамичных боях.',
    f2_t: 'Облачные конфиги',
    f2_d: 'Делитесь пресетами в один клик по уникальному ключу и переключайте профили прямо во время сессии.',
    f3_t: 'Модульный Lua API',
    f3_d: 'Расширяйте функционал собственными скриптами: кастомные индикаторы, бинды и визуальные виджеты.',
    price_badge: 'Доступ',
    price_title: 'Тарифные планы ExWare',
    price_desc: 'Мгновенная активация подписки в личном кабинете сразу после оформления.',
    docs_badge: 'База знаний',
    docs_title: 'Документация и быстрый старт',
    sup_title: 'Нужна помощь с запуском или настройкой?',
    sup_desc: 'Команда поддержки ExWare отвечает в Telegram и Discord. Среднее время ответа — 10 минут.'
  },
  en: {
    nav_pricing: 'Pricing',
    nav_docs: 'Documentation',
    nav_support: 'Support',
    nav_cabinet: 'Dashboard',
    hero_line1: 'Know more.',
    hero_line2: 'Win with',
    hero_sub: 'Take your gameplay to the next level. Control, speed, and precision — all built right in.',
    cta_register: 'Create account',
    cta_docs: 'Documentation',
    feat_badge: 'Architecture',
    feat_title: 'Built for total control',
    feat_desc: 'Minimal system overhead, flexible profile tuning, and instant cloud config sync.',
    f1_t: 'Zero Latency',
    f1_d: 'Optimized render pipeline with no FPS drops even in heavy scenes and intense fights.',
    f2_t: 'Cloud Configs',
    f2_d: 'Share presets in one click via a unique key and switch profiles mid-session.',
    f3_t: 'Modular Lua API',
    f3_d: 'Extend functionality with custom scripts: indicators, keybinds, and HUD widgets.',
    price_badge: 'Access',
    price_title: 'ExWare Pricing Plans',
    price_desc: 'Instant subscription activation in your dashboard right after checkout.',
    docs_badge: 'Knowledge Base',
    docs_title: 'Documentation & Quick Start',
    sup_title: 'Need help with setup or launch?',
    sup_desc: 'ExWare support team responds on Telegram and Discord. Average response time is 10 minutes.'
  },
  ua: {
    nav_pricing: 'Тарифи',
    nav_docs: 'Документація',
    nav_support: 'Підтримка',
    nav_cabinet: 'Кабінет',
    hero_line1: 'Знай більше.',
    hero_line2: 'Перемагай з',
    hero_sub: 'Підніміть свій ігровий процес на новий рівень. Контроль, швидкість і точність — усе вже всередині.',
    cta_register: 'Створити акаунт',
    cta_docs: 'Документація',
    feat_badge: 'Архітектура',
    feat_title: 'Створено для повного контролю',
    feat_desc: 'Мінімальне навантаження на систему, гнучке налаштування профілів та миттєва синхронізація конфігів.',
    f1_t: 'Нульова затримка',
    f1_d: 'Оптимізований рендер-пайплайн без просідань FPS навіть у навантажених сценах.',
    f2_t: 'Хмарні конфіги',
    f2_d: 'Діліться пресетами в один клік за унікальним ключем та перемикайте профілі під час сесії.',
    f3_t: 'Модульний Lua API',
    f3_d: 'Розширюйте функціонал власними скриптами: кастомні індикатори, бінди та віджети.',
    price_badge: 'Доступ',
    price_title: 'Тарифні плани ExWare',
    price_desc: 'Миттєва активація підписки в особистому кабінеті одразу після оформлення.',
    docs_badge: 'База знань',
    docs_title: 'Документація та швидкий старт',
    sup_title: 'Потрібна допомога із запуском чи налаштуванням?',
    sup_desc: 'Команда підтримки ExWare відповідає в Telegram та Discord. Середній час відповіді — 10 хвилин.'
  }
};

function applyLanguage(lang) {
  const dict = translations[lang] || translations.ru;
  document.documentElement.lang = lang === 'ua' ? 'uk' : lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (!dict[key]) return;
    const span = el.querySelector('span');
    if (span) {
      span.textContent = dict[key];
    } else {
      el.textContent = dict[key];
    }
  });
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

// Документация (вкладки)
const docsData = {
  install: `
    <h3>Установка и первый запуск</h3>
    <p>1. Создайте аккаунт в кабинете ExWare и активируйте ключ подписки.</p>
    <p>2. Скачайте актуальный загрузчик из раздела «Кабинет» и запустите его от имени администратора.</p>
    <pre><code>// Проверка статуса среды перед запуском
[ExWare Loader] Checking build signature... OK
[ExWare Loader] Allocating secure session... READY
[ExWare Loader] Press INSERT in-game to toggle overlay.</code></pre>
  `,
  configs: `
    <h3>Управление облачными конфигурациями</h3>
    <p>Каждый профиль сохраняется в облаке ExWare и получает уникальный идентификатор вида <code>EXW-CFG-XXXX</code>.</p>
    <p>Чтобы импортировать профиль другого игрока, вставьте код в меню <strong>Configs → Import</strong>.</p>
    <pre><code>{
  "profile": "ExWare_Main",
  "sync": "cloud",
  "hotkey": "F5"
}</code></pre>
  `,
  lua: `
    <h3>Пример скрипта на Lua API</h3>
    <p>Поместите <code>.lua</code> файл в папку <code>%AppData%\\ExWare\\scripts</code> и нажмите <strong>Reload Scripts</strong> в меню.</p>
    <pre><code>-- Отрисовка кастомного индикатора ExWare
client.on("render", function()
    local fps = client.get_fps()
    render.text(24, 24, string.format("ExWare | %d FPS", fps), {126, 152, 255, 255})
end)</code></pre>
  `
};

document.querySelectorAll('.doc-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.doc-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('docContent').innerHTML = docsData[tab.dataset.doc];
  });
});

// Модальное окно авторизации / регистрации
const authModal = document.getElementById('authModal');
const tabLogin = document.getElementById('tabLogin');
const tabRegister = document.getElementById('tabRegister');
const modalTitle = document.getElementById('modalTitle');
const modalSub = document.getElementById('modalSub');
const inviteField = document.getElementById('inviteField');
const authSubmitBtn = document.getElementById('authSubmitBtn');
const formStatus = document.getElementById('formStatus');

function openAuthModal(mode = 'login', selectedPlan = '') {
  authModal.classList.add('open');
  authModal.setAttribute('aria-hidden', 'false');
  formStatus.textContent = selectedPlan ? `Выбран тариф: ${selectedPlan}` : '';

  if (mode === 'register') {
    tabRegister.classList.add('active');
    tabLogin.classList.remove('active');
    modalTitle.textContent = 'Регистрация в ExWare';
    modalSub.textContent = 'Создайте аккаунт для доступа к загрузчику и облачным конфигам.';
    inviteField.classList.remove('hidden');
    authSubmitBtn.textContent = 'Создать аккаунт';
  } else {
    tabLogin.classList.add('active');
    tabRegister.classList.remove('active');
    modalTitle.textContent = 'Авторизация ExWare';
    modalSub.textContent = 'Введите логин и пароль от вашего аккаунта.';
    inviteField.classList.add('hidden');
    authSubmitBtn.textContent = 'Войти';
  }
}

document.getElementById('openLoginBtn').addEventListener('click', () => openAuthModal('login'));
document.getElementById('openRegisterBtn').addEventListener('click', () => openAuthModal('register'));
document.getElementById('closeModalBtn').addEventListener('click', () => {
  authModal.classList.remove('open');
  authModal.setAttribute('aria-hidden', 'true');
});

authModal.addEventListener('click', (e) => {
  if (e.target === authModal) {
    authModal.classList.remove('open');
    authModal.setAttribute('aria-hidden', 'true');
  }
});

tabLogin.addEventListener('click', () => openAuthModal('login'));
tabRegister.addEventListener('click', () => openAuthModal('register'));

document.querySelectorAll('.select-plan').forEach((btn) => {
  btn.addEventListener('click', () => openAuthModal('register', btn.dataset.plan));
});

document.getElementById('authForm').addEventListener('submit', (e) => {
  e.preventDefault();
  formStatus.textContent = 'Статический хостинг GitHub Pages: подключите API авторизации в app.js.';
});

// Анимация дождя на фоне
const canvas = document.getElementById('rainCanvas');
const ctx = canvas.getContext('2d');
let drops = [];

function resizeRain() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const count = Math.floor(canvas.width / 12);
  drops = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    len: 12 + Math.random() * 18,
    speed: 7 + Math.random() * 7,
    alpha: 0.08 + Math.random() * 0.16
  }));
}

function animateRain() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.lineWidth = 1;
  for (const d of drops) {
    ctx.strokeStyle = `rgba(185, 202, 235, ${d.alpha})`;
    ctx.beginPath();
    ctx.moveTo(d.x, d.y);
    ctx.lineTo(d.x - 1.5, d.y + d.len);
    ctx.stroke();

    d.y += d.speed;
    d.x -= 0.4;
    if (d.y > canvas.height) {
      d.y = -d.len;
      d.x = Math.random() * canvas.width;
    }
  }
  requestAnimationFrame(animateRain);
}

window.addEventListener('resize', resizeRain);
resizeRain();
animateRain();
