import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Field from '../components/Field.jsx';
import { adjustImage, drawFrame, exportFrame, saveBlob } from '../core/image.js';
import { demoData } from '../core/demo.js';
import { useT } from '../components/i18n.jsx';
import '../home.css';
import '../services.css';
import '../photo.css';

// Common sizes for Bangladesh online job applications (Teletalk). Always check the circular.
const presets = [
  { id: 'photo', name: 'Job application photo', width: 300, height: 300, maxKB: 100, fit: 'cover', tab: 'photo' },
  { id: 'signature', name: 'Job application signature', width: 300, height: 80, maxKB: 60, fit: 'contain', tab: 'signature' },
  { id: 'large', name: 'Large square photo', width: 600, height: 600, maxKB: 150, fit: 'cover', tab: 'photo' },
  { id: 'passport', name: 'Passport size photo', width: 413, height: 531, maxKB: 100, fit: 'cover', tab: 'photo', note: '35 × 45 mm' },
];

const tabs = [['photo', 'Photo Resizer'], ['signature', 'Signature Resizer'], ['clean', 'Background Remover'], ['convert', 'Format Converter']];
const startSize = {
  photo: presets[0],
  signature: presets[1],
  clean: presets[1],
  convert: presets[0],
};
const formats = { 'image/jpeg': ['JPG', 'jpg'], 'image/png': ['PNG', 'png'], 'image/webp': ['WEBP', 'webp'] };
const startView = { zoom: 1, x: 0, y: 0 };
const startEdit = { turns: 0, flip: false, brightness: 0, contrast: 0 };

const steps = [
  ['Upload image', 'Choose or drag your photo or signature from your device.'],
  ['Adjust and compress', 'Pick a size, move and zoom the image and set the KB limit.'],
  ['Download', 'Save the JPG or PNG and upload it with your application.'],
];

const questions = [
  ['What photo size do government job applications ask for?', 'Teletalk applications commonly ask for a 300 × 300 px photo up to 100 KB and a 300 × 80 px signature up to 60 KB. Always check the job circular.'],
  ['How can I make my signature file smaller than 60 KB?', 'Choose the signature preset and keep Max size at 60. The quality is lowered until the file fits.'],
  ['Why is a photo sometimes rejected?', 'Often the pixel size or file size does not match. The circular may also have rules for the face and the background.'],
  ['Can I remove the background of my signature?', 'Yes. Use Background Remover on a signature written on plain white paper, then download PNG. It does not remove the background of a face photo.'],
];

const inRange = (n) => n >= 20 && n <= 4000;
const toKB = (blob) => Math.ceil(blob.size / 1024);

