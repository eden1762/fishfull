(function () {
  'use strict';

  var copy = {
    zh: {
      brand: 'FishFull 漁有料',
      kicker: 'SUSTAINABLE CATCH MAP',
      nav: [
        { label: '掃魚貨 QR', href: '#qr-demo' },
        { label: 'AR 看真魚', href: '/ar#fishfull-ar-stage' },
        { label: '我們的理念', href: '/pages/about.html' },
        { label: '主推魚', href: '/pages/fish.html' },
        { label: '去附近買魚', href: '/pages/map.html' },
        { label: '一起去釣魚', href: '/fishing' },
        { label: '零失敗食譜', href: '/pages/recipes.html' },
        { label: '十秒回饋', href: '/pages/feedback.html' }
      ],
      eyebrow: '台灣的海，日常的餐桌',
      headline: '認識一尾魚，走近一片海。',
      intro: '今天市場有什麼魚？牠從哪裡來，又適合怎麼料理？我們從魚貨來源、漁港與家常料理出發，陪你在日常買魚時，多認識一點台灣的海。',
      noSpin: '從下一次買魚開始，問問產地、漁法和當季漁獲。',
      qrTitle: '魚貨履歷｜掃一掃，認識這尾魚',
      qrBody: '這是魚貨履歷的示範。可以查看批次資訊、魚種特色、挑選方法及料理建議，也可以用 AR 認識魚的外型。',
      qrCta: '打開魚貨小卡 →',
      qrAlt: 'FishFull 漁有料魚貨履歷示範 QR Code',
      qrHref: '/catch',
      qrSteps: ['看批次履歷', '認識魚種', '學挑新鮮', '選料理方式', 'AR 看真魚'],
      visualTitle: '海邊的日常',
      visualText: '漁港連著市場，也連著每一戶人家的餐桌。認識魚的來處，是親近海洋的一種方式。',
      visualTags: ['魚貨履歷', 'AR 認魚', '附近買點', '店家 VR', '家常食譜'],
      actionTitle: '今天，想怎麼吃魚？',
      actionHint: '從認識魚種到市場採買，再到家裡開伙。依照你現在需要的資訊慢慢逛。',
      routeEyebrow: 'MARKET & TABLE',
      actions: [
        { tone: 'blue', href: '/catch', number: '01', title: '掃碼看魚貨', subtitle: '看看魚的來處', badge: '最快上手', description: '適合魚攤、店家與活動現場。客人掃一下，就能知道這批魚從哪來、怎麼挑、怎麼煮。' },
        { tone: 'orange', href: '/ar#fishfull-ar-stage', number: '02', title: 'AR 看真魚', subtitle: '認識魚的外型', badge: '手機必玩', description: '選擇魚種、旋轉模型，或開啟相機觀察魚身。' },
        { tone: 'pink', href: '/pages/fish.html', number: '03', title: '找想買的魚', subtitle: '從午仔魚開始', badge: '選魚不尷尬', description: '了解魚肉口感、適合份量，以及在魚攤可以怎麼問。' },
        { tone: 'blue', href: '/pages/map.html', number: '04', title: '附近買魚', subtitle: '走一趟市場或漁港', badge: '直接去買', description: '查看地址、導航及 VR 示範場景。' },
        { tone: 'orange', href: '/pages/recipes.html', number: '05', title: '家常魚食譜', subtitle: '三道家常魚料理', badge: '不翻車', description: '清蒸、乾煎或煮湯，依照家裡的材料挑一道菜。' },
        { tone: 'pink', href: '/pages/feedback.html', number: '06', title: '十秒回饋', subtitle: '聊聊你的買魚經驗', badge: '快速記錄', description: '買了什麼魚？有哪個地方不太清楚？歡迎留下你的想法。' }
      ],
      stats: [
        { value: '1 掃', label: '開啟完整魚貨小卡' },
        { value: 'AR', label: '看清魚種實際外型' },
        { value: 'VR', label: '先逛合作店家場景' }
      ]
    },
    en: {
      brand: 'FishFull',
      kicker: 'SUSTAINABLE CATCH MAP',
      nav: [
        { label: 'Scan Catch QR', href: '#qr-demo' },
        { label: 'View Fish in AR', href: '/ar#fishfull-ar-stage' },
        { label: 'Our Idea', href: '/pages/about.html' },
        { label: 'Featured Fish', href: '/pages/fish.html' },
        { label: 'Buy Nearby', href: '/pages/map.html' },
        { label: 'Go Fishing Together', href: '/fishing' },
        { label: 'Easy Recipes', href: '/pages/recipes.html' },
        { label: 'Quick Feedback', href: '/pages/feedback.html' }
      ],
      eyebrow: 'TAIWAN · SEAFOOD · EVERYDAY LIFE',
      headline: 'Know the fish. Get closer to the sea.',
      intro: 'What is at the market today? Where did the fish come from, and how might we cook it? Explore Taiwan’s seafood, fishing harbors and everyday cooking with FishFull.',
      noSpin: 'Next time you buy fish, ask where it came from, how it was caught and what is in season.',
      qrTitle: 'Scan this catch QR demo',
      qrBody: 'The demo catch page includes batch history, species highlights, freshness checks, cooking ideas, and a one-tap AR view of the fish.',
      qrCta: 'Open the catch card →',
      qrAlt: 'FishFull demo catch traceability QR code',
      qrHref: '/catch',
      qrSteps: ['Catch history', 'Species guide', 'Freshness check', 'Cooking ideas', 'AR fish view'],
      visualTitle: 'Life by the harbor',
      visualText: 'Harbors connect markets with our kitchens. Knowing where our fish comes from is one way to get closer to the sea.',
      visualTags: ['Catch history', 'AR fish view', 'Nearby spots', 'Store VR', 'Easy recipes'],
      actionTitle: 'What shall we cook today?',
      actionHint: 'Find a fish, visit a market, or choose a recipe. Start with what you need today.',
      routeEyebrow: 'START HERE',
      actions: [
        { tone: 'blue', href: '/catch', number: '01', title: 'Scan the Catch', subtitle: 'History, species, freshness, and cooking in one place', badge: 'Fastest start', description: 'Made for seafood counters, shops, and events. One scan gives shoppers a clear, useful catch story.' },
        { tone: 'orange', href: '/ar#fishfull-ar-stage', number: '02', title: 'View Fish in AR', subtitle: 'A clean full-fish view with nothing covering the model', badge: 'Phone favorite', description: 'Pick a species, rotate the full fish, then open the camera and place it in your space. No info cards blocking the view.' },
        { tone: 'pink', href: '/pages/fish.html', number: '03', title: 'Find a Fish', subtitle: 'Start with one featured catch for today', badge: 'Easy choice', description: 'Use flavor, portions, counter questions, and recipe pairings to make seafood shopping feel less intimidating.' },
        { tone: 'blue', href: '/pages/map.html', number: '04', title: 'Buy Seafood Nearby', subtitle: 'Explore markets, restaurants, ports, and fish markets with VR demos', badge: 'Go get it', description: 'Open a shop card, try its walk-through demo, then launch directions when you are ready to visit.' },
        { tone: 'orange', href: '/pages/recipes.html', number: '05', title: 'Everyday Fish Recipes', subtitle: 'Steam, pan-fry, or make soup tonight', badge: 'Low-stress cooking', description: 'Knowing the cooking plan before you buy turns “I cannot cook fish” into “I can make this tonight.”' },
        { tone: 'pink', href: '/pages/feedback.html', number: '06', title: 'Leave Quick Feedback', subtitle: 'Share one honest seafood-shopping note', badge: 'Quick check-in', description: 'Help seafood sellers learn which details made the choice easier and what shoppers want next.' }
      ],
      stats: [
        { value: '1 scan', label: 'Open the full catch card' },
        { value: 'AR', label: 'See the real species shape' },
        { value: 'VR', label: 'Preview a partner spot' }
      ]
    }
  };

  function lang() {
    return window.SCMLanguage ? window.SCMLanguage.current() : (localStorage.getItem('scm-language') === 'en' ? 'en' : 'zh');
  }

  function escapeHtml(value) {
    return window.SCMLanguage ? window.SCMLanguage.escapeHtml(value) : String(value).replace(/[&<>"']/g, function (ch) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]; });
  }

  function logoAlt(currentLang) {
    return currentLang === 'en' ? 'FishFull official logo' : 'FishFull 漁有料官方商標';
  }

  function navTemplate(items) {
    return items.map(function (item) {
      return '<a href="' + escapeHtml(item.href) + '">' + escapeHtml(item.label) + '</a>';
    }).join('');
  }

  function actionsTemplate(actions) {
    return actions.map(function (item) {
      return [
        '<article class="route-card route-' + escapeHtml(item.tone) + '">',
          '<span class="route-number" aria-hidden="true">' + escapeHtml(item.number) + '</span>',
          '<div class="route-content"><h3><a class="editorial-route-link" href="' + escapeHtml(item.href) + '">' + escapeHtml(item.title) + ' <span aria-hidden="true">→</span></a></h3>',
          '<p class="route-subtitle">' + escapeHtml(item.subtitle) + '</p>',
          '<p>' + escapeHtml(item.description) + '</p></div>',
        '</article>'
      ].join('');
    }).join('');
  }

  function statsTemplate(stats) {
    return stats.map(function (item) {
      return '<div class="stat-pill"><strong>' + escapeHtml(item.value) + '</strong><span>' + escapeHtml(item.label) + '</span></div>';
    }).join('');
  }

  function tagsTemplate(tags) {
    return tags.map(function (tag) {
      return '<span>' + escapeHtml(tag) + '</span>';
    }).join('');
  }

  function qrStepsTemplate(steps) {
    return steps.map(function (step) {
      return '<span>' + escapeHtml(step) + '</span>';
    }).join('');
  }

  function qrDemoTemplate(text) {
    return [
      '<section class="qr-demo-card" id="qr-demo" aria-label="' + escapeHtml(text.qrTitle) + '">',
        '<a class="qr-image-link" href="' + escapeHtml(text.qrHref) + '" aria-label="' + escapeHtml(text.qrCta) + '">',
          '<img src="/assets/fishfull-demo-qr.svg?v=20260710" width="164" height="164" loading="eager" decoding="async" alt="' + escapeHtml(text.qrAlt) + '">',
        '</a>',
        '<div class="qr-demo-copy">',
          '<p class="qr-label">CATCH QR DEMO</p>',
          '<h2>' + escapeHtml(text.qrTitle) + '</h2>',
          '<p>' + escapeHtml(text.qrBody) + '</p>',
          '<div class="qr-step-row">' + qrStepsTemplate(text.qrSteps) + '</div>',
          '<a class="qr-demo-link" href="' + escapeHtml(text.qrHref) + '">' + escapeHtml(text.qrCta) + '</a>',
        '</div>',
      '</section>'
    ].join('');
  }

  function harborPhotoTemplate(currentLang) {
    var zh = currentLang !== 'en';
    return [
      '<figure class="harbor-photo">',
        '<img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/2021_Wang_Hai_Xiang_Fishing_Port_in_Keelung_d.jpg/960px-2021_Wang_Hai_Xiang_Fishing_Port_in_Keelung_d.jpg" width="960" height="640" fetchpriority="high" decoding="async" referrerpolicy="no-referrer" alt="' + (zh ? '基隆望海巷漁港，山腳下的港灣與漁船' : 'Fishing boats in Wang Hai Xiang harbor, Keelung, Taiwan') + '">',
        '<figcaption>' + (zh ? '基隆・望海巷漁港（2021）' : 'Wang Hai Xiang harbor, Keelung (2021)') + ' · <a href="https://commons.wikimedia.org/wiki/File:2021_Wang_Hai_Xiang_Fishing_Port_in_Keelung_d.jpg">Taiwankengo / Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></figcaption>',
      '</figure>'
    ].join('');
  }

  function setMeta(text, currentLang) {
    document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-Hant';
    document.title = currentLang === 'en' ? 'FishFull | Catch QR, AR fish view, seafood spots' : 'FishFull 漁有料｜魚貨履歷、AR 看魚、附近買魚';
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', text.intro);
  }

  function render() {
    var root = document.getElementById('root');
    if (!root) return;
    var currentLang = lang();
    var text = copy[currentLang] || copy.zh;
    setMeta(text, currentLang);
    root.innerHTML = [
      '<div class="page-home">',
        '<header class="site-nav" aria-label="Main navigation">',
          '<a class="brand-mark" href="/" aria-label="' + escapeHtml(text.brand) + '">',
            '<span class="fishfull-logo-mark home-brand-logo"><img src="/fishfull.jpg" width="44" height="44" loading="eager" decoding="async" alt="' + escapeHtml(logoAlt(currentLang)) + '"></span>',
            '<span class="brand-text"><span class="brand-kicker">' + escapeHtml(text.kicker) + '</span><strong>' + escapeHtml(text.brand) + '</strong></span>',
          '</a>',
          '<nav class="nav-links" aria-label="Homepage links">' + navTemplate(text.nav) + '</nav>',
        '</header>',
        '<main class="home-hero">',
          '<section class="hero-copy" aria-labelledby="home-title">',
            '<p class="eyebrow">' + escapeHtml(text.eyebrow) + '</p>',
            '<h1 id="home-title">' + escapeHtml(text.headline) + '</h1>',
            '<p class="hero-intro">' + escapeHtml(text.intro) + '</p>',
            '<div class="no-spin-note">' + escapeHtml(text.noSpin) + '</div>',
            '<a class="editorial-about-link" href="/idea">' + (currentLang === 'en' ? 'Meet FishFull' : '認識漁有料與我們的理念') + ' <span aria-hidden="true">→</span></a>',
          '</section>',
          '<section class="coast-panel" aria-label="' + escapeHtml(text.visualTitle) + '">',
            harborPhotoTemplate(currentLang),
            '<div class="coast-card"><h2>' + escapeHtml(text.visualTitle) + '</h2><p>' + escapeHtml(text.visualText) + '</p></div>',
          '</section>',
          qrDemoTemplate(text),
          '<section class="route-panel" aria-labelledby="route-title">',
            '<div class="route-heading"><p class="eyebrow">' + escapeHtml(text.routeEyebrow) + '</p><h2 id="route-title">' + escapeHtml(text.actionTitle) + '</h2><p>' + escapeHtml(text.actionHint) + '</p></div>',
            '<div class="route-grid">' + actionsTemplate(text.actions) + '</div>',
          '</section>',
        '</main>',
      '</div>'
    ].join('');
  }

  function bindRoutes() {
    document.addEventListener('click', function (event) {
      var target = event.target.closest('[data-href]');
      if (!target) return;
      window.location.href = target.getAttribute('data-href');
    });
    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      var target = event.target.closest('.route-card[data-href]');
      if (!target) return;
      event.preventDefault();
      window.location.href = target.getAttribute('data-href');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    render();
    bindRoutes();
  });
  document.addEventListener('scm-language-change', render);
})();
