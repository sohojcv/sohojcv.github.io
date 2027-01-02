import CvName from '../../components/CvName.jsx';
import './style.css';
import Arrange from '../../components/Arrange.jsx';
import customSections from '../../components/customSections.jsx';
import extraSections from '../../components/ExtraSections.jsx';
import { extraFields } from '../../core/fields.js';

export const meta = { id: 'T22', name: 'Grey Panel', tier: 'free',
  regions: ['BD', 'ME'], // country formats this design suits
  category: 'Professional',
  description: 'A grey side column and a shaded band for your name and contacts.',
  // Only what the original design has.
  columns: 2,
  // Section order of the design, one list per column.
  layout: [['education', 'skills', 'languages', 'hobbies'], ['experience', 'internships', 'trainings', 'workshops', 'volunteer', 'certifications', 'references', 'custom']],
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
      <div className="t22-items">
        {shown.map((item, i) => <div className="t22-item" key={i}>{render(item)}</div>)}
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

export default function T22({ data }) {
  const { basics } = data;
  const contacts = contactRows(basics);

  return (
    <article className="t22">
      <div className="t22-body">
        <aside>
          {basics.photo && <img className="t22-photo" src={basics.photo} alt="" />}
          <Arrange order={data.order}>
            <Section sid="education" title="Education" items={data.education} render={(e) => (
              <>
                <h3>{e.degree}</h3>
                <div>{e.school}</div>
                <div>{join([join([e.start, e.end], ' - '), e.result], ', ')}</div>
              </>
            )} />
            <Section sid="skills" title="Skills" className="t22-bullets" items={data.skills || []} render={(s) => s} />
            <Section sid="languages" title="Languages" items={data.languages} render={(l) => join([l.name, l.level], ' - ')} />
            <Section sid="hobbies" title="Interests" items={data.hobbies || []} render={(h) => h} />
          </Arrange>
        </aside>
        <div>
          <header>
            <div>
              <CvName>{basics.name}</CvName>
              {text(basics.title) && <div className="t22-title">{basics.title}</div>}
            </div>
            {contacts.length > 0 && (
              <ul>{contacts.map(([kind, value], i) => <li key={i}><Icon kind={kind} /><span>{value}</span></li>)}</ul>
            )}
          </header>
          <div className="t22-main">
            {text(basics.summary) && <section><h2>Profile</h2><p>{basics.summary}</p></section>}
            <Arrange order={data.order}>
              <Section sid="experience" title="Work Experience" items={data.experience} render={(e) => (
                <>
                  <div className="t22-head">
                    <h3>{e.role}</h3>
                    <strong>{join([join([e.company, e.location], ', '), join([e.start, e.end], ' - ')], ' | ')}</strong>
                    {text(e.desc) && <p>{e.desc}</p>}
                  </div>
                  <ul>{(e.bullets || []).filter(text).map((b, i) => <li key={i}>{b}</li>)}</ul>
                </>
              )} />
              {extraSections(data, Section)}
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
      </div>
    </article>
  );
}
