// Drawings for the LinkedIn banner maker hero. All made for this site; no third-party logos.
const green = '#0f4c3a';
const night = '#0a2b21';
const gold = '#d4a72c';
const blue = '#24408e';
const tint = '#e8f1ee';

const tile = (fill, body) => (
  <svg viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill={fill} />{body}</svg>
);

const person = (
  <>
    <circle cx="32" cy="27" r="10" fill="#b98366" />
    <path d="M21 25c0-17 24-17 22 0-6-1-9-4-11-7-2 4-6 6-11 7z" fill="#22303a" />
    <path d="M15 52q17-28 34 0q-17 14-34 0z" fill={green} />
  </>
);

const card = (top, shine) => (
  <svg viewBox="0 0 96 60">
    <rect width="96" height="60" rx="8" fill="#fff" />
    <rect x="4" y="4" width="88" height="30" rx="5" fill={top} />
    <circle cx="80" cy="14" r="9" fill={shine} opacity=".45" />
    <rect x="42" y="13" width="34" height="5" rx="2" fill="#fff" />
    <rect x="42" y="22" width="22" height="3" rx="1" fill={gold} />
    <g transform="translate(9 21) scale(.41)"><circle cx="32" cy="32" r="31" fill="#fff" /><circle cx="32" cy="32" r="27" fill={tint} />{person}</g>
    <rect x="40" y="42" width="40" height="4" rx="2" fill="#33443e" />
    <rect x="40" y="50" width="28" height="3" rx="1" fill="#c9d5d1" />
  </svg>
);

const avatar = (
  <svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="31" fill="#fff" /><circle cx="32" cy="32" r="27" fill={tint} />{person}</svg>
);

const like = tile(blue, <path d="M14 30h8v20h-8zM25 49V31l9-17q7 0 5 8l-2 7h12q5 1 3 7l-5 13z" fill="#fff" />);

const briefcase = tile(gold, (
  <>
    <rect x="12" y="22" width="40" height="28" rx="5" fill="#fff" />
    <path d="M24 22v-6h16v6" fill="none" stroke="#fff" strokeWidth="5" />
    <rect x="12" y="32" width="40" height="4" fill={gold} />
  </>
));

const chat = tile('#1c6b50', (
  <>
    <path d="M12 16h40v26H30l-11 9v-9h-7z" fill="#fff" />
    {[22, 32, 42].map((x) => <circle key={x} cx={x} cy="29" r="3.5" fill={green} />)}
  </>
));

const network = tile('#14503d', (
  <>
    <path d="M32 32L16 17M32 32l18-12M32 32L22 50M32 32l17 15" stroke="#6fae97" strokeWidth="3" />
    <circle cx="32" cy="32" r="9" fill={gold} />
    {[[16, 17], [50, 20], [22, 50], [49, 47]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" fill="#fff" />)}
  </>
));

const palette = tile('#fff', [[23, 23, green], [42, 23, gold], [23, 42, blue], [42, 42, '#c9466a']].map(([x, y, fill]) => (
  <circle key={fill} cx={x} cy={y} r="10" fill={fill} />
)));

const letters = tile('#fff', <text x="32" y="43" fontSize="31" fontWeight="800" textAnchor="middle" fill={green}>Aa</text>);

const picture = tile('#fff', (
  <>
    <circle cx="21" cy="21" r="6" fill={gold} />
    <path d="M8 52l18-21 11 12 8-7 12 16z" fill={green} />
  </>
));

export const bannerIcon = (
  <svg viewBox="0 0 64 64">
    <rect x="3" y="14" width="58" height="36" rx="6" fill="#fff" />
    <rect x="7" y="18" width="50" height="17" rx="3" fill={tint} />
    <circle cx="19" cy="36" r="8" fill={gold} stroke="#fff" strokeWidth="2.5" />
    <rect x="32" y="39" width="22" height="4" rx="2" fill={night} />
  </svg>
);

// x and y are percent of the hero; x is measured from the given side.
export const bannerItems = [
  { key: 'card', art: card(green, '#fff'), side: 'left', x: 3, y: 10, size: 158, turn: -7, phone: [-9, 26] },
  { key: 'work', pill: 'Open to work', dot: '#2f9e6f', side: 'left', x: 19, y: 8, turn: -4, inner: true },
  { key: 'me', art: avatar, side: 'left', x: 21, y: 29, size: 72, turn: 0, inner: true },
  { key: 'like', art: like, side: 'left', x: 11, y: 43, size: 56, turn: 8, phone: [6, 136] },
  { key: 'net', art: network, side: 'left', x: 2, y: 58, size: 78, turn: -6, far: true },
  { key: 'letters', art: letters, side: 'left', x: 10, y: 74, size: 54, turn: 6 },
  { key: 'chat', art: chat, side: 'left', x: 22, y: 80, size: 58, turn: -8, inner: true, phone: [22, -76] },
  { key: 'blue', art: card(blue, '#7d9bff'), side: 'left', x: 5, y: 86, size: 120, turn: 5, far: true },
  { key: 'you', art: avatar, side: 'right', x: 7, y: 9, size: 66, turn: 0, phone: [5, 24] },
  { key: 'seen', pill: 'Profile viewed', dot: gold, side: 'right', x: 17, y: 15, turn: 4, inner: true },
  { key: 'case', art: briefcase, side: 'right', x: 15, y: 34, size: 62, turn: -7, phone: [6, 140] },
  { key: 'dark', art: card(night, gold), side: 'right', x: 3, y: 50, size: 162, turn: 7, phone: [-6, -100] },
  { key: 'colors', art: palette, side: 'right', x: 18, y: 72, size: 58, turn: 8, inner: true, phone: [44, -62] },
  { key: 'photo', art: picture, side: 'right', x: 4, y: 76, size: 70, turn: -5, far: true },
  { key: 'gold', art: card('#8a6a1c', '#fff'), side: 'right', x: 14, y: 87, size: 118, turn: -6, far: true },
];
