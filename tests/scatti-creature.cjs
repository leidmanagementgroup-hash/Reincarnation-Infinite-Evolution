// Tavole ripetibili degli sprite delle stirpi (ActorArt), per confrontare build diverse: per ogni stirpe e forma evolutiva
// (0 base, 1-2 primo stadio, 3-4 secondo stadio) disegna fronte, retro, lato destro e sinistro nei due passi, la posa
// d'attacco, il lampo del colpo e il ritratto, su un fondo d'erba neutro e con ingrandimento intero (pixel nitidi).
// Uso:  node tests/scatti-creature.cjs <prima.html> [dopo.html] [--out cartella] [--kinds skeleton,bear,wyvern] [--zoom 4] [--forms 0,3]
// --ascension aggiunge etichette, scatto, attesa, attacco e due istanti della metamorfosi.
// Serve `playwright-core` FUORI dal progetto (vedi tests/prova-browser.cjs): PW_CORE=...\node_modules\playwright-core.
// Con due build salva anche il confronto PRIMA (sopra) / DOPO (sotto) per ogni stirpe. Non tocca i salvataggi.
// Controlla inoltre che ogni sprite resti dentro un riquadro ragionevole (proporzioni originali) e che non ci siano errori.
const fs = require('node:fs');
const crypto = require('node:crypto');
const path = require('node:path');
const { chromium } = require(process.env.PW_CORE || 'playwright-core');

const args = process.argv.slice(2);
const opt = (name, fallback) => { const i = args.indexOf('--' + name); return i >= 0 ? args.splice(i, 2)[1] : fallback; };
const out = path.resolve(opt('out', path.join(process.env.TEMP || '.', 'scatti-creature')));
const kinds = opt('kinds', 'skeleton,bear,wyvern').split(',').filter(Boolean);
const zoom = Number(opt('zoom', '4')) || 4;
const afterLabel = opt('after-label', 'FASE 2');
const beforeLabel = opt('before-label', 'MAIN');
const forms = opt('forms', '0,1,2,3,4').split(',').map(Number);
const sheetMode = args.indexOf('--ascension');
if (sheetMode >= 0) args.splice(sheetMode, 1);
const builds = args.map(a => path.resolve(a));
if (!builds.length) { console.log('Uso: node tests/scatti-creature.cjs <prima.html> [dopo.html] [--out dir] [--kinds a,b] [--zoom 4]'); process.exit(2); }
fs.mkdirSync(out, { recursive: true });
const fileUrl = p => 'file:///' + p.split(path.sep).join('/');

// Disegna nella pagina la tavola di una stirpe e restituisce PNG e misure dei riquadri opachi.
const SHEET = ({ kind, zoom, forms }) => {
  const cell = 48, cols = 12, rows = forms.length, pad = 2;
  const cv = document.createElement('canvas');
  cv.width = cols * cell * zoom; cv.height = rows * cell * zoom;
  const c = cv.getContext('2d'); c.imageSmoothingEnabled = false;
  const tile = document.createElement('canvas'); tile.width = tile.height = cell;
  const tc = tile.getContext('2d', { willReadFrequently: true });
  const boxes = [];
  const shots = [['down', 0], ['down', 1], ['up', 0], ['up', 1], ['right', 0], ['right', 1], ['left', 0], ['left', 1], ['down', 'attack'], ['right', 'attack'], ['down', 'hit']];
  forms.forEach((form, row) => {
    shots.forEach(([dir, st], col) => {
      tc.clearRect(0, 0, cell, cell);
      const opts = { dir, evolution: form, t: st === 1 ? 1 / 7 + .001 : 0, moving: st === 0 || st === 1, attack: st === 'attack', hit: st === 'hit' };
      if (st === 'attack' || st === 'hit') opts.moving = false;
      ActorArt.draw(tc, kind, cell / 2, cell - 4, opts);
      const d = tc.getImageData(0, 0, cell, cell).data;
      let l = cell, r = -1, t = cell, b = -1;
      for (let y = 0; y < cell; y++) for (let x = 0; x < cell; x++) if (d[(y * cell + x) * 4 + 3] > 200) { l = Math.min(l, x); r = Math.max(r, x); t = Math.min(t, y); b = Math.max(b, y); }
      boxes.push({ form, dir, st: String(st), w: r - l + 1, h: b - t + 1, clipped: l <= 0 || t <= 0 || r >= cell - 1 });
      c.fillStyle = (row + col) % 2 ? '#5f7f4c' : '#668753';
      c.fillRect(col * cell * zoom, row * cell * zoom, cell * zoom, cell * zoom);
      c.drawImage(tile, 0, 0, cell, cell, col * cell * zoom, row * cell * zoom, cell * zoom, cell * zoom);
    });
    // Ritratto (pannello del personaggio).
    tc.clearRect(0, 0, cell, cell);
    ActorArt.portrait(tc, kind, pad, pad, cell - pad * 2, { evolution: form });
    c.fillStyle = '#2c2a3a'; c.fillRect(11 * cell * zoom, row * cell * zoom, cell * zoom, cell * zoom);
    c.drawImage(tile, 0, 0, cell, cell, 11 * cell * zoom, row * cell * zoom, cell * zoom, cell * zoom);
  });
  return { png: cv.toDataURL('image/png'), boxes, w: cv.width, h: cv.height };
};

