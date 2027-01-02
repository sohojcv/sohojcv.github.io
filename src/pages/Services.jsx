import { Link } from 'react-router-dom';
import Thumbnail from '../components/Thumbnail.jsx';
import { demoData, demoFor } from '../core/demo.js';
import { process, services } from '../core/services.js';
import { templates } from '../templates/registry.js';
import { useT } from '../components/i18n.jsx';
import hero from '../assets/home/services-hero.svg';
import '../home.css';
import '../services.css';

const Ask = ({ service, className = 'btn btn-primary', children }) => (
  <Link className={className} to="/contact" state={{ subject: service ? `Service request: ${service.name}` : 'Service request' }}>
    {children}
  </Link>
);

const ticks = ['Price confirmed first', 'Ask for changes', 'PDF ready to send'];

const reasons = [
  ['✎', 'Written from your details', 'We write from the details you send us.'],
  ['◎', 'Matched to the job', 'Written for the job you want.'],
  ['৳', 'Price confirmed first', 'We confirm the price before any work starts.'],
  ['↻', 'Ask for changes', 'Check your draft and ask for changes.'],
  ['↓', 'Ready to use', 'A PDF ready to send, and text you can edit.'],
  ['★', 'Free tools too', 'SohojCV and its career tools are free.'],
];

const questions = [
  ['How long does it take?', 'Send your details and we reply with the price and time needed.'],
  ['What details do I need to provide?', 'Tell us the service and the job you want, with your work experience, education and skills.'],
  ['Can I request revisions?', 'Yes. Check your draft, ask for changes and use the final version.'],
  ['Is my information confidential?', 'Contact form messages reach our email through Web3Forms, an outside service. We use them only to reply to you.'],
];

export default function Services() {
  const tr = useT();
  const [cv, letter, linkedin] = services;
  const design = templates[templates.length - 1];

  const features = [
    [cv, design && <div className="visual-page"><Thumbnail template={design} data={demoFor(design)} /></div>],
    [letter, (
      <div className="visual-letter" lang="en">
        <strong>Dear Hiring Manager,</strong>
        <p>I am writing to apply for the IT Officer position at [Company].</p>
        <p>My relevant skills include [your skills].</p>
        <p>Sincerely,<br />[Your name]</p>
      </div>
    )],
    [linkedin, (
      // A sample profile header. The site owner's own details, without phone or email.
      <div className="visual-profile" lang="en">
        <div className="cover">
          <b>Leading with knowledge,<br />growing with technology</b>
          <small>IT Support &amp; Networking</small>
        </div>
        <img className="avatar" src={demoData.basics.photo} alt="" />
        <strong>Didarul Islam (Rana)</strong>
        <span>Google Workspace | IT Support Specialist | Network Administration | MikroTik &amp; Cisco | 4+ Years Experience</span>
        <small>Dhaka, Bangladesh · <em>Contact info</em></small>
        <ul>
          <li><i>S</i>Steelmark Group</li>
          <li><i>N</i>Northern University Bangladesh</li>
        </ul>
        <div className="chips"><i>Open to</i><i>Add section</i></div>
      </div>
    )],
  ];

  return (
    <div className="home svc">
      <section className="h-hero">
        <div className="h-wrap">
          <div className="h-copy">
            <span className="h-pill">{tr('Writing services')}</span>
            <h1>{tr('Get your job documents written for you')}</h1>
            <p>{tr('No time to write? Send your details and get help with your CV, cover letter or LinkedIn profile.')}</p>
            <div className="h-actions">
              <Ask className="h-btn solid">{tr('Request a service')}</Ask>
              <Link className="h-btn" to="/">{tr('Make it yourself for free')}</Link>
            </div>
            <ul className="h-ticks">{ticks.map((t) => <li key={t}>{tr(t)}</li>)}</ul>
          </div>
          <img className="h-scene" src={hero} fetchPriority="high" alt="" width="800" height="560" />
        </div>
      </section>

      <section className="h-section">
        <div className="h-wrap">
          <div className="h-heading center">
            <h2>{tr('Choose your service')}</h2>
            <p>{tr('We confirm the price before any work starts.')}</p>
          </div>
          <div className="svc-cards">
            {features.map(([s, visual]) => (
              <article key={s.id}>
                <div className={`svc-shot svc-${s.id}`} aria-hidden="true">{visual}</div>
                <h3>{tr(s.name)}</h3>
                <p>{tr(s.text)}</p>
                <ul className="points">{s.points.map((p) => <li key={p}>{tr(p)}</li>)}</ul>
                <strong className="price">{s.price || tr('Price on request')}</strong>
                <Ask service={s} className="h-btn solid">{tr('Request {name}', { name: tr(s.name) })}</Ask>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="h-section h-mint">
        <div className="h-wrap">
          <div className="h-heading center">
            <h2>{tr('How it works')}</h2>
            <p>{tr('Three simple steps to get your documents.')}</p>
          </div>
          <ol className="svc-steps">
            {process.map(([title, text], i) => (
              <li key={title}>
                <b aria-hidden="true">{i + 1}</b>
                <h3>{tr(title)}</h3>
                <p>{tr(text)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="h-section">
        <div className="h-wrap">
          <div className="h-heading center"><h2>{tr('What you get')}</h2></div>
          {features.map(([service, visual]) => (
            <article key={service.id} className="svc-row">
              <div className={`svc-shot svc-${service.id}`} aria-hidden="true">{visual}</div>
              <div className="svc-text">
                <h3>{tr(service.name)}</h3>
                <p>{tr(service.text)}</p>
                <ul className="points">{service.points.map((p) => <li key={p}>{tr(p)}</li>)}</ul>
                <Ask service={service} className="h-btn">{tr('Request {name}', { name: tr(service.name) })}</Ask>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="h-section h-mint">
        <div className="h-wrap">
          <div className="h-heading center"><h2>{tr('Why choose SohojCV writing services?')}</h2></div>
          <ul className="svc-why">
            {reasons.map(([icon, title, text]) => (
              <li key={title}>
                <i aria-hidden="true">{icon}</i>
                <div><h3>{tr(title)}</h3><p>{tr(text)}</p></div>
              </li>
            ))}
          </ul>
          <div className="svc-banner">
            <h2>{tr('Prefer to do it yourself?')}</h2>
            <p>{tr('SohojCV and its career tools are free.')}</p>
            <Link className="h-btn" to="/">{tr('Start free')}</Link>
          </div>
        </div>
      </section>

      <div className="h-section h-faq">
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

      <section className="h-wrap svc-banner svc-end">
        <div>
          <h2>{tr('Ready for your next interview?')}</h2>
          <p>{tr('Tell us the job you want. We reply with the price and time needed.')}</p>
        </div>
        <Ask className="h-btn">{tr('Request a service')}</Ask>
      </section>
    </div>
  );
}
