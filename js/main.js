/* Shared, buildless site behaviour. No Google request is made before consent. */
(() => {
  'use strict';
  const measurementId = 'G-VFSVR7SSFW';
  const storageKey = 'aw-analytics-consent-v1';
  const maxAge = 180 * 24 * 60 * 60 * 1000;
  const banner = document.getElementById('analytics-consent');
  const notice = document.getElementById('privacy-notice');
  const status = document.getElementById('analytics-status');
  const pageKey = document.body.dataset.page;
  const pageKeys = new Set(['home', 'research', 'teaching', 'cv']);
  const linkIds = new Set(['linkedin', 'scholar', 'cv', 'press', 'book']);
  const localPreview = location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  const browserOptOut = navigator.globalPrivacyControl === true;
  let choice = null;
  let started = false;
  let lastFocus = null;

  function readChoice() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (saved && saved.version === 1 && ['granted', 'denied'].includes(saved.choice)
          && Number.isFinite(saved.updatedAt) && Date.now() >= saved.updatedAt
          && Date.now() - saved.updatedAt < maxAge) return saved.choice;
    } catch (_) { /* A blocked local store never implies consent. */ }
    return null;
  }

  function remember(value) {
    choice = value;
    try { localStorage.setItem(storageKey, JSON.stringify({version: 1, choice: value, updatedAt: Date.now()})); }
    catch (_) { /* The choice remains valid for this page only. */ }
  }

  function mayMeasure() {
    return choice === 'granted' && !localPreview && !browserOptOut;
  }

  function pageLocation() { return location.origin + location.pathname; }
  function referrerOrigin() {
    try { return document.referrer ? new URL(document.referrer).origin + '/' : ''; }
    catch (_) { return ''; }
  }

  function startAnalytics() {
    if (started || !mayMeasure()) return;
    started = true;
    window['ga-disable-' + measurementId] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'denied', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    window.gtag('consent', 'update', {analytics_storage: 'granted'});
    window.gtag('js', new Date());
    window.gtag('set', {
      page_location: pageLocation(), page_referrer: referrerOrigin(),
      allow_google_signals: false, allow_ad_personalization_signals: false
    });
    window.gtag('config', measurementId, {
      send_page_view: false, page_location: pageLocation(), page_referrer: referrerOrigin(),
      allow_google_signals: false, allow_ad_personalization_signals: false,
      cookie_expires: 15552000, cookie_update: false
    });
    window.gtag('event', 'page_view', {
      page_location: pageLocation(), page_referrer: referrerOrigin(), page_title: document.title
    });
    const tag = document.createElement('script');
    tag.id = 'google-analytics-tag';
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.appendChild(tag);
  }

  function clearAnalyticsCookies() {
    const names = document.cookie.split(';').map(part => part.trim().split('=')[0]).filter(name => /^_ga(?:_|$)|^_gid$|^_gat/.test(name));
    const domains = ['', location.hostname, '.' + location.hostname];
    const labels = location.hostname.split('.');
    for (let i = 1; i < labels.length - 1; i++) domains.push('.' + labels.slice(i).join('.'));
    const paths = new Set(['/']);
    const segments = location.pathname.split('/').filter(Boolean);
    for (let i = 1; i <= segments.length; i++) paths.add('/' + segments.slice(0, i).join('/') + '/');
    for (const name of names) for (const domain of domains) for (const path of paths) {
      document.cookie = name + '=; Max-Age=0; Path=' + path + (domain ? '; Domain=' + domain : '') + '; SameSite=Lax';
    }
  }

  function hideBanner() {
    banner.hidden = true;
    document.body.classList.remove('consent-visible');
  }

  function updateStatus() {
    if (browserOptOut) status.textContent = 'Your browser privacy preference keeps analytics off.';
    else if (localPreview) status.textContent = 'Analytics is disabled in this local preview.';
    else if (choice === 'granted') status.textContent = 'Your choice: analytics allowed. You can withdraw your consent below.';
    else if (choice === 'denied') status.textContent = 'Your choice: analytics declined.';
    else status.textContent = 'Analytics is off until you choose to allow it.';
    document.querySelectorAll('[data-consent="granted"]').forEach(button => { button.disabled = browserOptOut; });
  }

  function setChoice(value) {
    const wasStarted = started;
    remember(value);
    hideBanner();
    updateStatus();
    if (value === 'granted') startAnalytics();
    else {
      window['ga-disable-' + measurementId] = true;
      clearAnalyticsCookies();
      // Reload removes the previously authorised Google library and its listeners.
      if (wasStarted) { location.reload(); return; }
    }
    const focusTarget = lastFocus && document.contains(lastFocus) ? lastFocus : document.getElementById('main-content');
    if (focusTarget) focusTarget.focus({preventScroll: true});
  }

  choice = readChoice();
  document.querySelectorAll('[data-consent-panel]').forEach(panel => { panel.hidden = false; });
  document.querySelectorAll('[data-consent]').forEach(button => {
    button.addEventListener('click', () => setChoice(button.dataset.consent));
  });
  document.querySelectorAll('[data-privacy-link]').forEach(link => {
    link.addEventListener('click', () => { lastFocus = link; notice.open = true; });
  });
  if (!choice && !localPreview && !browserOptOut) {
    banner.hidden = false;
    document.body.classList.add('consent-visible');
  }
  updateStatus();
  startAnalytics();

  document.addEventListener('click', event => {
    const anchor = event.target.closest('a');
    if (!anchor || !mayMeasure() || !started || typeof window.gtag !== 'function') return;
    if (linkIds.has(anchor.dataset.analytics)) {
      window.gtag('event', 'academic_link_click', {link_id: anchor.dataset.analytics, page_key: pageKey, transport_type: 'beacon'});
    } else if (pageKeys.has(anchor.dataset.destination)) {
      window.gtag('event', 'academic_navigation', {destination: anchor.dataset.destination, page_key: pageKey, transport_type: 'beacon'});
    }
  });
})();
