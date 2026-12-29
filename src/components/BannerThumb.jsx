import { useEffect, useRef } from 'react';
import { BANNER, drawBanner, loadFonts } from '../core/banner.js';

// A finished design with made-up words, for the gallery and the large view.
export default function BannerThumb({ design }) {
  const canvas = useRef(null);
  useEffect(() => {
    let stale = false;
    const shown = { name: 'Your Name', title: design.role, slogan: 'A short line about how you help' };
    loadFonts(Object.values(shown).join('')).finally(() => {
      if (!stale) drawBanner(canvas.current, { ...shown, design });
    });
    return () => { stale = true; };
  }, [design]);
  return <canvas ref={canvas} width={BANNER.width} height={BANNER.height} aria-hidden="true" />;
}
