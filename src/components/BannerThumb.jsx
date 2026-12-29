import { useEffect, useRef } from 'react';
import { BANNER, drawBanner, loadFonts } from '../core/banner.js';

// A finished design with made-up words, for cards and the large view.
export default function BannerThumb({ design, words }) {
  const canvas = useRef(null);
  useEffect(() => {
    let stale = false;
    const shown = words || { name: design.person || 'Your Name', title: design.role, slogan: design.person ? '' : 'A short line about how you help' };
    loadFonts(Object.values(shown).join('')).finally(() => {
      if (!stale) drawBanner(canvas.current, { ...shown, design });
    });
    return () => { stale = true; };
  }, [design, words]);
  return <canvas ref={canvas} width={BANNER.width} height={BANNER.height} aria-hidden="true" />;
}
