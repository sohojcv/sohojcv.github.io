// Draws a LinkedIn banner on a canvas. Everything stays in the browser.
import { motifs } from './bannerMotifs.js';

export const BANNER = { width: 1584, height: 396 };

// bg: gradient stops; accent: the small line and shapes.
export const designs = [
  { id: 'silver', group: 'simple', job: 'business', role: 'Business Executive | Operations', name: 'Silver', bg: ['#b9bec2', '#eef0f1', '#cfd2d5'], ink: '#111111', sub: '#3a3f44', accent: '#24408e' },
  { id: 'forest', group: 'simple', job: 'business', role: 'Project Manager | Team Lead', name: 'Forest', bg: ['#0a2b21', '#0f4c3a', '#146247'], ink: '#ffffff', sub: '#cfe3da', accent: '#d4a72c', motif: 'rings', line: '#d4a72c' },
  { id: 'navy', group: 'simple', job: 'business', role: 'IT Specialist | System Support', name: 'Navy', bg: ['#0b1530', '#14265a', '#24408e'], ink: '#ffffff', sub: '#c8d4f5', accent: '#5fb6ff' },
  { id: 'sunrise', group: 'simple', job: 'business', role: 'Content Creator | Storyteller', name: 'Sunrise', bg: ['#ffe3b3', '#ffc9a8', '#f59aa6'], ink: '#2b1620', sub: '#5a3440', accent: '#8a2846' },
  { id: 'clean', group: 'simple', job: 'business', role: 'Your job title | Your main skill', name: 'Clean white', bg: ['#ffffff', '#ffffff', '#f1f5f4'], ink: '#13231e', sub: '#55645f', accent: '#0f4c3a' },
  // By profession (the first nine): `line` is the second colour of the drawing named in `motif`.
  { id: 'it', group: 'profession', job: 'it', role: 'Network Engineer | System Administrator', name: 'IT / Network', bg: ['#06182b', '#0b2a45', '#0e3d5c'], ink: '#ffffff', sub: '#c4dcec', accent: '#2ee6c5', line: '#5f93bd', motif: 'network' },
  { id: 'developer', group: 'profession', job: 'developer', role: 'Software Developer | Web Applications', name: 'Developer', bg: ['#0d1117', '#161b22', '#222b38'], ink: '#f0f6fc', sub: '#b8c4d2', accent: '#7ee787', line: '#8b98a9', motif: 'code' },
  { id: 'marketing', group: 'profession', job: 'marketing', role: 'Digital Marketing Executive | Brand', name: 'Marketing', bg: ['#3b0f4f', '#6a1b6e', '#a32a72'], ink: '#ffffff', sub: '#f3d5ea', accent: '#ffb703', line: '#d98cc6', motif: 'marketing' },
  { id: 'accounts', group: 'profession', job: 'accounts', role: 'Accounts Officer | Banking and Finance', name: 'Accounts / Banking', bg: ['#06251d', '#0b3b2e', '#11533f'], ink: '#ffffff', sub: '#cde6da', accent: '#e0b84a', line: '#7fb59f', motif: 'accounts' },
  { id: 'engineer', group: 'profession', job: 'engineer', role: 'Mechanical Engineer | Design and Maintenance', name: 'Engineer', bg: ['#0f3460', '#14467d', '#1a5a9c'], ink: '#ffffff', sub: '#d3e3f6', accent: '#ffb02e', line: '#a9c8ee', motif: 'engineer' },
  { id: 'teacher', group: 'profession', job: 'teacher', role: 'Teacher | Lifelong Learner', name: 'Teacher', bg: ['#fdf6e3', '#faefd2', '#f3e3b8'], ink: '#2b2416', sub: '#5c5038', accent: '#2a7f62', line: '#3d5a80', motif: 'teacher' },
  { id: 'hr', group: 'profession', job: 'hr', role: 'HR Executive | People and Culture', name: 'HR', bg: ['#eef4ff', '#e2ecfd', '#cfdcf8'], ink: '#14213d', sub: '#435173', accent: '#e76f51', line: '#4361a8', motif: 'people' },
  { id: 'student', group: 'profession', job: 'student', role: 'Student | Looking for an Internship', name: 'Student / Fresher', bg: ['#eafaf6', '#d5f1ea', '#bfe6dd'], ink: '#0d2b2a', sub: '#3c5c59', accent: '#e09f1f', line: '#1f5c59', motif: 'student' },
  { id: 'creative', group: 'profession', job: 'creative', role: 'Graphic Designer | Visual Storyteller', name: 'Creative', bg: ['#fff7f3', '#ffece4', '#ffdfe6'], ink: '#241623', sub: '#5b4356', accent: '#ef476f', line: '#118ab2', motif: 'creative' },
  { id: 'minimal', group: 'profession', job: 'business', role: 'Consultant | Strategy and Growth', name: 'Minimal', bg: ['#f7f7f5', '#f2f2ef', '#e9e9e4'], ink: '#171717', sub: '#525252', accent: '#171717', line: '#b5b5ae', motif: 'minimal' },
  // Studio collection: cards show a made-up person.
  { id: 'tech', group: 'studio', job: 'it', person: 'Alex Morgan', role: 'IT Specialist / Cloud & Infrastructure', name: 'Tech Forward', bg: ['#101c4a', '#1b2a6b', '#2a3f9e'], ink: '#ffffff', sub: '#d3dbf7', accent: '#8fb4ff', line: '#6f86d6', motif: 'waves' },
  { id: 'codefocus', group: 'studio', job: 'developer', person: 'Jordan Lee', role: 'Software Engineer / Full Stack', name: 'Code in Focus', bg: ['#07211c', '#0c3129', '#11463a'], ink: '#ffffff', sub: '#cfe8df', accent: '#5fe0b4', line: '#3f9c83', motif: 'code' },
  { id: 'secure', group: 'studio', job: 'it', person: 'Sam Rivera', role: 'Cybersecurity / Network Engineer', name: 'Secure by Design', bg: ['#141a3d', '#1f2657', '#2b3578'], ink: '#ffffff', sub: '#d5d9f5', accent: '#7ee8d2', line: '#8d97d8', motif: 'network' },
  { id: 'executive', group: 'studio', job: 'business', person: 'Taylor Brooks', role: 'Business Strategy / Operations', name: 'Executive Edge', bg: ['#fbf3e6', '#f5e8d2', '#ecdbbc'], ink: '#2e2216', sub: '#5d4c38', accent: '#a9773c', line: '#c9a676', motif: 'arc' },
  { id: 'growth', group: 'studio', job: 'marketing', person: 'Avery Patel', role: 'Digital Marketing / Brand Strategy', name: 'Growth Mode', bg: ['#3d1248', '#5e1c62', '#8a2a72'], ink: '#ffffff', sub: '#f1d6ea', accent: '#ffc24d', line: '#d993c6', motif: 'marketing' },
  { id: 'current', group: 'studio', job: 'creative', person: 'Jamie Chen', role: 'Independent Designer / Art Direction', name: 'Creative Current', bg: ['#fff0ef', '#ffe0df', '#ffcfd2'], ink: '#3a1520', sub: '#6a3c48', accent: '#d8437a', line: '#f4846a', motif: 'creative' },
  { id: 'next', group: 'studio', job: 'student', person: 'Riley Adams', role: 'Recent Graduate / Open to Work', name: 'Next Chapter', bg: ['#e8f7fd', '#d3eefa', '#bfe4f4'], ink: '#0d2a3a', sub: '#36586b', accent: '#1f7fa6', line: '#3d8fb0', motif: 'orbit' },
  { id: 'story', group: 'studio', job: 'creative', person: 'Olivia Bennett', role: 'Product Designer / Creative Thinker', name: 'Signature Story', bg: ['#eee6ff', '#e2d6fd', '#d4c4fa'], ink: '#271a4a', sub: '#51447a', accent: '#6d4ad8', line: '#7d66c9', motif: 'burst' },
];

