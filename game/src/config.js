// The Star Cartographer — shared constants for the whole game.
// One place owns every number the painter, the puzzle and the input
// layer agree on, so a hotspot's drawn ring and its click area never drift.
export const VIEW = { width: 1280, height: 800 };

export const SCENE = {
  floorY: 688,
  horizonY: 560,
  dialogueY: 692,
  dialogueH: 56,
  inventoryY: 754,
  inventoryH: 40,
};

// The three usable hotspots, in the order the 1/2/3 keys and Tab walk them.
export const HOTSPOTS = [
  {
    id: 'telescope',
    label: 'Telescope',
    key: '1',
    x: 540,
    y: 380,
    r: 95,
    icon: 'telescope',
  },
  {
    id: 'chart',
    label: 'Star Chart',
    key: '2',
    x: 1000,
    y: 636,
    r: 92,
    icon: 'chart',
  },
  {
    id: 'orrery',
    label: 'Orrery',
    key: '3',
    x: 1150,
    y: 440,
    r: 85,
    icon: 'orrery',
  },
];

// The two objects Selene carries from the very first frame.
export const ITEMS = [
  { id: 'lens', label: 'Star Lens', icon: 'lens' },
  { id: 'compass', label: 'Brass Compass', icon: 'compass' },
];

// The lost constellation Selene must map: seven stars in the sky,
// drawn faint and blurred until the star lens sharpens them.
export const CONSTELLATION = [
  { x: 700, y: 120 },
  { x: 780, y: 92 },
  { x: 862, y: 128 },
  { x: 928, y: 96 },
  { x: 1004, y: 140 },
  { x: 1064, y: 100 },
  { x: 1120, y: 150 },
];

export const DIALOGUE = {
  intro:
    'The comet passes tonight, and the Fox of the North is still lost from my charts. Help me map it before dawn.',
  telescopeBlurred:
    'The stars swim and blur through the glass. I need my star lens to sharpen them.',
  lensUsed:
    'There! The lens cuts the haze — the Fox of the North shines clear at last. Now map it on my star chart.',
  chartTooSoon:
    'I cannot map what I cannot see. First sharpen the stars through the telescope.',
  chartNoCompass:
    'The chart is ready, but my hand shakes. I need the brass compass to draw the lines true.',
  chartMapped:
    'The lines hold! The Fox is mapped — look, the orrery wakes and turns with the sky!',
  orrerySleeping:
    'The orrery sleeps, its gears still. It will turn only when the chart is complete.',
  orreryAwake:
    'Listen — the orrery hums the music of the spheres. The sky is mapped, and the comet may pass.',
  win: 'The Fox of the North is mapped! The comet sails past, and the sky is whole again.',
};

export const WIN_TITLE = 'The Constellation Is Mapped!';
export const WIN_SUB =
  'Selene charts the Fox of the North before the comet passes. The observatory sleeps under a whole sky.';
