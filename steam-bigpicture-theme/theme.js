/*
 * PS5 Game Launcher — Steam Big Picture theme for Windows (prototype).
 *
 * Home is now an overlay that reproduces the PS5 Launcher replica exactly
 * (same top bar, 92px tiles with the conic focus ring, label under the active
 * tile, game hub at 38.4vh / actions +46px / cards at 56.5vh), driven by the
 * real Steam recent-games list (still present, invisible, so keyboard and
 * controller navigation keep working). Sub-pages (Settings, Library,
 * Downloads, Media, game pages…) use theme.css; the Big Picture main menu
 * overlay is skinned by overlay.css through inject.js.
 * No Steam file is modified.
 */
(() => {
  'use strict';
  const THEME_VERSION = 21;
  const docEl = document.documentElement;
  const root = document.getElementById('GamepadUI_Full_Root');
  if (!root) return;
  if (window.__ps5Theme && window.__ps5Theme.version === THEME_VERSION && document.getElementById('ps5-bg')) {
    window.__ps5Theme.refresh();
    return;
  }
  if (window.__ps5Theme && typeof window.__ps5Theme.destroy === 'function') {
    try { window.__ps5Theme.destroy(); } catch { /* old instance already gone */ }
  }
  let alive = true;
  const ac = new AbortController();

  /* ---------- Icons & top bar (exact PS5 Launcher replica markup) ---------- */
  const S = inner => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const ICONS = {
    search: S('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>'),
    gear: S('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'),
    clock: S('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>'),
    info: S('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),
    list: S('<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>'),
    dots: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="6" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18" cy="12" r="1.6"/></svg>'
  };
  const XBOX_SVG = '<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M6.6 4.5a15 15 0 0 1 18.8 0C23 3.9 19 5.7 16 7.6 13 5.7 9 3.9 6.6 4.5ZM5 6C1 10-1.7 19 5 26c-1.2-3.3 3-10.3 7.9-15C9 7.6 6.5 5.7 5 6Zm22 0c4 4 6.7 13 0 20 1.2-3.3-3-10.3-7.9-15C23 7.6 25.5 5.7 27 6ZM6.6 27.7C5.5 25.6 11 18.5 16 14.5c5 4 10.5 11.1 9.4 13.2a15 15 0 0 1-18.8 0Z"/></svg>';
  const PS2_SVG = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#080b18" stroke="#829de3" stroke-width="1.5"/><path d="M5 19h11v5H6v6 M18 30h6V19h6 M32 19h10v5H32v6h10" stroke="#8abaff" fill="none" stroke-width="1.9" stroke-linejoin="round"/></svg>';
  const SWITCH_SVG = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23.5" fill="#e60012"/><path d="M22 9h-3a9 9 0 0 0-9 9v12a9 9 0 0 0 9 9h3Z" fill="none" stroke="#fff" stroke-width="2.6"/><circle cx="16.6" cy="18" r="3.1" fill="#fff"/><path fill="#fff" fill-rule="evenodd" d="M26 7.7h3A10.3 10.3 0 0 1 39.3 18v12A10.3 10.3 0 0 1 29 40.3h-3ZM32.5 23a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 1 0 0-7.2Z"/></svg>';

  const TOPBAR_HTML = `
    <nav class="ps5-tabs"><span class="ps5-tab active">Games</span><span class="ps5-tab">Media</span></nav>
    <div class="ps5-tb-right">
      <span class="ps5-tb-icon">${ICONS.search}</span>
      <span class="ps5-tb-icon">${ICONS.gear}</span>
      <span class="ps5-tb-plat">${XBOX_SVG}</span>
      <span class="ps5-tb-plat"><img src="https://psclaud.com/assets/ps3-icon.png" alt=""></span>
      <span class="ps5-tb-plat"><img src="https://psclaud.com/assets/ps4-logo.png" alt=""></span>
      <span class="ps5-tb-plat">${PS2_SVG}</span>
      <span class="ps5-tb-plat">${SWITCH_SVG}</span>
      <span class="ps5-tb-profile"><span class="ps5-avatar">P</span><i class="ps5-tb-online"></i></span>
      <span class="ps5-tb-clock" id="ps5-clock">12:00 PM</span>
    </div>`;

  /* ---------- Build our layer once ---------- */
  let bg = document.getElementById('ps5-bg');
  if (!bg) {
    bg = document.createElement('div');
    bg.id = 'ps5-bg'; bg.setAttribute('aria-hidden', 'true');
    bg.innerHTML = '<div class="ps5-aurora"></div><div class="ps5-hero" id="ps5-hero-a"></div><div class="ps5-hero" id="ps5-hero-b"></div><canvas class="ps5-stars"></canvas><div class="ps5-scrim"></div>';
    root.insertBefore(bg, root.firstChild);
  }
  let topnav = document.getElementById('ps5-topnav');
  if (!topnav) {
    topnav = document.createElement('div');
    topnav.id = 'ps5-topnav'; topnav.setAttribute('aria-hidden', 'true');
    topnav.innerHTML = TOPBAR_HTML;
    root.appendChild(topnav);
  }
  let pagebar = document.getElementById('ps5-pagebar');
  if (!pagebar) {
    pagebar = document.createElement('div');
    pagebar.id = 'ps5-pagebar'; pagebar.setAttribute('aria-hidden', 'true');
    pagebar.className = 'no-sub';
    pagebar.innerHTML = '<span class="pb-main" id="ps5-pb-main"></span><span class="pb-sep">/</span><span class="pb-sub" id="ps5-pb-sub"></span>';
    root.appendChild(pagebar);
  }
  let rowEl = document.getElementById('ps5-row');
  if (!rowEl) {
    rowEl = document.createElement('div');
    rowEl.id = 'ps5-row'; rowEl.className = 'ps5-row';
    rowEl.setAttribute('role', 'listbox'); rowEl.setAttribute('aria-label', 'Games carousel');
    root.appendChild(rowEl);
  }
  let tileLabel = document.getElementById('ps5-tile-label');
  if (!tileLabel) {
    tileLabel = document.createElement('div');
    tileLabel.id = 'ps5-tile-label'; tileLabel.className = 'ps5-tile-label';
    tileLabel.innerHTML = '<span id="ps5-tile-name"></span><span class="ps5-badge">PC</span>';
    root.appendChild(tileLabel);
  }
  let hub = document.getElementById('ps5-hub');
  if (!hub) {
    hub = document.createElement('div');
    hub.id = 'ps5-hub';
    hub.innerHTML = `
      <div class="ps5-gh-main">
        <h1 class="ps5-gh-title" id="ps5-hub-title">Steam</h1>
        <div class="ps5-gh-actions">
          <button class="ps5-pill" id="ps5-play-btn" type="button"><span>Play</span></button>
          <button class="ps5-round" id="ps5-opt-btn" type="button" title="Options" aria-label="Options">${ICONS.dots}</button>
        </div>
      </div>
      <div class="ps5-gh-cards">
        <div class="ps5-gh-card ps5-card-activity">
          <div class="ps5-ex-head">${ICONS.clock}<span>Your Activity</span></div>
          <div class="ps5-stats3">
            <div><b id="ps5-stat-time">—</b><span>Play time</span></div>
            <div><b id="ps5-stat-last">—</b><span>Last played</span></div>
            <div><b id="ps5-stat-launches">—</b><span>Launches</span></div>
          </div>
          <div class="ps5-card-foot" id="ps5-stat-foot">In your Steam library</div>
        </div>
        <div class="ps5-gh-card ps5-card-about">
          <div class="ps5-ex-head">${ICONS.info}<span>About</span></div>
          <p class="ps5-about-text" id="ps5-about-text"></p>
        </div>
        <div class="ps5-gh-card ps5-card-details">
          <div class="ps5-ex-head">${ICONS.list}<span>Game Details</span></div>
          <div class="ps5-det-row"><span>Source</span><span id="ps5-det-source">Steam</span></div>
          <div class="ps5-det-row"><span>Steam App</span><span id="ps5-det-appid">—</span></div>
          <div class="ps5-det-row"><span>Developer</span><span id="ps5-det-dev">…</span></div>
          <div class="ps5-det-row"><span>Publisher</span><span id="ps5-det-pub">…</span></div>
          <div class="ps5-det-foot">Open file location</div>
        </div>
      </div>`;
    root.appendChild(hub);
  }
  let toast = document.getElementById('ps5-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'ps5-toast';
    root.appendChild(toast);
  }
  const $ = id => document.getElementById(id);
  const hubEls = {
    title: $('ps5-hub-title'), time: $('ps5-stat-time'), last: $('ps5-stat-last'), launches: $('ps5-stat-launches'),
    foot: $('ps5-stat-foot'), about: $('ps5-about-text'), source: $('ps5-det-source'), appid: $('ps5-det-appid'), dev: $('ps5-det-dev'), pub: $('ps5-det-pub')
  };
  const heroLayers = [$('ps5-hero-a'), $('ps5-hero-b')];

  function tickClock() {
    const d = new Date();
    let h = d.getHours();
    const m = d.getMinutes();
    const ap = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    const el = document.getElementById('ps5-clock');
    if (el) el.textContent = `${h}:${String(m).padStart(2, '0')} ${ap}`;
  }
  tickClock();
  const clockTimer = setInterval(tickClock, 1000);

  let toastTimer = 0;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }
  function replayClass(el, cls, ms) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    const key = '_ps5tm_' + cls;
    clearTimeout(el[key]);
    el[key] = setTimeout(() => el.classList.remove(cls), ms);
  }
  $('ps5-opt-btn').addEventListener('click', () => showToast('PS5 Launcher theme · D-pad / stick navigate · ✕ / A select · ○ / B back'));
  $('ps5-play-btn').addEventListener('click', () => {
    const link = curFocus && curFocus.querySelector('[role="link"]');
    if (link) link.click();
  });

  /* ---------- Starfield + warm bokeh behind the key art ---------- */
  (function starfield() {
    const cv = bg.querySelector('.ps5-stars');
    if (!cv || !cv.getContext) return;
    const ctx = cv.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const warm = ['255,203,130', '255,182,104', '255,226,178', '255,163,92', '250,208,150', '255,236,205'];
    const rand = (a, b) => a + Math.random() * (b - a);
    let W = 0, H = 0, stars = [], bokeh = [];
    function sprite(c, r, core) {
      const size = Math.max(2, Math.ceil(r * 2));
      const s = document.createElement('canvas');
      s.width = s.height = Math.ceil(size * dpr);
      const c2 = s.getContext('2d');
      c2.scale(dpr, dpr);
      const gr = c2.createRadialGradient(r, r, 0, r, r, r);
      const peak = core ? 0.5 : 1;
      gr.addColorStop(0, `rgba(${c},${peak})`);
      gr.addColorStop(0.5, `rgba(${c},${peak * 0.72})`);
      gr.addColorStop(0.85, `rgba(${c},${peak * 0.24})`);
      gr.addColorStop(1, `rgba(${c},0)`);
      c2.fillStyle = gr;
      c2.beginPath(); c2.arc(r, r, r, 0, 6.2832); c2.fill();
      if (core) {
        c2.fillStyle = 'rgba(255,244,224,0.95)';
        c2.beginPath(); c2.arc(r, r, Math.max(1.4, r * 0.17), 0, 6.2832); c2.fill();
      }
      return s;
    }
    function build() {
      stars = [];
      const n = Math.round((W * H) / 9000);
      for (let i = 0; i < n; i++) {
        stars.push({ x: rand(0, W), y: rand(0, H), r: Math.random() < 0.12 ? rand(1, 1.7) : rand(0.3, 1), a: rand(0.16, 0.78), tw: rand(0.6, 2.2), ph: rand(0, 6.2832), c: Math.random() < 0.38 ? warm[(Math.random() * warm.length) | 0] : '235,240,255' });
      }
      bokeh = [];
      const nb = Math.round(Math.min(48, Math.max(20, W / 32)));
      for (let i = 0; i < nb; i++) {
        const bx = 0.05 + 1.0 * Math.pow(Math.random(), 0.6), by = 0.28 + 0.82 * Math.pow(Math.random(), 0.65);
        const rr = 4 + Math.pow(Math.random(), 2) * Math.min(W, H) * 0.05;
        const core = Math.random() < 0.3;
        const c = warm[(Math.random() * warm.length) | 0];
        bokeh.push({ x: bx * W, y: by * H, r: rr, a: rand(0.06, 0.26) * (rr > 22 ? 0.9 : 1), ph: rand(0, 6.2832), ps: rand(0.1, 0.4), sprite: sprite(c, rr, core) });
      }
    }
    function resize() {
      W = window.innerWidth; H = window.innerHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      cv.style.width = W + 'px'; cv.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    }
    function frame(now) {
      if (!alive) return;
      if (docEl.classList.contains('ps5-home') || docEl.classList.contains('ps5-page')) {
        const t = now / 1000;
        ctx.clearRect(0, 0, W, H);
        ctx.globalCompositeOperation = 'lighter';
        for (const b of bokeh) {
          const a = Math.max(0, b.a * (0.62 + 0.38 * Math.sin(t * b.ps + b.ph)));
          ctx.globalAlpha = a;
          ctx.drawImage(b.sprite, b.x - b.r, b.y - b.r, b.r * 2, b.r * 2);
        }
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
        for (const s of stars) {
          const a = s.a * (0.62 + 0.38 * Math.sin(t * s.tw + s.ph));
          ctx.fillStyle = `rgba(${s.c},${a.toFixed(3)})`;
          ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.2832); ctx.fill();
        }
      }
      requestAnimationFrame(frame);
    }
    window.addEventListener('resize', resize, { signal: ac.signal });
    resize();
    requestAnimationFrame(frame);
  })();

  /* ---------- Non-Steam games added to Steam (custom PS5 Launcher data) ---------- */
  /* Grand Theft Auto VI was added as a non-Steam shortcut pointing to the
     desktop's "VODKA (quick play)" launcher (appid 2925502361). Its replica art
     and text are used so the tile, hero and hub look exactly like the replica. */
  const CUSTOM_GAMES = {
    '2925502361': {
      title: 'Grand Theft Auto VI',
      source: 'Non-Steam',
      desc: 'The next chapter of the Grand Theft Auto series heads to the state of Leonida and the neon-soaked streets of Vice City.',
      dev: 'Rockstar Games', pub: 'Rockstar Games', last: 'Recently',
      icon: 'https://psclaud.com/assets/library/browser-grand-theft-auto-vi/icon.webp',
      hero: 'https://psclaud.com/assets/library/browser-grand-theft-auto-vi/background.webp'
    }
  };

  /* ---------- Hero background (key art of the selected game) ---------- */
  let heroCur = 0, heroCurrent = '';
  function setHero(url) {
    if (!url || url === heroCurrent) return;
    heroCurrent = url;
    heroCur = 1 - heroCur;
    const next = heroLayers[heroCur];
    next.style.backgroundImage = 'url("' + url.replace(/"/g, '%22') + '")';
    heroLayers.forEach(l => l.classList.toggle('show', l === next));
  }
  function pickHero(li) {
    const custom = li && CUSTOM_GAMES[li.dataset.id || ''];
    if (custom && custom.hero) return custom.hero;
    const wide = [...document.querySelectorAll('#Main img')].find(i => /library_hero|defaultAppHero|customimages\/[^?]*_hero/i.test(i.currentSrc || i.src || ''));
    const wideSrc = wide ? (wide.currentSrc || wide.src) : '';
    if (wideSrc && !/defaultAppHero/i.test(wideSrc)) return wideSrc;
    if (li) {
      const own = [...li.querySelectorAll('img')].map(i => i.currentSrc || i.src || '').find(s => s && !s.startsWith('data:') && !/defaultAppHero/i.test(s));
      if (own) return own;
    }
    return wideSrc || '';
  }

  /* ---------- Data for the tile row and the hub cards ---------- */
  const detailsCache = new Map();
  const titleCache = new Map();
  const coverCache = new Map();
  let detailToken = 0, curFocus = null, curLink = null, curAppId = '', curTitle = '', curPlayRaw = '', isHome = false;
  let feedEl = null, hiddenBackdrop = [];
  let rowSig = '', rowItems = [], rowActive = 0;
  let pageType = '', pageBarSig = '';
  const PAGE_CLASSES = ['ps5-settings', 'ps5-library', 'ps5-downloads', 'ps5-media', 'ps5-store', 'ps5-friends', 'ps5-game', 'ps5-generic'];
  const PAGE_LABELS = {
    settings: 'Paramètres', library: 'Bibliothèque', downloads: 'Téléchargements',
    media: 'Médias', store: 'Magasin', friends: 'Contacts et chat', game: 'Bibliothèque', generic: 'Steam Big Picture'
  };

  function stripHtml(s) {
    return String(s || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
  }
  function clip(s, n) {
    if (s.length <= n) return s;
    const cut = s.slice(0, n);
    const i = cut.lastIndexOf(' ');
    return (i > n * 0.6 ? cut.slice(0, i) : cut).replace(/[,.;:\s]+$/, '') + '…';
  }
  function shortPlay(raw) {
    if (!raw) return '';
    const h = raw.match(/(\d+[.,]?\d*)\s*(heures?|hours?|h\b)/i);
    if (h) return h[1].replace(',', '.') + 'h';
    const m = raw.match(/(\d+)\s*(minutes?|mins?)/i);
    if (m) return m[1] + 'm';
    return '';
  }
  function titleOf(li) {
    const link = li.querySelector('[role="link"]');
    const ids = ((link && link.getAttribute('aria-labelledby')) || '').split(/\s+/).filter(Boolean);
    for (const id of ids) {
      const el = document.getElementById(id);
      const t = el && el.textContent.trim();
      if (t) return t;
    }
    const cap = li.querySelector('[class~="mD402PM9LNI-"]');
    if (cap && cap.textContent.trim()) return cap.textContent.trim();
    return ((li.textContent || '').trim().split('\n')[0] || 'Steam Game').slice(0, 90);
  }
  function titleCached(li) {
    const id = li.dataset.id || '';
    if (id && titleCache.has(id)) return titleCache.get(id);
    const t = titleOf(li);
    if (id) titleCache.set(id, t);
    return t;
  }
  function playOf(li, title) {
    const cap = li.querySelector('[class~="bxuznikjijI-"]');
    if (!cap) return '';
    let t = cap.textContent.replace(/\s+/g, ' ').trim();
    const m = t.match(/(?:Derni[èe]res? semaines?|Aujourd['’]hui|Total|Last two weeks|Today|Play time|Temps de jeu)[^]{0,60}?\d+[.,]?\d*\s*(?:heures?|minutes?|hours?|mins?)/i);
    if (m) return m[0];
    if (title && t.startsWith(title)) t = t.slice(title.length).trim();
    return t.slice(0, 90);
  }

  /* ---------- Home overlay: exact PS5 Launcher row (92px tiles) ---------- */
  function collectRow(grid) {
    const lis = [...grid.querySelectorAll('[role="listitem"]')];
    const items = [];
    for (const li of lis) {
      const id = li.dataset.id || '';
      const imgs = [...li.querySelectorAll('img')].map(i => i.currentSrc || i.src || '').filter(s => s && !s.startsWith('data:'));
      const cov = imgs.find(s => /library_600x900|library_capsule|library_2x|capsule|customimages|customart/i.test(s));
      if (cov && id) coverCache.set(id, cov);
      const custom = CUSTOM_GAMES[id];
      items.push({ li, id, title: (custom && custom.title) || titleCached(li), cover: (custom && custom.icon) || cov || (id ? coverCache.get(id) : '') || '', img: imgs[0] || '' });
    }
    return items;
  }
  function resolveCover(it) {
    const custom = CUSTOM_GAMES[it.id];
    if (custom && custom.icon) return custom.icon;
    if (it.cover) return it.cover;
    if (it.id && /^\d+$/.test(it.id) && it.id !== '0') {
      return `https://shared.steamstatic.com/store_item_assets/steam/apps/${it.id}/library_600x900.jpg`;
    }
    return it.img || '';
  }
  function buildRow(items) {
    rowEl.classList.add('ps5-no-anim');
    rowEl.innerHTML = '';
    items.forEach((it, i) => {
      const el = document.createElement('div');
      el.className = 'ps5-tile'; el.dataset.i = String(i);
      el.setAttribute('role', 'option'); el.setAttribute('aria-label', it.title); el.title = it.title;
      const inner = document.createElement('div');
      inner.className = 'ps5-tile-inner';
      const img = document.createElement('img');
      img.draggable = false; img.alt = '';
      const src = resolveCover(it);
      img.dataset.src = src;
      img.onerror = () => {
        if (img.dataset.fb) { img.style.display = 'none'; return; }
        img.dataset.fb = '1';
        const cur = rowItems[i] || it;
        const fb = (cur.img && cur.img !== img.dataset.src ? cur.img : '') ||
          (cur.id ? `https://shared.steamstatic.com/store_item_assets/steam/apps/${cur.id}/header.jpg` : '');
        if (fb) {
          img.dataset.src = fb;
          if (cur.id) coverCache.set(cur.id, fb);
          img.src = fb;
        } else img.style.display = 'none';
      };
      if (src) img.src = src;
      inner.appendChild(img);
      el.appendChild(inner);
      el.addEventListener('click', () => {
        const cur = rowItems[i];
        if (!cur) return;
        const link = cur.li.querySelector('[role="link"]');
        if (!link) return;
        if (i === rowActive) link.click();
        else link.focus();
      });
      rowEl.appendChild(el);
    });
    void rowEl.offsetWidth;
  }
  function updateRowImages(items) {
    for (let i = 0; i < items.length; i++) {
      const el = rowEl.children[i];
      if (!el) continue;
      el.title = items[i].title;
      el.setAttribute('aria-label', items[i].title);
      const img = el.querySelector('img');
      if (!img || img.dataset.fb) continue;
      const src = resolveCover(items[i]);
      if (src && img.dataset.src !== src) {
        img.dataset.src = src;
        img.style.display = '';
        img.src = src;
      }
    }
  }
  function layoutRow() {
    const W = window.innerWidth;
    const small = W <= 760;
    const tile = small ? 68 : 92;
    const step = small ? 49 : 66;
    const extra = small ? 15 : 21;
    const pad = small ? Math.max(20, Math.min(40, W * 0.06)) : Math.min(112, Math.max(28, W * 0.089));
    const top = small ? 56 : 64;
    docEl.style.setProperty('--ps5-pad', pad.toFixed(1) + 'px');
    docEl.style.setProperty('--ps5-tile', tile + 'px');
    docEl.style.setProperty('--ps5-top', top + 'px');
    const anchor = pad + tile / 2;
    for (let i = 0; i < rowEl.children.length; i++) {
      const el = rowEl.children[i];
      const off = i - rowActive;
      const a = Math.abs(off);
      const dir = off === 0 ? 0 : (off > 0 ? 1 : -1);
      const cx = anchor + dir * (a === 0 ? 0 : a * step + extra);
      const x = cx - tile / 2;
      const s = off === 0 ? 1 : 0.63;
      el.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0) scale(${s})`;
      el.style.zIndex = off === 0 ? '20' : String(10 - Math.min(a, 8));
      el.style.opacity = a > 13 ? '0' : '1';
      el.style.pointerEvents = a > 10 ? 'none' : 'auto';
      el.classList.toggle('focused', off === 0);
      el.setAttribute('aria-selected', off === 0 ? 'true' : 'false');
    }
  }
  function syncRow(grid, li) {
    const items = collectRow(grid);
    const sig = items.map(x => x.id).join(',');
    const rebuilt = sig !== rowSig || rowEl.children.length !== items.length;
    if (rebuilt) { rowSig = sig; buildRow(items); }
    rowItems = items;
    updateRowImages(items);
    let idx = items.findIndex(x => x.li === li);
    if (idx < 0) idx = items.findIndex(x => x.id && x.id === li.dataset.id);
    if (idx < 0) idx = 0;
    rowActive = idx;
    layoutRow();
    if (rebuilt) requestAnimationFrame(() => requestAnimationFrame(() => rowEl.classList.remove('ps5-no-anim')));
    const active = items[idx];
    if (active) {
      const nameEl = document.getElementById('ps5-tile-name');
      if (nameEl && nameEl.textContent !== active.title) {
        nameEl.textContent = active.title;
        replayClass(tileLabel, 'swap', 520);
      }
    }
  }
  window.addEventListener('resize', () => { if (isHome) layoutRow(); }, { signal: ac.signal });

  function applyFocus(li) {
    const link = li.querySelector('[role="link"]');
    if (curLink && curLink !== link) curLink.classList.remove('ps5-focus-ring');
    curLink = link;
    if (curLink && !curLink.classList.contains('ps5-focus-ring')) curLink.classList.add('ps5-focus-ring');
    curFocus = li;
    const appId = li.dataset.id || '';
    const custom = CUSTOM_GAMES[appId];
    const title = (custom && custom.title) || titleCached(li);
    const rawPlay = playOf(li, title);
    if (appId !== curAppId || title !== curTitle) {
      curAppId = appId; curTitle = title; curPlayRaw = rawPlay;
      hubEls.title.textContent = title;
      hubEls.time.textContent = shortPlay(rawPlay) || '—';
      hubEls.last.textContent = shortPlay(rawPlay) ? 'Recently' : (custom && custom.last ? custom.last : '—');
      hubEls.launches.textContent = '—';
      hubEls.foot.textContent = 'In your Steam library';
      hubEls.source.textContent = custom ? (custom.source || 'Non-Steam') : 'Steam';
      hubEls.appid.textContent = appId || '—';
      if (custom) {
        hubEls.dev.textContent = custom.dev || '—';
        hubEls.pub.textContent = custom.pub || '—';
        hubEls.about.textContent = custom.desc || '';
      } else {
        hubEls.dev.textContent = '…'; hubEls.pub.textContent = '…';
        loadDetails(appId, title);
      }
    } else if (rawPlay !== curPlayRaw) {
      curPlayRaw = rawPlay;
      hubEls.time.textContent = shortPlay(rawPlay) || '—';
      hubEls.last.textContent = shortPlay(rawPlay) ? 'Recently' : (custom && custom.last ? custom.last : '—');
    }
    const hero = pickHero(li);
    if (hero) setHero(hero);
  }

  function loadDetails(appId, title) {
    const token = ++detailToken;
    const fallback = `Installed and ready to play. Launch ${title} from this tile, or press ✕ / A to open it in Steam.`;
    if (!appId || appId === '0') {
      hubEls.dev.textContent = '—'; hubEls.pub.textContent = '—'; hubEls.about.textContent = fallback; return;
    }
    if (detailsCache.has(appId)) {
      applyDetails(appId, detailsCache.get(appId), title, fallback);
      return;
    }
    hubEls.about.textContent = fallback;
    fetch(`https://store.steampowered.com/api/appdetails?appids=${encodeURIComponent(appId)}&l=english&cc=fr`)
      .then(r => r.json())
      .then(j => {
        const d = j && j[appId] && j[appId].success ? j[appId].data : null;
        detailsCache.set(appId, d);
        if (token === detailToken) applyDetails(appId, d, title, fallback);
      })
      .catch(() => {
        detailsCache.set(appId, null);
        if (token === detailToken) applyDetails(appId, null, title, fallback);
      });
  }
  function applyDetails(appId, d, title, fallback) {
    if (appId !== curAppId) return;
    if (!d) {
      hubEls.dev.textContent = '—'; hubEls.pub.textContent = '—';
      hubEls.about.textContent = fallback;
      return;
    }
    const dev = (d.developers || []).join(', ') || '—';
    const pub = (d.publishers || []).join(', ') || '—';
    const desc = stripHtml(d.short_description || d.about_the_game || d.detailed_description || '');
    hubEls.dev.textContent = dev;
    hubEls.pub.textContent = pub;
    hubEls.about.textContent = desc ? clip(desc, 260) : fallback;
  }

  /* ---------- Detect the home hub and swap Steam's chrome for ours ---------- */
  function findFocused(grid) {
    const ae = document.activeElement;
    let li = ae && ae.closest ? ae.closest('[role="listitem"]') : null;
    if (li && !grid.contains(li)) li = null;
    if (!li) {
      const tok = grid.querySelector('[class~="LhH5J207YUM-"]');
      if (tok) li = tok.closest('[role="listitem"]');
    }
    if (!li) li = grid.querySelector('[role="listitem"]');
    return li;
  }
  function findFeed(tabs, grid) {
    let a = tabs;
    while (a && a.parentElement && a.parentElement.id !== 'Main') {
      const p = a.parentElement;
      if (a.contains(grid)) break;
      if (p.contains(grid)) break;
      a = p;
    }
    return a;
  }
  function leaveHome() {
    if (!isHome) return;
    isHome = false;
    docEl.classList.remove('ps5-home');
    if (feedEl) feedEl.classList.remove('ps5-hide-el');
    feedEl = null;
    hiddenBackdrop.forEach(el => el.classList.remove('ps5-ghost-el', 'ps5-hide-el'));
    hiddenBackdrop = [];
    if (curLink) { curLink.classList.remove('ps5-focus-ring'); curLink = null; }
    curFocus = null;
  }

  /* ---------- Sub-pages: Settings, Library, Downloads, Media, Store… ---------- */
  function detectPage(main) {
    const footerTxt = (document.getElementById('Footer') && document.getElementById('Footer').innerText) || '';
    if (main.querySelector('.PageListColumn') && main.querySelector('[role="tab"][id*="/settings/"]')) return 'settings';
    if (main.querySelector('.CSSGrid_Measure') || [...main.querySelectorAll('[role="tab"]')].some(t => /AllGames|Installed|Favorites|DesktopApps/.test(t.id || ''))) return 'library';
    const gameTab = main.querySelector('[role="tab"][id$="YourStuff"], [role="tab"][id$="GameInfo"], [role="tab"][id$="Community"]');
    if (gameTab) return 'game';
    if (main.querySelector('[data-rfd-droppable-id]')) return 'downloads';
    const txt = (main.innerText || '').trim();
    if (/Menu du magasin|Ajouter au panier|Store Menu|Add to Cart/i.test(footerTxt) || /^https?:\/\/store\.steampowered\.com/.test(txt)) return 'store';
    if (/Sélectionner le jeu|Filtrer|Select Game|Filter/i.test(footerTxt)) return 'media';
    if (/Contacts|Amis|Friends/i.test(txt.slice(0, 120)) && /chat/i.test(txt.slice(0, 200))) return 'friends';
    if (txt.length > 30) return 'generic';
    return null;
  }

  function enterPage(main) {
    const type = detectPage(main);
    if (!type) return;
    const label = PAGE_LABELS[type] || 'Steam Big Picture';
    let sub = '';
    if (type === 'settings' || type === 'library') {
      const at = main.querySelector('[role="tab"][aria-selected="true"]');
      if (at) sub = at.innerText.replace(/\d+/g, ' ').replace(/\s+/g, ' ').trim();
      if (sub && sub === sub.toLocaleUpperCase()) sub = sub.charAt(0) + sub.slice(1).toLowerCase();
    } else if (type === 'game') {
      const t = main.querySelector('[class~="NVloNz72g-c-"] span') ||
        [...main.querySelectorAll('span')].find(el => el.children.length === 0 && el.textContent.trim().length > 1 && el.textContent.trim().length < 70 && el.parentElement && getComputedStyle(el.parentElement).opacity === '0');
      if (t) sub = t.textContent.trim().slice(0, 70);
    }
    if (!docEl.classList.contains('ps5-page') || type !== pageType) {
      PAGE_CLASSES.forEach(c => docEl.classList.remove(c));
      docEl.classList.add('ps5-page', 'ps5-' + type);
      pageType = type;
    }
    const sig = type + '|' + label + '|' + sub;
    if (sig !== pageBarSig) {
      pageBarSig = sig;
      const m = document.getElementById('ps5-pb-main');
      const s = document.getElementById('ps5-pb-sub');
      if (m) m.textContent = label;
      if (s) s.textContent = sub;
      if (pagebar) pagebar.classList.toggle('no-sub', !sub);
    }
  }

  function leavePage() {
    if (!pageType && !docEl.classList.contains('ps5-page')) return;
    PAGE_CLASSES.forEach(c => docEl.classList.remove(c));
    docEl.classList.remove('ps5-page');
    pageType = ''; pageBarSig = '';
    if (pagebar) pagebar.classList.add('no-sub');
  }

  function refresh() {
    if (!alive || !document.getElementById('ps5-bg') || !document.getElementById('ps5-topnav') || !document.getElementById('ps5-hub')) return;
    const main = document.getElementById('Main');
    if (!main) { leaveHome(); leavePage(); return; }

    // Home tab list = "WhatsNew" + "Friends"/"Recommended" (game pages also
    // have a WhatsNew tab, but never Friends / Recommended).
    const tabs = [...main.querySelectorAll('[role="tablist"]')].find(tl => {
      const ids = [...tl.querySelectorAll('[role="tab"]')].map(t => t.id || '');
      return ids.some(id => /WhatsNew$/.test(id)) && ids.some(id => /(Friends|Recommended)$/.test(id));
    });
    if (!tabs) {
      leaveHome();
      enterPage(main);
      return;
    }
    const grid = [...main.querySelectorAll('.ReactVirtualized__Grid')].find(g => g.querySelector('[role="listitem"]')) || main.querySelector('.ReactVirtualized__Grid');
    if (!grid) return;

    leavePage();
    if (!isHome) { isHome = true; docEl.classList.add('ps5-home'); }

    // Keep the news feed out of controller navigation
    if (!feedEl || !feedEl.isConnected) feedEl = findFeed(tabs, grid);
    if (feedEl) feedEl.classList.add('ps5-hide-el');

    // Hide Steam's own backdrop (hero <img>s); never display:none the carousel
    // wrapper or Steam's virtualized grid would unmount.
    const bds = [...main.querySelectorAll('[class~="Ii-H-52Dzjw-"]')];
    for (const el of hiddenBackdrop) if (!bds.includes(el)) el.classList.remove('ps5-ghost-el', 'ps5-hide-el');
    hiddenBackdrop = bds;
    for (const el of bds) el.classList.add('ps5-ghost-el');

    const li = findFocused(grid);
    if (li) {
      syncRow(grid, li);
      applyFocus(li);
    }
  }

  let pending = 0;
  function schedule() {
    if (!alive || pending) return;
    pending = setTimeout(() => { pending = 0; if (alive) refresh(); }, 50);
  }
  document.addEventListener('focusin', schedule, { capture: true, signal: ac.signal });
  document.addEventListener('keydown', schedule, { capture: true, signal: ac.signal });
  let mo = null;
  try {
    mo = new MutationObserver(schedule);
    mo.observe(document.body, { childList: true, subtree: true });
  } catch { /* ignore */ }
  const tickTimer = setInterval(() => { if (alive) refresh(); }, 350);

  function destroy() {
    if (!alive) return;
    alive = false;
    ac.abort();
    clearInterval(tickTimer);
    clearInterval(clockTimer);
    clearTimeout(pending);
    clearTimeout(toastTimer);
    if (mo) { try { mo.disconnect(); } catch { /* ignore */ } }
    leaveHome();
    leavePage();
    docEl.classList.remove('ps5-theme', 'ps5-home', 'ps5-page');
    PAGE_CLASSES.forEach(c => docEl.classList.remove(c));
    ['--ps5-pad', '--ps5-tile', '--ps5-top'].forEach(p => docEl.style.removeProperty(p));
    for (const id of ['ps5-bg', 'ps5-topnav', 'ps5-pagebar', 'ps5-row', 'ps5-tile-label', 'ps5-hub', 'ps5-toast']) {
      const el = document.getElementById(id);
      if (el) el.remove();
    }
    if (window.__ps5Theme && window.__ps5Theme.destroy === destroy) window.__ps5Theme = null;
  }

  window.__ps5Theme = {
    version: THEME_VERSION, refresh, leaveHome, leavePage, destroy,
    get state() { return { isHome, pageType, rowActive, curAppId, curTitle, curPlayRaw, heroCurrent }; }
  };
  docEl.classList.add('ps5-theme');
  refresh();
})();