export default function PhotoTool() {
  const tr = useT();
  const [tab, setTab] = useState('photo');
  const [size, setSize] = useState(presets[0]);
  const [locked, setLocked] = useState(true);
  const [image, setImage] = useState(null);
  const [view, setView] = useState(startView);
  const [edit, setEdit] = useState(startEdit);
  const [quality, setQuality] = useState(92);
  const [clean, setClean] = useState(180);
  const [type, setType] = useState('image/jpeg');
  const [output, setOutput] = useState(null);
  const [error, setError] = useState('');
  const [over, setOver] = useState(false);
  const canvas = useRef(null);
  const drag = useRef(null);
  const card = useRef(null);

  const convert = tab === 'convert';
  const removing = tab === 'clean';
  const source = useMemo(() => image && adjustImage(image, { ...edit, clean: removing ? clean : 0 }), [image, edit, removing, clean]);

  // The converter keeps the picture's own size; the other tools use the size you set.
  const width = convert && source ? source.width : Math.round(Number(size.width));
  const height = convert && source ? source.height : Math.round(Number(size.height));
  const maxKB = convert ? 0 : Number(size.maxKB);
  const fit = convert ? 'cover' : size.fit;
  const valid = convert || (inRange(width) && inRange(height));
  const mainType = convert ? type : 'image/jpeg';
  const options = { width, height, view, fit, quality: quality / 100, maxKB };

  useEffect(() => {
    if (!source || !valid) return;
    canvas.current.width = 900;
    canvas.current.height = Math.max(1, Math.round((900 * height) / width));
    drawFrame(canvas.current, source, view, fit, removing);
  }, [source, view, fit, removing, width, height, valid]);

  // Make the file shortly after the last change, so its real size can be shown.
  useEffect(() => {
    setOutput(null);
    if (!source || !valid) return undefined;
    let live = true;
    const timer = setTimeout(async () => {
      const blob = await exportFrame(source, { ...options, type: mainType });
      if (live) setOutput(blob);
    }, 250);
    return () => { live = false; clearTimeout(timer); };
  }, [source, width, height, view, fit, quality, maxKB, mainType, valid]);

  const reset = () => { setView(startView); setEdit(startEdit); };

  function choose(next) {
    setTab(next);
    setSize(startSize[next]);
    setQuality(92);
    reset();
  }

  function apply(preset) {
    setTab(preset.tab);
    setSize(preset);
    setView(startView);
    card.current.scrollIntoView({ behavior: 'smooth' });
  }

  function setSide(key, value) {
    const other = key === 'width' ? 'height' : 'width';
    const next = { ...size, id: '', [key]: value };
    const n = Number(value);
    // Keep the shape of the last complete size.
    if (locked && n > 0) next[other] = String(Math.round(key === 'width' ? n / size.ratio : n * size.ratio) || '');
    setSize(next);
  }
  if (!size.ratio) size.ratio = size.width / size.height;

  function lock(on) {
    setLocked(on);
    if (on && width > 0 && height > 0) setSize({ ...size, ratio: width / height });
  }

  async function load(file) {
    if (!file) return;
    try {
      setImage(await createImageBitmap(file));
      reset();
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

  const name = (ext) => `${convert ? 'image' : tab === 'photo' ? 'photo' : 'signature'}-${width}x${height}.${ext}`;

  async function download(kind) {
    const blob = kind === mainType && output ? output : await exportFrame(source, { ...options, type: kind, transparent: removing });
    // A browser that cannot write WebP gives a PNG instead.
    saveBlob(blob, name((formats[blob.type] || formats[kind])[1]));
  }

  const tooBig = output && maxKB && output.size > maxKB * 1024;
  const slider = (label, value, set, min, max, unit = '') => (
    <label className="pt-slider">
      <span>{tr(label)}<b>{value}{unit}</b></span>
      <input type="range" min={min} max={max} step={max <= 4 ? 0.01 : 1} value={value} onChange={(e) => set(Number(e.target.value))} />
    </label>
  );

  return (
    <div className="home svc pt screen-only">
      <section className="h-hero">
        <div className="h-wrap">
          <div className="h-copy">
            <span className="h-pill">{tr('Free career tool')}</span>
            <h1>{tr('Photo & Signature')}</h1>
            <p>{tr('Resize your photo or signature for job applications. The image never leaves your device.')}</p>
            <ul className="h-ticks">
              {['Job application presets', 'Compresses to your KB limit', 'Signature background removal', 'No sign up'].map((t) => <li key={t}>{tr(t)}</li>)}
            </ul>
          </div>
          <div className="pt-art" aria-hidden="true">
            <figure className="pt-art-photo">
              <img src={demoData.basics.photo} alt="" />
              <figcaption>300 × 300 px · Max 100 KB</figcaption>
            </figure>
            <figure className="pt-art-sign">
              <svg viewBox="0 0 220 64"><path d="M8 46C24 8 40 6 36 30s-8 26 6 14 18-24 22-12-2 16 12 6 16-20 20-8 4 12 16 4 14-14 18-4 14 6 24-6 20-10 26-4 14 4 30-8" fill="none" stroke="#1d3f8f" strokeWidth="2.5" strokeLinecap="round" /></svg>
              <figcaption>300 × 80 px · Max 60 KB</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <div className="h-wrap">
        <div className="pt-card" ref={card}>
          <div className="pt-tabs" role="group" aria-label={tr('What to resize')}>
            {tabs.map(([id, label]) => <button key={id} type="button" aria-pressed={tab === id} onClick={() => choose(id)}>{tr(label)}</button>)}
          </div>
          <div className="pt-body">
            <div className="pt-controls">
              {!convert && (
                <>
                  <h2>{tr('Presets')}</h2>
                  <div className="pt-chips">
                    {presets.map((p) => <button key={p.id} type="button" aria-pressed={size.id === p.id} onClick={() => apply(p)}>{tr(p.name)} ({p.width}×{p.height})</button>)}
                    <button type="button" aria-pressed={!size.id} onClick={() => setSize({ ...size, id: '' })}>{tr('Custom size')}</button>
                  </div>
                  <h2>{tr('Size')}</h2>
                  <div className="size-row">
                    <Field label="Width (px)" type="number" value={String(size.width)} onChange={(v) => setSide('width', v)} />
                    <Field label="Height (px)" type="number" value={String(size.height)} onChange={(v) => setSide('height', v)} />
                    <Field label="Max size (KB)" type="number" value={String(size.maxKB)} onChange={(v) => setSize({ ...size, maxKB: v })} />
                  </div>
                  <label className="pt-check"><input type="checkbox" checked={locked} onChange={(e) => lock(e.target.checked)} />{tr('Lock aspect ratio')}</label>
                  <p className="muted">{tr('Sizes are common values. Check your job circular before you upload.')}</p>
                  {!valid && <p role="alert">{tr('Width and height must be from 20 to 4000.')}</p>}
                </>
              )}
              {convert && (
                <>
                  <h2>{tr('Save as')}</h2>
                  <div className="pt-chips">
                    {Object.entries(formats).map(([key, [label]]) => <button key={key} type="button" aria-pressed={type === key} onClick={() => setType(key)}>{label}</button>)}
                  </div>
                  <p className="muted">{tr('The picture keeps its size. Very large pictures are reduced to 2400 px.')}</p>
                </>
              )}
              <h2>{tr('Image adjustment')}</h2>
              {type !== 'image/png' || !convert ? slider('Quality', quality, setQuality, 30, 100, '%') : null}
              {removing && slider('Background removal strength', 255 - clean, (v) => setClean(255 - v), 15, 155)}
              {slider('Brightness', edit.brightness, (v) => setEdit({ ...edit, brightness: v }), -60, 60)}
              {slider('Contrast', edit.contrast, (v) => setEdit({ ...edit, contrast: v }), -60, 60)}
              {!convert && slider('Zoom', view.zoom, (v) => setView({ ...view, zoom: v }), fit === 'contain' ? 0.5 : 1, 4)}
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
                {source && valid ? (
                  <div className={`pt-frame${removing ? ' checker' : ''}`} style={{ aspectRatio: width / height, width: `min(100%, ${Math.round((340 * width) / height)}px)` }}>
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
                    {!convert && <div className="pt-grid" aria-hidden="true" />}
                  </div>
                ) : <p className="muted">{tr('Choose an image to see it here.')}</p>}
              </div>
              <dl className="pt-info">
                <div><dt>{tr('Dimensions')}</dt><dd>{convert && !source ? '—' : `${width} × ${height} px`}</dd></div>
                <div><dt>{tr('File size')}</dt><dd>{output ? `${toKB(output)} KB` : '—'}{maxKB ? ` (${tr('Max size (KB)')}: ${maxKB})` : ''}</dd></div>
                <div><dt>{tr('Format')}</dt><dd>{formats[mainType][0]}</dd></div>
              </dl>
              <p role="status">{tooBig ? tr('The file is {kb} KB, above {max} KB. Use a smaller width and height.', { kb: toKB(output), max: maxKB }) : ''}</p>
              <button type="button" className="h-btn solid" disabled={!output} onClick={() => download(mainType)}>
                {tr('Download {name}', { name: formats[mainType][0] })}{output ? ` (${toKB(output)} KB)` : ''}
              </button>
              {!convert && <button type="button" className="h-btn" disabled={!source || !valid} onClick={() => download('image/png')}>{tr('Download {name}', { name: 'PNG' })}</button>}
            </div>
          </div>
        </div>
      </div>

      <section className="h-section">
        <div className="h-wrap">
          <div className="h-heading"><h2>{tr('Job application presets')}</h2></div>
          <div className="pt-table">
            <table>
              <thead><tr><th>{tr('Preset')}</th><th>{tr('Dimensions')}</th><th>{tr('File size')}</th><th><span className="visually-hidden">{tr('Apply preset')}</span></th></tr></thead>
              <tbody>
                {presets.map((p) => (
                  <tr key={p.id}>
                    <td>{tr(p.name)}</td>
                    <td>{p.width} × {p.height} px{p.note ? ` (${p.note})` : ''}</td>
                    <td>Max {p.maxKB} KB</td>
                    <td><button type="button" onClick={() => apply(p)}>{tr('Apply preset')}</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="h-section h-mint">
        <div className="h-wrap">
          <div className="h-heading"><h2>{tr('How it works')}</h2></div>
          <ol className="svc-steps">
            {steps.map(([title, text], i) => (
              <li key={title}><b aria-hidden="true">{i + 1}</b><h3>{tr(title)}</h3><p>{tr(text)}</p></li>
            ))}
          </ol>
          <div className="pt-private">
            <strong>{tr('Your images stay on your device')}</strong>
            <p>{tr('All processing happens inside your browser. Your photo and signature are not sent to any server.')}</p>
          </div>
        </div>
      </section>

      <div className="h-section h-faq">
        <div className="h-wrap">
          <section className="wrap faq">
            <h2 className="section-title">{tr('Frequently asked questions')}</h2>
            {questions.map(([question, answer]) => (
              <details key={question}><summary>{tr(question)}</summary><p>{tr(answer)}</p></details>
            ))}
          </section>
        </div>
      </div>

      <section className="h-wrap svc-banner svc-end">
        <div>
          <h2>{tr('Need a professional CV too?')}</h2>
          <p>{tr('Choose from the free CV templates.')}</p>
        </div>
        <Link className="h-btn" to="/templates">{tr('Browse templates')}</Link>
      </section>
    </div>
  );
}
