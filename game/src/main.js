// Twin Harbor game state and input. Clicking either picture marks a
// difference in both; wrong clicks cost time; levels get subtler.
import { LEVELS, PANEL_W, PANEL_H } from './levels.js';
import { render, PANEL_X, PANEL_Y, HINT_BTN, RESTART_BTN, OVERLAY_BTN } from './render.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const state = {
  level: 0, phase: 'play', found: new Set(), foundAt: {},
  score: 0, mistakes: 0, hints: LEVELS[0].hints, timeLeft: LEVELS[0].seconds,
  hintIndex: -1, hintUntil: 0, wrong: [], message: '', messageUntil: 0,
};
let last = performance.now() / 1000;

function say(msg, now, seconds = 1.8) {
  state.message = msg;
  state.messageUntil = now + seconds;
}
function startLevel(index, keepScore) {
  state.level = index;
  state.phase = 'play';
  state.found = new Set();
  state.foundAt = {};
  state.hints = LEVELS[index].hints;
  state.timeLeft = LEVELS[index].seconds;
  state.hintIndex = -1;
  state.wrong = [];
  if (!keepScore) { state.score = 0; state.mistakes = 0; }
}
function useHint(now) {
  if (state.phase !== 'play' || state.hints <= 0) return;
  const open = LEVELS[state.level].diffs
    .map((d, i) => i).filter((i) => !state.found.has(i));
  if (!open.length) return;
  state.hints -= 1;
  state.score = Math.max(0, state.score - 50);
  state.hintIndex = open[Math.floor(Math.random() * open.length)];
  state.hintUntil = now + 2.6;
  say('Hint: follow the orange ring! (−50)', now, 2.4);
}
function clickPicture(side, x, y, now) {
  const diffs = LEVELS[state.level].diffs;
  // Nearest unfound difference wins, so overlapping circles stay fair.
  let best = -1, bestDist = Infinity;
  diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best >= 0) {
    state.found.add(best);
    state.foundAt[best] = now;
    if (state.hintIndex === best) state.hintIndex = -1;
    state.score += 100;
    const left = diffs.length - state.found.size;
    if (left === 0) {
      state.score += Math.ceil(state.timeLeft) * 5;
      state.phase = state.level === LEVELS.length - 1 ? 'win' : 'clear';
    } else {
      say(`Found it — ${diffs[best].label}!  ${left} to go.`, now);
    }
    return;
  }
  // Clicking an already-found ring is free; anywhere else costs 5 seconds.
  const already = diffs.some((d, i) => state.found.has(i) && Math.hypot(x - d.x, y - d.y) <= d.r);
  if (already) return;
  state.mistakes += 1;
  state.timeLeft -= 5;
  state.score = Math.max(0, state.score - 25);
  state.wrong.push({ side, x, y, at: now });
  say('Not there — −5 seconds!', now, 1.4);
  if (state.timeLeft <= 0) { state.timeLeft = 0; state.phase = 'lose'; }
}
function inside(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }

canvas.addEventListener('pointerdown', (event) => {
  const rect = canvas.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 1280;
  const y = ((event.clientY - rect.top) / rect.height) * 720;
  const now = performance.now() / 1000;
  if (inside(RESTART_BTN, x, y)) { startLevel(state.level, true); say('Level restarted.', now); return; }
  if (state.phase !== 'play') {
    if (inside(OVERLAY_BTN, x, y)) {
      if (state.phase === 'clear') startLevel(state.level + 1, true);
      else startLevel(0, false);
    }
    return;
  }
  if (inside(HINT_BTN, x, y)) { useHint(now); return; }
  for (let side = 0; side < 2; side++) {
    const lx = x - PANEL_X[side], ly = y - PANEL_Y;
    if (lx >= 0 && lx <= PANEL_W && ly >= 0 && ly <= PANEL_H) {
      clickPicture(side, lx, ly, now);
      return;
    }
  }
});
window.addEventListener('keydown', (event) => {
  const now = performance.now() / 1000;
  const key = event.key.toLowerCase();
  if (key === 'h') useHint(now);
  else if (key === 'r') startLevel(state.level, true);
  else if ((key === 'enter' || key === ' ') && state.phase !== 'play') {
    if (state.phase === 'clear') startLevel(state.level + 1, true);
    else startLevel(0, false);
  }
});

// Screenshot poses (?shot=...): real game states, frozen timer, so the
// dossier screenshots show markers, the remaining counter and progression.
function pose(name, now) {
  if (name === 'play') {
    startLevel(0, false);
    state.found = new Set([0, 2]);
    state.foundAt = { 0: now - 2, 2: now - 2 };
    state.score = 200; state.timeLeft = 58;
    say('Found it — sail stripe!  3 to go.', now, 999);
  } else if (name === 'hint') {
    startLevel(1, false);
    state.found = new Set([0, 3, 5]);
    state.foundAt = { 0: now - 2, 3: now - 2, 5: now - 2 };
    state.score = 275; state.mistakes = 1; state.timeLeft = 64; state.hints = 1;
    state.hintIndex = 1; state.hintUntil = now + 999;
    state.wrong = [{ side: 1, x: 250, y: 300, at: now + 100 }];
    say('Hint: follow the orange ring! (−50)', now, 999);
  } else if (name === 'level4') {
    startLevel(3, false);
    state.found = new Set([0, 3, 6, 8]);
    state.foundAt = { 0: now - 2, 3: now - 2, 6: now - 2, 8: now - 2 };
    state.score = 1450; state.timeLeft = 83;
    say('Found it — missing bench slat!  6 to go.', now, 999);
  } else if (name === 'green') {
    startLevel(2, false);
    state.found = new Set([0, 4]);
    state.foundAt = { 0: now - 2, 4: now - 2 };
    state.score = 900; state.timeLeft = 74;
    say('Found it — big flower colour!  6 to go.', now, 999);
  } else if (name === 'win') {
    startLevel(3, false);
    state.found = new Set(LEVELS[3].diffs.map((d, i) => i));
    state.foundAt = Object.fromEntries(LEVELS[3].diffs.map((d, i) => [i, now - 2]));
    state.score = 2480; state.mistakes = 3; state.timeLeft = 41;
    state.phase = 'win';
  }
}
const shot = new URLSearchParams(location.search).get('shot');
if (shot) pose(shot, performance.now() / 1000);

function frame() {
  const now = performance.now() / 1000;
  const dt = Math.min(0.1, now - last);
  last = now;
  if (state.phase === 'play' && !shot) {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) { state.timeLeft = 0; state.phase = 'lose'; }
  }
  render(ctx, state, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
