// Pointer and keyboard input: where the mouse is in field coordinates, which
// hotspot it hovers, the cursor it shows, and what a click does.

// Converts a pointer event on the canvas into field coordinates.
function eventToField(canvas, event) {
  var rect = canvas.getBoundingClientRect();
  var scaleX = FIELD.width / rect.width;
  var scaleY = FIELD.height / rect.height;
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

// The cursor for a hovered hotspot: a pointer over anything clickable.
function cursorFor(state) {
  return state.hover ? 'pointer' : 'default';
}

// Hooks up the canvas. `onChange` is called after every click so the page
// can re-render (and, in shot mode, so nothing extra happens).
function attachInput(canvas, state, onChange) {
  var mouse = { x: 0, y: 0, inside: false };

  function updateHover(point) {
    mouse.x = point.x;
    mouse.y = point.y;
    mouse.inside = true;
    state.hover = hotspotAt(point.x, point.y);
    canvas.style.cursor = cursorFor(state);
  }

  canvas.addEventListener('mousemove', function (event) {
    updateHover(eventToField(canvas, event));
  });
  canvas.addEventListener('mouseleave', function () {
    mouse.inside = false;
    state.hover = null;
    canvas.style.cursor = 'default';
  });
  canvas.addEventListener('click', function (event) {
    var point = eventToField(canvas, event);
    var hit = hotspotAt(point.x, point.y);
    if (hit) {
      clickHotspot(state, hit.id);
      state.hover = hit;
    } else {
      state.line = 'Nothing here but dust and old books.';
    }
    if (onChange) onChange();
  });
  // Touch: tap is a click, and a tap also sets the hover label.
  canvas.addEventListener('touchstart', function (event) {
    event.preventDefault();
    var touch = event.touches[0];
    var point = eventToField(canvas, touch);
    updateHover(point);
    var hit = hotspotAt(point.x, point.y);
    if (hit) {
      clickHotspot(state, hit.id);
      state.hover = hit;
    }
    if (onChange) onChange();
  }, { passive: false });
  // Keyboard: tab through the hotspots, Enter to use the focused one.
  var focusIndex = -1;
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Tab') {
      event.preventDefault();
      focusIndex = (focusIndex + 1) % HOTSPOTS.length;
      state.hover = HOTSPOTS[focusIndex];
      mouse.x = state.hover.x + state.hover.width / 2;
      mouse.y = state.hover.y + state.hover.height / 2;
      mouse.inside = true;
      if (onChange) onChange();
    }
    if (event.key === 'Enter' && state.hover) {
      clickHotspot(state, state.hover.id);
      if (onChange) onChange();
    }
  });

  return mouse;
}
