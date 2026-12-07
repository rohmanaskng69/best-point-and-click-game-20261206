// The painted room: every visible thing, drawn with layered shapes and
// gradients on the canvas. Nothing here is an image file — the whole scene
// is code, so the screenshots are renders of the game's own art.

// A rounded rectangle path (older canvas builds lack ctx.roundRect).
function roundRectPath(ctx, x, y, w, h, r) {
  var radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.arcTo(x + w, y, x + w, y + radius, radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.arcTo(x + w, y + h, x + w - radius, y + h, radius);
  ctx.lineTo(x + radius, y + h);
  ctx.arcTo(x, y + h, x, y + h - radius, radius);
  ctx.lineTo(x, y + radius);
  ctx.arcTo(x, y, x + radius, y, radius);
  ctx.closePath();
}

// A vertical gradient helper.
function verticalGradient(ctx, x, y, h, stops) {
  var g = ctx.createLinearGradient(x, y, x, y + h);
  for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
  return g;
}

// --- the room itself ---

function drawWallAndFloor(ctx) {
  // Plaster wall, warm and dark at the edges.
  ctx.fillStyle = verticalGradient(ctx, 0, 0, SCENE.height, [
    [0, PALETTE.wallLight],
    [0.7, PALETTE.wall],
    [1, PALETTE.wallDark],
  ]);
  ctx.fillRect(0, 0, FIELD.width, SCENE.height);
  // A dado rail and a darker wainscot along the bottom of the wall.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(0, 468, FIELD.width, 8);
  ctx.fillStyle = PALETTE.wallDark;
  ctx.fillRect(0, 476, FIELD.width, SCENE.height - 476);
  // Wooden floorboards.
  ctx.fillStyle = PALETTE.floor;
  ctx.fillRect(0, SCENE.height - 8, FIELD.width, 8);
}

function drawRug(ctx) {
  var r = LAYOUT.rug;
  ctx.fillStyle = PALETTE.rug;
  roundRectPath(ctx, r.x, r.y, r.width, r.height, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.rugGold;
  ctx.lineWidth = 3;
  roundRectPath(ctx, r.x + 8, r.y + 6, r.width - 16, r.height - 12, 7);
  ctx.stroke();
  // A woven diamond pattern down the middle.
  ctx.fillStyle = PALETTE.rugGold;
  for (var i = 0; i < 9; i++) {
    var cx = r.x + 40 + i * 62;
    var cy = r.y + r.height / 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 14);
    ctx.lineTo(cx + 12, cy);
    ctx.lineTo(cx, cy + 14);
    ctx.lineTo(cx - 12, cy);
    ctx.closePath();
    ctx.fill();
  }
}

// --- the window and the dusk outside ---

function drawWindow(ctx, state, rand) {
  var w = LAYOUT.window;
  // Stone frame.
  ctx.fillStyle = '#6b5a48';
  roundRectPath(ctx, w.x - 8, w.y - 8, w.width + 16, w.height + 16, 40);
  ctx.fill();
  ctx.save();
  // Clip to the arched opening.
  ctx.beginPath();
  ctx.moveTo(w.x, w.y + w.height);
  ctx.lineTo(w.x, w.y + w.arch);
  ctx.arc(w.x + w.width / 2, w.y + w.arch, w.width / 2, Math.PI, 0);
  ctx.lineTo(w.x + w.width, w.y + w.height);
  ctx.closePath();
  ctx.clip();
  // Dusk sky: violet at the top, burning orange at the horizon.
  ctx.fillStyle = verticalGradient(ctx, w.x, w.y, w.height, [
    [0, PALETTE.skyTop],
    [0.55, PALETTE.skyMid],
    [1, PALETTE.skyLow],
  ]);
  ctx.fillRect(w.x, w.y, w.width, w.height);
  // Stars, high up.
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  var starRand = makeRandom(11);
  for (var i = 0; i < 22; i++) {
    var sx = w.x + starRand() * w.width;
    var sy = w.y + starRand() * w.height * 0.45;
    var sr = 0.6 + starRand() * 1.1;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }
  // Crescent moon.
  ctx.fillStyle = PALETTE.moon;
  ctx.beginPath();
  ctx.arc(w.x + 178, w.y + 62, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.skyTop;
  ctx.beginPath();
  ctx.arc(w.x + 190, w.y + 54, 24, 0, Math.PI * 2);
  ctx.fill();
  // Distant hills and the sea.
  ctx.fillStyle = PALETTE.hill;
  ctx.beginPath();
  ctx.moveTo(w.x, w.y + 250);
  ctx.quadraticCurveTo(w.x + 80, w.y + 205, w.x + 150, w.y + 248);
  ctx.quadraticCurveTo(w.x + 210, w.y + 280, w.x + w.width, w.y + 252);
  ctx.lineTo(w.x + w.width, w.y + w.height);
  ctx.lineTo(w.x, w.y + w.height);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.sea;
  ctx.fillRect(w.x, w.y + 268, w.width, w.height - 268);
  // The lighthouse on the point, and its sweeping beam.
  var lx = w.x + 196;
  var ly = w.y + 236;
  ctx.fillStyle = '#e8e0cc';
  ctx.fillRect(lx - 5, ly - 34, 10, 34);
  ctx.fillStyle = '#8a2e2e';
  ctx.fillRect(lx - 5, ly - 22, 10, 7);
  ctx.fillStyle = '#2b2118';
  ctx.fillRect(lx - 7, ly - 40, 14, 7);
  var beam = 0.35 + 0.15 * Math.sin(state.time * 1.4);
  ctx.fillStyle = 'rgba(255, 240, 180, ' + beam.toFixed(3) + ')';
  ctx.beginPath();
  ctx.moveTo(lx, ly - 36);
  ctx.lineTo(w.x, w.y + 118);
  ctx.lineTo(w.x, w.y + 168);
  ctx.closePath();
  ctx.fill();
  // Moonlight on the water.
  ctx.fillStyle = 'rgba(245, 233, 200, 0.35)';
  for (var k = 0; k < 5; k++) {
    ctx.fillRect(w.x + 150 + k * 4, w.y + 272 + k * 8, 44 - k * 7, 2);
  }
  ctx.restore();
  // Window bars: a cross and the arch's ribs.
  ctx.strokeStyle = '#4a3a28';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(w.x + w.width / 2, w.y);
  ctx.lineTo(w.x + w.width / 2, w.y + w.height);
  ctx.moveTo(w.x, w.y + w.height / 2);
  ctx.lineTo(w.x + w.width, w.y + w.height / 2);
  ctx.stroke();
  // A shaft of dusk light falling into the room.
  ctx.fillStyle = 'rgba(224, 138, 78, 0.10)';
  ctx.beginPath();
  ctx.moveTo(w.x + 20, w.y + w.height);
  ctx.lineTo(w.x + w.width - 20, w.y + w.height);
  ctx.lineTo(w.x + w.width + 90, SCENE.height);
  ctx.lineTo(w.x + 110, SCENE.height);
  ctx.closePath();
  ctx.fill();
}

// --- the bookshelf ---

function drawBookshelf(ctx, rand) {
  var s = LAYOUT.shelf;
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(s.x - 6, s.y - 6, s.width + 12, s.height + 12);
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(s.x, s.y, s.width, s.height);
  var spineColors = ['#8a2e2e', '#2e5a8a', '#2e7a4a', '#c9973f', '#7a4a8a', '#a8621f', '#3a6e6e', '#94405a'];
  var bookRand = makeRandom(23);
  for (var shelf = 0; shelf < 3; shelf++) {
    var sy = s.y + 12 + shelf * 60;
    var bx = s.x + 10;
    while (bx < s.x + s.width - 24) {
      var bw = 12 + bookRand() * 16;
      var bh = 40 + bookRand() * 8;
      ctx.fillStyle = spineColors[Math.floor(bookRand() * spineColors.length)];
      ctx.fillRect(bx, sy + 48 - bh, bw, bh);
      ctx.fillStyle = 'rgba(240, 223, 184, 0.75)';
      ctx.fillRect(bx + 2, sy + 48 - bh + 6, bw - 4, 3);
      bx += bw + 2;
    }
    ctx.fillStyle = PALETTE.woodDark;
    ctx.fillRect(s.x, sy + 48, s.width, 6);
  }
  // A small brass telescope leaning on the top shelf.
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(s.x + 210, s.y + 8);
  ctx.lineTo(s.x + 252, s.y + 34);
  ctx.stroke();
}

// --- the painting (swings aside when the key is found) ---

function drawPainting(ctx, state) {
  var p = LAYOUT.painting;
  var open = state.hasKey;
  // Gold frame.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(p.x - p.frame, p.y - p.frame, p.width + p.frame * 2, p.height + p.frame * 2);
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(p.x - p.frame + 3, p.y - p.frame + 3, p.width + p.frame * 2 - 6, p.height + p.frame * 2 - 6);
  if (!open) {
    // The painting itself: a lighthouse on a cliff at dusk.
    ctx.save();
    ctx.beginPath();
    ctx.rect(p.x, p.y, p.width, p.height);
    ctx.clip();
    ctx.fillStyle = verticalGradient(ctx, p.x, p.y, p.height, [
      [0, '#3a2b5c'],
      [0.6, '#c96a4a'],
      [1, '#e08a4e'],
    ]);
    ctx.fillRect(p.x, p.y, p.width, p.height);
    ctx.fillStyle = PALETTE.moon;
    ctx.beginPath();
    ctx.arc(p.x + 150, p.y + 30, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2b2118';
    ctx.beginPath();
    ctx.moveTo(p.x, p.y + p.height);
    ctx.lineTo(p.x + 60, p.y + 70);
    ctx.lineTo(p.x + 120, p.y + p.height);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#e8e0cc';
    ctx.fillRect(p.x + 82, p.y + 34, 12, 44);
    ctx.fillStyle = '#8a2e2e';
    ctx.fillRect(p.x + 82, p.y + 48, 12, 8);
    ctx.fillStyle = 'rgba(255, 240, 180, 0.5)';
    ctx.beginPath();
    ctx.moveTo(p.x + 88, p.y + 36);
    ctx.lineTo(p.x + 190, p.y + 14);
    ctx.lineTo(p.x + 190, p.y + 40);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#2e3a5c';
    ctx.fillRect(p.x, p.y + 108, p.width, p.height - 108);
    ctx.restore();
  } else {
    // Swung aside: the warm hollow behind it, and the key's hook.
    ctx.fillStyle = '#241610';
    ctx.fillRect(p.x, p.y, p.width, p.height);
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(p.x + p.width / 2, p.y + 52, 16, 0, Math.PI * 2);
    ctx.stroke();
    // The painting itself, hanging ajar to the right.
    ctx.save();
    ctx.translate(p.x + p.width, p.y);
    ctx.rotate(0.35);
    ctx.fillStyle = PALETTE.brassDark;
    ctx.fillRect(-4, -4, 60, p.height + 8);
    ctx.fillStyle = '#3a2b5c';
    ctx.fillRect(0, 0, 52, p.height);
    ctx.restore();
  }
}

// --- the desk, the drawer and the lantern ---

function drawDesk(ctx, state) {
  var d = LAYOUT.desk;
  // Legs and body.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(d.x + 8, d.y + d.top, 18, d.height - d.top);
  ctx.fillRect(d.x + d.width - 26, d.y + d.top, 18, d.height - d.top);
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(d.x, d.y + d.top, d.width, d.height - d.top);
  // Wood grain on the body.
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.18)';
  ctx.lineWidth = 2;
  for (var i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(d.x + 10, d.y + d.top + 24 + i * 32);
    ctx.lineTo(d.x + d.width - 10, d.y + d.top + 24 + i * 32);
    ctx.stroke();
  }
  // The drawer front, with its keyhole.
  var drawer = { x: 900, y: 452, width: 150, height: 78 };
  ctx.fillStyle = PALETTE.woodLight;
  ctx.fillRect(drawer.x, drawer.y, drawer.width, drawer.height);
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 3;
  ctx.strokeRect(drawer.x + 4, drawer.y + 4, drawer.width - 8, drawer.height - 8);
  if (!state.drawerOpen) {
    // Keyhole.
    ctx.fillStyle = '#1a120c';
    ctx.beginPath();
    ctx.arc(drawer.x + drawer.width / 2, drawer.y + 30, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(drawer.x + drawer.width / 2 - 3, drawer.y + 32, 6, 14);
    // Brass handle.
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(drawer.x + drawer.width / 2, drawer.y + 58, 12, 0, Math.PI);
    ctx.stroke();
  } else {
    // Open drawer: the dark inside, and the matches' box left behind.
    ctx.fillStyle = '#1a120c';
    ctx.fillRect(drawer.x + 8, drawer.y + 8, drawer.width - 16, drawer.height - 16);
    ctx.fillStyle = '#c94a3a';
    ctx.fillRect(drawer.x + 22, drawer.y + 26, 46, 24);
    ctx.fillStyle = PALETTE.parchment;
    ctx.fillRect(drawer.x + 26, drawer.y + 30, 38, 8);
    ctx.fillStyle = PALETTE.woodLight;
    ctx.fillRect(drawer.x, drawer.y + drawer.height - 6, drawer.width, 6);
  }
  // The desktop.
  ctx.fillStyle = verticalGradient(ctx, d.x - 10, d.y, d.top, [
    [0, PALETTE.woodLight],
    [1, PALETTE.wood],
  ]);
  roundRectPath(ctx, d.x - 10, d.y, d.width + 20, d.top, 6);
  ctx.fill();
  // A stack of books and an ink pot on the desk.
  ctx.fillStyle = '#2e5a8a';
  ctx.fillRect(d.x + 30, d.y - 34, 84, 16);
  ctx.fillStyle = '#8a2e2e';
  ctx.fillRect(d.x + 36, d.y - 50, 72, 16);
  ctx.fillStyle = '#2e7a4a';
  ctx.fillRect(d.x + 42, d.y - 64, 60, 14);
  ctx.fillStyle = '#1a120c';
  ctx.beginPath();
  ctx.ellipse(d.x + 170, d.y - 8, 12, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8e0cc';
  ctx.fillRect(d.x + 168, d.y - 12, 4, 3);
  // A quill in the ink pot: a pale feather, angled up from the pot.
  ctx.save();
  ctx.translate(d.x + 196, d.y - 30);
  ctx.rotate(0.5);
  ctx.fillStyle = '#f0dfb8';
  ctx.beginPath();
  ctx.ellipse(0, 0, 7, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a6a4a';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, -20);
  ctx.lineTo(0, 20);
  ctx.stroke();
  ctx.restore();
}

function drawLantern(ctx, state, time) {
  var l = LAYOUT.lantern;
  var lit = state.lanternLit;
  var cx = l.x + l.width / 2;
  // Warm glow behind it when lit.
  if (lit) {
    var flicker = 0.85 + 0.15 * Math.sin(time * 5.1) * Math.sin(time * 2.3);
    var glow = ctx.createRadialGradient(cx, l.y + 52, 8, cx, l.y + 52, 210 * flicker);
    glow.addColorStop(0, 'rgba(255, 179, 71, 0.55)');
    glow.addColorStop(0.5, 'rgba(255, 179, 71, 0.18)');
    glow.addColorStop(1, 'rgba(255, 179, 71, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(l.x - 190, l.y - 160, 460, 380);
  }
  // Brass frame: base, cap, handle, corner posts.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(l.x + 4, l.y + l.height - 12, l.width - 8, 12);
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(l.x + 8, l.y + l.height - 16, l.width - 16, 6);
  ctx.fillStyle = PALETTE.brassDark;
  ctx.beginPath();
  ctx.moveTo(l.x + l.width / 2 - 14, l.y + 8);
  ctx.lineTo(l.x + l.width / 2 + 14, l.y + 8);
  ctx.lineTo(l.x + l.width / 2 + 8, l.y - 6);
  ctx.lineTo(l.x + l.width / 2 - 8, l.y - 6);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, l.y - 6, 14, Math.PI, 0);
  ctx.stroke();
  // Glass panes.
  ctx.fillStyle = lit ? 'rgba(255, 220, 130, 0.85)' : 'rgba(180, 200, 220, 0.28)';
  ctx.fillRect(l.x + 10, l.y + 12, l.width - 20, l.height - 28);
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 3;
  ctx.strokeRect(l.x + 10, l.y + 12, l.width - 20, l.height - 28);
  ctx.beginPath();
  ctx.moveTo(cx, l.y + 12);
  ctx.lineTo(cx, l.y + l.height - 16);
  ctx.moveTo(l.x + 10, l.y + l.height / 2);
  ctx.lineTo(l.x + l.width - 10, l.y + l.height / 2);
  ctx.stroke();
  if (lit) {
    // The flame, a teardrop that flickers with time.
    var fl = 1 + 0.12 * Math.sin(time * 7.3) + 0.06 * Math.sin(time * 3.1);
    var fx = cx;
    var fy = l.y + l.height - 30;
    ctx.fillStyle = PALETTE.flame;
    ctx.beginPath();
    ctx.moveTo(fx, fy - 30 * fl);
    ctx.quadraticCurveTo(fx + 13, fy - 12, fx + 7, fy);
    ctx.quadraticCurveTo(fx, fy + 5, fx - 7, fy);
    ctx.quadraticCurveTo(fx - 13, fy - 12, fx, fy - 30 * fl);
    ctx.fill();
    ctx.fillStyle = PALETTE.flameCore;
    ctx.beginPath();
    ctx.moveTo(fx, fy - 18 * fl);
    ctx.quadraticCurveTo(fx + 7, fy - 6, fx + 4, fy);
    ctx.quadraticCurveTo(fx, fy + 3, fx - 4, fy);
    ctx.quadraticCurveTo(fx - 7, fy - 6, fx, fy - 18 * fl);
    ctx.fill();
    // A gentle pulse ring on the desk when lit.
    ctx.fillStyle = 'rgba(255, 179, 71, 0.12)';
    ctx.beginPath();
    ctx.ellipse(cx, l.y + l.height - 4, 60, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // A soft highlight on the glass when unlit.
  if (!lit) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.beginPath();
    ctx.moveTo(l.x + 18, l.y + 16);
    ctx.lineTo(l.x + 34, l.y + 16);
    ctx.lineTo(l.x + 22, l.y + l.height - 22);
    ctx.lineTo(l.x + 14, l.y + l.height - 22);
    ctx.closePath();
    ctx.fill();
  }
}

// --- the wall candle ---

function drawCandle(ctx, time) {
  var c = LAYOUT.candle;
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(c.x - 4, c.y + 34, c.width + 8, 8);
  ctx.fillStyle = '#f0dfb8';
  ctx.fillRect(c.x, c.y, c.width, 34);
  ctx.fillStyle = '#d9c08a';
  ctx.fillRect(c.x, c.y, 6, 34);
  var fl = 1 + 0.1 * Math.sin(time * 6.1);
  ctx.fillStyle = PALETTE.flame;
  ctx.beginPath();
  ctx.moveTo(c.x + c.width / 2, c.y - 14 * fl);
  ctx.quadraticCurveTo(c.x + c.width / 2 + 6, c.y - 4, c.x + c.width / 2, c.y);
  ctx.quadraticCurveTo(c.x + c.width / 2 - 6, c.y - 4, c.x + c.width / 2, c.y - 14 * fl);
  ctx.fill();
  var glow = ctx.createRadialGradient(c.x + c.width / 2, c.y, 2, c.x + c.width / 2, c.y, 90);
  glow.addColorStop(0, 'rgba(255, 179, 71, 0.30)');
  glow.addColorStop(1, 'rgba(255, 179, 71, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(c.x - 90, c.y - 90, 200, 180);
}

// --- Mira and Ember ---

function drawMira(ctx, state) {
  var m = LAYOUT.mira;
  var cx = m.x + m.width / 2;
  // Long dress, bell-shaped, with a shawl.
  ctx.fillStyle = PALETTE.miraDress;
  ctx.beginPath();
  ctx.moveTo(cx - 16, m.y + 96);
  ctx.quadraticCurveTo(cx - 52, m.y + 210, cx - 58, m.y + m.height);
  ctx.lineTo(cx + 58, m.y + m.height);
  ctx.quadraticCurveTo(cx + 52, m.y + 210, cx + 16, m.y + 96);
  ctx.closePath();
  ctx.fill();
  // Dress folds.
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.25)';
  ctx.lineWidth = 3;
  for (var i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(cx + i * 14, m.y + 130);
    ctx.quadraticCurveTo(cx + i * 20, m.y + 230, cx + i * 26, m.y + m.height - 6);
    ctx.stroke();
  }
  // Shawl over the shoulders.
  ctx.fillStyle = PALETTE.miraShawl;
  ctx.beginPath();
  ctx.moveTo(cx - 34, m.y + 92);
  ctx.quadraticCurveTo(cx, m.y + 62, cx + 34, m.y + 92);
  ctx.quadraticCurveTo(cx + 44, m.y + 150, cx + 26, m.y + 168);
  ctx.quadraticCurveTo(cx, m.y + 150, cx - 26, m.y + 168);
  ctx.quadraticCurveTo(cx - 44, m.y + 150, cx - 34, m.y + 92);
  ctx.closePath();
  ctx.fill();
  // Arms: one resting, one reaching toward the desk.
  ctx.strokeStyle = PALETTE.miraDress;
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 26, m.y + 110);
  ctx.quadraticCurveTo(cx - 44, m.y + 170, cx - 34, m.y + 216);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx + 26, m.y + 110);
  ctx.quadraticCurveTo(cx + 58, m.y + 150, cx + 86, m.y + 158);
  ctx.stroke();
  // Head, hair in a bun, and a face in profile. The face is open to the
  // right (toward the desk); the hair sweeps back from it.
  ctx.fillStyle = PALETTE.miraSkin;
  ctx.beginPath();
  ctx.arc(cx, m.y + 44, 27, 0, Math.PI * 2);
  ctx.fill();
  // Hair: a cap over the back of the head, not a bowl over the face.
  ctx.fillStyle = PALETTE.miraHair;
  ctx.beginPath();
  ctx.moveTo(cx - 24, m.y + 40);
  ctx.quadraticCurveTo(cx - 28, m.y + 12, cx - 2, m.y + 14);
  ctx.quadraticCurveTo(cx + 22, m.y + 16, cx + 24, m.y + 34);
  ctx.quadraticCurveTo(cx + 16, m.y + 24, cx + 6, m.y + 26);
  ctx.quadraticCurveTo(cx - 8, m.y + 24, cx - 14, m.y + 32);
  ctx.quadraticCurveTo(cx - 20, m.y + 38, cx - 24, m.y + 40);
  ctx.closePath();
  ctx.fill();
  // Bun, high on the back of the head.
  ctx.beginPath();
  ctx.arc(cx - 10, m.y + 10, 13, 0, Math.PI * 2);
  ctx.fill();
  // A small brass hairpin.
  ctx.strokeStyle = PALETTE.brassLight;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx - 12, m.y + 22);
  ctx.lineTo(cx + 8, m.y + 16);
  ctx.stroke();
  // Eyes and a thoughtful mouth.
  ctx.fillStyle = '#2b2118';
  ctx.beginPath();
  ctx.arc(cx + 12, m.y + 42, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a4a3a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx + 10, m.y + 58);
  ctx.quadraticCurveTo(cx + 16, m.y + 61, cx + 22, m.y + 58);
  ctx.stroke();
  // A soft shadow under her feet.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.30)';
  ctx.beginPath();
  ctx.ellipse(cx, m.y + m.height + 2, 62, 8, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawCat(ctx, state, time) {
  var c = LAYOUT.cat;
  var cx = c.x + c.width / 2;
  var cy = c.y + c.height - 14;
  // Cushion.
  ctx.fillStyle = '#5a3a6e';
  roundRectPath(ctx, c.x - 8, c.y + c.height - 22, c.width + 16, 26, 12);
  ctx.fill();
  ctx.fillStyle = '#7a4a8a';
  roundRectPath(ctx, c.x - 2, c.y + c.height - 18, c.width + 4, 18, 9);
  ctx.fill();
  // Curled body: a big warm ellipse.
  ctx.fillStyle = PALETTE.catFur;
  ctx.beginPath();
  ctx.ellipse(cx, cy, 52, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  // Tabby stripes on the back.
  ctx.strokeStyle = PALETTE.catDark;
  ctx.lineWidth = 4;
  for (var i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(cx + i * 18 - 6, cy - 20);
    ctx.quadraticCurveTo(cx + i * 18, cy - 8, cx + i * 18 + 6, cy - 18);
    ctx.stroke();
  }
  // Head, tucked against the body, ears up.
  ctx.fillStyle = PALETTE.catFur;
  ctx.beginPath();
  ctx.arc(cx + 44, cy - 12, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx + 32, cy - 24);
  ctx.lineTo(cx + 34, cy - 38);
  ctx.lineTo(cx + 44, cy - 28);
  ctx.closePath();
  ctx.moveTo(cx + 48, cy - 28);
  ctx.lineTo(cx + 56, cy - 38);
  ctx.lineTo(cx + 58, cy - 24);
  ctx.closePath();
  ctx.fill();
  // Closed eyes (asleep) and a pink nose.
  ctx.strokeStyle = '#2b2118';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx + 40, cy - 14, 4, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  ctx.fillStyle = '#c96a7a';
  ctx.beginPath();
  ctx.moveTo(cx + 56, cy - 8);
  ctx.lineTo(cx + 62, cy - 8);
  ctx.lineTo(cx + 59, cy - 4);
  ctx.closePath();
  ctx.fill();
  // Tail curled around the body, tip twitching slowly.
  var twitch = Math.sin(time * 1.8) * 3;
  ctx.strokeStyle = PALETTE.catFur;
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 48, cy + 6);
  ctx.quadraticCurveTo(cx - 66, cy + 14, cx - 52, cy + 20 + twitch);
  ctx.stroke();
  // A faint "Z" when she sleeps, and a purr mark when the lantern is lit.
  if (!state.lanternLit) {
    ctx.fillStyle = 'rgba(245, 234, 208, 0.8)';
    ctx.font = 'bold 16px ' + UI_FONT;
    ctx.textAlign = 'left';
    ctx.fillText('z', cx + 58, cy - 44);
    ctx.font = 'bold 12px ' + UI_FONT;
    ctx.fillText('z', cx + 68, cy - 56);
  } else {
    ctx.fillStyle = 'rgba(255, 179, 71, 0.9)';
    ctx.font = 'bold 18px ' + UI_FONT;
    ctx.fillText('♪', cx + 58, cy - 44);
  }
}

// --- dust motes and the lantern-lit warmth ---

// Fixed mote positions for a seed, so the scene repeats exactly.
function buildMotes(seed) {
  var rand = makeRandom(seed);
  var motes = [];
  for (var i = 0; i < MOTES; i++) {
    motes.push({
      x: 90 + rand() * 900,
      y: 60 + rand() * 480,
      r: 1 + rand() * 2.2,
      phase: rand() * Math.PI * 2,
      speed: 0.1 + rand() * 0.25,
    });
  }
  return motes;
}

function drawMotes(ctx, motes, time) {
  ctx.fillStyle = 'rgba(240, 223, 184, 0.5)';
  for (var i = 0; i < motes.length; i++) {
    var m = motes[i];
    var drift = Math.sin(time * m.speed + m.phase) * 6;
    ctx.beginPath();
    ctx.arc(m.x + drift, m.y + Math.sin(time * m.speed * 0.7 + m.phase) * 4, m.r, 0, Math.PI * 2);
    ctx.fill();
  }
}

// The whole room's warmth when the lantern is lit: a golden wash.
function drawLanternWarmth(ctx, state, time) {
  if (!state.lanternLit) return;
  var cx = LAYOUT.lantern.x + LAYOUT.lantern.width / 2;
  var cy = LAYOUT.lantern.y + 52;
  var flicker = 0.9 + 0.1 * Math.sin(time * 4.7);
  var wash = ctx.createRadialGradient(cx, cy, 40, cx, cy, 760 * flicker);
  wash.addColorStop(0, 'rgba(255, 190, 90, 0.20)');
  wash.addColorStop(0.6, 'rgba(255, 170, 70, 0.08)');
  wash.addColorStop(1, 'rgba(255, 170, 70, 0)');
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, FIELD.width, SCENE.height);
}
