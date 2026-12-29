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
  const nodes = [[40, 80], [330, 52], [334, 280], [62, 300]];
  path(c, nodes, b, 3, true);
  for (const node of nodes) path(c, [node, [188, 172]], b, 3);
  nodes.forEach(([x, y]) => dot(c, x, y, 13, a));
  const shield = [[188, 92], [258, 120], [252, 205], [188, 256], [124, 205], [118, 120]];
  shape(c, shield, '#2c3f86');
  path(c, shield, a, 7, true);
  path(c, [[154, 174], [180, 200], [226, 148]], '#ffffff', 11);
}

function code(c, a, b) {
  box(c, 30, 55, 300, 235, 20, '#0000002e');
  box(c, 30, 55, 300, 235, 20, a, 5);
  path(c, [[30, 108], [330, 108]], a, 4);
  [0, 1, 2].forEach((i) => dot(c, 60 + i * 24, 82, 6, a));
  path(c, [[128, 160], [92, 198], [128, 236]], a, 11);
  path(c, [[232, 160], [268, 198], [232, 236]], a, 11);
  path(c, [[196, 150], [164, 246]], b, 11);
}

function growth(c, a, b) {
  c.globalAlpha = 0.3;
  for (let y = 70; y <= 310; y += 60) path(c, [[20, y], [345, y]], b, 2);
  c.globalAlpha = 1;
  [60, 95, 85, 145, 205].forEach((h, i) => {
    c.globalAlpha = 0.4 + i * 0.15;
    box(c, 45 + i * 60, 310 - h, 40, h, 6, a);
  });
  c.globalAlpha = 1;
  path(c, [[25, 215], [115, 150], [180, 165], [325, 45]], a, 9);
  path(c, [[275, 42], [328, 42], [328, 96]], a, 9);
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

function rings(c, a) {
  c.save();
  c.translate(200, 165);
  c.rotate(-0.5);
  c.strokeStyle = a;
  c.lineWidth = 2.5;
  for (let i = 1; i <= 9; i += 1) {
    c.beginPath();
    c.ellipse(0, 0, i * 16 + 14, i * 19 + 14, 0, 0, TAU);
    c.stroke();
  }
  c.restore();
  shape(c, [[200, 140], [208, 157], [225, 165], [208, 173], [200, 190], [192, 173], [175, 165], [192, 157]], a);
}

function waves(c, a, b) {
  for (let i = 0; i < 9; i += 1) {
    c.strokeStyle = i % 3 ? b : a;
    c.lineWidth = 2.5;
    c.beginPath();
    c.moveTo(0, 340 - i * 22);
    c.bezierCurveTo(120, 160 - i * 20, 220, 380 - i * 26, 390, 110 - i * 18);
    c.stroke();
  }
}

function arc(c, a, b) {
  [[260, a, 9], [215, b, 3]].forEach(([r, color, width]) => {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    c.arc(390, 340, r, Math.PI, Math.PI * 1.5);
    c.stroke();
  });
}

function orbit(c, a, b) {
  c.strokeStyle = b;
  c.lineWidth = 4;
  for (const turn of [0, 1.05, 2.1]) {
    c.beginPath();
    c.ellipse(190, 170, 155, 56, turn, 0, TAU);
    c.stroke();
  }
  dot(c, 190, 170, 32, a);
  for (const [x, y] of [[345, 170], [112, 35], [113, 304]]) dot(c, x, y, 11, a);
}

function burst(c, a, b) {
  for (let i = 0; i < 28; i += 1) {
    const x = Math.cos((i / 28) * TAU);
    const y = Math.sin((i / 28) * TAU);
    path(c, [[200 + x * 70, 170 + y * 70], [200 + x * 140, 170 + y * 140]], i % 2 ? a : b, 3);
  }
  c.strokeStyle = a;
  c.lineWidth = 6;
  c.beginPath();
  c.arc(200, 170, 50, 0, TAU);
  c.stroke();
}

export const motifs = { network, code, marketing: growth, accounts: growth, engineer, teacher, people, student, creative, minimal, rings, waves, arc, orbit, burst };
