import { useEffect, useRef, useState } from 'react';
import { BANNER, drawBanner, loadFonts } from '../core/banner.js';
import { useT } from './i18n.jsx';

// A part can be moved, but its middle always stays on the banner.
function clamp(box, move, dx, dy) {
  const [x, y, w, h] = box;
  const cx = x + w / 2;
  const cy = y + h / 2;
  return [
    Math.round(move[0] + Math.min(Math.max(dx, -cx), BANNER.width - cx)),
    Math.round(move[1] + Math.min(Math.max(dy, -cy), BANNER.height - cy)),
  ];
}

// The live preview. The words, the photo and the drawing can be dragged, or moved with the arrow keys.
export default function BannerCanvas({ canvas, banner, moves, onMove, selected, onSelect, onDraw, safe }) {
  const tr = useT();
  const boxes = useRef({});
  const drag = useRef(null);
  const last = useRef('name');
  const [over, setOver] = useState(false);
  const [drawn, setDrawn] = useState({});

  useEffect(() => {
    let stale = false;
    const words = [banner.name, banner.title, banner.slogan, ...(banner.skills || [])].join('');
    loadFonts(words).finally(() => {
      if (stale) return;
      boxes.current = drawBanner(canvas.current, { ...banner, moves });
      setDrawn(boxes.current);
      onDraw?.();
    });
    return () => { stale = true; };
  }, [canvas, banner, moves, onDraw]);

  // Pointer position in banner pixels.
  const at = (event) => {
    const rect = canvas.current.getBoundingClientRect();
    return [((event.clientX - rect.left) * BANNER.width) / rect.width, ((event.clientY - rect.top) * BANNER.height) / rect.height];
  };
  // Lines of words are thin on a phone, so a near miss counts and the closest part wins. The drawing is last.
  const hit = ([px, py]) => {
    const near = Object.entries(boxes.current)
      .filter(([, [x, y, w, h]]) => px >= x - 20 && px <= x + w + 20 && py >= y - 14 && py <= y + h + 14)
      .map(([key, [, y, , h]]) => [key, key === 'photo' ? -1 : key === 'art' ? Infinity : Math.abs(py - y - h / 2)]);
    return near.sort((a, b) => a[1] - b[1])[0]?.[0];
  };

  function down(event) {
    const point = at(event);
    const part = hit(point);
    if (!part) return;
    last.current = part;
    onSelect?.(part);
    drag.current = { part, point, box: boxes.current[part], move: moves[part] || [0, 0] };
    canvas.current.setPointerCapture(event.pointerId);
  }

  function move(event) {
    const point = at(event);
    if (!drag.current) {
      setOver(Boolean(hit(point)));
      return;
    }
    const { part, point: start, box, move: from } = drag.current;
    onMove({ ...moves, [part]: clamp(box, from, point[0] - start[0], point[1] - start[1]) });
  }

  const up = () => { drag.current = null; };

  function key(event) {
    const step = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[event.key];
    const box = boxes.current[last.current];
    if (!step || !box) return;
    event.preventDefault();
    onMove({ ...moves, [last.current]: clamp(box, moves[last.current] || [0, 0], ...step) });
  }

  // The outline of the chosen part and the safe area are shown over the canvas, never drawn on it.
  const place = ([x, y, w, h]) => ({
    left: `${(x / BANNER.width) * 100}%`, top: `${(y / BANNER.height) * 100}%`,
    width: `${(w / BANNER.width) * 100}%`, height: `${(h / BANNER.height) * 100}%`,
  });

  return (
    <>
      <canvas ref={canvas} width={BANNER.width} height={BANNER.height} className={over ? 'over' : ''} tabIndex={0}
        role="application" aria-label={tr('Banner preview')}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={key} />
      {drawn[selected] && <span className="cs-picked" aria-hidden="true" style={place(drawn[selected])} />}
      {safe && (
        <>
          <span className="cs-safe" aria-hidden="true" style={place([BANNER.width * 0.25, 24, BANNER.width * 0.71, BANNER.height - 48])} />
          <span className="cs-face" aria-hidden="true">{tr('Profile photo')}</span>
        </>
      )}
    </>
  );
}
