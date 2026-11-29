/* Edge, con playwright-core esterno: node tests/prova-browser-ascensioni.cjs prima.html dopo.html */
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PW_CORE || 'playwright-core');

const originalKinds = ['slime', 'goblin', 'wolf', 'elf', 'spirit', 'vampire', 'demon', 'drake', 'secret'];
const speciesArg = process.argv.find(arg => arg.startsWith('--species='));
const allForms = !!speciesArg;
const preserveArg = process.argv.find(arg => arg.startsWith('--preserve-base='));
const preserveBase = new Set(preserveArg ? preserveArg.slice('--preserve-base='.length).split(',') : []);
const kinds = allForms ? speciesArg.slice(10).split(',') : originalKinds;
const benchmark = process.argv.includes('--bench');
const pixelsOnly = process.argv.includes('--pixels-only');
const subset = process.argv.includes('--group-only');
const urls = process.argv.slice(2).filter(arg => !['--bench','--pixels-only','--group-only'].includes(arg) && arg !== speciesArg && arg !== preserveArg).map(file => pathToFileURL(path.resolve(file)).href);
assert.equal(urls.length, 2, 'Servono due build HTML');

function sample({ kinds, allForms, saves, updated, preserved = [], subset = false }) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const opts = [
    { t: 0 }, { t: .55 }, { moving: true, t: .16 }, { moving: true, t: .29 },
    { moving: true, fast: true, t: .10 }, { moving: true, fast: true, t: .19 },
    { attack: true, attackTime: .19 }, { attack: true, attackTime: .08 }, { hit: true }
  ];
  function pixel(read, target = ctx) {
    target.clearRect(0, 0, 64, 64);
    read();
    const rgba = target.getImageData(0, 0, 64, 64).data;
    let hash = 2166136261, mask = '', left = 64, right = -1, top = 64, bottom = -1;
    for (let i = 0; i < rgba.length; i += 4) {
      for (let ch = 0; ch < 4; ch++) hash = Math.imul(hash ^ rgba[i + ch], 16777619);
      if (rgba[i + 3] <= 200) continue;
      const x = (i / 4) % 64, y = Math.floor(i / 256);
      left = Math.min(left, x); right = Math.max(right, x);
      top = Math.min(top, y); bottom = Math.max(bottom, y);
      mask += i / 4 + ',';
    }
    return { hash, mask, width: right - left + 1, height: bottom - top + 1, bottom };
  }
  function portraitPixel(kind, evolution, resident = false) {
    // Isola la scalatura del ritratto dalla sequenza di sprite disegnati nella stessa tela.
    const tile = document.createElement('canvas');
    tile.width = tile.height = 64;
    const target = tile.getContext('2d', { willReadFrequently:true });
    return pixel(() => ActorArt.portrait(target,kind,4,4,56,{evolution,resident}),target).hash;
  }
  const samples = {}, fixtures = {}, residents = {};
  const art = (kind, form, dir, opt) => pixel(() => ActorArt.draw(ctx, kind, 32, 54, { dir, evolution: form, ...opt }));
  const catalogue = Game.races.map(r => ({
    id:r.id, names:[r.name,...r.forms.map(f => f.name),...r.forms.map(f => f.next.name)]
  }));
  const acts = subset ? kinds : catalogue.map(r => r.id);
  if (allForms && !subset) acts.push('elder','merchant','smith','moth','thorn','feral','boss','ember','sentinel','scarab',
    'shardling','shade','crystalguard','kharun','syrava','asterion');
  for (const kind of acts) {
    for (let form = 0; form <= (catalogue.some(r => r.id === kind) ? 4 : 0); form++) {
      const key = kind + '/' + form;
      const active = kinds.includes(kind) && (allForms || form >= 3);
      if (!saves || updated) samples[key] = {
        views: ['down', 'up', 'left', 'right'].map(dir => active ? opts.map(opt => art(kind, form, dir, opt)) : opts.map(opt => art(kind, form, dir, opt).hash)),
        portrait: portraitPixel(kind,form)
      };
      if (!kinds.includes(kind)) continue;
      if (allForms && (!saves || updated)) residents[key] = {
        sprites: ['down','up','right','left'].map(dir => opts.map(opt => art(kind,form,dir,{...opt,resident:true}).hash)),
        portrait: portraitPixel(kind,form,true),
        companion: art(kind,form,'right',{ moving:true,t:.16,companion:true }).hash
      };
      if (!saves) {
        const random = Math.random;
        Math.random = () => .00045;
        try { Game.newGame(); } finally { Math.random = random; }
        const p = Game.s.player;
        p.race = kind;
        p.form = form ? (form - 1) % 2 : null;
        p.evolutionStage = form ? (form > 2 ? 2 : 1) : 0;
        p.growth = Growth.create(Game.races.find(r => r.id === kind), Game.s.seed);
        for (let stage = 1; stage <= p.evolutionStage; stage++) {
          Growth.transform(p.growth, { stage: stage - 1, ready: true, branch: p.form, memory: 'Prova', mutation: null });
        }
        fixtures[key] = Game.exportSave();
      } else {
        if (!Game.importSave(saves[key])) throw new Error('Importazione v7: ' + key);
        const state = Game.s.player;
        if (state.race !== kind || state.evolutionStage !== (form ? (form > 2 ? 2 : 1) : 0) ||
            state.form !== (form ? (form - 1) % 2 : null)) throw new Error('Forma v7: ' + key);
        const before = Game.view({ detailed: false });
        const origin = [state.x, state.y];
        for (const [x, y] of [[1, 0], [0, 1], [-1, 0]]) {
          for (let i = 0; i < 16; i++) Game.step(1 / 60, { x, y });
        }
        if (!Math.hypot(state.x - origin[0], state.y - origin[1])) throw new Error('Movimento: ' + key);
        fixtures[key] = { x: state.x, y: state.y, hpMax: before.hpMax, mpMax: before.mpMax, speed: before.speed, name: before.formName };
      }
    }
  }
  const transition = {};
  if (updated) {
    for (const kind of kinds) for (const form of preserved.includes(kind) ? [0,1,2] : [1,2]) {
      Game.importSave(saves[kind + '/' + form]);
      const s = Game.s, p = s.player;
      const stage = form ? 2 : 1;
      Object.assign(p, { level: form ? 5 : 2, moving: false });
      p.inventory.essence = form ? 6 : 3;
      p.growth.acts.harvest = 32;
      for (let i = 0; i < 30 && p.evolutionStage < stage; i++) Game.step(1 / 60, {});
      const look = () => pixel(() => {
        ctx.save();
        ctx.translate(32 - p.x, 54 - p.y);
        Game.actors(s.time)[0].draw(ctx);
        ctx.restore();
      }).hash;
      const morph = CombatFX.evolutionPose(s.time, s.region, kind, form ? form + 2 : p.form + 1);
      const first = look();
      for (let i = 0; i < 20; i++) Game.step(1 / 60, {});
      const middle = look();
      for (let i = 0; i < 66; i++) Game.step(1 / 60, {});
      const last = look();
      transition[kind + '/' + form] = { stage: p.evolutionStage, morph, first, middle, last };
    }
  }
  const residentScenes = {};
  if (kinds.length && allForms && !subset && (!saves || updated)) {
    const state = Game.s;
    for (const [region,index] of [['root-sanctuary',0],['frost-pass',0],['dune-port',1]]) {
      const id = region + '-' + index;
      if (!World.setRegion(region,state.seed)) throw new Error('Regione assente: ' + region);
      state.region = region;
      residentScenes[id] = [0,18,30].map(training => {
        state.society.people[id].training = training;
        const at = Society.entry(state,id).location;
        const actor = Society.actors(state,0).find(a => a.x === at.x && a.y === at.y);
        if (!actor) throw new Error('Residente assente: ' + id);
        return pixel(() => {
          ctx.save();
          ctx.translate(32-at.x,54-at.y);
          actor.draw(ctx);
          ctx.restore();
        }).hash;
      });
    }
  }
  return { samples, fixtures, transition, catalogue, residents, residentScenes };
}