export const professions = [
  ['it', 'IT & Networking'], ['developer', 'Software Developer'], ['marketing', 'Marketing'], ['accounts', 'Accounts & Banking'], ['engineer', 'Engineering'],
  ['teacher', 'Teaching'], ['hr', 'Human Resources'], ['student', 'Student & Fresher'], ['creative', 'Creative'], ['business', 'Business & Corporate'],
];

const DISPLAY = "'Space Grotesk Variable', 'Noto Sans Bengali', sans-serif";
const BODY = "'Inter Variable', 'Noto Sans Bengali', sans-serif";

// The fonts must be ready before the canvas draws with them.
export const loadFonts = (text) => Promise.all(
  [`700 60px ${DISPLAY}`, `500 30px ${BODY}`].map((font) => document.fonts.load(font, `Aa${text}`)),
);

// Breaks text into lines no wider than `width`.
function wrap(context, text, width) {
  const lines = [''];
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const line = lines[lines.length - 1];
    const next = line ? `${line} ${word}` : word;
    if (line && context.measureText(next).width > width) lines.push(word);
    else lines[lines.length - 1] = next;
  }
  return lines.filter(Boolean);
}

const isLight = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return r * 0.299 + g * 0.587 + b * 0.114 > 150;
};

// Lighter (amount > 0) or darker (amount < 0).
const shade = (hex, amount) => `#${[1, 3, 5].map((i) => {
  const v = parseInt(hex.slice(i, i + 2), 16);
  return Math.round(amount > 0 ? v + (255 - v) * amount : v * (1 + amount)).toString(16).padStart(2, '0');
}).join('')}`;

