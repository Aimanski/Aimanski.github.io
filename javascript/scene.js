/* Pixel landscape behind the page: day in light mode, night in dark mode.
   Everything is drawn on a tiny canvas and scaled up, so every pixel stays sharp. */
(() => {
  const canvas = document.getElementById('scene');
  const heroSide = document.getElementById('heroSide');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const GROUND = 10;

  const THEMES = {
    day: {
      sky: ['#A9D9F5', '#B9E1F8', '#CBEAFA', '#DDF2FB'],
      far: '#9CCFD0', mid: '#74B58E', midDark: '#5FA27C',
      grass: '#4E9A51', grassLight: '#76BE5B', dirt: '#8A5A3C', dirtDark: '#6E452E',
      leaf: '#3B8049', leafLight: '#59A05A', trunk: '#6E452E',
      wall: '#F3E3C3', roof: '#C8553D', roofDark: '#9F3F2E', door: '#6E452E', glass: '#7CC4E8'
    },
    night: {
      sky: ['#15132A', '#1A1836', '#211F45', '#2A2755'],
      far: '#2C2C5C', mid: '#25304F', midDark: '#1F2843',
      grass: '#234A43', grassLight: '#32655A', dirt: '#3A2B3A', dirtDark: '#2C2030',
      leaf: '#1C3B3C', leafLight: '#285350', trunk: '#33252F',
      wall: '#5B5576', roof: '#5A2F4A', roofDark: '#43233A', door: '#33252F', glass: '#FFD166'
    }
  };

  const INK = {
    H: '#6B3F26', h: '#8D5735', S: '#E3AE86', s: '#C98F69', K: '#1B1722',
    B: '#23202E', W: '#FFFFFF', T: '#1B1722', P: '#34303F', G: '#9A98A6', g: '#7C7A8A',
    L: '#EDEAF7', C: '#6C5CE7'
  };

  const BODY = [
    '..HHhHHH....',
    '.HHhHHHHH...',
    '.HhHHHHHH...',
    '.HHSSSSSH...',
    '.HSSKSSKS...',
    '..SSSSSSS...',
    '...SSSSs....',
    '..BBWTWBB...',
    '.BBBWTWBBB..',
    '.BBBWTWBBB..',
    '.SBBBBBBBS..',
    '...PPPPPP...'
  ];
  const WALK = [
    [...BODY, '...PP.PPP...', '..PPP..PP...', '..KK...KKK..'],
    [...BODY, '....PPPP....', '....PPPP....', '....KKKK....']
  ];
  const SLEEP = [
    '..HHHH................',
    '.HhHHHH...............',
    '.HHSSSS..CCCCCCCCCC...',
    'LLSSsSSGCCCCCCCCCCCCC.',
    'LLLSSSSGCCCCCCCCCCCCCK',
    'LLLLLLGGCCCCCCCCCCCCCK'
  ];
  const FIRE = [
    ['...Y....', '..YO....', '..OYO.O.', '.OOYYOO.', '.OYYYYO.', 'tTtTtTtT'],
    ['....Y...', '...OY...', '.O.OYO..', '.OOYYOO.', '.OYYYYO.', 'tTtTtTtT']
  ];
  const FLAME = { Y: '#FFD166', O: '#F0803C', t: '#6E452E', T: '#4C3022' };
  const CLOUD = ['.....####.......', '...########.###.', '.##############.', '################'];

  /* Game Mode draws the same little character */
  window.pixelAiman = { stand: WALK[1], sleep: SLEEP, colors: INK };

  let w = 0, h = 0, cell = 4, backdrop = null, frame = 0, timer = null;
  let walker = { x: 0, dir: 1 };

  const isNight = () => document.documentElement.getAttribute('data-theme') === 'dark';
  const rand = (n) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };

  const sprite = (c, rows, x, y, palette, flip) => {
    rows.forEach((row, ry) => {
      for (let i = 0; i < row.length; i++) {
        const color = palette[row[i]];
        if (!color) continue;
        c.fillStyle = color;
        c.fillRect(Math.round(x) + (flip ? row.length - 1 - i : i), Math.round(y) + ry, 1, 1);
      }
    });
  };

  const hills = (c, color, base, size, seed) => {
    c.fillStyle = color;
    for (let x = 0; x < w; x++) {
      const y = Math.sin(x / 31 + seed) * size + Math.sin(x / 13 + seed * 2) * size * 0.35;
      const top = Math.round((base - y) / 2) * 2;
      c.fillRect(x, top, 1, h - top);
    }
  };

  const tree = (c, t, x, floor, tall) => {
    c.fillStyle = t.trunk;
    c.fillRect(x + 5, floor - 6, 2, 6);
    for (let i = 0; i < 3; i++) {
      const inset = 2 - i;
      const y = floor - 6 - (3 - i) * tall;
      c.fillStyle = t.leaf;
      c.fillRect(x + inset, y + 1, 12 - inset * 2, tall);
      c.fillRect(x + inset + 1, y, 10 - inset * 2, 1);
      c.fillStyle = t.leafLight;
      c.fillRect(x + inset + 1, y + 1, 3, 1);
    }
  };

  const house = (c, t, x, floor) => {
    c.fillStyle = t.roofDark;
    c.fillRect(x + 17, floor - 23, 3, 6);
    for (let i = 0; i < 8; i++) {
      c.fillStyle = i % 2 ? t.roofDark : t.roof;
      c.fillRect(x + 7 - i, floor - 21 + i, 12 + i * 2, 1);
    }
    c.fillStyle = t.wall;
    c.fillRect(x + 2, floor - 13, 22, 13);
    c.fillStyle = t.door;
    c.fillRect(x + 5, floor - 9, 5, 9);
    c.fillRect(x + 13, floor - 10, 8, 6);
    c.fillStyle = t.glass;
    c.fillRect(x + 14, floor - 9, 3, 4);
    c.fillRect(x + 18, floor - 9, 2, 4);
  };

  const paintBackdrop = () => {
    const t = isNight() ? THEMES.night : THEMES.day;
    backdrop = document.createElement('canvas');
    backdrop.width = w; backdrop.height = h;
    const c = backdrop.getContext('2d');
    const floor = h - GROUND;
    const band = Math.ceil(floor / t.sky.length);

    t.sky.forEach((color, i) => {
      c.fillStyle = color;
      c.fillRect(0, i * band, w, h);
      /* checkered edge where two sky colors meet */
      if (i) for (let x = 0; x < w; x += 2) {
        c.fillRect(x, i * band - 1, 1, 1);
        c.fillRect(x + 1, i * band - 2, 1, 1);
        if (x % 4 === 0) c.fillRect(x, i * band - 3, 1, 1);
      }
    });

    /* sun or moon: in the open sky beside the name, or top right on small screens */
    const all = document.documentElement.dataset.layout === 'all';
    const side = heroSide.getBoundingClientRect(), name = document.querySelector('.hero h1').getBoundingClientRect();
    const sx = all ? Math.round((side.right - 52) / cell) : w - 15;
    const sy = Math.round((all ? name.top - 18 : 66) / cell);
    const disc = [4, 8, 10, 10, 12, 12, 12, 12, 10, 10, 8, 4];
    disc.forEach((len, i) => {
      c.fillStyle = isNight() ? '#F4EFD0' : '#FFCF56';
      c.fillRect(sx + 6 - len / 2, sy + i, len, 1);
    });
    if (isNight()) {
      c.fillStyle = '#D9D2AE';
      c.fillRect(sx + 3, sy + 3, 2, 2); c.fillRect(sx + 7, sy + 5, 3, 2); c.fillRect(sx + 5, sy + 8, 1, 1);
    }

    hills(c, t.far, floor - 14, 7, 1);
    hills(c, t.mid, floor - 5, 5, 4);

    const spots = [0.04, 0.1, 0.27, 0.45, 0.62, 0.9, 0.96];
    spots.forEach((p, i) => tree(c, t, Math.round(p * w), floor, 4 + Math.floor(rand(i + 3) * 3)));
    if (w > 150) house(c, t, Math.round(w * 0.74), floor);

    c.fillStyle = t.dirt; c.fillRect(0, floor, w, GROUND);
    c.fillStyle = t.grass; c.fillRect(0, floor, w, 4);
    c.fillStyle = t.grassLight; c.fillRect(0, floor, w, 1);
    for (let x = 0; x < w; x++) {
      const r = rand(x);
      if (r > 0.5) { c.fillStyle = t.grass; c.fillRect(x, floor + 4, 1, r > 0.8 ? 2 : 1); }
      if (r < 0.12) { c.fillStyle = t.grassLight; c.fillRect(x, floor - 1, 1, 1); }
      if (r > 0.3 && r < 0.42) { c.fillStyle = t.dirtDark; c.fillRect(x, floor + 7 + Math.floor(rand(x + 50) * 7), 3, 1); }
    }
  };

  const paint = () => {
    const night = isNight();
    const floor = h - GROUND;
    ctx.drawImage(backdrop, 0, 0);

    if (night) {
      /* stars stay clear of the text: only along the top edge and above the ground */
      for (let i = 0; i < Math.round(w / 6); i++) {
        const y = i % 2 ? rand(i + 9) * 5 : floor - 16 + rand(i + 9) * 10;
        ctx.fillStyle = (frame + i * 7) % 40 < 5 ? '#6F6AA8' : '#D9D5F5';
        ctx.fillRect(Math.floor(rand(i) * w), Math.floor(y), 1, 1);
      }
    } else {
      [[0.1, 0.01, 9], [0.5, 0.56, 13], [0.85, 0.3, 7]].forEach(([p, y, slow], i) => {
        const x = Math.floor((p * w + frame / slow) % (w + 20)) - 18;
        sprite(ctx, CLOUD, x, 1 + Math.round(y * h), { '#': '#F4FBFE' });
      });
    }

    if (night) {
      const x = Math.round(w * 0.5) - 14;
      sprite(ctx, SLEEP, x, floor - 6, INK);
      sprite(ctx, FIRE[Math.floor(frame / 3) % 2], x + 28, floor - 6, FLAME);
      ctx.fillStyle = '#D9D5F5';
      for (let i = 0; i < 2; i++) {
        const up = (Math.floor(frame / 3) + i * 6) % 12;
        const zx = x + 7 + Math.floor(up / 2), zy = floor - 11 - up;
        ctx.fillRect(zx, zy, 3, 1); ctx.fillRect(zx + 1, zy + 1, 1, 1); ctx.fillRect(zx, zy + 2, 3, 1);
      }
    } else {
      sprite(ctx, WALK[Math.floor(frame / 3) % 2], walker.x, floor - 15, INK, walker.dir < 0);
    }
  };

  const step = () => {
    frame++;
    walker.x += walker.dir * 0.5;
    if (walker.x > w * 0.8) walker.dir = -1;
    if (walker.x < w * 0.05) walker.dir = 1;
    paint();
  };

  const run = () => {
    clearInterval(timer);
    timer = null;
    if (!document.hidden && !still.matches) timer = setInterval(step, 80);
  };

  const resize = () => {
    cell = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--cell'), 10) || 3;
    const nw = Math.ceil(window.innerWidth / cell), nh = Math.ceil(window.innerHeight / cell);
    if (nw !== w) walker.x = nw * 0.3;
    w = nw; h = nh;
    canvas.width = w; canvas.height = h;
    canvas.style.width = w * cell + 'px';
    canvas.style.height = h * cell + 'px';
    paintBackdrop();
    paint();
  };

  window.addEventListener('resize', resize);
  window.addEventListener('layoutready', resize);
  new MutationObserver(() => { paintBackdrop(); paint(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  document.addEventListener('visibilitychange', run);
  still.addEventListener('change', run);
  resize();
  run();
})();
