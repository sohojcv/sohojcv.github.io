import { Link } from 'react-router-dom';
import { useT } from './i18n.jsx';
import '../home.css';
import '../services.css';
import '../photo.css';
import '../toolpage.css';

// The parts every new-look tool page shares: the hero on top, and below the tool
// the three steps, the privacy note, the questions and the closing banner.
export function Hero({ pill = 'Free career tool', title, text, ticks, art, children, actions }) {
  const tr = useT();
  return (
    <section className="h-hero">
      <div className="h-wrap">
        <div className="h-copy">
          <span className="h-pill">{tr(pill)}</span>
          <h1>{tr(title)}</h1>
          <p>{tr(text)}</p>
          {children}
          <ul className="h-ticks">{ticks.map((t) => <li key={t}>{tr(t)}</li>)}</ul>
          {actions}
        </div>
        <div className="tp-art">{art}</div>
      </div>
    </section>
  );
}

export function Steps({ steps, note }) {
  const tr = useT();
  return (
    <section className="h-section h-mint">
      <div className="h-wrap">
        <div className="h-heading"><h2>{tr('How it works')}</h2></div>
        <ol className="svc-steps">
          {steps.map(([title, text], i) => (
            <li key={title}><b aria-hidden="true">{i + 1}</b><h3>{tr(title)}</h3><p>{tr(text)}</p></li>
          ))}
        </ol>
        <div className="pt-private">
          <strong>{tr('Your data stays on your device')}</strong>
          <p>{tr(note)}</p>
        </div>
      </div>
    </section>
  );
}

export function Questions({ list }) {
  const tr = useT();
  return (
    <div className="h-section h-faq">
      <div className="h-wrap">
        <section className="wrap faq">
          <h2 className="section-title">{tr('Frequently asked questions')}</h2>
          {list.map(([question, answer]) => (
            <details key={question}><summary>{tr(question)}</summary><p>{tr(answer)}</p></details>
          ))}
        </section>
      </div>
    </div>
  );
}

export function EndBanner({ title, text, to = '/templates', action = 'Browse templates' }) {
  const tr = useT();
  return (
    <section className="h-wrap svc-banner svc-end">
      <div>
        <h2>{tr(title)}</h2>
        <p>{tr(text)}</p>
      </div>
      <Link className="h-btn" to={to}>{tr(action)}</Link>
    </section>
  );
}
