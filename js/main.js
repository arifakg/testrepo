{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const root = document.documentElement;
/* Set to true to switch every animation off for visitors whose system asks for reduced motion
   (Windows: Settings > Accessibility > Visual effects > Animation effects; macOS: Reduce motion). */
const RESPECT_REDUCED_MOTION = false;
const RM = RESPECT_REDUCED_MOTION && matchMedia('(prefers-reduced-motion: reduce)').matches;
root.classList.toggle('rm', RM);
const FINE = matchMedia('(pointer: fine)').matches;
/* U is the page scale: 1 up to 1440px wide, growing with the root font size on bigger screens (see html{font-size} in css).
   Anything measured in pixels here is multiplied by it; css reads it as --u to scale the product mockups. */
let U = 1;
function setU() {
  const u = parseFloat(getComputedStyle(root).fontSize) / 16 || 1;
  if (u === U && root.style.getPropertyValue('--u')) return;
  U = u;
  root.style.setProperty('--u', U.toFixed(4));
}
setU();
addEventListener('resize', setU);

/* ---------- content data ---------- */
const TICKER = [
  ['React','Re','#ffc531'],['Next.js','Nx','#cfe8dc'],['Flutter','Fl','#bfe3f5'],['Swift','Sw','#ffb4a1'],['Kotlin','Kt','#e2d4ff'],
  ['Node.js','No','#cfe8dc'],['Python','Py','#ffc531'],['Laravel','La','#ffb4a1'],['.NET','.N','#e2d4ff'],['Vue.js','Vu','#cfe8dc'],
  ['TypeScript','TS','#bfe3f5'],['Angular','An','#ffb4a1']
];
const TICKER2 = [
  ['AWS','Aw','#ffc531'],['Azure','Az','#bfe3f5'],['Google Cloud','GC','#cfe8dc'],['Docker','Dk','#bfe3f5'],['Kubernetes','K8','#e2d4ff'],
  ['PostgreSQL','Pg','#cfe8dc'],['MongoDB','Mo','#cfe8dc'],['Firebase','Fb','#ffc531'],['Shopify','Sh','#cfe8dc'],['Stripe','St','#e2d4ff'],
  ['Figma','Fg','#ffb4a1'],['TensorFlow','TF','#ffc531']
];
const INDUSTRIES = [
  {name:'Healthcare', text:'Privacy-first platforms that make care easier to book, deliver and follow up, for patients and clinicians alike.', items:['Telemedicine apps','Patient portals','Clinic management','Health and fitness trackers']},
  {name:'Fintech', text:'Secure, compliant products for moving, lending, saving and managing money, with audit trails built in.', items:['Digital wallets','Lending platforms','Payment integrations','Investment dashboards']},
  {name:'Retail and e-commerce', text:'Storefronts and back-office tools that turn browsers into loyal, returning customers.', items:['Headless storefronts','Marketplace apps','Inventory and POS','Loyalty programs']},
  {name:'Education', text:'Learning products students actually come back to, and admin tools teachers do not dread.', items:['Learning platforms','Live classroom apps','Exams and assessments','Course marketplaces']},
  {name:'Logistics', text:'Visibility and automation from the warehouse shelf to the customer’s doorstep.', items:['Fleet tracking','Delivery apps','Warehouse management','Route optimisation']},
  {name:'Real estate', text:'Listings, leads, deals and property management in one connected flow.', items:['Property portals','CRM for agents','Virtual tours','Rent and maintenance apps']},
  {name:'Travel and hospitality', text:'Booking journeys that feel effortless on every screen, from search to check-out.', items:['Booking engines','Hotel management','Trip planners','Guest experience apps']},
  {name:'Startups', text:'From napkin sketch to an investor-ready MVP, fast, without cutting the corners that matter later.', items:['MVP development','Clickable prototypes','Product discovery','Scale-up engineering']}
];
const TECH = [
  {name:'Frontend', items:[['React','UI library'],['Next.js','React framework'],['Vue.js','UI framework'],['Angular','Enterprise SPA'],['TypeScript','Typed JavaScript'],['Tailwind CSS','Styling']]},
  {name:'Mobile', items:[['Swift','Native iOS'],['Kotlin','Native Android'],['Flutter','Cross-platform'],['React Native','Cross-platform'],['Expo','Fast delivery'],['Firebase','App backend']]},
  {name:'Backend', items:[['Node.js','APIs and real-time'],['Python','Django and FastAPI'],['Laravel','PHP framework'],['.NET','Enterprise apps'],['Go','High performance'],['Java','Spring Boot']]},
  {name:'Cloud and DevOps', items:[['AWS','Cloud platform'],['Azure','Cloud platform'],['Google Cloud','Cloud platform'],['Kubernetes','Containers at scale'],['Terraform','Infrastructure as code'],['GitHub Actions','CI/CD']]},
  {name:'Data and AI', items:[['LLM APIs','Claude, OpenAI, Gemini'],['LangChain','Agent tooling'],['Vector search','pgvector, Pinecone'],['PyTorch','Deep learning'],['TensorFlow','Machine learning'],['Pandas','Data processing']]},
  {name:'Databases', items:[['PostgreSQL','Relational'],['MySQL','Relational'],['MongoDB','Document'],['Redis','Cache and queues'],['Elasticsearch','Search'],['Supabase','Postgres platform']]}
];
const CHIP_COLORS = ['#ffc531','#cfe8dc','#ffb4a1','#bfe3f5','#e2d4ff'];
const WORDS = ['products','mobile apps','websites','SaaS platforms','AI agents'];

/* ---------- static bits ---------- */
$('#yr').textContent = new Date().getFullYear();

$$('.tk').forEach(tk => {
  const set = tk.dataset.set === '1' ? TICKER2 : TICKER;
  const ul = `<ul class="tk-track">${set.map(([n, m, c]) => `<li class="tk-item" style="--c:${c}"><b>${esc(m)}</b>${esc(n)}</li>`).join('')}</ul>`;
  // four copies: when the first has slid away, the other three still cover the widest screens
  tk.innerHTML = ul + ul.replace('<ul class="tk-track">', '<ul class="tk-track" aria-hidden="true">').repeat(3);
});

$$('.bars').forEach(b => {
  b.innerHTML = [38,62,48,80,56,92,70,100,64,86].map((h, i) => `<i style="--h:${h}%;--n:${i}"></i>`).join('');
});
$$('.shop').forEach(s => {
  const shapes = [['#ffc531','50%'],['#0f5c4c','8px'],['#ff5b3a','8px 30px'],['#bfe3f5','30px 8px'],['#0e1a16','50% 50% 8px 8px'],['#e2d4ff','8px']];
  s.innerHTML = shapes.map(([c, r], i) => `<div class="prod" style="--n:${i}"><i style="--c:${c};border-radius:${r}"></i><b></b><s></s></div>`).join('');
});
$$('.cal-g').forEach(g => {
  g.innerHTML = Array.from({length: 28}, (_, i) => `<i class="${[3,9,10,16,22].includes(i) ? 'on' : ''}${i === 17 ? ' pick' : ''}"></i>`).join('');
});

/* split headings into masked words */
$$('[data-split]').forEach(h => {
  const text = h.textContent.trim();
  h.setAttribute('aria-label', text);
  h.innerHTML = text.split(/\s+/).map((w, i) => `<span class="w" aria-hidden="true"><span class="wi" style="--i:${i}">${esc(w)}</span></span>`).join(' ');
});
const fw = $('.ftr-word');
if (fw) fw.innerHTML = [...fw.textContent.trim()].map((c, i) => `<span style="--i:${i}">${esc(c)}</span>`).join('');

/* ---------- reveal + counters ---------- */
function countUp(el) {
  const end = +el.dataset.count;
  if (RM) { el.textContent = end; return; }
  const start = performance.now(), dur = 1700;
  const step = t => {
    const p = Math.min(1, (t - start) / dur);
    el.textContent = Math.round(end * (1 - Math.pow(1 - p, 4)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
$$('[data-count]').forEach(el => { el.textContent = '0'; });
const revealIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    $$('[data-count]', e.target).forEach(countUp);
    revealIO.unobserve(e.target);
  });
}, {rootMargin: '0px 0px -10% 0px', threshold: 0.01});
$$('[data-reveal],[data-split],.ftr-word').forEach(el => revealIO.observe(el));

/* ---------- loader ---------- */
const loader = $('.loader');
let isReady = false;
function ready() {
  if (isReady) return;
  isReady = true;
  root.classList.add('ready');
  if (loader) { loader.classList.add('done'); setTimeout(() => loader.remove(), 1200); }
  flock && flock.start();
}

/* ---------- header, progress, nav ---------- */
const hdr = $('.hdr'), bar = $('.progress');
let lastY = scrollY, menuOpen = false;
function onScroll() {
  const y = scrollY;
  hdr.classList.toggle('scrolled', y > 24);
  hdr.classList.toggle('hide', y > lastY && y > 480 && !menuOpen);
  lastY = y;
  const max = root.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  procUpdate();
}
addEventListener('scroll', onScroll, {passive: true});

const navLinks = $$('.nav a');
const navIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
  });
}, {rootMargin: '-45% 0px -50% 0px'});
$$('main section[id]').forEach(s => navIO.observe(s));

