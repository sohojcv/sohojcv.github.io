import { useRef, useState } from 'react';
import { EndBanner, Hero, Questions, Steps } from '../components/ToolSections.jsx';
import Field from '../components/Field.jsx';
import { styles, writeLetter } from '../core/coverLetter.js';
import { saveBlob } from '../core/image.js';
import { exportPDF } from '../services/export.js';
import letterArt from '../assets/home/letter-hero.webp';
import { useT } from '../components/i18n.jsx';

const empty = { name: '', job: '', company: '', manager: '', skills: '', achievement: '', why: '' };

const tones = [
  ['Professional and friendly', 'Professional is formal and safe for most jobs. Friendly sounds warmer and suits small teams.'],
  ['Confident', 'States plainly what you offer and that you take ownership of your work.'],
  ['Fresher and short email', 'Fresher is for your first job. Short email is a brief message to send with your CV.'],
];
const steps = [
  ['Fill in your details', 'Your name, the job, the company, your skills and one real result.'],
  ['Choose a tone', 'Pick Professional, Friendly, Confident, Fresher or Short email.'],
  ['Edit and save', 'Change any sentence, then save a PDF, copy the text or download a .txt file.'],
];
const questions = [
  ['What makes a cover letter stand out?', 'Name the job and company, show one real result and keep it short.'],
  ['Can I edit the letter before saving?', 'Yes. Type in the draft and change any sentence.'],
  ['Does this tool cost anything?', 'No. It is free and you do not need an account.'],
  ['How long should a cover letter be?', 'Less than one page. Three or four short paragraphs are enough.'],
];

export default function CoverLetterTool() {
  const tr = useT();
  const [form, setForm] = useState(empty);
  const [style, setStyle] = useState(styles[0].id);
  const [edited, setEdited] = useState(null); // the user's own text, once they type in the draft
  const [status, setStatus] = useState('');
  const letter = edited ?? writeLetter(style, form);

  const set = (key) => (value) => { setForm({ ...form, [key]: value }); setStatus(''); };
  const discard = () => edited === null || window.confirm(tr('Replace your edited letter with a new draft?'));

  function choose(id) {
    if (!discard()) return;
    setStyle(id);
    setEdited(null);
    setStatus('');
  }

  const draft = useRef(null);
  function generate() {
    if (edited !== null) {
      if (!discard()) return;
      setEdited(null);
    }
    draft.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(letter);
      setStatus('Copied.');
    } catch {
      setStatus('Could not copy. Select the text and copy it yourself.');
    }
  }

  return (
    <>
    <div className="home svc pt screen-only">
      <Hero
        title="Cover Letter Generator"
        text="Fill in your details, pick a style, then edit any sentence. Nothing leaves your browser."
        ticks={['For any job title', 'Five tones', 'Every sentence can be edited', 'Nothing is uploaded']}
        art={<img className="tp-float" src={letterArt} fetchPriority="high" alt="" width="1152" height="864" />}
      />
      <div className="h-wrap">
        <div className="pt-card">
          <div className="pt-body tp-body">
            <div>
            <h2 className="tp-h">{tr('1. Application details')}</h2>
            <div className="pair">
              <Field label="Your name" placeholder="Your full name" value={form.name} onChange={set('name')} />
              <Field label="Job title" placeholder="e.g. IT Officer" value={form.job} onChange={set('job')} />
              <Field label="Company" placeholder="Company name" value={form.company} onChange={set('company')} />
              <Field label="Hiring manager (optional)" placeholder="Name, if known" value={form.manager} onChange={set('manager')} />
            </div>
            <Field label="Relevant skills" placeholder="e.g. networking, Windows Server" value={form.skills} onChange={set('skills')} />
            <Field label="Relevant achievement" multiline placeholder="A real project or result" value={form.achievement} onChange={set('achievement')} />
            <Field label="Why you are interested (optional)" multiline placeholder="One sentence in your own words" value={form.why} onChange={set('why')} />
              <button type="button" className="h-btn solid tp-wide" onClick={generate}>{tr('Generate cover letter')}</button>
            </div>
            <div className="pt-result tp-letter" ref={draft}>
              <h2 className="tp-h">{tr('2. Your draft')}</h2>
              <div className="pt-chips" role="group" aria-label={tr('Letter style')}>
                {styles.map((s) => <button key={s.id} type="button" aria-pressed={style === s.id} onClick={() => choose(s.id)}>{tr(s.label)}</button>)}
              </div>
              <textarea className="draft" aria-label={tr('Cover letter (editable)')} value={letter} onChange={(e) => { setEdited(e.target.value); setStatus(''); }} />
            {edited !== null && (
              <p className="muted">
                {tr('You edited the letter, so the form no longer changes it.')}{' '}
                <button type="button" className="link" onClick={() => discard() && setEdited(null)}>{tr('Start again from the form')}</button>
              </p>
            )}
            <div className="actions">
              <button type="button" className="h-btn solid" onClick={() => exportPDF(`Cover Letter ${form.name}`.trim())}>{tr('Save PDF')}</button>
              <button type="button" className="h-btn" onClick={copy}>{tr('Copy')}</button>
              <button type="button" className="h-btn" onClick={() => saveBlob(new Blob([letter], { type: 'text/plain' }), 'cover-letter.txt')}>{tr('Download .txt')}</button>
              <span role="status">{tr(status)}</span>
            </div>
            </div>
          </div>
        </div>
      </div>

      <section className="h-section">
        <div className="h-wrap">
          <div className="h-heading"><h2>{tr('Tone styles')}</h2></div>
          <div className="tp-cards">
            {tones.map(([title, text]) => <article key={title}><h3>{tr(title)}</h3><p>{tr(text)}</p></article>)}
          </div>
        </div>
      </section>
      <Steps steps={steps} note="Your details and letter stay in your browser. They are not uploaded or saved on a server." />
      <Questions list={questions} />
      <EndBanner title="Need a matching CV template?" text="Choose from the free CV templates." />
    </div>
    <div className="print-only letter-print">{letter}</div>
    </>
  );
}
