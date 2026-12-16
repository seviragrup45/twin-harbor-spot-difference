// All drawing outside the two pictures: HUD, markers, feedback, overlays.
import { LEVELS, PANEL_W, PANEL_H } from './levels.js';
import { drawScene } from './scene.js';

export const PANEL_X = [24, 652];
export const PANEL_Y = 112;
export const HINT_BTN = { x: 948, y: 16, w: 132, h: 46 };
export const RESTART_BTN = { x: 1092, y: 16, w: 164, h: 46 };
export const OVERLAY_BTN = { x: 490, y: 452, w: 300, h: 64 };

function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
function pill(c, x, y, w, h, fill) { rr(c, x, y, w, h, h / 2); c.fillStyle = fill; c.fill(); }
function text(c, s, x, y, font, fill, align = 'center') {
  c.font = font; c.fillStyle = fill; c.textAlign = align; c.textBaseline = 'middle';
  c.fillText(s, x, y);
}
function button(c, b, label, fill, enabled = true) {
  rr(c, b.x, b.y, b.w, b.h, 12);
  c.fillStyle = enabled ? fill : '#546e7a'; c.fill();
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2; c.stroke();
  text(c, label, b.x + b.w / 2, b.y + b.h / 2 + 1, 'bold 21px Verdana, sans-serif', '#ffffff');
}

function marker(c, x, y, r, age) {
  const pop = age < 0.35 ? 1 + Math.sin((age / 0.35) * Math.PI) * 0.22 : 1;
  const rad = r * pop;
  c.beginPath(); c.arc(x, y, rad, 0, Math.PI * 2);
  c.strokeStyle = '#ffffff'; c.lineWidth = 11; c.stroke();
  c.beginPath(); c.arc(x, y, rad, 0, Math.PI * 2);
  c.strokeStyle = '#00c853'; c.lineWidth = 6; c.stroke();
  const bx = x + rad * 0.72, by = y - rad * 0.72;
  c.beginPath(); c.arc(bx, by, 15, 0, Math.PI * 2);
  c.fillStyle = '#00c853'; c.fill();
  c.strokeStyle = '#ffffff'; c.lineWidth = 3; c.stroke();
  c.beginPath();
  c.moveTo(bx - 7, by); c.lineTo(bx - 2, by + 6); c.lineTo(bx + 8, by - 6);
  c.strokeStyle = '#ffffff'; c.lineWidth = 4; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke();
}
function wrongMark(c, x, y, age) {
  const a = Math.max(0, 1 - age / 0.9);
  c.save(); c.globalAlpha = a;
  c.strokeStyle = '#ff1744'; c.lineWidth = 8; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - 16, y - 16); c.lineTo(x + 16, y + 16);
  c.moveTo(x + 16, y - 16); c.lineTo(x - 16, y + 16);
  c.stroke(); c.restore();
}
function hintRing(c, x, y, r, now) {
  const pulse = r + Math.sin(now * 6) * 7;
  c.save();
  c.setLineDash([12, 9]); c.lineDashOffset = -now * 40;
  c.beginPath(); c.arc(x, y, pulse, 0, Math.PI * 2);
  c.strokeStyle = '#ff9100'; c.lineWidth = 7; c.stroke();
  c.restore();
}