const burger = $('.burger'), menu = $('#menu');
function setMenu(open) {
  menuOpen = open;
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menu.classList.toggle('open', open);
  menu.inert = !open;
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) { hdr.classList.remove('hide'); setTimeout(() => $('a', menu).focus({preventScroll: true}), 300); }
}
burger.addEventListener('click', () => setMenu(!menuOpen));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && menuOpen) { setMenu(false); burger.focus(); } });
matchMedia('(min-width: 67.5625em)').addEventListener('change', e => { if (e.matches && menuOpen) setMenu(false); });

/* ---------- pointer niceties ---------- */
if (FINE && !RM) {
  $$('[data-magnetic]').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px,${(e.clientY - r.top - r.height / 2) * 0.32}px)`;
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
  const cur = $('.cur'), dot = $('.cur-dot'), ring = $('.cur-ring');
  let mx = -100, my = -100, rx = -100, ry = -100;
  addEventListener('pointermove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px,${my}px)`;
    cur.classList.add('on');
    cur.classList.toggle('hov', !!e.target.closest('a,button,summary,label,input,select,textarea,.wk,.tk-item,.chip'));
  }, {passive: true});
  document.addEventListener('pointerleave', () => cur.classList.remove('on'));
  const follow = () => {
    rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
    ring.style.transform = `translate(${rx}px,${ry}px)`;
    requestAnimationFrame(follow);
  };
  follow();
}
$$('.svc').forEach(c => c.addEventListener('pointermove', e => {
  const r = c.getBoundingClientRect();
  c.style.setProperty('--mx', `${e.clientX - r.left}px`);
  c.style.setProperty('--my', `${e.clientY - r.top}px`);
}));

