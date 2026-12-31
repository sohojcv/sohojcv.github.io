import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { EndBanner, Hero, Questions, Steps } from '../components/ToolSections.jsx';
import CheckList from '../components/CheckList.jsx';
import Field from '../components/Field.jsx';
import { summaryChecks, wordCount } from '../core/checks.js';
import { useT } from '../components/i18n.jsx';
import '../summary.css';

// Made-up examples. The summary itself is written in English, so they are not translated.
const samples = {
  'IT Support': 'IT support specialist with 3 years of experience in helpdesk, Windows administration and office networks. Troubleshoot hardware, software and connectivity problems for around 80 users. Configure routers, switches and user accounts, and maintain clear records of every issue so that repeat faults are fixed quickly.',
  'Software': 'Software developer with 2 years of experience building web applications with React and Node.js. Develop clean, reusable components, design simple REST APIs and improve page speed. Comfortable with Git, code review and working closely with designers to deliver features that are easy to use.',
  'Sales': 'Sales executive with 4 years of experience in retail and business sales. Manage a portfolio of 60 client accounts, build long-term relationships and follow up on every lead. Deliver product demonstrations, prepare quotations and support the team in meeting its monthly targets.',
  'Fresher': 'Computer science graduate with hands-on practice from 3 academic projects, including a library management system built with Java and MySQL. Able to design simple databases, develop web pages and troubleshoot basic network problems. Looking for an entry-level IT role to apply these skills.',
};
const pattern = '[Job title] with [number] years of experience in [main area]. [Action word] [what you did] for [who or how many], which [result with a number]. Skilled in [skill 1], [skill 2] and [skill 3].';

const tips = [
  ['Keep it concise', 'Aim for 30–80 words in three or four short sentences.', 'M4 7h16M4 12h16M4 17h10'],
  ['Start with title and years', 'Open with your job title and how many years you have worked.', 'M4 8h16v11H4zM9 8V5h6v3'],
  ['Show results', 'Add a number you can prove: users, projects, percent or time saved.', 'M5 19V11m7 8V5m7 14v-6'],
  ['Match the job', 'Use the skills and words the job asks for, only if they are true for you.', 'M12 4a8 8 0 1 0 8 8M12 8a4 4 0 1 0 4 4M12 12l7-7'],
];
const steps = [
  ['Paste your summary', 'Paste your own text, or start from a sample and change it.'],
  ['Get instant feedback', 'See the score and what to fix: length, tone, numbers and more.'],
  ['Polish and copy', 'Fix the items, check again and copy the text into your CV.'],
];
const questions = [
  ['What is a CV summary and why is it important?', 'It is the short paragraph at the top of a CV that says who you are and what you can do. It is often read first.'],
  ['How long should a professional summary be?', 'About 30 to 80 words, or three to four short sentences.'],
  ['What should I write if I am a fresher with no experience?', 'Write your degree, the skills you can use, a project or training you finished, and the kind of role you want.'],
  ['Does an ATS system scan the CV summary?', 'Usually it reads all the text of a CV, the summary included. Systems differ, so use plain words that are true for you.'],
  ['How is the score calculated?', 'It is the share of our six checks that your summary passes. It is a guide, not a recruiter’s judgement.'],
];

const grade = (score) => (score >= 80 ? 'Good strength' : score >= 50 ? 'Needs work' : 'Weak');

function Gauge({ score }) {
  return (
    <svg className="sm-gauge" viewBox="0 0 200 112" aria-hidden="true">
      <path d="M18 100a82 82 0 0 1 164 0" pathLength="100" />
      {score > 0 && <path d="M18 100a82 82 0 0 1 164 0" pathLength="100" strokeDasharray={`${score} 100`} />}
      <text x="100" y="96">{score ?? '–'}<tspan>/100</tspan></text>
    </svg>
  );
}

function Art() {
  return (
    <div className="sm-art tp-float" aria-hidden="true">
      <div className="sm-sheet">
        <b>Professional Summary</b>
        <div className="sm-score"><span>Summary score<strong>84/100 (Good)</strong></span><Gauge score={84} /></div>
        <p>IT professional with 4+ years of experience in network administration and user support.</p>
        <ul><li>Good length</li><li>Mentions experience</li><li className="warn">Add one measurable result</li></ul>
      </div>
      <i>✓</i>
      <svg className="sm-pen" viewBox="0 0 24 24"><path d="M3 21l2-7L16 3l5 5-11 11zM5 14l5 5M3 21l5-5" /></svg>
    </div>
  );
}