// Tavola leggibile anche fuori dal gioco, con i nomi presi dal catalogo della build.
const ASCENSIONS = ({ kind, zoom, forms, label, afterLabel, beforeLabel }) => {
  const race = Game.races.find(r => r.id === kind);
  if (!race) throw new Error('Stirpe sconosciuta: ' + kind);
  const cell = 56, foot = 50, pitch = cell * zoom + 6, first = 238, head = 88;
  const shots = [
    ['Fronte', 'down', {}], ['Retro', 'up', {}], ['Profilo', 'right', {}],
    ['Passo I', 'right', { moving:true,t:.16 }], ['Passo II', 'right', { moving:true,t:.29 }],
    ['Scatto I', 'right', { moving:true,fast:true,t:.10 }], ['Scatto II', 'right', { moving:true,fast:true,t:.19 }],
    ['Attesa', 'down', { t:.55 }], ['Carica', 'right', { attack:true,attackTime:.19 }],
    ['Colpo', 'right', { attack:true,attackTime:.08 }],
    ['Muta I', 'down', { time:.10 }], ['Muta II', 'down', { time:.42 }], ['Ritratto']
  ];
  const labels = ['Forma iniziale','Assalto · I','Custodia · I','Assalto · II','Custodia · II'];
  const names = [race.name,...race.forms.map(f => f.name),...race.forms.map(f => f.next.name)];
  const cv = document.createElement('canvas');
  cv.width = first + pitch * shots.length + 12;
  cv.height = head + pitch * forms.length + 10;
  const c = cv.getContext('2d');
  c.imageSmoothingEnabled = false;
  const tile = document.createElement('canvas');
  tile.width = tile.height = cell;
  const tc = tile.getContext('2d', { willReadFrequently:true });
  const boxes = [];
  const block = (color,x,y,w,h) => { c.fillStyle = color; c.fillRect(x,y,w,h); };
  function text(content,x,y,size,color,weight = '400',align = 'left') {
    c.fillStyle = color;
    c.font = weight + ' ' + size + 'px system-ui,sans-serif';
    c.textAlign = align;
    c.fillText(content,x,y);
  }
  block('#19212b',0,0,cv.width,cv.height);
  const caption = label === 'prima' ? 'PRIMA · ' + beforeLabel : label === 'dopo' ? 'DOPO · ' + afterLabel : 'WORLD VISUAL EVOLUTION';
  text(caption,20,24,12,'#e8be7c','700');
  text(race.name,20,52,25,'#f5ecd9','700');
  for (const [col,[name]] of shots.entries()) {
    text(name,first + pitch * col + cell * zoom / 2,75,13,'#d0dbd4','600','center');
  }
  forms.forEach((form,row) => {
    const y0 = head + row * pitch;
    block(form >= 3 ? '#34303a' : '#272f37',12,y0,first-19,pitch-6);
    text(labels[form],24,y0 + 28,12,form >= 3 ? '#efc689' : '#a8b8b1','600');
    text(names[form],24,y0 + 51,names[form].length > 23 ? 14 : 16,'#f6ecd9','700');
    for (const [col,[name,dir,o]] of shots.entries()) {
      const x0 = first + col * pitch;
      const portrait = !dir;
      const transform = o?.time !== undefined;
      block(portrait ? '#29283a' : (col % 2 ? '#536854' : '#607358'),x0,y0,cell*zoom,cell*zoom);
      tc.clearRect(0,0,cell,cell);
      if (portrait) {
        ActorArt.portrait(tc,kind,6,6,44,{evolution:form});
      } else if (!transform || form) {
        const morph = transform ? { from:form-2 > 0 ? form-2 : 0,time:o.time } : undefined;
        ActorArt.draw(tc,kind,cell/2,foot,{ dir,evolution:form,morph,...o });
      }
      const pixels = tc.getImageData(0,0,cell,cell).data;
      if (!portrait && (!transform || form)) {
        let l = cell, r = -1, t = cell, b = -1;
        for (let i = 3; i < pixels.length; i += 4) {
          if (pixels[i] <= 200) continue;
          const x = ((i-3)/4) % cell, y = Math.floor((i-3)/(4*cell));
          l = Math.min(l,x); r = Math.max(r,x); t = Math.min(t,y); b = Math.max(b,y);
        }
        boxes.push({ form,dir,st:name,w:r-l+1,h:b-t+1,clipped:l<=0 || t<=0 || r>=cell-1 });
        block('#80916e',x0+cell*zoom/2-6,y0+foot*zoom+3,12,1);
      }
      c.drawImage(tile,0,0,cell,cell,x0,y0,cell*zoom,cell*zoom);
    }
  });
  return { png:cv.toDataURL('image/png'),boxes,w:cv.width,h:cv.height };
};


