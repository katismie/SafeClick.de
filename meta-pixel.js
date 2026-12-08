(() => {
  const scriptTag = document.currentScript;
  const pixelId = scriptTag.dataset.pixelId;
  if (!/^\d{10,20}$/.test(pixelId ?? '')) return;

  let initialized = false;
  let consent = false;
  let pageViewSent = false;

  function trackPageView() {
    if (!consent || pageViewSent || typeof window.fbq?.callMethod !== 'function') return;
    window.fbq('track', 'PageView');
    pageViewSent = true;
  }

  function updateConsent(nextConsent) {
    if (consent === nextConsent) return;
    consent = nextConsent;
    if (!consent) {
      window.fbq?.('consent', 'revoke');
      return;
    }

    if (!initialized) {
      const fbq = (...args) => fbq.callMethod ? fbq.callMethod(...args) : fbq.queue.push(args);
      fbq.push = fbq;
      fbq.queue = [];
      fbq.loaded = true;
      fbq.version = '2.0';
      window.fbq = window._fbq = fbq;
      fbq('consent', 'grant');
      fbq('set', 'autoConfig', false, pixelId);
      fbq('init', pixelId);
      const loader = document.createElement('script');
      loader.async = true;
      loader.src = 'https://connect.facebook.net/en_US/fbevents.js';
      loader.addEventListener('load', trackPageView, {once: true});
      document.head.append(loader);
      initialized = true;
    } else {
      window.fbq('consent', 'grant');
      trackPageView();
    }
  }

  function syncConsent() {
    updateConsent(window.Cookiebot?.hasResponse === true && window.Cookiebot.consent?.marketing === true);
  }

  for (const event of ['CookiebotOnConsentReady', 'CookiebotOnAccept', 'CookiebotOnDecline']) {
    window.addEventListener(event, syncConsent);
  }
  document.addEventListener('click', event => {
    if (event.target instanceof Element && event.target.closest('[data-cookie-action="withdraw"]')) {
      updateConsent(false);
    }
  }, {capture: true});
  syncConsent();
})();