// A design with the person's own colours.
export function recolour(design, { background, accent }) {
  const own = { ...design };
  if (background) {
    const light = isLight(background);
    own.bg = light ? [shade(background, 0.3), background, shade(background, -0.08)] : [shade(background, -0.3), background, shade(background, 0.12)];
    own.ink = light ? '#13231e' : '#ffffff';
    own.sub = light ? '#3f4f49' : '#dbe7e2';
    own.line = light ? '#3d5a80' : '#a9c8ee';
  }
  if (accent) own.accent = accent;
  return own;
}

// Small rounded labels in one centred row. Returns the block that draws them.
function pills(c, labels, width, { size, fill, stroke, color, dot }) {
  const font = (px) => `700 ${px}px ${BODY}`;
  let px = size;
  let widths;
  let total;
  for (; ; px -= 1) {
    c.font = font(px);
    widths = labels.map((label) => c.measureText(label).width + px * 1.7 + (dot ? px : 0));
    total = widths.reduce((sum, w) => sum + w, 0) + (labels.length - 1) * 12;
    if (total <= width || px <= 12) break;
  }
  const h = px * 1.9;
  return {
    h,
    w: total,
    draw(left, y) {
      let x = left;
      c.textAlign = 'center';
      c.font = font(px);
      labels.forEach((label, i) => {
        c.beginPath();
        c.roundRect(x, y, widths[i], h, h / 2);
        if (fill) {
          c.fillStyle = fill;
          c.fill();
        }
        if (stroke) {
          c.strokeStyle = stroke;
          c.lineWidth = 2.5;
          c.stroke();
        }
        if (dot) {
          c.fillStyle = dot;
          c.beginPath();
          c.arc(x + px * 1.05, y + h / 2, px * 0.3, 0, Math.PI * 2);
          c.fill();
        }
        c.fillStyle = color;
        c.fillText(label, x + widths[i] / 2 + (dot ? px * 0.45 : 0), y + h / 2 + 1);
        x += widths[i] + 12;
      });
    },
  };
}

// The largest size at which the text fits in `max` lines.
function fitText(context, text, { font, size, min, width, max }) {
  for (let px = size; ; px -= 2) {
    context.font = font(px);
    const lines = wrap(context, text, width);
    const fits = lines.length <= max && lines.every((l) => context.measureText(l).width <= width);
    if (fits || px <= min) return { px, lines: lines.slice(0, max) };
  }
}

