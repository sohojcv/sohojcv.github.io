import CvName from '../../components/CvName.jsx';
import './style.css';
import Arrange from '../../components/Arrange.jsx';
import customSections from '../../components/customSections.jsx';
import extraSections from '../../components/ExtraSections.jsx';
import { extraFields } from '../../core/fields.js';

export const meta = { id: 'T21', name: 'Blue Timeline', tier: 'free',
  regions: ['BD', 'ME'], // country formats this design suits
  category: 'Creative',
  description: 'A large name, a blue side column and an experience timeline.',
  // Only what the original design has.
  columns: 2,
  // Section order of the design, one list per column.
  layout: [['skills', 'languages', 'software', 'hobbies'], ['experience', 'internships', 'trainings', 'workshops', 'volunteer', 'education', 'projects', 'references', 'custom']],
  fields: {
    ...extraFields,
    basics: ['name', 'email', 'phone', 'address', 'links', 'photo', 'summary'],
    experience: ['role', 'company', 'start', 'end', 'desc', 'bullets'],
    education: ['degree', 'school', 'start', 'end', 'result'],
    skills: true,
    languages: ['name', 'level'],
    software: true,
    hobbies: true,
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
      <div className="t21-items">
        {shown.map((item, i) => <div className="t21-item" key={i}>{render(item)}</div>)}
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

export default function T21({ data }) {
  const { basics } = data;
  const contacts = contactRows(basics);
  const [first, ...rest] = text(basics.name).split(/\s+/);

  return (
    <article className="t21">
      <div className="t21-body">
        <aside>
          {basics.photo && <img className="t21-photo" src={basics.photo} alt="" />}
          {contacts.length > 0 && (
            <section>
              <h2>Contact</h2>
              <ul className="t21-contacts">
                {contacts.map(([kind, value], i) => <li key={i}><Icon kind={kind} /><span>{value}</span></li>)}
              </ul>
            </section>
          )}
          <Arrange order={data.order}>
            <Section sid="skills" title="Skills" className="t21-list" items={data.skills || []} render={(s) => s} />
            <Section sid="languages" title="Languages" className="t21-list" items={data.languages} render={(l) => join([l.name, l.level], ' - ')} />
            <Section sid="software" title="Software" className="t21-list" items={data.software || []} render={(s) => s} />
            <Section sid="hobbies" title="Interests" className="t21-list" items={data.hobbies || []} render={(h) => h} />
          </Arrange>
        </aside>
        <div className="t21-main">
          <CvName>{first}{rest.length > 0 && <span> {rest.join(' ')}</span>}</CvName>
          {text(basics.summary) && <section><h2>Profile</h2><p>{basics.summary}</p></section>}
          <Arrange order={data.order}>
            <Section sid="experience" title="Work Experience" className="t21-line" items={data.experience} render={(e) => (
              <>
                <div className="t21-head">
                  <div className="t21-row"><h3>{e.company || e.role}</h3><span>{join([e.start, e.end], ' - ')}</span></div>
                  {text(e.company) && <div>{e.role}</div>}
                  {text(e.desc) && <p>{e.desc}</p>}
                </div>
                <ul>{(e.bullets || []).filter(text).map((b, i) => <li key={i}>{b}</li>)}</ul>
              </>
            )} />
            {extraSections(data, Section)}
            <Section sid="education" title="Education" items={data.education} render={(e) => (
              <>
                <div className="t21-row"><h3>{e.degree}</h3><span>{join([e.start, e.end], ' - ')}</span></div>
                <div>{join([e.school, e.result], ' | ')}</div>
              </>
            )} />
            <Section sid="projects" title="Projects" items={data.projects} render={(p) => (
              <>
                <h3>{p.name}</h3>
                <div>{p.desc}</div>
                <div>{p.link}</div>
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
