import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BANNER, designs, recolour } from '../core/banner.js';
import { loadBannerDraft, saveBannerDraft } from '../services/storage.js';
import BannerCanvas from '../components/BannerCanvas.jsx';
import { saveBlob } from '../core/image.js';
import { useT } from '../components/i18n.jsx';

// Shown in the preview until the user types something. Never downloaded.
const sample = { name: 'Your Name', title: 'Your job title | Your main skill', slogan: 'A short line about how you help' };

const groups = [
  ['By profession', designs.filter((d) => d.motif)],
  ['Simple', designs.filter((d) => !d.motif)],
];

const blank = { name: '', title: '', slogan: '', phone: '', email: '', skills: '', badge: '' };

export default function BannerEditor() {
  const tr = useT();
  const canvas = useRef(null);
  const [params, setParams] = useSearchParams();
  const [text, setText] = useState(blank);
  const [designId, setDesignId] = useState(() => (designs.find((d) => d.id === params.get('design')) || designs[0]).id);
  const [colours, setColours] = useState({ background: '', accent: '' });
  const [photo, setPhoto] = useState(null);
  const [mark, setMark] = useState(true);
  const [error, setError] = useState('');
  const [ready, setReady] = useState(false);
  const [moves, setMoves] = useState({});
  const base = designs.find((d) => d.id === designId);
  const design = recolour(base, colours);
  const empty = !Object.values({ ...text, badge: '' }).some((v) => v.trim()) && !photo;

  // Bring back what was typed before.
  useEffect(() => {
    let stale = false;
    loadBannerDraft().then((draft) => {
      if (stale) return;
      setText({ ...blank, ...draft.text });
      setColours((own) => ({ ...own, ...draft.colours }));
      setPhoto(draft.photo);
      setMark(draft.mark ?? true);
      setMoves(draft.moves || {});
      setReady(true);
    });
    return () => { stale = true; };
  }, []);

  useEffect(() => {
    if (ready) saveBannerDraft({ text, colours, photo, mark, moves });
  }, [ready, text, colours, photo, mark, moves]);

  const banner = useMemo(() => {
    const skills = text.skills.split(',').map((v) => v.trim()).filter(Boolean).slice(0, 4);
    return { ...(empty ? sample : text), skills, badge: text.badge, design: recolour(base, colours), photo, mark };
  }, [text, base, colours, photo, mark, empty]);

  function choose(id) {
    setDesignId(id);
    // A new design starts with its own colours.
    setColours({ background: '', accent: '' });
    setParams({ design: id }, { replace: true });
  }

  function clear() {
    setText(blank);
    setColours({ background: '', accent: '' });
    setPhoto(null);
    setMark(true);
    setMoves({});
  }

  async function pick(event) {
    const file = event.target.files[0];
    if (!file) return;
    event.target.value = '';
    try {
      setPhoto(await createImageBitmap(file));
      setError('');
    } catch {
      setError('Could not read this image');
    }
  }

  const download = () => canvas.current.toBlob((blob) => saveBlob(blob, 'linkedin-banner.png'), 'image/png');

  const field = (key, label, max, type = 'text') => (
    <label className="field">
      <span>{tr(label)}</span>
      <input type={type} value={text[key]} maxLength={max} placeholder={sample[key] && tr(sample[key])} onChange={(e) => setText({ ...text, [key]: e.target.value })} />
    </label>
  );

  return (
    <div className="wrap prose banner-tool">
      <Link to="/tools/banner">← {tr('All designs')}</Link>
      <h1>{tr('Customize your banner')}</h1>
      <div className="banner-preview">
        <BannerCanvas canvas={canvas} banner={banner} moves={moves} onMove={setMoves} />
        <span aria-hidden="true">{tr('Profile photo')}</span>
      </div>
      <p className="muted">{tr('The dashed circle shows where LinkedIn puts your profile photo. It is not part of the download.')}</p>
      <p className="muted">{tr('Drag any line of text, the photo or the drawing to move it on its own.')}</p>
      {Object.keys(moves).length > 0 && <button type="button" className="btn" onClick={() => setMoves({})}>{tr('Reset positions')}</button>}
      <div className="card">
        {groups.map(([label, list]) => (
          <div key={label} className="design-group">
            <h3>{tr(label)}</h3>
            <div className="filters" role="group" aria-label={tr(label)}>
              {list.map((d) => (
                <button key={d.id} type="button" className={`btn${d.id === designId ? ' btn-primary' : ''}`} aria-pressed={d.id === designId} onClick={() => choose(d.id)}>
                  <i style={{ background: `linear-gradient(120deg, ${d.bg[0]}, ${d.bg[2]})` }} aria-hidden="true" />{tr(d.name)}
                </button>
              ))}
            </div>
          </div>
        ))}
        {field('name', 'Name', 40)}
        {field('title', 'Job title', 90)}
        {field('slogan', 'Slogan', 100)}
        {field('skills', 'Skills (up to 4, separated by commas)', 80)}
        <label className="field">
          <span>{tr('Status label')}</span>
          <select value={text.badge} onChange={(e) => setText({ ...text, badge: e.target.value })}>
            <option value="">{tr('None')}</option>
            <option value="Open to work">{tr('Open to work')}</option>
            <option value="We are hiring">{tr('We are hiring')}</option>
          </select>
        </label>
        <div className="banner-colours">
          {[['background', 'Background colour', design.bg[1]], ['accent', 'Accent colour', design.accent]].map(([key, label, value]) => (
            <label key={key}>
              <input type="color" value={value} onChange={(e) => setColours({ ...colours, [key]: e.target.value })} />
              {tr(label)}
            </label>
          ))}
          {(colours.background || colours.accent) && <button type="button" className="btn" onClick={() => setColours({ background: '', accent: '' })}>{tr('Reset colours')}</button>}
        </div>
        {field('phone', 'Phone (optional)', 25, 'tel')}
        {field('email', 'Email (optional)', 50, 'email')}
        <p className="muted">{tr('Everyone who opens your profile can see the text on your banner.')}</p>
        <label className="field">
          <span>{tr('Photo (optional)')}</span>
          <input type="file" accept="image/*" onChange={pick} />
        </label>
        {photo && <button type="button" className="btn" onClick={() => setPhoto(null)}>{tr('Remove photo')}</button>}
        {error && <p role="alert">{tr(error)}</p>}
        <label className="banner-mark">
          <input type="checkbox" checked={mark} onChange={(e) => setMark(e.target.checked)} />
          {tr('Show a small "Made with SohojCV" in the corner')}
        </label>
        <button type="button" className="btn btn-accent" disabled={empty} onClick={download}>{tr('Download PNG')}</button>
        <button type="button" className="btn" onClick={clear}>{tr('Clear all')}</button>
        <p className="muted">{tr('What you type stays in this browser, so it is here next time.')}</p>
        <p className="muted">{BANNER.width} × {BANNER.height} px</p>
      </div>
    </div>
  );
}
