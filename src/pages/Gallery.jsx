import { useRef, useState } from 'react';
import ToolLink from '../components/ToolLink.jsx';
import { Link } from 'react-router-dom';
import TemplateViewer from '../components/TemplateViewer.jsx';
import Thumbnail from '../components/Thumbnail.jsx';
import { demoFor } from '../core/demo.js';
import TemplateCarousel from '../components/TemplateCarousel.jsx';
import Faq from '../components/Faq.jsx';
import Icon from '../components/Icon.jsx';
import { countries } from '../core/countries.js';
import { reasons, ticks, tips } from '../core/home.js';
import { tools } from '../core/tools.js';
import { templates } from '../templates/registry.js';
import { useT } from '../components/i18n.jsx';
import hero from '../assets/home/hero.svg';
import cta from '../assets/home/cta.svg';
import '../home.css';

const art = import.meta.glob('../assets/home/*.svg', { eager: true, import: 'default' });
const picture = (name) => art[`../assets/home/${name}.svg`];
// Which drawing goes with which card.
const toolArt = {
  '/tools/photo': 'photo', '/tools/passport': 'passport', '/tools/ats': 'ats', '/tools/summary': 'summary',
  '/tools/cover-letter': 'letter', '/tools/banner': 'banner',
};
// These two get the wide cards at the top.
const wide = ['/tools/cover-letter', '/tools/banner'];
const tipArt = ['summary', 'results', 'target', 'short'];

function Heading({ no, title, text, center }) {
  const tr = useT();
  return (
    <div className={`h-heading${center ? ' center' : ''}`}>
      <span className="h-no" aria-hidden="true">{no}</span>
      <h2>{tr(title)}</h2>
      <p>{tr(text)}</p>
    </div>
  );
}

export default function Gallery() {
  const tr = useT();
  const list = useRef(null);
  const first = templates[0];
  const featured = templates.filter((t) => t.featured).slice(0, 6);
  const [viewing, setViewing] = useState(null);
  // The last two words of the headline are shown in green, in either language.
  const words = tr('Your CV, ready to send today').split(' ');
  const scrollToTemplates = () => list.current.scrollIntoView({ behavior: 'smooth' });

  const tool = (t) => (
    <article key={t.path} className={wide.includes(t.path) ? 'h-tool wide' : 'h-tool'}>
      <div className="h-art"><img src={picture(toolArt[t.path])} alt="" loading="lazy" /></div>
      <div className="h-body">
        <h3>{tr(t.name)}</h3>
        <p>{tr(t.text)}</p>
        {t.ready ? <ToolLink className="h-btn" to={t.path}>{tr(t.action)}<span aria-hidden="true">↗</span></ToolLink> : <span className="soon">{tr('Coming soon')}</span>}
      </div>
    </article>
  );

  return (
    <div className="home">
      <section className="h-hero">
        <div className="h-wrap">
          <div className="h-copy">
            <span className="h-pill">{tr('Free CV maker for job seekers')}</span>
            <h1>{words.slice(0, -2).join(' ')} <span>{words.slice(-2).join(' ')}</span></h1>
            <p>{tr('Pick a template, fill in your details, watch the preview and save it as a PDF.')}</p>
            <div className="h-actions">
              {first && <Link className="h-btn solid" to={`/editor/${first.id}`}>{tr('Create my CV')}<span aria-hidden="true">→</span></Link>}
              <button type="button" className="h-btn" onClick={scrollToTemplates}>{tr('See templates')}</button>
            </div>
            <ul className="h-ticks">
              {ticks.map((t) => <li key={t}>{tr(t)}</li>)}
            </ul>
          </div>
          <img className="h-scene" src={hero} fetchPriority="high" alt="" width="617" height="505" />
        </div>
        <div className="h-wrap h-formats">
          <strong><img src={picture('i-globe')} alt="" width="16" height="16" />{tr('Country formats')}</strong>
          <ul>
            {countries.map((c) => <li key={c.code}>{tr(c.name)}{!c.ready && <small> {tr('soon')}</small>}</li>)}
          </ul>
        </div>
      </section>

      <section className="h-section h-templates">
        <div className="h-wrap" ref={list}>
          <Heading no="01" title="CV templates" text="Look inside a design first, then use the one you like." />
          <TemplateCarousel templates={featured} onView={setViewing} stop={Boolean(viewing)} />
          <p className="h-center"><Link className="h-btn" to="/templates">{tr('View All Templates')}<span aria-hidden="true">→</span></Link></p>
        </div>
      </section>

      <section className="h-section h-mint">
        <div className="h-wrap">
          <Heading center no="02" title="Why use SohojCV?" text="Simple things that save you time when you apply." />
          <div className="h-reasons">
            {reasons.map(([icon, title, text]) => (
              <article key={title}>
                <i>{picture(`i-${icon}`) ? <img src={picture(`i-${icon}`)} alt="" width="20" height="20" /> : <Icon name={icon} />}</i>
                <h3>{tr(title)}</h3>
                <p>{tr(text)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="h-section h-cream">
        <div className="h-wrap">
          <Heading no="03" title="Career tools" text="Everything else you need for an application." />
          <div className="h-tools">
            {tools.filter((t) => wide.includes(t.path)).map(tool)}
            {first && (
              <article className="h-tool">
                <div className="h-art"><img src={picture('builder')} alt="" loading="lazy" /></div>
                <div className="h-body">
                  <h3>{tr('SohojCV')}</h3>
                  <p>{tr('Build a CV with a live preview and save it as a PDF.')}</p>
                  <Link className="h-btn" to={`/editor/${first.id}`}>{tr('Start your CV')}<span aria-hidden="true">↗</span></Link>
                </div>
              </article>
            )}
            {tools.filter((t) => !wide.includes(t.path)).map(tool)}
          </div>
        </div>
      </section>

      <section className="h-section">
        <div className="h-wrap">
          <Heading no="04" title="CV tips" text="Small changes that make a CV easier to read." />
          <ol className="h-tips">
            {tips.map(([title, text], i) => (
              <li key={title}>
                <div><b aria-hidden="true">0{i + 1}</b><img src={picture(tipArt[i % tipArt.length])} alt="" loading="lazy" /></div>
                <h3>{tr(title)}</h3>
                <p>{tr(text)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="h-section h-mint h-faq">
        <div className="h-wrap">
          <Faq />
          <img src={picture('short')} alt="" width="192" height="123" loading="lazy" />
        </div>
      </div>

      <section className="h-wrap h-cta">
        <div>
          <h2>{tr('Ready for your next interview?')}</h2>
          <p>{tr('Make your CV now and download it as a PDF.')}</p>
          {first && <Link className="h-btn lime" to={`/editor/${first.id}`}>{tr('Create my CV')}<span aria-hidden="true">→</span></Link>}
        </div>
        <img src={cta} alt="" width="410" height="300" loading="lazy" />
      </section>

      {viewing && <TemplateViewer template={viewing} onClose={() => setViewing(null)} />}
    </div>
  );
}
