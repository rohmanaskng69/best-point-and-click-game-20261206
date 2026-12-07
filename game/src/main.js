// Boot and the render loop. Reads ?shot and ?seed from the URL: a shot name
// stages that moment of the story, paints twice and sets window.__shotReady
// for the screenshot tool. Without a shot, the game runs live for a player.

// Fits the 1280x720 field into the window, keeping the aspect.
function fitCanvas(canvas) {
  var scale = Math.min(window.innerWidth / FIELD.width, window.innerHeight / FIELD.height);
  canvas.style.width = Math.floor(FIELD.width * scale) + 'px';
  canvas.style.height = Math.floor(FIELD.height * scale) + 'px';
}

function main() {
  var canvas = document.getElementById('game');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  canvas.width = FIELD.width;
  canvas.height = FIELD.height;

  var params = new URLSearchParams(window.location.search);
  var seed = parseInt(params.get('seed') || '1', 10);
  if (!Number.isFinite(seed)) seed = 1;
  var shotName = params.get('shot') || '';

  var state = freshState();
  var motes = buildMotes(seed);
  var mouse = attachInput(canvas, state, function () {
    drawFrame(ctx, state, mouse, motes);
  });

  fitCanvas(canvas);
  window.addEventListener('resize', function () { fitCanvas(canvas); });

  if (shotName) {
    // A staged screenshot: freeze the moment, paint twice, signal ready.
    state.time = 0.6;
    stageShot(state, shotName);
    drawFrame(ctx, state, mouse, motes);
    drawFrame(ctx, state, mouse, motes);
    window.__shotReady = true;
    return;
  }

  // Live play: a gentle loop so the flame flickers and the cat breathes.
  var last = performance.now();
  function tick(now) {
    var dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    state.time += dt;
    drawFrame(ctx, state, mouse, motes);
    requestAnimationFrame(tick);
  }
  drawFrame(ctx, state, mouse, motes);
  requestAnimationFrame(tick);
}

main();
