import CvName from '../../components/CvName.jsx';
import './style.css';
import Arrange from '../../components/Arrange.jsx';
import customSections from '../../components/customSections.jsx';
import extraSections from '../../components/ExtraSections.jsx';
import { extraFields } from '../../core/fields.js';

export const meta = { id: 'T19', name: 'Slate Header', tier: 'free',
  regions: ['BD', 'ME'], // country formats this design suits
  category: 'Professional',
  description: 'Skill chips beside a slate header with your summary.',
  // Only what the original design has.
  columns: 2,
  // Section order of the design, one list per column.
  layout: [['skills', 'languages', 'hobbies'], ['experience', 'internships', 'trainings', 'workshops', 'volunteer', 'projects', 'certifications', 'education', 'references', 'custom']],
  fields: {
    ...extraFields,
    basics: ['name', 'title', 'email', 'phone', 'address', 'links', 'photo', 'summary'],
    experience: ['role', 'company', 'start', 'end', 'desc', 'bullets'],
    education: ['degree', 'school', 'start', 'end', 'result'],
    skills: true,
    languages: ['name', 'level'],
    hobbies: true,
    projects: ['name', 'desc', 'link'],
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
      <div className="t19-items">
        {shown.map((item, i) => <div className="t19-item" key={i}>{render(item)}</div>)}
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

export default function T19({ data }) {
  const { basics } = data;
  const contacts = contactRows(basics);
  const personal = (data.personal || []).filter((p) => text(p.value));

  return (
    <article className="t19">
      <div className="t19-body">
        <aside>
          {basics.photo && <img className="t19-photo" src={basics.photo} alt="" />}
          {contacts.length > 0 && (
            <ul className="t19-contacts">
              {contacts.map(([kind, value], i) => <li key={i}><Icon kind={kind} /><span>{value}</span></li>)}
              {personal.map((p, i) => <li key={`p${i}`}><span>{p.label}: {p.value}</span></li>)}
            </ul>
          )}
          <Arrange order={data.order}>
            <Section sid="skills" title="Skills" className="t19-chips" items={data.skills || []} render={(s) => s} />
            <Section sid="languages" title="Languages" items={data.languages} render={(l) => <><div>{l.name}</div><em>{l.level}</em></>} />
            <Section sid="hobbies" title="Interests" className="t19-chips t19-outline" items={data.hobbies || []} render={(h) => h} />
          </Arrange>
        </aside>
        <div className="t19-main">
          <header>
            <CvName>{basics.name}</CvName>
            {text(basics.title) && <div className="t19-title">{basics.title}</div>}
            {text(basics.summary) && <p>{basics.summary}</p>}
          </header>
          <Arrange order={data.order}>
            <Section sid="experience" title="Work Experience" items={data.experience} render={(e) => (
              <>
                <div className="t19-head">
                  <h3>{e.role}</h3>
                  <div className="t19-org">{e.company}</div>
                  <em>{join([e.start, e.end], ' - ')}</em>
                  {text(e.desc) && <p>{e.desc}</p>}
                </div>
                <ul>{(e.bullets || []).filter(text).map((b, i) => <li key={i}>{b}</li>)}</ul>
              </>
            )} />
            {extraSections(data, Section)}
            <Section sid="projects" title="Projects" items={data.projects} render={(p) => (
              <>
                <strong>{p.name}</strong>
                <div>{p.desc}</div>
                <div>{p.link}</div>
              </>
            )} />
            <Section sid="certifications" title="Certificate" items={data.certifications} render={(c) => join([c.name, c.issuer, c.year], ' - ')} />
            <Section sid="education" title="Education" items={data.education} render={(e) => (
              <>
                <h3>{e.degree}</h3>
                <div className="t19-org">{e.school}</div>
                <div className="t19-row"><em>{join([e.start, e.end], ' - ')}</em><em>{e.result}</em></div>
              </>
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
        </div>
      </div>
    </article>
  );
}
