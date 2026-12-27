{
// Module entries: [name, description, marked Restricted?]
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
        ['Area Watch', 'Logs the visible players who enter or leave an area you pick, with their paths.', 1],
        ['Waypoint Manager', 'Saves places for each world and server.'],
        ['Chat Keyword Highlighting', 'Highlights your name and chosen words in chat.'],
        ['TPAHere Manager', 'Sends teleport requests and tracks the replies.', 1]
      ]
    }
  },
  fire: {
    about: 'Player-versus-player modules in four divisions, plus utilities. Some appear in more than one division.',
    groups: {
      'Crystal': [
        ['Crystal Placement and Breaking Assist', 'Helps place and break end crystals.', 1],
        ['Surround', 'Places obsidian around you.', 1],
        ['Auto Totem', 'Moves a totem to your offhand.', 1],
        ['Auto Anchor', 'Automates respawn anchor interactions. Only in Minecraft 1.21.11 and 26.4.', 1],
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
        ['Auto Anchor', 'Automates respawn anchor interactions. Only in Minecraft 1.21.11 and 26.4.', 1],
        ['Armor HUD and Totem Counter', 'Shows armor and totems left.'],
        ['Combat HUD and Combat Status', 'Shows fight information on screen.'],
        ['Target HUD and Attack Cooldown', 'Shows your target and when your next hit is ready.'],
        ['CPS, Keystrokes, Ping, FPS and Coordinates', 'Shows general information on screen.'],
        ['Custom Crosshair', 'Changes the shape and color of the crosshair.']
      ],
      'Utility': [
        ['Waypoint Manager', 'Saves places for each world and server.'],
        ['Chat Keyword Highlighting', 'Highlights your name and chosen words in chat.'],
        ['TPAHere Manager', 'Sends teleport requests and tracks the replies.', 1]
      ]
    }
  }
};

const root = document.documentElement;
const $ = id => document.getElementById(id);

// Pixel-art scene behind the introduction, drawn in code. The dolphin is the launcher's own sprite.
const DOLPHIN = [
  '                 oo               ',
  '                obbo              ',
  '               obbbbo             ',
  '          ooooobbbbbbooooo        ',
  'oo      oobbbbbbbbbbbbbbbbboo     ',
  'obo   oobbbmmmmmmmmmmmbbbbbbboo   ',
  ' obboobbmmmmtttttttttmmmmmbbekbo  ',
  '  obobmmmttcccccccccttmmmmmbbbbboo',
  '  obobmmwwwwwwwwwwwwwwwwwmmmbbbkko',
  ' obboobwwwwwwwwwwwwwwwwwwwwwwwoo  ',
  'obo   oowwwwwwwwwwwwwwwwwwoooo    ',
  'oo      oooowwwwwooowwwoo         ',
  '            oooo   owwo           ',
  '                    oo            '
];
const INK = { o: '#0b2a3a', b: '#2455b8', m: '#3c7fd0', t: '#00dcc0', w: '#e6faff', e: '#ffffff', k: '#07141c', c: '#00e5ff' };
const cv = $('scene'), c = cv.getContext('2d');
const still = matchMedia('(prefers-reduced-motion: reduce)');
let w = 0, h = 0, clock = 1.75, last = 0, visible = true;
const rect = (col, x, y, a, b) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(a), Math.round(b)); };
const mix = (a, b, f) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.substr(i, 2), 16) * (1 - f) + parseInt(b.substr(i, 2), 16) * f).toString(16).padStart(2, '0')).join('');
const shade = (stops, y0, y1) => { for (let y = y0; y < y1; y += 2) { const f = (y - y0) / (y1 - y0) * (stops.length - 1), i = Math.min(stops.length - 2, Math.floor(f)); rect(mix(stops[i], stops[i + 1], f - i), 0, y, w, 2); } };

function size() { w = cv.width = Math.ceil(cv.clientWidth / 4); h = cv.height = Math.ceil(cv.clientHeight / 4); }

function sun(x, y) {
  const y1 = '#ffd23f', y2 = '#ffe98a';
  for (const [a, b] of [[-3, -17], [-3, 13]]) { rect(y2, x + a + 2, y + b, 2, 4); rect(y2, x + b, y + a + 2, 4, 2); }
  for (const [a, b] of [[-13, -13], [10, -13], [-13, 10], [10, 10]]) rect(y2, x + a, y + b, 3, 3);
  rect(y1, x - 8, y - 10, 16, 20); rect(y1, x - 10, y - 8, 20, 16);
  rect('#9a5b00', x - 5, y - 4, 2, 3); rect('#9a5b00', x + 3, y - 4, 2, 3);
  rect('#9a5b00', x - 5, y + 2, 2, 2); rect('#9a5b00', x + 3, y + 2, 2, 2); rect('#9a5b00', x - 3, y + 4, 6, 2);
}
function cloud(x, y) { rect('#ffffff', x + 5, y - 4, 12, 4); rect('#ffffff', x, y, 26, 4); rect('#dff5ff', x + 2, y + 4, 26, 2); }
function fish(x, y, col) { rect(col, x, y + 1, 7, 3); rect(col, x + 1, y, 4, 5); rect(col, x - 3, y, 2, 2); rect(col, x - 3, y + 3, 2, 2); rect(col, x - 1, y + 2, 1, 1); rect('#0b2a3a', x + 4, y + 1, 1, 2); }

