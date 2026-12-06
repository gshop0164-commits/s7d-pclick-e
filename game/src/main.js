// The Star Cartographer — entry point. Wires the canvas, the state, the
// painter and the input together, runs the idle animation loop, and stages
// the deterministic ?shot= scenes the screenshots are taken from.
import { VIEW } from './config.js';
import { createState } from './state.js';
import { renderGame } from './render.js';
import { attachInput } from './input.js';
import { playSound } from './audio.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');
canvas.width = VIEW.width;
canvas.height = VIEW.height;

const params = new URLSearchParams(window.location.search);
const seed = Number(params.get('seed') ?? '1') || 1;
const shotName = params.get('shot');
const state = createState(seed);

// A staged screenshot scene freezes the clock; live play animates it.
let staged = false;
let startTime = performance.now();
if (shotName) {
  const scene = stageShot(shotName, state);
  staged = true;
  if (status) status.textContent = `The Star Cartographer: ${scene} scene, seed ${seed}.`;
} else if (status) {
  status.textContent =
    'The Star Cartographer: help Selene map the lost constellation before the comet passes. Click a hotspot, or press 1, 2, 3 and Enter.';
}

attachInput(canvas, state, playSound, () => {
  if (staged) renderGame(ctx, state, state.time);
});

function frame(now) {
  if (staged) return;
  state.time = (now - startTime) / 1000;
  if (state.won) state.orreryAngle += 0.004;
  renderGame(ctx, state, state.time);
  requestAnimationFrame(frame);
}

if (staged) renderGame(ctx, state, state.time);
else requestAnimationFrame(frame);
