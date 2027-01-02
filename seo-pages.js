// Career tools with their own search-friendly address, such as /linkedin-banner-maker/.
// After the build, each gets a copy of index.html with its own title and description,
// which opens that tool in the app. Add a new address to public/sitemap.xml too.
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const site = 'https://sohojcv.github.io';
const pages = [
  {
    "slug": "linkedin-banner-maker",
    "route": "/tools/banner",
    "title": "Free LinkedIn Banner Maker (No Sign Up) | SohojCV",
    "description": "Make a LinkedIn banner online for free. 23 designs for different professions, add your name, title and photo, download as PNG or JPG. No sign up."
  },
  {
    "slug": "cover-letter-generator",
    "route": "/tools/cover-letter",
    "title": "Free Cover Letter Generator for Job Applications | SohojCV",
    "description": "Write a job application cover letter for free. Fill in your details, pick a style, edit any sentence and save it as PDF or text. No sign up."
  },
  {
    "slug": "ats-cv-checker",
    "route": "/tools/ats",
    "title": "Free ATS CV Checker: Keywords and Score | SohojCV",
    "description": "Check your CV for free. Upload a PDF, DOCX or TXT file, paste the job description, and see an estimated score and missing keywords in your browser."
  },
  {
    "slug": "cv-summary-checker",
    "route": "/tools/summary",
    "title": "Free CV Summary Checker Online | SohojCV",
    "description": "Paste your CV summary in English and check its length, tone and impact. Get a score and see what to fix. Free, in your browser."
  },
  {
    "slug": "job-photo-signature-resize",
    "route": "/tools/photo",
    "title": "Resize Photo 300×300 and Signature 300×80 Free | SohojCV",
    "description": "Resize your photo to 300×300 and signature to 300×80 for job applications, including Teletalk forms. Free, and your image never leaves your device."
  },
  {
    "slug": "passport-photo-maker",
    "route": "/tools/passport",
    "title": "Free Passport Size Photo Maker Online | SohojCV",
    "description": "Crop a passport, visa or stamp size photo for free. 35×45 mm, 40×50 mm, 2×2 inch and 20×25 mm, with a 4×6 print sheet at 300 DPI."
  }
];

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export default function seoPages() {
  let outDir;
  return {
    name: 'seo-pages',
    apply: 'build',
    configResolved(config) {
      outDir = join(config.root, config.build.outDir);
    },
    closeBundle() {
      const home = readFileSync(join(outDir, 'index.html'), 'utf8');
      for (const { slug, route, title, description } of pages) {
        const url = `${site}/${slug}/`;
        const set = (html, pattern, value) => html.replace(pattern, (_, start, end) => `${start}${escape(value)}${end}`);
        let html = home;
        html = set(html, /(<title>)[^<]*(<\/title>)/, title);
        html = set(html, /(<meta name="description" content=")[^"]*(")/, description);
        html = set(html, /(<meta property="og:title" content=")[^"]*(")/, title);
        html = set(html, /(<meta property="og:description" content=")[^"]*(")/, description);
        html = set(html, /(<meta property="og:url" content=")[^"]*(")/, url);
        html = set(html, /(<link rel="canonical" href=")[^"]*(")/, url);
        html = set(html, /("url":")[^"]*(")/, url);
        html = set(html, /("description":")[^"]*(")/, description);
        html = html.replace('<head>', `<head>\n    <script>if (!location.hash) history.replaceState(null, '', '#${route}');</script>`);
        mkdirSync(join(outDir, slug), { recursive: true });
        writeFileSync(join(outDir, slug, 'index.html'), html);
      }
    },
  };
}
