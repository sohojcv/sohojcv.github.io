import CvName from '../../components/CvName.jsx';
import './style.css';
import Arrange from '../../components/Arrange.jsx';
import customSections from '../../components/customSections.jsx';
import extraSections from '../../components/ExtraSections.jsx';
import { extraFields } from '../../core/fields.js';

export const meta = { id: 'T25', name: 'Teal Highlights', tier: 'free',
  regions: ['US', 'EU'], // country formats this design suits
  category: 'Modern',
  description: 'A teal header, bar headings and boxed achievements.',
  // Only what the original design has.
  columns: 1,
  // Section order of the design, one list per column.
  layout: [['summary', 'skills', 'software', 'awards', 'experience', 'internships', 'trainings', 'workshops', 'volunteer', 'education', 'certifications', 'projects', 'languages', 'references', 'custom']],
  fields: {
    ...extraFields,
    basics: ['name', 'title', 'email', 'phone', 'address', 'links', 'summary'],
    experience: ['role', 'company', 'location', 'start', 'end', 'desc', 'bullets'],
    education: ['degree', 'school', 'start', 'end', 'result'],
    skills: true,
    software: true,
    languages: ['name', 'level'],
    certifications: ['name', 'issuer', 'year'],
    projects: ['name', 'desc', 'link'],
    references: ['name', 'role', 'email', 'phone'],
    awards: ['name', 'year'],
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
      <div className="t25-items">
        {shown.map((item, i) => <div className="t25-item" key={i}>{render(item)}</div>)}
      </div>
    </section>
  );
}

export default function T25({ data }) {
  const { basics } = data;
  const contacts = [basics.address, basics.phone, basics.email, ...(basics.links || []).map(webName)].filter(text);

  return (
    <article className="t25">
      <header>
        <div>
          <CvName>{basics.name}</CvName>
          {text(basics.title) && <div className="t25-title">{basics.title}</div>}
          {contacts.length > 0 && <div className="t25-contacts">{contacts.join('  |  ')}</div>}
        </div>
      </header>
      {text(basics.summary) && <section><h2>Professional Summary</h2><p>{basics.summary}</p></section>}
      <Arrange order={data.order}>
        <Section sid="skills" title="Core Skills" className="t25-cols" items={data.skills || []} render={(s) => s} />
        <Section sid="software" title="Tools &amp; Technologies" className="t25-inline" items={data.software || []} render={(s) => s} />
        <Section sid="awards" title="Key Achievements" className="t25-box" items={data.awards || []} render={(a) => join([a.name, a.year], ' | ')} />
        <Section sid="experience" title="Professional Experience" items={data.experience} render={(e) => (
          <>
            <div className="t25-head">
              <div className="t25-row"><h3>{join([e.role, join([e.company, e.location], ', ')], ' | ')}</h3><span className="t25-date">{join([e.start, e.end], ' – ')}</span></div>
              {text(e.desc) && <p>{e.desc}</p>}
            </div>
            <ul>{(e.bullets || []).filter(text).map((b, i) => <li key={i}>{b}</li>)}</ul>
          </>
        )} />
        {extraSections(data, Section)}
        <Section sid="education" title="Education" items={data.education} render={(e) => (
          <>
            <div className="t25-row"><h3>{e.degree}</h3><span className="t25-date">{join([e.start, e.end], ' – ')}</span></div>
            <div>{join([e.school, e.result], ' | ')}</div>
          </>
        )} />
        <Section sid="certifications" title="Certifications" items={data.certifications} render={(c) => join([c.name, c.issuer, c.year], ' | ')} />
        <Section sid="projects" title="Projects" items={data.projects} render={(p) => (
          <>
            <h3>{p.name}</h3>
            <div>{p.desc}</div>
            <div>{p.link}</div>
          </>
        )} />
        <Section sid="languages" title="Languages" className="t25-inline" items={data.languages} render={(l) => join([l.name, l.level], ' – ')} />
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
