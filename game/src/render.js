// The frame: the painted room, then the cursor's answer, the dialogue box,
// the inventory strip and, when the lantern is lit, the ending banner.

// The hover ring around a hotspot, with its label beside the cursor.
function drawHover(ctx, state, mouse) {
  var h = state.hover;
  if (!h) return;
  var pulse = 0.6 + 0.4 * Math.sin(state.time * 4);
  ctx.strokeStyle = 'rgba(242, 201, 76, ' + (0.55 + 0.35 * pulse).toFixed(3) + ')';
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);
  roundRectPath(ctx, h.x - 6, h.y - 6, h.width + 12, h.height + 12, 12);
  ctx.stroke();
  ctx.setLineDash([]);
  // Label tag that follows the cursor.
  if (mouse) {
    var label = h.label;
    ctx.font = '600 15px ' + UI_FONT;
    var tw = ctx.measureText(label).width;
    var lx = Math.min(Math.max(mouse.x + 16, 8), FIELD.width - tw - 28);
    var ly = Math.min(mouse.y + 18, SCENE.height - 30);
    ctx.fillStyle = 'rgba(26, 18, 12, 0.88)';
    roundRectPath(ctx, lx, ly, tw + 20, 26, 8);
    ctx.fill();
    ctx.fillStyle = PALETTE.brassLight;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, lx + 10, ly + 14);
  }
}

