import CvName from '../../components/CvName.jsx';
import './style.css';
import Arrange from '../../components/Arrange.jsx';
import customSections from '../../components/customSections.jsx';
import extraSections from '../../components/ExtraSections.jsx';
import { extraFields } from '../../core/fields.js';

export const meta = { id: 'T18', name: 'Green Header', tier: 'free',
  regions: ['US', 'ME'], // country formats this design suits
  category: 'Modern',
  description: 'A green header card with a round photo over one clear column.',
  // Only what the original design has.
  columns: 1,
  // Section order of the design, one list per column.
  layout: [['summary', 'experience', 'internships', 'trainings', 'workshops', 'volunteer', 'education', 'certifications', 'projects', 'languages', 'references', 'custom']],
  fields: {
    ...extraFields,
    basics: ['name', 'title', 'email', 'phone', 'address', 'links', 'photo', 'summary'],
    experience: ['role', 'company', 'location', 'start', 'end', 'desc', 'bullets'],
    education: ['degree', 'school', 'start', 'end', 'result'],
    skills: true,
    certifications: ['name', 'issuer', 'year'],
    projects: ['name', 'desc', 'link'],
    languages: ['name', 'level'],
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
      <div className="t18-items">
        {shown.map((item, i) => <div className="t18-item" key={i}>{render(item)}</div>)}
      </div>
    </section>
  );
}

const LABELS = { Phone: 'Phone', Email: 'Email', Address: 'Location', Web: 'Web' };

export default function T18({ data }) {
  const { basics } = data;
  const skills = (data.skills || []).map(text).filter(Boolean);
  const contacts = [
    ['Phone', basics.phone],
    ['Email', basics.email],
    ...(basics.links || []).map((link) => ['Web', webName(link)]),
    ['Address', basics.address],
  ].filter(([, value]) => text(value));

  return (
    <article className="t18">
      <header>
        {basics.photo && <img className="t18-photo" src={basics.photo} alt="" />}
        <div>
          <CvName>{basics.name}</CvName>
          {text(basics.title) && <div className="t18-title">{basics.title}</div>}
          {contacts.length > 0 && (
            <ul className="t18-contacts">
              {contacts.map(([kind, value], i) => <li key={i}><strong>{LABELS[kind]}:</strong> {value}</li>)}
            </ul>
          )}
          {skills.length > 0 && <div className="t18-skills"><strong>Key Skills:</strong> {skills.join(', ')}</div>}
        </div>
      </header>
      {text(basics.summary) && <section className="t18-summary"><h2>Professional Summary</h2><p>{basics.summary}</p></section>}
      <Arrange order={data.order}>
        <Section sid="experience" title="Professional Experience" items={data.experience} render={(e) => (
          <>
            <div className="t18-head">
              <div className="t18-row"><h3>{e.role}</h3><span className="t18-date">{join([e.start, e.end], ' – ')}</span></div>
              <div className="t18-org">{join([e.company, e.location], ' · ')}</div>
              {text(e.desc) && <p>{e.desc}</p>}
            </div>
            <ul>{(e.bullets || []).filter(text).map((b, i) => <li key={i}>{b}</li>)}</ul>
          </>
        )} />
        {extraSections(data, Section)}
        <Section sid="education" title="Education" items={data.education} render={(e) => (
          <>
            <div className="t18-row"><h3>{e.degree}</h3><span className="t18-date">{join([e.start, e.end], ' – ')}</span></div>
            <div className="t18-org">{join([e.school, e.result], ' · ')}</div>
          </>
        )} />
        <Section sid="certifications" title="Certifications" items={data.certifications} render={(c) => (
          <div className="t18-row"><span>{join([c.name, c.issuer], ' · ')}</span><span className="t18-date">{c.year}</span></div>
        )} />
        <Section sid="projects" title="Projects" items={data.projects} render={(p) => (
          <>
            <h3>{p.name}</h3>
            <div>{p.desc}</div>
            <div className="t18-org">{p.link}</div>
          </>
        )} />
        <Section sid="languages" title="Languages" items={data.languages} render={(l) => <><strong>{l.name}</strong>{text(l.level) && ` – ${l.level}`}</>} />
        <Section sid="references" title="References" items={data.references} render={(r) => (
              <>
                <h3>{r.name}</h3>
                <div>{r.role}</div>
                <div>{r.contact}</div>
              </>
            )} />
        {customSections(data, Section)}
      </Arrange>
    </article>
  );
}