export function drawBanner(canvas, { design, name, title, slogan, phone, email, website, photo, mark, skills = [], badge, moves = {}, art = true }) {
  const { width, height } = BANNER;
  canvas.width = width;
  canvas.height = height;
  const c = canvas.getContext('2d');
  const { bg, ink, sub, accent } = design;

  const fill = c.createLinearGradient(0, 0, width, height);
  bg.forEach((color, i) => fill.addColorStop(i / (bg.length - 1), color));
  c.fillStyle = fill;
  c.fillRect(0, 0, width, height);

  // A fine grid of dots.
  c.fillStyle = sub;
  c.globalAlpha = 0.09;
  for (let x = 18; x < width; x += 30) for (let y = 18; y < height; y += 30) c.fillRect(x, y, 3, 3);
  c.globalAlpha = 1;

  // Soft circles in two corners.
  c.fillStyle = accent;
  c.globalAlpha = 0.13;
  for (const [x, y, r] of [[120, -40, 260], [width - 60, height + 60, 240]]) {
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  }
  c.globalAlpha = 1;

  // LinkedIn's profile photo covers the bottom left, so text starts to the right of it.
  const left = 420;
  let right = width - 90;
  // Where each part ended up, so it can be dragged. `moves` shifts a part from its usual place.
  const boxes = {};
  const move = (key) => moves[key] || [0, 0];

  // The drawing sits on the right. With a photo there, it moves to the top left.
  if (design.motif && art) {
    c.save();
    const [dx, dy] = move('art');
    const size = photo ? 0.62 : 1;
    // Its usual place changes when a photo is added, so a moved drawing is kept on the banner.
    const keep = (value, span, limit) => Math.min(Math.max(value, -span / 2), limit - span / 2);
    const x = keep((photo ? 56 : width - 390) + dx, 360 * size, width);
    const y = keep((photo ? 18 : 28) + dy, 340 * size, height);
    if (!photo) right = width - 420;
    c.translate(x, y);
    c.scale(size, size);
    boxes.art = [x, y, 360 * size, 340 * size];
    c.lineCap = 'round';
    c.lineJoin = 'round';
    motifs[design.motif](c, accent, design.line);
    c.restore();
  }
  if (photo) {
    const r = 150;
    const cx = width - 90 - r;
    const cy = height / 2;
    // The text area is worked out from the usual place, so moving the photo leaves the words alone.
    right = cx - r - 60;
    c.save();
    c.translate(...move('photo'));
    boxes.photo = [cx - r + move('photo')[0], cy - r + move('photo')[1], r * 2, r * 2];
    c.save();
    c.beginPath();
    c.arc(cx, cy, r, 0, Math.PI * 2);
    c.clip();
    const scale = (r * 2) / Math.min(photo.width, photo.height);
    // Tall photos keep the top part, where the face usually is.
    const top = cy - r - Math.max(0, photo.height * scale - r * 2) * 0.2;
    c.drawImage(photo, cx - (photo.width * scale) / 2, top, photo.width * scale, photo.height * scale);
    c.restore();
    c.strokeStyle = accent;
    c.lineWidth = 8;
    c.beginPath();
    c.arc(cx, cy, r + 4, 0, Math.PI * 2);
    c.stroke();
    c.restore();
  }

  const area = right - left;
  const blocks = [];
  if (name) blocks.push({ key: 'name', rule: true, ...fitText(c, name, { font: (p) => `700 ${p}px ${DISPLAY}`, size: 66, min: 34, width: area, max: 1 }), font: (p) => `700 ${p}px ${DISPLAY}`, color: ink });
  if (title) blocks.push({ key: 'title', ...fitText(c, title, { font: (p) => `600 ${p}px ${BODY}`, size: 31, min: 21, width: area, max: 2 }), font: (p) => `600 ${p}px ${BODY}`, color: sub });
  if (slogan) blocks.push({ key: 'slogan', ...fitText(c, slogan, { font: (p) => `500 ${p}px ${BODY}`, size: 27, min: 19, width: area, max: 2 }), font: (p) => `500 ${p}px ${BODY}`, color: sub });

  const contact = [website, phone, email].map((v) => v?.trim()).filter(Boolean).join('   •   ');
  if (contact) blocks.push({ key: 'contact', ...fitText(c, contact, { font: (p) => `600 ${p}px ${BODY}`, size: 24, min: 16, width: area, max: 1 }), font: (p) => `600 ${p}px ${BODY}`, color: ink });

  c.textBaseline = 'middle';
  const rows = blocks.map((block) => ({
    key: block.key,
    h: block.lines.length * block.px * 1.3,
    w: Math.max(...block.lines.map((line) => { c.font = block.font(block.px); return c.measureText(line).width; })),
    rule: block.rule,
    draw(x, top) {
      c.textAlign = 'left';
      c.font = block.font(block.px);
      c.fillStyle = block.color;
      block.lines.forEach((line, i) => c.fillText(line, x, top + block.px * (0.65 + i * 1.3)));
    },
  }));
  // Skills go above the contact line; the status label goes above everything.
  if (skills.length) rows.splice(rows.length - (contact ? 1 : 0), 0, { key: 'skills', ...pills(c, skills, area, { size: 22, stroke: accent, color: ink }) });
  if (badge) rows.unshift({ key: 'badge', ...pills(c, [badge], area, { size: 20, fill: '#ffffff', color: '#13231e', dot: '#1f9d62' }) });

  const gap = 10;
  const rule = 24;
  const total = rows.reduce((sum, row, i) => sum + row.h + (i ? gap : 0) + (row.rule ? rule : 0), 0);
  // A full banner is scaled down, so nothing is cut off.
  const scale = Math.min(1, (height - 28) / total);
  c.save();
  c.translate(left, height / 2);
  c.scale(scale, scale);
  c.translate(-left, -height / 2);
  let y = (height - total) / 2;
  // Every line of words can be moved on its own.
  rows.forEach((row, i) => {
    if (i) y += gap;
    const ruled = row.rule ? rule : 0;
    const [dx, dy] = move(row.key);
    boxes[row.key] = [left + dx, height / 2 + (y - height / 2) * scale + dy, row.w * scale, (row.h + ruled) * scale];
    c.save();
    c.translate(dx / scale, dy / scale);
    if (ruled) {
      c.fillStyle = accent;
      c.fillRect(left, y + 6, 54, 6);
    }
    row.draw(left, y + ruled);
    c.restore();
    y += ruled + row.h;
  });
  c.restore();

  if (mark) {
    c.globalAlpha = 0.6;
    c.font = `600 18px ${BODY}`;
    c.fillStyle = sub;
    c.textAlign = 'right';
    c.fillText('Made with SohojCV', width - 24, height - 22);
    c.globalAlpha = 1;
  }
  return boxes;
}
