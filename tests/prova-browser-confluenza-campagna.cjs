// Uso: node tests/prova-browser-confluenza-campagna.cjs <cartella-build>
// La cartella contiene Reincarnation.html, CONFLUENZA-120.html e le build di 7984246
// PRIMA-campagna.html e PRIMA-laboratorio-120.html (build.py --urban-lab 120).
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require(process.env.PW_CORE||'playwright-core');
const {open}=require('./prova-browser-filoni.cjs');
const out=process.argv[2],city='city-confluence',lab='city-urban-lab',seed=19425,errors=[];
assert(out,'Serve la cartella con le build attuali e di riferimento');

async function olderCampaign(browser){
  const {page,context}=await open(browser,path.join(out,'PRIMA-campagna.html'),seed,errors);
  try{
    return await page.evaluate(()=>{
      const s=Game.s;
      Inventory.add(s,'ore',23n);
      s.calendar.offset+=8*1440;
      s.daily.last=Calendar.timestamp(s.calendar,s.time);
      Economy.tick(s);
      if(Object.keys(s.economy.markets).length!==5||!s.economy.flows.shipments.length)
        throw Error('Serve un salvataggio della campagna precedente con spedizioni in corso');
      return Game.exportSave();
    });
  }finally{await context.close();}
}

// Un passaggio da cinque a undici mercati è una migrazione in avanti. Il confronto
// bidirezionale fra versioni con lo stesso catalogo resta in verifica-salvataggi-incrociati.cjs.
async function checkMigration(page,raw){
  const expected=JSON.parse(raw);
  const {actual,initial}=await page.evaluate(()=>({
    actual:Game.exportSave(),initial:JSON.stringify(Economy.create(Game.s.seed))
  }));
  const fresh=JSON.parse(initial);
  const tables=({markets,flows})=>[markets,flows.opening,flows.wealth,flows.ledger,
    flows.carry.produce,flows.carry.eat,flows.carry.spoil];
  const defaults=tables(fresh);
  const districts=['arches','hammers','canopies','glass','salt','spindles'];
  for(const [index,table] of tables(expected.economy).entries()){
    for(const district of districts){
      const id='confluence-'+district;
      assert(!Object.hasOwn(table,id)&&Object.hasOwn(defaults[index],id),'Valore iniziale atteso per '+id);
      table[id]=defaults[index][id];
    }
  }
  assert.deepEqual(JSON.parse(actual),expected,'La migrazione v7 deve aggiungere solo i sei mercati con dati iniziali');
}

async function population(browser,file){
  const runs=[];
  for(const seed of [19425,555,2024]){
    const {page,context}=await open(browser,path.join(out,file),seed,errors);
    try {
      runs.push(await page.evaluate(id=>{
        const map=UrbanDistricts.create(id,Game.s.seed);
        let close=0,coincident=0,observations=0;
        for(const [from,to] of [[480,620],[690,800],[1030,1160]]){
          const state={...Game.s,time:0,calendar:{...Game.s.calendar}};
          for(let minute=from;minute<=to;minute+=.25){
            state.calendar.offset=minute-480-.05;
            const before=map.actors(state,0);
            state.calendar.offset=minute-480;
            const actors=map.actors(state,0);
            if(actors.length!==120||before.length!==120)throw Error('Popolazione incompleta');
            const moving=actors.map((actor,i)=>Math.hypot(actor.x-before[i].x,actor.y-before[i].y)>.1);
            for(let i=0;i<actors.length;i++){
              const a=actors[i];
              if(!map.canWalk(a.x,a.y,6))throw Error('Residente fuori dal percorso');
              for(let j=i+1;j<actors.length;j++){
                if(!moving[i]&&!moving[j])continue;
                const b=actors[j],d2=(a.x-b.x)**2+(a.y-b.y)**2;
                if(d2<36)close++;
                if(d2<1)coincident++;
              }
            }
            observations++;
          }
        }
        const shape=map.layout.buildings.map(({id,box,door})=>[id,box,door]);
        return {seed:Game.s.seed,close,coincident,observations,shape,save:Game.exportSave()};
      },lab));
    }finally{await context.close();}
  }
  return runs;
}

