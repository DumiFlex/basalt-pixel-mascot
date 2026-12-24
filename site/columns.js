/* Cobble's stage: basalt columns under the stars. You can knock on the columns and draw in the sky, it snows while he
   is dressed for it, and some words you send him mean more than others. The page itself is friend.js. */
const hash = n => {
  const v = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return v - Math.floor(v);
};
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const one = l => l[Math.floor(Math.random() * l.length)];
const lerp = (a, b, t) => a + (b - a) * t;
const FIRE = ['#c23a10', '#ff7a33', '#ffc04d', '#ffe9b0'],
  STONE = ['#8b8c99', '#6f707c', '#ff7a33'],
  STARS = ['#ffffff', '#ffc04d', '#e9d3b0'];
/* the stars of the Great Hat, 0 to 1 across and down */
const HAT = [
  [0.5, 0.06],
  [0.44, 0.15],
  [0.39, 0.27],
  [0.3, 0.33],
  [0.44, 0.36],
  [0.58, 0.36],
  [0.7, 0.32],
  [0.6, 0.26],
  [0.56, 0.13],
  [0.62, 0.12],
];
const WIDE = 13; // a column in front, in drawn pixels
const top = (base, i, seed = 40, high = 0.8, amp = 0.15) =>
  Math.round(base * (high + (hash(i + seed) - 0.5) * amp + 0.09 * Math.sin(i / 3 + seed)));

let snowy = false,
  hat = [];
export function scene({ w, h, base, box }) {
  ['#1a1520', '#211824', '#2b1c28', '#3a2129', '#512a27'].forEach((c, i, l) => box(c, 0, base * (i / l.length) ** 1.15, w, h));
  for (let i = 0; i < w / 5; i++)
    box(i % 4 ? '#7d6a78' : '#e9d3b0', Math.floor(hash(i) * w), Math.floor(hash(i + 500) * base * 0.62), 1, 1);
  const row = (wide, high, amp, seed, [face, shade, edge], snow) => {
    for (let i = -1; i * wide < w; i++) {
      const x = i * wide,
        y = top(base, i, seed, high, amp),
        cut = Math.round(wide * 0.62);
      box(face, x, y, wide, h);
      box(shade, x + cut, y + 1, wide - cut, h);
      box(edge, x + 1, y - 1, wide - 2, 2);
      if (snowy) {
        box(snow, x, y - 2, wide, 2);
        box(snow, x + 1 + Math.floor(hash(i) * 4), y, Math.floor(wide / 2), 1);
      }
      if (hash(i + seed * 7) > 0.72) for (let j = 0; j < 9; j++) box('#c23a10', x + 3 + ((j >> 1) % 2), y + 5 + j, 1, 1);
    }
  };
  row(9, 0.6, 0.16, 3, ['#46303a', '#3b2831', '#563b42'], '#a9b6cc');
  row(WIDE, 0.8, 0.15, 40, ['#2f2530', '#261e28', '#433540'], '#dfe9f5');
  const at = hat.map(([x, y]) => [x * w, y * base]);
  at.forEach(([x, y], i) => {
    const [x1, y1] = at[i + 1] || (at.length === HAT.length ? at[0] : [x, y]),
      n = Math.ceil(Math.hypot(x1 - x, y1 - y) / 2);
    for (let j = 1; j < n; j++) box('#9a7a5a', lerp(x, x1, j / n), lerp(y, y1, j / n), 1, 1);
  });
  for (const [x, y] of at) {
    box('#ffc04d', x - 2, y, 5, 1);
    box('#ffc04d', x, y - 2, 1, 5);
    box('#ffffff', x, y, 1, 1);
  }
}

