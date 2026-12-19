#!/usr/bin/env node
/*
 * Injects theme.css + theme.js into Steam Big Picture through Steam's CEF
 * debugging port (Steam must be running with -cef-enable-debugging).
 *
 *   node inject.js            one-shot injection
 *   node inject.js --watch    keep watching and re-inject after page reloads
 *   node inject.js --remove   remove the theme from the current Big Picture
 *
 * Nothing in the Steam installation is modified: closing Big Picture / Steam
 * removes the theme completely.
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = Number(process.env.STEAM_CDP_PORT || 8080);
const WATCH = process.argv.includes('--watch');
const REMOVE = process.argv.includes('--remove');
const CSS_FILE = path.join(__dirname, 'theme.css');
const JS_FILE = path.join(__dirname, 'theme.js');
const OVERLAY_CSS_FILE = path.join(__dirname, 'overlay.css');
const sleep = ms => new Promise(r => setTimeout(r, ms));

function getJson(url) {
  return new Promise((res, rej) => {
    const req = http.get(url, r => {
      let d = '';
      r.on('data', c => d += c);
      r.on('end', () => { try { res(JSON.parse(d)); } catch (e) { rej(e); } });
    });
    req.on('error', rej);
    req.setTimeout(2500, () => req.destroy(new Error('timeout')));
  });
}

function isBigPicture(t) {
  if (!t || t.type !== 'page') return false;
  const title = t.title || '';
  const url = decodeURIComponent((t.url || '').replace(/&amp;/g, '&'));
  return /Big\s*Picture/i.test(title) || /browserType=3\b/.test(url);
}

function isMenuTarget(t) {
  return !!(t && t.type === 'page' && /^MainMenu_/.test(t.title || ''));
}

async function listPages() {
  const list = await getJson(`http://127.0.0.1:${PORT}/json/list`);
  return (list || []).filter(t => t.type === 'page');
}

async function findTarget() {
  return (await listPages()).find(isBigPicture) || null;
}

/* Inject a style sheet into a small popup view (Big Picture main menu target). */
async function ensureOverlay(target) {
  const css = fs.readFileSync(OVERLAY_CSS_FILE, 'utf8');
  const hash = crypto.createHash('md5').update(css).digest('hex').slice(0, 12);
  return withTarget(target, async (evaluate) => {
    const mounted = await evaluate(`!!document.getElementById('browserview_target')`);
    if (!mounted) return false;
    const already = await evaluate(`!!document.getElementById('ps5-overlay-css') && document.getElementById('ps5-overlay-css').dataset.ps5 === ${JSON.stringify(hash)}`);
    if (already) return false;
    await evaluate(`(() => {
      let s = document.getElementById('ps5-overlay-css');
      if (!s) { s = document.createElement('style'); s.id = 'ps5-overlay-css'; document.head.appendChild(s); }
      s.dataset.ps5 = ${JSON.stringify(hash)};
      s.textContent = ${JSON.stringify(css)};
      return true;
    })()`);
    return true;
  });
}

async function removeOverlay(target) {
  return withTarget(target, evaluate => evaluate(`(() => {
    const s = document.getElementById('ps5-overlay-css');
    if (s) s.remove();
    return true;
  })()`));
}

async function withTarget(target, fn) {
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  ws.onmessage = ev => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  };
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = () => rej(new Error('WebSocket error')); });
  const send = (method, params = {}) => new Promise(res => {
    const i = ++id;
    pending.set(i, res);
    ws.send(JSON.stringify({ id: i, method, params }));
  });
  const evaluate = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.error) throw new Error(r.error.message);
    if (r.result && r.result.exceptionDetails) {
      const ex = r.result.exceptionDetails;
      throw new Error((ex.exception && (ex.exception.description || ex.exception.value)) || ex.text || 'page exception');
    }
    return r.result && r.result.result ? r.result.result.value : undefined;
  };
  try {
    await send('Runtime.enable');
    return await fn(evaluate, send);
  } finally {
    try { ws.close(); } catch { /* ignore */ }
  }
}

