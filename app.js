{
// Module entries: [name, description, marked Restricted?]
const MODES = {
  aqua: {
    about: 'Water has 60 modules for finding things, exploring, moving and saving time.',
    groups: {
      'Visual': [
        ['Block ESP', 'Highlights chosen blocks through walls.', 1],
        ['Netherite ESP', 'Ancient Debris, Netherite Blocks, dropped netherite and netherite gear.', 1],
        ['Stash Scanner', 'Finds groups of shulker boxes and ender chests in your render distance, including buried ones.', 1],
        ['Block Pattern Scanner', 'Finds blocks only players place: player-made blocks underground, sideways deepslate and sideways logs.', 1],
        ['Grown Amethyst Tracker', 'Finds geodes full of grown amethyst clusters. They only grow in loaded chunks, so a base is likely nearby.', 1],
        ['Sus Chunks', 'Marks chunks that show signs of players, with a score and the reasons.', 1],
        ['ESP Search', 'Search and highlight blocks, players, mobs and dropped items.', 1],
        ['Tracers', 'Lines from your view to players, mobs, items and blocks.', 1],
        ['Fullbright', 'See in the dark.'],
        ['Custom Crosshair', 'Shape, size and color of your crosshair.'],
        ['Waypoint Manager', 'Named waypoints with beams and distance.'],
        ['Chat Keyword Highlighting', 'Highlights chosen words in chat.'],
        ['Storage ESP', 'Chests, shulkers and spawners through walls, one color per kind.', 1],
        ['Nametags', 'Shows players\' health, armor, held item and distance above their heads.', 1],
        ['Trajectories', 'Shows where your arrow, pearl or potion will land.', 1],
        ['Logout Spots', 'Marks where nearby players logged out.', 1],
        ['Light Overlay', 'Marks dark spots where monsters can spawn.'],
        ['Breadcrumbs', 'Draws a trail where you have walked.'],
        ['Zoom', 'Hold a key to zoom in.'],
        ['No Hurt Cam', 'Stops the screen tilting when you are hit.'],
        ['Free Look', 'Hold a key to look around without turning your player.', 1],
        ['Name Protect', 'Hides your name on your own screen, for recording.']
      ],
      'Movement': [
        ['Freecam', 'Fly the camera freely while your player stays put.', 1],
        ['Toggle Sprint', 'Sprint automatically while walking forward.'],
        ['Zoom', 'Hold a key to zoom in.'],
        ['Water Walk', 'Walk on water. Sneak to go down.', 1],
        ['Air Guard', 'Swims you up before you run out of air.', 1],
        ['Auto Walk', 'Keeps walking forward without holding the key.', 1],
        ['Safe Walk', 'Sneaks for you at edges, so you can\'t walk off.', 1],
        ['Parkour', 'Jumps by itself at the edge of a block.', 1],
        ['Bunny Hop', 'Keeps jumping while you run.', 1],
        ['Step', 'Gets you up full blocks without pressing jump.', 1],
        ['Spider', 'Climb walls by walking into them.', 1],
        ['Flight', 'Fly like in creative mode. Double-tap jump to take off.', 1],
        ['Speed', 'Move faster.', 1],
        ['Free Look', 'Hold a key to look around without turning your player.', 1]
      ],
      'On-screen info': [
        ['Coordinates', 'Your XYZ position.'],
        ['FPS Counter', 'Frames per second.'],
        ['CPS Counter', 'Clicks per second.'],
        ['Ping Display', 'Your latency to the server.'],
        ['Keystrokes', 'Shows WASD, jump and mouse presses.'],
        ['Armor HUD', 'Your armor and its durability.'],
        ['Potion Effects HUD', 'Active effects and time left.'],
        ['Inventory HUD', 'Your main inventory on screen.'],
        ['Minimap', 'Top-down map of your whole render distance with players, Area Watch and stashes.'],
        ['Player Radar', 'Lists nearby players with distance and direction.', 1],
        ['Module List', 'Shows which features are on.'],
        ['Speedometer', 'Your speed in blocks per second.']
      ],
      'Utility': [
        ['TPAHere Manager', 'Sends repeated /tpahere requests and tracks the replies.', 1],
        ['Area Watch', 'Logs visible player activity in an area you pick, shown on the minimap.', 1],
        ['Auto Eat', 'Eats food from your hotbar when you get hungry.', 1],
        ['Auto Tool', 'Picks the best tool in your hotbar when you mine.', 1],
        ['Auto Fish', 'Reels in when a fish bites, then casts again.', 1],
        ['Auto Mine', 'Keeps mining the block you look at.', 1],
        ['Scaffold', 'Builds a bridge under you while you walk.', 1],
        ['Chest Stealer', 'Empties a chest into your inventory when you open it.', 1],
        ['Hotbar Refill', 'Refills the stack in your hand from your inventory.', 1],
        ['Death Marker', 'Saves the place where you died.'],
        ['Friends', 'Aimbot and Trigger Bot leave your friends alone.'],
        ['Player Detector', 'Alerts you when a player comes into view range.', 1],
        ['Auto GG', 'Says gg when a player you were fighting dies.', 1],
        ['Fast Place', 'Places blocks faster while you hold the button.', 1]
      ]
    }
  },
  fire: {
    about: 'Fire has 65 modules for player-versus-player fights. Some appear in more than one group.',
    groups: {
      'Crystal': [
        ['Crystal HUD', 'Crystal PvP supplies at a glance.'],
        ['Crystal Counter', 'End crystals near you, and crystals you broke.'],
        ['Totem Counter', 'How many totem items you carry.'],
        ['Obsidian Counter', 'How many obsidian items you carry.'],
        ['End Crystal Counter', 'How many end crystal items you carry.'],
        ['Crystal Range', 'Place and break range used by crystal assistance.'],
        ['Crystal Placement Assist', 'Places crystals on the obsidian you aim at.', 1],
        ['Crystal Breaking Assist', 'Hits the crystal you aim at.', 1],
        ['Surround', 'Places obsidian around your feet.', 1],
        ['Auto Totem', 'Refills your offhand with a totem.', 1],
        ['Auto Anchor', 'Automatically charges and activates the targeted anchor.', 1],
        ['Hole ESP', 'Marks holes that are safe from crystals: green bedrock, orange obsidian.', 1],
        ['Target HUD', 'Name, health, armor and distance of your target.'],
        ['Inventory Totem', 'Opening your inventory moves a totem to your offhand.', 1]
      ],
      'Mace': [
        ['Totem Counter', 'How many totem items you carry.'],
        ['Target HUD', 'Name, health, armor and distance of your target.'],
        ['Mace HUD', 'Fall distance, smash bonus, cooldown and wind charges.'],
        ['Mace Cooldown Indicator', 'Attack cooldown bar for the mace.'],
        ['Fall-Distance Indicator', 'Current fall distance next to the crosshair.'],
        ['Weapon Information', 'Held weapon, damage, speed and durability.'],
        ['Attack Timing Display', 'Shows when a full-strength smash is available.'],
        ['Mace Range', 'Colors your target by whether it is in reach.'],
        ['Stun Slam Macro', 'Axe stun then mace slam, as a configurable key sequence.', 1],
        ['Auto Pearl Catcher', 'Throws a wind charge up after your pearl the moment you throw it. Also tracks and predicts pearls.', 1],
        ['Damage Numbers', 'Shows how much damage each hit does.']
      ],
      'Sword': [
        ['Toggle Sprint', 'Sprint automatically while walking forward.'],
        ['CPS Counter', 'Clicks per second.'],
        ['Target HUD', 'Name, health, armor and distance of your target.'],
        ['Weapon Information', 'Held weapon, damage, speed and durability.'],
        ['Sword HUD', 'Cooldown, reach, crit chance and sprint state.'],
        ['Attack Cooldown Indicator', 'Cooldown bar under the crosshair.'],
        ['Reach Display', 'Distance of your last hit and your current target.'],
        ['Hit Timing Indicators', 'Shows when to hit for full damage and crits.'],
        ['Sprint Status', 'Whether you are sprinting (needed for knockback hits).'],
        ['Combat HUD', 'Health, absorption, armor, food and combat timer.'],
        ['Trigger Bot', 'Attacks by itself when your crosshair is on a target.', 1],
        ['Auto Clicker', 'Clicks repeatedly while you hold the mouse button.', 1],
        ['Auto Weapon', 'Switches to your best weapon when you aim at a target.', 1],
        ['W-Tap', 'Resets your sprint after each hit for more knockback.', 1],
        ['Damage Numbers', 'Shows how much damage each hit does.'],
        ['Auto Pot', 'Throws healing potions when your health is low.', 1]
      ],
      'Combat': [
        ['Custom Crosshair', 'Shape, size and color of your crosshair.'],
        ['Nametags', 'Shows players\' health, armor, held item and distance above their heads.', 1],
        ['Trajectories', 'Shows where your arrow, pearl or potion will land.', 1],
        ['Logout Spots', 'Marks where nearby players logged out.', 1],
        ['Coordinates', 'Your XYZ position.'],
        ['FPS Counter', 'Frames per second.'],
        ['CPS Counter', 'Clicks per second.'],
        ['Ping Display', 'Your latency to the server.'],
        ['Keystrokes', 'Shows WASD, jump and mouse presses.'],
        ['Armor HUD', 'Your armor and its durability.'],
        ['Potion Effects HUD', 'Active effects and time left.'],
        ['Player Radar', 'Lists nearby players with distance and direction.', 1],
        ['Totem Counter', 'How many totem items you carry.'],
        ['Auto Totem', 'Refills your offhand with a totem.', 1],
        ['Auto Anchor', 'Automatically charges and activates the targeted anchor.', 1],
        ['Target HUD', 'Name, health, armor and distance of your target.'],
        ['Attack Cooldown Indicator', 'Cooldown bar under the crosshair.'],
        ['Combat HUD', 'Health, absorption, armor, food and combat timer.'],
        ['Combat Status Indicators', 'Combat tag, low health and totem pop alerts.'],
        ['Aimbot', 'Smoothly turns your view toward the nearest target in front of you.', 1],
        ['Trigger Bot', 'Attacks by itself when your crosshair is on a target.', 1],
        ['Auto Clicker', 'Clicks repeatedly while you hold the mouse button.', 1],
        ['Auto Weapon', 'Switches to your best weapon when you aim at a target.', 1],
        ['W-Tap', 'Resets your sprint after each hit for more knockback.', 1],
        ['Auto Armor', 'Puts on the best armor in your inventory.', 1],
        ['Auto Log', 'Disconnects when your health gets low.', 1],
        ['Damage Numbers', 'Shows how much damage each hit does.'],
        ['Low Health Alert', 'Red screen edges and a sound when your health is low.'],
        ['No Hurt Cam', 'Stops the screen tilting when you are hit.'],
        ['Auto Pot', 'Throws healing potions when your health is low.', 1],
        ['Inventory Totem', 'Opening your inventory moves a totem to your offhand.', 1]
      ],
      'Utility': [
        ['Waypoint Manager', 'Named waypoints with beams and distance.'],
        ['Chat Keyword Highlighting', 'Highlights chosen words in chat.'],
        ['Module List', 'Shows which features are on.'],
        ['TPAHere Manager', 'Sends repeated /tpahere requests and tracks the replies.', 1],
        ['Auto Eat', 'Eats food from your hotbar when you get hungry.', 1],
        ['Hotbar Refill', 'Refills the stack in your hand from your inventory.', 1],
        ['Death Marker', 'Saves the place where you died.'],
        ['Friends', 'Aimbot and Trigger Bot leave your friends alone.'],
        ['Player Detector', 'Alerts you when a player comes into view range.', 1],
        ['Auto GG', 'Says gg when a player you were fighting dies.', 1],
        ['Name Protect', 'Hides your name on your own screen, for recording.'],
        ['Fast Place', 'Places blocks faster while you hold the button.', 1]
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

function list() {
  const want = $('find').value.trim().toLowerCase();
  const html = Object.entries(MODES[root.dataset.mode].groups).map(([g, items]) => {
    const hits = items.filter(([n, d]) => (n + ' ' + d).toLowerCase().includes(want));
    return hits.length ? `<section><h3>${g}</h3><ul>${hits.map(([n, d, f]) => `<li><b>${n}</b>${f ? ' <span class="flag">Restricted</span>' : ''}<p>${d}</p></li>`).join('')}</ul></section>` : '';
  }).join('');
  $('list').innerHTML = html || '<p>No module matches in this mode. Try another word or the other mode.</p>';
}

function show(mode) {
  root.dataset.mode = mode;
  document.querySelectorAll('[data-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === mode));
  $('about').textContent = MODES[mode].about;
  list();
  draw();
}
document.querySelectorAll('[data-set]').forEach(b => b.addEventListener('click', () => show(b.dataset.set)));
$('find').addEventListener('input', list);
addEventListener('resize', () => { size(); draw(); });
const watch = new IntersectionObserver(e => { visible = e[0].isIntersecting; });
watch.observe(cv);
size();
show('aqua');
requestAnimationFrame(tick);
}