// Misura la rasterizzazione a freddo, le pose in cache e il giro reale di disegno del mondo.
async function measure({ kinds, allForms, sceneKind }) {
  Game.onEvent = null;
  const rng = Math.random;
  Math.random = () => .00045;
  try { Game.newGame(); } finally { Math.random = rng; }
  const canvas = document.createElement('canvas');
  canvas.width = 640; canvas.height = 360;
  const c = canvas.getContext('2d');
  c.imageSmoothingEnabled = false;
  const percentile = (samples, p) => [...samples].sort((a,b) => a-b)[Math.floor((samples.length-1)*p)];
  const rounded = n => Number(n.toFixed(3));
  const measures = samples => ({ p50:rounded(percentile(samples,.5)), p95:rounded(percentile(samples,.95)), max:rounded(Math.max(...samples)) });
  const flush = () => c.getImageData(28,32,1,1);
  const poses = kinds.flatMap(kind => (allForms ? [0,1,2,3,4] : [3,4]).map(evolution => ({ kind,evolution })));
  const cold = [];
  for (const { kind,evolution } of poses) {
    const start = performance.now();
    ActorArt.draw(c,kind,32,50,{ dir:'right',evolution,t:0 });
    flush();
    cold.push(performance.now()-start);
  }
  const run = t => {
    for (const { kind,evolution } of poses) ActorArt.draw(c,kind,32,50,{ dir:'right',evolution,t,moving:true,fast:(t%1)<.5 });
  };
  for (let i = 0; i < 60; i++) run(i/60);
  flush();
  const warm = [];
  for (let i = 0; i < 12; i++) {
    const start = performance.now();
    for (let f = 0; f < 60; f++) run(f/60);
    flush();
    warm.push((performance.now()-start)/(60*poses.length));
  }

  const s = Game.s, p = s.player;
  Object.assign(p,{race:sceneKind,form:0,evolutionStage:2});
  p.growth = Growth.create(Game.races.find(r => r.id === p.race),s.seed,p);
  const cam = {x:Math.round(Math.max(0,p.x-320)),y:Math.round(Math.max(0,p.y-180)),w:640,h:360};
  const raf = [], work = [];
  let prev;
  for (let i = 0; i < 200; i++) {
    const ts = await new Promise(resolve => requestAnimationFrame(resolve));
    const start = performance.now();
    const t = s.time, mode = i % 90;
    const input = i % 120 < 60 ? { x:1,y:0 } : { x:-1,y:0 };
    if (mode === 0) Game.action('dash',input);
    Game.step(1/60,{ ...input, attack:mode === 27 || mode === 60 });
    c.save();
    c.translate(-cam.x,-cam.y);
    World.drawGround(c,cam,t);
    World.drawFront(c,cam,t,Game.actors(t));
    Game.drawFX(c);
    c.restore();
    if (i >= 30) { raf.push(ts-prev); work.push(performance.now()-start); }
    prev = ts;
  }
  return { scene:sceneKind, coldMs:measures(cold), warmMsPerActor:measures(warm), rafMs:measures(raf), sceneMs:measures(work) };
}