/* ---------- hero flock ---------- */
const BODY = 'M23 15C26 10 34 9 38 13L38.6 20.5C38.8 21.3 39 22.2 39 23C39 32 32 39 23 39H13L4 44L8 35C6 32 6 28 7 25C9 19 16 15 23 15Z';
const BEAK = 'M37.6 12.6L46 17.5L38.4 20.8Z';
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const cut = (g, fn) => { g.globalCompositeOperation = 'destination-out'; fn(); g.globalCompositeOperation = 'source-over'; };
const SHAPES = [
  g => { // finch
    g.save(); g.translate(14, 8); g.scale(5.6, 5.6);
    g.fill(new Path2D(BODY)); g.fill(new Path2D(BEAK));
    cut(g, () => { g.lineWidth = 2.4; g.lineCap = 'round'; g.stroke(new Path2D('M13 31.5C19 30.5 25 26.5 28 21')); g.beginPath(); g.arc(32.6, 17, 2.2, 0, 7); g.fill(); });
    g.restore();
  },
  g => { // phone
    rr(g, 92, 18, 116, 264, 26);
    cut(g, () => { rr(g, 104, 42, 92, 214, 10); rr(g, 132, 264, 36, 6, 3); });
    rr(g, 114, 54, 72, 44, 8); rr(g, 114, 108, 72, 8, 4); rr(g, 114, 122, 48, 8, 4);
    rr(g, 114, 142, 33, 33, 8); rr(g, 153, 142, 33, 33, 8);
    rr(g, 114, 186, 72, 8, 4); rr(g, 114, 200, 40, 8, 4); rr(g, 114, 220, 72, 22, 11);
  },
  g => { // browser
    rr(g, 16, 46, 268, 208, 18);
    cut(g, () => {
      rr(g, 28, 82, 244, 160, 8);
      [40, 56, 72].forEach(x => { g.beginPath(); g.arc(x, 64, 5.5, 0, 7); g.fill(); });
      rr(g, 96, 57, 160, 14, 7);
    });
    rr(g, 42, 98, 120, 16, 6); rr(g, 42, 122, 96, 8, 4); rr(g, 42, 136, 80, 8, 4); rr(g, 42, 152, 62, 18, 9);
    rr(g, 180, 98, 78, 72, 10);
    [42, 117, 192].forEach(x => rr(g, x, 184, 66, 44, 8));
  },
  g => { // dashboard chart
    rr(g, 36, 40, 10, 220, 5); rr(g, 36, 250, 232, 10, 5);
    [[66, 70], [106, 112], [146, 88], [186, 150], [226, 186]].forEach(([x, h]) => rr(g, x, 240 - h, 28, h, 6));
    g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(66, 150); g.lineTo(120, 104); g.lineTo(160, 124); g.lineTo(210, 64); g.lineTo(254, 34); g.stroke();
    g.beginPath(); g.arc(254, 34, 11, 0, 7); g.fill();
  },
  g => { // AI chip
    rr(g, 78, 78, 144, 144, 24);
    cut(g, () => rr(g, 94, 94, 112, 112, 14));
    [104, 132, 160, 188].forEach(p => { rr(g, p - 1, 44, 10, 30, 5); rr(g, p - 1, 226, 10, 30, 5); rr(g, 44, p - 1, 30, 10, 5); rr(g, 226, p - 1, 30, 10, 5); });
    g.font = '700 64px Sora, Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('AI', 150, 154);
  }
];

