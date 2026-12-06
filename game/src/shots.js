// The Star Cartographer — the screenshot scenes behind ?shot=start|play|end.
// Each scene sets the real game state directly (the same flags a player
// would earn by clicking), so the frame is exactly what play looks like,
// and the same seed always paints the same sky.
import { DIALOGUE } from './config.js';

/** The fixed clock time each staged scene renders at, so twinkles freeze. */
export const SHOT_TIME = 1.6;

/**
 * Set `state` to the named scene (start, play or end; any other name is
 * start) and return the scene's name for the status line.
 */
export function stageShot(name, state) {
  if (name === 'play') {
    // Mid-puzzle: the lens has sharpened the stars, the Fox shines, and
    // Selene carries the compass toward the chart.
    state.lensUsed = true;
    state.selectedItem = 'compass';
    state.focusedHotspot = 1;
    state.dialogue = DIALOGUE.lensUsed;
    state.time = SHOT_TIME;
    return 'play';
  }
  if (name === 'end') {
    // Solved: the chart is mapped, the orrery turns, the win screen shows.
    state.lensUsed = true;
    state.chartMapped = true;
    state.won = true;
    state.selectedItem = 'compass';
    state.focusedHotspot = 2;
    state.dialogue = DIALOGUE.win;
    state.time = SHOT_TIME;
    return 'end';
  }
  // Start: the opening frame — painted scene, Selene, three hotspots,
  // Selene's first line, and both inventory objects in hand.
  state.selectedItem = 'lens';
  state.focusedHotspot = 0;
  state.dialogue = DIALOGUE.intro;
  state.time = SHOT_TIME;
  return 'start';
}
