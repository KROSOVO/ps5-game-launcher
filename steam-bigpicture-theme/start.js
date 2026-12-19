#!/usr/bin/env node
/*
 * One-click launcher for the PS5 Launcher theme (Steam Big Picture, Windows).
 *
 *  1. Makes sure Steam is running with -cef-enable-debugging (its CEF port 8080
 *     is what lets us inject CSS/JS at runtime — no Steam file is modified).
 *  2. Opens Steam Big Picture.
 *  3. Runs inject.js --watch so the theme is applied (and re-applied if Big
 *     Picture reloads).
 *
 * Keep this console window open while you use the theme; closing it stops the
 * watcher (the theme stays until Big Picture is closed or reloaded).
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn, spawnSync } = require('child_process');

const PORT = Number(process.env.STEAM_CDP_PORT || 8080);
const STEAM = process.env.STEAM_EXE || 'C:\\Program Files (x86)\\Steam\\steam.exe';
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
async function steamCdpInfo() {
  try {
    const j = await getJson(`http://127.0.0.1:${PORT}/json/version`);
    return j && /Valve Steam Client/i.test(j['User-Agent'] || '') ? j : null;
  } catch { return null; }
}
function steamRunning() {
  const r = spawnSync('tasklist', ['/FI', 'IMAGENAME eq steam.exe', '/NH'], { encoding: 'utf8', windowsHide: true });
  return /steam\.exe/i.test(r.stdout || '');
}
async function waitFor(fn, ms, step = 700) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    if (await fn()) return true;
    await sleep(step);
  }
  return false;
}
function openBigPicture() {
  spawn('cmd.exe', ['/c', 'start', '', 'steam://open/bigpicture'], { windowsHide: true, detached: true, stdio: 'ignore' }).unref();
}

(async () => {
  console.log('=== Theme PS5 Launcher pour Steam Big Picture (prototype) ===');
  if (!fs.existsSync(STEAM)) {
    console.error('Steam introuvable : ' + STEAM + '\nDéfinis la variable STEAM_EXE si ton Steam est ailleurs.');
    process.exit(1);
  }

  if (!(await steamCdpInfo())) {
    if (steamRunning()) {
      console.log('Steam tourne sans le port de débogage CEF : fermeture propre de Steam…');
      spawn(STEAM, ['-shutdown'], { detached: true, stdio: 'ignore', windowsHide: true }).unref();
      const gone = await waitFor(() => !steamRunning(), 15000, 800);
      if (!gone) {
        console.error('Steam ne s\'est pas fermé. Quitte Steam (icône de la zone de notification → Quitter) puis relance ce script.');
        process.exit(1);
      }
    }
    console.log('Démarrage de Steam avec -cef-enable-debugging…');
    spawn(STEAM, ['-cef-enable-debugging'], { detached: true, stdio: 'ignore', windowsHide: false }).unref();
    const up = await waitFor(async () => !!(await steamCdpInfo()), 45000, 1000);
    if (!up) {
      console.error('Le port CEF de Steam (' + PORT + ') ne répond pas. Un autre logiciel utilise peut-être ce port.');
      process.exit(1);
    }
    await sleep(3000);
  } else {
    console.log('Steam est déjà lancé avec le port CEF ' + PORT + '.');
  }

  console.log('Ouverture du mode Big Picture…');
  openBigPicture();

  console.log('Injection du thème (gardez cette fenêtre ouverte, Ctrl+C pour arrêter le watcher)…');
  const child = spawn(process.execPath, [path.join(__dirname, 'inject.js'), '--watch'], { stdio: 'inherit', windowsHide: false });
  child.on('exit', code => process.exit(code || 0));
})().catch(e => { console.error('Erreur : ' + e.message); process.exit(1); });
