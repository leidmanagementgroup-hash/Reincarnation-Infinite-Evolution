/* Confluenza abitata nella campagna e nel laboratorio da 120 edifici. */
(() => {
  'use strict';
  const size=window.UrbanLabSize;
  if(size!==undefined&&size!==120)return;
  const laboratory=size===120,id=laboratory?'city-urban-lab':'city-confluence',span=512;
  const districts=[
    {id:'arches',name:'Logge d’Ambra',cell:[0,0],center:[212,253],palette:'ruin',tint:'#a46d42',width:32,
      market:'Mercato delle Logge',focus:'capital',hall:'Locanda del Pozzo Chiaro',service:['archive','Archivio delle Dogane'],
      rows:[[-5,2,0,4,6],[6,-5,8,-6,3],[-2,5,-4,7,-4],[7,-2,-5,3,5]],
      plants:[['shrub',3],['pine1',5],['rock',4]],furniture:['stall','well','stall']},
    {id:'hammers',name:'Coste dei Magli',cell:[1,0],center:[224,268],palette:'pine',tint:'#546368',width:26,
      market:'Mercato del Ferro Freddo',focus:'mining',hall:'Osteria delle Scorie',service:['forge','Fucina dei Forni Alti'],
      rows:[[4,-5,4,7,-7],[-7,4,-5,-5,5],[1,-2,-5,3,6],[-5,3,8,-6,-1]],
      plants:[['pine0',5],['pine1',5],['rock',4]],furniture:['cargo','well','crate']},
    {id:'canopies',name:'Giardini dei Nodi',cell:[0,1],center:[195,239],palette:'root',tint:'#566748',width:23,
      market:'Mercato delle Sementi',focus:'farming',hall:'Locanda delle Talee',service:['archive','Erbario dei Nodi'],
      rows:[[-5,4,-4,-7,2],[7,2,6,-5,3],[-3,8,8,4,-8],[-6,-3,6,-7,8]],
      plants:[['shrub',3],['palm',6],['pine2',5]],furniture:['well','palm','stall']},
    {id:'glass',name:'Corti del Vetro',cell:[1,1],center:[230,281],palette:'fae',tint:'#696488',width:29,
      market:'Mercato delle Ampolle',focus:'alchemy',hall:'Refettorio delle Lanterne',service:['archive','Archivio delle Vetrate'],
      rows:[[8,-7,1,4,-4],[3,-4,-5,6,-3],[6,-6,8,-3,8],[2,7,-8,2,6]],
      plants:[['shrub',3],['pine2',5],['pine1',5]],furniture:['stall','well','lamp']},
    {id:'salt',name:'Terrazze del Sale',cell:[2,1],center:[208,247],palette:'shore',tint:'#b18d59',width:34,
      market:'Mercato delle Saline',focus:'port',hall:'Locanda delle Sei Anfore',service:['store','Deposito del Sale'],
      rows:[[-7,5,-5,5,-5],[5,-5,5,7,5],[7,3,-8,6,-1],[-5,5,6,-7,3]],
      plants:[['palm',6],['rock',4],['grass',2]],furniture:['cargo','well','stall']},
    {id:'spindles',name:'Corti dei Telai',cell:[2,2],center:[221,264],palette:'star',tint:'#626d88',width:22,
      market:'Mercato delle Tele',focus:'crafts',hall:'Locanda del Filo Lungo',service:['forge','Officina delle Navette'],
      rows:[[2,5,-6,-2,3],[-6,4,6,-4,4],[-5,7,0,-3,-7],[7,-4,0,8,5]],
      plants:[['pine1',5],['grass',2],['rock',4]],furniture:['stall','well','crate']}
  ];

  const junctions=[
    ['arches','hammers',271],['arches','canopies',204],['hammers','glass',218],
    ['canopies','glass',246],['glass','salt',283],['salt','spindles',227]
  ];
  const columns=[54,139,294,378,458],depths=[72,163,338,429];
  const wings=[
    [3,17,0,13],[17,0,10,4],[10,3,17,3],[0,14,5,18],[8,16,14,0],[15,0,3,16]
  ];
  const plazas=[[65,44,4],[55,40,4],[72,50,2],[61,62,4],[79,37,2],[58,50,2]];
  const meetingPlaces=[[-40,-13],[-17,-27],[5,-20],[29,-24],[48,-5],[-36,16],[-12,21],[12,12],[32,22],[51,15]];
  const skins=['human','dwarf','elf','goblin','orc','human','elf','dwarf'];
  const signs={shop:'crate',inn:'bed',archive:'wood',forge:'anvil',store:'crate'};
  const districtArt=[
    {style:'noble',court:'diamond',pavers:['#675355','#967575','#b58f81','#d4b59b'],water:['#294953','#427986','#95c2bd']},
    {style:'workmen',court:'slate',pavers:['#333d48','#5a6570','#747f88','#a0a4a0'],water:['#253d48','#446578','#a5c2d2']},
    {style:'garden',court:'garden',pavers:['#405047','#667353','#879164','#b0ae7c'],water:['#254943','#387a65','#a0cf9a']},
    {style:'scholars',court:'mosaic',pavers:['#35394d','#50576f','#737b94','#b2b9c2'],water:['#293955','#515e8f','#a5d5e3']},
    {style:'trade',court:'sandstone',pavers:['#645751','#a98f73','#c4a584','#e1c6a2'],water:['#295364','#458798','#a0d3c1']},
    {style:'commons',court:'brick',pavers:['#433a49','#75555b','#916b6b','#b49082'],water:['#323f5b','#4d6888','#b1bcd6']}
  ];
  // Queste funzioni visive occupano lotti già visitabili e mantengono ingressi e servizi.
  const monuments={
    'arches-3':['castle','Rocca del Patto'],
    'canopies-2':['temple','Tempio dei Cinque Sentieri'],
    'glass-9':['academy','Accademia delle Vetrate'],
    'salt-18':['tower','Torre della Bilancia'],
    'spindles-8':['guildhall','Casa della Gilda dei Tessitori']
  };
  const roles={shop:'market',inn:'inn',archive:'library',forge:'forge',store:'warehouse',house:'house'};
  const neighborhoods=[],lots=[],workers=[],markets=[],landmarks=[];
  for(const [index,district] of districts.entries()){
    const {id:quarter,name,cell:[column,row],center:[cx,cy],palette,tint,rows}=district;
    const x=column*span,y=row*span,art=districtArt[index];
    const tradeIndex=[6,8,11,7,13,1][index],innIndex=[8,10,7,12,5,10][index],serviceIndex=[12,11,3,9,8,13][index];
    const local=rows.flatMap((shifts,band)=>shifts.map((shift,col)=>{
      const n=band*columns.length+col;
      const [room,label]=n===tradeIndex?['shop',district.market]:n===innIndex?['inn',district.hall]:
        n===serviceIndex?district.service:n===[1,4,7,3,2,4][index]?['store','Magazzino · '+name]:
        ['house',(band===0?'Case Alte':band===3?'Case Basse':'Dimora')+' · '+name+' '+(n+1)];
      const component=room==='inn'||room==='archive'||room==='house'&&n===[3,9,2,11,18,8][index]?'hall':
        room==='house'&&(n+index)%7!==0?'house':'workshop';
      const width=component==='hall'?56:component==='workshop'?47:34+(index+band+col)%4*4;
      const monument=monuments[quarter+'-'+n],role=monument?.[0]||roles[room];
      return {id:quarter+'-lot-'+(n+1),name:monument?.[1]||label,palette,room,component,
        appearance:{role,style:art.style},landmark:!!monument,band,curve:wings[index][(band<2?0:2)+(col<2?0:1)]+(col*5+band*3+index*2)%7-3,
        x:x+columns[col]+shift,y:y+depths[band]+wings[index][(band<2?0:2)+(col<2?0:1)]+(n*7+index*3)%9-4,depth:component==='hall'?33:26+(n+index)%6,
        widths:[width,width+4,width+8],stories:1+(n*7+band+index)%3,sign:signs[room]};
    }));
    const stops=meetingPlaces.map(([dx,dy],i)=>[quarter+'-stop-'+i,cx+dx,cy+dy]);
    const frontage=Object.fromEntries(local.slice(10).map((lot,i)=>[lot.id,quarter+'-stop-'+(i+10)]));
    neighborhoods.push({id:quarter,name,column,row,palette,tint,appearance:art,plaza:plazas[index],
      roadWidth:district.width,lots:local,plan:{center:district.center,lanes:[106,199+index%4*4,371+index%3*3,463+index%3*3],stops,frontage},
      props:[['lamp',cx-31,cy-27],['lamp',cx+34,cy+28],
        ...district.furniture.map((kind,i)=>[kind,273+i*31,307+(i%2)*8,kind==='lamp'?0:7])],scenery:district.plants});
    lots.push(...local);
    landmarks.push({x:x+cx,y:y+cy,name});
    const marketId='confluence-'+quarter;
    markets.push({id:marketId,name:district.market,region:id+'-'+local[tradeIndex].id,size:'city',focus:district.focus,
      seed:120,continent:'continent-1',world:{x:22+column*3,y:19+row*3}});
    for(const [i,home] of local.entries()){
      const job=local[(i*7+9)%local.length].id,stop=quarter+'-stop-'+i;
      const delivery=i===0;
      const next=districts[(index+1)%districts.length];
      workers.push({skin:skins[(i+index*3)%skins.length],tempo:42+(i*7+index)%18,
        agenda:[[0,home.id],[420+i*3,stop],[514+i*2,job],
          [684+i*3,delivery?next.id+'-stop-0':stop],[817+i*3,job],[1033+i*3,stop],[1173+i*3,home.id]]});
    }
  }

  const terrain={
    ...FiloniSprites.terrain,
    soil:['#655c44','#766e50','#847d5c','#948c65','#a39972','#b6aa7a','#c4b886'],
    track:['#78674e','#907c5d','#a38d67','#b4a176','#c8b589','#dcca9c'],
    verge:['#877854','#948762','#a59671'],
    paving:['#726961','#97877d','#b0a496','#d3c2a7']
  };
  UrbanProfiles.push({id,name:'Confluenza · Sei Quartieri',
    description:laboratory?'Sei quartieri cresciuti lungo la Via dell’Ambra.':
      'La Via dell’Ambra si stacca dalla strada degli Ardel vicino all’Arco di Serralba. Sei quartieri accolgono mercanti e artigiani dei cinque continenti.',
    origin:laboratory?'valley':'ancient-valley',market:null,palette:'ruin',revision:1,hidden:laboratory,
    layoutKey:'city-urban-lab',residentLane:5,width:span*3,height:span*3,
    spawn:laboratory?{x:72,y:260}:{x:94,y:262},entry:laboratory?{x:420,y:610}:{x:312,y:406},exit:{x:47,y:266},
    returnTo:laboratory?undefined:{x:286,y:415},
    entrance:laboratory?{id:'gate-urban-lab',label:'Entra a Confluenza',mark:'Accesso a Confluenza'}:
      {id:'gate-confluence',label:'Segui la Via dell’Ambra per Confluenza',mark:'Bivio della Via dell’Ambra · Confluenza'},
    departure:laboratory?{id:'gate-urban-lab-valley',label:'Torna alla Valle di Vela'}:
      {id:'gate-confluence-ancients',label:'Torna alla Valle degli Antichi'},roomExit:'Torna a Confluenza',
    plaza:{x:212,y:253,rx:57,ry:39},landmarks,lots,workers,markets,junctions,
    art:{...FiloniSprites,terrain},dryAbove:220,
    furniture:{stall:['stall',1],well:['well',1],lamp:['lamp',1]},
    neighborhoodSize:span,neighborhoods});
})();
