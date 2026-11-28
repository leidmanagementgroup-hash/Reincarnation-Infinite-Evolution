// Uso: node tests/prova-browser-scala-urbana.cjs <cartella delle build> [25,50,100,120,250]
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {chromium}=require(process.env.PW_CORE||'playwright-core');
const {open,picture}=require('./prova-browser-filoni.cjs');
const [out,counts='25,50,100,250']=process.argv.slice(2);
assert(out&&fs.existsSync(out),'Serve la cartella delle build offline');
const sizes=counts.split(',').map(Number),seeds=[19425,555,2024],samples=155,errors=[];
const id='city-urban-lab';

function stats(data){
  const sorted=data.slice().sort((a,b)=>a-b),q=p=>+sorted[Math.ceil(p*sorted.length)-1].toFixed(3);
  return {median:q(.5),p95:q(.95),max:q(1),over33:sorted.filter(t=>t>33.33).length};
}
async function heap(page){
  const client=await page.context().newCDPSession(page);
  try{
    await client.send('HeapProfiler.collectGarbage');
    const {usedSize,backingStorageSize}=await client.send('Runtime.getHeapUsage');
    return {usedSize,backingStorageSize};
  }finally{await client.detach();}
}
async function benchmark(browser,size,seed){
  const fixture=await open(browser,path.join(out,`CONFLUENZA-${size}.html`),seed,errors),{page}=fixture;
  try{
    const preparation=await page.evaluate(({id,size,seed,crossingIndex})=>{
      if(Game.s.region!==id||Game.s.seed!==seed)throw Error('Nuova incarnazione non entrata nel laboratorio');
      const storage=Object.keys(localStorage).filter(key=>key.includes('.save.'));
      if(!storage.includes('reincarnation.urban-lab.'+size+'.save.v7')||storage.some(key=>key.startsWith('reincarnation.lumora.save.')))
        throw Error('Chiavi di salvataggio non isolate');
      const calculate=performance.now();
      const first=UrbanDistricts.create(id,(seed+1283810)>>>0);
      const generationMs=performance.now()-calculate;
      if(first.layout.buildings.length!==size||first.layout.cacheStats().resident!==0)throw Error('Generazione a richiesta assente');
      // Esce e rientra attraverso i due varchi reali. Le altre chiavi espellono la mappa del seme corrente.
      const exit=World.route(id,'valley',Game.s.campaign.stage);
      Object.assign(Game.s.player,{x:exit.x,y:exit.y});
      if(!Game.action('interact')||World.region!=='valley')throw Error('Uscita assente');
      for(let i=1;i<=6;i++)UrbanDistricts.create(id,(seed+i)>>>0);
      const cold=performance.now();
      if(!Game.action('interact')||World.region!==id)throw Error('Varco del laboratorio chiuso');
      __filoniFrame();
      const entryMs=performance.now()-cold;
      const row=seed===2024?World.height-512:0;
      const crossing=size===120?first.layout.roads.filter(r=>r.main&&r.from.x<r.to.x&&r.to.x%512===0)[crossingIndex].to:
        {x:512,y:row+256};
      Object.assign(Game.s.player,{x:crossing.x-56,y:crossing.y});
      __filoniTime(540);
      __filoniFrame(30);
      return {generationMs,entryMs,crossing,sectors:UrbanDistricts.create(id,seed).cacheStats()};
    },{id,size,seed,crossingIndex:seeds.indexOf(seed)});
    const memoryBefore=await heap(page);
    await page.keyboard.down('d');
    let measured;
    try{
      measured=await page.evaluate(async ({id,samples,size,crossing})=>{
        const times=[],world=Game.s;
        const x0=world.player.x,y0=world.player.y,startTime=world.time;
        let frame,steps=0,wasBeyond=false,maxTileBytes=0,maxFacades=0,maxLoaded=0,maxResidents=0;
        const undo=[];
        function watch(owner,key,metric,onDone){
          const original=owner[key];
          owner[key]=function(...args){
            const now=performance.now();
            try{const value=original.apply(this,args);onDone?.(value);return value;}
            finally{if(frame)frame[metric]+=performance.now()-now;}
          };
          undo.push(()=>{owner[key]=original;});
        }
        watch(Game,'step','simulation',()=>steps++);
        watch(Game,'actors','actors',actors=>{if(size!==120)maxResidents=Math.max(maxResidents,actors.length-1);});
        if(size===120)watch(UrbanDistricts,'actors','residentCpu',actors=>{
          maxResidents=Math.max(maxResidents,actors.length);
        });
        watch(World,'drawGround','render');
        watch(World,'drawFront','render');
        watch(WorldLight,'draw','render');
        watch(WorldLight,'ambient','render');
        watch(Game,'drawFX','render');
        let previous=null;
        try{
          for(let i=0;i<samples;i++){
            const callback=await new Promise(resolve=>__filoniRAF(resolve));
            frame={total:0,simulation:0,actors:0,residentCpu:0,render:0,interval:previous===null?null:callback-previous};
            const start=performance.now();
            __filoniFrame();
            frame.total=performance.now()-start;
            times.push(frame);frame=null;previous=callback;
            if(Game.s.region!==id||!World.canWalk(world.player.x,world.player.y,6))throw Error('Collisione dopo cambio settore');
            if(world.player.x>crossing.x+16)wasBeyond=true;
            const {resident,facades,terrainBytes}=UrbanDistricts.create(id,world.seed).cacheStats();
            maxTileBytes=Math.max(maxTileBytes,terrainBytes);
            maxFacades=Math.max(maxFacades,facades);
            maxLoaded=Math.max(maxLoaded,resident);
          }
          if(!wasBeyond||steps!==samples||world.time-startTime<samples/60-.01||Math.abs(world.player.y-y0)>.1||size===120&&maxResidents!==120)
            throw Error('Passi, calendario o attraversamento assenti');
          return {steps,seconds:world.time-startTime,distance:world.player.x-x0,maxTileBytes,maxFacades,maxLoaded,maxResidents,times};
        }finally{for(const restore of undo.reverse())restore();}
      },{id,samples,size,crossing:preparation.crossing});
    }finally{await page.keyboard.up('d');}
    const memoryAfter=await heap(page);
    const metrics=Object.fromEntries(['total','simulation','actors',...(size===120?['residentCpu']:[]),'render','interval'].map(k=>[k,stats(measured.times.map(t=>t[k]).filter(v=>v!==null))]));
    return {size,seed,sha256:fixture.sha256,...preparation,memoryBefore,memoryAfter,...measured,metrics};
  }finally{await fixture.context.close();}
}