(async () => {
  const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || 'msedge', headless: true });
  try {
    const page = await browser.newPage(), errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
    if (pixelsOnly) {
      const builds = [];
      for (const url of urls) {
        await page.goto(url);
        builds.push(await page.evaluate(sample,{ kinds:[], allForms:true }));
      }
      assert.deepEqual(builds[1].catalogue,builds[0].catalogue);
      assert.deepEqual(builds[1].samples,builds[0].samples,'Pixel e ritratti identici');
      assert.deepEqual(errors,[],'Console Edge');
      console.log('OK: %d voci del renderer identiche.',Object.keys(builds[0].samples).length);
      return;
    }
    if (benchmark) {
      const samples = [[],[]];
      for (const i of [0,1,1,0]) {
        await page.goto(urls[i]);
        const sceneKind = allForms ? (samples[i].length === 0 ? kinds[0] : kinds.at(-1)) : 'drake';
        samples[i].push(await page.evaluate(measure,{ kinds, allForms, sceneKind }));
      }
      assert.deepEqual(errors, [], 'Console Edge nel benchmark');
      console.log(JSON.stringify({ prima:samples[0],dopo:samples[1] },null,2));
      return;
    }
    await page.goto(urls[0]);
    const base = await page.evaluate(sample, { kinds, allForms, subset });
    const original = await page.evaluate(sample, { kinds, allForms, subset, saves: base.fixtures });
    await page.goto(urls[1]);
    const after = await page.evaluate(sample, { kinds, allForms, subset, saves: base.fixtures, updated: true, preserved: [...preserveBase] });
    assert.deepEqual(after.catalogue, base.catalogue, 'Catalogo delle stirpi e delle forme');
    assert.deepEqual(after.residents, base.residents, 'Aspetto e ritratti dei residenti');
    assert.deepEqual(after.residentScenes, base.residentScenes, 'Rava, Heda e Darun nelle rispettive scene');
    assert.deepEqual(after.fixtures, original.fixtures, 'Posizioni, statistiche e forme dai salvataggi v7');
    let poses = 0, kept = 0;
    for (const [key, before] of Object.entries(base.samples)) {
      const [kind, raw] = key.split('/'), form = Number(raw);
      const candidate = after.samples[key];
      if (!kinds.includes(kind) || (form === 0 && preserveBase.has(kind)) || (!allForms && (form === 0 || (form < 3 && kind !== 'goblin')))) {
        assert.deepEqual(candidate, before, 'Sprite e ritratto conservati: ' + key);
        kept++;
        continue;
      }
      assert.notEqual(candidate.portrait, before.portrait, 'Ritratto aggiornato: ' + key);
      if (!allForms && form < 3) continue;
      assert.notEqual(candidate.views[0][0].mask, before.views[0][0].mask, 'Sagoma aggiornata: ' + key);
      for (const view of candidate.views) {
        for (const pose of view) {
          assert.ok(pose.width >= 10 && pose.width <= 48 && pose.height >= 12 && pose.height <= 46 && pose.bottom <= 56, key + ' ingombro ' + pose.width + ' x ' + pose.height + ', base ' + pose.bottom);
          poses++;
        }
        for (const [a, b] of [[0, 1], [2, 3], [4, 5], [2, 4], [6, 7], [0, 8]]) {
          assert.notEqual(view[a].hash, view[b].hash, key + ' posa ' + a + '/' + b);
        }
      }
    }
    for (const kind of kinds) {
      if (allForms) {
        for (const view of [0,3]) {
          const shapes = Array.from({ length:5 }, (_, form) => after.samples[kind + '/' + form].views[view][0].mask);
          assert.equal(new Set(shapes).size, 5, 'Sagome dei cinque stadi: ' + kind + '/' + view);
        }
      }
      for (let i = 0; i < 4; i++) {
        assert.notEqual(after.samples[kind + '/3'].views[i][0].mask, after.samples[kind + '/4'].views[i][0].mask, 'Silhouette dei rami: ' + kind);
      }
      for (const form of preserveBase.has(kind) ? [0,1,2] : [1,2]) {
        const result = after.transition[kind + '/' + form];
        assert.equal(result.stage, form ? 2 : 1, 'Evoluzione reale: ' + kind);
        assert.equal(result.morph?.from, form, 'Apertura della metamorfosi: ' + kind);
        assert.equal(new Set([result.first, result.middle, result.last]).size, 3, 'Metamorfosi visibile: ' + kind);
      }
    }
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const reduced = await page.evaluate(raw => {
      Game.importSave(raw);
      const s = Game.s, p = s.player;
      CombatFX.emit('evolve',{x:p.x,y:p.y,race:p.race,from:1,to:3},s);
      const skipped = !CombatFX.evolutionPose(s.time,s.region,p.race,3);
      const c = document.createElement('canvas').getContext('2d');
      const draw = t => {
        c.clearRect(0,0,60,60);
        ActorArt.draw(c,p.race,30,50,{ t,evolution:3 });
        return c.canvas.toDataURL();
      };
      return CombatFX.calm() && skipped && draw(0) === draw(.55);
    },base.fixtures[kinds[0] + '/3']);
    assert.ok(reduced, 'Metamorfosi e attesa con movimento ridotto');
    assert.deepEqual(errors, [], 'Console Edge');
    console.log('Catalogo: %d stirpi, %d forme giocabili.', after.catalogue.length, after.catalogue.reduce((n,r) => n+r.names.length,0));
    if (allForms) console.log('Residenti: %d forme e ritratti identici.',Object.keys(after.residents).length);
    console.log('OK: %d pose, %d voci del renderer immutate, %d v7, %d metamorfosi, movimento ridotto e console pulita.',
      poses,kept,Object.keys(base.fixtures).length,Object.keys(after.transition).length);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
