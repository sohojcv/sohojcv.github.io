import CvName from '../../components/CvName.jsx';
import './style.css';
import Arrange from '../../components/Arrange.jsx';
import customSections from '../../components/customSections.jsx';
import extraSections from '../../components/ExtraSections.jsx';
import { extraFields } from '../../core/fields.js';

export const meta = { id: 'T23', name: 'Timeline Edge', tier: 'free',
  regions: ['BD'], // country formats this design suits
  category: 'Modern',
  description: 'Dates and companies on the left of a timeline, details on the right.',
  // Only what the original design has.
  columns: 2,
  // Section order of the design, one list per column.
  layout: [['languages', 'skills', 'experience', 'internships', 'trainings', 'workshops', 'volunteer', 'education', 'certifications', 'projects', 'references', 'custom']],
  fields: {
    ...extraFields,
    basics: ['name', 'title', 'email', 'phone', 'address', 'links', 'photo', 'summary'],
    experience: ['role', 'company', 'location', 'start', 'end', 'desc', 'bullets'],
    education: ['degree', 'school', 'start', 'end', 'result'],
    skills: true,
    languages: ['name', 'level'],
    certifications: ['name', 'issuer', 'year'],
    projects: ['name', 'desc', 'link'],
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
      <div className="t23-items">
        {shown.map((item, i) => <div className="t23-item" key={i}>{render(item)}</div>)}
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

// One timeline row: what and when on the left, the details on the right.
const Row = ({ left, date, children }) => (
  <div className="t23-row">
    <div className="t23-when"><strong>{left}</strong><div>{date}</div></div>
    <div className="t23-what">{children}</div>
  </div>
);

export default function T23({ data }) {
  const { basics } = data;
  const contacts = contactRows(basics);

  return (
    <article className="t23">
      <header>
        {basics.photo && <img className="t23-photo" src={basics.photo} alt="" />}
        <div>
          <CvName>{basics.name}</CvName>
          {text(basics.title) && <div className="t23-title">{basics.title}</div>}
          {contacts.length > 0 && (
            <ul>{contacts.map(([kind, value], i) => <li key={i}><Icon kind={kind} /><span>{value}</span></li>)}</ul>
          )}
          {text(basics.summary) && <p>{basics.summary}</p>}
        </div>
      </header>
      <Arrange order={data.order}>
        <Section sid="languages" title="Languages" className="t23-inline" items={data.languages} render={(l) => <>{l.name}{text(l.level) && ` (${l.level})`}</>} />
        <Section sid="skills" title="Skills" className="t23-inline" items={data.skills || []} render={(s) => s} />
        <Section sid="experience" title="Work Experience" items={data.experience} render={(e) => (
          <Row left={join([e.company, e.location], ', ')} date={join([e.start, e.end], ' – ')}>
            <h3 className="t23-head">{e.role}</h3>
            {text(e.desc) && <p>{e.desc}</p>}
            <ul>{(e.bullets || []).filter(text).map((b, i) => <li key={i}>{b}</li>)}</ul>
          </Row>
        )} />
        {extraSections(data, Section)}
        <Section sid="education" title="Education" items={data.education} render={(e) => (
          <Row left={e.school} date={join([e.start, e.end], ' – ')}>
            <h3>{e.degree}</h3>
            <div>{e.result}</div>
          </Row>
        )} />
        <Section sid="certifications" title="Certifications" items={data.certifications} render={(c) => (
          <Row left={c.issuer} date={c.year}><h3>{c.name}</h3></Row>
        )} />
        <Section sid="projects" title="Projects" items={data.projects} render={(p) => (
          <Row left={p.name} date={p.link}><div>{p.desc}</div></Row>
        )} />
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