async function explore(browser,size){
  const fixture=await open(browser,path.join(out,`CONFLUENZA-${size}.html`),19425,errors),{page}=fixture;
  const labels=['logge','officine','vetro','radici','corone'];
  try{
    const visits=[];
    for(let i=0;i<labels.length;i++){
      const visit=await page.evaluate(({i,id})=>{
        const s=Game.s,lot='door-rione-'+i+'-0-lotto-1',portal=UrbanWorld.site(s,lot);
        const started=performance.now(),approach=__filoniWalk(portal),walkMs=performance.now()-started;
        if(!Game.action('interact')||Game.s.region!==portal.to)throw Error('Ingresso non raggiunto');
        const room=Game.s.region,kind=UrbanDistricts.roomKind(room);
        const map=UrbanDistricts.create(room,s.seed),service=map.sites.find(q=>q.id!=='exit');
        const walkInside=__filoniWalk(service);
        if(!Game.action('interact'))throw Error('Servizio non raggiunto');
        if(UI.panel)UI.close();
        const x=Game.s.player.x,y=Game.s.player.y,exported=Game.exportSave();
        if(!Game.save()||!Game.load()||Game.s.region!==room||Game.s.player.x!==x||Game.s.player.y!==y||!Game.importSave(exported))
          throw Error('Salvataggio interno non ripristinato');
        __filoniWalk(UrbanWorld.site(Game.s,'exit'));
        if(!Game.action('interact')||Game.s.region!==id||Math.hypot(Game.s.player.x-portal.x,Game.s.player.y-portal.y)>1)
          throw Error('Uscita diversa dalla soglia persistente');
        return {room,kind,approach,walkInside,walkMs};
      },{i,id});
      await picture(page,size+'-rione-'+labels[i],{x:256+512*i,y:202},735,out);
      visits.push(visit);
    }
    await picture(page,size+'-rione-corone-notte',{x:256+512*4,y:202},1320,out);
    return {size,visits,sha256:fixture.sha256};
  }finally{await fixture.context.close();}
}

