import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { BANNER, designs, professions } from '../core/banner.js';
import BannerThumb from '../components/BannerThumb.jsx';
import ProfileBanner from '../components/ProfileBanner.jsx';
import StudioIcon from '../components/StudioIcon.jsx';
import { useT } from '../components/i18n.jsx';
import hero from '../assets/banner/hero.webp';
import profile from '../assets/banner/profile.webp';
import step1 from '../assets/banner/step1.webp';
import step2 from '../assets/banner/step2.webp';
import step3 from '../assets/banner/step3.webp';
import '../studio.css';

const icons = import.meta.glob('../assets/banner/{p,f}-*.webp', { eager: true, import: 'default' });
const icon = (name) => icons[`../assets/banner/${name}.webp`];

const editor = (id) => `/tools/banner/edit?design=${id}`;
const FIRST = 'forest';
const PAGE = 9;
const popular = ['it', 'developer', 'marketing'];
const jobName = Object.fromEntries(professions);
const tabs = [['all', 'All designs'], ['profession', 'By Profession'], ['simple', 'Simple'], ['studio', 'Studio Collection']];
// The order of the cards, as in the design.
const order = ['it', 'developer', 'marketing', 'accounts', 'engineer', 'teacher', 'hr', 'student', 'creative'];
const rank = (d) => (order.includes(d.id) ? order.indexOf(d.id) : order.length + designs.indexOf(d));
const sorted = [...designs].sort((a, b) => rank(a) - rank(b));
const olivia = { name: 'Olivia Bennett', title: 'Product Designer · Creative Thinker', slogan: 'Designing with purpose.' };
const forest = designs.find((d) => d.id === 'forest');

const trust = [['check', '100% Free'], ['user', 'No Sign Up'], ['download', 'HD Download'], ['lock', 'Private & Secure']];
const steps = [
  [step1, 'Choose a Design', 'Pick a banner template that matches your profession and personality.'],
  [step2, 'Customize Your Banner', 'Add your name, job title, tagline and personal branding.'],
  [step3, 'Download & Upload', 'Download your high-quality banner and update your LinkedIn profile.'],
];
const abilities = [
  ['f-text', 'Edit your name & job title'], ['f-colors', 'Customize fonts & colors'], ['f-tagline', 'Add a professional tagline'], ['f-background', 'Change backgrounds'],
  ['f-elements', 'Add decorative elements'], ['f-image', 'Upload your own image'], ['f-preview', 'Preview before downloading'], ['f-download', 'Download in high quality'],
];
const reasons = [
  ['gift', 'gold', 'Completely Free', 'Create and download your banner without paying.'],
  ['user', 'green', 'No Account Required', 'Open the editor and get started right away.'],
  ['grid', 'blue', 'Professional Templates', 'Find designs for different careers and personal styles.'],
  ['sliders', 'green', 'Easy Customization', 'Make a design your own, even if you’ve never used a design tool.'],
  ['download', 'gold', 'High-Quality Downloads', 'Export a sharp PNG or JPG sized for LinkedIn.'],
  ['lock', 'purple', 'Privacy Friendly', 'Your images and edits stay in your browser.'],
];
const questions = [
  ['What is a LinkedIn cover banner?', 'It is the wide picture behind your profile photo, at the top of your LinkedIn profile.'],
  ['What is the recommended LinkedIn banner size?', '1584 × 396 pixels. Every design here is made at that size.'],
  ['Can I customize the banner with my own name?', 'Yes. Add your name, job title, tagline, skills and photo, and choose your own colours.'],
  ['Can I download my banner for free?', 'Yes. You can download it free, as PNG or JPG.'],
  ['Do I need to create an account?', 'No. Open the editor and start.'],
  ['Is my uploaded photo stored anywhere?', 'No. Your photo stays on your device and is never uploaded. What you type and the designs you save are kept in this browser only.'],
];

