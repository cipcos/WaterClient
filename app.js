{
// Module entries: [name, description, restricted on most servers?]
const MODES = {
  aqua: {
    about: 'Visual and utility modules for finding things, exploring and keeping track of information.',
    groups: {
      'See and find': [
        ['Block ESP', 'Outlines blocks you choose, such as ores, through walls.', 1],
        ['Netherite ESP', 'Highlights ancient debris, netherite blocks and items, and entities wearing or holding netherite.', 1],
        ['ESP Search', 'Type a block, item, mob or player name to highlight matches.', 1],
        ['Tracers', 'Draws lines to players, mobs, items and blocks.', 1],
        ['Stash Scanner', 'Finds groups of shulker boxes and ender chests in loaded chunks.', 1],
        ['Block Pattern Scanner', 'Finds underground blocks that were probably placed by players.', 1],
        ['Grown Amethyst Tracker', 'Marks heavily grown geodes, which can hint at a base nearby.', 1],
        ['Freecam', 'Moves the camera freely while your player stays still.', 1]
      ],
      'View and controls': [
        ['Fullbright', 'Brightens dark areas on your screen.'],
        ['Zoom', 'Zooms in while you hold a key.'],
        ['Toggle Sprint', 'Keeps you sprinting while you move forward.'],
        ['Custom Crosshair', 'Changes the shape and color of the crosshair.']
      ],
      'Information': [
        ['HUD', 'Coordinates, FPS, CPS, ping, keystrokes, armor, potion effects and inventory.'],
        ['Minimap', 'Top-down map of loaded terrain, visible players and Stash Scanner finds.'],
        ['Area Watch', 'Logs the visible players who enter or leave an area you pick, with their paths.'],
        ['Waypoint Manager', 'Saves places for each world and server.'],
        ['Chat Keyword Highlighting', 'Highlights your name and chosen words in chat.'],
        ['TPAHere Manager', 'Sends teleport requests and tracks the replies.']
      ]
    }
  },
  fire: {
    about: 'Player-versus-player modules in four divisions. Some appear in more than one division.',
    groups: {
      'Crystal': [
        ['Crystal Placement and Breaking Assist', 'Helps place and break end crystals.', 1],
        ['Surround', 'Places obsidian around you.', 1],
        ['Auto Totem', 'Moves a totem to your offhand.', 1],
        ['Crystal HUD and Range', 'Shows crystal fight information and range.'],
        ['Counters', 'Counts crystals, totems and obsidian.'],
        ['Target HUD', 'Shows information about your target.']
      ],
      'Mace': [
        ['Stun Slam Macro', 'Runs an axe and mace attack sequence with your normal inputs.', 1],
        ['Auto Pearl Catcher', 'Throws a wind charge after your ender pearl and shows where pearls will land.', 1],
        ['Mace HUD and Cooldown', 'Shows mace information and attack readiness.'],
        ['Fall-Distance Indicator', 'Shows how far you have fallen.'],
        ['Attack Timing and Mace Range', 'Shows timing and range.'],
        ['Weapon Info and Target HUD', 'Shows your weapon and your target.']
      ],
      'Sword': [
        ['Sword HUD and Weapon Info', 'Shows details of the weapon you hold.'],
        ['Attack Cooldown and Hit Timing', 'Shows when your next hit is ready.'],
        ['Reach Display', 'Shows reach information.'],
        ['Sprint Status and Toggle Sprint', 'Shows sprinting and can keep it on.'],
        ['Combat HUD, CPS and Target HUD', 'Shows fight information on screen.']
      ],
      'Combat': [
        ['Aimbot', 'Turns your view toward the nearest player while you hold left click.', 1],
        ['Auto Totem', 'Moves a totem to your offhand.', 1],
        ['Armor HUD and Totem Counter', 'Shows armor and totems left.'],
        ['Combat HUD and Combat Status', 'Shows fight information on screen.'],
        ['Target HUD and Attack Cooldown', 'Shows your target and when your next hit is ready.'],
        ['CPS, Keystrokes, Ping, FPS and Coordinates', 'Shows general information on screen.'],
        ['Custom Crosshair', 'Changes the shape and color of the crosshair.']
      ]
    }
  }
};

const root = document.documentElement;
const $ = id => document.getElementById(id);

// Original pixel art, drawn in code. One block is 12 art pixels.
const ART = {
  aqua: { sky: ['#0a6f86', '#0d8799', '#17a2ac', '#35bcbc'], far: '#0b6278', top: '#e2cf8f', soil: '#b99d62', rock: ['#1d4350', '#19394a', '#234c57'], ore: ['#7ff6ff', '#4dffa8', '#ffd84d'], line: '#00e5ff', plant: '#1f8f6a', suit: '#f4fdff' },
  fire: { sky: ['#4a0d0a', '#6d150c', '#97240d', '#c9430f'], far: '#3a0a09', top: '#a32a1d', soil: '#6d1a14', rock: ['#2b1210', '#231010', '#351713'], ore: ['#ffc21a', '#ff7a00', '#fff0c2'], line: '#ff8a1f', plant: '#e0451b', suit: '#ffe6cf' }
};
const rnd = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };

function draw() {
  const cv = $('scene'), p = ART[root.dataset.mode], px = 3, B = 12;
  const w = cv.width = Math.ceil(cv.clientWidth / px), h = cv.height = Math.ceil(cv.clientHeight / px);
  const c = cv.getContext('2d');
  const r = (col, x, y, a, b) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(a), Math.round(b)); };
  const base = Math.round(h * .42);
  p.sky.forEach((col, i) => r(col, 0, i * base / 4, w, h));
  for (let x = 0; x < w; x += 6) r(p.far, x, base - 14 - 12 * Math.sin(x / 31) - 8 * rnd(x, 3), 6, h);
  const cols = Math.ceil(w / B), me = Math.round(cols * .3);
  const ground = i => base + B * Math.round(Math.sin(i / 3.1) + .5 * Math.sin(i / 1.7));
  const ores = [];
  for (let i = 0; i < cols; i++) {
    const g = ground(i);
    for (let j = 0, y = g; y < h; j++, y += B) {
      const col = j === 0 ? p.top : j === 1 ? p.soil : p.rock[Math.floor(rnd(i, j) * 3)];
      r(col, i * B, y, B, B);
      for (let k = 0; k < 5; k++) r(k % 2 ? 'rgba(255,255,255,.09)' : 'rgba(0,0,0,.16)', i * B + rnd(i + k, j) * 10, y + rnd(i, j + k * 9) * 10, 2, 2);
      r('rgba(255,255,255,.07)', i * B, y, B, 1); r('rgba(0,0,0,.2)', i * B, y + B - 1, B, 1);
      if (j > 2 && y + B < h && rnd(i * 3, j * 7) > .9) ores.push([i, y]);
    }
    if (rnd(i, 99) > .62 && Math.abs(i - me) > 1) {
      const n = 2 + Math.floor(rnd(i, 5) * 5);
      for (let k = 0; k < n; k++) r(p.plant, i * B + 4 + k % 2 * 2, g - 4 * (k + 1), 3, 4);
    }
  }
  const mx = me * B, my = ground(me);
  // Tracer lines first, ore blocks on top.
  ores.forEach(([i, y]) => {
    const x2 = i * B + 6, y2 = y + 6, x1 = mx + 6, y1 = my - 14, n = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));
    if (Math.abs(i - me) < 14) for (let t = 0; t < n; t += 3) r(p.line, x1 + (x2 - x1) * t / n, y1 + (y2 - y1) * t / n, 1, 1);
  });
  ores.forEach(([i, y], n) => {
    const x = i * B, col = p.ore[n % 3];
    r('#0b1518', x, y, B, B);
    [[2, 2], [7, 3], [4, 6], [8, 8], [2, 9]].forEach(([a, b]) => r(col, x + a, y + b, 3, 2));
    c.strokeStyle = p.line; c.strokeRect(x - .5, y - .5, B + 1, B + 1);
  });
  // Player figure
  r('#10232b', mx + 2, my - 8, 3, 8); r('#1b3540', mx + 7, my - 8, 3, 8);
  r(p.line, mx + 2, my - 17, 8, 9); r(p.suit, mx - 1, my - 17, 3, 8); r(p.suit, mx + 10, my - 17, 3, 8);
  r(p.suit, mx + 2, my - 25, 8, 8); r('#10232b', mx + 5, my - 22, 5, 3); r(p.line, mx + 8, my - 22, 2, 1);
  for (let k = 0; k < w / 9; k++) r(p.line, rnd(k, 1) * w, rnd(k, 2) * base * .85, 1 + k % 2, 1 + k % 2);
}

function show(mode) {
  root.dataset.mode = mode;
  for (const m in MODES) $('mode-' + m).setAttribute('aria-pressed', m === mode);
  $('about').textContent = MODES[mode].about;
  $('list').innerHTML = Object.entries(MODES[mode].groups).map(([g, items]) =>
    `<section><h3>${g}</h3><ul>${items.map(([n, d, f]) => `<li><b>${n}</b>${f ? '<span class="flag">Restricted</span>' : ''}<span>${d}</span></li>`).join('')}</ul></section>`).join('');
  draw();
}
for (const m in MODES) $('mode-' + m).addEventListener('click', () => show(m));
addEventListener('resize', draw);
show('aqua');
}