// Mira's portrait for the dialogue box: a small painted face.
function drawPortrait(ctx, x, y, size) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = '#7a4a7a';
  ctx.fillRect(x, y, size, size);
  ctx.fillStyle = PALETTE.miraSkin;
  ctx.beginPath();
  ctx.arc(x + size / 2, y + size / 2 + 4, size * 0.30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.miraHair;
  ctx.beginPath();
  ctx.arc(x + size / 2, y + size / 2 - 4, size * 0.32, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + size / 2 - 2, y + size / 2 - size * 0.34, size * 0.13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2b2118';
  ctx.beginPath();
  ctx.arc(x + size / 2 + 6, y + size / 2 + 2, 1.8, 0, Math.PI * 2);
  ctx.arc(x + size / 2 - 8, y + size / 2 + 2, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brassLight;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x + size / 2, y + size / 2, size / 2 - 2, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

// The dialogue box: parchment, Mira's portrait, her line and the goal hint.
function drawDialogue(ctx, state) {
  var d = DIALOGUE;
  ctx.fillStyle = 'rgba(26, 18, 12, 0.55)';
  roundRectPath(ctx, d.x + 3, d.y + 3, d.width, d.height, 10);
  ctx.fill();
  ctx.fillStyle = PALETTE.parchment;
  roundRectPath(ctx, d.x, d.y, d.width, d.height, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.parchmentDark;
  ctx.lineWidth = 2;
  roundRectPath(ctx, d.x + 4, d.y + 4, d.width - 8, d.height - 8, 7);
  ctx.stroke();
  drawPortrait(ctx, d.x + 10, d.y + 7, d.height - 14);
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = 'italic 600 17px ' + FONT;
  ctx.fillText('Mira', d.x + 66, d.y + 22);
  ctx.font = '17px ' + FONT;
  wrapText(ctx, state.line, d.x + 66, d.y + 44, d.width - 84, 20);
  ctx.fillStyle = '#8a6a4a';
  ctx.font = 'italic 13px ' + FONT;
  ctx.fillText('Goal: ' + goalHint(state), d.x + 66, d.y + d.height - 6);
}

// Wraps a line of text into the box, up to two lines.
function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  var words = text.split(' ');
  var lines = [''];
  for (var i = 0; i < words.length; i++) {
    var test = lines[lines.length - 1] ? lines[lines.length - 1] + ' ' + words[i] : words[i];
    if (ctx.measureText(test).width > maxWidth && lines[lines.length - 1]) {
      lines.push(words[i]);
    } else {
      lines[lines.length - 1] = test;
    }
  }
  ctx.fillText(lines[0], x, y);
  if (lines[1]) ctx.fillText(lines[1], x, y + lineHeight);
}

// One inventory slot: a drawn icon of the item, or an empty outline.
function drawItemIcon(ctx, item, x, y, size) {
  ctx.fillStyle = 'rgba(26, 18, 12, 0.6)';
  roundRectPath(ctx, x, y, size, size, 6);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 2;
  roundRectPath(ctx, x + 1, y + 1, size - 2, size - 2, 6);
  ctx.stroke();
  if (!item) return;
  if (item.id === 'key') {
    ctx.strokeStyle = PALETTE.brassLight;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x + size * 0.38, y + size / 2, 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + size * 0.38 + 6, y + size / 2);
    ctx.lineTo(x + size * 0.82, y + size / 2);
    ctx.moveTo(x + size * 0.72, y + size / 2);
    ctx.lineTo(x + size * 0.72, y + size / 2 + 6);
    ctx.moveTo(x + size * 0.82, y + size / 2);
    ctx.lineTo(x + size * 0.82, y + size / 2 + 6);
    ctx.stroke();
  }
  if (item.id === 'matches') {
    ctx.fillStyle = '#c94a3a';
    roundRectPath(ctx, x + size * 0.18, y + size * 0.28, size * 0.64, size * 0.44, 3);
    ctx.fill();
    ctx.fillStyle = PALETTE.parchment;
    ctx.fillRect(x + size * 0.24, y + size * 0.36, size * 0.52, size * 0.12);
    ctx.strokeStyle = PALETTE.parchment;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + size * 0.30, y + size * 0.62);
    ctx.lineTo(x + size * 0.72, y + size * 0.62);
    ctx.stroke();
  }
}

// The inventory strip: a labelled bar with the two slots.
function drawInventory(ctx, state) {
  var inv = INVENTORY;
  var slots = inventoryOf(state);
  ctx.fillStyle = 'rgba(26, 18, 12, 0.85)';
  roundRectPath(ctx, inv.x, inv.y, inv.width, inv.height, 8);
  ctx.fill();
  ctx.fillStyle = PALETTE.muted;
  ctx.font = '600 13px ' + UI_FONT;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('SATCHEL', inv.x + 12, inv.y + inv.height / 2 + 1);
  var slotX = inv.x + 96;
  for (var i = 0; i < 2; i++) {
    drawItemIcon(ctx, slots[i], slotX + i * 36, inv.y + 4, 24);
    ctx.fillStyle = slots[i] ? PALETTE.text : 'rgba(201, 184, 150, 0.5)';
    ctx.font = '13px ' + UI_FONT;
    ctx.fillText(slots[i] ? slots[i].name : '—', slotX + i * 36 + 30, inv.y + inv.height / 2 + 1);
    slotX += 96;
  }
  ctx.fillStyle = PALETTE.muted;
  ctx.font = 'italic 13px ' + FONT;
  ctx.textAlign = 'right';
  ctx.fillText('Click what catches your eye. The cat knows things.', inv.x + inv.width - 12, inv.y + inv.height / 2 + 1);
}

// The ending banner, when the lantern is lit. It sits in the clear wall
// space above the desk (top right), so it never covers Mira or the painting.
function drawEnding(ctx, state) {
  if (!state.won) return;
  var bx = 800;
  var by = 24;
  var bw = 440;
  var bh = 82;
  ctx.fillStyle = 'rgba(26, 18, 12, 0.72)';
  roundRectPath(ctx, bx, by, bw, bh, 12);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brassLight;
  ctx.lineWidth = 2;
  roundRectPath(ctx, bx + 4, by + 4, bw - 8, bh - 8, 10);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brassLight;
  ctx.font = '700 28px ' + FONT;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('✦  The lantern is lit!  ✦', bx + bw / 2, by + 28);
  ctx.fillStyle = PALETTE.text;
  ctx.font = 'italic 16px ' + FONT;
  ctx.fillText('Mira kept the light. The study is safe until morning.', bx + bw / 2, by + 58);
}

// One full frame, in field coordinates.
function drawFrame(ctx, state, mouse, motes) {
  ctx.clearRect(0, 0, FIELD.width, FIELD.height);
  drawWallAndFloor(ctx);
  drawRug(ctx);
  drawWindow(ctx, state);
  drawBookshelf(ctx);
  drawPainting(ctx, state);
  drawDesk(ctx, state);
  drawCandle(ctx, state.time);
  drawMira(ctx, state);
  drawCat(ctx, state, state.time);
  drawMotes(ctx, motes, state.time);
  drawLantern(ctx, state, state.time);
  drawLanternWarmth(ctx, state, state.time);
  drawHover(ctx, state, mouse);
  drawEnding(ctx, state);
  drawDialogue(ctx, state);
  drawInventory(ctx, state);
}
