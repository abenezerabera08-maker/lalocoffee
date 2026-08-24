/* Cookie consent + analytics loader.
   Consent is stored in localStorage under "lalo-consent" as {"analytics": true|false}.
   Analytics (GA4 via gtag) is ONLY loaded after the visitor accepts.
   swap-in GTM later by replacing the loader below with your GTM snippet and
   pushing consent state via gtag('consent', ...) — the window.laloConsent API stays the same. */
(function () {
  'use strict';

  var KEY = 'lalo-consent';
  var GA_ID = 'G-XXXXXXXXXX'; /* TODO(owner): replace with your GA4 measurement ID, then deploy. Until then no analytics load. */
  var loaded = false;

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      return { analytics: parsed.analytics === true };
    } catch (e) { return null; }
  }

  function save(value) {
    try { localStorage.setItem(KEY, JSON.stringify(value)); } catch (e) {}
  }

  var state = read();

  window.laloConsent = {
    get: function () { return state; },
    hasAnalytics: function () { return !!(state && state.analytics); }
  };

  function loadAnalytics() {
    if (loaded) return;
    loaded = true;
    if (!GA_ID || GA_ID.indexOf('XXXXXXXXXX') !== -1) return;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', GA_ID, {
      anonymize_ip: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_flags: 'SameSite=None;Secure'
    });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
    document.head.appendChild(s);
  }

  function setConsent(value) {
    state = value;
    save(value);
    if (value.analytics) loadAnalytics();
  }

  function hideBanner() {
    var banner = document.getElementById('consent-banner');
    if (banner) banner.hidden = true;
  }

  function openModal() {
    var modal = document.getElementById('consent-modal');
    var box = document.getElementById('consent-analytics');
    if (!modal) return;
    if (box) box.checked = !!(state && state.analytics);
    modal.hidden = false;
    var saveBtn = document.getElementById('consent-save');
    if (saveBtn) saveBtn.focus();
  }

  function closeModal() {
    var modal = document.getElementById('consent-modal');
    if (modal) modal.hidden = true;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var banner = document.getElementById('consent-banner');
    if (!state && banner) banner.hidden = false;

    document.querySelectorAll('[data-consent]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setConsent({ analytics: btn.getAttribute('data-consent') === 'all' });
        hideBanner();
      });
    });

    var manage = document.getElementById('consent-manage');
    if (manage) manage.addEventListener('click', openModal);

    var prefs = document.getElementById('cookie-prefs');
    if (prefs) prefs.addEventListener('click', openModal);

    var save = document.getElementById('consent-save');
    if (save) save.addEventListener('click', function () {
      var box = document.getElementById('consent-analytics');
      setConsent({ analytics: box ? box.checked : false });
      closeModal();
      hideBanner();
    });

    var cancel = document.getElementById('consent-cancel');
    if (cancel) cancel.addEventListener('click', closeModal);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
    });

    if (state && state.analytics) loadAnalytics();
  });
})();