const scrollTo = (id) => document.getElementById(id).scrollIntoView({ behavior: 'smooth' });

function Heading({ eyebrow, title, text, left }) {
  const tr = useT();
  return (
    <div className={`s-heading${left ? ' left' : ''}`}>
      <p className="s-eyebrow">{tr(eyebrow)}</p>
      <h2>{tr(title)}</h2>
      {text && <p>{tr(text)}</p>}
    </div>
  );
}

// The chosen design, large.
function Viewer({ design, onClose, onProfile }) {
  const tr = useT();
  const dialog = useRef(null);
  const picked = useRef(false);
  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
  }, []);
  // Closing gives focus back to the card, so the page moves down only after that.
  const closed = () => {
    onClose();
    if (picked.current) setTimeout(() => onProfile(design), 0);
  };
  return (
    <dialog ref={dialog} className="viewer banner-viewer" aria-label={tr(design.name)} onClose={closed}
      onClick={(e) => e.target === dialog.current && dialog.current.close()}>
      <div className="s-viewer-head">
        <div><p>{tr('Template preview')}</p><h2>{tr(design.name)}</h2></div>
        <button type="button" className="s-btn" aria-label={tr('Close')} onClick={() => dialog.current.close()}><StudioIcon name="close" /></button>
      </div>
      <BannerThumb design={design} />
      <p className="s-viewer-size">{tr(jobName[design.job])} · {BANNER.width} × {BANNER.height} px</p>
      <div className="s-buttons">
        <Link className="s-btn primary" to={editor(design.id)}>{tr('Customize Template')}<StudioIcon name="arrow" /></Link>
        <button type="button" className="s-btn" onClick={() => { picked.current = true; dialog.current.close(); }}>{tr('View on a Profile')}</button>
      </div>
    </dialog>
  );
}

function Library({ job, setJob, onProfile }) {
  const tr = useT();
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState('all');
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState(null);
  const words = query.trim().toLowerCase();
  const found = sorted.filter((d) => (tab === 'all' || d.group === tab)
    && (!job || d.job === job)
    && [d.name, tr(d.name), jobName[d.job], tr(jobName[d.job])].join(' ').toLowerCase().includes(words));
  const shown = all ? found : found.slice(0, PAGE);

  return (
    <section className="s-section tint" id="banner-designs">
      <div className="s-wrap">
        <Heading left eyebrow="Template library" title="Explore Professional LinkedIn Banner Designs"
          text="From industry-specific layouts to simple classics, find a starting point for your profile." />
        <div className="s-finder">
          <label className="s-search">
            <StudioIcon name="search" />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={tr('Search templates by name or profession')} aria-label={tr('Search templates by name or profession')} />
          </label>
          <select value={job} onChange={(e) => setJob(e.target.value)} aria-label={tr('Profession')}>
            <option value="">{tr('All professions')}</option>
            {professions.map(([id, label]) => <option key={id} value={id}>{tr(label)}</option>)}
          </select>
          <div className="s-tabs" role="group" aria-label={tr('Collection')}>
            {tabs.map(([id, label]) => (
              <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)}>{tr(label)}</button>
            ))}
          </div>
        </div>
        <p className="s-count" role="status">{tr('{n} designs · Showing {m}', { n: found.length, m: shown.length })}</p>
        <ul className="s-cards">
          {shown.map((d) => (
            <li key={d.id}>
              <button type="button" className="s-peek" onClick={() => setOpen(d)} aria-label={`${tr('Preview banner')}: ${tr(d.name)}`}>
                <BannerThumb design={d} />
                <span><StudioIcon name="eye" size={16} />{tr('Preview banner')}</span>
              </button>
              <div className="s-card-name">
                <div><h3>{tr(d.name)}</h3><p>{tr(jobName[d.job])}</p></div>
                {popular.includes(d.id) && <span>{tr('Popular')}</span>}
              </div>
              <div className="s-card-actions">
                <Link to={editor(d.id)}>{tr('Customize Template')}<StudioIcon name="open" size={16} /></Link>
                <button type="button" onClick={() => setOpen(d)} aria-label={`${tr('Preview')}: ${tr(d.name)}`}><StudioIcon name="eye" /></button>
              </div>
            </li>
          ))}
        </ul>
        {found.length > PAGE && (
          <button type="button" className="s-btn s-more" onClick={() => setAll(!all)}>
            {tr(all ? 'Show fewer designs' : 'Show more designs')}<StudioIcon name="down" />
          </button>
        )}
      </div>
      {open && <Viewer design={open} onClose={() => setOpen(null)} onProfile={onProfile} />}
    </section>
  );
}

