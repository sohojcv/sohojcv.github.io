import { useEffect, useMemo, useRef, useState } from 'react';
import { adjustImage, drawFrame, exportFrame, saveBlob } from '../core/image.js';
import passportArt from '../assets/home/passport-hero.webp';
import { EndBanner, Hero, Questions, Steps } from '../components/ToolSections.jsx';
import { useT } from '../components/i18n.jsx';

const DPI = 300;
const sizes = [
  { id: '35x45', label: '35 × 45 mm (passport, visa)', w: 35, h: 45 },
  { id: '40x50', label: '40 × 50 mm (passport size)', w: 40, h: 50 },
  { id: '51x51', label: '2 × 2 inch (US)', w: 50.8, h: 50.8 },
  { id: '20x25', label: '20 × 25 mm (stamp size)', w: 20, h: 25 },
];
const presets = [
  ['bd', 'Bangladesh passport', '35x45'],
  ['us', 'US visa', '51x51'],
  ['schengen', 'Schengen visa', '35x45'],
  ['uk', 'UK passport', '35x45'],
  ['pp', 'Passport size', '40x50'],
  ['stamp', 'Stamp size', '20x25'],
];
const px = (mm) => Math.round((mm / 25.4) * DPI);
const startView = { zoom: 1, x: 0, y: 0 };
const startEdit = { turns: 0, flip: false };

const steps = [
  ['Upload photo', 'Choose or drag a clear photo from your device.'],
  ['Fit your face', 'Move and zoom until your head sits inside the oval.'],
  ['Download at 300 DPI', 'Save one photo, or a 4 × 6 sheet with several copies to print.'],
];
const questions = [
  ['What size is a passport or visa photo?', '35 × 45 mm is common for passports and many visas, and the US uses 2 × 2 inch. Rules change, so check the office you apply to.'],
  ['How do I use the oval guide?', 'Drag the photo and use Zoom until your whole head fits inside the oval. The guide is not printed.'],
  ['Can I print several photos on one sheet?', 'Yes. Download the 4 × 6 sheet and print it at actual size on 4 × 6 inch photo paper.'],
  ['Can this change the background colour?', 'No. Take the photo in front of a plain background of the colour the office asks for.'],
];

// Copies of one photo on 4 × 6 inch paper at 300 DPI, whichever way round fits more.
async function printSheet(photo) {
  const bitmap = await createImageBitmap(photo);
  const gap = 24;
  const count = (side, item) => Math.floor((side + gap) / (item + gap));
  const [W, H] = [[1800, 1200], [1200, 1800]].sort((a, b) => count(b[0], bitmap.width) * count(b[1], bitmap.height) - count(a[0], bitmap.width) * count(a[1], bitmap.height))[0];
  const cols = count(W, bitmap.width);
  const rows = count(H, bitmap.height);
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const context = canvas.getContext('2d');
  context.fillStyle = '#fff';
  context.fillRect(0, 0, W, H);
  const left = (W - cols * bitmap.width - (cols - 1) * gap) / 2;
  const top = (H - rows * bitmap.height - (rows - 1) * gap) / 2;
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const x = left + c * (bitmap.width + gap);
      const y = top + r * (bitmap.height + gap);
      context.drawImage(bitmap, x, y);
      context.strokeStyle = '#bbb';
      context.strokeRect(x - 0.5, y - 0.5, bitmap.width + 1, bitmap.height + 1);
    }
  }
  // Saved through exportFrame so that the file carries the 300 DPI mark.
  return exportFrame(canvas, { width: W, height: H, view: startView, fit: 'cover', dpi: DPI });
}

