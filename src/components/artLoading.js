// Illustrations: fetch the other pages' hero pictures ahead of time, and fade in late ones.
import banner from '../assets/banner/hero.webp';
import ats from '../assets/home/ats-hero.webp';
import letter from '../assets/home/letter-hero.webp';
import passport from '../assets/home/passport-hero.webp';
import photo from '../assets/home/photo-hero.webp';
import summary from '../assets/home/summary-hero.webp';

const heroes = [banner, photo, passport, ats, summary, letter];
const LATE = 250; // ms after an <img> appears; quicker ones are shown as they are

export default function startArtLoading() {
  // Fade a hero picture that arrives noticeably after its page.
  const since = new WeakMap();
  const isHero = (node) => node.tagName === 'IMG' && heroes.some((src) => node.getAttribute('src') === src);
  new MutationObserver(() => {
    for (const img of document.images) if (!since.has(img) && isHero(img)) since.set(img, performance.now());
  }).observe(document.getElementById('root'), { childList: true, subtree: true });
  document.addEventListener('load', ({ target }) => {
    if (since.has(target) && performance.now() - since.get(target) > LATE) {
      target.animate([{ opacity: 0 }, { opacity: 1 }], 300);
    }
  }, true);

  // Not on a slow or data-saving connection.
  const { saveData, effectiveType = '' } = navigator.connection || {};
  if (saveData || effectiveType.includes('2g')) return;
  const fetchAll = () => heroes.forEach((src) => {
    const image = new Image();
    image.fetchPriority = 'low';
    image.src = src;
  });
  const later = () => (window.requestIdleCallback || setTimeout)(fetchAll);
  if (document.readyState === 'complete') later();
  else window.addEventListener('load', later, { once: true });
}
