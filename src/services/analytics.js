// NOW: Google Analytics 4, page views only. Never send anything the user typed.
import { GA_HOST, GA_ID } from '../core/config.js';

let started = false;

function gtag() {
  window.dataLayer.push(arguments);
}

function start() {
  if (started) return;
  started = true;
  window.dataLayer = window.dataLayer || [];
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.append(script);
  gtag('js', new Date());
}

export async function trackPage(path) {
  // Only the live site is counted, not local or test copies.
  if (!GA_ID || window.location.hostname !== GA_HOST) return;
  start();
  // The saved CV's id is left out of the address.
  const clean = path.replace(/^(\/editor\/[^/]+).*/, '$1');
  const page_location = `${window.location.origin}${clean}`;
  if (!window.gaReady) {
    gtag('config', GA_ID, {
      send_page_view: false, page_location,
      allow_google_signals: false, allow_ad_personalization_signals: false,
    });
    window.gaReady = true;
  } else {
    gtag('set', { page_location });
  }
  gtag('event', 'page_view', { page_location, page_title: clean });
}
