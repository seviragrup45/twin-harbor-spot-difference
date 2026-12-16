// Procedural picture-book scenes. drawScene paints one panel; side 0 is the
// reference picture and side 1 changes only the spots listed in levels.js.
import { PANEL_W, PANEL_H } from './levels.js';

function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
function circ(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function tri(c, x1, y1, x2, y2, x3, y3, fill) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath();
  c.fillStyle = fill; c.fill();
}
function rect(c, x, y, w, h, fill) { c.fillStyle = fill; c.fillRect(x, y, w, h); }
function line(c, x1, y1, x2, y2, stroke, w) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
}
function sky(c, top, bottom, horizon) {
  const g = c.createLinearGradient(0, 0, 0, horizon);
  g.addColorStop(0, top); g.addColorStop(1, bottom);
  c.fillStyle = g; c.fillRect(0, 0, PANEL_W, horizon);
}
function cloud(c, x, y, s, fill) {
  c.fillStyle = fill;
  for (const [dx, dy, r] of [[0, 0, 26], [30, 6, 20], [-30, 8, 19], [8, -12, 20]]) {
    c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2); c.fill();
  }
  rr(c, x - 48 * s, y, 96 * s, 20 * s, 10 * s); c.fill();
}
function tree(c, x, y, s, leaf) {
  rect(c, x - 6 * s, y - 46 * s, 12 * s, 50 * s, '#7a4a2b');
  circ(c, x, y - 78 * s, 38 * s, leaf);
  circ(c, x - 30 * s, y - 52 * s, 27 * s, leaf);
  circ(c, x + 30 * s, y - 52 * s, 27 * s, leaf);
  circ(c, x - 12 * s, y - 88 * s, 7 * s, '#e4572e');
  circ(c, x + 16 * s, y - 64 * s, 7 * s, '#e4572e');
}
function crate(c, x, y, s, fill) {
  rect(c, x, y, 54 * s, 44 * s, fill);
  c.strokeStyle = 'rgba(90,50,20,.65)'; c.lineWidth = 3;
  c.strokeRect(x + 2, y + 2, 50 * s, 40 * s);
  line(c, x, y, x + 54 * s, y + 44 * s, 'rgba(90,50,20,.5)', 3);
  line(c, x + 54 * s, y, x, y + 44 * s, 'rgba(90,50,20,.5)', 3);
}
function barrel(c, x, y, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.moveTo(x - 24, y - 62); c.quadraticCurveTo(x - 32, y - 30, x - 24, y);
  c.lineTo(x + 24, y); c.quadraticCurveTo(x + 32, y - 30, x + 24, y - 62);
  c.closePath(); c.fill();
  c.strokeStyle = 'rgba(40,25,15,.7)'; c.lineWidth = 4;
  for (const dy of [-52, -30, -10]) { c.beginPath(); c.moveTo(x - 27, y + dy); c.lineTo(x + 27, y + dy); c.stroke(); }
}
function lampPost(c, x, y, lit) {
  line(c, x, y, x, y - 118, '#263238', 7);
  if (lit) circ(c, x, y - 132, 30, 'rgba(255,214,90,.35)');
  circ(c, x, y - 132, 15, lit ? '#ffd65a' : '#8fa3b0');
  tri(c, x - 20, y - 142, x + 20, y - 142, x, y - 164, '#263238');
}
function flagOnPole(c, x, y, fill, flip) {
  line(c, x, y, x, y - 54, '#5d4037', 5);
  const d = flip ? -1 : 1;
  tri(c, x, y - 54, x + 44 * d, y - 43, x, y - 31, fill);
}
function house(c, x, y, w, h, wall, roof) {
  rect(c, x, y, w, h, wall);
  tri(c, x - 12, y + 4, x + w + 12, y + 4, x + w / 2, y - 52, roof);
  rect(c, x + w / 2 - 15, y + h - 58, 30, 58, '#6d4c41');
  circ(c, x + w / 2 + 8, y + h - 30, 4, '#ffd65a');
}
function windowPane(c, x, y, lit) {
  rect(c, x - 17, y - 21, 34, 42, lit ? '#ffd65a' : '#33566b');
  c.strokeStyle = '#4e342e'; c.lineWidth = 4; c.strokeRect(x - 17, y - 21, 34, 42);
  line(c, x, y - 21, x, y + 21, '#4e342e', 3);
  line(c, x - 17, y, x + 17, y, '#4e342e', 3);
}
function flower(c, x, y, petal, s) {
  line(c, x, y, x, y - 44 * s, '#2e7d32', 5);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    circ(c, x + Math.cos(a) * 17 * s, y - 56 * s + Math.sin(a) * 17 * s, 13 * s, petal);
  }
  circ(c, x, y - 56 * s, 11 * s, '#ffca28');
}
function pot(c, x, y, fill, stripe) {
  c.beginPath();
  c.moveTo(x - 26, y - 40); c.lineTo(x + 26, y - 40);
  c.lineTo(x + 18, y); c.lineTo(x - 18, y); c.closePath();
  c.fillStyle = fill; c.fill();
  rect(c, x - 29, y - 50, 58, 13, fill);
  if (stripe) rect(c, x - 23, y - 26, 46, 9, stripe);
}
function star(c, x, y, r, fill) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 ? r * 0.45 : r;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath(); c.fillStyle = fill; c.fill();
}

