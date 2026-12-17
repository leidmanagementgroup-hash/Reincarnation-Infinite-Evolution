// Uso: node tests/prova-browser-isolamento-salvataggi.cjs <cartella delle build> [120]
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require(process.env.PW_CORE||'playwright-core');
const folder=process.argv[2],origin='https://reincarnation.test/';
assert(folder,'Serve la cartella con Reincarnation.html e le quattro build di Confluenza');
const sizes=process.argv[3]==='120'?[25,50,100,120,250]:[25,50,100,250],lab=n=>'CONFLUENZA-'+n+'.html',campaign='Reincarnation.html';
const key=n=>n?'reincarnation.urban-lab.'+n+'.save.v7':'reincarnation.lumora.save.v7';

async function readSlots(page){
  return page.evaluate(()=>Object.fromEntries(Object.entries(localStorage).filter(([k])=>k.includes('.save.'))));
}
// Oltre ai passaggi via interfaccia, esercita ogni coppia direttamente nel motore.
// Una sola valutazione sincrona per pagina esclude salvataggi automatici tra due letture.
async function checkMatrix(page,open,official,exports){
  const files=[[campaign,official],...Array.from(exports,([size,raw])=>[lab(size),raw])];
  for(const [target,own] of files){
    await open(target);
    const backup=JSON.parse(own);
    await page.evaluate(({files,target,backup,slot})=>{
      if(!Game.load())throw Error('Slot non ricaricabile in '+target);
      const state=Game.s,original=Game.exportSave();
      const slots=except=>JSON.stringify(Object.entries(localStorage).filter(([k])=>k.includes('.save.')&&k!==except).sort());
      const before=slots(),others=slots(slot);
      function reject(source,raw){
        if(Game.importSave(raw)||state!==Game.s||original!==Game.exportSave()||slots()!==before)
          throw Error('Importazione incompatibile o stato alterato da '+source+' in '+target);
      }
      for(const [source,raw] of files){
        if(source!==target)reject(source,raw);
        const legacy=JSON.parse(raw);
        if(Object.hasOwn(legacy,'urbanLab')){
          delete legacy.urbanLab;
          reject(source+' senza taglio',JSON.stringify(legacy));
        }
      }
      // Il seme è già quello del backup. Un valore diverso smaschera un import senza effetto.
      backup.player.gold=state.player.gold+123;
      const matches=s=>s?.seed===backup.seed&&s.region===backup.region&&s.player.gold===backup.player.gold;
      if(!Game.importSave(JSON.stringify(backup))||!matches(Game.s)||!matches(JSON.parse(localStorage.getItem(slot)))||
         !Game.load()||!matches(Game.s)||others!==slots(slot))
        throw Error('Importazione non persistente o slot errato in '+target);
    },{files,target,backup,slot:key(backup.urbanLab)});
  }
  console.log('OK: '+files.length+' importazioni valide, '+files.length*(files.length-1)+
    ' incrociate e '+files.length*exports.size+' prive del taglio respinte senza alterare la partita.');
}
async function newLife(page){
  assert.equal(await page.locator('#playBtn').getAttribute('data-do'),'new');
  await page.locator('#playBtn').click();
  await page.locator('#dialog [data-do="resume"]').click();
}
async function exportFile(page){
  await page.locator('#playScreen [data-do="pause"]').click();
  await page.locator('#dialog [data-do="settings"]').click();
  const [download]=await Promise.all([
    page.waitForEvent('download'),page.locator('#dialog [data-do="export"]').click()
  ]);
  const raw=fs.readFileSync(await download.path(),'utf8');
  await page.locator('#xPanel').click();
  return raw;
}
async function importFile(page,raw,accepted,label){
  const before=await readSlots(page);
  await page.locator('#saveFile').setInputFiles({name:'partita.json',mimeType:'application/json',buffer:Buffer.from(raw)});
  await page.locator('#dialog [data-do="confirmImport"]').click();
  // La coda dei messaggi può mostrare l'esito precedente. Verifica prima lo stato della richiesta appena confermata.
  assert.equal(await page.evaluate(()=>GamePanels.pendingSave===null),accepted,label);
  const expected=accepted?'Partita importata.':'Il file non contiene un salvataggio compatibile.';
  await page.waitForFunction(text=>document.querySelector('#toast').textContent===text,expected);
  if(accepted){
    const loaded=await page.evaluate(()=>[Game.s.seed,Game.s.region]);
    const restored=JSON.parse(raw);
    assert.deepEqual(loaded,[restored.seed,restored.region],label);
  }
  if(!accepted){
    assert.deepEqual(await readSlots(page),before,label+': nessuna chiave deve cambiare');
    await page.locator('#xPanel').click();
  }
}

