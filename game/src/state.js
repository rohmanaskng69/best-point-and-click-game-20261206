// The game's state and its one puzzle: find the key, open the drawer, take
// the matches, light the lantern. Each step changes what Mira says, what the
// inventory holds and what the room looks like, and Ember the cat remembers
// how far the player has got.

// The flags that track the story. All start false.
function freshState() {
  return {
    hasKey: false,
    drawerOpen: false,
    hasMatches: false,
    lanternLit: false,
    // What Mira is saying right now.
    line: LINES.start,
    // Which hotspot the cursor is over (null when none); set by input.
    hover: null,
    // The cat's mood line, shown when the player pets her.
    catLine: LINES.catStart,
    // Seconds since the scene began (drives the flame's flicker).
    time: 0,
    // Whether the ending banner has been shown.
    won: false,
  };
}

// The inventory: two slots. An empty slot is null; a full one names an item.
function inventoryOf(state) {
  var slots = [null, null];
  if (state.hasKey) slots[0] = { id: 'key', name: 'Brass key' };
  if (state.hasMatches) slots[1] = { id: 'matches', name: 'Matches' };
  return slots;
}

// Which hotspot, if any, holds the point (x, y) in field coordinates.
function hotspotAt(x, y) {
  for (var i = 0; i < HOTSPOTS.length; i++) {
    var h = HOTSPOTS[i];
    if (x >= h.x && x <= h.x + h.width && y >= h.y && y <= h.y + h.height) return h;
  }
  return null;
}

// The cat's line follows the story: she remembers what the player has done.
function catLineFor(state) {
  if (state.lanternLit) return LINES.catLit;
  if (state.hasKey) return LINES.catKey;
  return LINES.catStart;
}

// What happens when the player clicks a hotspot. Returns true when the
// click did something (so the game can play a small response).
function clickHotspot(state, id) {
  if (id === 'painting') {
    if (!state.hasKey) {
      state.hasKey = true;
      state.line = LINES.foundKey;
      state.catLine = catLineFor(state);
      return true;
    }
    state.line = 'The painting hides nothing more. The key was the secret.';
    return true;
  }
  if (id === 'drawer') {
    if (!state.hasKey) {
      state.line = LINES.noKey;
      return true;
    }
    if (!state.drawerOpen) {
      state.drawerOpen = true;
      state.hasMatches = true;
      state.line = LINES.foundMatches;
      state.catLine = catLineFor(state);
      return true;
    }
    state.line = 'The drawer is open. The matches are in my satchel.';
    return true;
  }
  if (id === 'lantern') {
    if (state.lanternLit) {
      state.line = LINES.lit;
      return true;
    }
    if (!state.hasMatches) {
      state.line = LINES.noMatches;
      return true;
    }
    state.lanternLit = true;
    state.won = true;
    state.line = LINES.lit;
    state.catLine = catLineFor(state);
    return true;
  }
  if (id === 'cat') {
    state.line = state.catLine;
    return true;
  }
  return false;
}

// A short hint for the current goal, shown under the dialogue line.
function goalHint(state) {
  if (state.lanternLit) return 'The lantern is lit — the room is safe tonight.';
  if (state.hasMatches) return 'Light the brass lantern on the desk.';
  if (state.hasKey) return 'Unlock the desk drawer with the brass key.';
  return 'Find the key. Something in this room is hiding it.';
}
