// The Star Cartographer — input: mouse clicks and keyboard, both answering
// at once. Clicking a hotspot uses the carried item on it; the keys do the
// same without the mouse, so the whole game plays either way.
import { HOTSPOTS, ITEMS, VIEW } from './config.js';
import { hotspotAt, inspectHotspot, itemAt, resetState, useHotspot } from './state.js';

/** Convert a pointer event to canvas coordinates (the canvas is 1280x800 inside). */
function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW.width,
    y: ((event.clientY - rect.top) / rect.height) * VIEW.height,
  };
}

function inside(point, box) {
  return point.x >= box.x && point.x <= box.x + box.w && point.y >= box.y && point.y <= box.y + box.h;
}

/**
 * Wire the canvas and the keyboard to `state`. `sound` is the audio module's
 * play function (click, chime or rumble) and `onChange` runs after any
 * state change so the frame can redraw.
 */
export function attachInput(canvas, state, sound, onChange) {
  canvas.addEventListener('click', (event) => {
    const point = canvasPoint(canvas, event);
    // The win screen's play-again button takes the click first.
    if (state.won && state.winButton && inside(point, state.winButton)) {
      sound('click');
      resetState(state);
      onChange();
      return;
    }
    // An inventory slot selects the object to carry.
    const itemIndex = itemAt(point.x, point.y);
    if (itemIndex >= 0) {
      state.selectedItem = ITEMS[itemIndex].id;
      state.dialogue = `Selene takes up the ${ITEMS[itemIndex].label.toLowerCase()}.`;
      sound('click');
      onChange();
      return;
    }
    // A hotspot uses the carried object on it.
    const hotspotIndex = hotspotAt(state, point.x, point.y);
    if (hotspotIndex >= 0) {
      state.focusedHotspot = hotspotIndex;
      const changed = useHotspot(state, HOTSPOTS[hotspotIndex].id);
      sound(changed ? (state.won ? 'rumble' : 'chime') : 'click');
      onChange();
      return;
    }
    // Clicking empty sky only makes Selene look up.
    inspectHotspot(state, HOTSPOTS[state.focusedHotspot].id);
    onChange();
  });

  canvas.addEventListener('mousemove', (event) => {
    const point = canvasPoint(canvas, event);
    const index = hotspotAt(state, point.x, point.y);
    state.hoverHotspot = index;
    const overButton = state.won && state.winButton && inside(point, state.winButton);
    canvas.style.cursor = index >= 0 || itemAt(point.x, point.y) >= 0 || overButton ? 'pointer' : 'default';
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') {
      event.preventDefault();
      state.focusedHotspot = (state.focusedHotspot + 1) % HOTSPOTS.length;
      inspectHotspot(state, HOTSPOTS[state.focusedHotspot].id);
      sound('click');
      onChange();
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (state.won) {
        sound('click');
        resetState(state);
        onChange();
        return;
      }
      const changed = useHotspot(state, HOTSPOTS[state.focusedHotspot].id);
      sound(changed ? (state.won ? 'rumble' : 'chime') : 'click');
      onChange();
      return;
    }
    const digit = ['1', '2', '3'].indexOf(event.key);
    if (digit >= 0) {
      state.focusedHotspot = digit;
      inspectHotspot(state, HOTSPOTS[digit].id);
      sound('click');
      onChange();
    }
  });
}