export default function PassportTool() {
  const tr = useT();
  const [preset, setPreset] = useState('bd');
  const [id, setId] = useState(sizes[0].id);
  const [image, setImage] = useState(null);
  const [view, setView] = useState(startView);
  const [edit, setEdit] = useState(startEdit);
  const [guide, setGuide] = useState(true);
  const [error, setError] = useState('');
  const [over, setOver] = useState(false);
  const canvas = useRef(null);
  const drag = useRef(null);
  const card = useRef(null);
  const size = sizes.find((s) => s.id === id);
  const width = px(size.w);
  const height = px(size.h);
  const source = useMemo(() => image && adjustImage(image, edit), [image, edit]);

  useEffect(() => {
    if (!source) return;
    canvas.current.width = 900;
    canvas.current.height = Math.round((900 * height) / width);
    drawFrame(canvas.current, source, view, 'cover');
  }, [source, view, width, height]);

  function apply([key, , sizeId]) {
    setPreset(key);
    setId(sizeId);
    setView(startView);
  }

  async function load(file) {
    if (!file) return;
    try {
      setImage(await createImageBitmap(file));
      setView(startView);
      setEdit(startEdit);
      setError('');
    } catch {
      setError('Could not read this image. Use a JPG or PNG file.');
    }
  }

  const move = (dx, dy) => setView((v) => ({ ...v, x: v.x + dx, y: v.y + dy }));

  function pointerMove(event) {
    if (!drag.current) return;
    const box = canvas.current.getBoundingClientRect();
    move((event.clientX - drag.current.x) / box.width, (event.clientY - drag.current.y) / box.height);
    drag.current = { x: event.clientX, y: event.clientY };
  }

  function keyDown(event) {
    const step = { ArrowLeft: [-0.02, 0], ArrowRight: [0.02, 0], ArrowUp: [0, -0.02], ArrowDown: [0, 0.02] }[event.key];
    if (!step) return;
    event.preventDefault();
    move(...step);
  }

  async function download(kind) {
    const options = { width, height, view, fit: 'cover', dpi: DPI };
    if (kind === 'png') saveBlob(await exportFrame(source, { ...options, type: 'image/png' }), `passport-${size.id}mm.png`);
    else {
      const photo = await exportFrame(source, options);
      if (kind === 'sheet') saveBlob(await printSheet(photo), `passport-${size.id}mm-4x6.jpg`);
      else saveBlob(photo, `passport-${size.id}mm.jpg`);
    }
  }

  return (
    <div className="home svc pt screen-only">
      <Hero
        title="Passport Photo"
        text="Crop a photo to the size you need. The image never leaves your device."
        ticks={['Passport and visa sizes', 'Oval face guide', '300 DPI for printing', 'No sign up']}
        art={<img className="tp-float" src={passportArt} fetchPriority="high" alt="" width="1152" height="864" />}
      />

      <div className="h-wrap">
        <div className="pt-card" ref={card}>
          <div className="pt-body">
            <div className="pt-controls">
              <label className="field">
                <span>{tr('Size')}</span>
                <select value={id} onChange={(e) => { setId(e.target.value); setPreset(''); setView(startView); }}>
                  {sizes.map((s) => <option key={s.id} value={s.id}>{tr(s.label)}</option>)}
                </select>
              </label>
              <h2>{tr('Presets')}</h2>
              <div className="pt-chips">
                {presets.map((p) => <button key={p[0]} type="button" aria-pressed={preset === p[0]} onClick={() => apply(p)}>{tr(p[1])}</button>)}
              </div>
              <h2>{tr('Image adjustment')}</h2>
              <label className="pt-check"><input type="checkbox" checked={guide} onChange={(e) => setGuide(e.target.checked)} />{tr('Show the oval face guide')}</label>
              <label className="pt-slider">
                <span>{tr('Zoom')}<b>{view.zoom}</b></span>
                <input type="range" min="1" max="4" step="0.01" value={view.zoom} onChange={(e) => setView({ ...view, zoom: Number(e.target.value) })} />
              </label>
              <div className="pt-actions">
                <button type="button" onClick={() => { setEdit({ ...edit, turns: (edit.turns + (edit.flip ? 3 : 1)) % 4 }); setView(startView); }}>{tr('Rotate 90°')}</button>
                <button type="button" aria-pressed={edit.flip} onClick={() => setEdit({ ...edit, flip: !edit.flip })}>{tr('Flip')}</button>
                <button type="button" onClick={() => setView(startView)}>{tr('Center')}</button>
              </div>
              <label
                className={`pt-drop${over ? ' over' : ''}`}
                onDragOver={(e) => { e.preventDefault(); setOver(true); }}
                onDragLeave={() => setOver(false)}
                onDrop={(e) => { e.preventDefault(); setOver(false); load(e.dataTransfer.files[0]); }}
              >
                <input type="file" accept="image/*" className="visually-hidden" onChange={(e) => { load(e.target.files[0]); e.target.value = ''; }} />
                <strong>{tr('Drag your image here or click to choose')}</strong>
                <span>JPG, PNG, WEBP</span>
              </label>
              {error && <p role="alert">{tr(error)}</p>}
            </div>

            <div className="pt-result">
              <h2>{tr('Preview')}</h2>
              <div className="pt-stage">
                {source ? (
                  <div className="pt-frame" style={{ aspectRatio: width / height, width: `min(100%, ${Math.round((380 * width) / height)}px)` }}>
                    <canvas
                      ref={canvas}
                      tabIndex={0}
                      aria-label={tr('Crop area. Drag or use the arrow keys to move the image.')}
                      onPointerDown={(e) => { drag.current = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); }}
                      onPointerMove={pointerMove}
                      onPointerUp={() => { drag.current = null; }}
                      onPointerCancel={() => { drag.current = null; }}
                      onKeyDown={keyDown}
                    />
                    {guide && <div className="face-guide" aria-hidden="true" />}
                  </div>
                ) : <p className="muted">{tr('Choose an image to see it here.')}</p>}
              </div>
              <dl className="pt-info">
                <div><dt>{tr('Dimensions')}</dt><dd>{size.w} × {size.h} mm · {width} × {height} px</dd></div>
                <div><dt>{tr('Resolution')}</dt><dd>{DPI} dpi</dd></div>
              </dl>
              <button type="button" className="h-btn solid" disabled={!source} onClick={() => download('jpg')}>{tr('Download JPG')}</button>
              <button type="button" className="h-btn" disabled={!source} onClick={() => download('png')}>{tr('Download {name}', { name: 'PNG' })}</button>
              <button type="button" className="h-btn" disabled={!source} onClick={() => download('sheet')}>{tr('Download 4 × 6 print sheet')}</button>
            </div>
          </div>
        </div>
      </div>

      <section className="h-section">
        <div className="h-wrap">
          <div className="h-heading">
            <h2>{tr('Passport and visa sizes')}</h2>
            <p>{tr('Fit your head inside the oval. Check the photo rules of the office you apply to.')}</p>
          </div>
          <div className="pt-table">
            <table>
              <thead><tr><th>{tr('Preset')}</th><th>{tr('Dimensions')}</th><th><span className="visually-hidden">{tr('Apply preset')}</span></th></tr></thead>
              <tbody>
                {presets.map((p) => {
                  const s = sizes.find((item) => item.id === p[2]);
                  return (
                    <tr key={p[0]}>
                      <td>{tr(p[1])}</td>
                      <td>{s.w} × {s.h} mm · {px(s.w)} × {px(s.h)} px</td>
                      <td><button type="button" onClick={() => { apply(p); card.current.scrollIntoView({ behavior: 'smooth' }); }}>{tr('Apply preset')}</button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Steps steps={steps} note="All processing happens inside your browser. Your photo is not sent to any server." />
      <Questions list={questions} />
      <EndBanner title="Need a professional CV too?" text="Choose from the free CV templates." />
    </div>
  );
}
