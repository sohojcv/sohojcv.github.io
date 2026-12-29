import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { reasons } from '../core/home.js';
import { useT } from '../components/i18n.jsx';
import { PORTFOLIO_URL } from '../core/config.js';
import builder from '../assets/home/builder.svg';
import '../home.css';
import '../look.css';

const art = import.meta.glob('../assets/home/i-*.svg', { eager: true, import: 'default' });

export default function About() {
  const tr = useT();
  return (
    <div className="look">
      <section className="look-top look-about">
        <div className="about">
          <img src={builder} alt="" width="190" height="121" />
          <h1>{tr('About')}</h1>
          <p>{tr('SohojCV is a free tool for making a clean CV: pick a template, fill in the form, check the live preview and save it as a PDF.')}</p>
          <p>{tr('You do not need an account. Your CVs stay in your own browser.')}</p>
          <p>
            {tr('Made by')} <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer">Didarul Islam Rana</a>{tr(', an IT professional in Dhaka, Bangladesh.')}
          </p>
          <p><Link className="h-btn solid" to="/">{tr('Make your CV')}<span aria-hidden="true">→</span></Link></p>
        </div>
      </section>
      <section className="h-section">
        <div className="h-wrap">
          <div className="h-heading center">
            <h2>{tr('Why use SohojCV?')}</h2>
            <p>{tr('Simple things that save you time when you apply.')}</p>
          </div>
          <div className="h-reasons">
            {reasons.map(([icon, title, text]) => (
              <article key={title}>
                <i>{art[`../assets/home/i-${icon}.svg`] ? <img src={art[`../assets/home/i-${icon}.svg`]} alt="" width="20" height="20" /> : <Icon name={icon} />}</i>
                <h3>{tr(title)}</h3>
                <p>{tr(text)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
