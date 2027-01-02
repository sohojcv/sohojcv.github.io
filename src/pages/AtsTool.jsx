import { useEffect, useState } from 'react';
import { docxText } from '../core/docx.js';
import { pdfText } from '../core/pdf.js';
import { EndBanner, Hero, Questions, Steps } from '../components/ToolSections.jsx';
import CheckList from '../components/CheckList.jsx';
import Field from '../components/Field.jsx';
import { atsScore, cvText, layoutChecks, matchKeywords } from '../core/checks.js';
import { applyCountry, getCountry } from '../core/countries.js';
import { applyHidden } from '../core/layout.js';
import { pickFields } from '../core/fields.js';
import { normalizeData } from '../core/schema.js';
import { listCVs } from '../services/storage.js';
import { getTemplate } from '../templates/registry.js';
import atsArt from '../assets/home/ats-hero.webp';
import { useT } from '../components/i18n.jsx';

const label = (word) => (word === 'i.t' ? 'IT' : word);

const checks = [
  ['Keyword match', 'The most repeated words of the job description are looked for in your CV, and the missing ones are listed.'],
  ['Layout and content', 'Email, phone, experience, education, skills, numbers and length. A saved CV is also checked for one or two columns.'],
  ['Score and tips', 'A score out of 100 by our own rules, with what to fix. Real hiring systems differ.'],
];
const steps = [
  ['Add your CV', 'Upload a PDF, Word or text file, paste the text, or choose a CV you saved here.'],
  ['Add the job description', 'Paste the requirements of the job you want. This step is optional.'],
  ['Read your report', 'See the score, the missing keywords and what to fix.'],
];
const questions = [
  ['How is the ATS score calculated?', 'With a job description, keywords count for 60% and layout and content for 40%. Without one, only layout and content are scored.'],
  ['Is my CV stored or uploaded?', 'No. The file is read inside your browser and is not sent anywhere.'],
  ['Can I upload a PDF?', 'Yes, if you can select the words in it. A scanned PDF is only a picture, so its text cannot be read.'],
  ['How can I raise my score?', 'Fix the items marked Fix, and add the missing words only if they are true for you.'],
];

