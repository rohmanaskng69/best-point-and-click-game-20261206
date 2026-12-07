// Every tuning number, colour and layout rect in one place.
// The scene is a fixed 1280x720 logical area; the renderer scales it to the
// window, so no rule below depends on the screen size. Classic script: this
// file is loaded first and its top-level names are shared by the files after it.

// The playfield the whole scene is drawn in.
var FIELD = { width: 1280, height: 720 };

// The scene (the painted room) occupies the top of the field; the dialogue
// box and the inventory strip sit below it, so they stay readable when the
// screenshot is shrunk.
var SCENE = { height: 600 };
var DIALOGUE = { x: 48, y: 610, width: 1184, height: 62 };
var INVENTORY = { x: 48, y: 680, width: 1184, height: 32 };

// The room's layout, in field coordinates.
var LAYOUT = {
  // Tall arched window on the left wall, looking out on the dusk.
  window: { x: 80, y: 48, width: 250, height: 320, arch: 70 },
  // Bookshelf under the window.
  shelf: { x: 60, y: 392, width: 300, height: 196 },
  // The lighthouse painting, above the desk.
  painting: { x: 520, y: 72, width: 200, height: 140, frame: 10 },
  // The wooden desk on the right, with one locked drawer.
  desk: { x: 780, y: 400, width: 440, height: 190, top: 26 },
  // The brass lantern standing on the desk.
  lantern: { x: 985, y: 296, width: 86, height: 104 },
  // Mira, the lantern-keeper's apprentice, standing by the desk.
  mira: { x: 620, y: 268, width: 120, height: 320 },
  // Ember the cat, curled on a cushion on the rug.
  cat: { x: 430, y: 540, width: 130, height: 56 },
  // The rug under Mira and the cat.
  rug: { x: 340, y: 540, width: 620, height: 58 },
  // A wall candle on the left, the room's only other light.
  candle: { x: 400, y: 150, width: 26, height: 60 },
};

// Hotspots: what the player can click. Each has a label the cursor shows.
var HOTSPOTS = [
  { id: 'lantern', label: 'Brass lantern', x: 985, y: 296, width: 86, height: 104 },
  { id: 'drawer', label: 'Locked drawer', x: 900, y: 452, width: 150, height: 78 },
  { id: 'painting', label: 'Painting of the lighthouse', x: 520, y: 72, width: 200, height: 140 },
  { id: 'cat', label: 'Ember the cat', x: 430, y: 540, width: 130, height: 56 },
];

// The story's dialogue lines, in the order the player meets them.
var LINES = {
  start: "The lantern's cold. The drawer is locked — and the key is somewhere in this room.",
  noKey: 'Locked tight. The key must be here somewhere.',
  foundKey: 'Behind the painting — a brass key! It fits the drawer, I bet.',
  noMatches: 'Too cold to light by hand. I need matches.',
  foundMatches: 'The drawer opens! Matches, safe and dry.',
  lit: 'The lantern burns bright. Night can come now.',
  catStart: 'Ember purrs. She remembers the dark too.',
  catKey: 'Ember watches the key. She knows what it opens.',
  catLit: 'Ember curls closer to the light. We did it.',
};

// Palette: warm lamplight against cool dusk.
var PALETTE = {
  wall: '#4a3428',
  wallDark: '#3a281e',
  wallLight: '#5d4433',
  floor: '#2e2018',
  floorLight: '#3d2c20',
  skyTop: '#2b2350',
  skyMid: '#7a4a7a',
  skyLow: '#e08a4e',
  moon: '#f5e9c8',
  hill: '#3a2b4d',
  sea: '#2e3a5c',
  wood: '#6b4423',
  woodDark: '#4e3018',
  woodLight: '#8a5a30',
  brass: '#c9973f',
  brassLight: '#f2c94c',
  brassDark: '#8a6a24',
  parchment: '#f0dfb8',
  parchmentDark: '#d9c08a',
  ink: '#2b2118',
  text: '#f5ead0',
  muted: '#c9b896',
  rug: '#7a2e2e',
  rugGold: '#c9973f',
  miraDress: '#5a6e8a',
  miraShawl: '#c96a4a',
  miraSkin: '#e8b98a',
  miraHair: '#3a2418',
  catFur: '#d98a3a',
  catDark: '#a8621f',
  flame: '#ffb347',
  flameCore: '#fff3b0',
  glow: 'rgba(255, 179, 71, 0.35)',
};

var FONT = 'Georgia, "Times New Roman", serif';
var UI_FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

// Dust motes drifting in the window light (seeded, so screenshots repeat).
var MOTES = 26;

// Seconds the lantern flame flickers over (a loop); seeded too.
var FLICKER_PERIOD = 2.4;