let flock = null;
const cv = $('#flock');
if (cv) flock = (() => {
  const ctx = cv.getContext('2d');
  const S = 300, STEP = 6, SWELL = 0.22, GRID = 26; // GRID must match the 26px dot lattice in css (.hero::before, .lamp i)
  let W = 0, H = 0, dpr = 1, cx = 0, cy = 0, sc = 1;
  let shapes = [], ps = [], cols = ['#0e1a16', '#ffffff', '#ff5b3a'];
  let running = false, visible = true, started = false, shape = 0;
  const mouse = {x: -9999, y: -9999, on: false};
  /* lantern: with a fine pointer the cursor carries a light through the hero */
  const hero = $('.hero'), lampEl = $('.lamp'), lampGrid = $('.lamp i'), curEl = $('.cur'), LAMP = FINE && !RM && !!(lampEl && lampGrid && curEl);
  const lamp = {x: 0, y: 0, tx: 0, ty: 0, px: 0, py: 0, a: 0, on: false, lit: false, X: -1, Y: -1};
  let hr = {left: 0, top: 0, width: 1, height: 1}, fx = 0, fy = 0, pcx = 0, pcy = 0, inside = false, stale = true, last = 0;

  function sample(fn) {
    const o = document.createElement('canvas');
    o.width = o.height = S;
    const g = o.getContext('2d', {willReadFrequently: true});
    g.fillStyle = g.strokeStyle = '#000';
    fn(g);
    const d = g.getImageData(0, 0, S, S).data, pts = [];
    for (let y = 2, row = 0; y < S; y += STEP * 0.87, row++) for (let x = (row % 2) * STEP / 2 + 2; x < S; x += STEP) { const yi = Math.round(y), xi = Math.round(x); if (d[(yi * S + xi) * 4 + 3] > 120) pts.push([xi / S - 0.5, yi / S - 0.5]); }
    for (let i = pts.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [pts[i], pts[j]] = [pts[j], pts[i]]; }
    return pts;
  }
  function readColors() {
    cols = ['--p1', '--p2', '--p3'].map(v => {
      const s = document.createElement('i');
      s.style.color = `var(${v})`; s.style.display = 'none';
      hero.append(s);
      const c = getComputedStyle(s).color; s.remove(); return c;
    });
  }
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = cv.width = Math.round(cv.clientWidth * dpr);
    H = cv.height = Math.round(cv.clientHeight * dpr);
    cx = W / 2; cy = H / 2; sc = Math.min(W, H) * 0.96;
    if (RM) ps.forEach(p => { p.x = cx + p.tx * sc; p.y = cy + p.ty * sc; }); // static render: re-place dots for the new size
    if (!running) draw();
  }
  function build() {
    shapes = SHAPES.map(sample);
    const N = Math.min(1600, Math.max(...shapes.map(s => s.length)));
    ps = Array.from({length: N}, (_, i) => ({
      x: -0.2 * W + Math.random() * W * 0.3, y: H * (0.2 + Math.random() * 0.8),
      vx: 6 + Math.random() * 10, vy: -4 - Math.random() * 6,
      k: 0.008 + Math.random() * 0.016, ph: Math.random() * 6.28,
      c: i % 10 < 7 ? 0 : i % 10 < 9 ? 1 : 2, s: Math.random() < 0.12 ? 1.25 : 1,
      tx: 0, ty: 0, l: 0, th: 0.72 + Math.random() * 0.9
    }));
    ps.sort((a, b) => a.c - b.c);
    setShape(0, false);
    if (RM) ps.forEach(p => { p.x = cx + p.tx * sc; p.y = cy + p.ty * sc; });
  }
  function setShape(k, burst = true) {
    shape = k;
    const pts = shapes[k];
    ps.forEach((p, i) => {
      const t = pts[i % pts.length];
      p.tx = t[0]; p.ty = t[1];
      if (burst) {
        const dx = p.x - cx, dy = p.y - cy;
        p.vx += -dy * 0.03 + (Math.random() - 0.5) * 6;
        p.vy += dx * 0.03 + (Math.random() - 0.5) * 6;
      }
    });
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    const r0 = Math.max(1.2 * dpr, sc / S * STEP * 0.3);
    for (let c = 0; c < 3; c++) {
      ctx.fillStyle = cols[c];
      ctx.beginPath();
      for (const p of ps) {
        if ((p.c !== 2 && p.l > p.th ? 2 : p.c) !== c) continue; // dots deep in the light warm to coral
        const r = r0 * p.s * (1 + p.l * SWELL);
        ctx.moveTo(p.x + r, p.y);
        ctx.arc(p.x, p.y, r, 0, 6.2832);
      }
      ctx.fill();
    }
  }
  function measure() { // rects are cached; scroll and resize only mark them stale
    stale = false;
    hr = hero.getBoundingClientRect();
    const r = cv.getBoundingClientRect();
    fx = r.left - hr.left; fy = r.top - hr.top;
    aim();
  }
  function aim() {
    lamp.tx = pcx - hr.left; lamp.ty = pcy - hr.top;
    lamp.on = inside;
  }
  function glow(dt) { // eased once per flock frame (time-based, so 60Hz and 120Hz feel the same)
    if (stale) measure();
    const on = lamp.on, ease = tau => 1 - Math.exp(-dt / tau);
    if (on) {
      if (lamp.a < 0.02) { lamp.x = lamp.tx; lamp.y = lamp.ty; }
      const k = ease(140);
      lamp.x += (lamp.tx - lamp.x) * k; lamp.y += (lamp.ty - lamp.y) * k;
    }
    lamp.a += ((on ? 1 : 0) - lamp.a) * ease(230);
    const kp = ease(320);
    lamp.px += ((on ? lamp.tx / hr.width - 0.5 : 0) - lamp.px) * kp;
    lamp.py += ((on ? lamp.ty / hr.height - 0.5 : 0) - lamp.py) * kp;
    mouse.x = (lamp.x - fx) * dpr; mouse.y = (lamp.y - fy) * dpr; mouse.on = lamp.a > 0.01;
    if (on !== lamp.lit) { lamp.lit = on; lampEl.classList.toggle('on', on); curEl.classList.toggle('lit', on); }
    const X = Math.round(lamp.x), Y = Math.round(lamp.y);
    if (X === lamp.X && Y === lamp.Y) return; // at rest: no style writes
    lamp.X = X; lamp.Y = Y;
    lampEl.style.transform = `translate(${X}px,${Y}px)`;
    lampGrid.style.transform = `translate(${-(X % GRID)}px,${-(Y % GRID)}px)`; // counter-shift keeps the lit dots on the hero grid
    lampGrid.style.opacity = Math.max(0.14, 1 - Math.hypot((X / hr.width - 0.72) / 0.7, (Y / hr.height - 0.5) / 0.8) / 0.75).toFixed(2);
  }
  function tick(t) {
    if (!running) return;
    const dt = Math.min(50, t - last || 16.7); last = t;
    const kl = 1 - Math.exp(-dt / 110);
    if (LAMP) glow(dt);
    const R = (LAMP ? 180 : 110) * dpr * U, R2 = R * R;
    const ox = cx + lamp.px * 20 * dpr * U, oy = cy + lamp.py * 14 * dpr * U; // the figure leans towards the light
    for (const p of ps) {
      const tx = ox + p.tx * sc + Math.sin(t * 0.0012 + p.ph) * 1.4 * dpr;
      const ty = oy + p.ty * sc + Math.cos(t * 0.001 + p.ph) * 1.4 * dpr;
      p.vx += (tx - p.x) * p.k; p.vy += (ty - p.y) * p.k;
      let g = 0;
      if (mouse.on) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < R2) {
          const d = Math.sqrt(d2) || 1, u = 1 - d / R, f = LAMP ? u * u * u * u * 0.55 * lamp.a : u * 3.2;
          p.vx += dx / d * f; p.vy += dy / d * f;
          if (LAMP) g = u * u * (3 - 2 * u) * lamp.a;
        }
      }
      if (LAMP) p.l += (g - p.l) * kl;
      p.vx *= 0.86; p.vy *= 0.86;
      p.x += p.vx; p.y += p.vy;
    }
    draw();
    requestAnimationFrame(tick);
  }
  function play() { if (!running && visible && started && !RM && !document.hidden) { running = true; requestAnimationFrame(tick); } }
  function pause() {
    running = false;
    last = 0;
    if (lamp.lit) { lamp.lit = false; lampEl.classList.remove('on'); curEl.classList.remove('lit'); }
    lamp.a = 0; lamp.on = inside = false; mouse.on = false;
    for (const p of ps) p.l = 0;
  }

  readColors();
  const ro = new ResizeObserver(() => { size(); stale = true; });
  ro.observe(cv);
  size();
  const visIO = new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? play() : pause(); });
  visIO.observe(cv);
  document.addEventListener('visibilitychange', () => document.hidden ? pause() : play());
  const fig = cv.parentElement;
  if (LAMP) {
    hero.addEventListener('pointermove', e => { pcx = e.clientX; pcy = e.clientY; inside = true; aim(); }, {passive: true});
    hero.addEventListener('pointerleave', () => { inside = false; aim(); });
    const markStale = () => { stale = true; };
    addEventListener('scroll', markStale, {passive: true});
    addEventListener('resize', markStale);
  } else {
    fig.addEventListener('pointermove', e => {
      const r = cv.getBoundingClientRect();
      mouse.x = (e.clientX - r.left) * dpr; mouse.y = (e.clientY - r.top) * dpr; mouse.on = true;
    });
    fig.addEventListener('pointerleave', () => { mouse.on = false; });
  }
  const themeQ = matchMedia('(prefers-color-scheme: dark)');
  const recolor = () => { readColors(); if (!running) draw(); };
  themeQ.addEventListener('change', recolor);
  const themeMO = new MutationObserver(recolor);
  themeMO.observe(root, {attributes: true, attributeFilter: ['data-theme']});

  const fontsReady = document.fonts ? document.fonts.load('700 64px Sora').catch(() => {}) : Promise.resolve();
  const builtP = fontsReady.then(() => { build(); draw(); });
  return {
    built: builtP,
    start() { builtP.then(() => { started = true; RM ? draw() : play(); }); },
    to(k) { if (shapes.length) { setShape(k); if (RM) { ps.forEach(p => { p.x = cx + p.tx * sc; p.y = cy + p.ty * sc; }); draw(); } } }
  };
})();