async function exploreCity(browser){
  const fixture=await open(browser,path.join(out,'CONFLUENZA-120.html'),19425,errors),{page}=fixture;
  try{
    const profile=await page.evaluate(id=>{
      const city=UrbanProfiles.find(p=>p.id===id);
      return {markets:city.markets,
        services:city.lots.filter(lot=>['inn','forge','archive','store','house'].includes(lot.room))
          .filter((lot,i,all)=>all.findIndex(other=>other.room===lot.room)===i).map(({id,room})=>({id,room}))};
    },id);
    await page.evaluate(()=>__filoniTime(540));
    const visits=[];
    for(const market of profile.markets){
      const visit=await page.evaluate(({city,market})=>{
        const map=UrbanDistricts.create(city,Game.s.seed);
        const door=map.sites.find(site=>site.to===market.region);
        const walk=__filoniWalk(door);
        if(!Game.action('interact')||Game.s.region!==market.region)throw Error('Mercato irraggiungibile: '+market.id);
        const shop=UrbanWorld.site(Game.s,'shop');
        __filoniWalk(shop);
        Game.s.player.gold='10000';
        if(!Game.action('interact')||UI.panel!=='economy')throw Error('Il banco non apre il pannello');
        const {market:shown}=Economy.view(Game.s);
        if(shown.id!==market.id||!shown.available)throw Error('Il pannello ha scelto il mercato sbagliato');
        const item=shown.rows.find(row=>BigInt(row.stock)>0n)?.id;
        const stock=BigInt(Game.s.economy.markets[market.id].stock[item]),owned=Inventory.quantity(Game.s,item);
        const button=[...document.querySelectorAll('#dialog [data-cmd="economy"]')].find(b=>{
          const value=JSON.parse(b.dataset.value);
          return value.op==='buy'&&value.id===item&&String(value.amount)==='1'&&!b.disabled;
        });
        if(!button)throw Error('Pulsante di acquisto assente per '+item);
        button.click();
        if(BigInt(Game.s.economy.markets[market.id].stock[item])!==stock-1n||Inventory.quantity(Game.s,item)!==owned+1n)
          throw Error('Acquisto non registrato');
        UI.close();
        if(!Game.save()||!Game.load()||Game.s.region!==market.region||Economy.view(Game.s).market.id!==market.id||
          BigInt(Game.s.economy.markets[market.id].stock[item])!==stock-1n)
          throw Error('Riapertura del mercato incoerente');
        __filoniWalk(UrbanWorld.site(Game.s,'exit'));
        if(!Game.action('interact')||Game.s.region!==city||Math.hypot(Game.s.player.x-door.x,Game.s.player.y-door.y)>1)
          throw Error('Uscita diversa dalla soglia persistente');
        return {market:market.id,walk,item};
      },{city:id,market});
      visits.push(visit);
    }
    const services=await page.evaluate(({city,services})=>{
      const serviceIds={inn:'inn-kitchen',forge:'forge',archive:'archive',store:'freight-ledger',house:'house-bed'};
      const panels={inn:'workshop',forge:'gear',house:'living'};
      const visited=[];
      for(const {id,room} of services){
        const door=UrbanWorld.site(Game.s,'door-'+id);
        __filoniWalk(door);
        if(!Game.action('interact')||Game.s.region!==door.to)throw Error('Servizio irraggiungibile');
        __filoniWalk(UrbanWorld.site(Game.s,serviceIds[room]));
        if(!Game.action('interact')||panels[room]&&UI.panel!==panels[room])throw Error('Servizio inutilizzabile: '+room);
        if(UI.panel)UI.close();
        __filoniWalk(UrbanWorld.site(Game.s,'exit'));
        if(!Game.action('interact')||Game.s.region!==city)throw Error('Uscita assente');
        visited.push(room);
      }
      return visited;
    },{city:id,services:profile.services});
    await page.evaluate(()=>{__filoniTime(655);__filoniFrame();});
    const marks=await page.evaluate(id=>World.regions[id].landmarks,id);
    for(const [i,mark] of marks.entries()){
      const minute=await page.evaluate(()=>Calendar.timestamp(Game.s.calendar,Game.s.time)%1440);
      await picture(page,'120-quartiere-'+(i+1),mark,minute,out);
    }
    await picture(page,'120-notte',marks[3],1320,out);
    await page.keyboard.press('m');
    await page.screenshot({path:path.join(out,'120-panoramica.png')});
    await page.evaluate(()=>UI.close());
    const economy=await page.evaluate(({city,markets})=>{
      const initial=JSON.stringify(Game.s.economy.markets);
      for(let day=0;day<20;day++){Game.s.calendar.offset+=1440;Economy.tick(Game.s);}
      const flow=Economy.flowReport(Game.s);
      if(flow.audit.length||JSON.stringify(Game.s.economy.markets)===initial||
        markets.some(({id})=>!flow.routes.some(([a,b])=>a===id||b===id)))
        throw Error('Mercati privi di rotte attive o registro non in pari');
      const archive=Game.exportSave();
      if(JSON.parse(archive).urbanLab!==120||!Game.importSave(archive)||Game.s.region!==city)
        throw Error('Copia del laboratorio non ripristinabile');
      return {day:flow.day,markets:flow.markets.length,routes:flow.routes.length};
    },{city:id,markets:profile.markets});
    const stock=await page.evaluate(()=>JSON.stringify(Game.s.economy.markets));
    await page.reload();
    assert.equal(await page.locator('#playBtn').getAttribute('data-do'),'continue');
    await page.locator('#playBtn').click();
    assert.equal(await page.evaluate(()=>Game.s.region),id);
    assert.equal(await page.evaluate(()=>JSON.stringify(Game.s.economy.markets)),stock);
    return {size:120,visits,services,economy,sha256:fixture.sha256};
  }finally{await fixture.context.close();}
}