// How the banner looks on a profile, on a computer and on a phone.
function ProfilePreview({ design }) {
  const tr = useT();
  const [phone, setPhone] = useState(false);
  const [plain, setPlain] = useState(false);
  // The grey banner LinkedIn shows by default, with a hole where the photo is.
  const screen = (
    <span className="s-screen">
      <img src={profile} alt={tr('Sample LinkedIn profile with a banner')} width="595" height="333" loading="lazy" />
      {design && !plain && <ProfileBanner design={design} words={olivia} />}
      {plain && (
        <svg viewBox="0 0 595 333" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#a6b5bd" fillRule="evenodd" d="M1 41h593v148H1zM59 145a37.500 37.500 0 100 75 37.500 37.500 0 000-75z" clipPath="url(#s-banner)" />
          <clipPath id="s-banner"><rect x="1" y="41" width="593" height="148" /></clipPath>
        </svg>
      )}
    </span>
  );
  return (
    <section className="s-section" id="banner-profile">
      <div className="s-wrap s-split">
        <div>
          <Heading left eyebrow="LinkedIn preview" title="See How Your Banner Will Look on LinkedIn"
            text="See where your profile photo overlaps your banner and how your design reads on desktop and mobile." />
          <div className="s-buttons">
            <Link className="s-btn primary" to={editor(design?.id || FIRST)}>{tr('Create My Banner')}<StudioIcon name="arrow" /></Link>
            <button type="button" className="s-btn" aria-pressed={plain} onClick={() => setPlain(!plain)}>{tr(plain ? 'Show my banner' : 'Compare with default')}</button>
          </div>
        </div>
        <div className={`s-devices${phone ? ' phone' : ''}`}>
          <span className="s-chip">{plain ? tr('Default') : tr(design?.name || 'Forest')}</span>
          <div className="s-switch" role="group" aria-label={tr('Device')}>
            <button type="button" aria-pressed={!phone} aria-label={tr('Desktop')} onClick={() => setPhone(false)}><StudioIcon name="monitor" /></button>
            <button type="button" aria-pressed={phone} aria-label={tr('Mobile')} onClick={() => setPhone(true)}><StudioIcon name="phone" /></button>
          </div>
          <div className="s-big">{screen}</div>
          <div className="s-small">{screen}</div>
        </div>
      </div>
    </section>
  );
}

