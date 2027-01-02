import CvName from '../../components/CvName.jsx';
import './style.css';
import Arrange from '../../components/Arrange.jsx';
import customSections from '../../components/customSections.jsx';
import extraSections from '../../components/ExtraSections.jsx';
import { extraFields } from '../../core/fields.js';

export const meta = { id: 'T20', name: 'Navy Gold', tier: 'free',
  regions: ['ME', 'BD'], // country formats this design suits
  category: 'Corporate',
  description: 'A navy side column with gold headings and dates.',
  // Only what the original design has.
  columns: 2,
  // Section order of the design, one list per column.
  layout: [['languages', 'skills', 'hobbies'], ['experience', 'internships', 'trainings', 'workshops', 'volunteer', 'education', 'certifications', 'references', 'custom']],
  fields: {
    ...extraFields,
    basics: ['name', 'title', 'email', 'phone', 'address', 'links', 'photo', 'summary'],
    experience: ['role', 'company', 'location', 'start', 'end', 'desc', 'bullets'],
    education: ['degree', 'school', 'start', 'end', 'result'],
    skills: true,
    languages: ['name', 'level'],
    hobbies: true,
    certifications: ['name', 'issuer', 'year'],
    references: ['name', 'role', 'email', 'phone'],
    personal: true,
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
      <div className="t20-items">
        {shown.map((item, i) => <div className="t20-item" key={i}>{render(item)}</div>)}
      </div>
    </section>
  );
}

export default function T20({ data }) {
  const { basics } = data;
  const contacts = [basics.address, basics.email, basics.phone, ...(basics.links || []).map(webName)].filter(text);
  const personal = (data.personal || []).filter((p) => text(p.value));

  return (
    <article className="t20">
      <div className="t20-body">
        <aside>
          {basics.photo && <img className="t20-photo" src={basics.photo} alt="" />}
          {contacts.length > 0 && <section><h2>Contact</h2>{contacts.map((value, i) => <div className="t20-item" key={i}>{value}</div>)}</section>}
          {personal.length > 0 && <section><h2>Personal Info</h2>{personal.map((p, i) => <div className="t20-item" key={i}>{p.label}: {p.value}</div>)}</section>}
          <Arrange order={data.order}>
            <Section sid="languages" title="Languages" items={data.languages} render={(l) => join([l.name, l.level], ' — ')} />
            <Section sid="skills" title="Skills" items={data.skills || []} render={(s) => s} />
            <Section sid="hobbies" title="Interests" items={data.hobbies || []} render={(h) => h} />
          </Arrange>
        </aside>
        <div className="t20-main">
          <CvName>{basics.name}</CvName>
          {text(basics.title) && <div className="t20-title">{basics.title}</div>}
          {text(basics.summary) && <section><h2>About Me</h2><p>{basics.summary}</p></section>}
          <Arrange order={data.order}>
            <Section sid="experience" title="Work Experience" items={data.experience} render={(e) => (
              <>
                <div className="t20-head">
                  <div className="t20-row"><h3>{e.role}</h3><strong>{join([e.start, e.end], ' – ')}</strong></div>
                  <em>{join([e.company, e.location], ', ')}</em>
                  {text(e.desc) && <p>{e.desc}</p>}
                </div>
                <ul>{(e.bullets || []).filter(text).map((b, i) => <li key={i}>{b}</li>)}</ul>
              </>
            )} />
            {extraSections(data, Section)}
            <Section sid="education" title="Education" items={data.education} render={(e) => (
              <>
                <div className="t20-row"><h3>{e.degree}</h3><strong>{join([e.start, e.end], ' – ')}</strong></div>
                <em>{join([e.school, e.result], ' | ')}</em>
              </>
            )} />
            <Section sid="certifications" title="Certifications" items={data.certifications} render={(c) => join([c.name, c.issuer, c.year], ' | ')} />
            <Section sid="references" title="References" items={data.references} render={(r) => (
              <>
                <h3>{r.name}</h3>
                <div>{r.role}</div>
                <div>{r.contact}</div>
              </>
            )} />
            {customSections(data, Section)}
          </Arrange>
        </div>
      </div>
    </article>
  );
}
