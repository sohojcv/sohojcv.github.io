import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ToolLink from '../components/ToolLink.jsx';
import { BANNER, designs, recolour } from '../core/banner.js';
import { deleteBannerDesign, listBannerDesigns, loadBannerDraft, saveBannerDesign, saveBannerDraft } from '../services/storage.js';
import BannerCanvas from '../components/BannerCanvas.jsx';
import BannerThumb from '../components/BannerThumb.jsx';
import StudioIcon from '../components/StudioIcon.jsx';
import useHistory from '../components/useHistory.js';
import { saveBlob } from '../core/image.js';
import { useT } from '../components/i18n.jsx';
import '../studio.css';

// Shown in the preview until the user types something. Never downloaded.
const sample = { name: 'Your Name', title: 'Your job title | Your main skill', slogan: 'A short line about how you help' };
const blank = { name: '', title: '', slogan: '', website: '', phone: '', email: '', skills: '', badge: '' };
const start = { text: blank, colours: { background: '', accent: '' }, mark: true, moves: {}, art: true, photo: null };
const partNames = { name: 'Name', title: 'Job title', slogan: 'Short description', contact: 'Contact line', skills: 'Skills', badge: 'Status label', photo: 'Photo', art: 'Drawing' };
const tabs = [['templates', 'Templates', 'layout'], ['text', 'Text', 'text'], ['background', 'Background', 'image'], ['elements', 'Elements', 'shapes'], ['uploads', 'Uploads', 'upload'], ['saved', 'My Designs', 'folder']];
const swatches = ['#0a2b21', '#0b2a45', '#14265a', '#3b0f4f', '#1f2326', '#f5ead6', '#e2ecfd', '#ffe3dc', '#ffffff'];
const accents = ['#d4a72c', '#2ee6c5', '#5fb6ff', '#ef476f', '#075c43', '#24408e'];