export default function BannerTool() {
  const tr = useT();
  const [job, setJob] = useState('');
  const [onProfile, setOnProfile] = useState(null);
  const view = (design) => {
    setOnProfile(design);
    scrollTo('banner-profile');
  };

  return (
    <div className="studio">
      <section className="s-hero">
        <div className="s-wrap">
          <div>
            <p className="s-badge"><StudioIcon name="spark" size={14} />{tr('Free LinkedIn Banner Maker')}</p>
            <h1>{tr('Your Profile,')} <span>{tr('Noticed at First Sight.')}</span></h1>
            <p className="s-lead">{tr('Create a professional LinkedIn banner that showcases your skills, personality and personal brand.')}</p>
            <div className="s-buttons">
              <Link className="s-btn primary" to={editor(FIRST)}>{tr('Create Your Banner')}<StudioIcon name="arrow" /></Link>
              <button type="button" className="s-btn" onClick={() => scrollTo('banner-designs')}>{tr('Explore Designs')}</button>
            </div>
            <ul className="s-trust">
              {trust.map(([name, label]) => <li key={label}><i><StudioIcon name={name} size={12} /></i>{tr(label)}</li>)}
            </ul>
          </div>
          <img className="s-art" src={hero} fetchPriority="high" alt={tr('A tablet showing a LinkedIn profile with a banner')} width="647" height="495" />
        </div>
      </section>

      <section className="s-section">
        <div className="s-wrap">
          <Heading eyebrow="Made for your career" title="Find a Design That Matches Your Profession" text="Start with a design that feels right for your work." />
          <div className="s-jobs">
            {professions.map(([id, label]) => (
              <button key={id} type="button" aria-pressed={job === id} onClick={() => { setJob(id); scrollTo('banner-designs'); }}>
                <img src={icon(`p-${id}`)} alt="" width="21" height="21" data-job={id} />{tr(label)}
              </button>
            ))}
          </div>
        </div>
      </section>

      <Library job={job} setJob={setJob} onProfile={view} />
      <ProfilePreview design={onProfile} />

      <section className="s-section tint" id="how-it-works">
        <div className="s-wrap">
          <Heading eyebrow="How it works" title="Your Professional Banner in 3 Simple Steps" />
          <ol className="s-steps">
            {steps.map(([art, title, text], i) => (
              <li key={title}>
                <div><b>0{i + 1}</b><img src={art} alt="" width="344" height="128" loading="lazy" /></div>
                <h3>{tr(title)}</h3>
                <p>{tr(text)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="s-section">
        <div className="s-wrap">
          <Heading eyebrow="Built-in editor" title="Make It Truly Yours" text="Start with a template, then customize the details that make your profile yours." />
          <div className="s-editor">
            <div className="s-mock" aria-hidden="true">
              <b>Aa</b>
              <div className="s-window">
                <p><StudioIcon name="file" />Cover Studio<span>{tr('Live preview')}</span></p>
                <div>
                  <BannerThumb design={forest} words={olivia} />
                  <aside><strong>{tr('Text')}</strong><i /><i /><i /></aside>
                </div>
              </div>
              <span className="s-swatches"><i /><i /><i /><i /></span>
            </div>
            <ul>
              {abilities.map(([name, label]) => <li key={name}><i><img src={icon(name)} alt="" width="17" height="17" /></i>{tr(label)}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="s-section tint">
        <div className="s-wrap">
          <Heading eyebrow="Why SohojCV?" title="A Better Way to Build Your Professional Identity" />
          <ul className="s-reasons">
            {reasons.map(([name, tone, title, text]) => (
              <li key={title}>
                <i className={tone}><StudioIcon name={name} size={20} /></i>
                <h3>{tr(title)}</h3>
                <p>{tr(text)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="s-section" id="banner-faq">
        <div className="s-wrap s-faq">
          <Heading left eyebrow="FAQ" title="Frequently Asked Questions" text="What to know before you create and download your LinkedIn banner." />
          <div>
            {questions.map(([q, a]) => (
              <details key={q}>
                <summary>{tr(q)}<StudioIcon name="plus" /></summary>
                <p>{tr(a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="s-wrap s-cta">
        <div>
          <i><StudioIcon name="spark" /></i>
          <h2>{tr('Make Your LinkedIn Profile Impossible to Ignore.')}</h2>
          <p>{tr('Create a professional banner and make your first impression count.')}</p>
          <Link className="s-btn gold" to={editor(FIRST)}>{tr('Create My Banner')}<StudioIcon name="arrow" /></Link>
        </div>
        <div className="s-frame" aria-hidden="true">
          <BannerThumb design={forest} words={olivia} />
          <b><StudioIcon name="check" size={20} /></b>
        </div>
      </section>
    </div>
  );
}