export default function SummaryTool() {
  const tr = useT();
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState('');
  const card = useRef(null);
  const count = wordCount(text);
  const score = result && Math.round((result.filter((r) => r.ok).length / result.length) * 100);

  const change = (value) => { setText(value); setResult(null); setError(''); setCopied(''); };

  function run() {
    if (!text.trim()) {
      setError('Paste or write your summary first.');
      return;
    }
    setResult(summaryChecks(text));
  }

  async function copy(key, value) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
    } catch {
      setCopied('');
    }
  }

  return (
    <div className="home svc pt screen-only">
      <Hero
        pill="Free career tool"
        title="CV Summary Checker"
        text="Paste your CV summary (in English) and check its length, tone and impact. You get a score and what to fix, all in your browser."
        ticks={['Word count and reading time', 'Action words and tone', 'Measurable results check', 'Nothing is uploaded']}
        actions={(
          <div className="sm-actions">
            <button type="button" className="h-btn solid" onClick={() => card.current.scrollIntoView({ behavior: 'smooth' })}>{tr('Check your summary')}</button>
            <Link className="h-btn" to="/templates">{tr('Browse templates')}</Link>
          </div>
        )}
        art={<Art />}
      />
      <div className="h-wrap">
        <div className="pt-card" ref={card}>
          <h2 className="tp-h">{tr('CV summary optimizer')}</h2>
          <p className="sm-sub">{tr('Check and polish your professional summary.')}</p>
          <div className="pt-body">
            <div className="sm-input">
              <h2>{tr('Your professional summary')}</h2>
              <label className="field">
                <span>{tr('Start from a sample')}</span>
                <select value="" onChange={(e) => change(samples[e.target.value])}>
                  <option value="" disabled>{tr('Choose a role')}</option>
                  {Object.keys(samples).map((role) => <option key={role} value={role}>{tr(role)}</option>)}
                </select>
              </label>
              <Field label="Your summary" multiline value={text} onChange={change} placeholder="Recommended: 30–80 words. Samples are examples, so change them to your own facts." />
              <p className="sm-count">
                <span>{tr('Word count: {n}', { n: count })}</span>
                <span>{tr('Reading time: about {n} sec', { n: Math.round(count / 4) })}</span>
              </p>
              {error && <p role="alert">{tr(error)}</p>}
              <button type="button" className="h-btn solid tp-wide" onClick={run}>{tr('Check summary')}</button>
              {text.trim() && <button type="button" className="h-btn tp-wide sm-copy" onClick={() => copy('text', text)}>{tr(copied === 'text' ? 'Copied' : 'Copy summary')}</button>}
            </div>
            <div className="pt-result">
              <h2>{tr('Strength analysis and tips')}</h2>
              <div role="status">
                <div className="sm-meter">
                  <Gauge score={score ?? null} />
                  <strong>{result ? `${score}/100 · ${tr(grade(score))}` : tr('Your score appears here.')}</strong>
                  <small>{tr('An estimate by our own checks.')}</small>
                </div>
                {result && <CheckList results={result} />}
              </div>
              <div className="sm-pattern">
                <b>{tr('A structure you can follow')}</b>
                <p lang="en">{pattern}</p>
                <button type="button" className="h-btn" onClick={() => copy('pattern', pattern)}>{tr(copied === 'pattern' ? 'Copied' : 'Copy structure')}</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="h-section">
        <div className="h-wrap">
          <div className="h-heading"><h2>{tr('What makes a good CV summary?')}</h2></div>
          <div className="tp-cards sm-tips">
            {tips.map(([title, body, icon]) => (
              <article key={title}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} /></svg>
                <div><h3>{tr(title)}</h3><p>{tr(body)}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Steps steps={steps} note="Your summary is checked in your browser. It is not saved or sent anywhere." />
      <Questions list={questions} />
      <EndBanner title="Need an ATS friendly CV?" text="Choose from the free CV templates." />
    </div>
  );
}