(async()=>{
  const browser=await chromium.launch({channel:'msedge'});
  const result={browser:browser.version(),machine:os.cpus()[0]?.model,viewport:[1280,720],
    methodology:'Edge offline headless. Game.step e Canvas reali, 155 aggiornamenti a 1/60 s per misura, movimento con D tra due settori, callback rAF cronometrati. Heap JavaScript in CDP dopo garbage collection.',
    benchmarks:[],exploration:null};
  try{
    for(const n of sizes){
      for(const seed of seeds){
        const e=await benchmark(browser,n,seed);result.benchmarks.push(e);
        console.log(`${n}/${seed}: generazione ${e.generationMs.toFixed(1)} ms, ingresso ${e.entryMs.toFixed(1)} ms, CPU p95 ${e.metrics.total.p95} ms, rAF p95 ${e.metrics.interval.p95} ms, heap ${Math.round(e.memoryAfter.usedSize/1024)} KiB.`);
      }
    }
    // Esegue una visita dei cinque tipi di interni sul taglio principale richiesto.
    const reference=sizes.find(n=>n===100)||sizes.find(n=>n!==120);
    if(reference){
      result.exploration=await explore(browser,reference);
      assert.equal(result.exploration.visits.length,5);
    }
    if(sizes.includes(120)){
      result.city=await exploreCity(browser);
      assert.equal(result.city.visits.length,6);
      assert.equal(result.city.services.length,5);
    }
    assert.deepEqual(errors,[],errors.join(' | '));
    fs.writeFileSync(path.join(out,'benchmark-urbano-'+sizes.join('-')+'.json'),JSON.stringify(result,null,2)+'\n');
    console.log('OK: attraversamenti con simulazione, interni, soglie e salvataggi offline.');
    if(result.city)console.log('OK: sei mercati acquistabili, cinque tipi di servizi e 20 giorni di conti in pari.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
