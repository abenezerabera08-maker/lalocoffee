(function () {
  try {
    var theme = localStorage.getItem('lalo-theme');
    if (!theme && window.matchMedia) {
      theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
    var lang = localStorage.getItem('lalo-lang');
    if (lang === 'am' || lang === 'en') {
      document.documentElement.setAttribute('lang', lang);
    }
  } catch (e) {}
})();
