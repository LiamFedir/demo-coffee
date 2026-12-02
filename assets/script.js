(() => {
  'use strict';
  const U = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

  const I18N = {
    uk: {
      'nav.menu': 'Меню', 'nav.about': 'Про нас', 'nav.gallery': 'Галерея', 'nav.reviews': 'Відгуки',
      'nav.visit': 'Як нас знайти', 'nav.contacts': 'Контакти',
      'hero.eyebrow': "Кав'ярня в самому серці Києва", 'hero.title': 'Кава, яка починається з зерна',
      'hero.lead': 'Свіжообсмажені зерна, ручна робота бариста та місце, де хочеться залишитись трохи довше.',
      'hero.cta': 'Меню',
      'menu.title': 'Меню', 'menu.sub': 'Усе готуємо щодня з якісних інгредієнтів',
      'cat.coffee': 'Кава', 'cat.tea': 'Чай', 'cat.dessert': 'Десерти',
      'about.title': 'Про нас',
      'about.p1': 'Кав\'ярня Brew & Co відкрилась у 2019 році як маленьке місце для друзів. Сьогодні це місце, куди киянки та кияни приходять на ранкове еспресо, робочі зустрічі та неспішні вихідні.',
      'about.p2': 'Ми обсмажуємо зерна невеликими партіями, співпрацюємо з фермами Ефіопії, Колумбії та Бразилії і печемо десерти щоранку на власній кухні.',
      'about.s1': 'рік заснування', 'about.s2': 'країни походження зерна', 'about.s3': 'свіже обсмаження',
      'gallery.title': 'Галерея', 'reviews.title': 'Відгуки',
      'visit.title': 'Як нас знайти', 'visit.address': 'м. Київ, вул. Хрещатик, 22', 'visit.hours': 'Години роботи',
      'visit.weekdays': 'Пн–Пт', 'visit.sat': 'Субота', 'visit.sun': 'Неділя',
      'contacts.title': 'Контакти', 'contacts.sub': 'Напишіть або зателефонуйте — завжди раді вам',
      'contacts.call': 'Зателефонувати', 'footer.note': 'Вигаданий проєкт для демонстрації.',
      'open': 'Зараз відчинено', 'closed': 'Зараз зачинено', 'uah': '₴',
      'doc.title': "Brew & Co — кав'ярня в Києві"
    },
    en: {
      'nav.menu': 'Menu', 'nav.about': 'About', 'nav.gallery': 'Gallery', 'nav.reviews': 'Reviews',
      'nav.visit': 'Find us', 'nav.contacts': 'Contacts',
      'hero.eyebrow': 'A coffee shop in the heart of Kyiv', 'hero.title': 'Coffee that starts with the bean',
      'hero.lead': 'Freshly roasted beans, hand-crafted by our baristas, in a place where you want to stay a little longer.',
      'hero.cta': 'Menu',
      'menu.title': 'Menu', 'menu.sub': 'Everything is made fresh daily from quality ingredients',
      'cat.coffee': 'Coffee', 'cat.tea': 'Tea', 'cat.dessert': 'Desserts',
      'about.title': 'About us',
      'about.p1': 'Brew & Co opened in 2019 as a tiny coffee shop for friends. Today it is where Kyiv comes for a morning espresso, work meetings and slow weekends.',
      'about.p2': 'We roast in small batches, work with farms in Ethiopia, Colombia and Brazil, and bake our desserts every morning in our own kitchen.',
      'about.s1': 'year founded', 'about.s2': 'bean origin countries', 'about.s3': 'freshly roasted',
      'gallery.title': 'Gallery', 'reviews.title': 'Reviews',
      'visit.title': 'Find us', 'visit.address': '22 Khreshchatyk St, Kyiv', 'visit.hours': 'Opening hours',
      'visit.weekdays': 'Mon–Fri', 'visit.sat': 'Saturday', 'visit.sun': 'Sunday',
      'contacts.title': 'Contacts', 'contacts.sub': 'Write or call us — we are always happy to hear from you',
      'contacts.call': 'Call us', 'footer.note': 'A fictional demo project.',
      'open': 'Open now', 'closed': 'Closed now', 'uah': '₴',
      'doc.title': 'Brew & Co — coffee shop in Kyiv'
    }
  };

  const IMG = {
    coffee: [U('1509042239860-f550ce710b93', 300), U('1514432324607-a09d9b4aefdd', 300)],
    tea: [U('1564890369478-c89ca6d9cde9', 300), U('1576092768241-dec231879fc3', 300)],
    dessert: [U('1578985545062-69928b1d9587', 300), U('1565958011703-44f9829ba187', 300)]
  };

  const MENU = {
    coffee: [
      { uk: ['Еспресо', 'Класичний подвійний шот'], en: ['Espresso', 'Classic double shot'], p: 55 },
      { uk: ['Американо', 'Еспресо з гарячою водою'], en: ['Americano', 'Espresso with hot water'], p: 60 },
      { uk: ['Капучино', 'Еспресо, молоко, щільна пінка'], en: ['Cappuccino', 'Espresso, milk, dense foam'], p: 85 },
      { uk: ['Лате', 'М\'який, з великою кількістю молока'], en: ['Latte', 'Soft, with plenty of milk'], p: 90 },
      { uk: ['Флет вайт', 'Подвійний ристретто та мікропінка'], en: ['Flat white', 'Double ristretto and microfoam'], p: 95 },
      { uk: ['Раф «Brew & Co»', 'Вершки, ванільний цукор, еспресо'], en: ['Raf “Brew & Co”', 'Cream, vanilla sugar, espresso'], p: 110 }
    ],
    tea: [
      { uk: ['Чорний Ерл Грей', 'З бергамотом, 400 мл'], en: ['Earl Grey', 'With bergamot, 400 ml'], p: 70 },
      { uk: ['Зелений жасмин', 'Легкий квітковий аромат'], en: ['Jasmine green', 'Light floral aroma'], p: 70 },
      { uk: ['Карпатський збір', 'Трави та ягоди з Карпат'], en: ['Carpathian blend', 'Herbs and berries from the Carpathians'], p: 80 },
      { uk: ['Матча лате', 'Японська матча, овсяне молоко'], en: ['Matcha latte', 'Japanese matcha, oat milk'], p: 115 },
      { uk: ['Імбирний з лимоном', 'Зігріває холодними вечорами'], en: ['Ginger lemon', 'Warms cold evenings'], p: 75 }
    ],
    dessert: [
      { uk: ['Круасан з мигдалем', 'Випікаємо щоранку'], en: ['Almond croissant', 'Baked every morning'], p: 75 },
      { uk: ['Чізкейк Нью-Йорк', 'З ягідним соусом'], en: ['New York cheesecake', 'With berry sauce'], p: 120 },
      { uk: ['Тірамісу', 'Класичний рецепт з маскарпоне'], en: ['Tiramisu', 'Classic mascarpone recipe'], p: 125 },
      { uk: ['Медовик', 'Домашній, з ніжним кремом'], en: ['Honey cake', 'Homemade, with tender cream'], p: 95 },
      { uk: ['Брауні', 'Шоколадний, з волоським горіхом'], en: ['Brownie', 'Chocolate with walnuts'], p: 85 }
    ]
  };

  const GALLERY = [
    ['1445116572660-236099ec97a0', 'Інтер\'єр кав\'ярні', 'Café interior'],
    ['1447933601403-0c6688de566e', 'Кавові зерна', 'Coffee beans'],
    ['1511920170033-f8396924c348', 'Латте-арт', 'Latte art'],
    ['1521017432531-fbd92d768814', 'Затишні столики', 'Cozy tables'],
    ['1559925393-8be0ec4767c8', 'Приготування кави', 'Brewing coffee'],
    ['1501339847302-ac426a4a7cbb', 'Бариста за стійкою', 'Barista at the bar']
  ];

  const REVIEWS = [
    { n: 'Олена К.', uk: 'Найкращий флет вайт у центрі! Затишно, привітний персонал, а круасани просто тануть у роті.', en: 'The best flat white downtown! Cozy, friendly staff, and the croissants simply melt in your mouth.' },
    { n: 'Андрій М.', uk: 'Приходжу сюди працювати майже щодня. Швидкий інтернет, смачна кава і спокійна атмосфера.', en: 'I come here to work almost every day. Fast Wi-Fi, great coffee and a calm atmosphere.' },
    { n: 'Марина Т.', uk: 'Тірамісу та матча лате — моя ідеальна комбінація. Обов\'язково повернуся з подругами!', en: 'Tiramisu and a matcha latte — my perfect combo. I will definitely come back with friends!' }
  ];

  const HOURS = { 0: [9, 20], 1: [8, 21], 2: [8, 21], 3: [8, 21], 4: [8, 21], 5: [8, 21], 6: [9, 22] };

  const $ = (s, r = document) => r.querySelector(s);
  let lang = 'uk';
  let cat = 'coffee';
  try { lang = localStorage.getItem('lang') || ((navigator.language || '').startsWith('uk') ? 'uk' : (navigator.language || '').startsWith('en') ? 'en' : 'uk'); } catch (e) {}

  const t = k => (I18N[lang] && I18N[lang][k]) || k;

  /* scroll reveal */
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 })
    : null;
  const observe = el => io ? io.observe(el) : el.classList.add('in');

  function hideBroken(img) { img.addEventListener('error', () => { img.style.visibility = 'hidden'; }); }

  function renderTabs() {
    const box = $('#tabs');
    box.innerHTML = '';
    Object.keys(MENU).forEach(k => {
      const b = document.createElement('button');
      b.className = 'tab' + (k === cat ? ' active' : '');
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', k === cat);
      b.textContent = t('cat.' + k);
      b.onclick = () => { cat = k; renderTabs(); renderMenu(); };
      box.appendChild(b);
    });
  }

  function renderMenu() {
    const grid = $('#menu-grid');
    grid.innerHTML = '';
    MENU[cat].forEach((it, i) => {
      const [name, desc] = it[lang];
      const el = document.createElement('article');
      el.className = 'item';
      el.style.animationDelay = i * 60 + 'ms';
      el.innerHTML = `<img loading="lazy" alt=""><div class="item-body"><h3></h3><p></p></div><div class="price"></div>`;
      const img = $('img', el);
      img.src = IMG[cat][i % 2];
      hideBroken(img);
      $('h3', el).textContent = name;
      $('p', el).textContent = desc;
      $('.price', el).textContent = `${it.p} ${t('uah')}`;
      grid.appendChild(el);
    });
  }

  function renderGallery() {
    const g = $('#gallery-grid');
    g.innerHTML = '';
    GALLERY.forEach(([id, uk, en], i) => {
      const f = document.createElement('figure');
      f.className = 'reveal-item';
      f.style.transitionDelay = i * 80 + 'ms';
      const img = document.createElement('img');
      img.loading = 'lazy';
      img.src = U(id, i % 5 === 0 ? 900 : 500);
      img.alt = lang === 'uk' ? uk : en;
      img.dataset.uk = uk; img.dataset.en = en;
      hideBroken(img);
      f.appendChild(img);
      g.appendChild(f);
      observe(f);
    });
  }

  function renderReviews() {
    const r = $('#reviews-grid');
    r.innerHTML = '';
    REVIEWS.forEach((rv, i) => {
      const d = document.createElement('div');
      d.className = 'review reveal-item';
      d.style.transitionDelay = i * 120 + 'ms';
      d.innerHTML = `<div class="stars" aria-label="5/5">★★★★★</div><p></p><b></b>`;
      $('p', d).textContent = '“' + rv[lang] + '”';
      $('b', d).textContent = rv.n;
      r.appendChild(d);
      observe(d);
    });
  }

  function updateStatus() {
    const now = new Date();
    // Kyiv local time regardless of the visitor's timezone
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Kyiv', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(now);
    const wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.find(p => p.type === 'weekday').value);
    const h = +parts.find(p => p.type === 'hour').value % 24 + (+parts.find(p => p.type === 'minute').value) / 60;
    const [o, c] = HOURS[wd];
    const open = h >= o && h < c;
    const el = $('#open-status');
    el.textContent = '● ' + t(open ? 'open' : 'closed');
    el.className = 'open-status ' + (open ? 'open' : 'closed');
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.title = t('doc.title');
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    $('#lang').textContent = lang === 'uk' ? 'EN' : 'UK';
    renderTabs(); renderMenu();
    document.querySelectorAll('#gallery-grid img').forEach(i => { i.alt = i.dataset[lang]; });
    renderReviews();
    updateStatus();
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  /* init */
  $('#lang').addEventListener('click', () => { lang = lang === 'uk' ? 'en' : 'uk'; applyLang(); });
  const header = $('#header'), nav = $('#nav'), burger = $('#burger');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  burger.addEventListener('click', () => {
    const o = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', o);
    if (o) header.classList.add('scrolled');
  });
  nav.addEventListener('click', e => { if (e.target.tagName === 'A') { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });

  $('#year').textContent = new Date().getFullYear();
  document.querySelectorAll('.reveal').forEach(observe);
  renderGallery();
  applyLang();
  setInterval(updateStatus, 60000);
})();