/* rotating word */
const rot = $('#rot');
const SQUIG = '<svg class="squig" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2 12Q20 2 38 12T74 12T110 12T146 12T182 12T218 12T254 12T298 12"/></svg>';
function setWord(w, animate) {
  const old = $$('.ch', rot);
  old.forEach((c, i) => { c.style.setProperty('--i', i); c.classList.add('out'); });
  const paint = () => {
    rot.innerHTML = [...w].map((c, i) => `<span class="ch" style="--i:${i}">${c === ' ' ? '&nbsp;' : esc(c)}</span>`).join('') + SQUIG;
  };
  animate && old.length ? setTimeout(paint, 380 + old.length * 18) : paint();
}
setWord(WORDS[0], false);
let wordIdx = 0;
const heroEl = $('.hero');
let heroVisible = true;
const heroIO = new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; });
heroIO.observe(heroEl);
if (!RM) setInterval(() => {
  if (!isReady || !heroVisible || document.hidden) return;
  wordIdx = (wordIdx + 1) % WORDS.length;
  setWord(WORDS[wordIdx], true);
  flock && flock.to(wordIdx);
}, 3600);

/* start after loader */
if (RM || !loader) ready();
else {
  const loaded = new Promise(r => document.readyState === 'complete' ? r() : addEventListener('load', r, {once: true}));
  Promise.all([loaded, flock ? flock.built : null]).then(() => setTimeout(ready, Math.max(0, 1700 - performance.now())));
  setTimeout(ready, 4000);
}