export function render(c, s, now) {
  const level = LEVELS[s.level];
  const left = level.diffs.length - s.found.size;
  c.fillStyle = '#10233b'; c.fillRect(0, 0, 1280, 720);

  // HUD
  text(c, 'TWIN HARBOR', 26, 34, 'bold 34px Georgia, serif', '#ffd65a', 'left');
  text(c, 'Spot the Difference', 28, 70, 'bold 19px Verdana, sans-serif', '#b3d7f2', 'left');
  pill(c, 316, 16, 172, 46, '#1d3a5f');
  text(c, `LEVEL ${s.level + 1} / ${LEVELS.length}`, 402, 40, 'bold 20px Verdana, sans-serif', '#ffffff');
  pill(c, 500, 10, 196, 58, '#ff9100');
  text(c, `${left} LEFT`, 598, 40, 'bold 34px Verdana, sans-serif', '#ffffff');
  const urgent = s.timeLeft <= 10 && s.phase === 'play';
  pill(c, 708, 16, 108, 46, urgent ? '#c62828' : '#1d3a5f');
  text(c, `${Math.ceil(Math.max(0, s.timeLeft))}s`, 762, 40, 'bold 26px Verdana, sans-serif', '#ffffff');
  pill(c, 828, 16, 108, 46, '#1d3a5f');
  text(c, `${s.score}`, 882, 40, 'bold 24px Verdana, sans-serif', '#ffd65a');
  button(c, HINT_BTN, `HINT (${s.hints})`, '#6a1b9a', s.hints > 0 && s.phase === 'play');
  button(c, RESTART_BTN, 'RESTART', '#37474f');
  // found dots + level name + time bar
  text(c, level.name, 316, 84, 'bold 18px Verdana, sans-serif', '#b3d7f2', 'left');
  level.diffs.forEach((d, i) => {
    c.beginPath(); c.arc(520 + i * 30, 84, 10, 0, Math.PI * 2);
    c.fillStyle = s.found.has(i) ? '#00c853' : '#3d5a80'; c.fill();
    c.strokeStyle = '#ffffff'; c.lineWidth = 2; c.stroke();
  });
  rr(c, 828, 76, 428, 14, 7); c.fillStyle = '#1d3a5f'; c.fill();
  const frac = Math.max(0, Math.min(1, s.timeLeft / level.seconds));
  if (frac > 0) {
    rr(c, 828, 76, Math.max(14, 428 * frac), 14, 7);
    c.fillStyle = urgent ? '#ff1744' : '#29b6f6'; c.fill();
  }

  // Panels
  for (let side = 0; side < 2; side++) {
    const px = PANEL_X[side];
    rr(c, px - 5, PANEL_Y - 5, PANEL_W + 10, PANEL_H + 10, 14);
    c.fillStyle = '#ffffff'; c.fill();
    c.save();
    c.translate(px, PANEL_Y);
    rr(c, 0, 0, PANEL_W, PANEL_H, 10); c.clip();
    drawScene(c, level.scene, side);
    c.restore();
    text(c, side === 0 ? 'ORIGINAL' : 'SPOT IT HERE TOO', px + 12, PANEL_Y + 22,
      'bold 15px Verdana, sans-serif', 'rgba(16,35,59,.85)', 'left');
    for (const i of s.found) {
      const d = level.diffs[i];
      marker(c, px + d.x, PANEL_Y + d.y, d.r, now - (s.foundAt[i] ?? 0));
    }
    if (s.hintIndex >= 0 && now < s.hintUntil) {
      const d = level.diffs[s.hintIndex];
      hintRing(c, px + d.x, PANEL_Y + d.y, d.r + 6, now);
    }
    for (const w of s.wrong) {
      if (w.side === side && now - w.at < 0.9) wrongMark(c, px + w.x, PANEL_Y + w.y, now - w.at);
    }
  }

  // Footer / message
  const msg = s.message && now < s.messageUntil
    ? s.message
    : 'Click a difference in either picture  •  wrong click −5s  •  H = hint  •  R = restart';
  text(c, msg, 640, 694, 'bold 20px Verdana, sans-serif',
    s.message && now < s.messageUntil ? '#ffd65a' : '#b3d7f2');

  // Overlays
  if (s.phase !== 'play') {
    c.fillStyle = 'rgba(8,20,38,.72)'; c.fillRect(0, 0, 1280, 720);
    rr(c, 340, 196, 600, 360, 24); c.fillStyle = '#fff8e1'; c.fill();
    c.strokeStyle = '#ff9100'; c.lineWidth = 6; c.stroke();
    const titles = {
      clear: 'LEVEL CLEAR!',
      win: 'YOU FOUND THEM ALL!',
      lose: "TIME'S UP!",
    };
    text(c, titles[s.phase], 640, 268, 'bold 46px Georgia, serif', '#10233b');
    const lines = s.phase === 'lose'
      ? [`${left} difference${left === 1 ? '' : 's'} still hiding in ${level.name}.`,
         `Score: ${s.score}   •   Mistakes: ${s.mistakes}`]
      : [`${level.name} complete — every difference found.`,
         `Score: ${s.score}   •   Mistakes: ${s.mistakes}   •   Time left: ${Math.ceil(s.timeLeft)}s`];
    text(c, lines[0], 640, 332, '22px Verdana, sans-serif', '#37474f');
    text(c, lines[1], 640, 374, 'bold 22px Verdana, sans-serif', '#37474f');
    if (s.phase === 'win') {
      text(c, '★  Master Spotter  ★', 640, 416, 'bold 26px Verdana, sans-serif', '#ff9100');
    }
    button(c, OVERLAY_BTN,
      s.phase === 'clear' ? 'NEXT LEVEL  →' : 'PLAY AGAIN',
      '#00a152');
  }
}
