/* ==========================================================================
   GAME MODE — the portfolio as a small side-scrolling adventure.
   Everything is drawn in code on a tiny canvas and scaled up.
   To change what visitors read, edit FACTS below.
   ========================================================================== */
(() => {
  const $ = (id) => document.getElementById(id);
  const game = $('game');
  if (!game || !window.pixelAiman) return;

  /* ---------- everything a visitor can find ---------- */

  const EMAIL = 'aimanumparabalang@gmail.com';
  const FACTS = {
    location: { place: 'Wooden sign', where: 'Next to the house', title: 'Where I live', text: ['I live in Caloocan City, Metro Manila, Philippines.'] },
    hello: { place: "Aiman's House", where: "Someone in Aiman's House", title: 'Hi, I\'m Aiman!', text: ['I\'m Aiman Balang, a 4th year college student in the Philippines and an aspiring software developer.', 'I develop websites, mobile applications, and other related projects. Feel free to look around my house!'] },
    study: { place: 'Bookshelf', where: "Books in Aiman's House", title: 'What I study', text: ['I\'m studying Information Systems at La Concepcion College.', 'My program covers both the technical and the business side, but I focus more on software development and building strong programming skills.'] },
    goal: { place: 'Computer', where: "A desk in Aiman's House", title: 'My goal', text: ['My goal is to become a professional software developer.', 'I\'m committed to continuous learning and excited to grow in the tech industry.'] },
    interests: { place: 'Game corner', where: "A TV in Aiman's House", title: 'What I enjoy', text: ['When I\'m not studying, you can find me with one of these:'], list: ['Programming', 'Movies', 'Gaming', 'Anime'] },
    resume: { place: 'Resume', where: "A table in Aiman's House", title: 'My resume', text: ['You found my resume! It has my skills, experience and education on one page.'], actions: [{ label: 'View Resume', run: () => $('viewResumeBtn').click() }] },
    languages: { place: 'Scroll from a Slime', where: 'A green slime in Slime Meadow', title: 'Languages I use', text: ['These are the languages I write code with:'], list: ['TypeScript', 'JavaScript', 'Java', 'PHP', 'MySQL', 'C++'] },
    focus: { place: 'Scroll from a Slime', where: 'A blue slime in Slime Meadow', title: 'My focus', text: ['I focus on software projects, from websites to mobile apps.'] },
    experience: { place: 'Wooden sign', where: 'On the way to the bridge', title: 'My experience', text: ['I\'ve been programming for almost 4 years.'] },
    now: { place: 'Wooden sign', where: 'Next to the Project Hall', title: 'What I\'m doing now', text: ['Right now I\'m building personal projects. Step inside the Project Hall to see some of my work.'] },
    rentop: { place: 'Project Hall', where: 'A picture in the Project Hall', title: 'Rentopservices', text: ['A hotel booking and reservation website. It gives users a convenient and secure way to search for accommodations, make reservations, and complete online payments.'], list: ['Wordpress', 'Elementor', 'Motopress', 'Stripe', 'Paypal'], actions: [{ label: 'Visit website', href: 'https://www.rentopservices.com/' }] },
    weighapp: { place: 'Project Hall', where: 'A picture in the Project Hall', title: 'WeighApp', text: ['A mobile application for tracking daily calorie intake, with meal plan recommendations.'], list: ['TypeScript', 'Supabase', 'Javascript', 'Expo', 'React Native'], actions: [{ label: 'Screenshots', run: () => $('weighappGallery').click() }, { label: 'Visit website', href: 'https://weighapp.netlify.app/' }] },
    saltline: { place: 'Project Hall', where: 'A picture in the Project Hall', title: 'Saltline Stays', text: ['A direct booking website for vacation rentals. Guests search on a map, see live availability, hold their dates and check out in demo mode.', 'The database itself blocks double bookings, even when two people book at the same moment.'], list: ['Next.js', 'React', 'TypeScript', 'PostgreSQL'], actions: [{ label: 'Visit website', href: 'https://saltline-stays.vercel.app/' }, { label: 'View code', href: 'https://github.com/Aimanski/saltline-stays' }] },
    loadout: { place: 'Project Hall', where: 'A picture in the Project Hall', title: 'Loadout', text: ['My own app store. Visitors play my games in the browser and download my Android apps.', 'I add everything from a private studio, which reads each app file and fills in its details for me.'], list: ['Next.js', 'React', 'TypeScript', 'PostgreSQL'], actions: [{ label: 'Visit website', href: 'https://loadout-eta-three.vercel.app/' }, { label: 'View code', href: 'https://github.com/Aimanski/loadout' }] },
    frameworks: { place: 'Scroll from a Mushroom', where: 'A mushroom in Bug Forest', title: 'Frameworks I use', text: ['These help me build faster:'], list: ['React Native', 'React', 'Bootstrap', 'Vue', 'Next.js', 'Expo'] },
    tools: { place: 'Scroll from a Bug', where: 'A beetle in Bug Forest', title: 'Tools I reach for', text: ['Always in my backpack:'], list: ['VS Code', 'Trae', 'GitHub', 'Claude', 'Expo Go', 'Supabase', 'PostgreSQL', 'WordPress', 'Elementor', 'MotoPress', 'Stripe', 'PayPal'] },
    drive: { place: 'Golden scroll', where: 'Guarded by The Final Bug', title: 'What drives me', text: ['I\'m passionate about writing clean code, solving problems, and creating reliable applications.', 'You just beat The Final Bug, so you know the feeling!'] },
    contact: { place: 'Mailbox', where: 'At the end of the road', title: 'Let\'s build something UNIQUE', text: ['You made it to the end of the road, and maybe the start of a project together. Send me a message!', EMAIL], actions: [{ label: 'Email me', href: 'mailto:' + EMAIL }, { label: 'GitHub', href: 'https://github.com/Aimanski' }, { label: 'Facebook', href: 'https://www.facebook.com/Aimannapogi' }] }
  };
  const IDS = Object.keys(FACTS);

  /* ---------- the world: x runs right, y is 0 at the ground and negative upwards ---------- */

  const WORLD = 3000;
  const HILLS = [[690, 830, 20], [1500, 1560, 16], [1640, 1800, 22], [1800, 1890, 42], [2070, 2150, 18]];
  const PLATFORMS = [[560, -36, 46], [866, -36, 50], [936, -68, 44], [1574, -46, 44], [1920, -40, 48], [1984, -72, 42], [2340, -40, 48], [2560, -40, 48]];
  const POND = [1066, 1160];
  const ZONES = [
    [0, 'Home Sweet Home', 'Walk around, read the signs, and knock on the door'],
    [510, 'Slime Meadow', 'Beat the slimes to get their scrolls'],
    [1170, 'Project Hall', 'Go inside to see my work'],
    [1440, 'Bug Forest', 'Every developer has to fix a few bugs'],
    [2220, 'The Final Bug', 'Watch out when it starts to shake!'],
    [2700, 'End of the Road', 'Open the mailbox to say hello']
  ];

  const talk = (title, place, text) => () => openInfo({ title, place, text });
  const OUTSIDE = [
    { x: 92, kind: 'robot', name: 'Rintaro', verb: 'Talk', run: talk('Hi! I\'m Rintaro', "Aiman's assistant", ['Welcome to Aiman\'s world! There are ' + IDS.length + ' things to find out about him.', 'Read signs, visit both buildings, and beat monsters to get their scrolls. Everything you find is kept in your journal.']) },
    { x: 214, kind: 'sign', verb: 'Read', fact: 'location' },
    { x: 345, kind: 'house', name: "Aiman's House", top: 104, verb: 'Go inside', run: () => enter('house') },
    { x: 1010, kind: 'sign', verb: 'Read', fact: 'experience' },
    { x: 1196, kind: 'sign', verb: 'Read', fact: 'now' },
    { x: 1310, kind: 'hall', name: 'Project Hall', top: 104, verb: 'Go inside', run: () => enter('hall') },
    { x: 2234, kind: 'sign', danger: true, verb: 'Read', run: talk('Danger ahead!', 'Warning sign', ['The Final Bug lives here. When it shakes, it is about to charge: jump over it, or hop on a platform.', 'You can also run past it to reach the mailbox.']) },
    { x: 2810, kind: 'mailbox', name: 'Mailbox', top: 40, verb: 'Open', fact: 'contact' }
  ];
  const ROOMS = {
    house: {
      w: 420, name: "Aiman's House", door: 345,
      things: [
        { x: 30, verb: 'Go outside', run: () => leave() },
        { x: 82, verb: 'Look', name: 'Resume', top: 34, fact: 'resume' },
        { x: 128, npc: true, verb: 'Talk', name: 'Aiman', top: 32, fact: 'hello' },
        { x: 182, verb: 'Look', name: 'Books', top: 66, fact: 'study' },
        { x: 244, verb: 'Look', name: 'Computer', top: 46, fact: 'goal' },
        { x: 308, verb: 'Look', name: 'Games', top: 46, fact: 'interests' }
      ]
    },
    hall: {
      w: 550, name: 'Project Hall', door: 1310,
      things: [
        { x: 30, verb: 'Go outside', run: () => leave() },
        { x: 122, verb: 'Look', name: 'Rentopservices', top: 92, fact: 'rentop' },
        { x: 222, verb: 'Look', name: 'WeighApp', top: 92, fact: 'weighapp' },
        { x: 322, verb: 'Look', name: 'Saltline Stays', top: 92, fact: 'saltline' },
        { x: 422, verb: 'Look', name: 'Loadout', top: 92, fact: 'loadout' },
        { x: 506, verb: 'Look', name: 'Coming soon', top: 70, run: talk('Coming soon...', 'Project Hall', ['Another empty frame, waiting for the next idea.']) }
      ]
    }
  };

  const KINDS = {
    slime: { w: 18, h: 13, hp: 2, speed: 22, name: 'Slime' },
    shroom: { w: 18, h: 20, hp: 3, speed: 26, name: 'Mushroom' },
    beetle: { w: 24, h: 14, hp: 3, speed: 38, name: 'Bug' },
    boss: { w: 60, h: 40, hp: 14, speed: 24, name: 'The Final Bug' }
  };
  const SPAWNS = [
    ['slime', 610, 'languages', '#5CC45A'], ['slime', 760, 'focus', '#4FA7E8'], ['slime', 890, null, '#F08BB4'], ['slime', 980, null, '#5CC45A'],
    ['shroom', 1600, 'frameworks', '#D9574A'], ['beetle', 1730, 'tools', '#3E7FD0'], ['shroom', 1960, null, '#B467D6'], ['beetle', 2030, null, '#3FA66B'],
    ['boss', 2480, 'drive', '#C7384A']
  ];

  /* ---------- small drawing helpers ---------- */

  const DARK = '#1C1B29';
  const canvas = $('gameCanvas');
  const ctx = canvas.getContext('2d');
  const R = (c, color, x, y, w, h) => { c.fillStyle = color; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const disc = (c, color, cx, cy, r) => {
    c.fillStyle = color;
    for (let y = -r; y <= r; y++) {
      const half = Math.round(Math.sqrt(r * r + r * 0.6 - y * y));
      c.fillRect(Math.round(cx) - half, Math.round(cy) + y, half * 2 + 1, 1);
    }
  };
  const makeCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const rand = (n) => { const v = Math.sin(n * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };
  const rows = (c, art, colors, x = 0, y = 0) => art.forEach((row, ry) => {
    for (let i = 0; i < row.length; i++) if (colors[row[i]]) R(c, colors[row[i]], x + i, y + ry, 1, 1);
  });

  /* sprites get a dark outline, and a white copy for the moment they are hit */
  const cache = new Map();
  const sprite = (key, w, h, draw) => {
    if (cache.has(key)) return cache.get(key);
    const base = makeCanvas(w + 2, h + 2);
    const b = base.getContext('2d');
    b.translate(1, 1); draw(b); b.setTransform(1, 0, 0, 1, 0, 0);
    const solid = (color) => {
      const s = makeCanvas(w + 2, h + 2), sc = s.getContext('2d');
      sc.drawImage(base, 0, 0); sc.globalCompositeOperation = 'source-in';
      sc.fillStyle = color; sc.fillRect(0, 0, w + 2, h + 2);
      return s;
    };
    const ink = solid(DARK), normal = makeCanvas(w + 2, h + 2), n = normal.getContext('2d');
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([x, y]) => n.drawImage(ink, x, y));
    n.drawImage(base, 0, 0);
    const out = { normal, white: solid('#FFFFFF') };
    cache.set(key, out);
    return out;
  };
  const put = (s, x, base, flip, white) => {
    const img = white ? s.white : s.normal;
    const left = Math.round(x - img.width / 2), top = Math.round(base - img.height + 1);
    if (!flip) { ctx.drawImage(img, left, top); return; }
    ctx.save(); ctx.translate(left + img.width, top); ctx.scale(-1, 1); ctx.drawImage(img, 0, 0); ctx.restore();
  };

  /* ---------- characters ---------- */

  const HERO_COLORS = { C: '#5B4CD8', c: '#4336A8', S: '#F0BE94', K: DARK, Y: '#FFC247', D: '#3F8F8A', d: '#32736F', B: '#7A4A2C', L: '#4A3B52' };
  const HERO_BODY = [
    '....CCCCCC....', '...CCCCCCCC...', '..CCCccccccC..', '..CCcSSSSSSc..', '..CCSSSSSSSS..', '..CCSSKSSKSS..',
    '..CCSSSSSSSS..', '...CCSSSSSS...', '...YYYYYYYY...', '..CCYYDDDDD...', '..CCCDDDDDDD..', '.CCCCDDdDDDD..',
    '.CCCcBBBYBB...', '.CCc.DDDDDD...', '..C..DDDDDD...'
  ];
  const HERO_LEGS = {
    stand: ['.....LL.LL....', '.....LL.LL....', '.....KKKKKK...'],
    run1: ['....LL...LL...', '...LLL...LL...', '...KK....KKK..'],
    run2: ['......LLLL....', '.....LLLLL....', '.....KKKKK....'],
    jump: ['....LLL.LLL...', '....KK...LL...', '.........KK...']
  };
  const heroSprite = (legs) => sprite('hero' + legs, 14, 18, (c) => rows(c, [...HERO_BODY, ...HERO_LEGS[legs]], HERO_COLORS));

  const aimanStand = () => sprite('aiman', 12, 15, (c) => rows(c, window.pixelAiman.stand, window.pixelAiman.colors));

  const robotSprite = () => sprite('robot', 16, 20, (c) => {
    R(c, '#FFC247', 7, 0, 2, 2); R(c, '#B9BCD0', 7, 2, 2, 2);
    R(c, '#E9ECF7', 2, 4, 12, 9); R(c, '#B9BCD0', 2, 11, 12, 2); R(c, '#2C2950', 4, 6, 8, 4);
    R(c, '#7CF0D0', 5, 7, 2, 2); R(c, '#7CF0D0', 9, 7, 2, 2);
    R(c, '#5B4CD8', 4, 13, 8, 5); R(c, '#FFC247', 7, 14, 2, 2);
    R(c, '#B9BCD0', 2, 13, 2, 4); R(c, '#B9BCD0', 12, 13, 2, 4); R(c, '#6F7390', 4, 18, 3, 2); R(c, '#6F7390', 9, 18, 3, 2);
  });

  const shadeOf = (hex, k) => '#' + [1, 3, 5].map(i => Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(i, i + 2), 16) * k))).toString(16).padStart(2, '0')).join('');

  const slimeSprite = (color, squash) => {
    const w = 18 + squash * 2, h = 13 - squash;
    return sprite('slime' + color + squash, w, h, (c) => {
      for (let y = 0; y < h; y++) {
        const half = Math.round((w / 2) * Math.sqrt(1 - Math.pow((h - y - 1) / h, 2.4)));
        R(c, y > h - 4 ? shadeOf(color, 0.75) : color, w / 2 - half, y, half * 2, 1);
      }
      R(c, shadeOf(color, 1.4), w / 2 - 5, 2, 4, 1); R(c, shadeOf(color, 1.4), w / 2 - 6, 3, 2, 2);
      R(c, DARK, w / 2, h - 8, 2, 3); R(c, DARK, w / 2 + 5, h - 8, 2, 3);
      R(c, '#FFFFFF', w / 2, h - 8, 1, 1); R(c, '#FFFFFF', w / 2 + 5, h - 8, 1, 1);
      R(c, shadeOf(color, 0.5), w / 2 + 2, h - 4, 3, 1);
    });
  };
  const shroomSprite = (color, step) => sprite('shroom' + color + step, 20, 20, (c) => {
    for (let y = 0; y < 10; y++) {
      const half = Math.round(10 * Math.sqrt(1 - Math.pow((9 - y) / 10, 2)));
      R(c, y > 7 ? shadeOf(color, 0.72) : color, 10 - half, y, half * 2, 1);
    }
    R(c, '#FFF3DC', 5, 3, 3, 2); R(c, '#FFF3DC', 12, 2, 2, 2); R(c, '#FFF3DC', 15, 6, 3, 2); R(c, '#FFF3DC', 2, 7, 2, 1);
    R(c, '#F6DDB6', 5, 10, 10, 8); R(c, '#D9B98C', 5, 16, 10, 2);
    R(c, DARK, 9, 11, 2, 3); R(c, DARK, 13, 11, 2, 3); R(c, DARK, 8, 10, 3, 1); R(c, DARK, 13, 10, 2, 1);
    R(c, '#8A5A3C', 5 + step, 18, 4, 2); R(c, '#8A5A3C', 11 - step, 18, 4, 2);
  });
  const beetleSprite = (color, step) => sprite('beetle' + color + step, 26, 15, (c) => {
    for (let y = 0; y < 11; y++) {
      const half = Math.round(9 * Math.sqrt(1 - Math.pow((10 - y) / 11, 2)));
      R(c, y > 8 ? shadeOf(color, 0.7) : color, 9 - half, y, half * 2, 1);
    }
    R(c, shadeOf(color, 1.45), 4, 2, 5, 1); R(c, shadeOf(color, 0.55), 11, 1, 1, 10);
    R(c, shadeOf(color, 0.55), 5, 5, 2, 2); R(c, shadeOf(color, 0.55), 8, 7, 2, 2);
    R(c, '#3A3550', 17, 4, 7, 7); R(c, '#FFE27A', 21, 6, 2, 2); R(c, '#3A3550', 22, 1, 1, 3); R(c, '#3A3550', 24, 0, 1, 3); R(c, '#3A3550', 24, 9, 2, 1);
    [3, 9, 15].forEach((x, i) => R(c, '#3A3550', x + ((i + step) % 2 ? 1 : -1), 11, 2, 4));
  });
  const bossSprite = (step, mad) => sprite('boss' + step + mad, 66, 44, (c) => {
    const shell = mad ? '#F0603C' : '#C7384A';
    for (let y = 0; y < 34; y++) {
      const half = Math.round(24 * Math.sqrt(1 - Math.pow((33 - y) / 34, 2)));
      R(c, y > 28 ? shadeOf(shell, 0.65) : y > 20 ? shadeOf(shell, 0.85) : shell, 25 - half, y + 3, half * 2, 1);
    }
    for (let i = 0; i < 4; i++) { R(c, '#FFD98A', 8 + i * 9, 4 + Math.abs(i - 2) * 4 - 3, 3, 5); R(c, '#D9A441', 10 + i * 9, 4 + Math.abs(i - 2) * 4 - 1, 1, 3); }
    R(c, shadeOf(shell, 1.35), 10, 14, 10, 2); R(c, shadeOf(shell, 1.35), 7, 16, 4, 3); R(c, shadeOf(shell, 0.5), 32, 6, 1, 30);
    /* error marks on the shell */
    R(c, '#FFE9B0', 16, 20, 3, 8); R(c, '#FFE9B0', 16, 30, 3, 3); R(c, '#FFE9B0', 24, 18, 3, 8); R(c, '#FFE9B0', 24, 28, 3, 3);
    R(c, '#2E2A44', 44, 16, 18, 20); R(c, '#403A5E', 46, 18, 12, 3); R(c, mad ? '#FF5A3C' : '#FFE27A', 53, 22, 6, 5); R(c, DARK, 56, 24, 2, 3);
    R(c, '#2E2A44', 53, 6, 2, 10); R(c, '#2E2A44', 55, 4, 5, 2); R(c, '#FFFFFF', 54, 32, 2, 4); R(c, '#FFFFFF', 59, 32, 2, 4);
    [6, 18, 30, 42].forEach((x, i) => { const s = (i + step) % 2 ? 2 : -2; R(c, '#2E2A44', x + s, 36, 4, 5); R(c, '#2E2A44', x + s * 2, 41, 5, 3); });
  });
  const scrollSprite = (gold) => sprite('scroll' + gold, 14, 11, (c) => {
    R(c, gold ? '#FFD75A' : '#F8E7BD', 2, 1, 10, 9); R(c, gold ? '#C98A1E' : '#C79A5B', 0, 0, 14, 2); R(c, gold ? '#C98A1E' : '#C79A5B', 0, 9, 14, 2);
    R(c, '#A9783F', 4, 3, 6, 1); R(c, '#A9783F', 4, 5, 6, 1); R(c, '#C7384A', 6, 7, 2, 2);
  });
  const HEART = ['.HH.HH.', 'HhHHHHH', 'HHHHHHH', '.HHHHH.', '..HHH..', '...H...'];
  const heartSprite = (full) => sprite('heart' + full, 7, 6, (c) => rows(c, HEART, full ? { H: '#F0455A', h: '#FFC4CB' } : { H: '#4A4759', h: '#5B586C' }));

  /* ---------- the painted world ---------- */

  const SKY = 190, DEEP = 54, PAD = 900;
  const groundAt = (x) => { for (const [a, b, h] of HILLS) if (x >= a && x < b) return -h; return 0; };

  const flat = (x, room) => { for (let d = -room; d <= room; d++) if (groundAt(x + d) !== groundAt(x)) return false; return true; };
  const paintTree = (c, x, y, seed, forest) => {
    if (forest && seed % 3) {
      const tall = 58 + rand(seed) * 26;
      /* the trunk reaches up behind the lowest branches */
      R(c, '#5E3B28', x - 3, y - 30, 6, 30); R(c, '#7A5036', x - 3, y - 30, 2, 30); R(c, '#5E3B28', x - 5, y - 2, 10, 2);
      for (let i = 0; i < 4; i++) {
        const top = y - tall + i * (tall - 20) / 4;
        for (let r = 0; r < 18; r++) {
          const half = Math.round(3 + i * 2 + r * 0.75);
          R(c, r > 14 ? '#1F5140' : '#2C6B4F', x - half, top + r, half * 2, 1);
          if (r < 13) R(c, '#4B9467', x - half + 1, top + r, Math.max(1, Math.round(half * 0.55)), 1);
        }
      }
      return;
    }
    const s = 0.85 + rand(seed) * 0.4, top = y - 46 * s;
    R(c, '#6E452E', x - 4, y - 30, 8, 30); R(c, '#8A5A3C', x - 4, y - 30, 3, 30); R(c, '#5A3826', x - 6, y - 3, 12, 3);
    const puffs = [[-15, 6, 13], [15, 7, 12], [0, 10, 14], [-7, -6, 13], [9, -5, 12]];
    puffs.forEach(([px, py, r]) => disc(c, '#2E7A42', x + px * s, top + py * s, Math.round(r * s)));
    puffs.forEach(([px, py, r]) => disc(c, '#4B9E4F', x + px * s - 2, top + py * s - 3, Math.round((r - 3) * s)));
    puffs.forEach(([px, py, r]) => disc(c, '#7CC25E', x + px * s - 4, top + py * s - 6, Math.round((r - 8) * s)));
    if (seed % 2) [[-12, 6], [8, 2], [2, 14], [16, 9]].forEach(([ax, ay]) => R(c, '#E8505B', x + ax * s, top + ay * s, 3, 3));
  };

  const paintWindow = (c, x, y, w, h, frame) => {
    R(c, frame, x - 2, y - 2, w + 4, h + 4); R(c, '#9FE0F5', x, y, w, h); R(c, '#D8F4FC', x + 1, y + 1, 3, h - 2);
    R(c, frame, x + w / 2 - 1, y, 2, h); R(c, frame, x, y + h / 2 - 1, w, 2);
  };

  const paintHouse = (c, x) => {
    const y = SKY;
    R(c, '#8E8CA0', x + 24, y - 104, 12, 26); R(c, '#6F6D82', x + 22, y - 106, 16, 4);
    R(c, '#F4E2C2', x - 46, y - 54, 92, 54); R(c, '#E2C79C', x - 46, y - 54, 92, 5);
    R(c, '#8E8CA0', x - 48, y - 8, 96, 8); for (let i = 0; i < 9; i++) R(c, '#A9A7BA', x - 46 + i * 11, y - 7, 8, 3);
    [-46, -18, 14, 42].forEach(dx => R(c, '#8A5A3C', x + dx, y - 54, 4, 46)); R(c, '#8A5A3C', x - 46, y - 54, 92, 3);
    for (let i = 0; i < 40; i++) {
      const half = 16 + i * 1.05;
      R(c, i % 5 === 4 ? '#8E3528' : '#C8553D', x - half, y - 92 + i, half * 2, 1);
      if (i % 5 < 4) for (let t = -half + (Math.floor(i / 5) % 2) * 5; t < half; t += 10) R(c, '#A94433', x + t, y - 92 + i, 1, 1);
    }
    R(c, '#E0735A', x - 16, y - 93, 32, 2); R(c, '#6E2A20', x - 58, y - 53, 116, 3);
    /* door */
    R(c, '#5A3826', x - 12, y - 36, 24, 36); R(c, '#9C6238', x - 9, y - 33, 18, 33); R(c, '#B97848', x - 9, y - 33, 3, 33); R(c, '#7A4A2C', x - 1, y - 33, 2, 33); R(c, '#FFC247', x + 5, y - 17, 2, 3);
    R(c, '#A9A7BA', x - 14, y - 2, 28, 2);
    paintWindow(c, x - 38, y - 38, 16, 16, '#6E452E'); paintWindow(c, x + 22, y - 38, 16, 16, '#6E452E');
    [-41, 19].forEach(dx => { R(c, '#7A4A2C', x + dx, y - 19, 22, 5); for (let i = 0; i < 5; i++) { R(c, '#4B9E4F', x + dx + 1 + i * 4, y - 22, 3, 3); R(c, ['#F0608A', '#FFC247', '#FFFFFF'][i % 3], x + dx + 1 + i * 4, y - 24, 2, 2); } });
  };

  const paintHall = (c, x) => {
    const y = SKY;
    R(c, '#7F8FB8', x - 64, y - 62, 128, 62); 
    for (let r = 0; r < 7; r++) for (let i = 0; i < 9; i++) { const bx = Math.max(-62, i * 15 - 62 - (r % 2) * 6), end = Math.min(60, i * 15 - 50 - (r % 2) * 6); R(c, '#92A3CC', x + bx, y - 60 + r * 8, end - bx, 5); }
    for (let i = 0; i < 26; i++) { const half = 38 + i * 1.35; R(c, i % 6 === 5 ? '#33278A' : '#5B4CD8', x - half, y - 88 + i, half * 2, 1); }
    R(c, '#8C7CFF', x - 38, y - 89, 76, 2); R(c, '#2A2070', x - 74, y - 62, 148, 3);
    [-64, 58].forEach(dx => { R(c, '#C9D3EE', x + dx, y - 59, 6, 59); R(c, '#5F6D94', x + dx, y - 4, 6, 4); });
    /* </> board */
    R(c, DARK, x - 24, y - 84, 48, 20); R(c, '#2C2950', x - 22, y - 82, 44, 16);
    const code = '#7CF0D0';
    [[-14, -75], [-12, -77], [-10, -79], [-12, -73], [-10, -71], [12, -75], [10, -77], [8, -79], [10, -73], [8, -71]].forEach(([dx, dy]) => R(c, code, x + dx, y + dy, 2, 2));
    [[2, -80], [1, -77], [0, -74], [-1, -71]].forEach(([dx, dy]) => R(c, '#FFC247', x + dx, y + dy, 2, 3));
    R(c, '#2A2070', x - 18, y - 42, 36, 42); R(c, '#C98A3E', x - 15, y - 39, 30, 39); R(c, '#E0A85A', x - 15, y - 39, 3, 39); R(c, '#2A2070', x - 1, y - 39, 2, 39); R(c, '#FFE27A', x - 5, y - 20, 2, 4); R(c, '#FFE27A', x + 3, y - 20, 2, 4);
    paintWindow(c, x - 50, y - 46, 22, 22, '#2A2070'); paintWindow(c, x + 28, y - 46, 22, 22, '#2A2070');
  };

  const paintSign = (c, x, danger) => {
    const y = SKY;
    R(c, '#5A3826', x - 2, y - 14, 4, 14); R(c, '#5A3826', x - 14, y - 30, 28, 18); R(c, danger ? '#E8A33A' : '#B97848', x - 12, y - 28, 24, 14);
    if (danger) { R(c, DARK, x - 1, y - 26, 3, 6); R(c, DARK, x - 1, y - 18, 3, 2); } else { R(c, '#6E452E', x - 9, y - 25, 18, 1); R(c, '#6E452E', x - 9, y - 22, 14, 1); R(c, '#6E452E', x - 9, y - 19, 16, 1); }
  };
  const paintLamp = (c, x) => { const y = SKY; R(c, '#3A3550', x - 1, y - 40, 3, 40); R(c, '#3A3550', x - 4, y - 3, 9, 3); R(c, '#3A3550', x - 5, y - 50, 11, 2); R(c, '#FFE9A8', x - 3, y - 48, 7, 8); R(c, '#3A3550', x - 4, y - 40, 9, 2); };
  const paintFence = (c, a, b) => { const y = SKY; for (let x = a; x < b; x += 11) { R(c, '#E9ECF7', x, y - 14, 4, 14); R(c, '#B9BCD0', x + 3, y - 14, 1, 14); R(c, '#E9ECF7', x + 1, y - 16, 2, 2); } R(c, '#D3D7E8', a, y - 11, b - a, 2); R(c, '#D3D7E8', a, y - 6, b - a, 2); };

  const LAMPS = [270, 440, 1040, 1420, 2250, 2690];
  let worldArt = null;
  const paintWorld = () => {
    worldArt = makeCanvas(WORLD + PAD * 2, SKY + DEEP);
    const c = worldArt.getContext('2d');
    c.translate(PAD, 0);
    /* trees behind everything, never in front of a building */
    const clear = [[270, 425], [1225, 1395], [2770, 2860]];
    let lastTree = -Infinity;
    const taken = [...OUTSIDE.filter(o => o.kind === 'sign' || o.kind === 'mailbox').map(o => o.x), ...LAMPS];
    /* a tree needs flat ground under its roots, and space around signs and lamps */
    const good = (x) => flat(x, 16) && !clear.some(([a, b]) => x > a - 24 && x < b + 24) && !(x > POND[0] - 26 && x < POND[1] + 26) && !taken.some(t => Math.abs(t - x) < 30);
    for (let x = 20 - PAD, i = 1; x < WORLD + PAD; i++) {
      const forest = x > 1450 && x < 2220;
      const spots = [0, 8, -8, 16, -16, 24, -24].map(d => Math.round(x) + d).filter(s => good(s) && s - lastTree > (forest ? 26 : 50));
      if (spots.length && !(x > 2290 && x < 2660 && i % 3)) { lastTree = spots[0]; paintTree(c, lastTree, SKY + groundAt(lastTree), i, forest); }
      x += (forest ? 40 : 78) + rand(i + 40) * (forest ? 34 : 70);
    }
    /* ground */
    for (let x = -PAD; x < WORLD + PAD; x++) {
      const g = SKY + groundAt(x), r = rand(x);
      if (x >= POND[0] && x < POND[1]) continue;
      R(c, '#8A5A3C', x, g, 1, SKY + DEEP - g);
      R(c, '#4E9A51', x, g, 1, 6 + (r > 0.75 ? 3 : r > 0.4 ? 1 : 0)); R(c, '#86CC5F', x, g, 1, 2);
      if (r < 0.1) R(c, '#86CC5F', x, g - 2, 1, 2); else if (r < 0.16) R(c, '#4E9A51', x, g - 3, 1, 3);
      if (groundAt(x - 1) > groundAt(x)) R(c, '#6E452E', x, g + 6, 2, -groundAt(x) - 6 + groundAt(x - 1));
      if (groundAt(x + 1) > groundAt(x)) R(c, '#6E452E', x - 1, g + 6, 2, -groundAt(x) - 6 + groundAt(x + 1));
    }
    for (let i = 0; i < 660; i++) {
      const x = rand(i) * (WORLD + PAD * 2) - PAD, d = 12 + rand(i + 500) * (DEEP - 14);
      if (x > POND[0] - 8 && x < POND[1] + 4) continue;
      R(c, i % 4 ? '#6E452E' : '#A9784F', x, SKY + d, i % 4 ? 5 : 3, 2);
    }
    /* flowers and bushes */
    for (let i = 0; i < 235; i++) {
      const x = Math.round(rand(i + 900) * (WORLD + PAD * 2)) - PAD, g = SKY + groundAt(x);
      if (!flat(x, 5)) continue;
      if (x > POND[0] - 6 && x < POND[1] + 6) continue;
      if (x > 1450 && x < 2220 && i % 2) { R(c, '#F6DDB6', x, g - 4, 2, 4); R(c, '#D9574A', x - 2, g - 7, 6, 3); R(c, '#FFFFFF', x, g - 6, 1, 1); continue; }
      R(c, '#3B8049', x, g - 5, 1, 5); R(c, ['#FFFFFF', '#FFC247', '#F0608A', '#B79CFF'][i % 4], x - 1, g - 7, 3, 3); R(c, '#FFE27A', x, g - 6, 1, 1);
    }
    paintFence(c, -56, -1); paintFence(c, WORLD + 2, WORLD + 57); paintFence(c, 236, 286); paintFence(c, 406, 430);
    paintHouse(c, 345); paintHall(c, 1310);
    OUTSIDE.filter(o => o.kind === 'sign').forEach(o => paintSign(c, o.x, o.danger));
    LAMPS.forEach(x => paintLamp(c, x));
    /* pond and bridge */
    R(c, '#3E8FC4', POND[0], SKY + 8, POND[1] - POND[0], DEEP - 8); R(c, '#2F74A6', POND[0], SKY + 26, POND[1] - POND[0], DEEP - 26);
    [POND[0] - 3, POND[1] - 3].forEach(x => { R(c, '#5A3826', x, SKY - 14, 6, 26); R(c, '#8A5A3C', x + 1, SKY - 14, 2, 24); });
    for (let x = POND[0]; x < POND[1]; x += 8) { R(c, '#B97848', x, SKY, 7, 5); R(c, '#D69A63', x, SKY, 7, 1); R(c, '#5A3826', x + 7, SKY, 1, 5); }
    R(c, '#8A5A3C', POND[0], SKY - 12, POND[1] - POND[0], 2);
    /* mailbox and finish flag */
    R(c, '#5A3826', 2808, SKY - 22, 4, 22); R(c, '#2A5FA8', 2797, SKY - 36, 26, 15); R(c, '#4F8FE0', 2798, SKY - 36, 22, 4); R(c, '#1D4378', 2797, SKY - 24, 26, 3); R(c, '#F0455A', 2819, SKY - 44, 2, 10); R(c, '#F0455A', 2821, SKY - 44, 5, 4); R(c, '#1D4378', 2801, SKY - 30, 12, 2);
    /* wooden and grassy platforms */
    PLATFORMS.forEach(([x, y, w]) => {
      R(c, DARK, x - 1, SKY + y - 1, w + 2, 11); R(c, '#8A5A3C', x, SKY + y, w, 9); R(c, '#6E452E', x, SKY + y + 6, w, 3);
      R(c, '#4E9A51', x, SKY + y, w, 4); R(c, '#86CC5F', x, SKY + y, w, 2); for (let i = 2; i < w; i += 7) R(c, '#4E9A51', x + i, SKY + y + 4, 3, 2);
    });
  };

  /* far hills repeat every 480 pixels */
  const paintLayer = (color, light, size, waves, seed) => {
    const art = makeCanvas(480, 130), c = art.getContext('2d');
    for (let x = 0; x < 480; x++) {
      const a = x / 480 * Math.PI * 2;
      const y = Math.round(waves.reduce((s, k, i) => s + Math.sin(a * k + seed + i * 2) / (i + 1.4), 0) * size);
      R(c, color, x, 60 - y, 1, 130); if (light) R(c, light, x, 60 - y, 1, 2);
    }
    return art;
  };
  let layers = null;
  const paintLayers = (night) => {
    layers = night
      ? [[paintLayer('#3B3A7A', '#4C4B92', 26, [2, 5, 9], 1), 0.12, 92], [paintLayer('#33406F', '#40508A', 17, [3, 7], 4), 0.25, 62], [paintLayer('#2F5564', '#3D6B78', 11, [4, 9], 2), 0.45, 38]]
      : [[paintLayer('#9CC7E4', '#BFE0F2', 26, [2, 5, 9], 1), 0.12, 92], [paintLayer('#8CC9B8', '#A9DDC9', 17, [3, 7], 4), 0.25, 62], [paintLayer('#6FB57F', '#8ACB8E', 11, [4, 9], 2), 0.45, 38]];
  };

  /* ---------- rooms ---------- */

  const paintRoom = (id) => {
    const room = ROOMS[id], H = 134, art = makeCanvas(room.w, H + 40), c = art.getContext('2d'), y = H;
    const home = id === 'house';
    R(c, home ? '#E9CFA6' : '#4C5A8A', 0, 0, room.w, H);
    for (let x = 0; x < room.w; x += 20) R(c, home ? '#E2C496' : '#54639A', x, 0, 10, H);
    R(c, home ? '#A66B40' : '#33407A', 0, y - 28, room.w, 28); R(c, home ? '#8A5630' : '#28336A', 0, y - 30, room.w, 3);
    for (let x = 6; x < room.w; x += 24) R(c, home ? '#B97C4E' : '#3E4C8C', x, y - 24, 16, 18);
    R(c, home ? '#6E452E' : '#232B58', 0, 0, room.w, 7);
    for (let i = 0; i < 5; i++) { R(c, i % 2 ? '#9C6238' : '#AE7044', 0, y + i * 8, room.w, 8); R(c, '#7A4A2C', 0, y + i * 8 + 7, room.w, 1); for (let x = (i % 2) * 26; x < room.w; x += 52) R(c, '#7A4A2C', x, y + i * 8, 1, 8); }
    /* door */
    R(c, '#5A3826', 14, y - 48, 32, 48); R(c, '#9C6238', 17, y - 45, 26, 45); R(c, '#B97848', 17, y - 45, 4, 45); R(c, '#7CC4E8', 24, y - 40, 12, 10); R(c, '#5A3826', 29, y - 40, 2, 10); R(c, '#FFC247', 37, y - 22, 3, 3);
    if (home) {
      R(c, '#C7384A', 98, y, 180, 8); R(c, '#FFC247', 98, y + 2, 180, 1); R(c, '#E8606E', 104, y + 4, 168, 2);
      /* resume table */
      R(c, '#5A3826', 68, y - 18, 28, 3); R(c, '#8A5A3C', 70, y - 15, 3, 15); R(c, '#8A5A3C', 91, y - 15, 3, 15);
      R(c, DARK, 76, y - 33, 13, 16); R(c, '#FFFFFF', 77, y - 32, 11, 14); R(c, '#5B4CD8', 79, y - 30, 7, 2); [27, 25, 23, 21].forEach(d => R(c, '#8E8CA0', 79, y - d, 7, 1));
      /* framed picture above Aiman */
      R(c, '#8A5630', 114, 24, 30, 26); R(c, '#8CD0F0', 117, 27, 24, 20); R(c, '#5CC45A', 117, 39, 24, 8); disc(c, '#FFE27A', 135, 32, 3); R(c, '#4B9E4F', 121, 34, 6, 6);
      /* bookshelf */
      R(c, '#5A3826', 160, y - 66, 46, 66); for (let s = 0; s < 4; s++) { R(c, '#3E2619', 163, y - 63 + s * 16, 40, 13); let bx = 164; for (let i = 0; bx < 199; i++) { const bw = 3 + Math.floor(rand(i + s * 9) * 3), bh = 8 + Math.floor(rand(i + s * 5 + 3) * 5); R(c, ['#C7384A', '#3E7FD0', '#3FA66B', '#FFC247', '#8C7CFF', '#F6DDB6'][Math.floor(rand(i * 3 + s) * 6)], bx, y - 50 + s * 16 - bh, bw, bh); bx += bw + 1; } }
      /* computer desk */
      R(c, '#7A4A2C', 218, y - 22, 54, 4); R(c, '#5A3826', 221, y - 18, 4, 18); R(c, '#5A3826', 265, y - 18, 4, 18);
      R(c, DARK, 230, y - 46, 30, 20); R(c, '#16324A', 232, y - 44, 26, 16); [['#7CF0D0', 10], ['#FFC247', 16], ['#8C7CFF', 7], ['#7CF0D0', 13], ['#F08BB4', 9]].forEach(([k, w], i) => R(c, k, 234 + (i % 3) * 2, y - 42 + i * 3, w, 1)); R(c, DARK, 243, y - 26, 4, 4); R(c, '#E9ECF7', 234, y - 24, 20, 2); R(c, '#F0F0F8', 262, y - 27, 5, 5);
      /* tv and console */
      R(c, '#5A3826', 284, y - 16, 50, 16); R(c, '#3E2619', 287, y - 13, 20, 10); R(c, '#3E2619', 311, y - 13, 20, 10);
      R(c, DARK, 288, y - 46, 42, 28); R(c, '#28408A', 291, y - 43, 36, 22); R(c, '#4E9A51', 291, y - 26, 36, 5); R(c, '#F0455A', 298, y - 31, 4, 5); R(c, '#FFC247', 312, y - 36, 3, 3); R(c, '#FFC247', 318, y - 36, 3, 3); R(c, '#E9ECF7', 290, y - 10, 13, 4); R(c, '#F0455A', 300, y - 9, 2, 2);
      /* window over the bed */
      paintWindow(c, 366, 40, 32, 30, '#5A3826'); R(c, '#C7384A', 360, 34, 8, 40); R(c, '#C7384A', 396, 34, 8, 40); R(c, '#8A5630', 356, 32, 52, 3);
      /* bed */
      R(c, '#5A3826', 352, y - 30, 5, 30); R(c, '#5A3826', 409, y - 18, 5, 18); R(c, '#7A4A2C', 356, y - 10, 54, 6); R(c, '#F4F6FF', 356, y - 15, 54, 6);
    } else {
      R(c, '#5B4CD8', 84, y, 450, 8); R(c, '#FFC247', 84, y + 2, 450, 1);
      const frame = (x, w, h, top) => { R(c, '#2B1D10', x - w / 2 - 5, top - 5, w + 10, h + 10); R(c, '#D9A441', x - w / 2 - 4, top - 4, w + 8, h + 8); R(c, '#9C6B1E', x - w / 2 - 2, top - 2, w + 4, h + 4); };
      /* Rentopservices: a hotel */
      frame(122, 72, 50, y - 92); R(c, '#8CD0F0', 86, y - 92, 72, 50); disc(c, '#FFE27A', 148, y - 82, 5); R(c, '#4E9A51', 86, y - 50, 72, 8);
      R(c, '#F4F6FF', 104, y - 82, 36, 34); R(c, '#C8553D', 101, y - 85, 42, 4); for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) R(c, '#3E7FD0', 108 + i * 8, y - 78 + r * 8, 4, 5); R(c, '#7A4A2C', 118, y - 54, 8, 6); R(c, '#FFC247', 92, y - 62, 6, 12); R(c, '#4B9E4F', 90, y - 66, 10, 8);
      /* WeighApp: a phone and an apple */
      frame(222, 72, 50, y - 92); R(c, '#D8F2DE', 186, y - 92, 72, 50);
      R(c, DARK, 196, y - 88, 24, 42); R(c, '#FFFFFF', 198, y - 85, 20, 36); R(c, '#3FA66B', 200, y - 83, 16, 5); [[10, 4], [14, 6], [8, 8], [16, 12]].forEach(([h], i) => R(c, i === 3 ? '#FFC247' : '#7CD39A', 200 + i * 4, y - 54 - h, 3, h)); R(c, '#B9BCD0', 200, y - 75, 12, 1);
      disc(c, '#E8505B', 238, y - 65, 9); disc(c, '#F58A90', 235, y - 68, 3); R(c, '#6E452E', 238, y - 78, 2, 5); R(c, '#4B9E4F', 240, y - 79, 6, 3);
      /* Saltline Stays: a cottage by the sea at sunset */
      frame(322, 72, 50, y - 92); R(c, '#F2A65A', 286, y - 92, 72, 50); R(c, '#F7C978', 286, y - 74, 72, 10); disc(c, '#FFF0B8', 306, y - 68, 6);
      R(c, '#2F7F96', 286, y - 64, 72, 22); [[290, 60, 12], [302, 56, 9], [288, 51, 10], [308, 47, 8]].forEach(([x, d, w]) => R(c, '#FFE27A', x, y - d, w, 1)); R(c, '#4A4266', 288, y - 72, 7, 8); R(c, '#4A4266', 290, y - 75, 3, 3);
      R(c, '#4E9A51', 324, y - 52, 34, 10); R(c, '#4E9A51', 318, y - 47, 6, 5); R(c, '#F4F6FF', 331, y - 66, 20, 14); for (let i = 0; i < 5; i++) R(c, '#14343B', 329 + i * 2, y - 68 - i * 2, 24 - i * 4, 2); R(c, '#FFC247', 334, y - 62, 4, 4); R(c, '#F1552F', 342, y - 61, 5, 9);
      /* Loadout: a planet with a ship in orbit, beside two app icons */
      frame(422, 72, 50, y - 92); R(c, '#FF6B45', 386, y - 92, 72, 50); [[391, 86], [430, 88], [452, 62], [394, 50], [426, 47], [440, 70]].forEach(([x, d]) => R(c, '#E2522E', x, y - d, 2, 2));
      for (let i = 0; i < 24; i++) R(c, '#FFF3E0', 408 + Math.cos(i * Math.PI / 12) * 17, y - 67 + Math.sin(i * Math.PI / 12) * 17, 1, 1);
      disc(c, '#3A1220', 408, y - 67, 10); R(c, '#6B2338', 400, y - 71, 17, 2); R(c, '#6B2338', 400, y - 65, 17, 2); disc(c, '#3A1220', 420, y - 79, 3); disc(c, '#FFF3E0', 420, y - 79, 1);
      R(c, DARK, 434, y - 86, 18, 18); R(c, '#FFC52E', 435, y - 85, 16, 16); disc(c, '#3A1220', 439, y - 77, 3); disc(c, '#FFC52E', 439, y - 77, 1); disc(c, '#3A1220', 446, y - 77, 3); disc(c, '#FFC52E', 446, y - 77, 1);
      R(c, DARK, 434, y - 64, 18, 18); R(c, '#3FA66B', 435, y - 63, 16, 16); R(c, '#FFFFFF', 442, y - 60, 2, 7); R(c, '#FFFFFF', 440, y - 55, 6, 1); R(c, '#FFFFFF', 441, y - 54, 4, 1); R(c, '#FFFFFF', 442, y - 53, 2, 1); R(c, '#FFFFFF', 439, y - 50, 8, 1);
      /* covered easel */
      [506].forEach((x, i) => { R(c, '#7A4A2C', x - 16, y - 34, 3, 34); R(c, '#7A4A2C', x + 13, y - 34, 3, 34); R(c, '#5A3826', x - 20, y - 24, 40, 3); R(c, i ? '#C9B8E8' : '#E9ECF7', x - 19, y - 66, 38, 42); for (let f = 0; f < 5; f++) R(c, i ? '#A994D4' : '#C4C9DE', x - 16 + f * 8, y - 64, 2, 40 + (f % 2) * 3); R(c, '#5B4CD8', x - 3, y - 54, 7, 2); R(c, '#5B4CD8', x + 2, y - 52, 2, 5); R(c, '#5B4CD8', x - 1, y - 47, 3, 4); R(c, '#5B4CD8', x - 1, y - 41, 3, 3); });
      [172, 272, 372, 472].forEach(x => { R(c, '#3A3550', x - 1, 7, 2, 16); R(c, '#3A3550', x - 6, 22, 13, 3); R(c, '#FFE9A8', x - 4, 25, 9, 3); });
    }
    return art;
  };
  const roomArt = {};

  /* ---------- game state ---------- */

  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  /* on-screen buttons: touch devices, small windows, and as soon as someone uses a finger */
  const coarse = window.matchMedia('(pointer: coarse)');
  let finger = false;
  const byHand = () => finger || coarse.matches || innerWidth < 768;
  const isNight = () => document.documentElement.dataset.theme === 'dark';

  let W = 0, H = 0, scale = 3, floorY = 0;
  let open = false, started = false, busy = false, raf = 0, last = 0, left = 0, time = 0;
  let room = null, camX = 0, shake = 0, fade = 0, zone = -1, night = null, near = null;
  let monsters = [], drops = [], bits = [], finaleShown = false, afterClose = null, openedAt = 0;
  const keys = {}, taps = {};
  const hero = { x: 40, y: 0, vx: 0, vy: 0, dir: 1, ground: true, swing: 0, wait: 0, safe: 0, hp: 5, coyote: 0, hits: new Set() };

  let found = new Set();
  try { found = new Set(JSON.parse(localStorage.getItem('gameFound') || '[]').filter(id => FACTS[id])); } catch { /* starts empty */ }
  const save = () => { try { localStorage.setItem('gameFound', JSON.stringify([...found])); } catch { /* private window */ } };

  const spawn = ([type, x, fact, color]) => ({ type, x, home: x, fact, color, ...KINDS[type], max: KINDS[type].hp, y: groundAt(x), vy: 0, dir: -1, t: rand(x) * 3, hurt: 0, push: 0, dead: 0, mood: 'walk', moodT: 3 });
  const reset = () => {
    monsters = SPAWNS.map(spawn); bits = []; room = null; zone = -1;
    drops = [{ kind: 'heart', x: 958, y: -68, vy: 0 }, { kind: 'heart', x: 2005, y: -72, vy: 0 }];
    Object.assign(hero, { x: 40, y: 0, vx: 0, vy: 0, dir: 1, hp: 5, swing: 0, safe: 0 });
  };

  /* ---------- sound: short retro notes, made in code ---------- */

  let audio = null, muted = false, beat = 0, nextBeat = 0;
  try { muted = localStorage.getItem('gameMuted') === '1'; } catch { /* sound stays on */ }
  const note = (from, to, len, type = 'square', vol = 0.05, delay = 0) => {
    if (!audio || muted) return;
    const t = audio.currentTime + delay, o = audio.createOscillator(), g = audio.createGain();
    o.type = type; o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + len);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + len + 0.02);
  };
  const SOUND = {
    jump: () => note(260, 520, 0.14), swing: () => note(700, 180, 0.09, 'sawtooth', 0.025), hit: () => note(220, 70, 0.12, 'square', 0.06),
    beat: () => { note(330, 90, 0.22, 'sawtooth', 0.05); note(520, 900, 0.12, 'square', 0.03, 0.06); },
    hurt: () => note(180, 60, 0.28, 'sawtooth', 0.07), door: () => { note(140, 90, 0.12, 'triangle', 0.12); note(190, 120, 0.12, 'triangle', 0.12, 0.12); },
    read: () => note(520, 660, 0.09, 'triangle', 0.09), heart: () => { note(520, 520, 0.08); note(780, 780, 0.12, 'square', 0.05, 0.08); },
    found: () => [523, 659, 784, 1047].forEach((f, i) => note(f, f, 0.14, 'square', 0.045, i * 0.08)),
    win: () => [523, 523, 523, 698, 880, 784, 698, 1047].forEach((f, i) => note(f, f, 0.2, 'square', 0.05, i * 0.13))
  };
  const TUNE = [0, 4, 7, 9, 7, 4, 2, 4, 0, 4, 7, 12, 9, 7, 4, 2, 5, 9, 12, 9, 7, 5, 4, 5, 7, 11, 14, 11, 9, 7, 4, 2];
  const BASS = [0, 0, -3, -3, 5, 5, 7, 7];
  const music = () => {
    if (!audio || muted || audio.currentTime < nextBeat) return;
    nextBeat = audio.currentTime + (night ? 0.3 : 0.23);
    const root = 262 * Math.pow(2, (night ? -5 : 0) / 12), at = (n) => root * Math.pow(2, n / 12);
    if (beat % 2 === 0 || rand(Math.floor(beat / 32) + beat) > 0.45) note(at(TUNE[beat % 32]), at(TUNE[beat % 32]), 0.2, 'triangle', 0.035);
    if (beat % 4 === 0) note(at(BASS[Math.floor(beat / 4) % 8] - 12), at(BASS[Math.floor(beat / 4) % 8] - 12), 0.5, 'triangle', 0.05);
    beat++;
  };

  /* ---------- windows ---------- */

  const shade = $('gameShade'), win = $('gameWindow'), banner = $('gameBanner');
  const make = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };

  const button = ({ label, href, run, key }, main) => {
    const b = make(href ? 'a' : 'button', '', 'btn ' + (main ? 'btn-primary' : 'btn-ghost'));
    if (href) { b.href = href; if (!href.startsWith('mailto')) { b.target = '_blank'; b.rel = 'noopener'; } } else b.addEventListener('click', run);
    b.append(label); if (key) b.append(make('kbd', key));
    return b;
  };
  const showWindow = (kind, parts, actions) => {
    busy = true; openedAt = performance.now();
    Object.keys(keys).forEach(k => { keys[k] = false; });
    win.className = 'game-window' + (kind ? ' is-' + kind : '');
    const bar = make('div', '', 'game-actions'); bar.append(...actions);
    win.replaceChildren(...parts, bar); win.scrollTop = 0;
    shade.hidden = false; actions[0].focus({ preventScroll: true });
  };
  const closeWindow = () => {
    shade.hidden = true; busy = false; canvas.focus({ preventScroll: true });
    const next = afterClose; afterClose = null; if (next) next();
  };
  const openInfo = ({ title, place, text, list, actions = [], scroll }) => {
    const parts = [make('span', place, 'place'), make('h2', title), ...text.map(t => make('p', t))];
    if (list) { const ul = make('ul'); ul.append(...list.map(t => make('li', t))); parts.push(ul); }
    showWindow(scroll ? 'scroll' : '', parts, [button({ label: 'Continue', run: closeWindow, key: 'E' }, true), ...actions.map(a => button(a))]);
    SOUND.read();
  };

  const updateCount = () => { $('gameCount').textContent = found.size + '/' + IDS.length; };
  const showFact = (id) => {
    const fact = FACTS[id], isNew = !found.has(id);
    openInfo({ ...fact, scroll: fact.place.toLowerCase().includes('scroll') });
    if (!isNew) return;
    found.add(id); save(); updateCount(); SOUND.found();
    if (found.size === IDS.length && !finaleShown) afterClose = finale;
  };
  const finale = () => {
    finaleShown = true; SOUND.win();
    for (let i = 0; i < 160; i++) bits.push({ x: hero.x + (rand(i) - 0.5) * 240, y: hero.y - 60 - rand(i + 7) * 90, vx: (rand(i + 3) - 0.5) * 60, vy: -30 - rand(i + 5) * 40, g: 60, life: 3 + rand(i) * 2, color: ['#FFC247', '#F0608A', '#7CF0D0', '#8C7CFF'][i % 4], size: 2 });
    openInfo({ title: 'You found everything!', place: 'Quest complete', text: ['You now know all ' + IDS.length + ' things about me. Thank you for playing my portfolio!', 'If you liked what you found, let\'s talk.'], actions: [{ label: 'Email me', href: 'mailto:' + EMAIL }] });
  };

  const showJournal = () => {
    const grid = make('div', '', 'game-journal');
    grid.append(...IDS.map(id => {
      const have = found.has(id), b = make('button', have ? FACTS[id].title : '???');
      b.append(make('small', FACTS[id].where)); b.disabled = !have;
      b.addEventListener('click', () => { showFact(id); afterClose = showJournal; });
      return b;
    }));
    showWindow('journal', [make('span', found.size + ' of ' + IDS.length + ' found', 'place'), make('h2', 'Journal'), grid], [button({ label: 'Close', run: closeWindow, key: 'E' }, true)]);
  };

  const showTitle = () => {
    const keysList = make('dl', '', 'game-keys');
    const rowsOf = byHand()
      ? [['left right', 'Walk'], ['up', 'Jump'], ['sword', 'Attack'], ['E', 'Go inside, read, or talk']]
      : [['A D', 'Walk (arrow keys work too)'], ['W', 'Jump (or the up arrow)'], ['Space', 'Attack (or click)'], ['E', 'Go inside, read, or talk'], ['Q', 'Open your journal']];
    rowsOf.forEach(([k, what]) => {
      const dt = make('dt');
      dt.append(...k.split(' ').map(t => {
        const key = make('kbd', byHand() && t !== 'E' ? '' : t);
        if (byHand() && t !== 'E') key.innerHTML = `<svg aria-hidden="true"><use href="#i-${t}"/></svg>`;
        return key;
      }));
      keysList.append(dt, make('dd', what));
    });
    const actions = [button({ label: started ? 'Keep playing' : found.size ? 'Continue' : 'Start game', run: begin, key: 'E' }, true)];
    if (found.size) actions.push(button({ label: 'Start over', run: () => { found.clear(); finaleShown = false; save(); updateCount(); reset(); begin(); } }));
    actions.push(button({ label: 'Back to portfolio', run: close }));
    showWindow('title', [make('span', 'Game Mode', 'place'), make('h2', "Aiman's World"), make('p', 'Explore the road, visit the houses, and beat the monsters. Everything you find tells you something about me.'), keysList], actions);
  };
  const begin = () => {
    if (!audio) { try { audio = new (window.AudioContext || window.webkitAudioContext)(); } catch { /* plays silently */ } }
    if (audio) audio.resume();
    started = true; closeWindow();
  };

  let bannerTimer;
  const showBanner = (title, small) => {
    banner.replaceChildren(title); if (small) banner.append(make('small', small));
    banner.classList.add('is-on'); clearTimeout(bannerTimer);
    bannerTimer = setTimeout(() => banner.classList.remove('is-on'), 3200);
  };

  /* ---------- rules ---------- */

  const burst = (x, y, color, count, speed = 70) => { for (let i = 0; i < count; i++) { const a = Math.random() * Math.PI * 2, v = speed * (0.4 + Math.random() * 0.8); bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 30, g: 260, life: 0.35 + Math.random() * 0.35, color, size: Math.random() > 0.5 ? 2 : 1 }); } };

  const enter = (id) => {
    SOUND.door(); fade = 1; room = id; hero.x = 46; hero.y = 0; hero.vx = hero.vy = 0; hero.dir = 1; bits = [];
    showBanner(ROOMS[id].name);
  };
  const leave = () => { SOUND.door(); fade = 1; hero.x = ROOMS[room].door; hero.y = 0; hero.vx = hero.vy = 0; room = null; bits = []; };

  const use = () => {
    if (!near) return;
    if (near.run) near.run(); else showFact(near.fact);
  };

  const hurtHero = (from) => {
    if (hero.safe > 0) return;
    hero.hp--; hero.safe = 1.2; hero.vx = Math.sign(hero.x - from || 1) * 150; hero.vy = -130; hero.ground = false; shake = 0.25; SOUND.hurt();
    burst(hero.x, hero.y - 10, '#F0455A', 8);
    if (hero.hp > 0) return;
    const back = ZONES.filter(z => z[0] <= hero.x).pop()[0];
    fade = 1; hero.hp = 5; hero.x = back + 30; hero.y = groundAt(hero.x); hero.vx = hero.vy = 0; hero.safe = 2;
    const boss = monsters.find(m => m.type === 'boss'); if (!boss.dead) { boss.hp = boss.max; boss.x = boss.home; boss.mood = 'walk'; boss.moodT = 3; }
    showBanner('Ouch! Try again', 'Your hearts are full again');
  };

  const beatMonster = (m) => {
    m.dead = 0.01; SOUND.beat(); burst(m.x, m.y - m.h / 2, m.color, m.type === 'boss' ? 60 : 16, m.type === 'boss' ? 150 : 90); shake = m.type === 'boss' ? 0.6 : 0.12;
    if (m.fact && !found.has(m.fact)) drops.push({ kind: 'scroll', fact: m.fact, x: m.x, y: m.y - 12, vy: -150 });
    else if (hero.hp < 5) drops.push({ kind: 'heart', x: m.x, y: m.y - 8, vy: -130 });
    if (m.type === 'boss') { showBanner('Bug fixed!', 'The Final Bug is gone'); SOUND.win(); }
  };

  const moveHero = (dt) => {
    const want = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    hero.vx += (want * 96 - hero.vx) * Math.min(1, dt * (hero.ground ? 14 : 7));
    if (want && hero.swing <= 0) hero.dir = want;
    hero.coyote = hero.ground ? 0.1 : hero.coyote - dt;
    if (taps.jump > 0 && hero.coyote > 0) { hero.vy = -248; hero.ground = false; hero.coyote = 0; taps.jump = 0; SOUND.jump(); burst(hero.x, hero.y, '#E9DCC0', 4, 30); }
    if (!keys.jump && hero.vy < -90) hero.vy = -90;
    hero.vy = Math.min(360, hero.vy + 660 * dt);

    const floor = (x) => room ? 0 : groundAt(x);
    const edge = room ? ROOMS[room].w : WORLD;
    let nx = Math.max(room ? 14 : 8, Math.min(edge - 10, hero.x + hero.vx * dt));
    const side = Math.sign(nx - hero.x) * 5;
    if (floor(nx + side) < hero.y - 3) { nx = hero.x; hero.vx = 0; }
    hero.x = nx;

    const before = hero.y, ny = hero.y + hero.vy * dt;
    let land = Math.min(floor(hero.x - 4), floor(hero.x + 4));
    if (!room && hero.vy >= 0 && !keys.down) for (const [px, py, pw] of PLATFORMS) if (hero.x > px - 4 && hero.x < px + pw + 4 && before <= py + 1 && ny >= py) land = Math.min(land, py);
    if (ny >= land) { if (!hero.ground && hero.vy > 180) burst(hero.x, land, '#E9DCC0', 5, 34); hero.y = land; hero.vy = 0; hero.ground = true; } else { hero.y = ny; hero.ground = false; }

    hero.safe -= dt; hero.wait -= dt; hero.swing -= dt;
    if (taps.hit > 0 && hero.wait <= 0) { hero.swing = 0.24; hero.wait = 0.32; taps.hit = 0; hero.hits.clear(); SOUND.swing(); }
    if (hero.swing > 0 && hero.swing < 0.2 && !room) for (const m of monsters) {
      if (m.dead || hero.hits.has(m) || Math.abs(m.x - (hero.x + hero.dir * 15)) > 15 + m.w / 2 || hero.y < m.y - m.h - 14 || hero.y - 26 > m.y) continue;
      hero.hits.add(m); m.hp--; m.hurt = 0.16; m.push = m.type === 'boss' ? 0 : hero.dir * 130; SOUND.hit(); shake = Math.max(shake, 0.08);
      burst(m.x - hero.dir * m.w / 3, m.y - m.h / 2, '#FFFFFF', 6);
      if (m.hp <= 0) beatMonster(m);
    }
  };

  const moveMonster = (m, dt) => {
    m.t += dt; m.hurt -= dt;
    if (m.dead) {
      m.dead += dt;
      if (m.type !== 'boss' && m.dead > 14 && Math.abs(m.home - hero.x) > 240) Object.assign(m, spawn([m.type, m.home, m.fact, m.color]));
      return;
    }
    const dx = hero.x - m.x, sees = Math.abs(dx) < (m.type === 'boss' ? 190 : 84) && Math.abs(hero.y - m.y) < 60 && Math.abs(m.x - m.home) < 150;
    let speed = m.speed;
    if (m.type === 'boss') {
      m.moodT -= dt;
      if (m.moodT <= 0) {
        if (m.mood === 'walk' && sees) { m.mood = 'shake'; m.moodT = 0.8; m.dir = Math.sign(dx) || 1; }
        else if (m.mood === 'shake') { m.mood = 'charge'; m.moodT = 1.1; }
        else { m.mood = 'walk'; m.moodT = 1.8; }
      }
      if (m.mood === 'shake') speed = 0; else if (m.mood === 'charge') { speed = 170; if (Math.random() > 0.6) burst(m.x - m.dir * 26, m.y, '#E9DCC0', 1, 30); }
    } else if (m.type === 'slime') {
      /* slimes move only while hopping */
      if (m.y >= groundAt(m.x) && m.t > 1.1) { m.vy = -120; m.y -= 1; m.t = 0; }
      speed = m.y < groundAt(m.x) ? 46 : 0;
    }
    if (sees && m.mood === 'walk' && Math.abs(dx) > 4) m.dir = Math.sign(dx);
    else if (!sees && Math.abs(m.x - m.home) > 55 && m.mood === 'walk') m.dir = Math.sign(m.home - m.x);
    const nx = m.x + (m.dir * speed + m.push) * dt, reach = nx + Math.sign(nx - m.x) * m.w / 2;
    m.push *= Math.pow(0.002, dt);
    const limit = m.type === 'boss' ? 185 : 170;
    if (Math.abs(groundAt(reach) - groundAt(m.x)) < 3 && Math.abs(nx - m.home) < limit) m.x = nx; else if (!m.push || Math.abs(m.push) < 10) { m.dir *= -1; if (m.mood === 'charge') { m.mood = 'walk'; m.moodT = 1.6; shake = 0.2; } }
    m.vy += 420 * dt; m.y = Math.min(groundAt(m.x), m.y + m.vy * dt); if (m.y >= groundAt(m.x)) m.vy = 0;
    if (Math.abs(dx) < m.w / 2 + 2 && hero.y > m.y - m.h + 3 && hero.y - 16 < m.y && m.hurt <= 0) hurtHero(m.x);
  };

  const findNear = () => {
    const list = room ? ROOMS[room].things : OUTSIDE;
    near = null; let best = 20;
    if (!hero.ground) return;
    for (const o of list) { const d = Math.abs(spot(o) - hero.x); if (d < best && Math.abs(hero.y) < 4) { best = d; near = o; } }
  };
  const spot = (o) => o.npc && night ? 382 : o.x;

  const step = (dt) => {
    time += dt;
    taps.jump -= dt; taps.hit -= dt; shake -= dt; fade = Math.max(0, fade - dt * 2.4);
    moveHero(dt);
    if (!room) {
      monsters.forEach(m => moveMonster(m, dt));
      const z = ZONES.reduce((n, q, i) => hero.x >= q[0] ? i : n, 0);
      if (z !== zone) { zone = z; showBanner(ZONES[z][1], ZONES[z][2]); }
      for (const d of drops) {
        d.vy += 420 * dt; let land = groundAt(d.x); if (d.kind === 'heart') for (const [px, py, pw] of PLATFORMS) if (d.x > px && d.x < px + pw && d.y <= py + 1) land = Math.min(land, py);
        d.y = Math.min(land, d.y + d.vy * dt); if (d.y >= land) d.vy = 0;
        d.age = (d.age || 0) + dt;
        /* scrolls drift to the hero, so none is ever missed */
        if (d.kind === 'scroll' && d.age > 0.9 && Math.abs(d.x - hero.x) < 110) { d.x += Math.sign(hero.x - d.x) * Math.min(150 * dt, Math.abs(hero.x - d.x)); d.vy = 0; d.y += (hero.y - d.y) * Math.min(1, dt * 6); }
        if (d.age > 0.6 && Math.abs(d.x - hero.x) < 13 && Math.abs(d.y - hero.y) < 22 && !busy) {
          if (d.kind === 'heart') { if (hero.hp >= 5) continue; hero.hp++; SOUND.heart(); d.taken = true; } else { d.taken = true; showFact(d.fact); }
        }
      }
      drops = drops.filter(d => !d.taken);
      /* leaves, butterflies and fireflies */
      if (!still.matches && Math.random() < dt * 5) {
        const x = camX + Math.random() * W, forest = x > 1450 && x < 2220;
        if (night) bits.push({ x, y: -8 - Math.random() * 60, vx: (Math.random() - 0.5) * 14, vy: (Math.random() - 0.5) * 10, g: 0, life: 3, color: '#FFF08A', size: 1, glow: true });
        else bits.push({ x, y: -100, vx: -14, vy: 18, g: 0, life: 5.5, color: forest ? '#C98A3E' : '#FFFFFF', size: 1, sway: true });
      }
      if (Math.random() < dt * 4) bits.push({ x: 375 + Math.random() * 3, y: -108, vx: 5, vy: -14, g: 0, life: 2.4, color: '#DADDEA', size: 3 });
    }
    for (const b of bits) { b.life -= dt; b.vy += b.g * dt; b.x += (b.vx + (b.sway ? Math.sin(time * 3 + b.y / 8) * 16 : 0)) * dt; b.y += b.vy * dt; if (b.g > 100 && b.y > (room ? 0 : groundAt(b.x))) { b.vy = 0; b.vx *= 0.8; b.y = room ? 0 : groundAt(b.x); } }
    bits = bits.filter(b => b.life > 0);
    findNear();
  };

  /* ---------- drawing a frame ---------- */

  const labelBox = $('gameLabels'), labels = [];
  let labelUse = 0;
  const label = (x, y, text, key) => {
    let e = labels[labelUse];
    if (!e) { e = make('span', '', 'game-label'); labels.push(e); labelBox.append(e); }
    labelUse++;
    const id = text + '|' + (key || '');
    if (e.dataset.id !== id) { e.dataset.id = id; e.className = 'game-label' + (key ? ' is-prompt' : ''); e.replaceChildren(); if (key) e.append(make('kbd', key)); e.append(text); }
    e.hidden = false;
    e.style.transform = `translate(${Math.round(x * scale)}px, ${Math.round(y * scale)}px) translate(-50%, -100%)`;
  };

  const glow = (x, y, r, color, power) => { ctx.globalCompositeOperation = 'lighter'; [1, 0.7, 0.42].forEach(k => { ctx.globalAlpha = power; disc(ctx, color, x, y, Math.round(r * k)); }); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; };

  const drawHero = (ox) => {
    if (hero.safe > 0 && Math.floor(time * 14) % 2) return;
    const x = Math.round(hero.x - ox), y = floorY + Math.round(hero.y), run = Math.abs(hero.vx) > 14;
    const legs = !hero.ground ? 'jump' : run ? (Math.floor(time * 9) % 2 ? 'run1' : 'run2') : 'stand';
    const d = hero.dir, swing = hero.swing > 0;
    if (!swing) { /* sword on the back */ for (let i = 0; i < 9; i++) R(ctx, i < 2 ? '#7A4A2C' : '#DDE5F5', x - d * (8 - i * 0.6) - 1, y - 18 + i, 2, 1); }
    put(heroSprite(legs), x, y, d < 0);
    if (!swing) return;
    /* the swing: a bright crescent that turns downwards */
    const part = 1 - hero.swing / 0.24, start = -1.5 + part * 0.9, end = -1.1 + part * 2.2;
    for (let a = start; a < end; a += 0.045) {
      const fadeIn = (a - start) / (end - start);
      for (let r = 15; r < 24; r++) if (r > 24 - 8 * fadeIn) R(ctx, r > 21 ? '#FFFFFF' : fadeIn > 0.6 ? '#CFE6FF' : '#8FB6F0', x + d * (Math.cos(a) * r + 1), y - 9 + Math.sin(a) * r, 1, 1);
    }
    for (let r = 7; r < 22; r++) R(ctx, r < 9 ? '#7A4A2C' : '#F2F6FF', x + d * (Math.cos(end) * r + 1), y - 9 + Math.sin(end) * r, 2, 2);
  };

  const drawFire = (x, y) => {
    R(ctx, '#5A3826', x - 8, y - 3, 16, 3); R(ctx, '#7A4A2C', x - 6, y - 4, 12, 2);
    for (let i = 0; i < 5; i++) { const h = 5 + Math.floor(rand(Math.floor(time * 10) + i * 3) * 7) - Math.abs(i - 2) * 2; R(ctx, '#F0803C', x - 6 + i * 2.4, y - 4 - h, 3, h); R(ctx, '#FFD166', x - 5 + i * 2.2, y - 4 - h / 2, 2, h / 2); }
  };

  const drawSky = () => {
    const sky = night ? ['#1D1B48', '#28265E', '#343275', '#45408A', '#5A4C98'] : ['#79C3EE', '#93D1F3', '#AFDEF7', '#CBEAFA', '#E4F5FC'];
    const band = Math.ceil(floorY / sky.length);
    sky.forEach((color, i) => { R(ctx, color, 0, i * band, W, H); if (i) for (let x = 0; x < W; x += 2) { R(ctx, color, x, i * band - 1, 1, 1); R(ctx, color, x + 1, i * band - 2, 1, 1); } });
    if (night) {
      for (let i = 0; i < 70; i++) R(ctx, (Math.floor(time * 3) + i * 7) % 30 < 3 ? '#8C86D0' : '#F1EFFF', rand(i) * W, rand(i + 99) * floorY * 0.6, i % 9 ? 1 : 2, i % 9 ? 1 : 2);
      disc(ctx, '#F7F1CF', W * 0.78, floorY * 0.24, 13); disc(ctx, '#DDD5AC', W * 0.78 - 4, floorY * 0.24 - 3, 3); disc(ctx, '#DDD5AC', W * 0.78 + 5, floorY * 0.24 + 4, 2);
    } else {
      disc(ctx, '#FFE89A', W * 0.78, floorY * 0.24, 15); disc(ctx, '#FFD04E', W * 0.78, floorY * 0.24, 12);
    }
    for (let i = 0; i < 6; i++) {
      const x = ((rand(i + 20) * (W + 90) + time * (3 + i) - camX * 0.06) % (W + 90) + W + 90) % (W + 90) - 45, y = floorY * (0.1 + rand(i + 30) * 0.32);
      const top = night ? '#6A62A8' : '#FFFFFF', low = night ? '#57508F' : '#DCEFF9';
      disc(ctx, top, x - 9, y, 5); disc(ctx, top, x, y - 3, 7); disc(ctx, top, x + 10, y, 5); R(ctx, top, x - 14, y, 29, 5); R(ctx, low, x - 14, y + 4, 29, 2);
    }
    layers.forEach(([art, move, up]) => {
      const off = ((Math.round(camX * move) % 480) + 480) % 480;
      for (let x = -off; x < W; x += 480) { ctx.drawImage(art, x, floorY - up - 60 + 20); }
    });
  };

  const draw = () => {
    labelUse = 0;
    /* outside, the hero always stays in the middle of the screen; a room that fits is shown whole */
    camX = Math.round(hero.x) - Math.floor(W / 2);
    if (room) { const rw = ROOMS[room].w; camX = rw <= W ? Math.round((rw - W) / 2) : Math.max(0, Math.min(rw - W, camX)); }
    const jolt = shake > 0 && !still.matches ? Math.round((Math.random() - 0.5) * 4) : 0;
    const ox = camX + jolt, names = [];
    if (room) {
      R(ctx, '#15132A', 0, 0, W, H);
      const art = roomArt[room] || (roomArt[room] = paintRoom(room));
      ctx.drawImage(art, -ox, floorY - 134);
      const things = ROOMS[room].things;
      if (room === 'house') {
        if (night) {
          rows(ctx, window.pixelAiman.sleep, window.pixelAiman.colors, 362 - ox, floorY - 21);
          for (let i = 0; i < 2; i++) { const up = (time * 7 + i * 9) % 18; R(ctx, '#FFFFFF', 372 - ox + up / 2, floorY - 26 - up, 4, 1); R(ctx, '#FFFFFF', 373 - ox + up / 2, floorY - 25 - up, 2, 1); R(ctx, '#FFFFFF', 372 - ox + up / 2, floorY - 24 - up, 4, 1); }
        } else put(aimanStand(), 128 - ox, floorY - (Math.floor(time * 2) % 2), hero.x < 128);
      }
      things.forEach(o => { if (o.name && o !== near) names.push([spot(o) - ox, floorY - (o.npc && night ? 44 : o.top) - 6, o.name]); });
    } else {
      drawSky();
      R(ctx, '#6E452E', 0, floorY + DEEP - 2, W, H);
      for (let i = 0; i < 60; i++) R(ctx, '#5A3826', ((rand(i) * 700 - ox) % 700 + 700) % 700, floorY + DEEP + 6 + rand(i + 70) * 160, 6, 2);
      ctx.drawImage(worldArt, ox + PAD, 0, W, SKY + DEEP, 0, floorY - SKY, W, SKY + DEEP);
      for (let i = 0; i < 9; i++) { const wx = POND[0] + 6 + ((i * 23 + Math.floor(time * 5)) % 84); R(ctx, '#8CD0F0', wx - ox, floorY + 10 + (i % 4) * 5, 7, 1); }
      drawFire(2890 - ox, floorY);
      put(robotSprite(), 92 - ox, floorY - (Math.floor(time * 2) % 2), hero.x < 92);
      drops.forEach(d => put(d.kind === 'heart' ? heartSprite(true) : scrollSprite(d.fact === 'drive'), d.x - ox, floorY + d.y - 2 - Math.round((Math.sin(time * 4) + 1) * 1.5)));
      monsters.forEach(m => {
        if (m.dead || m.x < ox - 50 || m.x > ox + W + 50) return;
        const s = Math.floor(m.t * 7) % 2, x = m.x - ox + (m.mood === 'shake' ? Math.round((Math.random() - 0.5) * 4) : 0), y = floorY + m.y;
        const art = m.type === 'slime' ? slimeSprite(m.color, m.y < groundAt(m.x) ? 0 : m.t < 0.15 ? 3 : m.t > 0.9 ? 2 : Math.floor(m.t * 4) % 2)
          : m.type === 'shroom' ? shroomSprite(m.color, s * 2) : m.type === 'beetle' ? beetleSprite(m.color, s) : bossSprite(s, m.mood !== 'walk');
        put(art, x, y, m.dir < 0, m.hurt > 0);
        if (m.hp < m.max && m.type !== 'boss') { R(ctx, DARK, x - 9, y - m.h - 8, 18, 4); R(ctx, '#F0455A', x - 8, y - m.h - 7, 16 * m.hp / m.max, 2); }
      });
      OUTSIDE.forEach(o => { if (o.name && o !== near) names.push([o.x - ox, floorY - (o.top || 24) - 6, o.name]); });
    }
    drawHero(ox);
    bits.forEach(b => R(ctx, b.color, b.x - ox, floorY + b.y, b.size, b.size));

    if (night) {
      ctx.globalCompositeOperation = 'multiply'; R(ctx, room ? '#B9A6C8' : '#8482C4', 0, 0, W, H); ctx.globalCompositeOperation = 'source-over';
      if (room) { glow((room === 'house' ? 245 : 172) - ox, floorY - (room === 'house' ? 38 : 100), 46, '#FFC46A', 0.09); if (room === 'hall') [272, 372, 472].forEach(x => glow(x - ox, floorY - 100, 46, '#FFC46A', 0.09)); }
      else {
        [[315, -30], [375, -30], [1271, -35], [1349, -35]].forEach(([x, y]) => glow(x - ox, floorY + y, 20, '#FFB84A', 0.16));
        LAMPS.forEach(x => glow(x - ox, floorY - 44, 26, '#FFC46A', 0.13)); glow(2890 - ox, floorY - 8, 34 + Math.round(Math.sin(time * 9)), '#FF9A4A', 0.14);
        bits.forEach(b => { if (b.glow) glow(b.x - ox, floorY + b.y, 3, '#FFF08A', 0.3); });
      }
    }

    /* hearts, and the boss's health */
    for (let i = 0; i < 5; i++) { const s = heartSprite(i < hero.hp).normal; ctx.drawImage(s, 6 + i * 10, 6); }
    const boss = monsters.find(m => m.type === 'boss');
    if (!room && !boss.dead && Math.abs(boss.x - hero.x) < 240) {
      const bw = Math.min(byHand() ? 100 : 160, W - 40), bx = Math.round((W - bw) / 2), by = floorY + 26;
      R(ctx, DARK, bx - 2, by - 2, bw + 4, 9); R(ctx, '#4A2030', bx, by, bw, 5); R(ctx, '#F0455A', bx, by, bw * boss.hp / boss.max, 5); R(ctx, '#FF9AA6', bx, by, bw * boss.hp / boss.max, 1);
      names.push([W / 2, by - 3, 'The Final Bug']);
    }
    if (fade > 0) { ctx.globalAlpha = Math.min(1, fade); R(ctx, '#15132A', 0, 0, W, H); ctx.globalAlpha = 1; }

    names.forEach(([x, y, t]) => { if (x > -40 && x < W + 40) label(x, y, t); });
    if (near && !busy) label(Math.max(76 / scale, Math.min(W - 76 / scale, spot(near) - ox)), floorY - Math.min(near.top || 34, room ? 66 : 42) - 4, near.verb, 'E');
    for (let i = labelUse; i < labels.length; i++) labels[i].hidden = true;
    $('gameTouch').querySelector('.touch-use').classList.toggle('is-ready', !!near);
  };

  /* ---------- running ---------- */

  const covered = () => ['resumeModal', 'galleryModal'].some(id => $(id).classList.contains('show'));
  const checkTheme = () => {
    if (night === isNight()) return;
    night = isNight(); paintLayers(night);
    $('gameTheme').querySelector('use').setAttribute('href', night ? '#i-sun' : '#i-moon');
  };
  const frame = (now) => {
    if (!open) return;
    raf = requestAnimationFrame(frame);
    left += Math.min(0.1, (now - last) / 1000); last = now;
    if (busy || covered()) left = 0;
    while (left >= 1 / 60) { step(1 / 60); left -= 1 / 60; if (busy) left = 0; }
    if (started) music();
    draw();
  };

  const resize = () => {
    if (!open) return;
    const dpr = window.devicePixelRatio || 1, hand = byHand();
    const real = Math.max(1, Math.floor(Math.min(innerHeight * dpr / (hand && innerWidth > innerHeight ? 170 : 205), innerWidth * dpr / (innerHeight > innerWidth ? 150 : 215))));
    scale = real / dpr;
    W = Math.ceil(innerWidth / scale); H = Math.ceil(innerHeight / scale);
    canvas.width = W; canvas.height = H; canvas.style.width = W * scale + 'px'; canvas.style.height = H * scale + 'px';
    floorY = hand ? Math.round(innerWidth > innerHeight ? H * 0.72 : H * 0.62) : H - 46;
    game.classList.toggle('is-touch', hand);
  };

  const others = [...document.body.children].filter(e => e !== game && !['SCRIPT', 'STYLE'].includes(e.tagName) && !['resumeModal', 'galleryModal'].includes(e.id));
  const show = () => {
    open = true; game.hidden = false; others.forEach(e => { e.inert = true; });
    if (!worldArt) { paintWorld(); reset(); }
    checkTheme(); updateCount(); resize(); showTitle();
    last = performance.now(); left = 0; raf = requestAnimationFrame(frame);
  };
  const close = () => {
    open = false; busy = false; cancelAnimationFrame(raf); game.hidden = true; shade.hidden = true; afterClose = null;
    others.forEach(e => { e.inert = false; }); if (audio) audio.suspend();
    $('gameStart').focus({ preventScroll: true });
  };

  /* ---------- controls ---------- */

  const KEYS = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'jump', KeyW: 'jump', Space: 'hit', ArrowDown: 'down', KeyS: 'down', KeyF: 'hit', KeyJ: 'hit', KeyX: 'hit', KeyE: 'use', Enter: 'use', KeyQ: 'journal' };
  const press = (k) => {
    if (busy) return;
    keys[k] = true;
    if (k === 'jump') taps.jump = 0.12; else if (k === 'hit') taps.hit = 0.15; else if (k === 'use') use(); else if (k === 'journal') showJournal();
  };
  window.addEventListener('keydown', (e) => {
    if (!open || covered() || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === 'Escape') { e.preventDefault(); if (busy && !win.classList.contains('is-title')) closeWindow(); else if (busy && started) closeWindow(); else if (!busy) showTitle(); return; }
    const k = KEYS[e.code];
    if (!k) return;
    if (busy) {
      /* a fight should not close a scroll before it can be read */
      if (performance.now() - openedAt < 700 && !win.classList.contains('is-title')) { e.preventDefault(); return; }
      if (e.code === 'Enter') return;
      if (k === 'use' && !e.repeat) { e.preventDefault(); if (win.classList.contains('is-title')) begin(); else closeWindow(); }
      return;
    }
    e.preventDefault();
    if (!e.repeat) press(k);
  }, true);
  window.addEventListener('keyup', (e) => { const k = KEYS[e.code]; if (k) keys[k] = false; });
  window.addEventListener('blur', () => Object.keys(keys).forEach(k => { keys[k] = false; }));

  canvas.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' && e.button === 0) press('hit'); });
  labelBox.addEventListener('pointerdown', (e) => { if (e.target.closest('.is-prompt')) { e.preventDefault(); press('use'); } });
  window.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch' && !finger) { finger = true; resize(); } }, true);
  $('gameTouch').querySelectorAll('button').forEach(b => {
    const k = b.dataset.key;
    b.addEventListener('pointerdown', (e) => { e.preventDefault(); b.classList.add('is-down'); press(k); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => b.addEventListener(t, () => { b.classList.remove('is-down'); keys[k] = false; }));
    b.addEventListener('contextmenu', (e) => e.preventDefault());
  });

  const showSound = () => { $('gameSound').setAttribute('aria-pressed', String(!muted)); $('gameSound').querySelector('use').setAttribute('href', muted ? '#i-mute' : '#i-sound'); };
  $('gameSound').addEventListener('click', () => { muted = !muted; try { localStorage.setItem('gameMuted', muted ? '1' : '0'); } catch { /* not kept */ } showSound(); canvas.focus(); });
  $('gameTheme').addEventListener('click', () => { $('themeToggle').click(); canvas.focus(); });
  $('gameJournalBtn').addEventListener('click', () => { if (!busy) showJournal(); });
  $('gameExit').addEventListener('click', close);
  $('gameStart').addEventListener('click', show);
  new MutationObserver(() => { if (open) checkTheme(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', () => { if (!open || !audio) return; if (document.hidden) audio.suspend(); else audio.resume(); last = performance.now(); });
  showSound();
})();