export default function BannerEditor() {
  const tr = useT();
  const canvas = useRef(null);
  const profile = useRef(null);
  const stage = useRef(null);
  const [params, setParams] = useSearchParams();
  const asked = designs.find((d) => d.id === params.get('design'));
  const [doc, setDoc] = useState({ ...start, designId: (asked || designs[0]).id });
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  const [note, setNote] = useState('');
  const [selected, setSelected] = useState('');
  const [safe, setSafe] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [fit, setFit] = useState(0);
  const [tab, setTab] = useState('templates');
  const [layers, setLayers] = useState(false);
  const [saved, setSaved] = useState([]);
  const [design, setDesign] = useState({ id: undefined, name: '' });
  const [format, setFormat] = useState('png');

  const { text, colours, designId, mark, moves, art, photo } = doc;
  const base = designs.find((d) => d.id === designId) || designs[0];
  const shownDesign = recolour(base, colours);
  const empty = !Object.values({ ...text, badge: '' }).some((v) => v.trim()) && !photo;

  const set = (patch) => setDoc((own) => ({ ...own, ...patch }));
  const type = (key, value) => setDoc((own) => ({ ...own, text: { ...own.text, [key]: value } }));
  const history = useHistory(doc, setDoc, ready);

  // Bring back what was typed before.
  useEffect(() => {
    let stale = false;
    Promise.all([loadBannerDraft(), listBannerDesigns()]).then(([draft, list]) => {
      if (stale) return;
      setDoc((own) => ({
        ...own,
        text: { ...blank, ...draft.text },
        colours: { ...own.colours, ...draft.colours },
        mark: draft.mark ?? true,
        moves: draft.moves || {},
        art: draft.art ?? true,
        photo: draft.photo,
      }));
      setSaved(list);
      setReady(true);
    });
    return () => { stale = true; };
  }, []);

  useEffect(() => {
    if (ready) saveBannerDraft({ text, colours, photo, mark, moves, art });
  }, [ready, text, colours, photo, mark, moves, art]);

  // The width of the preview at 100%, to show the real scale.
  useEffect(() => {
    const watch = new ResizeObserver(([entry]) => setFit(entry.contentRect.width));
    watch.observe(stage.current);
    return () => watch.disconnect();
  }, []);

  const banner = useMemo(() => {
    const skills = text.skills.split(',').map((v) => v.trim()).filter(Boolean).slice(0, 4);
    return { ...(empty ? sample : text), skills, badge: text.badge, design: recolour(base, colours), photo, mark, art };
  }, [text, base, colours, photo, mark, art, empty]);

  // The same picture, on the profile preview.
  const copy = useCallback(() => profile.current?.getContext('2d').drawImage(canvas.current, 0, 0), []);

  function choose(id) {
    // A new design starts with its own colours.
    set({ designId: id, colours: start.colours });
    setParams({ design: id }, { replace: true });
  }

  function clear() {
    setDoc({ ...start, designId });
    setDesign({ id: undefined, name: '' });
    setSelected('');
  }

  async function pick(event) {
    const file = event.target.files[0];
    if (!file) return;
    event.target.value = '';
    try {
      set({ photo: await createImageBitmap(file) });
      setError('');
    } catch {
      setError('Could not read this image');
    }
  }

  async function keep() {
    try {
      const item = await saveBannerDesign({ id: design.id, name: design.name || tr('Untitled LinkedIn Cover'), data: { text, colours, designId, mark, moves, art } });
      setDesign({ id: item.id, name: item.name });
      setSaved(await listBannerDesigns());
      setNote('Saved to My Designs');
    } catch {
      setNote('Could not save the design');
    }
    setTimeout(() => setNote(''), 2500);
  }

  function open(item) {
    setDoc({ ...start, ...item.data, text: { ...blank, ...item.data.text }, photo });
    setDesign({ id: item.id, name: item.name });
    setParams({ design: item.data.designId }, { replace: true });
  }

  async function remove(id) {
    await deleteBannerDesign(id);
    setSaved(await listBannerDesigns());
    if (design.id === id) setDesign({ id: undefined, name: design.name });
  }

  const download = () => canvas.current.toBlob((blob) => saveBlob(blob, `linkedin-banner.${format}`), format === 'jpg' ? 'image/jpeg' : 'image/png', 0.95);

  const toKit = (name) => {
    setTab(name);
    document.getElementById('cs-kit').scrollIntoView({ behavior: 'smooth' });
  };

  // Keeps the chosen part in view when the preview gets bigger.
  function zoomTo(next) {
    setZoom(next);
    requestAnimationFrame(() => {
      const box = stage.current;
      box.scrollLeft = (box.scrollWidth - box.clientWidth) / 2;
    });
  }

  const field = (key, label, max, kind = 'text') => (
    <label className="cs-field">
      <span>{tr(label)}</span>
      <input type={kind} value={text[key]} maxLength={max} placeholder={sample[key] && tr(sample[key])} onChange={(e) => type(key, e.target.value)} />
    </label>
  );

  const colourRow = (key, label, list, value) => (
    <div className="cs-colours">
      <span>{tr(label)}</span>
      {list.map((c) => (
        <button key={c} type="button" style={{ background: c }} aria-label={`${tr(label)} ${c}`} aria-pressed={colours[key] === c} onClick={() => set({ colours: { ...colours, [key]: c } })} />
      ))}
      <input type="color" aria-label={tr(label)} value={value} onChange={(e) => set({ colours: { ...colours, [key]: e.target.value } })} />
    </div>
  );

  const present = {
    name: true, title: true, slogan: true,
    contact: Boolean(text.website || text.phone || text.email), skills: Boolean(text.skills.trim()), badge: Boolean(text.badge),
    photo: Boolean(photo), art: Boolean(base.motif),
  };

  return (
    <div className="studio cs-page">
      <div className="cs-bar">
        <ToolLink className="cs-back" to="/tools/banner"><StudioIcon name="arrow" />{tr('Back to Templates')}</ToolLink>
        <input className="cs-title" value={design.name} maxLength={60} placeholder={tr('Untitled LinkedIn Cover')} aria-label={tr('Design name')} onChange={(e) => setDesign({ ...design, name: e.target.value })} />
        <div className="cs-actions">
          <button type="button" className="cs-icon" disabled={!history.canUndo} onClick={history.undo} aria-label={tr('Undo')}><StudioIcon name="undo" /></button>
          <button type="button" className="cs-icon" disabled={!history.canRedo} onClick={history.redo} aria-label={tr('Redo')}><StudioIcon name="redo" /></button>
          <button type="button" className="s-btn" onClick={keep}><StudioIcon name="save" />{tr('Save Design')}</button>
          <select value={format} onChange={(e) => setFormat(e.target.value)} aria-label={tr('File type')}>
            <option value="png">PNG</option>
            <option value="jpg">JPG</option>
          </select>
          <button type="button" className="s-btn primary" disabled={empty} onClick={download}><StudioIcon name="download" />{tr('Download')}</button>
        </div>
        <p className="cs-note" role="status">{note && tr(note)}</p>
      </div>

      <div className="cs-grid">
        <section className="cs-card cs-main">
          <div className="cs-head">
            <div><p>SohojCV · {tr('LinkedIn Cover Designer')}</p><h1>Cover Studio</h1></div>
            <button type="button" onClick={() => toKit('templates')}><StudioIcon name="layout" />{tr('Change template')}</button>
          </div>
          <div className="cs-work">
            <div className="cs-current">
              <p><small>{tr('Current template')}</small>{tr(base.name)}</p>
              <button type="button" className="s-btn" onClick={() => zoomTo(1)}><StudioIcon name="fit" />{tr('Fit')}</button>
              <button type="button" className="s-btn" aria-pressed={safe} onClick={() => setSafe(!safe)}><StudioIcon name="eye" />{tr('Safe area')}</button>
            </div>
            <div className="cs-stage" ref={stage}>
              <div style={{ width: `${zoom * 100}%` }}>
                <BannerCanvas canvas={canvas} banner={banner} moves={moves} onMove={(next) => set({ moves: next })} selected={selected} onSelect={setSelected} onDraw={copy} safe={safe} />
              </div>
            </div>
            <p className="cs-hint">{selected ? tr('Selected on cover: {name}. Drag to reposition.', { name: tr(partNames[selected]) }) : tr('Drag any line of text, the photo or the drawing to move it on its own.')}</p>
          </div>
          <div className="cs-foot">
            <span>{BANNER.width} × {BANNER.height} px</span>
            <div className="cs-zoom">
              <button type="button" disabled={zoom <= 1} onClick={() => zoomTo(zoom - 0.25)} aria-label={tr('Zoom out')}><StudioIcon name="minus" /></button>
              <span>{Math.round(((fit * zoom) / BANNER.width) * 100)}%</span>
              <button type="button" disabled={zoom >= 3} onClick={() => zoomTo(zoom + 0.25)} aria-label={tr('Zoom in')}><StudioIcon name="plus" /></button>
            </div>
          </div>
        </section>

        <aside className="cs-card cs-side">
          <h2>{tr('Edit your cover')}</h2>
          <p>{tr('Change the details below and see them update on your banner.')}</p>
          {field('name', 'Name', 40)}
          {field('title', 'Job title', 90)}
          {field('slogan', 'Short description', 100)}
          {field('website', 'Website', 50)}
          <button type="button" className="s-btn cs-wide" aria-expanded={layers} onClick={() => setLayers(!layers)}><StudioIcon name="shapes" />{tr('Layer controls')}<StudioIcon name={layers ? 'minus' : 'plus'} /></button>
          {layers && (
            <ul className="cs-layers">
              {Object.keys(partNames).filter((key) => present[key]).map((key) => (
                <li key={key}>
                  <button type="button" aria-pressed={selected === key} onClick={() => setSelected(key)}>{tr(partNames[key])}</button>
                  {moves[key] && <button type="button" onClick={() => { const next = { ...moves }; delete next[key]; set({ moves: next }); }}>{tr('Reset')}</button>}
                </li>
              ))}
            </ul>
          )}
          {Object.keys(moves).length > 0 && <button type="button" className="s-btn cs-wide" onClick={() => set({ moves: {} })}>{tr('Reset positions')}</button>}
          <button type="button" className="s-btn cs-wide" onClick={clear}>{tr('Clear all')}</button>
          <p className="cs-small">{tr('What you type stays in this browser, so it is here next time.')} {tr('Everyone who opens your profile can see the text on your banner.')}</p>
        </aside>

        <section className="cs-card cs-profile">
          <h2><i><StudioIcon name="user" /></i>{tr('On your LinkedIn profile')}<span>{tr('Live preview')}</span></h2>
          <div className="cs-mockup">
            <canvas ref={profile} width={BANNER.width} height={BANNER.height} role="img" aria-label={tr('Banner on a profile')} />
            <span className="cs-avatar" aria-hidden="true"><StudioIcon name="user" size={32} /></span>
            <strong>{text.name || tr('Your Name')}</strong>
            <p>{text.title || tr('Your job title | Your main skill')}</p>
          </div>
        </section>

        <section className="cs-card cs-kit" id="cs-kit">
          <header>
            <h2>{tr('Design kit')}</h2>
            <p>{tr('Change the template or add details without starting over.')}</p>
          </header>
          <div className="cs-tabs" role="group" aria-label={tr('Design kit')}>
            {tabs.map(([id, label, icon]) => (
              <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)}><StudioIcon name={icon} />{tr(label)}</button>
            ))}
          </div>
          <div className="cs-panel">
            {tab === 'templates' && (
              <ul className="cs-templates">
                {designs.map((d) => (
                  <li key={d.id}>
                    <button type="button" aria-pressed={d.id === designId} onClick={() => choose(d.id)}>
                      <BannerThumb design={d} />
                      <span>{tr(d.name)}{d.id === designId && <StudioIcon name="check" size={16} />}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {tab === 'text' && (
              <>
                {field('phone', 'Phone (optional)', 25, 'tel')}
                {field('email', 'Email (optional)', 50, 'email')}
                {field('skills', 'Skills (up to 4, separated by commas)', 80)}
                <label className="cs-field">
                  <span>{tr('Status label')}</span>
                  <select value={text.badge} onChange={(e) => type('badge', e.target.value)}>
                    <option value="">{tr('None')}</option>
                    <option value="Open to work">{tr('Open to work')}</option>
                    <option value="We are hiring">{tr('We are hiring')}</option>
                  </select>
                </label>
              </>
            )}
            {tab === 'background' && (
              <>
                {colourRow('background', 'Background colour', swatches, shownDesign.bg[1])}
                {colourRow('accent', 'Accent colour', accents, shownDesign.accent)}
                <button type="button" className="s-btn" onClick={() => set({ colours: start.colours })}>{tr('Reset colours')}</button>
              </>
            )}
            {tab === 'elements' && (
              <>
                <label className="cs-check"><input type="checkbox" checked={art} disabled={!base.motif} onChange={(e) => set({ art: e.target.checked })} />{tr('Show the drawing of this template')}</label>
                <label className="cs-check"><input type="checkbox" checked={mark} onChange={(e) => set({ mark: e.target.checked })} />{tr('Show a small "Made with SohojCV" in the corner')}</label>
              </>
            )}
            {tab === 'uploads' && (
              <>
                <label className="cs-field">
                  <span>{tr('Photo (optional)')}</span>
                  <input type="file" accept="image/*" onChange={pick} />
                </label>
                {photo && <button type="button" className="s-btn" onClick={() => set({ photo: null })}>{tr('Remove photo')}</button>}
                {error && <p role="alert">{tr(error)}</p>}
                <p className="cs-small">{tr('Your photo stays on your device. It is not saved with a design.')}</p>
              </>
            )}
            {tab === 'saved' && (saved.length ? (
              <ul className="cs-saved">
                {saved.map((item) => (
                  <li key={item.id}>
                    <p>{item.name}<small>{new Date(item.updatedAt).toLocaleDateString()}</small></p>
                    <button type="button" className="s-btn primary" onClick={() => open(item)}>{tr('Open')}</button>
                    <button type="button" className="s-btn" onClick={() => remove(item.id)}>{tr('Delete')}</button>
                  </li>
                ))}
              </ul>
            ) : <p>{tr('No saved designs yet. Use Save Design at the top.')}</p>)}
          </div>
        </section>
      </div>
    </div>
  );
}