function sea(t) {
  const wide = w > 200, surf = wide ? Math.round(h * .5) : 48, floor = h - 6;
  shade(['#58c4f6', '#c9effd'], 0, surf);
  sun(Math.min(w * .9, w - 20), wide ? h * .2 : 22);
  [[.52, .12], [.74, .3], [.05, .1]].forEach(([a, b], i) => cloud((w * a + t * (1 + i * .4)) % (w + 40) - 30, h * b));
  shade(['#22c3e6', '#0b6fb5'], surf, h);
  for (let x = 0; x < w; x += 2) { const d = Math.round(Math.sin(x * .16 + t * 1.8) + Math.sin(x * .05 - t)); rect('#ffffff', x, surf + d, 2, 1); rect('#7fe3f5', x, surf + d + 1, 2, 2); }
  for (let i = 0; i < w / 30; i++) for (let k = 0; k < 4; k++) rect('rgba(255,255,255,.16)', (i * 37 + t * 1.5) % w + k, surf + 5 + k * 5, 2, 5);
  rect('#ffe6a3', 0, floor, w, 3); rect('#ebc06c', 0, floor + 3, w, 4);
  const reef = ['#ff6b8b', '#ff9d6b', '#b48bff'];
  for (let i = 0, x = 8; x < w; i++, x += 34) {
    if (i % 2) for (let k = 0; k < 5; k++) rect('#2fcf86', x + Math.round(Math.sin(t * 1.4 + k * .8 + i)), floor - 3 * (k + 1), 2, 3);
    else { const q = reef[i / 2 % 3]; rect(q, x, floor - 4, 9, 4); rect(q, x - 1, floor - 8, 2, 5); rect(q, x + 4, floor - 10, 2, 7); rect(q, x + 8, floor - 7, 2, 4); }
  }
  ['#ffd23f', '#ff7bab', '#ffab4a', '#fff27a'].forEach((q, i) => fish((w * (.2 + i * .24) + t * (3 + i)) % (w + 20) - 8, surf + (h - surf) * (.35 + .14 * (i % 3)) + Math.sin(t + i) * 2, q));
  // The dolphin leaps along an arc on the open right side, then swims under the surface.
  const u = (t % 7) / 7, x0 = wide ? w * .52 : w * .15, span = wide ? w * .36 : w * .6;
  const x = x0 + span * u, jump = Math.sin(u * Math.PI) * (wide ? h * .27 : 34), y = surf + 9 - jump;
  const a = -Math.cos(u * Math.PI) * .7;
  c.save(); c.beginPath(); c.rect(0, 0, w, surf + 3); c.clip();
  const z = wide ? 1.5 : 1, co = Math.cos(a) / z, si = Math.sin(a) / z;
  for (let j = -28; j < 28; j++) for (let i = -28; i < 28; i++) {
    const k = INK[(DOLPHIN[Math.round(-i * si + j * co + 7)] || '')[Math.round(i * co + j * si + 17)]];
    if (k) rect(k, x + i, y + j, 1, 1);
  }
  c.restore();
  if (u < .22 || u > .8) for (let i = 0; i < 9; i++) { const p = (u < .22 ? u : u - .8) * 5; rect('#ffffff', x + (i - 4) * (2 + p * 3), surf - Math.abs(Math.sin(p * 2.6 + i * .3)) * (10 - Math.abs(i - 4) * 1.6), 2, 2); }
}

function sunset(t) {
  shade(['#5b2a91', '#a8328f', '#f4526b', '#ff9a2e', '#ffc93a', '#ffe58f'], 0, h);
  sun(Math.min(w * .9, w - 20), w > 200 ? h * .36 : 36);
  [['#ff7a2a', .7, 9, .06], ['#ff9d2e', .8, 7, .09], ['#ffc53a', .9, 5, .13]].forEach(([q, a, amp, f], i) => {
    for (let x = 0; x < w; x += 2) { const y = h * a - Math.abs(Math.sin(x * f + t * .5 + i * 2)) * amp - Math.sin(x * .31 + t * 2.1 + i) * 3; rect(q, x, y, 2, h - y); }
  });
  for (let i = 0; i < w / 5; i++) { const s = 4 + i % 5 * 2, y = h - (i * 53 + t * s) % h; rect(i % 3 ? '#fff27a' : '#ff9ecb', (i * 71 + Math.sin(t + i) * 5) % w, y, 1 + i % 2, 1 + i % 2); }
}

function draw() { (root.dataset.mode === 'fire' ? sunset : sea)(clock); }
function tick(now) {
  if (visible && !document.hidden && !still.matches && now - last > 40) { clock += Math.min(.1, (now - last) / 1000); last = now; draw(); }
  requestAnimationFrame(tick);
}

function show(mode) {
  root.dataset.mode = mode;
  document.querySelectorAll('[data-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === mode));
  $('about').textContent = MODES[mode].about;
  $('list').innerHTML = Object.entries(MODES[mode].groups).map(([g, items]) =>
    `<section><h3>${g}</h3><ul>${items.map(([n, d, f]) => `<li><b>${n}</b>${f ? ' <span class="flag">Restricted</span>' : ''}<p>${d}</p></li>`).join('')}</ul></section>`).join('');
  draw();
}
document.querySelectorAll('[data-set]').forEach(b => b.addEventListener('click', () => show(b.dataset.set)));
addEventListener('resize', () => { size(); draw(); });
const watch = new IntersectionObserver(e => { visible = e[0].isIntersecting; });
watch.observe(cv);
size();
show('aqua');
requestAnimationFrame(tick);
}