async function injectOnce(target) {
  const css = fs.readFileSync(CSS_FILE, 'utf8');
  const js = fs.readFileSync(JS_FILE, 'utf8');
  return withTarget(target, async (evaluate) => {
    // The CEF target can linger empty after its window was closed; only inject
    // once the Big Picture React app is actually mounted.
    const mounted = await evaluate(`!!document.getElementById('GamepadUI_Full_Root')`);
    if (!mounted) return null;
    await evaluate(`(() => {
      let s = document.getElementById('ps5-theme-css');
      if (!s) { s = document.createElement('style'); s.id = 'ps5-theme-css'; document.head.appendChild(s); }
      s.textContent = ${JSON.stringify(css)};
      return true;
    })()`);
    await evaluate(js + '\n//# sourceURL=ps5-bigpicture-theme.js\n');
    const state = await evaluate(`(() => {
      const t = window.__ps5Theme;
      return t ? { version: t.version, isHome: t.state.isHome, title: t.state.curTitle, appId: t.state.curAppId, hero: t.state.heroCurrent } : null;
    })()`);
    if (state) console.log(`[ps5-theme] active on "${target.title || 'Big Picture'}" →`, state.title || '(home not focused yet)', '(' + (state.appId || '—') + ')');
    return state;
  });
}

async function removeFrom(target) {
  return withTarget(target, async (evaluate) => {
    await evaluate(`(() => {
      if (window.__ps5Theme && window.__ps5Theme.destroy) window.__ps5Theme.destroy();
      const s = document.getElementById('ps5-theme-css');
      if (s) s.remove();
      return true;
    })()`);
  });
}

async function isStillThemed(target) {
  try {
    return await withTarget(target, evaluate => evaluate(`(() => {
      const t = window.__ps5Theme;
      return !!(t && t.version && document.getElementById('ps5-theme-css') && document.getElementById('ps5-bg') && document.getElementById('ps5-hub'));
    })()`));
  } catch { return false; }
}

async function styleOverlays() {
  let pages = [];
  try { pages = await listPages(); } catch { return; }
  for (const t of pages.filter(isMenuTarget)) {
    try {
      const done = await ensureOverlay(t);
      if (done && WATCH) console.log('[ps5-theme] main menu overlay skinned (' + t.title + ')');
    } catch { /* popup busy/closed: retried on next pass */ }
  }
}

(async () => {
  if (REMOVE) {
    const pages = await listPages().catch(() => []);
    const target = pages.find(isBigPicture);
    if (target) await removeFrom(target);
    for (const t of pages.filter(isMenuTarget)) { try { await removeOverlay(t); } catch { /* ignore */ } }
    console.log(target ? '[ps5-theme] removed from Big Picture.' : '[ps5-theme] Big Picture window not found.');
    return;
  }
  if (!WATCH) {
    let target = null;
    try { target = await findTarget(); } catch (e) { console.error('[ps5-theme] Steam CEF port ' + PORT + ' not reachable: ' + e.message); process.exit(1); }
    if (!target) { console.error('[ps5-theme] Big Picture window not found. Open it with steam://open/bigpicture.'); process.exit(1); }
    const state = await injectOnce(target);
    if (!state) { console.error('[ps5-theme] Big Picture is not ready yet; retry in a moment.'); process.exit(1); }
    await styleOverlays();
    return;
  }

  console.log('[ps5-theme] watching Steam Big Picture on port ' + PORT + ' (Ctrl+C to stop)…');
  let lastKey = '';
  for (;;) {
    try {
      const target = await findTarget();
      if (target) {
        const key = target.id;
        const themed = key === lastKey && await isStillThemed(target);
        if (!themed) {
          const state = await injectOnce(target);
          lastKey = state ? key : '';
        }
      } else {
        lastKey = '';
      }
      await styleOverlays();
    } catch { /* Steam not ready / restarting: retry */ }
    await sleep(1200);
  }
})().catch(e => { console.error('[ps5-theme] ' + e.message); process.exit(1); });
