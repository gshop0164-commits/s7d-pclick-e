// The Star Cartographer — game state: what Selene has done, what she
// carries, and what she is saying. Pure data plus the puzzle rules;
// nothing here draws or listens, so the rules can be tested on their own.
import { CONSTELLATION, DIALOGUE, HOTSPOTS, ITEMS } from './config.js';

/** A tiny deterministic generator so the same seed paints the same sky. */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A fresh game: lens and compass in hand, nothing solved yet. */
export function createState(seed) {
  const random = mulberry32(seed);
  const stars = [];
  for (let i = 0; i < 190; i += 1) {
    stars.push({
      x: 20 + random() * 1240,
      y: 8 + random() * 520,
      r: 0.6 + random() * 1.9,
      phase: random() * Math.PI * 2,
      speed: 0.6 + random() * 1.8,
    });
  }
  return {
    seed,
    stars,
    lensUsed: false,
    chartMapped: false,
    won: false,
    selectedItem: 'lens',
    focusedHotspot: 0,
    hoverHotspot: -1,
    speaker: 'Selene',
    dialogue: DIALOGUE.intro,
    time: 0,
    orreryAngle: 0,
    message: '',
  };
}

/** Reset a state to a fresh game without rebuilding the star field. */
export function resetState(state) {
  const fresh = createState(state.seed);
  Object.assign(state, fresh);
}

/** Use the selected inventory item on a hotspot; returns true when the world changed. */
export function useHotspot(state, hotspotId) {
  if (state.won) return false;
  if (hotspotId === 'telescope') {
    if (state.lensUsed) {
      state.dialogue = DIALOGUE.lensUsed;
      return false;
    }
    if (state.selectedItem === 'lens') {
      state.lensUsed = true;
      state.dialogue = DIALOGUE.lensUsed;
      return true;
    }
    state.dialogue = DIALOGUE.telescopeBlurred;
    return false;
  }
  if (hotspotId === 'chart') {
    if (!state.lensUsed) {
      state.dialogue = DIALOGUE.chartTooSoon;
      return false;
    }
    if (state.selectedItem === 'compass') {
      state.chartMapped = true;
      state.won = true;
      state.dialogue = DIALOGUE.win;
      return true;
    }
    state.dialogue = DIALOGUE.chartNoCompass;
    return false;
  }
  // The orrery only comments until the chart is complete.
  state.dialogue = state.chartMapped ? DIALOGUE.orreryAwake : DIALOGUE.orrerySleeping;
  return false;
}

/** Selene's idle remark when a hotspot is only looked at, not used. */
export function inspectHotspot(state, hotspotId) {
  if (state.won) return;
  if (hotspotId === 'telescope') state.dialogue = state.lensUsed ? DIALOGUE.lensUsed : DIALOGUE.telescopeBlurred;
  else if (hotspotId === 'chart') state.dialogue = state.lensUsed ? DIALOGUE.chartNoCompass : DIALOGUE.chartTooSoon;
  else state.dialogue = state.chartMapped ? DIALOGUE.orreryAwake : DIALOGUE.orrerySleeping;
}

export function hotspotAt(state, x, y) {
  for (let i = 0; i < HOTSPOTS.length; i += 1) {
    const h = HOTSPOTS[i];
    const dx = x - h.x;
    const dy = y - h.y;
    if (dx * dx + dy * dy <= h.r * h.r) return i;
  }
  return -1;
}

export function itemAt(x, y) {
  // Inventory slots live in the bottom strip; their geometry matches the
  // painter exactly (slots start at x=130, 210 apart, 196 wide, y 760-790).
  for (let i = 0; i < ITEMS.length; i += 1) {
    const slotX = 130 + i * 210;
    if (x >= slotX && x <= slotX + 196 && y >= 760 && y <= 790) return i;
  }
  return -1;
}

export function constellationPoints(state) {
  return CONSTELLATION.map((p) => ({ x: p.x, y: p.y }));
}