/* ---------- work carousel ---------- */
const car = $('#car'), cards = $$('.wk', car), carNum = $('#carNum');
const prevB = $('[data-car="-1"]'), nextB = $('[data-car="1"]');
const carGap = () => parseFloat(getComputedStyle(car).columnGap) || 0;
const cardStep = () => cards[0].getBoundingClientRect().width + carGap();
const carGo = dir => car.scrollBy({left: dir * cardStep(), behavior: RM ? 'auto' : 'smooth'});
function carSync() {
  const step = cardStep(), cs = getComputedStyle(car);
  const inner = car.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  const n = Math.max(1, Math.round((inner + carGap()) / step)); // whole cards in view
  const i = Math.min(cards.length - n, Math.round(car.scrollLeft / step));
  carNum.textContent = n > 1 ? `${i + 1}–${i + n} / ${cards.length}` : `${i + 1} / ${cards.length}`;
  prevB.disabled = car.scrollLeft < 4;
  nextB.disabled = car.scrollLeft > car.scrollWidth - car.clientWidth - 4;
}
prevB.addEventListener('click', () => carGo(-1));
nextB.addEventListener('click', () => carGo(1));
car.addEventListener('scroll', carSync, {passive: true});
car.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') { e.preventDefault(); carGo(1); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); carGo(-1); }
});
let drag = null;
car.addEventListener('pointerdown', e => {
  if (e.pointerType !== 'mouse' || e.button !== 0) return;
  drag = {x: e.clientX, left: car.scrollLeft, moved: false};
});
addEventListener('pointermove', e => {
  if (!drag) return;
  const dx = e.clientX - drag.x;
  if (Math.abs(dx) > 4) { drag.moved = true; car.classList.add('drag'); }
  car.scrollLeft = drag.left - dx;
});
addEventListener('pointerup', () => {
  if (!drag) return;
  const moved = drag.moved;
  drag = null;
  if (moved) {
    const left = Math.round(car.scrollLeft / cardStep()) * cardStep();
    car.classList.remove('drag');
    car.scrollTo({left, behavior: RM ? 'auto' : 'smooth'});
  }
});
car.addEventListener('click', e => { if (car.classList.contains('drag')) e.preventDefault(); }, true);
carSync();
const liveIO = new IntersectionObserver(entries => entries.forEach(e => e.target.classList.toggle('live', e.isIntersecting)), {threshold: 0.3});
cards.forEach(c => liveIO.observe(c));