async function campaign(browser,raw,reference){
  const {page,context,sha256}=await open(browser,path.join(out,'Reincarnation.html'),seed,errors);
  try{
    const gates=await page.evaluate(({city,raw,shape})=>{
      const old=JSON.parse(raw);
      if(!Game.importSave(raw)||Game.s.seed!==old.seed||Game.s.region!==old.region||Inventory.quantity(Game.s,'ore')!==23n)
        throw Error('Il salvataggio precedente non riprende correttamente');
      const now=Game.s.economy;
      for(const id of Object.keys(old.economy.markets)){
        if(JSON.stringify(now.markets[id])!==JSON.stringify(old.economy.markets[id])||
           JSON.stringify(now.flows.ledger[id])!==JSON.stringify(old.economy.flows.ledger[id]))
          throw Error('Scorte o libro dei flussi storico alterati: '+id);
      }
      if(JSON.stringify(now.flows.shipments)!==JSON.stringify(old.economy.flows.shipments)||
         Economy.flowReport(Game.s).audit.length||Object.keys(now.markets).length!==11)
        throw Error('Le nuove piazze devono conservare le spedizioni già in transito');
      const map=UrbanDistricts.create(city,Game.s.seed);
      if(map.layout.buildings.length!==120||map.layout.quarters.length!==6||
         JSON.stringify(map.layout.buildings.map(({id,box,door})=>[id,box,door]))!==JSON.stringify(shape))
        throw Error('Planimetria del laboratorio alterata');
      if(World.regions['city-urban-lab']||!World.continents[0].regions.includes(city))throw Error('Atlante o isolamento errato');
      const entry=World.route('ancient-valley',city,0),exit=World.route(city,'valley',0);
      if(World.route('valley',city,0)?.to!=='ancient-valley'||entry?.to!==city||exit?.to!=='ancient-valley')
        throw Error('Itinerario di campagna incompleto');
      for(const n of [0,Game.s.seed,555,2024,77,4294967295]){
        World.setRegion('ancient-valley',n);
        if(![entry,exit.arrival].every(({x,y})=>World.canWalk(x,y,6)))throw Error('Bivio bloccato sul seme '+n);
      }
      World.setRegion(Game.s.region,Game.s.seed);
      return {entry,exit};
    },{city,raw,shape:reference.shape});
    await checkMigration(page,raw);
    await page.keyboard.press('m');
    await page.locator('[data-do="atlas"]').first().click();
    await page.locator('[data-do="continent"][data-value="continent-1"]').click();
    await page.locator('[data-do="trackCity"][data-value="city-confluence"]').click();
    assert.equal(await page.evaluate(()=>UI.trackedSite?.region),city);
    await page.evaluate(({city,entry})=>{
      __filoniRoute('ancient-valley');
      if(!World.landmarks.some(mark=>mark.name.includes('Via dell’Ambra')))throw Error('Il bivio manca dalla carta');
      __filoniWalk(entry);
      if(!Game.action('interact')||Game.s.region!==city||!World.canWalk(Game.s.player.x,Game.s.player.y,6))
        throw Error('Varco della Via dell’Ambra non utilizzabile');
      __filoniFrame(12);
    },{city,entry:gates.entry});
    await page.keyboard.press('m');
    const mark=page.locator('[data-do="trackSite"][data-value="door-spindles-lot-2"]');
    assert.equal(await mark.count(),1,'La mappa deve poter segnare il mercato più lontano');
    await page.screenshot({path:path.join(out,'mercati-sulla-carta.png')});
    await mark.click();
    assert.equal(await page.evaluate(()=>UI.trackedSite?.region),city);
    const markets=await page.evaluate(()=>Economy.profiles.filter(p=>p.id.startsWith('confluence-')));
    const purchases=[];
    await page.evaluate(()=>__filoniTime(545));
    for(const market of markets){
      purchases.push(await page.evaluate(({city,market})=>{
        const door=UrbanWorld.sites(Game.s).find(site=>site.to===market.region);
        __filoniWalk(door);
        if(!Game.action('interact')||Game.s.region!==market.region)throw Error('Bottega irraggiungibile');
        __filoniWalk(UrbanWorld.site(Game.s,'shop'));
        Game.s.player.gold='10000';
        if(!Game.action('interact')||UI.panel!=='economy')throw Error('Il banco non apre il pannello');
        const view=Economy.view(Game.s).market;
        if(view.id!==market.id||!view.available)throw Error('Mercato locale non disponibile');
        const id=view.rows.find(row=>BigInt(row.stock)>0n).id;
        const stock=BigInt(Game.s.economy.markets[market.id].stock[id]);
        const button=[...document.querySelectorAll('#dialog [data-cmd="economy"]')].find(b=>{
          const data=JSON.parse(b.dataset.value);
          return data.op==='buy'&&data.id===id&&data.amount==='1'&&!b.disabled;
        });
        if(!button)throw Error('Pulsante di acquisto assente');
        button.click();
        if(BigInt(Game.s.economy.markets[market.id].stock[id])!==stock-1n)throw Error('Scorta non aggiornata');
        UI.close();
        const backup=Game.exportSave();
        if(Object.hasOwn(JSON.parse(backup),'urbanLab')||!Game.save()||!Game.load()||Game.s.region!==market.region)
          throw Error('Salvataggio di campagna non ripristinato nella bottega');
        __filoniWalk(UrbanWorld.site(Game.s,'exit'));
        if(!Game.action('interact')||Game.s.region!==city||Math.hypot(Game.s.player.x-door.x,Game.s.player.y-door.y)>1)
          throw Error('L’uscita deve tornare alla stessa soglia');
        return market.id;
      },{city,market}));
    }
    const final=await page.evaluate(({exit,oldLab})=>{
      const key='reincarnation.lumora.save.v7',slot=localStorage.getItem(key);
      if(Game.importSave(oldLab)||localStorage.getItem(key)!==slot)throw Error('Un file del laboratorio ha toccato la campagna');
      __filoniWalk(exit);
      if(!Game.action('interact')||Game.s.region!=='ancient-valley'||
         Math.hypot(Game.s.player.x-exit.arrival.x,Game.s.player.y-exit.arrival.y)>1)
        throw Error('Il ritorno nella Valle degli Antichi è incoerente');
      return Game.exportSave();
    },{exit:gates.exit,oldLab:reference.save});
    return {sha256,purchases,final};
  }finally{await context.close();}
}

