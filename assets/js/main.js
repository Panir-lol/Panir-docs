/* ============================================================
   Panir.lol Bot Docs — اسکریپت مشترک
   تم، سایدبار موبایل، کپی کد، هایلایت، جستجو
   ============================================================ */
(function () {
  'use strict';

  /* ---------- تم ---------- */
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('panir-theme'); } catch (e) {}
  if (saved) root.setAttribute('data-theme', saved);

  function setTheme(t) {
    root.setAttribute('data-theme', t);
    try { localStorage.setItem('panir-theme', t); } catch (e) {}
    updateThemeIcon();
  }
  function updateThemeIcon() {
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    var dark = root.getAttribute('data-theme') !== 'light';
    btn.innerHTML = dark ? ICON_SUN : ICON_MOON;
    btn.title = dark ? 'تم روشن' : 'تم تیره';
  }

  var ICON_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></svg>';
  var ICON_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>';

  document.addEventListener('DOMContentLoaded', function () {
    var toggle = document.getElementById('theme-toggle');
    if (toggle) toggle.addEventListener('click', function () {
      setTheme(root.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
    });
    updateThemeIcon();
  });

  /* ---------- سایدبار موبایل ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    var sidebar = document.querySelector('.sidebar');
    var menuBtn = document.getElementById('menu-toggle');
    var backdrop = document.getElementById('sidebar-backdrop');
    if (menuBtn && sidebar) {
      menuBtn.addEventListener('click', function () {
        var open = sidebar.classList.toggle('open');
        if (backdrop) backdrop.classList.toggle('show', open);
      });
      if (backdrop) backdrop.addEventListener('click', function () {
        sidebar.classList.remove('open');
        backdrop.classList.remove('show');
      });
    }
    /* بستن منو بعد از کلیک روی لینک در موبایل */
    if (sidebar) {
      sidebar.addEventListener('click', function (e) {
        if (e.target.closest('a') && window.innerWidth <= 1024) {
          sidebar.classList.remove('open');
          if (backdrop) backdrop.classList.remove('show');
        }
      });
    }
  });

  /* ---------- هایلایت سینتکس ---------- */
  function hlJs(s) {
    return s.replace(
      /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(`(?:[^`\\]|\\[\s\S])*`|'(?:[^'\\\n]|\\[\s\S])*'|"(?:[^"\\\n]|\\[\s\S])*")|\b(const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|new|class|extends|import|from|export|default|try|catch|finally|throw|async|await|typeof|instanceof|of|in|this|null|undefined|true|false)\b|\b(0x[0-9a-fA-F]+|\d+(?:\.\d+)?)\b/g,
      function (m, com, str, kw, num) {
        if (com) return '<span class="tk-com">' + com + '</span>';
        if (str) return '<span class="tk-str">' + str + '</span>';
        if (kw) return '<span class="tk-kw">' + kw + '</span>';
        if (num) return '<span class="tk-num">' + num + '</span>';
        return m;
      }
    );
  }
  function hlPy(s) {
    return s.replace(
      /(#[^\n]*)|('''[\s\S]*?'''|"""[\s\S]*?"""|'(?:[^'\\\n]|\\[\s\S])*'|"(?:[^"\\\n]|\\[\s\S])*")|\b(def|return|if|elif|else|for|while|import|from|class|try|except|finally|raise|with|as|async|await|lambda|yield|pass|break|continue|in|not|and|or|is|True|False|None|self)\b|(@\w+)|\b(\d+(?:\.\d+)?)\b/g,
      function (m, com, str, kw, dec, num) {
        if (com) return '<span class="tk-com">' + com + '</span>';
        if (str) return '<span class="tk-str">' + str + '</span>';
        if (kw) return '<span class="tk-kw">' + kw + '</span>';
        if (dec) return '<span class="tk-fn">' + dec + '</span>';
        if (num) return '<span class="tk-num">' + num + '</span>';
        return m;
      }
    );
  }
  function hlJson(s) {
    return s.replace(
      /("(?:[^"\\]|\\[\s\S])*")(\s*:)?|(-?\d+(?:\.\d+)?)|\b(true|false|null)\b/g,
      function (m, str, colon, num, kw) {
        if (str) {
          var span = colon ? 'tk-key' : 'tk-str';
          return '<span class="' + span + '">' + str + '</span>' + (colon || '');
        }
        if (num) return '<span class="tk-num">' + num + '</span>';
        if (kw) return '<span class="tk-kw">' + kw + '</span>';
        return m;
      }
    );
  }
  function hlBash(s) {
    return s.replace(
      /(#[^\n]*)|('(?:[^'\n])*'|"(?:[^"\n])*")|\b(curl|npx|npm|node|python|pip|export|cd|git|wrangler|echo)\b|\b(-{1,2}[a-zA-Z-]+)\b/g,
      function (m, com, str, cmd, flag) {
        if (com) return '<span class="tk-com">' + com + '</span>';
        if (str) return '<span class="tk-str">' + str + '</span>';
        if (cmd) return '<span class="tk-fn">' + cmd + '</span>';
        if (flag) return '<span class="tk-key">' + flag + '</span>';
        return m;
      }
    );
  }
  function hlHttp(s) {
    return s.replace(
      /^(GET|POST|PATCH|PUT|DELETE|HEAD|OPTIONS)\b/m,
      '<span class="tk-fn">$1</span>'
    ).replace(/(\/v1[^\s"']*)/g, '<span class="tk-key">$1</span>');
  }

  var HIGHLIGHTERS = { js: hlJs, javascript: hlJs, py: hlPy, python: hlPy, json: hlJson, bash: hlBash, sh: hlBash, shell: hlBash, http: hlHttp };

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.code-block pre code[data-lang], pre[data-lang] code').forEach(function (code) {
      var pre = code.closest('pre');
      var lang = code.getAttribute('data-lang') || (pre && pre.getAttribute('data-lang')) || 'txt';
      var fn = HIGHLIGHTERS[lang];
      if (fn) {
        try {
          /* متن را escape می‌کنیم تا <و> و & به‌عنوان HTML تفسیر نشوند */
          var text = code.textContent
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
          code.innerHTML = fn(text);
        } catch (e) {}
      }
      pre.setAttribute('data-lang', lang);
      /* ساختن سرصفحه‌ی بلوک کد: برچسب زبان + دکمه کپی */
      var block = pre.parentElement;
      if (block && block.classList.contains('code-block') && !block.querySelector('.code-head')) {
        var head = document.createElement('div');
        head.className = 'code-head';
        head.innerHTML =
          '<span class="code-lang">' + lang + '</span>' +
          '<button class="copy-btn" type="button" aria-label="کپی">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>' +
          'کپی</button>';
        block.insertBefore(head, pre);
        head.querySelector('.copy-btn').addEventListener('click', function () {
          var text = code.textContent;
          copyText(text, this);
        });
      }
    });

    function copyText(text, btn) {
      function done() {
        var old = btn.innerHTML;
        btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="#9ece6a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>کپی شد';
        setTimeout(function () { btn.innerHTML = old; }, 1600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text); done(); });
      } else {
        fallbackCopy(text); done();
      }
    }
    function fallbackCopy(text) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
    }
  });

  /* ---------- جستجو ---------- */
  var SEARCH_INDEX = [
    { p: 'start.html', n: 'شروع به کار', items: [
      { t: 'پنیر چیست؟', a: 'panir-chist' },
      { t: 'آدرس‌های پایه‌ی پنیر', a: 'api-base' },
      { t: 'مسیرها و نسخه‌ی API', a: 'routes' },
      { t: 'شناسه‌ها (Snowflake)', a: 'snowflake' },
      { t: 'قواعد فیلدها', a: 'field-notation' },
      { t: 'پیش‌نیازها و کتابخانه‌ها', a: 'requirements' }
    ]},
    { p: 'create-bot.html', n: 'ساخت ربات', items: [
      { t: 'ربات و اپلیکیشن چیست؟', a: 'bot-app' },
      { t: 'ساخت ربات از داخل اپلیکیشن پنیر', a: 'create-ui' },
      { t: 'ساخت ربات با API', a: 'create-api' },
      { t: 'فرمت توکن بات', a: 'token-format' },
      { t: 'تنظیم پروفایل ربات', a: 'bot-profile' },
      { t: 'بازنشانی توکن', a: 'reset-token' },
      { t: 'نصب ربات در سرور', a: 'install-guild' },
      { t: 'حذف اپلیکیشن', a: 'delete-app' }
    ]},
    { p: 'auth.html', n: 'احراز هویت', items: [
      { t: 'طرح‌های Authorization', a: 'schemes' },
      { t: 'نگهداری امن توکن', a: 'token-safety' },
      { t: 'کارهایی که بات نمی‌تواند بکند', a: 'bot-limits' },
      { t: 'خطاهای رایج 401 و 403', a: 'auth-errors' },
      { t: 'احراز هویت روی گیت‌وی', a: 'gateway-auth' }
    ]},
    { p: 'messages.html', n: 'پیام‌ها', items: [
      { t: 'ارسال پیام', a: 'create-message' },
      { t: 'nonce و ارسال مطمئن', a: 'nonce' },
      { t: 'ویرایش و حذف پیام', a: 'edit-delete' },
      { t: 'واکنش‌ها (Reactions)', a: 'reactions' },
      { t: 'وضعیت در حال تایپ', a: 'typing' },
      { t: 'امبدها (Embeds)', a: 'embeds' },
      { t: 'دسترسی‌های لازم', a: 'permissions' }
    ]},
    { p: 'gateway.html', n: 'گیت‌وی', items: [
      { t: 'گیت‌وی چیست؟', a: 'gw-overview' },
      { t: 'چرخه‌ی اتصال', a: 'connection-flow' },
      { t: 'Hello و Heartbeat', a: 'heartbeat' },
      { t: 'Identify', a: 'identify' },
      { t: 'رویداد READY', a: 'ready' },
      { t: 'Resume و بازیابی سشن', a: 'resume' },
      { t: 'آپ‌کدها و کدهای بسته‌شدن', a: 'opcodes' },
      { t: 'شاردینگ', a: 'sharding' },
      { t: 'رویدادهای مهم برای ربات', a: 'events' },
      { t: 'اینتنت‌ها و کم‌کردن ترافیک', a: 'intents' }
    ]},
    { p: 'rate-limits.html', n: 'محدودیت نرخ', items: [
      { t: 'سیستم باکت', a: 'buckets' },
      { t: 'هدرهای Rate Limit', a: 'headers' },
      { t: 'پاسخ 429', a: 'response-429' },
      { t: 'محدودیت سراسری', a: 'global' },
      { t: 'رفتار صحیح با 429', a: 'handling' },
      { t: 'محدودیت‌های خاص گیت‌وی', a: 'gw-limits' }
    ]},
    { p: 'examples.html', n: 'مثال عملی', items: [
      { t: 'ارسال پیام با curl', a: 'curl' },
      { t: 'ربات Echo با Node.js', a: 'node-echo' },
      { t: 'ربات Echo با Python', a: 'py-echo' },
      { t: 'پاسخ با امبد', a: 'embed-reply' },
      { t: 'استقرار ربات', a: 'hosting' },
      { t: 'قدم‌های بعدی', a: 'next-steps' }
    ]}
  ];

  document.addEventListener('DOMContentLoaded', function () {
    var overlay = document.getElementById('search-overlay');
    var sidebarSearch = document.getElementById('sidebar-search');
    if (!overlay || !sidebarSearch) return;
    var input = overlay.querySelector('input');
    var results = overlay.querySelector('.search-results');

    function openSearch(initial) {
      overlay.classList.add('open');
      input.value = initial || '';
      render(initial || '');
      setTimeout(function () { input.focus(); }, 30);
    }
    function closeSearch() { overlay.classList.remove('open'); }

    function render(q) {
      q = (q || '').trim().toLowerCase();
      results.innerHTML = '';
      var hits = [];
      SEARCH_INDEX.forEach(function (page) {
        page.items.forEach(function (item) {
          var hay = (page.n + ' ' + item.t).toLowerCase();
          if (!q || hay.indexOf(q) !== -1) hits.push({ p: page.p, n: page.n, t: item.t, a: item.a });
        });
      });
      if (!hits.length) {
        results.innerHTML = '<div class="search-empty">نتیجه‌ای پیدا نشد — عبارت دیگری را امتحان کنید.</div>';
        return;
      }
      hits.slice(0, 24).forEach(function (h, i) {
        var a = document.createElement('a');
        a.className = 'search-result' + (i === 0 ? ' sel' : '');
        a.href = h.p + '#' + h.a;
        a.innerHTML = '<span class="r-title">' + h.t + '</span><span class="r-page">' + h.n + '</span>';
        a.addEventListener('click', closeSearch);
        results.appendChild(a);
      });
    }

    sidebarSearch.addEventListener('click', function () { openSearch(''); });
    overlay.addEventListener('click', function (e) { if (e.target === overlay) closeSearch(); });
    input.addEventListener('input', function () { render(input.value); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        var first = results.querySelector('.search-result');
        if (first) { window.location.href = first.getAttribute('href'); closeSearch(); }
      }
    });
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (overlay.classList.contains('open')) closeSearch(); else openSearch('');
      }
      if (e.key === 'Escape') closeSearch();
    });
  });
})();
