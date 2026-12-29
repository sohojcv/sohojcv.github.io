import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { designs } from '../core/banner.js';
import BannerThumb from '../components/BannerThumb.jsx';
import FloatHero from '../components/FloatHero.jsx';
import { bannerIcon, bannerItems } from '../components/bannerArt.jsx';
import { useT } from '../components/i18n.jsx';

const groups = [
  ['By profession', designs.filter((d) => d.motif)],
  ['Simple', designs.filter((d) => !d.motif)],
];

const steps = [
  ['Pick a design', 'Choose one made for your profession, or a simple one.'],
  ['Add your details', 'Write your name, job title and a short line. Add a photo if you like.'],
  ['Download and upload', 'Save the PNG, then add it as the background photo of your LinkedIn profile.'],
];

const editor = (design) => `/tools/banner/edit?design=${design.id}`;

// The chosen design, large.
function Viewer({ design, onClose }) {
  const tr = useT();
  const dialog = useRef(null);
  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
  }, []);
  return (
    <dialog ref={dialog} className="viewer banner-viewer" aria-label={tr(design.name)} onClose={onClose}
      onClick={(e) => e.target === dialog.current && dialog.current.close()}>
      <div className="viewer-head">
        <h2>{tr(design.name)}</h2>
        <Link className="btn btn-primary" to={editor(design)}>{tr('Customize')}</Link>
        <button type="button" className="btn" onClick={() => dialog.current.close()}>{tr('Close')}</button>
      </div>
      <BannerThumb design={design} />
    </dialog>
  );
}

export default function BannerTool() {
  const tr = useT();
  const [open, setOpen] = useState(null);

  return (
    <>
      <FloatHero items={bannerItems} icon={bannerIcon} badge="LinkedIn Banner Maker" title="Your profile, noticed at first sight"
        text="Make a professional LinkedIn banner in a minute. Pick a design, add your name and download." action="Make your banner"
        to={editor(designs[0])} second="See designs" note="Free. No account. Your photo never leaves your device." />

      <section className="wrap banner-gallery">
        <h2 className="section-title">{tr('Banner designs')}</h2>
        <p className="section-text">{tr('Tap a design to see it large.')}</p>
        {groups.map(([label, list]) => (
          <div key={label}>
            <h3>{tr(label)}</h3>
            <ul>
              {list.map((d) => (
                <li key={d.id}>
                  <button type="button" onClick={() => setOpen(d)}>
                    <BannerThumb design={d} />
                    <span>{tr(d.name)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="section-title">{tr('How it works')}</h2>
          <ol className="tips">
            {steps.map(([title, text], i) => (
              <li key={title}>
                <div className="box">
                  <b className="step-num" aria-hidden="true">{i + 1}</b>
                  <strong>{tr(title)}</strong>
                  <span>{tr(text)}</span>
                </div>
              </li>
            ))}
          </ol>
          <p className="banner-cta"><Link className="btn btn-primary" to={editor(designs[0])}>{tr('Make your banner')}</Link></p>
        </div>
      </section>

      {open && <Viewer design={open} onClose={() => setOpen(null)} />}
    </>
  );
}
