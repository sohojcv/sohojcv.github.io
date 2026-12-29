// Small drawings for the profession banners. Each one fits a 360 x 340 box.
// `a` is the accent colour and `b` the line colour of the design.
const TAU = Math.PI * 2;

function dot(c, x, y, r, color) {
  c.fillStyle = color;
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.fill();
}

function path(c, points, color, width = 4, close = false) {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.beginPath();
  points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  if (close) c.closePath();
  c.stroke();
}

function box(c, x, y, w, h, r, color, stroke) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  if (stroke) {
    c.strokeStyle = color;
    c.lineWidth = stroke;
    c.stroke();
  } else {
    c.fillStyle = color;
    c.fill();
  }
}

function shape(c, points, color) {
  c.fillStyle = color;
  c.beginPath();
  points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath();
  c.fill();
}

function network(c, a, b) {
  const nodes = [[180, 170], [60, 70], [300, 55], [45, 250], [315, 235], [185, 305], [190, 30]];
  for (const node of nodes.slice(1)) path(c, [nodes[0], [node[0], nodes[0][1]], node], b, 3);
  nodes.forEach(([x, y], i) => {
    dot(c, x, y, i ? 16 : 34, i ? b : a);
    dot(c, x, y, i ? 7 : 14, '#ffffff');
  });
  for (const [x, y] of [[110, 120], [255, 290], [345, 140]]) box(c, x - 7, y - 7, 14, 14, 3, a);
}

function code(c, a, b) {
  box(c, 10, 40, 340, 250, 18, '#00000059');
  box(c, 10, 40, 340, 250, 18, b, 3);
  ['#ff6b6b', '#ffd166', '#06d6a0'].forEach((color, i) => dot(c, 40 + i * 28, 68, 8, color));
  [[0, 90, a], [1, 180, b], [2, 130, '#ffd166'], [2, 80, b], [1, 200, a], [0, 60, b]].forEach(([indent, w, color], i) => {
    box(c, 36 + indent * 34, 102 + i * 29, w, 11, 6, color);
  });
  path(c, [[250, 205], [222, 232], [250, 259]], a, 9);
  path(c, [[294, 205], [322, 232], [294, 259]], a, 9);
}

function marketing(c, a, b) {
  [55, 80, 105, 135].forEach((h, i) => box(c, 45 + i * 70, 325 - h, 48, h, 8, i === 3 ? a : b));
  shape(c, [[125, 62], [285, 10], [285, 165], [125, 115]], a);
  box(c, 70, 62, 55, 53, 14, b);
  box(c, 285, 6, 22, 163, 11, b);
  path(c, [[135, 118], [160, 165]], b, 20);
  for (const [y, dy] of [[45, -16], [88, 0], [131, 16]]) path(c, [[322, y], [352, y + dy]], a, 8);
}

function accounts(c, a, b) {
  c.globalAlpha = 0.35;
  for (let x = 20; x <= 340; x += 64) path(c, [[x, 40], [x, 300]], b, 2);
  for (let y = 40; y <= 300; y += 52) path(c, [[20, y], [340, y]], b, 2);
  c.globalAlpha = 1;
  const points = [[20, 270], [84, 225], [148, 240], [212, 160], [276, 175], [330, 75]];
  path(c, points, a, 8);
  points.forEach(([x, y]) => dot(c, x, y, 9, a));
  shape(c, [[345, 48], [346, 102], [305, 78]], a);
  for (let i = 0; i < 3; i += 1) box(c, 40, 100 - i * 18, 70, 14, 7, i === 2 ? a : b);
}

function gear(c, x, y, r, teeth, color) {
  c.fillStyle = color;
  c.beginPath();
  for (let i = 0; i < teeth * 4; i += 1) {
    const radius = i % 4 < 2 ? r : r * 0.8;
    const angle = (i / (teeth * 4)) * TAU;
    c.lineTo(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius);
  }
  c.closePath();
  c.moveTo(x + r * 0.34, y);
  c.arc(x, y, r * 0.34, 0, TAU, true);
  c.fill('evenodd');
}