(async()=>{
  const browser=await chromium.launch({channel:process.env.PW_CHANNEL||'msedge'});
  try{
    const context=await browser.newContext({viewport:{width:1280,height:720}});
    const page=await context.newPage(),errors=[];
    page.on('pageerror',error=>errors.push(String(error)));
    const files=new Set([campaign,...sizes.map(lab)]);
    // Tutti i file condividono la stessa origine e lo stesso localStorage. Le risposte sono locali.
    await context.route('**/*',async route=>{
      const url=route.request().url(),file=url.slice(origin.length);
      if(url.startsWith(origin)&&files.has(file))await route.fulfill({path:path.join(folder,file),contentType:'text/html'});
      else await route.abort();
    });
    const open=file=>page.goto(origin+file);
    await open(campaign);
    await newLife(page);
    const registry=await page.evaluate(()=>({region:Game.s.region,lab:'city-urban-lab' in World.regions,
      gate:World.points.gates.some(point=>point.to==='city-urban-lab'),setting:window.UrbanLabSize}));
    assert.deepEqual(registry,{region:'valley',lab:false,gate:false,setting:undefined});
    const official=await exportFile(page);
    assert(!Object.hasOwn(JSON.parse(official),'urbanLab'));
    const campaignSeed=JSON.parse(official).seed;

    await open(lab(100));
    assert.equal(await page.locator('#playBtn').getAttribute('data-do'),'new');
    await importFile(page,official,false,'Un backup di campagna resta nella campagna');

    const exports=new Map();
    for(const size of sizes){
      await open(lab(size));
      await newLife(page);
      const first=await page.evaluate(()=>({region:Game.s.region,seed:Game.s.seed,
        visible:World.continents.some(land=>land.regions.includes('city-urban-lab'))}));
      assert.equal(first.region,'city-urban-lab');
      assert.equal(first.visible,false);
      const raw=await exportFile(page);
      const save=JSON.parse(raw);
      assert.equal(save.urbanLab,size);
      exports.set(size,raw);
      await page.reload();
      assert.equal(await page.locator('#playBtn').getAttribute('data-do'),'continue');
      await page.locator('#playBtn').click();
      assert.equal(await page.evaluate(()=>Game.s.seed),first.seed);
      await page.reload();
      await importFile(page,raw,true,'Backup del proprio taglio '+size);
      assert.equal(await page.evaluate(()=>Game.s.region),'city-urban-lab');
      assert.equal(JSON.parse((await readSlots(page))[key()]).seed,campaignSeed);
    }
    assert.deepEqual(Object.keys(await readSlots(page)).sort(),[key(),...sizes.map(key)].sort());
    const original=exports.get(100);
    if(sizes.includes(120)){
      await open(lab(120));
      await importFile(page,original,false,'Backup da 100 edifici rifiutato dalla città abitata');
      await open(lab(100));
      await importFile(page,exports.get(120),false,'Backup della città abitata rifiutato dal taglio da 100');
      await open(campaign);
      await importFile(page,exports.get(120),false,'Backup della città abitata rifiutato dalla campagna');
    }
    await open(lab(250));
    await importFile(page,original,false,'Backup da 100 edifici rifiutato dalla build da 250');
    await open(lab(100));
    await page.locator('#playBtn').click();
    await page.evaluate(()=>{
      const gate=World.points.gates.find(point=>point.to==='valley');
      Object.assign(Game.s.player,{x:gate.x,y:gate.y});
      Game.action('interact');
    });
    assert.equal(await page.evaluate(()=>Game.s.region),'valley');
    const outside=await exportFile(page);
    assert.equal(JSON.parse(outside).urbanLab,100);

    await open(campaign);
    await importFile(page,original,false,'Backup del laboratorio rifiutato dalla campagna');
    await importFile(page,outside,false,'Backup del laboratorio in Valle rifiutato dalla campagna');
    await importFile(page,official,true,'Backup di campagna ricaricato in campagna');
    assert.equal(await page.evaluate(()=>Game.s.seed),campaignSeed);

    await open(lab(100));
    await importFile(page,outside,true,'Il backup del laboratorio in Valle si ricarica nel proprio taglio');
    const legacy=JSON.parse(original);
    delete legacy.urbanLab;
    await importFile(page,JSON.stringify(legacy),false,'Backup senza taglio identificabile rifiutato');
    await page.evaluate(({slot,legacy})=>localStorage.setItem(slot,JSON.stringify(legacy)),{slot:key(100),legacy});
    await page.reload();
    await page.locator('#playBtn').click();
    assert.equal(await page.evaluate(()=>Game.s.seed),legacy.seed);
    assert.equal(JSON.parse(await exportFile(page)).urbanLab,100,'Una vecchia partita locale ora esporta il taglio');
    await checkMatrix(page,open,official,exports);
    assert.deepEqual(errors,[]);
    console.log('OK: campagna e '+sizes.length+' tagli su uno stesso localStorage, salvataggi, riaperture, esportazioni e importazioni isolate.');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
