import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import TemplateCard from '../components/TemplateCard.jsx';
import TemplateViewer from '../components/TemplateViewer.jsx';
import Thumbnail from '../components/Thumbnail.jsx';
import { demoFor } from '../core/demo.js';
import { useT } from '../components/i18n.jsx';
import { templates } from '../templates/registry.js';
import '../home.css';
import '../services.css';
import '../templates.css';

// ATS is not a design style: it lists the one column layouts, which ATS read in the right order.
const ATS = 'ATS';
const categories = [ATS, ...new Set(templates.map((t) => t.category).filter(Boolean))];
const inCategory = (t, c) => (c === ATS ? !(t.columns > 1) : t.category === c);
const free = templates.filter((t) => t.tier === 'free').length;
// Three colourful designs for the fan in the header: left, right, front.
const fan = ['T10', 'T02', 'T13'].map((id, i) => templates.find((t) => t.id === id) || templates[i]).filter(Boolean);

const reasons = [
  ['≡', 'ATS friendly layouts', 'One column layouts, which ATS software reads more reliably.'],
  ['✎', 'Easy to fill in', 'Fill the form and watch your CV change while you type.'],
  ['◎', 'Country formats', 'Formats for Bangladesh, Europe, the Middle East and the USA.'],
  ['↓', 'Free PDF download', 'Download your PDF without paying or signing up.'],
];

const questions = [
  ['Are these templates really free?', 'Yes. You can make and download your CV without paying or signing up.'],
  ['Are these CV templates ATS friendly?', 'One column layouts are easier for ATS software to read. Choose ATS above to see them. No template can promise to pass every system.'],
  ['Can I download in PDF format?', 'Yes. Tap Save PDF and choose Save as PDF. The text stays selectable.'],
  ['Do I need to create an account?', 'No. Your CV is saved in this browser on your device.'],
];

export default function Templates() {
  const tr = useT();
  const [viewing, setViewing] = useState(null);
  const [category, setCategory] = useState('');
  const [query, setQuery] = useState('');
  const words = query.trim().toLowerCase();
  const tools = useRef(null);
  const browse = () => tools.current.scrollIntoView({ behavior: 'smooth' });

  const shown = templates.filter((t) => {
    if (category && !inCategory(t, category)) return false;
    // Matches the English text and the text in the chosen language.
    const text = [t.name, t.category, t.description].filter(Boolean).flatMap((v) => [v, tr(v)]);
    return text.join(' ').toLowerCase().includes(words);
  });

  return (
    <>
      <div className="home svc tpl">
        <section className="h-hero">
          <div className="h-wrap">
            <div className="h-copy">
              <span className="h-pill">{tr('Explore CV Templates')}</span>
              <h1><em>{free}+</em> {tr('free CV templates')}</h1>
              <p>{tr('Find the perfect professional CV template for your career.')}</p>
              <form className="tpl-search" onSubmit={(e) => { e.preventDefault(); browse(); }}>
                <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={tr('Search templates')} aria-label={tr('Search templates')} />
                <button type="submit" className="h-btn solid">{tr('Browse templates')}</button>
              </form>
              <ul className="h-ticks">
                {['Free to use', 'PDF download', 'No sign up', 'ATS friendly layouts'].map((t) => <li key={t}>{tr(t)}</li>)}
              </ul>
            </div>
            <div className="tpl-fan" aria-hidden="true">
              {fan.map((t) => <Thumbnail key={t.id} template={t} data={demoFor(t)} />)}
            </div>
          </div>
        </section>

        <div className="h-wrap tpl-list" ref={tools}>
          <div className="tpl-filters" role="group" aria-label={tr('Categories')}>
            {['', ...categories].map((c) => (
              <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>
                {tr(c || 'All')}{!c && ` (${templates.length})`}
              </button>
            ))}
          </div>
          {category === ATS && <p className="section-text">{tr('One column layouts, which ATS software reads more reliably.')}</p>}
          {shown.length === 0 && <p className="section-text" role="status">{tr('No templates match your search.')}</p>}
          <div className="tpl-grid">
            {shown.map((t) => <TemplateCard key={t.id} template={t} onView={setViewing} details />)}
          </div>
          {!category && !words && (
            <div className="tpl-soon">
              <b aria-hidden="true">+</b>
              <div>
                <strong>{tr('More templates coming soon')}</strong>
                <p>{tr('New designs are on the way.')}</p>
              </div>
              <Link className="h-btn solid" to="/contact">{tr('Suggest a design')}</Link>
            </div>
          )}
        </div>

        <section className="h-section">
          <div className="h-wrap">
            <div className="h-heading center"><h2>{tr('Why use SohojCV templates?')}</h2></div>
            <ul className="svc-why tpl-why">
              {reasons.map(([icon, title, text]) => (
                <li key={title}>
                  <i aria-hidden="true">{icon}</i>
                  <div><h3>{tr(title)}</h3><p>{tr(text)}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="h-wrap svc-banner svc-end">
          <div>
            <h2>{tr('Want it written for you?')}</h2>
            <p>{tr('Send your details and get help with your CV.')}</p>
          </div>
          <Link className="h-btn" to="/services">{tr('CV writing')}</Link>
        </section>

        <div className="h-section h-mint h-faq">
          <div className="h-wrap">
            <section className="wrap faq">
              <h2 className="section-title">{tr('Frequently asked questions')}</h2>
              {questions.map(([question, answer]) => (
                <details key={question}>
                  <summary>{tr(question)}</summary>
                  <p>{tr(answer)}</p>
                </details>
              ))}
            </section>
          </div>
        </div>

        <section className="h-wrap svc-banner svc-end tpl-cta">
          <div>
            <h2>{tr('Ready to land your dream job?')}</h2>
            <p>{tr('Pick a template and make your CV.')}</p>
          </div>
          {templates[0] && <Link className="h-btn" to={`/editor/${templates[0].id}`}>{tr('Create my CV')}</Link>}
        </section>
      </div>
      {viewing && <TemplateViewer template={viewing} onClose={() => setViewing(null)} />}
    </>
  );
}