function engineer(c, a, b) {
  c.globalAlpha = 0.25;
  for (let x = 0; x <= 360; x += 36) path(c, [[x, 0], [x, 340]], b, 1.5);
  for (let y = 0; y <= 340; y += 36) path(c, [[0, y], [360, y]], b, 1.5);
  c.globalAlpha = 1;
  gear(c, 225, 135, 100, 10, a);
  gear(c, 105, 245, 68, 8, b);
  path(c, [[60, 40], [60, 130]], b, 3);
  path(c, [[45, 40], [75, 40]], b, 3);
  path(c, [[45, 130], [75, 130]], b, 3);
  path(c, [[190, 300], [340, 300]], b, 3);
  path(c, [[190, 286], [190, 314]], b, 3);
  path(c, [[340, 286], [340, 314]], b, 3);
}

function teacher(c, a, b) {
  [[40, 270, 250, a], [62, 228, 220, b], [30, 186, 235, '#e07a5f']].forEach(([x, y, w, color]) => {
    box(c, x, y, w, 36, 8, color);
    box(c, x + w - 34, y + 7, 26, 22, 3, '#ffffffcc');
  });
  shape(c, [[60, 60], [175, 85], [175, 170], [60, 145]], '#ffffff');
  shape(c, [[290, 60], [175, 85], [175, 170], [290, 145]], '#f1efe6');
  path(c, [[175, 85], [175, 170]], b, 4);
  for (let i = 0; i < 3; i += 1) {
    path(c, [[80, 90 + i * 20], [155, 106 + i * 20]], b, 4);
    path(c, [[195, 106 + i * 20], [270, 90 + i * 20]], b, 4);
  }
  dot(c, 310, 40, 18, a);
}

function people(c, a, b) {
  const spots = [[180, 165, 56], [62, 70, 36], [300, 62, 36], [52, 268, 36], [306, 262, 36]];
  for (const [x, y] of spots.slice(1)) path(c, [[180, 165], [x, y]], b, 4);
  spots.forEach(([x, y, r], i) => {
    dot(c, x, y, r, i ? b : a);
    c.save();
    c.beginPath();
    c.arc(x, y, r, 0, TAU);
    c.clip();
    dot(c, x, y - r * 0.2, r * 0.32, '#ffffff');
    dot(c, x, y + r * 0.82, r * 0.62, '#ffffff');
    c.restore();
  });
}

function student(c, a, b) {
  shape(c, [[20, 120], [180, 50], [340, 120], [180, 190]], b);
  shape(c, [[88, 165], [180, 205], [272, 165], [272, 235], [180, 275], [88, 235]], b);
  path(c, [[180, 120], [315, 135], [315, 235]], a, 7);
  dot(c, 180, 120, 11, a);
  shape(c, [[303, 232], [327, 232], [338, 290], [292, 290]], a);
  for (const [x, y, r] of [[45, 45, 9], [320, 40, 12], [40, 290, 12], [230, 315, 8]]) dot(c, x, y, r, a);
}

function creative(c, a, b) {
  c.lineCap = 'round';
  [[a, 46, [20, 250, 90, 80, 230, 320, 340, 120]], [b, 30, [30, 130, 120, 0, 220, 170, 330, 40]], ['#ffd166', 22, [70, 310, 160, 220, 240, 250, 320, 230]]].forEach(([color, width, [x1, y1, x2, y2, x3, y3, x4, y4]]) => {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    c.moveTo(x1, y1);
    c.bezierCurveTo(x2, y2, x3, y3, x4, y4);
    c.stroke();
  });
  [[60, 40, 16, b], [300, 290, 20, a], [190, 60, 9, '#ffd166'], [340, 190, 11, b]].forEach(([x, y, r, color]) => dot(c, x, y, r, color));
}

function minimal(c, a, b) {
  for (let i = 0; i < 6; i += 1) path(c, [[60 + i * 44, 320], [180 + i * 44, 20]], i === 2 ? a : b, i === 2 ? 7 : 2);
}

export const motifs = { network, code, marketing, accounts, engineer, teacher, people, student, creative, minimal };
