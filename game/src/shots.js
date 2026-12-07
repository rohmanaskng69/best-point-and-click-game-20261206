// Screenshot staging: each shot name is a moment in the story, reached by
// playing the same clicks a player would make. The scene is then painted
// twice and window.__shotReady is set, so a screenshot tool knows the frame
// is settled.

// The moments the screenshots show, in story order.
var SHOTS = {
  start: 'The study at dusk: lantern cold, drawer locked, painting straight.',
  key: 'The key found behind the painting; the satchel holds a brass key.',
  drawer: 'The drawer open, matches in hand; the lantern still unlit.',
  lit: 'The lantern lit — the room glows warm, and the night is welcome.',
};

// Brings a fresh state to the named moment. Unknown names leave the start.
function stageShot(state, name) {
  if (name === 'key' || name === 'drawer' || name === 'lit') {
    clickHotspot(state, 'painting');
  }
  if (name === 'drawer' || name === 'lit') {
    clickHotspot(state, 'drawer');
  }
  if (name === 'lit') {
    clickHotspot(state, 'lantern');
  }
  return state;
}

// The shot names, in the order they appear in shots.json.
function shotNames() {
  return ['start', 'key', 'drawer', 'lit'];
}