/* ---------- process: pinned horizontal scroll ---------- */
const proc = $('.process'), track = $('.proc-track'), view = $('.proc-view'), line = $('.proc-line');
const base = $('.pl-base'), prog = $('.pl-prog'), nodesG = $('.pl-nodes'), bird = $('.proc-bird');
const steps = $$('.step');
const wideQ = matchMedia('(min-width: 56.25em) and (min-height: 40em)');
let pMax = 0, pLen = 0, pFrom = 0, pTo = 0, nodeX = [], nodes = [];
function procLayout() {
  setU();
  const wide = wideQ.matches && !RM;
  proc.classList.toggle('pinned', wide);
  if (!wide) { proc.style.height = ''; track.style.transform = ''; return; }
  /* the strip is full-bleed: it starts with the first card on the left gutter and ends with the last card on the right one */
  const tw = track.offsetWidth, last = steps.length - 1;
  pMax = Math.max(0, tw - view.clientWidth);
  proc.style.height = `${innerHeight + pMax}px`;
  const inset = parseFloat(getComputedStyle(steps[0]).paddingLeft);
  nodeX = steps.map(s => s.offsetLeft + inset); // each node sits above its card's text edge
  const lh = 96 * U, ys = nodeX.map((_, i) => (i % 2 ? 66 : 34) * U);
  let d = `M0 ${ys[0]}L${nodeX[0]} ${ys[0]}`;
  for (let i = 1; i <= last; i++) {
    const m = (nodeX[i - 1] + nodeX[i]) / 2;
    d += `C${m} ${ys[i - 1]} ${m} ${ys[i]} ${nodeX[i]} ${ys[i]}`;
  }
  d += `L${tw} ${ys[last]}`;
  line.setAttribute('viewBox', `0 0 ${tw} ${lh}`);
  line.style.width = `${tw}px`;
  base.setAttribute('d', d); prog.setAttribute('d', d);
  nodesG.innerHTML = nodeX.map((x, i) => `<circle class="nd" cx="${x}" cy="${ys[i]}" r="${7 * U}"/>`).join('');
  nodes = $$('.nd', nodesG);
  pLen = prog.getTotalLength();
  const tail = tw - nodeX[last];
  pFrom = nodeX[0];                           // the finch waits on the first node
  pTo = pLen - tail + Math.min(tail, 64 * U); // and lands just past the last one
  prog.style.strokeDasharray = pLen;
  procUpdate();
}
function procUpdate() {
  if (!proc.classList.contains('pinned')) return;
  const r = proc.getBoundingClientRect();
  const total = proc.offsetHeight - innerHeight;
  const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
  track.style.transform = `translate3d(${-p * pMax}px,0,0)`;
  const L = pFrom + p * (pTo - pFrom);
  const a = prog.getPointAtLength(L), b = prog.getPointAtLength(Math.min(pLen, L + 2));
  const ang = Math.atan2(b.y - a.y, b.x - a.x) * 57.3;
  bird.style.transform = `translate(${a.x - 22 * U}px,${a.y - 30 * U}px) rotate(${ang * 0.6}deg)`;
  prog.style.strokeDashoffset = pLen - L;
  nodeX.forEach((x, i) => {
    const on = x <= a.x + 2;
    nodes[i] && nodes[i].classList.toggle('on', on);
    steps[i].classList.toggle('on', on);
  });
}
const procRO = new ResizeObserver(() => procLayout());
procRO.observe(document.body);
wideQ.addEventListener('change', procLayout);
if (document.fonts) document.fonts.ready.then(procLayout);

