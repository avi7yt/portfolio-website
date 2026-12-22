/**
 * Cursor water ripples.
 *
 * Moving the mouse drops into a calm water surface drawn as a transparent WebGL layer
 * over the page. Each drop is an exact expanding ring (a small wave packet that travels
 * outward, widens and fades), so rings stay perfectly smooth and overlap naturally. A
 * small liquid lens trails the cursor. The surface is lit, not refracted: light catches
 * one side of each ring and the other falls into soft shade. (WebGL cannot read the page
 * underneath, and bending text would make it hard to read anyway.)
 *
 * - Mouse only: touch screens and coarse pointers get nothing.
 * - prefers-reduced-motion: off entirely, and it switches off live if the setting changes.
 * - The canvas never takes pointer events, so links, buttons and scrolling are untouched.
 * - The loop only runs while rings are alive or the lens is moving, and never when the tab
 *   is hidden or the demo window is open.
 */

// ---------- Tuning ----------
const RENDER_SCALE = 0.5; // drawn at half the CSS size and scaled up by the browser; rings are soft
const MAX_RINGS = 32; // rings alive at once
const RING_LIFE = 1700; // ms from drop to gone
const RING_SPEED = 0.17; // px per ms the ring travels outward
const WAVELENGTH = 15; // px between crest and crest within a ring
const DROP_SPACING = 40; // px of cursor travel between drops
const DROP_GAP = 45; // ms minimum between drops
const FOLLOW_MS = 120; // how loosely the trailing lens follows the cursor

