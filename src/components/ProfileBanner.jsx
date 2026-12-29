import { useEffect, useRef } from 'react';
import { BANNER, drawBanner, loadFonts } from '../core/banner.js';

// A chosen design where the banner sits on the sample profile, with a hole for the photo.
export default function ProfileBanner({ design, words }) {
  const canvas = useRef(null);
  useEffect(() => {
    let stale = false;
    loadFonts(Object.values(words).join('')).finally(() => {
      if (stale) return;
      drawBanner(canvas.current, { ...words, design });
      const context = canvas.current.getContext('2d');
      context.globalCompositeOperation = 'destination-out';
      context.beginPath();
      context.arc(155, 378, 100, 0, Math.PI * 2);
      context.fill();
      context.globalCompositeOperation = 'source-over';
    });
    return () => { stale = true; };
  }, [design, words]);
  return <canvas ref={canvas} width={BANNER.width} height={BANNER.height} aria-hidden="true" />;
}
