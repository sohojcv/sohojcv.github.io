import CvName from '../../components/CvName.jsx';
import './style.css';
import { sample } from './sample.js';
import Arrange from '../../components/Arrange.jsx';
import customSections from '../../components/customSections.jsx';
import extraSections from '../../components/ExtraSections.jsx';
import { extraFields } from '../../core/fields.js';

export const meta = { id: 'T27', name: 'Blue Band', tier: 'free',
  regions: ['BD'], // country formats this design suits
  category: 'Creative',
  sample, // made-up content for the card and View
  description: 'Blue headings, a dark name card under your photo and language dots.',
  // Only what the original design has.
  columns: 2,
  // Section order of the design, one list per column.
  layout: [['projects', 'languages', 'software', 'skills', 'hobbies', 'brands'], ['experience', 'internships', 'trainings', 'workshops', 'volunteer', 'education', 'certifications', 'references', 'custom']],
  fields: {
    ...extraFields,
    basics: ['name', 'title', 'email', 'phone', 'address', 'links', 'photo', 'summary'],
    experience: ['role', 'company', 'location', 'start', 'end', 'desc', 'bullets'],
    education: ['degree', 'school', 'start', 'end', 'result'],
    projects: ['name', 'desc', 'link', 'image'],
    brands: ['name', 'logo'],
    languages: ['name', 'level'],
    software: true,
    skills: true,
    hobbies: true,
    certifications: ['name', 'issuer', 'year'],
    references: ['name', 'role', 'email', 'phone'],
  },
};

const text = (value) => (value || '').trim();
const join = (parts, sep) => parts.map(text).filter(Boolean).join(sep);
const filled = (item) => [item].flatMap((v) => (typeof v === 'string' ? v : Object.values(v).flat())).some(text);
const webName = (link) => link.replace(/^https?:\/\/(www\.)?/i, '');

function Section({ title, items = [], className = '', render }) {
  const shown = items.filter(filled);
  if (shown.length === 0) return null;
  return (
    <section className={className}>
      <h2>{title}</h2>
      <div className="t27-items">
        {shown.map((item, i) => <div className="t27-item" key={i}>{render(item)}</div>)}
      </div>
    </section>
  );
}

const ICONS = {
  Phone: 'M8 5l2 4-2 1.5c1 2.5 3 4.5 5.5 5.5L15 14l4 2c0 2-1.5 3-3 3-5.5 0-11-5.5-11-11 0-1.5 1-3 3-3z',
  Email: 'M4 6h16v12H4z M4 7l8 6 8-6',
  Address: 'M12 20s-6-5.4-6-10a6 6 0 0 1 12 0c0 4.6-6 10-6 10z M12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  Web: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z M4 12h16 M12 4c-4.5 4.5-4.5 11.5 0 16 M12 4c4.5 4.5 4.5 11.5 0 16',
};
const Icon = ({ kind }) => <svg viewBox="0 0 24 24" role="img" aria-label={kind}><path d={ICONS[kind]} /></svg>;
const contactRows = (basics) => [
  ['Phone', basics.phone],
  ['Email', basics.email],
  ['Address', basics.address],
  ...(basics.links || []).map((link) => ['Web', webName(link)]),
].filter(([, value]) => text(value));

// Words people type for a language level, as filled dots out of five.
const LEVELS = { native: 5, mother: 5, fluent: 4, advanced: 4, professional: 4, intermediate: 3, conversational: 3, basic: 2, beginner: 1 };
const dots = (level) => LEVELS[text(level).replace(/[\u2063\u2064]/g, '').toLowerCase().split(/\s+/)[0]] ?? null;

export default function T27({ data }) {
  const { basics } = data;
  const contacts = contactRows(basics);
  const jobs = data.experience.filter((e) => text(e.role) || text(e.company));
  const [first, ...rest] = text(basics.name).split(/\s+/);

  return (
    <article className="t27">
      <div className="t27-body">
        <aside>
          <header>
            {basics.photo && <img className="t27-photo" src={basics.photo} alt="" />}
            <CvName>{first}{rest.length > 0 && <span> {rest.join(' ')}</span>}</CvName>
            {text(basics.title) && <div className="t27-title">{basics.title}</div>}
            {contacts.length > 0 && (
              <ul>{contacts.map(([kind, value], i) => <li key={i}><i><Icon kind={kind} /></i><span>{value}</span></li>)}</ul>
            )}
          </header>
          <Arrange order={data.order}>
            <Section sid="projects" title="Special Project" items={data.projects} render={(p) => (
              <>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <div>{p.link}</div>
                {p.image && <img className="t27-qr" src={p.image} alt="" />}
              </>
            )} />
            <Section sid="languages" title="Language" className="t27-lang" items={data.languages} render={(l) => {
              const value = dots(l.level);
              return (
                <>
                  <span>{l.name}</span>
                  {value === null ? <span>{l.level}</span> : (
                    <span className="t27-dots" role="img" aria-label={l.level}>{[1, 2, 3, 4, 5].map((n) => <b key={n} className={n <= value ? 'on' : ''} />)}</span>
                  )}
                </>
              );
            }} />
            <Section sid="software" title="Computer Skills" className="t27-list" items={data.software || []} render={(s) => s} />
            <Section sid="skills" title="Skills" className="t27-list" items={data.skills || []} render={(s) => s} />
            <Section sid="hobbies" title="Interests" className="t27-list" items={data.hobbies || []} render={(h) => h} />
            <Section sid="brands" title="Brands I’ve Worked With" className="t27-brands" items={data.brands || []} render={(b) => (
              b.logo ? <img src={b.logo} alt={b.name} /> : <strong>{b.name}</strong>
            )} />
          </Arrange>
        </aside>
        <div className="t27-main">
          {text(basics.summary) && <section><h2>Objective</h2><p>{basics.summary}</p></section>}
          {jobs.length > 0 && (
            <section>
              <h2>Career Summary</h2>
              <ol>{jobs.map((e, i) => <li key={i}>{join([e.role, e.company], ', ')}</li>)}</ol>
            </section>
          )}
          <Arrange order={data.order}>
            <Section sid="experience" title="Experience" items={data.experience} render={(e) => (
              <>
                <div className="t27-head">
                  <div className="t27-row"><h3>{e.role}</h3><span>{join([e.start, e.end], ' - ')}</span></div>
                  {text(e.company) && <div className="t27-at">at <strong>{join([e.company, e.location], ', ')}</strong></div>}
                  {text(e.desc) && <p>{e.desc}</p>}
                </div>
                <ul>{(e.bullets || []).filter(text).map((b, i) => <li key={i}>{b}</li>)}</ul>
              </>
            )} />
            {extraSections(data, Section)}
            <Section sid="education" title="Education" items={data.education} render={(e) => (
              <>
                <div className="t27-row"><h3>{e.degree}</h3><span>{text(e.end) && `Passing Year : ${e.end}`}</span></div>
                <dl className="t27-at">
                  {[['Name of Institute', e.school], ['Result', e.result]].filter(([, v]) => text(v)).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>: {v}</dd></div>)}
                </dl>
              </>
            )} />
            <Section sid="certifications" title="Certifications" items={data.certifications} render={(c) => join([c.name, c.issuer, c.year], ' | ')} />
            <Section sid="references" title="Reference" className="t27-refs" items={data.references} render={(r) => (
              <>
                <h3>{r.name}</h3>
                <div>{r.role}</div>
                <div>{text(r.contact) && `Mobile No: ${r.contact}`}</div>
              </>
            )} />
            {customSections(data, Section)}
          </Arrange>
        </div>
      </div>
    </article>
  );
}