/* page: { stage, mascots, me, scene, say, secret, perform } */
export function setup(page) {
  const { stage, me, mascots, say } = page,
    { world } = mascots,
    back = document.getElementById('scene'),
    floor = () => stage.clientHeight - 74;
  const sheet = () => {
    const c = document.createElement('canvas');
    c.className = 'weather';
    c.ariaHidden = 'true';
    back.after(c);
    return c;
  };
  /* a sheet as big as the sky, in the same big pixels */
  const clean = c => {
    const w = Math.ceil(stage.clientWidth / 3),
      h = Math.ceil(floor() / 3);
    if (c.width !== w || c.height !== h) Object.assign(c, { width: w, height: h });
    c.style.height = `${h * 3}px`;
    const x = c.getContext('2d');
    x.clearRect(0, 0, w, h);
    return { x, w, h };
  };

  /* ---- snow, while he is dressed for it ---- */
  const snow = sheet();
  let f = 0;
  const flakes = () => {
    const { x, w, h } = clean(snow);
    if (!snowy) return;
    f++;
    for (let i = 0; i < w / 4; i++) {
      const big = i % 5 === 0;
      x.fillStyle = big ? '#ffffff' : '#a9b8d0';
      x.fillRect(
        Math.floor((hash(i + 99) * w + Math.sin(f / 22 + i) * 4 + w) % w),
        Math.floor((hash(i) * h + f * (big ? 0.9 : 0.5)) % h),
        big ? 2 : 1,
        big ? 2 : 1,
      );
    }
  };
  const dressed = () => {
    const now = me()
      .wears.split('+')
      .some(x => ['santa', 'frost', 'woolly', 'scarf'].includes(x));
    if (now === snowy) return;
    snowy = now;
    page.scene();
    flakes();
  };
  mascots.subscribe(dressed);
  dressed();
  if (!still) setInterval(() => snowy && !document.hidden && flakes(), 1000 / 16);

  /* ---- sparks ---- */
  const fx = sheet();
  let sparks = [],
    last = 0;
  const fly = t => {
    const dt = Math.min(0.05, (t - last) / 1000 || 0.016),
      { x, h } = clean(fx);
    last = t;
    sparks = sparks.filter(s => {
      s.life -= dt;
      s.vy += s.g * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      if (s.y > h - 1 && s.vy > 0) Object.assign(s, { y: h - 1, vy: s.vy * -0.35, vx: s.vx * 0.6 });
      x.fillStyle = s.c;
      if (s.life > 0.25 || Math.floor(s.life * 24) % 2) x.fillRect(Math.floor(s.x), Math.floor(s.y), s.z, s.z);
      return s.life > 0;
    });
    if (sparks.length) requestAnimationFrame(fly);
    else last = 0;
  };
  const burst = (x, y, n, colours, speed, up = 0, g = 220) => {
    if (still) return;
    if (!sparks.length) requestAnimationFrame(fly);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2,
        v = speed * (0.3 + Math.random() * 0.7);
      sparks.push({
        x: x / 3,
        y: y / 3,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - up,
        g,
        c: one(colours),
        z: Math.random() < 0.3 ? 2 : 1,
        life: 0.5 + Math.random() * 0.8,
      });
    }
  };

  /* ---- the columns and the sky ---- */
  const known = new Set();
  /* he looks up at it, if he has the time. The first time it counts as something found */
  const seen = (name, anim) => {
    const first = !known.has(name);
    if (world.scene(async s => void (await s.play(anim)), { lead: me(), ...(first && { name }) })) known.add(name);
  };
  const tenant = (mid, y) => {
    if (stage.querySelector('.tenant')) return;
    const { little } = me().pack,
      hole = document.createElement('div'),
      c = document.createElement('canvas'),
      kind = Math.floor(Math.random() * little.names.length);
    hole.className = 'tenant';
    hole.ariaHidden = 'true';
    Object.assign(hole.style, { left: `${mid - little.w * 1.5}px`, top: `${y - little.h * 3}px`, height: `${little.h * 3}px` });
    c.style.width = `${little.w * 3}px`;
    hole.append(c);
    back.after(hole);
    let n = 0;
    const draw = () => page.paint(c, little.draw(kind, n > 8 && n < 26 ? 'happy' : 'idle', n++, { dir: me().x > mid ? 1 : -1 }));
    draw();
    const go = setInterval(draw, 1000 / little.fps);
    const deep = [{ transform: 'translateY(100%)' }, { transform: 'none', offset: 0.1 }, { transform: 'none', offset: 0.9 }];
    c.animate([...deep, { transform: 'translateY(100%)' }], { duration: 3400, easing: 'ease-out' }).onfinish = () => {
      clearInterval(go);
      hole.remove();
    };
  };
  const erupt = (mid, y) => {
    let n = 0;
    const go = setInterval(() => {
      burst(mid, y, 16, FIRE, 34, 105 + Math.random() * 40);
      if (++n > 16 || still) clearInterval(go);
    }, 90);
    if (!still)
      stage.animate(
        [0, 6, -4, 5, -3, 3, 0].map(d => ({ transform: `translateY(${d}px)` })),
        { duration: 700 },
      );
    seen('He woke the volcano', 'stretch');
  };
  let knocks = 0,
    dots = 0,
    before = 0,
    fade = 0;
  back.addEventListener('click', e => {
    const b = stage.getBoundingClientRect(),
      x = e.clientX - b.left,
      y = e.clientY - b.top,
      i = Math.floor(x / 3 / WIDE),
      edge = top(Math.floor(floor() / 3), i) * 3,
      mid = (i + 0.5) * WIDE * 3;
    if (y > floor()) return;
    world.touched = performance.now();
    if (performance.now() - before > 6000) knocks = dots = 0;
    before = performance.now();
    if (y > edge) {
      burst(x, y, 8, STONE, 40, 20);
      if (++knocks < 3) tenant(mid, edge - 3);
      else {
        knocks = 0;
        erupt(mid, edge);
      }
      return;
    }
    burst(x, y, 10, STARS, 26, 0, 0);
    if (++dots < 6) return;
    dots = 0;
    clearTimeout(fade);
    const at = Math.max(0.25, Math.min(0.75, x / stage.clientWidth)),
      k = Math.min(1, 520 / stage.clientWidth),
      all = HAT.map(([u, v]) => [at + (u - 0.5) * k * 1.4, v + 0.14]);
    hat = [];
    const add = () => {
      hat = all.slice(0, still ? all.length : hat.length + 1);
      page.scene();
      fade = setTimeout(hat.length < all.length ? add : () => ((hat = []), page.scene()), hat.length < all.length ? 110 : 14000);
    };
    add();
    seen('The Great Hat', 'stars');
  });

  /* ---- the old code ---- */
  const CODE = 'arrowup arrowup arrowdown arrowdown arrowleft arrowright arrowleft arrowright b a';
  let keys = [];
  addEventListener('keydown', e => {
    keys = [...keys, e.key.toLowerCase()].slice(-10);
    if (keys.join(' ') === CODE) page.secret('pebbles');
  });

  /* ---- words that mean more to him ---- */
  const wear = x => me().wears.split('+').includes(x) || mascots.putOn(me().id, x);
  const does = (anim, line) => async () => {
    await me().act(anim);
    if (line) say('it', one(line));
  };
  const more = [
    [/\b(birthday|cake)\b/i, does('cake', ['Happy birthday! I left you the plate.'])],
    [/\b(christmas|xmas|santa|carols?|holidays?)\b/i, () => (wear('santa'), does('carols', ['Happy holidays from all the pebbles.'])())],
    [/\b(good ?night|sleep|tired)\b/i, () => me().sleep()],
    [/\b(thanks?|thank you|love|good (boy|rock|wizard))\b/i, does('hearts', ['Now I am warm all the way through.'])],
    [/\b(hi|hello|hey|hallo|hola)\b/i, does('hello', ['Hello! Pull up a rock.'])],
  ];
  page.words = [...WORDS.map(([id, re]) => [re, () => page.secret(id)]), ...more];
}
const WORDS = [
  ['pass', /\bpass(age)?\b|\bgandalf\b|\bbalrog\b/i],
  ['rps', /\bscissors\b/i],
  ['champ', /\b(rocky|fight|box(ing)?|champ\w*|stairs)\b/i],
  ['moai', /\b(easter|eggs?|moai|island)\b/i],
  ['sword', /\b(sword|king|queen|arthur|excalibur)\b/i],
  ['boulder', /\b(treasure|boulder|temple|indiana|museum)\b/i],
  ['broom', /\b(clean|brooms?|tidy|water|apprentice)\b/i],
  ['saber', /\b(force|jedi|saber|lightsaber)\b/i],
  ['snap', /\b(snap|balanced?|thanos|infinity|gauntlet)\b/i],
  ['uphill', /\b(mondays?|uphill|hill|sisyphus|push)\b/i],
  ['moon', /\b(moon|phone|home|alien|et)\b/i],
  ['mount', /\b(rushmore|presidents?|mountains?)\b/i],
  ['press', /\b(diamonds?|pressure|coal)\b/i],
  ['green', /\b(creepers?|fuse|mine ?craft)\b/i],
  ['crystals', /\b(crystals?|geode|inside)\b/i],
  ['dragon', /\bdragons?\b/i],
  ['lava', /\b(lava|floor|volcano)\b/i],
  ['melt', /\b(hot|heat|melt\w*|warm|summer)\b/i],
  ['snowball', /\bsnow\w*|\bwinter\b/i],
  ['party', /\b(party|dance|disco)\b/i],
  ['giant', /\b(small|tiny|little|short|cute)\b/i],
  ['magic', /\b(please|abracadabra|magic|hocus)\b/i],
  ['joke', /\bjokes?\b|\bfunny\b/i],
  ['pebbles', /\bpebbles?\b/i],
];