/* ---------- tabs ---------- */
const ARROW = '<svg aria-hidden="true"><use href="#arr"/></svg>';
function makeTabs(list, panel, data, render) {
  list.innerHTML = data.map((d, i) => `<button class="tab" type="button" role="tab" id="${list.id}-${i}" aria-controls="${panel.id}">${esc(d.name)}${ARROW}</button>`).join('');
  const btns = $$('.tab', list);
  const select = (i, focus) => {
    btns.forEach((b, j) => { b.setAttribute('aria-selected', String(i === j)); b.tabIndex = i === j ? 0 : -1; });
    panel.setAttribute('aria-labelledby', btns[i].id);
    panel.innerHTML = render(data[i]);
    if (focus) btns[i].focus();
  };
  btns.forEach((b, i) => b.addEventListener('click', () => select(i)));
  list.addEventListener('keydown', e => {
    const i = btns.indexOf(document.activeElement);
    if (i < 0) return;
    const n = {ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: btns.length - 1}[e.key];
    if (n === undefined) return;
    e.preventDefault();
    select((n + btns.length) % btns.length, true);
  });
  select(0);
}
makeTabs($('#indList'), $('#indPanel'), INDUSTRIES, d => `
  <div class="ip">
    <h3 style="--i:0">${esc(d.name)}</h3>
    <p style="--i:1">${esc(d.text)}</p>
    <ul>${d.items.map((x, i) => `<li style="--i:${i}">${esc(x)}</li>`).join('')}</ul>
    <a class="btn btn-ink btn-sm" href="#contact" style="--i:3">Talk to us about it ${ARROW}</a>
  </div>
  <svg class="ip-bird" aria-hidden="true"><use href="#finch"/></svg>`);
makeTabs($('#techList'), $('#techPanel'), TECH, d => d.items.map(([n, s], i) => `
  <div class="chip" style="--i:${i}"><b style="--c:${CHIP_COLORS[i % CHIP_COLORS.length]}">${esc(n.replace(/[^A-Za-z0-9]/g, '').slice(0, 2))}</b><div>${esc(n)}<span>${esc(s)}</span></div></div>`).join(''));

/* ---------- contact form ---------- */
const form = $('#form'), status = $('#formStatus');
const EMAIL = form.dataset.email;
const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
form.addEventListener('input', e => {
  const f = e.target.closest('.fld');
  if (f && f.classList.contains('err')) { f.classList.remove('err'); e.target.removeAttribute('aria-invalid'); }
});
form.addEventListener('submit', async e => {
  e.preventDefault();
  let first = null;
  $$('[required]', form).forEach(f => {
    const bad = !f.value.trim() || (f.type === 'email' && !emailOk(f.value.trim()));
    f.closest('.fld').classList.toggle('err', bad);
    bad ? f.setAttribute('aria-invalid', 'true') : f.removeAttribute('aria-invalid');
    if (bad && !first) first = f;
  });
  if (first) { first.focus(); status.textContent = 'Please fill in the highlighted fields.'; status.className = 'status bad'; return; }
  const fd = new FormData(form);
  const data = Object.fromEntries(fd);
  data.needs = fd.getAll('needs').join(', ');
  const btn = $('[type=submit]', form);
  btn.disabled = true;
  if (form.dataset.endpoint) {
    status.textContent = 'Sending…'; status.className = 'status';
    try {
      const r = await fetch(form.dataset.endpoint, {method: 'POST', headers: {'Content-Type': 'application/json', Accept: 'application/json'}, body: JSON.stringify(data)});
      if (!r.ok) throw new Error(r.status);
      form.reset();
      status.textContent = 'Thank you. Your enquiry has been sent and we will reply within one business day.';
      status.className = 'status good';
    } catch {
      status.textContent = `We couldn't send that. Please email us at ${EMAIL}.`;
      status.className = 'status bad';
    }
  } else {
    const body = `Name: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company || '-'}\nBudget: ${data.budget}\nNeeds: ${data.needs || '-'}\n\n${data.message}`;
    status.textContent = `Your email app should open with this enquiry ready to send. If it doesn't, write to ${EMAIL}.`;
    status.className = 'status good';
    try { location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Project enquiry from ' + data.name)}&body=${encodeURIComponent(body)}`; } catch {}
  }
  btn.disabled = false;
});
}