/* ---------------- Level 1: Harbor at Dawn ---------------- */
function harbor(c, side) {
  sky(c, '#7ec8e3', '#ffe3b3', 400);
  circ(c, 522, 72, 34, '#ffb74d'); circ(c, 522, 72, 46, 'rgba(255,183,77,.25)');
  cloud(c, 250, 74, 0.9, 'rgba(255,255,255,.92)');
  cloud(c, 430, 128, 0.7, 'rgba(255,255,255,.85)');
  for (const [x, y] of [[330, 60], [372, 84], [180, 130]]) {
    c.strokeStyle = '#37474f'; c.lineWidth = 3; c.beginPath();
    c.arc(x - 10, y, 10, Math.PI * 1.15, Math.PI * 1.85);
    c.arc(x + 10, y, 10, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
  }
  // hills + shore houses
  c.fillStyle = '#66bb6a'; c.beginPath();
  c.moveTo(0, 400); c.quadraticCurveTo(180, 300, 360, 372);
  c.quadraticCurveTo(500, 420, 604, 380); c.lineTo(604, 400); c.closePath(); c.fill();
  house(c, 216, 286, 104, 96, '#fff3e0', '#c62828');
  windowPane(c, 248, 318, true);
  windowPane(c, 306, 318, side === 0);            // difference: lit window
  house(c, 352, 300, 92, 82, '#e3f2fd', '#1565c0');
  windowPane(c, 398, 330, true);
  tree(c, 486, 386, 0.95, '#2e7d32');
  tree(c, 180, 392, 0.8, '#43a047');
  // lighthouse
  for (let i = 0; i < 5; i++) {
    const y = 372 - i * 46, w = 62 - i * 5;
    rect(c, 112 - w / 2, y - 46, w, 46, i % 2 ? '#eceff1' : '#e53935');
  }
  rect(c, 84, 118, 56, 30, '#37474f');
  circ(c, 112, 133, 11, '#ffd65a');
  tri(c, 78, 120, 146, 120, 112, 88, '#263238');
  flagOnPole(c, 112, 92, side === 0 ? '#e53935' : '#00897b', false); // flag colour
  // sea
  const g = c.createLinearGradient(0, 400, 0, PANEL_H);
  g.addColorStop(0, '#29b6f6'); g.addColorStop(1, '#0277bd');
  c.fillStyle = g; c.fillRect(0, 400, PANEL_W, PANEL_H - 400);
  c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 3;
  for (let i = 0; i < 9; i++) {
    const y = 428 + i * 15, x = (i * 83) % 540;
    c.beginPath(); c.arc(x, y, 22, Math.PI * 0.15, Math.PI * 0.85); c.stroke();
    c.beginPath(); c.arc(x + 44, y, 22, Math.PI * 0.15, Math.PI * 0.85); c.stroke();
  }
  // main sailboat
  line(c, 336, 486, 336, 356, '#5d4037', 6);
  tri(c, 342, 362, 342, 478, 424, 478, '#ffffff');
  tri(c, 330, 376, 330, 478, 268, 478, '#fff8e1');
  if (side === 0) {                                // difference: sail stripe
    c.save(); c.beginPath();
    c.moveTo(342, 362); c.lineTo(342, 478); c.lineTo(424, 478); c.closePath(); c.clip();
    rect(c, 342, 414, 90, 22, '#e53935'); c.restore();
  }
  flagOnPole(c, 336, 362, '#fb8c00', false);
  c.fillStyle = '#8d6e63'; c.beginPath();
  c.moveTo(252, 486); c.lineTo(432, 486); c.lineTo(398, 522); c.lineTo(286, 522);
  c.closePath(); c.fill();
  rect(c, 252, 480, 180, 10, '#6d4c41');
  // small boat, right
  line(c, 512, 452, 512, 386, '#5d4037', 5);
  tri(c, 517, 392, 517, 448, 562, 448, '#ffe082');
  c.fillStyle = '#5e35b1'; c.beginPath();
  c.moveTo(478, 452); c.lineTo(566, 452); c.lineTo(548, 474); c.lineTo(494, 474);
  c.closePath(); c.fill();
  // dock, crates, buoy
  rect(c, 0, 522, 210, 16, '#8d6e63');
  for (const x of [22, 92, 162]) rect(c, x, 522, 12, 38, '#6d4c41');
  crate(c, 30, 478, 1, '#c89b6a');
  if (side === 0) crate(c, 72, 478, 1, '#b98a55');  // difference: missing crate
  crate(c, 30, 436, 0.9, '#d7ab77');
  barrel(c, 168, 522, '#795548');
  lampPost(c, 196, 522, true);
  circ(c, 462, 514, 23, side === 0 ? '#fb8c00' : '#8e24aa'); // buoy colour
  rect(c, 439, 507, 46, 12, '#ffffff');
  circ(c, 462, 487, 9, '#ffd65a');
}

/* ---------------- Level 2: Market Morning ---------------- */
function stall(c, x, awningA, awningB, side) {
  rect(c, x + 8, 250, 10, 190, '#6d4c41'); rect(c, x + 222, 250, 10, 190, '#6d4c41');
  rect(c, x, 356, 240, 20, '#8d6e63'); rect(c, x + 10, 376, 220, 64, '#a1887f');
  for (let i = 0; i < 6; i++) {
    c.fillStyle = i % 2 ? awningB : awningA;
    c.beginPath();
    c.moveTo(x - 8 + i * 43, 196); c.lineTo(x + 35 + i * 43, 196);
    c.lineTo(x + 48 + i * 43, 252); c.lineTo(x - 20 + i * 43, 252);
    c.closePath(); c.fill();
    circ(c, x + 2 + i * 43, 252, 13, i % 2 ? awningB : awningA);
  }
  void side;
}
function market(c, side) {
  sky(c, '#a5d6f7', '#fff3d6', 440);
  circ(c, 70, 66, 30, '#ffb74d');
  cloud(c, 330, 66, 0.8, 'rgba(255,255,255,.9)');
  rect(c, 0, 440, PANEL_W, 120, '#d7b98a');
  for (let i = 0; i < 7; i++) line(c, i * 96, 560, i * 96 + 50, 440, 'rgba(150,110,60,.45)', 4);
  // bunting; right banner flag vanishes on side 1
  c.strokeStyle = '#5d4037'; c.lineWidth = 3; c.beginPath();
  c.moveTo(0, 52); c.quadraticCurveTo(302, 122, 604, 52); c.stroke();
  const cols = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#8e24aa'];
  for (let i = 0; i < 11; i++) {
    if (side === 1 && i === 9) continue;           // difference: missing flag
    const t = i / 10, x = 24 + t * 556, y = 58 + Math.sin(t * Math.PI) * 44;
    tri(c, x - 15, y, x + 15, y, x, y + 34, cols[i % 6]);
  }
  stall(c, 42, side === 0 ? '#e53935' : '#1e88e5', '#ffffff', side); // awning colour
  stall(c, 332, '#43a047', '#fff8e1', side);
  // produce on left stall
  for (let i = 0; i < 5; i++) circ(c, 84 + i * 34, 338, 17, '#fb8c00');
  for (let i = 0; i < 4; i++) circ(c, 100 + i * 34, 312, 16, '#fdd835');
  for (let i = 0; i < 4; i++) {                     // bread loaves
    c.fillStyle = '#d7a05a'; c.beginPath();
    c.ellipse(196 + (i % 2) * 44, 330 - Math.floor(i / 2) * 26, 24, 14, 0, 0, Math.PI * 2); c.fill();
  }
  // produce on right stall
  for (let i = 0; i < 5; i++) circ(c, 374 + i * 34, 338, 17, '#8e24aa');
  for (let i = 0; i < 4; i++) circ(c, 390 + i * 34, 312, 16, '#e53935');
  for (let i = 0; i < 3; i++) circ(c, 506 + i * 30, 326, 19, '#fb8c00');
  // hanging sign over right stall
  line(c, 466, 196, 466, 214, '#5d4037', 4);
  if (side === 0) { rr(c, 428, 214, 76, 48, 8); c.fillStyle = '#6d4c41'; c.fill(); }
  else circ(c, 466, 238, 27, '#6d4c41');            // difference: sign shape
  star(c, 466, 238, 15, '#ffd65a');
  // centre lantern
  line(c, 302, 66, 302, 98, '#5d4037', 4);
  if (side === 0) circ(c, 302, 118, 32, 'rgba(255,214,90,.4)');
  circ(c, 302, 118, 19, side === 0 ? '#ffd65a' : '#90a4ae'); // difference: lantern
  rect(c, 290, 96, 24, 8, '#37474f'); rect(c, 290, 132, 24, 8, '#37474f');
  // apple crate, flower pot, barrel
  crate(c, 86, 452, 1.35, '#c89b6a');
  const apples = side === 0 ? 6 : 3;                // difference: apple count
  for (let i = 0; i < apples; i++) {
    circ(c, 104 + (i % 3) * 34, 442 - Math.floor(i / 3) * 26, 16, '#e53935');
    line(c, 104 + (i % 3) * 34, 428 - Math.floor(i / 3) * 26,
         110 + (i % 3) * 34, 416 - Math.floor(i / 3) * 26, '#2e7d32', 4);
  }
  pot(c, 302, 532, side === 0 ? '#c62828' : '#1565c0', null); // pot colour
  flower(c, 286, 492, '#ec407a', 0.8); flower(c, 318, 492, '#ab47bc', 0.8);
  barrel(c, 540, 534, side === 0 ? '#795548' : '#00897b');    // barrel colour
  crate(c, 452, 486, 1, '#b98a55');
  lampPost(c, 24, 540, false);
}

/* ---------------- Level 3: The Greenhouse ---------------- */
function greenhouse(c, side) {
  sky(c, '#c8ecff', '#e8f7d9', 470);
  circ(c, 84, 76, 30, '#ffb74d');
  cloud(c, 470, 70, 0.75, 'rgba(255,255,255,.9)');
  rect(c, 0, 470, PANEL_W, 90, '#a5c48a');
  // glass house frame
  c.strokeStyle = '#2f6f5e'; c.lineWidth = 7;
  c.beginPath(); c.moveTo(36, 470); c.lineTo(36, 210);
  c.quadraticCurveTo(302, 40, 568, 210); c.lineTo(568, 470); c.stroke();
  for (const x of [140, 302, 464]) line(c, x, 470, x, x === 302 ? 92 : 150, '#2f6f5e', 5);
  line(c, 36, 300, 568, 300, '#2f6f5e', 5);
  // roof pane tint (difference)
  c.fillStyle = side === 0 ? 'rgba(255,213,79,.45)' : 'rgba(100,181,246,.5)';
  c.beginPath(); c.moveTo(302, 96); c.quadraticCurveTo(400, 112, 464, 152);
  c.lineTo(464, 300); c.lineTo(302, 300); c.closePath(); c.fill();
  // shelves with small pots
  for (const y of [300, 392]) {
    rect(c, 52, y, 500, 12, '#8d6e63');
    for (let i = 0; i < 6; i++) {
      const x = 92 + i * 84;
      if (y === 300 && i === 0) continue;
      pot(c, x, y, ['#c62828', '#ef6c00', '#6a1b9a', '#1565c0'][i % 4], null);
      flower(c, x, y - 44, ['#ec407a', '#fdd835', '#ab47bc', '#ff7043'][i % 4], 0.62);
    }
  }
  // big hero flower, left (difference: colour)
  pot(c, 112, 392, '#6a1b9a', null);
  flower(c, 112, 356, side === 0 ? '#e53935' : '#1e88e5', 1.25);
  // tall plant, right (difference: height)
  pot(c, 432, 392, '#2e7d32', null);
  const top = side === 0 ? 216 : 268;
  line(c, 432, 348, 432, top + 40, '#2e7d32', 7);
  for (let i = 0; i < 5; i++) {
    const y = 340 - i * ((340 - top - 30) / 4);
    c.fillStyle = i % 2 ? '#43a047' : '#66bb6a';
    c.beginPath(); c.ellipse(404, y, 30, 13, -0.6, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(460, y - 12, 30, 13, 0.6, 0, Math.PI * 2); c.fill();
  }
  circ(c, 432, top + 26, 17, '#ec407a');
  // hanging lamp (difference)
  line(c, 512, 196, 512, 172, '#37474f', 4);
  if (side === 0) circ(c, 512, 212, 30, 'rgba(255,214,90,.45)');
  circ(c, 512, 212, 16, side === 0 ? '#ffd65a' : '#90a4ae');
  // floor row: hose, striped pot, seed packets, watering can
  c.strokeStyle = side === 0 ? '#43a047' : '#fb8c00'; c.lineWidth = 10; // hose colour
  c.beginPath(); c.arc(92, 502, 30, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.arc(92, 502, 17, 0, Math.PI * 2); c.stroke();
  pot(c, 204, 532, '#ef6c00', side === 0 ? '#ffffff' : null);  // pot stripe
  flower(c, 204, 492, '#fdd835', 0.9);
  const packets = side === 0 ? 3 : 2;                          // seed packets
  for (let i = 0; i < packets; i++) {
    rr(c, 326 + i * 38, 442, 32, 48, 4);
    c.fillStyle = ['#e53935', '#43a047', '#1e88e5'][i]; c.fill();
    circ(c, 342 + i * 38, 462, 9, '#fff8e1');
  }
  if (side === 0) {                                             // watering can
    rr(c, 468, 456, 62, 46, 10); c.fillStyle = '#00897b'; c.fill();
    line(c, 468, 470, 438, 442, '#00897b', 11);
    circ(c, 434, 438, 11, '#00695c');
    c.strokeStyle = '#00695c'; c.lineWidth = 7; c.beginPath();
    c.arc(499, 456, 24, Math.PI, Math.PI * 2); c.stroke();
  }
  tree(c, 566, 470, 0.7, '#43a047');
}

/* ---------------- Level 4: Night Station ---------------- */
function station(c, side) {
  sky(c, '#14264a', '#33507e', 430);
  circ(c, 540, 64, 26, '#f5f0d8'); circ(c, 528, 56, 22, '#1b315c');
  const stars = [[60, 60], [150, 110], [220, 52], [400, 66], [470, 120], [120, 170], [352, 130]];
  for (const [x, y] of stars) star(c, x, y, 8, '#ffe082');
  if (side === 0) star(c, 92, 70, 13, '#ffd54f');    // difference: missing star
  cloud(c, 180, 84, 0.7, 'rgba(70,95,140,.9)');
  // station building + roof flag
  rect(c, 150, 196, 304, 234, '#7a4a3a');
  tri(c, 132, 200, 472, 200, 302, 128, '#37474f');
  flagOnPole(c, 556, 146, side === 0 ? '#e53935' : '#fdd835', true); // flag colour
  rect(c, 548, 146, 10, 284, '#263238');
  // clock (difference: hands)
  circ(c, 302, 104, 38, '#fff8e1');
  c.strokeStyle = '#263238'; c.lineWidth = 6;
  c.beginPath(); c.arc(302, 104, 38, 0, Math.PI * 2); c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circ(c, 302 + Math.cos(a) * 30, 104 + Math.sin(a) * 30, 2.6, '#263238');
  }
  line(c, 302, 104, 302, 80, '#263238', 6);
  if (side === 0) line(c, 302, 104, 324, 116, '#c62828', 5);
  else line(c, 302, 104, 282, 122, '#c62828', 5);
  // sign (difference: one letter)
  rr(c, 196, 152, 212, 46, 8); c.fillStyle = '#fff8e1'; c.fill();
  c.fillStyle = '#263238'; c.font = 'bold 32px Georgia, serif';
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(side === 0 ? 'STATION' : 'STATlON', 302, 177);
  // building windows + door + poster
  windowPane(c, 206, 252, true); windowPane(c, 398, 252, true);
  rect(c, 272, 330, 60, 100, '#4e342e'); circ(c, 320, 384, 5, '#ffd65a');
  rr(c, 158, 262, 68, 84, 6); c.fillStyle = '#e3f2fd'; c.fill();   // poster
  if (side === 0) circ(c, 192, 302, 22, '#e53935');
  else star(c, 192, 302, 25, '#e53935');                            // poster shape
  // platform lamp (difference: glow)
  lampPost(c, 82, 430, side === 0);
  // train, right
  rr(c, 428, 272, 164, 108, 16); c.fillStyle = '#1565c0'; c.fill();
  rect(c, 428, 344, 164, 16, '#fdd835');
  windowPane(c, 462, 322, side === 0);              // lit train window
  windowPane(c, 512, 322, true);
  if (side === 0) windowPane(c, 552, 322, true);    // window count
  circ(c, 466, 398, 19, '#263238'); circ(c, 548, 398, 19, '#263238');
  circ(c, 466, 398, 8, '#90a4ae'); circ(c, 548, 398, 8, '#90a4ae');
  // ground, tracks, bench, suitcase
  rect(c, 0, 430, PANEL_W, 130, '#546e7a');
  rect(c, 0, 430, PANEL_W, 14, '#78909c');
  for (const y of [512, 536]) line(c, 0, y, PANEL_W, y, '#37474f', 6);
  for (let i = 0; i < 10; i++) rect(c, 16 + i * 62, 504, 34, 42, '#6d4c41');
  for (let i = 0; i < 3; i++) {                     // bench slats
    if (side === 1 && i === 1) continue;            // missing slat
    rect(c, 262, 448 + i * 20, 136, 12, '#8d6e63');
  }
  rect(c, 262, 492, 136, 12, '#795548');
  rect(c, 268, 448, 12, 82, '#4e342e'); rect(c, 380, 448, 12, 82, '#4e342e');
  rr(c, 96, 458, 92, 66, 10);                       // suitcase colour
  c.fillStyle = side === 0 ? '#c62828' : '#00897b'; c.fill();
  rect(c, 96, 484, 92, 10, 'rgba(0,0,0,.28)');
  c.strokeStyle = '#37474f'; c.lineWidth = 6;
  c.beginPath(); c.arc(142, 458, 20, Math.PI, Math.PI * 2); c.stroke();
  crate(c, 470, 452, 0.9, '#c89b6a');
  barrel(c, 40, 528, '#6d4c41');
}

const SCENES = { harbor, market, greenhouse, station };

export function drawScene(c, sceneName, side) {
  c.save();
  c.beginPath(); c.rect(0, 0, PANEL_W, PANEL_H); c.clip();
  SCENES[sceneName](c, side);
  c.restore();
}