export default function AtsTool() {
  const tr = useT();
  const [cvs, setCVs] = useState([]);
  const [cvId, setCvId] = useState('');
  const [pasted, setPasted] = useState('');
  const [job, setJob] = useState('');
  const [result, setResult] = useState(null);

  useEffect(() => {
    listCVs().then(setCVs);
  }, []);

  function run() {
    const cv = cvs.find((item) => item.id === cvId);
    let text = pasted;
    let data;
    let columns;
    if (cv) {
      const template = getTemplate(cv.templateId);
      const full = normalizeData(cv.data);
      data = applyHidden(applyCountry(pickFields(full, template?.fields), getCountry(full.basics.country)));
      columns = template?.columns;
      text = cvText(data);
    }
    if (!text.trim()) {
      setResult({ error: 'Choose a saved CV or paste your CV text first.' });
      return;
    }
    const layout = layoutChecks(text, { data, columns });
    const match = job.trim() ? matchKeywords(text, job) : null;
    setResult({ layout, match, score: atsScore(layout, match) });
  }

  const change = (set) => (value) => { set(value); setResult(null); };
  const [mode, setMode] = useState('upload');
  const [file, setFile] = useState('');
  const [fileError, setFileError] = useState('');
  const [over, setOver] = useState(false);
  const [reading, setReading] = useState(false);

  async function load(next) {
    if (!next) return;
    setFile('');
    setFileError('');
    setReading(true);
    try {
      let text;
      if (/\.pdf$/i.test(next.name)) text = await pdfText(next);
      else if (/\.docx$/i.test(next.name)) text = await docxText(next);
      else if (/\.txt$/i.test(next.name)) text = await next.text();
      else throw new Error('type');
      // A scanned PDF is a picture: it opens, but there are no words in it.
      if (!text.trim()) {
        setFileError('No text found in this file. A scanned or photo PDF cannot be read, so paste the text instead.');
        return;
      }
      change(setPasted)(text);
      setCvId('');
      setFile(next.name);
    } catch {
      setFileError('Could not read this file. Use a PDF, .docx or .txt file, or paste the text.');
    } finally {
      setReading(false);
    }
  }

  return (
    <div className="home svc pt screen-only">
      <Hero
        title="ATS Checker"
        text="Check keywords and layout. It follows simple rules in your browser; it is a guide, not a real hiring system."
        ticks={['Keyword matching', 'Layout and content checks', 'Missing words list', 'Nothing is uploaded']}
        art={<img className="tp-float" src={atsArt} fetchPriority="high" alt="" width="1152" height="864" />}
      />
      <div className="h-wrap">
        <div className="pt-card">
          <div className="pt-body tp-body">
            <div>
              <h2>{tr('Your CV')}</h2>
              <div className="tp-swap" role="group" aria-label={tr('Your CV')}>
                <button type="button" aria-pressed={mode === 'upload'} onClick={() => setMode('upload')}>{tr('Upload file')}</button>
                <button type="button" aria-pressed={mode === 'paste'} onClick={() => setMode('paste')}>{tr('Paste text')}</button>
              </div>
              {cvs.length > 0 && (
                <label className="field">
                  <span>{tr('Or use a saved CV')}</span>
                  <select value={cvId} onChange={(e) => change(setCvId)(e.target.value)}>
                    <option value="">{tr('No saved CV')}</option>
                    {cvs.map((cv) => (
                      <option key={cv.id} value={cv.id}>{cv.name || cv.data.basics.name || tr('Untitled')} ({getTemplate(cv.templateId)?.name || cv.templateId})</option>
                    ))}
                  </select>
                </label>
              )}
              {!cvId && mode === 'upload' && (
                <label
                  className={`pt-drop${over ? ' over' : ''}`}
                  onDragOver={(e) => { e.preventDefault(); setOver(true); }}
                  onDragLeave={() => setOver(false)}
                  onDrop={(e) => { e.preventDefault(); setOver(false); load(e.dataTransfer.files[0]); }}
                >
                  <input type="file" accept=".pdf,.docx,.txt" className="visually-hidden" onChange={(e) => { load(e.target.files[0]); e.target.value = ''; }} />
                  <strong>{reading ? tr('Reading the file…') : file || tr('Drag your CV here or click to choose')}</strong>
                  <span>PDF, DOCX, TXT</span>
                </label>
              )}
              {fileError && mode === 'upload' && <p role="alert">{tr(fileError)}</p>}
              {!cvId && (mode === 'paste' || file) && <Field label="CV text" multiline value={pasted} onChange={change(setPasted)} />}
            </div>
            <div className="pt-result tp-job">
              <h2>{tr('Job description')}</h2>
              <Field label="Job description (for keyword check)" multiline value={job} onChange={change(setJob)} />
            </div>
          </div>
          <button type="button" className="h-btn solid tp-wide" onClick={run}>{tr('Check CV')}</button>
          <p className="tp-note">{tr('The check runs inside your browser.')}</p>
      <div role="status" className="tp-results">
        {result?.error && <p>{tr(result.error)}</p>}
        {result?.layout && (
          <div >
            <h2>{tr('ATS score: {n}/100', { n: result.score })}</h2>
            <progress max="100" value={result.score} />
            <p className="muted">{tr(result.match ? 'An estimate by our own rules: keywords 60%, layout and content 40%. Real hiring systems differ.' : 'An estimate by our own rules, from layout and content only. Add a job description to include keywords.')}</p>
          </div>
        )}
        {result?.match && (
          <>
            <h2>{tr('Keywords')}</h2>
            <p><strong>{tr('{n} of {total} found', { n: result.match.found.length, total: result.match.found.length + result.match.missing.length })}</strong></p>
            <ul className="chips">
              {result.match.found.map((k) => <li key={k} className="ok">{label(k)}</li>)}
              {result.match.missing.map((k) => <li key={k} className="fix">{label(k)} ({tr('missing')})</li>)}
            </ul>
            <p className="muted">{tr('Add a missing word only if it is true for you.')}</p>
          </>
        )}
        {result?.layout && (
          <>
            <h2>{tr('Layout and content')}</h2>
            <CheckList results={result.layout} />
          </>
        )}
      </div>
        </div>
      </div>

      <section className="h-section">
        <div className="h-wrap">
          <div className="h-heading"><h2>{tr('What the check looks at')}</h2></div>
          <div className="tp-cards">
            {checks.map(([title, text]) => <article key={title}><h3>{tr(title)}</h3><p>{tr(text)}</p></article>)}
          </div>
        </div>
      </section>
      <Steps steps={steps} note="Your CV and the job description are checked in your browser. Nothing is uploaded." />
      <Questions list={questions} />
      <EndBanner title="Need an ATS friendly CV?" text="Choose from the free CV templates." />
    </div>
  );
}