const COMPOSE = async ({ a, b }) => {
  const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = src; });
  const [ia, ib] = await Promise.all([load(a), load(b)]);
  const cv = document.createElement('canvas'); cv.width = Math.max(ia.width, ib.width); cv.height = ia.height + ib.height + 8;
  const c = cv.getContext('2d'); c.fillStyle = '#f2e6c8'; c.fillRect(0, 0, cv.width, cv.height);
  c.drawImage(ia, 0, 0); c.drawImage(ib, 0, ia.height + 8);
  return cv.toDataURL('image/png');
};

(async () => {
  const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || 'msedge', headless: !process.env.PW_HEADED });
  const result = {}, used = {};
  let errors = 0;
  for (const [n, build] of builds.entries()) {
    const label = builds.length > 1 ? (n ? 'dopo' : 'prima') : 'build';
    used[label] = { file: build, sha256: crypto.createHash('sha256').update(fs.readFileSync(build)).digest('hex') };
    const context = await browser.newContext({ viewport: { width: 900, height: 600 } });
    const page = await context.newPage(), errs = [];
    page.on('pageerror', e => errs.push(String(e)));
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await page.goto(fileUrl(build));
    await page.waitForFunction(() => window.ActorArt && window.Game);
    result[label] = {};
    for (const kind of kinds) {
      const s = await page.evaluate(sheetMode >= 0 ? ASCENSIONS : SHEET, { kind, zoom, forms, label, afterLabel, beforeLabel });
      result[label][kind] = s;
      fs.writeFileSync(path.join(out, `${kind}-${label}.png`), Buffer.from(s.png.split(',')[1], 'base64'));
      const big = s.boxes.filter(b => b.w > (sheetMode >= 0 ? 48 : 44) || b.h > 44 || b.clipped);
      console.log(`${label} ${kind}: ${s.boxes.length} pose, riquadro max ${Math.max(...s.boxes.map(b => b.w))}x${Math.max(...s.boxes.map(b => b.h))}` + (big.length ? `, fuori misura ${big.length}` : ''));
    }
    if (errs.length) { errors += errs.length; console.log(`${label}: errori JavaScript ${errs.length}: ${errs.slice(0, 3).join(' | ')}`); }
    if (builds.length > 1 && n === builds.length - 1) {
      for (const kind of kinds) {
        const png = await page.evaluate(COMPOSE, { a: result.prima[kind].png, b: result.dopo[kind].png });
        fs.writeFileSync(path.join(out, `${kind}-prima-dopo.png`), Buffer.from(png.split(',')[1], 'base64'));
      }
    }
    await context.close();
  }
  await browser.close();
  fs.writeFileSync(path.join(out, 'build-usate.json'), JSON.stringify(used, null, 2));
  const sizes = {};
  for (const [label, r] of Object.entries(result)) for (const [kind, s] of Object.entries(r)) sizes[`${label}/${kind}`] = s.boxes.map(b => `${b.form}:${b.dir}:${b.st}=${b.w}x${b.h}`).join(' ');
  fs.writeFileSync(path.join(out, 'misure.json'), JSON.stringify(sizes, null, 2));
  console.log(`cartella: ${out}\nerrori: ${errors}`);
  process.exit(errors ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