(async()=>{
  const browser=await chromium.launch({channel:'msedge',headless:!process.env.PW_HEADED});
  try{
    const previous=await population(browser,'PRIMA-laboratorio-120.html');
    const current=await population(browser,'CONFLUENZA-120.html');
    const result=await campaign(browser,await olderCampaign(browser),previous[0]);
    assert.equal(result.purchases.length,6);
    const {page,context}=await open(browser,path.join(out,'CONFLUENZA-120.html'),seed,errors);
    try{
      assert(await page.evaluate(({old,campaign,lab})=>
        !World.regions['city-confluence']&&Game.importSave(old)&&Game.s.region===lab&&!Game.importSave(campaign)&&Game.s.region===lab,
      {old:previous[0].save,campaign:result.final,lab}));
    }finally{await context.close();}
    assert.deepEqual(errors,[]);
    const metrics=runs=>runs.map(({shape,save,...run})=>run);
    const sum=(runs,key)=>runs.reduce((n,row)=>n+row[key],0);
    fs.writeFileSync(path.join(out,'collaudo-campagna.json'),JSON.stringify({browser:browser.version(),
      campaign:result.sha256,purchases:result.purchases,prima:metrics(previous),dopo:metrics(current)},null,2)+'\n');
    for(const key of ['close','coincident'])console.log(key,sum(previous,key),'→',sum(current,key));
    assert(sum(current,'close')<sum(previous,'close')&&sum(current,'coincident')<=sum(previous,'coincident'),
      'Il distanziamento deve ridurre gli incontri ravvicinati in movimento');
    console.log('OK: vecchio salvataggio, Via dell’Ambra, Atlante, sei banchi, ritorno e archivi isolati.');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
