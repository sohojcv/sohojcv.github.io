import ToolLink from '../components/ToolLink.jsx';
import { Link } from 'react-router-dom';
import { useRef } from 'react';
import Icon from '../components/Icon.jsx';
import { reasons } from '../core/home.js';
import { useT } from '../components/i18n.jsx';
import { PORTFOLIO_URL } from '../core/config.js';
import { demoData } from '../core/demo.js';
import { templates } from '../templates/registry.js';
import { EndBanner, Hero } from '../components/ToolSections.jsx';

const art = import.meta.glob('../assets/home/*.svg', { eager: true, import: 'default' });
const picture = (name) => art[`../assets/home/${name}.svg`];

const story = [
  'In Bangladesh, finding employment is already an uphill battle for millions of graduates and job seekers. While exploring the job market, I realized something unfair: CV writing and formatting had become a commercial business, charging struggling youth just to create a basic resume.',
  'It struck me deeply: Why should an unemployed candidate, who is looking for work because they need income, be forced to pay money just to make a CV? Why should anyone be disqualified before they even get an interview, simply because they cannot afford formatting or professional tools?',
  "I couldn't accept that.",
  'That conviction sparked SohojCV. I wanted to build an all-in-one, entirely free platform where any job seeker can create an ATS-friendly CV, resize photos and signatures for government (Teletalk) applications and generate cover letters, completely free, completely private, and directly in their browser.',
  'SohojCV is my tribute to every career-oriented youth starting their journey: 100% free, 100% private, and built to empower you from day one.',
];

const principles = [
  ['No paywall', 'The CV builder, templates and career tools are free.'],
  ['All-in-one toolkit', 'CV builder, photo resizer, ATS checker and cover letters in one place.'],
  ['Private and local', 'Your CV and images stay in your own browser.'],
];

const cards = [
  ['/templates', 'builder', 'CV Builder', 'Free CV templates with live preview.'],
  ['/tools/photo', 'photo', 'Photo & Signature', 'Resize for job applications'],
  ['/tools/ats', 'ats', 'ATS Checker', 'Check keywords and layout'],
  ['/tools/cover-letter', 'letter', 'Cover Letter Generator', 'Write a letter for any job'],
];

export default function About() {
  const tr = useT();
  const toolsSection = useRef(null);
  return (
    <div className="home svc pt">
      <Hero
        pill="Free and independent"
        title="About SohojCV"
        text="SohojCV is a free tool for making a clean CV: pick a template, fill in the form, check the live preview and save it as a PDF."
        ticks={['Free to use', 'No watermark', 'No sign up', 'Saved on your device']}
        art={<img src={picture('hero')} fetchPriority="high" alt="" width="600" height="450" />}
      >
        <div className="h-actions">
          <Link className="h-btn solid" to="/">{tr('Make your CV')}<span aria-hidden="true">→</span></Link>
          <button type="button" className="h-btn" onClick={() => toolsSection.current.scrollIntoView({ behavior: 'smooth' })}>{tr('Explore career tools')}</button>
        </div>
      </Hero>

      <section className="h-section">
        <div className="h-wrap">
          <div className="h-heading center">
            <h2>{tr('The story behind SohojCV')}</h2>
            <p>{tr('You do not need an account. Your CVs stay in your own browser.')}</p>
          </div>
          <div className="tp-story">
            <div>
              <h3>{tr('Why should someone without a job have to pay just to apply for work?')}</h3>
              {story.map((p) => <p key={p}>{tr(p)}</p>)}
              <span className="tp-sign">Didarul Islam Rana</span>
              <small>{tr('Founder and IT professional, SohojCV · Dhaka, Bangladesh')}</small>
            </div>
            <aside>
              <img src={demoData.basics.photo} alt="Didarul Islam Rana" width="140" height="140" />
              <strong>Didarul Islam Rana</strong>
              <p>
                {tr('Made by')} <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer">Didarul Islam Rana</a>{tr(', an IT professional in Dhaka, Bangladesh.')}
              </p>
              <span className="tp-badge">{tr('Built for job seekers · Free and ad-free')}</span>
              <ul>
                {principles.map(([title, text]) => <li key={title}><strong>{tr(title)}</strong><p>{tr(text)}</p></li>)}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section className="h-section h-mint">
        <div className="h-wrap">
          <div className="h-heading center">
            <h2>{tr('Why use SohojCV?')}</h2>
            <p>{tr('Simple things that save you time when you apply.')}</p>
          </div>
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

      <section className="h-section" ref={toolsSection}>
        <div className="h-wrap">
          <div className="h-heading center">
            <h2>{tr('Everything you need to apply')}</h2>
            <p>{tr('{n} free CV templates', { n: templates.length })}</p>
          </div>
          <div className="tp-tools">
            {cards.map(([to, image, title, text]) => (
              <ToolLink key={to} to={to}>
                <span><img src={picture(image)} alt="" loading="lazy" /></span>
                <h3>{tr(title)}</h3>
                <p>{tr(text)}</p>
              </ToolLink>
            ))}
          </div>
        </div>
      </section>

      <EndBanner title="Ready to build your professional CV?" text="Pick a template and make your CV." action="Make your CV" />
    </div>
  );
}
