/* feifeywang.com 2026 redesign: pixel layer.
   Everything here is decoration except the media viewer. Decoration never carries information,
   is hidden from screen readers, only moves under html.motion-on, and doodles only show under html.doodles-on. */
(function () {
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var fine = matchMedia('(pointer:fine)').matches;
  var motion = root.classList.contains('motion-on');
  var doodlesOn = root.classList.contains('doodles-on');
  var C = { '#': '#111118', 'o': '#FFFFFF', 'b': '#3366FF', 'y': '#FFD23F' };

  /* ---------- sprites: 1-bit drawings on a 16px grid ----------
     The NYC set below are placeholders until Feifey's own drawings arrive.
     To use a drawing, put it in assets/doodles/ and list it in ART (name: file). */
  var ART = {
    /* toilet: 'assets/doodles/toilet.png', */
  };
  var S = {
    face: ['....########....', '..##ooo##ooo##..', '.#ooooo##ooooo#.', '#ooo##oooo##ooo#', '#oo#oooooooo#oo#', '#o#oo##oo##oo#o#', '#o#oooooooooo#o#', '#o#obboooobbo#o#', '#o#oo#oooo#oo#o#', '#o#ooo####ooo#o#', '#o##oooooooo##o#', '#oo##oooooo##oo#', '#ooo########ooo#', '#ooo#......#ooo#', '#ooo#......#ooo#', '#####......#####'],
    boba: ['.......##.......', '.......##.......', '..############..', '..#oooo##oooo#..', '...#oooooooo#...', '...#oooooooo#...', '...#oooooooo#...', '....#oooooo#....', '....#o#oo#o#....', '....##o##o##....', '.....######.....', '................', '................', '................', '................', '................'],
    camera: ['................', '................', '...###..........', '.##############.', '.#oooooooooobo#.', '.#ooooo####ooo#.', '.#oooo#oooo#oo#.', '.#oooo#o##o#oo#.', '.#oooo#oooo#oo#.', '.#ooooo####ooo#.', '.#oooooooooooo#.', '.##############.', '................', '................', '................', '................'],
    sweet: ['................', '................', '................', '................', '.#....####....#.', '.##..#oooo#..##.', '.#o##oyyyyo##o#.', '.#o##oyyyyo##o#.', '.##..#oooo#..##.', '.#....####....#.', '................', '................', '................', '................', '................', '................'],
    bird: ['................', '.....#####......', '....#ooooo#.....', '...#ooooooo#....', '...#oo##ooo#....', '..bbb#oooooo#...', '...bb#ooooooo#..', '....#oooooooo#..', '....#oooooooo#..', '.....#ooooooo#..', '......#ooooo##..', '.......#####.##.', '........b..b....', '................', '................', '................'],
    robot: ['................', '.......#........', '......###.......', '.......#........', '..############..', '..#oooooooooo#..', '..#o##oooo##o#..', '#.#o##oooo##o#.#', '###oooooooooo###', '#.#oo######oo#.#', '..#oooooooooo#..', '..############..', '................', '................', '................', '................'],
    arrow: ['................', '................', '............##..', '..........####..', '........######..', '......########..', '....##########..', '..###########...', '........####....', '........###.....', '........##......', '........#.......', '................', '................', '................', '................'],
    /* Toilet Delivery / New York placeholders */
    toilet: ['................', '..####..........', '..#oo#..........', '..#oo#..........', '..#oo#..........', '..#oo##########.', '..#oo#oooooooo#.', '..############..', '...#oooooooo#...', '....#oooooo#....', '.....#oooo#.....', '.....#oooo#.....', '....########....', '................', '................', '................'],
    taxi: ['................', '................', '................', '.......##.......', '.....######.....', '....#o#oo#o#....', '...#oo#oo#oo#...', '.##############.', '.#oooooooooooo#.', '.#oo#oooooo#oo#.', '.##############.', '...##......##...', '..#oo#....#oo#..', '...##......##...', '................', '................'],
    truck: ['................', '................', '................', '#########.......', '#ooooooo#.......', '#ooooooo#####...', '#ooooooo#oo#o#..', '#ooooooo#oo#oo#.', '#ooooooo#ooooo#.', '#ooooooo#ooooo#.', '###############.', '..##.......##...', '.#oo#.....#oo#..', '..##.......##...', '................', '................'],
    /* project sets (placeholders until Feifey draws her own): Taelor, Industrious, Wellcome, Budgie */
    shirt: ['................', '....##....##....', '..###o####o###..', '.#oooo#oo#oooo#.', '#ooooo#oo#ooooo#', '#oo##oooooo##oo#', '.##.#oooooo#.##.', '....#oooooo#....', '....#oooooo#....', '....#oooooo#....', '....#oooooo#....', '....#oooooo#....', '....########....', '................', '................', '................'],
    hanger: ['................', '.......##.......', '......#..#......', '.........#......', '........#.......', '.......#........', '......####......', '....##....##....', '..##........##..', '.#............#.', '################', '................', '................', '................', '................', '................'],
    coffee: ['................', '....########....', '...#oooooooo#...', '..############..', '...#oooooooo#...', '...#oooooooo#...', '....#oooooo#....', '....#o####o#....', '....#o#oo#o#....', '....#o####o#....', '....#oooooo#....', '.....#oooo#.....', '.....######.....', '................', '................', '................'],
    headphones: ['................', '.....######.....', '...##......##...', '..#..........#..', '.#............#.', '.#............#.', '.#............#.', '###..........###', '#o#..........#o#', '#o#..........#o#', '#o#..........#o#', '###..........###', '................', '................', '................', '................'],
    bubble: ['................', '..############..', '.#oooooooooooo#.', '#oooooooooooooo#', '#oo##oo##oo##oo#', '#oo##oo##oo##oo#', '#oooooooooooooo#', '.#oooooooooooo#.', '..###oo#######..', '.....#o#........', '.....##.........', '................', '................', '................', '................', '................'],
    hydrant: ['................', '......####......', '.....#oooo#.....', '....########....', '....#oooooo#....', '..###oo##oo###..', '..#o#oo##oo#o#..', '..###oooooo###..', '....#oooooo#....', '....#oooooo#....', '....#oooooo#....', '...##########...', '...#oooooooo#...', '...##########...', '................', '................'],
    pizza: ['................', '.##############.', '.#oooooooooooo#.', '..#oo##oooooo#..', '..#oo##ooo##o#..', '...#ooooo##o#...', '...#o##ooooo#...', '....#o##ooo#....', '....#ooo##o#....', '.....#oooo#.....', '.....#o##o#.....', '......#oo#......', '......#oo#......', '.......##.......', '................', '................'],
    hotdog: ['................', '................', '................', '................', '...##########...', '..#oooooooooo#..', '.#oo#oo#oo#ooo#.', '################', '#oooooooooooooo#', '.##############.', '................', '................', '................', '................', '................', '................'],
    /* cursor icons for the case studies: Budgie's voice, Taelor's tag and box, Industrious's desk, Wellcome's gallery and phone */
    /* a friend for Budgie's transition: spiky hair and round glasses, beside her face character */
    pal: ['................', '...#.#.##.#.#...', '..############..', '.##############.', '.##oooooooooo##.', '.#oooooooooooo#.', '.#o####oo####o#.', '.#o#oo####oo#o#.', '.#o####oo####o#.', '.#oooooooooooo#.', '.#oooo####oooo#.', '.#ooooo##ooooo#.', '..#oooooooooo#..', '...##########...', '................', '................'],
    mic: ['................', '......####......', '.....#oooo#.....', '.....#o##o#.....', '.....#oooo#.....', '.....#o##o#.....', '...#.#oooo#.#...', '...#.#oooo#.#...', '...#..####..#...', '....#......#....', '.....######.....', '.......##.......', '.......##.......', '.....######.....', '................', '................'],
    tag: ['................', '.....######.....', '....#oooooo#....', '...#ooo##ooo#...', '...#ooo##ooo#...', '...#oooooooo#...', '...#oooooooo#...', '...#o######o#...', '...#oooooooo#...', '...#o####ooo#...', '...#oooooooo#...', '...#oooooooo#...', '...##########...', '................', '................', '................'],
    box: ['................', '................', '.##############.', '.#ooooo##ooooo#.', '.##############.', '.#ooooo##ooooo#.', '.#oooooooooooo#.', '.#oooooooooooo#.', '.#oooooooooooo#.', '.#ooooooo###oo#.', '.#oooooooooooo#.', '.##############.', '................', '................', '................', '................'],
    lens: ['................', '...######.......', '..#oooooo#......', '.#oooooooo#.....', '.#oooooooo#.....', '.#oooooooo#.....', '.#oooooooo#.....', '.#oooooooo#.....', '..#oooooo#......', '...#######......', '.........###....', '..........###...', '...........###..', '............##..', '................', '................'],
    laptop: ['................', '................', '...##########...', '...#oooooooo#...', '...#o##ooooo#...', '...#oooooooo#...', '...#o####ooo#...', '...#oooooooo#...', '...##########...', '.##############.', '.#oooooooooooo#.', '..############..', '................', '................', '................', '................'],
    frame: ['................', '.##############.', '.#oooooooooooo#.', '.#o##########o#.', '.#o#oooooooo#o#.', '.#o#oooooooo#o#.', '.#o#ooo#oooo#o#.', '.#o#oo###ooo#o#.', '.#o#o#####oo#o#.', '.#o##########o#.', '.#oooooooooooo#.', '.##############.', '................', '................', '................', '................'],
    phone: ['................', '....########....', '....#oooooo#....', '....#o####o#....', '....#oooooo#....', '....#o####o#....', '....#oooooo#....', '....#oooooo#....', '....#oooooo#....', '....#oooooo#....', '....#oo##oo#....', '....#oooooo#....', '....########....', '................', '................', '................'],
    pin: ['................', '.....######.....', '....#oooooo#....', '...#oo####oo#...', '...#o#....#o#...', '...#o#....#o#...', '...#oo####oo#...', '....#oooooo#....', '.....#oooo#.....', '......#oo#......', '.......##.......', '................', '................', '................', '................', '................'],
    /* small icons */
    heart: ['.##...##.', '####.####', '#########', '#########', '.#######.', '..#####..', '...###...', '....#....'],
    /* Cloudkeeper: the wall cloud (speaker holes and button) and the screenless band with its light line */
    cloud: ['................', '................', '................', '......####......', '....##oooo##....', '...#oooooooo#...', '.###oooooooo###.', '#oooooooooooooo#', '#oooooooooooooo#', '#oo#o#o#oooo##o#', '#ooo#o#ooooo##o#', '.#oooooooooooo#.', '..############..', '................', '................', '................'],
    band: ['................', '.....######.....', '.....#oooo#.....', '.....#o##o#.....', '.....#oooo#.....', '....########....', '...#oooooooo#...', '...#ooooyooo#...', '...#ooooyooo#...', '...#ooooyooo#...', '...#oooooooo#...', '....########....', '.....#oooo#.....', '.....#oooo#.....', '.....######.....', '................'],
    /* a bigger eye for the home project tiles: white, cobalt iris, ink pupil with a shine */
    eye16: ['.....######.....', '...##oooooo##...', '..#ooo#bb#ooo#..', '.#ooo#bbbb#ooo#.', '#ooo#bbo#bb#ooo#', '#ooo#bb##bb#ooo#', '.#ooo#bbbb#ooo#.', '..#ooo#bb#ooo#..', '...##oooooo##...', '.....######.....'],
    eye: ['...#####...', '.##.....##.', '#...###...#', '#..#####..#', '#...###...#', '.##.....##.', '...#####...'],
    link: ['..#####', '.....##', '....#.#', '...#..#', '..#....', '.#.....', '#......'],
    mail: ['###########', '##.......##', '#.#.....#.#', '#..#...#..#', '#...#.#...#', '#....#....#', '#.........#', '###########'],
    spark: ['..#..', '..#..', '##.##', '..#..', '..#..'],
    /* cursor companions */
    drop: ['......#.......', '.....###......', '....#####.....', '...#######....', '..#########...', '..##o######...', '.##o########..', '.##o########..', '.###########..', '..#########...', '...#######....', '.....###......'],
    question: ['...######...', '..#yyyyyy#..', '.#yy####yy#.', '.#yy#..#yy#.', '..##..#yy#..', '.....#yy#...', '....#yy#....', '....#yy#....', '.....##.....', '....#yy#....', '....#yy#....', '.....##.....'],
    heart16: ['.###...###..', '#####.#####.', '#o#########.', '#o##########', '############', '.##########.', '..########..', '...######...', '....####....', '.....##.....'],
    mail16: ['############', '#o########o#', '#oo######oo#', '#o#o####o#o#', '#oo#o##o#oo#', '#ooo#oo#ooo#', '#oooooooooo#', '############'],
    expand: ['###..###', '##....##', '#.#..#.#', '........', '........', '#.#..#.#', '##....##', '###..###']
  };
  /* inline SVG for icons in the page (sprites with a data-spr name) */
  function svgOf(name, tint) {
    var rows = S[name]; if (!rows) return '';
    var w = rows[0].length, h = rows.length, out = '';
    rows.forEach(function (r, y) { for (var x = 0; x < w; x++) { var c = r[x]; if (c !== '.') out += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + (tint && c === '#' ? tint : C[c]) + '"/>'; } });
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true" focusable="false">' + out + '</svg>';
  }
  $$('[data-spr]').forEach(function (el) { el.innerHTML = svgOf(el.dataset.spr, el.dataset.tint); el.setAttribute('aria-hidden', 'true'); });
  function drawSprite(ctx, name, x, y, px, tint, alpha) {
    var rows = S[name]; if (!rows) return;
    ctx.globalAlpha = alpha == null ? 1 : alpha;
    rows.forEach(function (r, j) { for (var i = 0; i < r.length; i++) { var c = r[i]; if (c === '.') continue; ctx.fillStyle = tint ? (c === 'o' ? '#FFFFFF' : tint) : C[c]; ctx.fillRect(Math.round(x + i * px), Math.round(y + j * px), px, px); } });
    ctx.globalAlpha = 1;
  }

  /* ---------- toggles: motion and doodles (remembered per browser) ---------- */
  function setToggle(btn, on, word) { if (!btn) return; btn.setAttribute('aria-pressed', String(on)); btn.querySelector('span').textContent = word + (on ? ' on' : ' off'); }
  var mBtn = $('#motion'), dBtn = $('#doodle-toggle');
  setToggle(mBtn, motion, 'Motion'); setToggle(dBtn, doodlesOn, 'Doodles');
  if (mBtn) mBtn.addEventListener('click', function () {
    motion = !motion; try { localStorage.setItem('fw-motion', motion ? 'on' : 'off'); } catch (e) {}
    root.classList.toggle('motion-on', motion); root.classList.toggle('motion-off', !motion); setToggle(mBtn, motion, 'Motion');
    if (!motion) { parts.length = 0; clearFx(); $$('.px-cover').forEach(function (c) { c.remove(); }); flock = flock.filter(function (d) { return !d.flying; }); flock.forEach(function (d) { d.x = d.hx; d.y = d.hy; }); }
    pinTops(); paintReveal(true); requestDraw();
    document.dispatchEvent(new Event('fw:motion'));
  });
  if (dBtn) dBtn.addEventListener('click', function () {
    doodlesOn = !doodlesOn; try { localStorage.setItem('fw-doodles', doodlesOn ? 'on' : 'off'); } catch (e) {}
    root.classList.toggle('doodles-on', doodlesOn); root.classList.toggle('doodles-off', !doodlesOn); setToggle(dBtn, doodlesOn, 'Doodles');
    if (doodlesOn && motion) wave();
    requestDraw();
  });

  /* ---------- background doodles: a crowd on a fixed layer that travels with you down the page ----------
     Like yoyu: when the cursor is around, the crowd slowly collects beside and behind it, edging closer.
     Touch one and it flies away (with a small sparkle), then wanders back. With no cursor they idle and bob. */
  var bg = $('#doodles'), bctx = bg && bg.getContext('2d'), fx = $('#cursor-fx'), fctx = fx && fx.getContext('2d');
  var dpr = 1, flock = [], parts = [], ptr = null, raf = 0, lastMove = -1e9, heading = Math.PI;
  var KINDS = (document.body.dataset.doodles || 'face boba camera sweet bird robot arrow').split(/\s+/).filter(function (k) { return S[k] || ART[k]; });
  var IMG = {};
  Object.keys(ART).forEach(function (k) { var im = new Image(); im.onload = function () { IMG[k] = im; requestDraw(); }; im.src = ART[k]; });
  var TINT = '#E6E6EC';   /* very quiet line colour, so the doodles never compete with the text in front of them */
  var FOLLOW_MS = 7000;   /* how long after the cursor stops the crowd keeps hanging around it */
  function size() { dpr = Math.min(devicePixelRatio || 1, 2); [bg, fx].forEach(function (c) { if (c) { c.width = innerWidth * dpr; c.height = innerHeight * dpr; } }); }
  /* The crowd starts small (START) and grows: each doodle you hit flies off the screen for good,
     and two new ones walk in from the sides to replace it, up to MAX. */
  var START = 4, MAX = 10, spawned = 0;
  function docPx() { return innerWidth < 640 ? 4 : 6; }
  function doodle(fromSide) {
    var W = innerWidth, H = innerHeight, px = docPx(), sz = 16 * px, R = Math.random;
    var left = R() < .5, hx = left ? R() * W * .22 : W - sz - R() * W * .22, hy = 80 + R() * Math.max(1, H - sz - 160);
    var d = { hx: hx, hy: hy, x: fromSide ? (left ? -sz : W) : hx, y: hy, px: px, sz: sz, kind: KINDS[spawned++ % KINDS.length],
      ax: 10 + R() * 12, ay: 12 + R() * 14, tx: 4200 + R() * 2600, ty: 3600 + R() * 2800, ph: R() * 6.28,
      spread: (R() - .5) * 2.4, dist: 170 + R() * 260, speed: .006 + R() * .010, vx: 0, vy: 0, flying: false, bounce: 0, entering: !!fromSide };
    return d;
  }
  function makeFlock() {
    var n = Math.max(START, flock.filter(function (d) { return !d.flying; }).length);
    flock = []; spawned = 0;
    for (var i = 0; i < n; i++) flock.push(doodle(false));
  }
  function arrive() {
    var live = flock.filter(function (d) { return !d.flying; }).length, add = Math.min(2, MAX - live);
    for (var i = 0; i < add; i++) setTimeout(function () { if (doodlesOn) { flock.push(doodle(true)); requestDraw(); } }, 900 + i * 1600);
  }
  function burst(x, y, c) {
    for (var i = 0; i < 6; i++) { var a = Math.random() * Math.PI * 2, v = 1.2 + Math.random() * 2; parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: performance.now(), life: 480 + Math.random() * 200, c: c }); }
  }

  /* ---------- cursor companion: the normal cursor stays, and a pixel icon rides with it ----------
     Each section picks its own icon with data-cursor (yoyu does the same). Moving fast smears the icon
     into a short brush stroke in its colour. Decoration only: hidden from screen readers, off under Motion off. */
  var COMP = { pin: ['pin', '#3366FF'], drop: ['drop', '#3B8BEA'], question: ['question', '#3366FF'], arrow: ['arrow', '#3366FF'], heart: ['heart16', '#E5484D'], mail: ['mail16', '#E5484D'], face: ['face', null], bird: ['bird', null] };
  /* Any sprite name works too: "mic" draws it in her blue, "mic-ink" in its own colours. The same cobalt works on the dark sections (4.01:1) */
  function compDef(key) {
    if (COMP[key]) return COMP[key];
    var p = String(key).split('-'), name = p[0];
    if (!S[name]) return COMP.pin;
    return [name, p[1] === 'ink' ? null : '#3366FF'];
  }
  var compCache = {};
  function compArt(key) {
    var px = docPx(), ck = key + px;   /* same pixel size as the background doodles */
    if (compCache[ck]) return compCache[ck];
    var def = compDef(key), rows = S[def[0]];
    /* trim the empty margin so the drawing itself, not its padding, touches the cursor tip */
    var x0 = 99, y0 = 99, x1 = -1, y1 = -1;
    rows.forEach(function (r, j) { for (var i = 0; i < r.length; i++) if (r[i] !== '.') { x0 = Math.min(x0, i); y0 = Math.min(y0, j); x1 = Math.max(x1, i); y1 = Math.max(y1, j); } });
    var w = (x1 - x0 + 1) * px, h = (y1 - y0 + 1) * px;
    var full = document.createElement('canvas'), sil = document.createElement('canvas');
    full.width = sil.width = w; full.height = sil.height = h;
    drawSprite(full.getContext('2d'), def[0], -x0 * px, -y0 * px, px, def[1]);
    var sg = sil.getContext('2d'); sg.fillStyle = def[1] || '#3366FF';
    rows.forEach(function (r, j) { for (var i = 0; i < r.length; i++) if (r[i] !== '.') sg.fillRect((i - x0) * px, (j - y0) * px, px, px); });
    return (compCache[ck] = { full: full, sil: sil, w: w, h: h });
  }
  var comp = null, compKey = null, compPop = 0, trail = [];
  function drawCompanion(now) {
    if (!ptr || !comp) return false;
    var ox = comp.w / 2, oy = comp.h / 2, hx = ptr.x + ox, hy = ptr.y + oy;   /* the icon's top left corner sits exactly on the cursor tip */
    trail = trail.filter(function (p) { return now - p.t < 150; });
    fctx.imageSmoothingEnabled = false;
    /* smear: the icon's silhouette stamped back along the recent path, thinner toward the tail */
    var pts = trail.concat([{ x: ptr.x, y: ptr.y, t: now }]);
    for (var k = 1; k < pts.length; k++) {
      var a = pts[k - 1], b = pts[k], len = Math.hypot(b.x - a.x, b.y - a.y), steps = Math.max(1, Math.floor(len / 4));
      for (var s = 0; s < steps; s++) {
        var f = (k - 1 + s / steps) / (pts.length - 1), sc = .3 + .7 * f, x = a.x + (b.x - a.x) * s / steps + ox, y = a.y + (b.y - a.y) * s / steps + oy;
        fctx.globalAlpha = .35 + .4 * f;
        fctx.drawImage(comp.sil, Math.round(x - comp.w * sc / 2), Math.round(y - comp.h * sc / 2), Math.round(comp.w * sc), Math.round(comp.h * sc));
      }
    }
    fctx.globalAlpha = 1;
    var pop = Math.min(1, (now - compPop) / 160), sc2 = pop < 1 ? Math.round((.4 + .6 * pop) * 4) / 4 : 1;
    fctx.drawImage(comp.full, Math.round(hx - comp.w * sc2 / 2), Math.round(hy - comp.h * sc2 / 2), Math.round(comp.w * sc2), Math.round(comp.h * sc2));
    return trail.length > 0 || pop < 1;
  }

  /* ---------- dark sections: a soft light follows the cursor and the dim text brightens as it passes ---------- */
  var darkSecs = $$('.sec--dark'), litEls = $$('.sec--dark .pains li, .sec--dark .card, .sec--dark .stat p, .sec--dark .sec__take, .sec--dark .bigquote p, .sec--dark .desk__quote p, .sec--dark .desk__head .h3');
  litEls.forEach(function (el) { el.classList.add('lit'); });
  var spot = null;
  function updateDark() {
    var busy = false;
    if (!motion || !ptr) { if (spot) { darkSecs.forEach(function (s) { s.style.removeProperty('--spot'); }); spot = null; } return false; }
    spot = spot || { x: ptr.x, y: ptr.y };
    spot.x += (ptr.x - spot.x) * .12; spot.y += (ptr.y - spot.y) * .12;
    if (Math.abs(ptr.x - spot.x) + Math.abs(ptr.y - spot.y) > .5) busy = true;
    darkSecs.forEach(function (s) {
      var r = s.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      s.style.setProperty('--mx', Math.round(spot.x - r.left) + 'px'); s.style.setProperty('--my', Math.round(spot.y - r.top) + 'px'); s.style.setProperty('--spot', '1');
    });
    litEls.forEach(function (el) {
      var r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      var dx = Math.max(r.left - spot.x, 0, spot.x - r.right), dy = Math.max(r.top - spot.y, 0, spot.y - r.bottom);
      el.style.setProperty('--lit', Math.max(0, 1 - Math.hypot(dx, dy) / 240).toFixed(2));
    });
    return busy;
  }

  function draw(now) {
    raf = 0; var busy = false;
    if (bctx) {
      bctx.setTransform(dpr, 0, 0, dpr, 0, 0); bctx.clearRect(0, 0, innerWidth, innerHeight);
      if (doodlesOn) {
        var follow = motion && ptr && now - lastMove < FOLLOW_MS;
        flock.forEach(function (d) {
          var bx = 0, by = 0;
          if (motion) {
            if (d.flying) {
              /* hit: it keeps going until it has left the screen, then it is gone */
              d.x += d.vx; d.y += d.vy; d.vx *= .99; d.vy *= .99;
              if (d.x < -d.sz * 2 || d.y < -d.sz * 2 || d.x > innerWidth + d.sz || d.y > innerHeight + d.sz || Math.hypot(d.vx, d.vy) < 1) d.gone = true;
            } else {
              /* behind the cursor's direction of travel, fanned out to the sides */
              var a = heading + d.spread, gx = follow ? ptr.x + Math.cos(a) * d.dist - d.sz / 2 : d.hx, gy = follow ? ptr.y + Math.sin(a) * d.dist - d.sz / 2 : d.hy;
              /* a new doodle drifts in from the side at an easy, even pace (about 60px a second), then joins the others */
              var ex = (gx - d.x) * d.speed, ey = (gy - d.y) * d.speed, es = Math.hypot(ex, ey);
              if (d.entering && es > 1) { ex /= es; ey /= es; }
              d.x += ex; d.y += ey;
              if (d.entering && Math.hypot(gx - d.x, gy - d.y) < 24) d.entering = false;
            }
            bx = Math.sin(now / d.tx * 6.283 + d.ph) * d.ax; by = Math.sin(now / d.ty * 6.283 + d.ph * 1.7) * d.ay;
            busy = true;
          }
          var lift = 0; if (d.bounce && motion) { var k = (now - d.bounce) / 360; if (k < 1) lift = -Math.round(Math.sin(k * Math.PI) * 3) * d.px; else d.bounce = 0; }
          var X = Math.round((d.x + bx) / d.px) * d.px, Y = Math.round((d.y + by) / d.px) * d.px + lift;
          d.cx = X + d.sz / 2; d.cy = Y + d.sz / 2;
          if (IMG[d.kind]) bctx.drawImage(IMG[d.kind], X, Y, d.sz, d.sz); else drawSprite(bctx, d.kind, X, Y, d.px, TINT);
        });
        flock = flock.filter(function (d) { return !d.gone; });
      }
    }
    if (fctx) {
      fctx.setTransform(dpr, 0, 0, dpr, 0, 0); fctx.clearRect(0, 0, innerWidth, innerHeight);
      parts = parts.filter(function (p) { return now - p.t < p.life; });
      parts.forEach(function (p) {
        var k = (now - p.t) / p.life, x = p.x + p.vx * k * 24, y = p.y + p.vy * k * 24;
        drawSprite(fctx, 'spark', x, y, 2, p.c, k > .7 ? .5 : 1);
      });
      if (parts.length) busy = true;
      if (motion && drawCompanion(now)) busy = true;
    }
    if (updateDark()) busy = true;
    if (revealLive()) { paintReveal(); busy = busy || motion; }
    if (busy) raf = requestAnimationFrame(draw);
  }
  function requestDraw() { if (!raf) raf = requestAnimationFrame(draw); }
  function clearFx() { if (fctx) fctx.clearRect(0, 0, fx.width, fx.height); }
  /* the doodles hop hello when switched on */
  function wave() { flock.forEach(function (d, i) { setTimeout(function () { d.bounce = performance.now(); requestDraw(); }, i * 30); }); }

  if (fine) {
    addEventListener('pointermove', function (e) {
      if (!motion) return;
      var now = performance.now();
      if (ptr) { var dx = e.clientX - ptr.x, dy = e.clientY - ptr.y; if (Math.hypot(dx, dy) > 2) { var want = Math.atan2(-dy, -dx), diff = Math.atan2(Math.sin(want - heading), Math.cos(want - heading)); heading += diff * .15; } }
      ptr = { x: e.clientX, y: e.clientY }; lastMove = now;
      trail.push({ x: e.clientX, y: e.clientY, t: now }); if (trail.length > 24) trail.shift();
      /* which icon: the closest section that sets data-cursor */
      var host = e.target.closest ? e.target.closest('[data-cursor]') : null, key = host ? host.dataset.cursor : (document.body.dataset.cursor || 'pin');
      if (key !== compKey) { compKey = key; comp = key === 'none' ? null : compArt(key); compPop = now; }
      if (doodlesOn) flock.forEach(function (d) {
        if (d.cx == null || d.flying) return;
        var ddx = d.cx - e.clientX, ddy = d.cy - e.clientY, dist = Math.hypot(ddx, ddy);
        if (dist < d.sz * .6) { var v = 10 + Math.random() * 5; d.vx = ddx / (dist || 1) * v; d.vy = ddy / (dist || 1) * v; d.flying = true; burst(d.cx, d.cy, ['#3366FF', '#3B8BEA', '#111118'][Math.floor(Math.random() * 3)]); arrive(); }
      });
      requestDraw();
    }, { passive: true });
    document.addEventListener('pointerleave', function () { ptr = null; trail = []; requestDraw(); });
  }

  /* ---------- dark sections: headings and key lines decode into place each time they come into view ----------
     Screen readers get the real text from a hidden copy; the scrambling copy is aria-hidden. */
  var GLYPHS = 'ABCDEFGHJKLMNPQRSTUVWXYZ#%&*+=0123456789';
  var scrEls = $$('.sec--dark .h2, .sec--dark .h3').filter(function (el) { return el.children.length === 0 && el.textContent.trim(); });
  scrEls.forEach(function (el) {
    var t = el.textContent; el.dataset.text = t; el.textContent = '';
    var sr = document.createElement('span'); sr.className = 'sr'; sr.textContent = t;
    var scr = document.createElement('span'); scr.className = 'scr'; scr.setAttribute('aria-hidden', 'true');
    ['', 'scr__run', 'scr__wait'].forEach(function (c) { var s = document.createElement('span'); if (c) s.className = c; scr.appendChild(s); });
    scr.firstChild.textContent = t; el.appendChild(sr); el.appendChild(scr);
  });
  /* typing: the heading types itself out left to right, plain letters only (no random characters),
     and the rest of the line waits invisibly in place so nothing jumps */
  var RUN = 0;
  function scramble(el) {
    var t = el.dataset.text, parts3 = el.lastChild.children, start = performance.now(), dur = 900 + t.length * 30, last = -1e9;
    (function step(now) {
      var k = Math.min(1, (now - start) / dur);
      if (k >= 1 || !motion) { parts3[0].textContent = t; parts3[1].textContent = parts3[2].textContent = ''; return; }
      if (Math.floor(k * t.length) !== last) {
        last = Math.floor(k * t.length);
        var front = Math.floor(k * t.length), run = '';
        for (var j = front; j < Math.min(t.length, front + RUN); j++) run += t[j] === ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0];
        parts3[0].textContent = t.slice(0, front); parts3[1].textContent = run; parts3[2].textContent = t.slice(front + RUN);
      }
      requestAnimationFrame(step);
    })(start);
  }
  if ('IntersectionObserver' in window) {
    var sio = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting && motion) scramble(en.target); }); }, { rootMargin: '0px 0px -10% 0px' });
    scrEls.forEach(function (el) { sio.observe(el); });
  }

  /* ---------- light to dark: the section before pins, the dark section slides up over it ----------
     The dark section carries a pixel New York skyline on its top edge (placeholder until Feifey draws hers).
     To use her drawing: <div class="edge" data-art="assets/doodles/skyline-nyc.png">. */
  /* Each case study has its own edge, picked with <body data-edge="...">:
     skyline (Toilet Delivery, New York), voice (Budgie: a voice wave with budgies perched on it), clouds (Cloudkeeper),
     rail (Taelor: shirts and parcels), desk (Industrious: a shared desk with laptops, mugs and chat),
     museum (Wellcome Collection: the gallery front, framed pictures and audio-guide headphones). */
  function edgeArt(w, theme) {
    var u = 8, H = 14, cols = Math.ceil(w / u), seed = 3, grid = [], y, x, wide = cols >= 100;
    for (y = 0; y < H; y++) { grid.push([]); for (x = 0; x < cols; x++) grid[y].push(0); }
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    function cell(cx, cy) { if (cx >= 0 && cx < cols && cy >= 0 && cy < H) grid[H - 1 - cy][cx] = 1; }   /* cy counts up from the section */
    function box(bx, by, bw, bh) { for (var j = 0; j < bh; j++) for (var i = 0; i < bw; i++) cell(bx + i, by + j); }
    function clear(cx, cy) { if (cx >= 0 && cx < cols && cy >= 0 && cy < H) grid[H - 1 - cy][cx] = 0; }
    function at(f) { return Math.round(cols * f); }
    function stamp(name, cx, by, hollow) {   /* a doodle as a solid silhouette, centred on cx, sitting at height by */
      var rows = S[name], x0 = 99, x1 = -1, y1 = -1;
      rows.forEach(function (r, j) { for (var i = 0; i < r.length; i++) if (r[i] !== '.') { x0 = Math.min(x0, i); x1 = Math.max(x1, i); y1 = Math.max(y1, j); } });
      var left = cx - Math.floor((x1 - x0 + 1) / 2);
      rows.forEach(function (r, j) { for (var i = 0; i < r.length; i++) if (r[i] !== '.' && !(hollow && r[i] === 'o')) cell(left + i - x0, by + (y1 - j)); });
    }
    if (theme === 'voice') {
      var hs = []; for (x = 0; x < cols; x++) hs[x] = x % 2 ? 1 : 2 + Math.round(Math.abs(Math.sin(x * .31) * Math.sin(x * .07)) * 7);
      var birds = wide ? [.16, .5, .84] : [.5];
      birds.forEach(function (f) { for (var k = -8; k <= 8; k++) if (at(f) + k >= 0 && at(f) + k < cols) hs[at(f) + k] = 1; });
      for (x = 0; x < cols; x++) box(x, 0, 1, hs[x]);
      birds.forEach(function (f) { stamp('bird', at(f), 1); });
    } else if (theme === 'clouds') {   /* Cloudkeeper: soft rolling puffs with the cloud unit resting on them */
      var ch = []; for (x = 0; x < cols; x++) ch[x] = 1 + Math.round(Math.abs(Math.sin(x * .19)) * 3);
      var clouds = wide ? [.2, .5, .8] : [.5];
      clouds.forEach(function (f) { for (var k = -9; k <= 9; k++) if (at(f) + k >= 0 && at(f) + k < cols) ch[at(f) + k] = 1; });
      for (x = 0; x < cols; x++) box(x, 0, 1, ch[x]);
      clouds.forEach(function (f) { stamp('cloud', at(f), 1, true); });
    } else if (theme === 'rail') {
      box(0, 0, cols, 1);
      for (var p = 10; p < cols + 10; p += 28) {
        stamp('shirt', p, 1);
        box(p + 12, 1, 9, 4); box(p + 13, 6, 6, 3); clear(p + 16, 2); clear(p + 16, 3); clear(p + 15, 7);   /* two taped parcels */
      }
    } else if (theme === 'desk') {
      box(0, 2, cols, 1);                                  /* the long shared desk */
      for (x = 0; x < cols; x += 24) box(x + 2, 0, 1, 2); /* its legs */
      for (var q = 9; q < cols + 9; q += 24) {
        stamp('laptop', q, 3, true);
        box(q + 10, 3, 3, 3); cell(q + 13, 4); cell(q + 13, 5);                 /* a mug */
        box(q + 15, 9, 6, 3); cell(q + 16, 8);                                   /* a chat bubble over it */
      }
    } else if (theme === 'museum') {
      box(0, 0, cols, 1);
      var m0 = at(.5) - 20;
      box(m0, 1, 40, 1); box(m0 + 1, 2, 38, 1);                                   /* steps */
      for (var c = m0 + 3; c < m0 + 37; c += 5) box(c, 3, 2, 6);                    /* columns */
      box(m0 + 1, 9, 38, 1);
      box(m0 + 2, 10, 36, 1); box(m0 + 7, 11, 26, 1); box(m0 + 12, 12, 16, 1); box(m0 + 17, 13, 6, 1);   /* pediment */
      if (wide) [.12, .88].forEach(function (f) { stamp('headphones', at(f), 1); });
      if (wide) [.3, .7].forEach(function (f) {                                    /* framed pictures on stands */
        var fx = at(f) - 4; box(fx + 3, 1, 1, 3); box(fx, 4, 8, 1); box(fx, 10, 8, 1); box(fx, 4, 1, 7); box(fx + 7, 4, 1, 7); box(fx + 2, 6, 4, 2);
      });
    } else {   /* skyline: New York for Toilet Delivery */
      var heights = []; for (x = 0; x < cols; x++) heights[x] = 1 + Math.floor(rnd() * 3);
      var tower = function (t, prof) { prof.forEach(function (v, k) { if (t + k >= 0 && t + k < cols) heights[t + k] = Math.max(heights[t + k], v); }); };
      tower(at(.14), [5, 7, 7, 8, 9, 10, 12, 10, 9, 8, 7, 7, 5]);   /* Empire State: setbacks and mast */
      tower(at(.48), [6, 7, 8, 9, 10, 11, 12, 11, 10, 9, 8, 7, 6]); /* Chrysler: stepped crown and spire */
      tower(at(.80), [5, 8, 9, 10, 10, 12, 10, 10, 9, 8, 5]);      /* One World Trade: tapering tower */
      for (x = 0; x < cols; x++) box(x, 0, 1, heights[x]);
    }
    var out = '';
    for (y = 0; y < H; y++) for (x = 0; x < cols; x++) {
      if (!grid[y][x]) continue; var run = 1; while (x + run < cols && grid[y][x + run]) run++;
      out += '<rect x="' + (x * u) + '" y="' + (y * u) + '" width="' + (run * u) + '" height="' + u + '"/>'; x += run - 1;
    }
    return '<svg viewBox="0 0 ' + (cols * u) + ' ' + (H * u) + '" preserveAspectRatio="none" aria-hidden="true" focusable="false">' + out + '</svg>';
  }
  var edges = $$('.edge'), edgeTheme = document.body.dataset.edge || 'skyline';
  function paintEdges() { edges.forEach(function (e) { e.innerHTML = e.dataset.art ? '<img src="' + e.dataset.art + '" alt="">' : edgeArt(e.clientWidth || innerWidth, e.dataset.edge || edgeTheme); }); }
  /* a pinned section stays put once its bottom reaches the bottom of the screen */
  var pins = $$('.pin');
  function pinTops() {
    var barH = ($('.bar--top') || { offsetHeight: 0 }).offsetHeight;
    pins.forEach(function (p) { p.style.setProperty('--pin-top', Math.min(barH, innerHeight - p.offsetHeight) + 'px'); });
  }
  /* keyboard users: never leave focus hidden under the sheet that slid over a pinned section */
  document.addEventListener('focusin', function (e) {
    var pin = motion && e.target.closest && e.target.closest('.pin'); if (!pin) return;
    var next = pin.nextElementSibling; if (!next) return;
    var cover = next.getBoundingClientRect().top - 120, r = e.target.getBoundingClientRect();
    if (r.bottom > cover) scrollBy(0, -(r.bottom - cover + 24));
  });

  /* ---------- dark to light: the screen pins, and a light opening grows from the cursor as you scroll ----------
     The opening is see-through, so the same doodle flock shows inside it. Under Motion off it is a still dithered band. */
  var BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  var stages = $$('.reveal'), focal = null, lastP = -1;

  /* ---------- statement after the opening (like yoyu): once the screen is light, one line types out in the
     middle while two pixel characters walk in from the screen edges and close in around it.
     Scroll-driven, so it plays backwards too. The line repeats copy from the next section, so it is aria-hidden. */
  /* Each case study picks its own pair with data-who on .reveal__say (left, then right).
     A trailing "~" mirrors a drawing so both characters face the line. */
  var OPEN_END = .45, SAY_CHARS = ['face', 'robot'];
  function ease(k) { k = Math.max(0, Math.min(1, k)); return 1 - Math.pow(1 - k, 3); }
  stages.forEach(function (st) {
    var say = $('.reveal__say', st); if (!say) return;
    var pair = say.dataset.who ? say.dataset.who.split(/\s+/) : SAY_CHARS, sw = $('.say__wait', say);
    /* set the statement like a typographer: lines break at sentences, then at commas (short phrases between commas
       stay whole), and no line ends with one word alone */
    if (sw) sw.textContent = sw.textContent.split('\n').map(function (ln) {
      if (ln.indexOf(', ') > 0) ln = ln.split(', ').map(function (ph) { return ph.split(' ').length <= 3 ? ph.replace(/ /g, '\u00A0') : ph; }).join(', ');
      return ln.replace(/ (\S+)$/, '\u00A0$1');
    }).join('\n');
    $$('.say__who', say).forEach(function (c, i) {
      var spec = pair[i] || SAY_CHARS[i] || 'face', flip = /~$/.test(spec), name = spec.replace(/~$/, '');
      if (!S[name]) name = SAY_CHARS[i] || 'face';
      var rows = S[name], g2 = c.getContext('2d');
      c.width = rows[0].length; c.height = rows.length;
      if (flip) { g2.translate(c.width, 0); g2.scale(-1, 1); }
      drawSprite(g2, name, 0, 0, 1, '#111118');
    });
  });
  function paintSay(st, whole) {
    var say = $('.reveal__say', st); if (!say) return;
    var txt = $('.say__txt', say), done = $('.say__done', say), wait = $('.say__wait', say), who = $$('.say__who', say), marks = $$('.say__mark', say);
    /* tie the last two words of each line of the statement together, so no word ends up alone */
    var full = txt.dataset.text || (txt.dataset.text = (done.textContent + wait.textContent).replace(/ (\S+)(?=\n|$)/g, '\u00A0$1'));
    var walk = ease((whole - OPEN_END) / .3), type = Math.max(0, Math.min(1, (whole - OPEN_END - .08) / .3));
    say.style.opacity = whole > OPEN_END * .8 ? 1 : 0;
    var n = Math.round(type * full.length);
    if (done.textContent.length !== n) { done.textContent = full.slice(0, n); wait.textContent = full.slice(n); }
    marks.forEach(function (m) { m.style.opacity = type > 0 ? 1 : 0; });
    /* each character starts just off its screen edge and stops beside the line */
    var line = $('.say__line', say).getBoundingClientRect(), gap = innerWidth < 600 ? 6 : 24;
    who.forEach(function (c, i) {
      var cw = c.getBoundingClientRect().width, start = i ? innerWidth : -cw, end = i ? line.right + gap : line.left - gap - cw;
      c.style.transform = 'translateX(' + Math.round(start + (end - start) * walk) + 'px)';
    });
  }
  function revealLive() { if (!motion || !stages.length) return false; var r = stages[0].getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }
  function paintReveal(force) {
    stages.forEach(function (st) {
      var cv = $('canvas', st); if (!cv) return;
      var u = 8, w = Math.ceil(cv.clientWidth / u), h = Math.ceil(cv.clientHeight / u); if (!w || !h) return;
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; force = true; }
      var g = cv.getContext('2d');
      if (!motion) { /* still band: dark at the top, light at the bottom, ordered dither */
        g.fillStyle = '#111118'; g.fillRect(0, 0, w, h); g.fillStyle = '#FFFFFF';
        for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) if (y / h * 16 > BAYER[(y % 4) * 4 + (x % 4)] + .5) g.fillRect(x, y, 1, 1);
        return;
      }
      var r = st.getBoundingClientRect(), span = Math.max(1, r.height - innerHeight);
      var whole = Math.max(0, Math.min(1, -r.top / span));
      paintSay(st, whole);
      var p = Math.min(1, whole / OPEN_END);   /* the opening uses the first part of the scroll, the statement the rest */
      var want = ptr ? { x: ptr.x / u, y: ptr.y / u } : { x: w / 2, y: h * .58 };
      if (!focal || p === 0) focal = { x: want.x, y: want.y };
      focal.x += (want.x - focal.x) * .06; focal.y += (want.y - focal.y) * .06;
      var key = p.toFixed(3) + '|' + Math.round(focal.x) + '|' + Math.round(focal.y) + '|' + Math.floor(performance.now() / 120);
      if (!force && key === lastP) return; lastP = key;
      var img = g.createImageData(w, h), d = img.data, R = Math.pow(p, 1.4) * Math.hypot(w, h) * 1.7, t = performance.now() / 1400;
      /* grey steps around the edge of the opening, like yoyu's smoke */
      var LV = [[17, 17, 24, 255], [58, 58, 68, 255], [138, 138, 150, 255], [214, 214, 222, 255]];
      for (var y2 = 0; y2 < h; y2++) for (var x2 = 0; x2 < w; x2++) {
        var dx = x2 - focal.x, dy = y2 - focal.y, a = Math.atan2(dy, dx);
        var wob = 1 + .10 * Math.sin(3 * a + t) + .06 * Math.sin(7 * a - t * 1.3) + .04 * Math.sin(13 * a + 2);
        var v = R <= 0 ? -1 : 1 - Math.hypot(dx, dy) / (R * wob), i4 = (y2 * w + x2) * 4, c;
        if (v > .24) { d[i4 + 3] = 0; continue; }       /* fully open: see straight through to the page */
        c = v > .14 ? LV[3] : v > .06 ? LV[2] : v > 0 ? LV[1] : LV[0];
        d[i4] = c[0]; d[i4 + 1] = c[1]; d[i4 + 2] = c[2]; d[i4 + 3] = 255;
      }
      g.putImageData(img, 0, 0);
    });
  }

  var scrollRaf = 0;
  addEventListener('scroll', function () { if (!scrollRaf) scrollRaf = requestAnimationFrame(function () { scrollRaf = 0; requestDraw(); }); }, { passive: true });
  function relayout() { size(); makeFlock(); paintEdges(); pinTops(); paintReveal(true); requestDraw(); }
  relayout();
  addEventListener('resize', relayout);
  addEventListener('load', function () { pinTops(); requestDraw(); });
  if (document.fonts) document.fonts.ready.then(function () { pinTops(); requestDraw(); });
  if (window.ResizeObserver) { var ro = new ResizeObserver(pinTops); pins.forEach(function (p) { ro.observe(p); }); }

  /* ---------- media viewer: every image and video opens larger ---------- */
  var main = $('#main'), openers = [];
  $$('main img').forEach(function (img) {
    /* skip pictures inside links (project tiles navigate) and inside buttons (Creatives pieces open themselves, below) */
    if (img.closest('.next, a, button, .award') || !img.alt) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'zoom';
    img.parentNode.insertBefore(b, img); b.appendChild(img);
    b.insertAdjacentHTML('beforeend', '<span class="sr"> (view larger)</span><span class="zoom__tag" aria-hidden="true">' + svgOf('expand') + '</span>');
    b._media = img;
  });
  $$('main video').forEach(function (v) {
    var w = document.createElement('div'); w.className = 'vwrap';
    v.parentNode.insertBefore(w, v); w.appendChild(v);
    var b = document.createElement('button'); b.type = 'button'; b.className = 'vzoom';
    b.setAttribute('aria-label', 'View larger: ' + (v.getAttribute('aria-label') || 'video'));
    b.innerHTML = svgOf('expand'); w.appendChild(b); b._media = v;
  });
  $$('main .piece').forEach(function (p) { p._media = $('img', p); });
  openers = $$('main .zoom, main .vzoom, main .piece');
  var dlg = null, at = 0, back = null;
  function buildViewer() {
    dlg = document.createElement('dialog'); dlg.className = 'viewer'; dlg.setAttribute('aria-label', 'Media viewer');
    dlg.innerHTML = '<div class="viewer__top"><p class="label viewer__count"></p><button type="button" class="btn btn--ghost viewer__close">Close</button></div>' +
      '<div class="viewer__stage"></div>' +
      '<div class="viewer__foot"><button type="button" class="btn btn--ghost viewer__prev">Previous</button><p class="viewer__cap"></p><button type="button" class="btn btn--ghost viewer__next">Next</button></div>';
    document.body.appendChild(dlg);
    $('.viewer__close', dlg).addEventListener('click', function () { dlg.close(); });
    $('.viewer__prev', dlg).addEventListener('click', function () { show(at - 1); });
    $('.viewer__next', dlg).addEventListener('click', function () { show(at + 1); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.classList.contains('viewer__stage')) dlg.close(); });
    dlg.addEventListener('keydown', function (e) {
      if (e.target.tagName === 'VIDEO') return;            /* arrows seek inside a video */
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(at - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(at + 1); }
    });
    dlg.addEventListener('close', function () { $('.viewer__stage', dlg).innerHTML = ''; if (back) back.focus(); });
  }
  function show(i) {
    var n = openers.length; at = (i + n) % n;
    var m = openers[at]._media, stage = $('.viewer__stage', dlg), el;
    if (m.tagName === 'VIDEO') {
      el = document.createElement('video');
      ['src', 'poster', 'aria-label'].forEach(function (a) { if (m.getAttribute(a)) el.setAttribute(a, m.getAttribute(a)); });
      el.controls = true; el.muted = true; el.loop = true; el.playsInline = true;
    } else {
      el = document.createElement('img'); el.src = m.dataset.full || m.currentSrc || m.src; el.alt = m.alt;
    }
    stage.innerHTML = ''; stage.appendChild(el);
    var fig = m.closest('figure'), cap = fig && $('figcaption', fig), o = openers[at];
    $('.viewer__cap', dlg).textContent = o.dataset.title ? o.dataset.title + ', ' + o.dataset.kind + '. ' + (m.alt || '') : cap ? cap.textContent.replace(/^\d+/, '').trim() + '. ' + (m.alt || '') : (m.alt || m.getAttribute('aria-label') || '');
    $('.viewer__count', dlg).textContent = (at + 1) + ' of ' + n;
    $('.viewer__prev', dlg).disabled = $('.viewer__next', dlg).disabled = n < 2;
  }
  openers.forEach(function (b, i) {
    b.addEventListener('click', function () {
      if (!dlg) buildViewer(); back = b; show(i);
      if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
      $('.viewer__close', dlg).focus();
    });
  });

  /* ---------- reveal: images build in from pixels the first time you reach them ---------- */
  function pixelIn(img) {
    var r = img.getBoundingClientRect(); if (!r.width) return;
    var wrap = img.parentElement, cv = document.createElement('canvas'); cv.className = 'px-cover'; cv.setAttribute('aria-hidden', 'true');
    var u = 16, w = Math.ceil(r.width / u), h = Math.ceil(r.height / u); cv.width = w; cv.height = h;
    cv.style.left = img.offsetLeft + 'px'; cv.style.top = img.offsetTop + 'px'; cv.style.width = r.width + 'px'; cv.style.height = r.height + 'px';
    var g = cv.getContext('2d'), bgc = getComputedStyle(wrap).backgroundColor; g.fillStyle = /rgba\(0, 0, 0, 0\)/.test(bgc) ? '#FFFFFF' : bgc; g.fillRect(0, 0, w, h);
    if (getComputedStyle(wrap).position === 'static') wrap.style.position = 'relative';
    wrap.appendChild(cv);
    var cells = []; for (var i = 0; i < w * h; i++) cells.push(i); cells.sort(function () { return Math.random() - .5; });
    var start = performance.now(), dur = 560;
    (function step(now) { var n = Math.floor(Math.min(1, (now - start) / dur) * cells.length); for (var k = step.done || 0; k < n; k++) g.clearRect(cells[k] % w, Math.floor(cells[k] / w), 1, 1); step.done = n; if (n < cells.length) requestAnimationFrame(step); else cv.remove(); })(start);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (!en.isIntersecting) return; io.unobserve(en.target); if (motion) pixelIn(en.target); });
    }, { rootMargin: '0px 0px -12% 0px' });
    $$('main .px').forEach(function (img) { if (img.getBoundingClientRect().top > innerHeight) io.observe(img); });
  }

  /* ---------- case-study contents bar: mark the current section ---------- */
  var toc = $$('#toc a');
  if (toc.length && 'IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (es) { es.forEach(function (en) { if (!en.isIntersecting) return; toc.forEach(function (a) { if (a.getAttribute('href') === '#' + en.target.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); }); }, { rootMargin: '-40% 0px -55% 0px' });
    toc.forEach(function (a) { var s = $(a.getAttribute('href')); if (s) spy.observe(s); });
  }

  /* ---------- keep content clear of the top bar, whatever its height (wraps at 320px and at 200% zoom) ---------- */
  var topBar = $('.bar--top');
  function syncBar() { if (topBar) root.style.setProperty('--bar-h', topBar.offsetHeight + 'px'); }
  syncBar();
  if (window.ResizeObserver && topBar) new ResizeObserver(syncBar).observe(topBar);

  /* ---------- home: fun fact. Click the fact itself for the next one; it types out under Motion on.
     Screen readers get the whole fact at once from a hidden copy, announced politely. ---------- */
  var FACTS = [
    'I shoot 35mm film on my days off.',
    'I run on boba and sweets.',
    'Taipei raised me, London trained me, New York keeps me busy.',
    'I started in graphic design, and I still check every pixel.',
    'I ask "why" a lot. Sorry in advance.',
    'Just follow the sound of my laugh, then you\'ll find me.'
  ];
  /* Under Motion on a fact types out, waits, erases and the next one types. Pause typing stops that. */
  var factBtn = $('#fact-next'), factTyped = $('#fact-typed'), factFull = $('#fact-full'), factPause = $('#fact-pause'), fi = 0, factTimer = 0, factPaused = false;
  function renderFact() {
    clearTimeout(factTimer); factFull.textContent = FACTS[fi];
    if (!motion || factPaused) { factTyped.textContent = FACTS[fi]; return; }
    factTyped.textContent = ''; typeFact(0);
  }
  function typeFact(n) {
    var t = FACTS[fi]; factTyped.textContent = t.slice(0, n);
    if (n < t.length) factTimer = setTimeout(function () { typeFact(n + 1); }, 42);
    else factTimer = setTimeout(function () { eraseFact(t.length); }, 2800);
  }
  function eraseFact(n) {
    factTyped.textContent = FACTS[fi].slice(0, n);
    if (n > 0) factTimer = setTimeout(function () { eraseFact(n - 1); }, 16);
    else { fi = (fi + 1) % FACTS.length; factFull.textContent = FACTS[fi]; factTimer = setTimeout(function () { typeFact(0); }, 300); }
  }
  if (factBtn && factTyped) {
    renderFact();
    factBtn.addEventListener('click', function () { fi = (fi + 1) % FACTS.length; renderFact(); });
    if (factPause) factPause.addEventListener('click', function () {
      factPaused = !factPaused; factPause.setAttribute('aria-pressed', String(factPaused));
      factPause.textContent = factPaused ? 'Play typing' : 'Pause typing'; renderFact();
    });
    document.addEventListener('fw:motion', renderFact);
  }

  /* ---------- home: her face peeks at the cursor (decoration, Motion on only) ---------- */
  var face = $('#face'), pupils = face ? $$('.pupil', face) : [];
  if (face && fine) addEventListener('pointermove', function (e) {
    pupils.forEach(function (p) {
      if (!motion) { p.setAttribute('transform', ''); return; }
      var r = p.parentNode.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, a = Math.atan2(e.clientY - cy, e.clientX - cx);
      var d = Math.min(8, Math.hypot(e.clientX - cx, e.clientY - cy) / 30);
      p.setAttribute('transform', 'translate(' + (Math.cos(a) * d).toFixed(1) + ' ' + (Math.sin(a) * d).toFixed(1) + ')');
    });
  }, { passive: true });

  /* ---------- footer: the big "Design for good" is playable (after havu.cc's footer) ----------
     The words are always drawn as a grid of square tiles. Press Play and they become bricks: launch the ball,
     keep it up with the paddle, break the tiles. Clear every tile and the board spells "Let's connect", which
     stays until you play again. Nothing moves until you press Play; Close (or Esc) stops the game.
     The heading ("Let's connect") stays real text for screen readers the whole time. */
  var footT = $('.foot__title');
  if (footT) (function () {
    var TEXT = footT.textContent.trim(), WORD = footT.dataset.word || TEXT, BALLS = 3, won = false, appear = 0, rank = null;
    var stage = document.createElement('div'); stage.className = 'game';
    footT.parentNode.insertBefore(stage, footT);
    stage.innerHTML = '<p class="game__stats" aria-hidden="true" hidden><span>Broken <b class="game__n">0</b></span><span>Balls <b class="game__b">3</b></span></p>' +
      '<div class="game__board"><canvas class="game__cv" aria-hidden="true"></canvas><p class="game__hint" id="game-hint" hidden>Click or press ↑ to launch. Drag or use ← → to move the paddle.</p></div>' +
      '<div class="game__ctrl"><button type="button" class="game__btn" aria-label="Play the ' + WORD + ' game"><span class="game__ico" aria-hidden="true">▶</span>Play</button><button type="button" class="game__btn game__again" hidden><span class="game__ico" aria-hidden="true">\u21BB</span>Play again</button></div>' +
      '<p class="sr" aria-live="polite"></p>';
    stage.insertBefore(footT, stage.firstChild); footT.classList.add('sr');
    var cv = $('.game__cv', stage), g = cv.getContext('2d'), board = $('.game__board', stage), hint = $('.game__hint', stage);
    var stats = $('.game__stats', stage), nEl = $('.game__n', stage), bEl = $('.game__b', stage), btn = $('.game__btn', stage), again = $('.game__again', stage), live = $('.sr[aria-live]', stage);
    var W = 0, H = 0, wordH = 0, u = 8, cols = 0, rows = 0, ox = 0, tiles = null, total = 0, broken = 0, balls = BALLS;
    var playing = false, launched = false, over = false, pad = null, ball = null, keys = {}, bits = [], raf2 = 0, last = 0, seen = true;
    var ink = '#111118', blue = '#3366FF';

    /* the words as tiles, from a small 8 x 12 tile alphabet with even two-tile strokes (capitals, like havu) */
    var GLYPH = {
      L: ['##......','##......','##......','##......','##......','##......','##......','##......','##......','##......','########','########'],
      E: ['########','########','##......','##......','##......','#######.','#######.','##......','##......','##......','########','########'],
      T: ['########','########','...##...','...##...','...##...','...##...','...##...','...##...','...##...','...##...','...##...','...##...'],
      S: ['.#######','########','##......','##......','##......','#######.','.#######','......##','......##','......##','########','#######.'],
      C: ['.#######','########','##......','##......','##......','##......','##......','##......','##......','##......','########','.#######'],
      O: ['.######.','########','##....##','##....##','##....##','##....##','##....##','##....##','##....##','##....##','########','.######.'],
      N: ['##....##','###...##','###...##','####..##','##.#..##','##.##.##','##..#.##','##..####','##...###','##...###','##....##','##....##'],
      D: ['######..','#######.','##...###','##....##','##....##','##....##','##....##','##....##','##....##','##...###','#######.','######..'],
      G: ['.#######','########','##......','##......','##......','##..####','##..####','##....##','##....##','##....##','########','.#######'],
      F: ['########','########','##......','##......','##......','#######.','#######.','##......','##......','##......','##......','##......'],
      R: ['#######.','########','##....##','##....##','##....##','########','#######.','##..##..','##...##.','##...##.','##....##','##....##'],
      I: ['##','##','##','##','##','##','##','##','##','##','##','##'],
      "'": ['##','##','##','.#','..','..','..','..','..','..','..','..'],
      ' ': ['...','...','...','...','...','...','...','...','...','...','...','...']
    };
    function lineWidth(l) { var w = 0; for (var i = 0; i < l.length; i++) w += (GLYPH[l[i]] || GLYPH[' '])[0].length + (i < l.length - 1 ? 2 : 0); return w; }
    function layout() {
      W = board.clientWidth; if (!W) return;
      var word = (won ? TEXT : WORD).toUpperCase().replace(/[‘’]/g, "'"), lines = [word];
      if (Math.floor(W / lineWidth(word)) < 6 && word.indexOf(' ') > 0) {
        /* too small on one line: break into two lines as even as possible ("DESIGN / FOR GOOD"), and only
           into one word a line if two lines are still too wide */
        var ws = word.split(' '), best = null;
        for (var k = 1; k < ws.length; k++) {
          var two = [ws.slice(0, k).join(' '), ws.slice(k).join(' ')], m = Math.max(lineWidth(two[0]), lineWidth(two[1]));
          if (!best || m < best.m) best = { l: two, m: m };
        }
        lines = Math.floor(W / best.m) >= 6 ? best.l : ws;
      }
      var wide = Math.max.apply(null, lines.map(lineWidth));
      u = Math.max(3, Math.min(14, Math.floor(W / wide)));
      cols = Math.floor(W / u); rows = lines.length * 12 + (lines.length - 1) * 3;
      tiles = new Uint8Array(cols * rows); total = 0;
      lines.forEach(function (l, li) {
        var x = Math.floor((cols - lineWidth(l)) / 2), y0 = li * 15;
        for (var i = 0; i < l.length; i++) {
          var gl = GLYPH[l[i]] || GLYPH[' '];
          gl.forEach(function (r, j) { for (var k = 0; k < r.length; k++) if (r[k] === '#') { tiles[(y0 + j) * cols + x + k] = 1; total++; } });
          x += gl[0].length + 2;
        }
      });
      ox = Math.floor((W - cols * u) / 2);
      wordH = rows * u;
      /* for the "Let's connect" reveal: each tile gets a random place in line to appear */
      rank = new Float32Array(cols * rows); for (var q = 0; q < rank.length; q++) rank[q] = Math.random();
    }
    function size() {
      H = wordH + (playing ? Math.round(Math.min(260, Math.max(180, W * .22))) : 0);
      var dpr = Math.min(2, devicePixelRatio || 1);
      cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      hint.style.top = (wordH + Math.round((H - wordH) * .3)) + 'px';
    }
    function paint() {
      g.clearRect(0, 0, W, H); g.fillStyle = ink;
      var t = Math.max(1, u - 1);                                /* a hairline gap between tiles */
      var shown = appear ? Math.min(1, (performance.now() - appear) / 1100) : 1;
      if (shown >= 1) appear = 0;
      for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) if (tiles[y * cols + x] && rank[y * cols + x] <= shown) g.fillRect(ox + x * u, y * u, t, t);
      if (!playing) return;
      g.fillStyle = blue;
      bits = bits.filter(function (b) { b.t += 16; b.y += b.vy * 16; b.vy += .012; g.globalAlpha = Math.max(0, 1 - b.t / 520); g.fillRect(b.x, b.y, t, t); return b.t < 520; });
      g.globalAlpha = 1;
      g.fillStyle = ink; g.fillRect(Math.round(pad.x), pad.y, pad.w, pad.h);
      if (!over) { g.fillStyle = blue; g.beginPath(); g.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2); g.fill(); }
    }
    function idle() { layout(); size(); paint(); }

    function ready() { launched = false; ball = { x: pad.x + pad.w / 2, y: pad.y - 6, r: 5, vx: 0, vy: 0 }; hint.hidden = false; }
    function launch() {
      if (!playing || launched || over) return;
      launched = true; hint.hidden = true;
      var sp = Math.max(360, W * .42) / 1000, a = (-60 - Math.random() * 60) * Math.PI / 180;
      ball.vx = Math.cos(a) * sp; ball.vy = Math.sin(a) * sp;
    }
    function tileAt(px, py) { var x = Math.floor((px - ox) / u), y = Math.floor(py / u); return (x >= 0 && y >= 0 && x < cols && y < rows && tiles[y * cols + x]) ? y * cols + x : -1; }
    function smash(i) {
      tiles[i] = 0; broken++; nEl.textContent = broken;
      if (motion) bits.push({ x: ox + (i % cols) * u, y: Math.floor(i / cols) * u, vy: .04 + Math.random() * .08, t: 0 });
    }
    function hits() {   /* check the ball's edges against the tiles; returns which way to bounce */
      var r = ball.r, sx = 0, sy = 0, i;
      if ((i = tileAt(ball.x - r, ball.y)) >= 0) { smash(i); sx = 1; }
      if ((i = tileAt(ball.x + r, ball.y)) >= 0) { smash(i); sx = 1; }
      if ((i = tileAt(ball.x, ball.y - r)) >= 0) { smash(i); sy = 1; }
      if ((i = tileAt(ball.x, ball.y + r)) >= 0) { smash(i); sy = 1; }
      return { x: sx, y: sy };
    }
    function step(dt) {
      var sp = .75 * dt;
      if (keys.ArrowLeft) pad.x -= sp; if (keys.ArrowRight) pad.x += sp;
      pad.x = Math.max(0, Math.min(W - pad.w, pad.x));
      if (!launched) { ball.x = pad.x + pad.w / 2; return; }
      ball.x += ball.vx * dt; ball.y += ball.vy * dt;
      if (ball.x < ball.r) { ball.x = ball.r; ball.vx = Math.abs(ball.vx); }
      if (ball.x > W - ball.r) { ball.x = W - ball.r; ball.vx = -Math.abs(ball.vx); }
      if (ball.y < ball.r) { ball.y = ball.r; ball.vy = Math.abs(ball.vy); }
      var h = hits(); if (h.x) ball.vx *= -1; if (h.y) ball.vy *= -1;
      if (ball.vy > 0 && ball.y + ball.r >= pad.y && ball.y + ball.r <= pad.y + pad.h + 10 && ball.x > pad.x - ball.r && ball.x < pad.x + pad.w + ball.r) {
        var f = (ball.x - (pad.x + pad.w / 2)) / (pad.w / 2), s = Math.min(Math.hypot(ball.vx, ball.vy) * 1.02, 1.1), a = (-90 + Math.max(-1, Math.min(1, f)) * 60) * Math.PI / 180;
        ball.vx = Math.cos(a) * s; ball.vy = Math.sin(a) * s; ball.y = pad.y - ball.r;
      }
      if (broken >= total) { win(); return; }
      if (ball.y - ball.r > H) {
        balls--; bEl.textContent = balls;
        if (balls <= 0) end('Out of balls. You broke ' + broken + ' of ' + total + ' tiles.');
        else ready();
      }
    }
    function end(msg) {
      over = true; launched = false; hint.hidden = false; hint.textContent = msg;
      live.textContent = msg; btn.innerHTML = '<span class="game__ico" aria-hidden="true">↻</span>Play again'; btn.setAttribute('aria-label', 'Play again');
    }
    function win() {
      /* the reward: the cleared board fills back in, tile by tile, as "Let's connect" */
      won = true; bits = [];
      layout(); size(); pad.y = H - 20;
      appear = motion ? performance.now() : 0;
      end('You cleared it! Let’s connect.');
      live.textContent = 'You broke every tile. The board now reads Let’s connect.';
    }
    function loop(now) {
      var dt = Math.min(32, now - last); last = now;
      if (seen) { if (!over) step(dt); paint(); }
      if (playing) raf2 = requestAnimationFrame(loop);
    }
    function start() {
      again.hidden = true; playing = true; over = false; won = false; appear = 0; broken = 0; balls = BALLS; nEl.textContent = 0; bEl.textContent = balls; bits = [];
      hint.textContent = 'Click or press ↑ to launch. Drag or use ← → to move the paddle.';
      layout(); size();
      pad = { w: Math.round(Math.min(160, Math.max(96, W * .16))), h: 8, x: 0, y: H - 20 }; pad.x = (W - pad.w) / 2;
      ready(); stats.hidden = false; cv.dataset.cursor = 'none'; stage.classList.add('is-playing');
      setPlayBtn(true);
      live.textContent = 'Game on. The letters are tiles now. Press the up arrow to launch the ball, left and right arrows to move the paddle, Escape to close.';
      last = performance.now(); cancelAnimationFrame(raf2); raf2 = requestAnimationFrame(loop);
    }
    function stop() {
      again.hidden = true; playing = false; over = false; launched = false; cancelAnimationFrame(raf2); keys = {}; bits = [];
      stats.hidden = true; hint.hidden = true; delete cv.dataset.cursor; stage.classList.remove('is-playing');
      setPlayBtn(false); idle(); live.textContent = won ? 'Game closed.' : 'Game closed. The words are back.';
    }
    function setPlayBtn(on) {
      btn.innerHTML = on ? '<span class="game__ico" aria-hidden="true">✕</span>Close' : '<span class="game__ico" aria-hidden="true">▶</span>Play';
      btn.setAttribute('aria-label', on ? 'Close the game' : 'Play the ' + WORD + ' game');
    }
    btn.addEventListener('click', function () { if (playing) stop(); else start(); });
    again.addEventListener('click', function () { start(); btn.focus(); });
    board.addEventListener('click', function () { launch(); });
    board.addEventListener('pointermove', function (e) { if (!playing) return; var r = board.getBoundingClientRect(); pad.x = e.clientX - r.left - pad.w / 2; });
    board.addEventListener('pointerdown', function (e) { if (!playing) return; var r = board.getBoundingClientRect(); pad.x = e.clientX - r.left - pad.w / 2; });
    addEventListener('keydown', function (e) {
      if (!playing) return;
      if (e.key === 'Escape') { stop(); btn.focus(); return; }
      if (e.key === 'ArrowUp') { launch(); e.preventDefault(); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { keys[e.key] = true; e.preventDefault(); }
    });
    addEventListener('keyup', function (e) { delete keys[e.key]; });
    var lastW = innerWidth;
    addEventListener('resize', function () { if (innerWidth === lastW) return; lastW = innerWidth; if (playing) stop(); else idle(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; last = performance.now(); }).observe(stage);
    (document.fonts && document.fonts.load ? document.fonts.load('100px "Geist Pixel"').then(idle, idle) : Promise.resolve().then(idle));
    idle();
  })();

  /* ---------- no lonely last words ----------
     After layout, if a paragraph or heading ends with one word alone on its line, tie that word to the one
     before it (a no-break space), but only when the pair still fits the column. Re-checked when the width
     changes. Screen readers read it the same. */
  var TIDY = 'main p, main li, main dd, main dt, main figcaption, main blockquote, main h1, main h2, main h3, main td, main .card > span, main .card > b, footer p, footer h2';
  var tidied = [];
  function tidyOne(el) {
    if (!el.offsetWidth || el.closest('.say__line, .fact, .sr, .game') || el.querySelector('p, li, div, ul, ol')) return;
    var tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n, lastNode = null;
    while ((n = tw.nextNode())) if (n.data.trim()) lastNode = n;
    if (!lastNode) return;
    var d = lastNode.data, end = d.replace(/\s+$/, '').length, sp = d.lastIndexOf(' ', end - 1);
    if (sp <= 0) return;
    var st = d.lastIndexOf(' ', sp - 1) + 1;            /* start of the word before the last one */
    var r1 = document.createRange(); r1.setStart(lastNode, sp + 1); r1.setEnd(lastNode, end);
    var r0 = document.createRange(); r0.setStart(lastNode, Math.max(st, sp - 1)); r0.setEnd(lastNode, sp);
    var a = r0.getClientRects(), b = r1.getClientRects(); if (!a.length || !b.length) return;
    if (b[0].top - a[a.length - 1].top < 4) return;        /* the last word shares its line: fine */
    lastNode.data = d.slice(0, sp) + ' ' + d.slice(sp + 1);
    var u2 = document.createRange(); u2.setStart(lastNode, st); u2.setEnd(lastNode, end);
    var ur = u2.getBoundingClientRect(), er = el.getBoundingClientRect();
    if (ur.right > er.right + 1 || ur.left < er.left - 1) { lastNode.data = d; return; }   /* would not fit: leave it */
    tidied.push({ node: lastNode, i: sp });
  }
  function tidyAll() {
    tidied.forEach(function (t) { var d = t.node.data; if (d.charAt(t.i) === ' ') t.node.data = d.slice(0, t.i) + ' ' + d.slice(t.i + 1); });
    tidied = []; var done = new WeakSet();
    /* a fix in one table cell can re-wrap its neighbours, so go round until nothing changes (three rounds at most) */
    for (var pass = 0; pass < 3; pass++) {
      var before = tidied.length;
      $$(TIDY).forEach(function (el) { if (done.has(el)) return; var k = tidied.length; try { tidyOne(el); } catch (e) {} if (tidied.length > k) done.add(el); });
      if (tidied.length === before) break;
    }
  }
  var tidyW = innerWidth, tidyT = 0;
  addEventListener('resize', function () { if (innerWidth === tidyW) return; tidyW = innerWidth; clearTimeout(tidyT); tidyT = setTimeout(tidyAll, 150); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(tidyAll); else tidyAll();
  window.fwTidy = tidyAll;
  addEventListener('load', tidyAll);   /* again once fonts and images have settled the layout */
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', function () { clearTimeout(tidyT); tidyT = setTimeout(tidyAll, 60); });

  /* ---------- skip link focuses main ---------- */
  var skip = $('.skip');
  if (skip && main) skip.addEventListener('click', function (e) { e.preventDefault(); main.focus(); main.scrollIntoView(); });

  /* ---------- Work dropdown in the top bar ---------- */
  (function () {
    var btn = $('#work-btn'), menu = $('#work-menu');
    if (!btn || !menu) return;
    var box = btn.parentNode;
    function close(refocus) { if (menu.hidden) return; menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (refocus) btn.focus(); }
    btn.addEventListener('click', function () { var open = menu.hidden; menu.hidden = !open; btn.setAttribute('aria-expanded', String(open)); });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { close(true); return; }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        var links = $$('a', menu), i = links.indexOf(document.activeElement);
        if (menu.hidden) { btn.click(); i = -1; }
        e.preventDefault();
        i = e.key === 'ArrowDown' ? (i + 1) % links.length : (i <= 0 ? links.length - 1 : i - 1);
        links[i].focus();
      }
    });
    box.addEventListener('focusout', function (e) { if (e.relatedTarget && !box.contains(e.relatedTarget)) close(false); });
    document.addEventListener('click', function (e) { if (!box.contains(e.target)) close(false); });
  })();
})();