const fine = matchMedia('(hover: hover) and (pointer: fine)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

const VERT = `#version 300 es
in vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `#version 300 es
precision highp float;
#define MAX ${MAX_RINGS}
uniform vec4 rings[MAX];  // x, y (CSS px, y down), born (ms), strength
uniform int count;
uniform float now;
uniform float scale;      // canvas px per CSS px
uniform vec2 css;         // viewport size in CSS px
uniform vec2 follow;      // trailing lens, CSS px
uniform float glow;       // 0..1, how much the lens is moving
uniform float dark;       // 1 on the dark theme
uniform vec3 tint;
out vec4 o;

const float SPEED = ${RING_SPEED.toFixed(4)};
const float LIFE = ${RING_LIFE.toFixed(1)};
const float K = 6.2831853 / ${WAVELENGTH.toFixed(1)};

void main() {
  vec2 p = vec2(gl_FragCoord.x / scale, css.y - gl_FragCoord.y / scale);

  // Surface slope: the sum of every ring's slope at this point.
  vec2 grad = vec2(0.0);
  for (int i = 0; i < MAX; i++) {
    if (i >= count) break;
    vec4 r = rings[i];
    float age = now - r.z;
    if (age < 0.0 || age > LIFE) continue;
    vec2 dv = p - r.xy;
    float d = length(dv);
    float R = SPEED * age;
    float w = 10.0 + R * 0.12;               // the packet widens as it travels
    float u = d - R;
    if (abs(u) > 3.0 * w || d < 0.5) continue;
    float env = exp(-(u * u) / (w * w));
    float t = age / LIFE;
    float fade = (1.0 - t) * (1.0 - t)       // gone by the end of its life
               * smoothstep(0.0, 90.0, age)  // no pop on the first frame
               / (1.0 + R / 140.0);          // energy spreads over a wider ring
    // height = A * env * sin(K u); radial slope = dh/du
    float dh = r.w * fade * env * (K * cos(K * u) - 2.0 * u / (w * w) * sin(K * u));
    grad += dh * dv / d;
  }

  // The trailing lens: a shallow dome of water that eases after the cursor.
  vec2 fd = p - follow;
  float s2 = 28.0 * 28.0;
  grad += glow * mix(0.3, 0.5, dark) * exp(-dot(fd, fd) / s2) * (-2.0 * fd / s2) * 28.0;

  vec3 n = normalize(vec3(-grad * 0.75, 1.0));
  vec3 L = normalize(vec3(-0.45, -0.55, 0.7));     // light from the top left
  float lit = dot(n, L) - L.z;                     // 0 on still water
  float slope = length(grad);
  float spec = pow(max(dot(reflect(-L, n), vec3(0.0, 0.0, 1.0)), 0.0), 40.0)
             * smoothstep(0.02, 0.12, slope);      // glints only where the water moves

  // Dark theme: light catches the crests. Light theme: shade in the troughs carries it.
  float hi = clamp(lit, 0.0, 1.0) * mix(0.9, 1.6, dark) + spec * mix(0.25, 0.55, dark);
  float sh = clamp(-lit, 0.0, 1.0) * mix(1.1, 0.8, dark);
  float g = exp(-dot(fd, fd) / (42.0 * 42.0)) * glow * mix(0.08, 0.12, dark);

  vec3 hiCol = mix(vec3(1.0), tint, mix(0.5, 0.18, dark));
  vec3 shCol = mix(vec3(0.07, 0.09, 0.13), vec3(0.0), dark);
  float aG = clamp(g, 0.0, 0.15);
  float aHi = clamp(hi, 0.0, mix(0.16, 0.3, dark));
  float aSh = clamp(sh, 0.0, mix(0.13, 0.22, dark));

  // Premultiplied "over": glow, then highlight, then shade.
  vec3 col = tint * aG + hiCol * aHi * (1.0 - aG) + shCol * aSh * (1.0 - aG) * (1.0 - aHi);
  float a = aG + aHi * (1.0 - aG) + aSh * (1.0 - aG) * (1.0 - aHi);
  o = vec4(col, a);
}`;

function compile(gl: WebGL2RenderingContext) {
  const prog = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) ?? 'shader');
    gl.attachShader(prog, sh);
  }
  gl.bindAttribLocation(prog, 0, 'p');
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) ?? 'link');
  return prog;
}

function start() {
  const canvas = document.createElement('canvas');
  canvas.className = 'water';
  canvas.setAttribute('aria-hidden', 'true');
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'low-power',
  });
  if (!gl) return null; // decorative: no WebGL2, no effect

  const prog = compile(gl);
  const u = {
    rings: gl.getUniformLocation(prog, 'rings'),
    count: gl.getUniformLocation(prog, 'count'),
    now: gl.getUniformLocation(prog, 'now'),
    scale: gl.getUniformLocation(prog, 'scale'),
    css: gl.getUniformLocation(prog, 'css'),
    follow: gl.getUniformLocation(prog, 'follow'),
    glow: gl.getUniformLocation(prog, 'glow'),
    dark: gl.getUniformLocation(prog, 'dark'),
    tint: gl.getUniformLocation(prog, 'tint'),
  };
  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.useProgram(prog);
  gl.uniform3f(u.tint, 0.3, 0.8, 0.5); // signal green
  gl.clearColor(0, 0, 0, 0);
  document.body.append(canvas); // only once everything compiled

  let cssW = 0, cssH = 0;
  function resize() {
    cssW = innerWidth;
    cssH = innerHeight;
    canvas.width = Math.max(1, Math.round(cssW * RENDER_SCALE));
    canvas.height = Math.max(1, Math.round(cssH * RENDER_SCALE));
    gl!.viewport(0, 0, canvas.width, canvas.height);
    wake();
  }

  // ---------- Rings ----------
  const rings: { x: number; y: number; born: number; s: number }[] = [];
  // Times go to the GPU relative to this, so they stay small enough for float precision.
  let epoch = performance.now();
  const data = new Float32Array(MAX_RINGS * 4);

  function drop(x: number, y: number, strength: number) {
    if (rings.length >= MAX_RINGS) rings.shift(); // the oldest, faintest ring makes room
    rings.push({ x, y, born: performance.now(), s: strength });
    wake();
  }

  // ---------- Input ----------
  const cursor = { x: -1, y: -1, t: 0, speed: 0, travel: 0, lastDrop: 0 };
  const lens = { x: -1, y: -1 };
  let glow = 0;
  let paused = false;

  function onMove(e: PointerEvent) {
    if (e.pointerType !== 'mouse' || paused) return;
    const now = e.timeStamp;
    const dist = cursor.x < 0 ? 0 : Math.hypot(e.clientX - cursor.x, e.clientY - cursor.y);
    // First move, or a jump that is the cursor re-entering the window: start from here.
    if (cursor.x < 0 || dist > 240) {
      Object.assign(cursor, { x: e.clientX, y: e.clientY, t: now, speed: 0, travel: 0 });
      Object.assign(lens, { x: e.clientX, y: e.clientY });
      wake();
      return;
    }
    const dt = Math.max(1, now - cursor.t);
    cursor.speed += (dist / dt - cursor.speed) * 0.3; // smoothed px/ms
    cursor.travel += dist;
    cursor.x = e.clientX;
    cursor.y = e.clientY;
    cursor.t = now;
    if (cursor.travel >= DROP_SPACING && now - cursor.lastDrop >= DROP_GAP) {
      cursor.travel = 0;
      cursor.lastDrop = now;
      // Faster movement, stronger drop.
      drop(cursor.x, cursor.y, 0.35 + 0.65 * Math.min(1, cursor.speed / 2.5));
    }
    wake();
  }

  function onDown(e: PointerEvent) {
    if (e.pointerType !== 'mouse' || e.button !== 0 || paused) return;
    drop(e.clientX, e.clientY, 1.4); // a click is a heavier drop
  }

  addEventListener('pointermove', onMove, { passive: true });
  addEventListener('pointerdown', onDown, { passive: true });
  const onLeave = () => (cursor.x = -1);
  document.addEventListener('pointerleave', onLeave);

  // ---------- Loop ----------
  let raf = 0;
  let last = 0;

  function frame(now: number) {
    raf = 0;
    const dt = last ? Math.min(64, now - last) : 16;
    last = now;

    // The lens eases after the cursor; its glow follows how much it is moving.
    if (cursor.x >= 0 && !paused) {
      const k = 1 - Math.exp(-dt / FOLLOW_MS);
      const px = lens.x, py = lens.y;
      lens.x += (cursor.x - lens.x) * k;
      lens.y += (cursor.y - lens.y) * k;
      const moved = Math.hypot(lens.x - px, lens.y - py);
      glow += (Math.min(1, moved / 5) - glow) * (1 - Math.exp(-dt / 140));
    } else {
      glow *= Math.exp(-dt / 140);
    }

    while (rings.length && now - rings[0].born > RING_LIFE) rings.shift();
    if (!rings.length && glow < 0.004) epoch = now; // idle: restart the clock
    rings.forEach((r, i) => data.set([r.x, r.y, r.born - epoch, r.s], i * 4));

    gl!.clear(gl!.COLOR_BUFFER_BIT);
    gl!.uniform4fv(u.rings, data);
    gl!.uniform1i(u.count, rings.length);
    gl!.uniform1f(u.now, now - epoch);
    gl!.uniform1f(u.scale, RENDER_SCALE);
    gl!.uniform2f(u.css, cssW, cssH);
    gl!.uniform2f(u.follow, lens.x, lens.y);
    gl!.uniform1f(u.glow, glow);
    gl!.uniform1f(u.dark, document.documentElement.classList.contains('dark') ? 1 : 0);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);

    // Keep going only while there is something to show.
    if (rings.length || glow > 0.004) wake();
    else {
      last = 0;
      gl!.clear(gl!.COLOR_BUFFER_BIT);
    }
  }

  function wake() {
    if (!raf && !document.hidden) raf = requestAnimationFrame(frame);
  }

  // ---------- Lifecycle ----------
  let resizeTimer = 0;
  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(resize, 120);
  };
  addEventListener('resize', onResize);
  const onVisibility = () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    } else wake();
  };
  document.addEventListener('visibilitychange', onVisibility);

  // The demo window is its own focus: no new drops while it is open.
  const demo = document.getElementById('demo');
  const observer = new MutationObserver(() => {
    paused = !!demo?.hasAttribute('open');
    if (paused) cursor.x = -1;
  });
  if (demo) observer.observe(demo, { attributes: true, attributeFilter: ['open'] });

  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    cancelAnimationFrame(raf);
    canvas.remove();
  });

  resize();

  return () => {
    cancelAnimationFrame(raf);
    removeEventListener('pointermove', onMove);
    removeEventListener('pointerdown', onDown);
    removeEventListener('resize', onResize);
    document.removeEventListener('pointerleave', onLeave);
    document.removeEventListener('visibilitychange', onVisibility);
    observer.disconnect();
    canvas.remove();
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  };
}

// Only on devices with a real mouse, and never for people who asked for less motion.
let stop: (() => void) | null = null;
function sync() {
  const want = fine.matches && !reduced.matches;
  if (want && !stop) {
    try {
      stop = start();
    } catch {
      document.querySelector('canvas.water')?.remove();
      stop = null; // a shader or context failure leaves the page exactly as it was
    }
  } else if (!want && stop) {
    stop();
    stop = null;
  }
}
fine.addEventListener('change', sync);
reduced.addEventListener('change', sync);
sync();
