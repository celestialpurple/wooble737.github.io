document.getElementById('year').textContent = new Date().getFullYear();

(function () {
  var STORAGE_KEY = 'site-lang';
  var toggle = document.querySelector('.lang-toggle');
  var nodes = document.querySelectorAll('[data-i18n-en]');

  function applyLang(lang) {
    nodes.forEach(function (el) {
      var text = lang === 'ua'
        ? (el.getAttribute('data-i18n-ua') || el.getAttribute('data-i18n-en'))
        : el.getAttribute('data-i18n-en');
      el.textContent = text;
    });

    document.documentElement.setAttribute('lang', lang === 'ua' ? 'uk' : 'en');

    if (toggle) {
      toggle.querySelectorAll('.lang-btn').forEach(function (btn) {
        var isActive = btn.getAttribute('data-lang') === lang;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });
    }
  }

  function getStoredLang() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function setStoredLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* storage unavailable, ignore */
    }
  }

  var initialLang = getStoredLang() === 'ua' ? 'ua' : 'en';
  applyLang(initialLang);

  if (toggle) {
    toggle.addEventListener('click', function (event) {
      var btn = event.target.closest('.lang-btn');
      if (!btn) return;
      var lang = btn.getAttribute('data-lang');
      applyLang(lang);
      setStoredLang(lang);
    });
  }
})();
