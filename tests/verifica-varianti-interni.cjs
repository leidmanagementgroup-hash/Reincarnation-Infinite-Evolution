// Uso: node tests/verifica-varianti-interni.cjs
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
function surface(){
  const fields={createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
    getImageData(_x,_y,w,h){return this.createImageData(w,h);}};
  const g=new Proxy(fields,{get:(obj,key)=>obj[key]??(()=>{})});
  return {getContext:()=>g};
}
const scope={console,document:{createElement:surface},atob};
scope.window=scope;
vm.createContext(scope);
const modules=fs.readFileSync(path.join(root,'build.py'),'utf8').match(/MODULES\s*=\s*\(([\s\S]+?)\)/)[1]
  .match(/"[^"]+\.js"/g).map(JSON.parse);
for(const name of modules){
  vm.runInContext(fs.readFileSync(path.join(root,name),'utf8'),scope,{filename:name});
  if(name==='urban-world.js')break;
}
const {UrbanDistricts:D,UrbanInteriors,UrbanProfiles,World}=scope;
const annexes=new Set(['larch-lodge','port-tavern','ore-shop','wool-shop','port-shop','port-store']);
const newRooms=new Set(['larch-guild','larch-library','port-customs']);
let preserved=0,added=0,rooms=0;
function accessible(floor,targets,label){
  const stride=4,{width}=floor.region,columns=width/stride,spawn=floor.region.spawn;
  const index=(x,y)=>y/stride*columns+x/stride;
  const queue=[spawn],visited=new Set([index(spawn.x,spawn.y)]);
  for(let i=0;i<queue.length;i++){
    const {x,y}=queue[i];
    for(const [dx,dy] of [[1,0],[0,1],[-1,0],[0,-1]]){
      const u=x+dx*stride,v=y+dy*stride,key=index(u,v);
      if(!visited.has(key)&&floor.canWalk(u,v,6)){
        visited.add(key);queue.push({x:u,y:v});
      }
    }
  }
  for(const {id,name,x,y} of targets){
    assert(floor.canWalk(x,y,6),label+' · punto non percorribile '+(id||name));
    const gridX=Math.round(x/stride)*stride,gridY=Math.round(y/stride)*stride;
    let near=false;
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)
      near||=visited.has(index(gridX+dx*stride,gridY+dy*stride));
    assert(near,label+' · punto isolato '+(id||name));
  }
}
for(const profile of UrbanProfiles.filter(p=>['city-filoni','city-calis'].includes(p.id))){
  const city=D.create(profile.id,19425);
  for(const lot of profile.lots.filter(lot=>lot.interior)){
    const roomId=profile.id+'-'+lot.id,room=D.create(roomId,19425),kind=lot.room==='store'?'shop':lot.room;
    const old=UrbanInteriors.create(kind,0);
    assert.equal(room.region.id,roomId);
    const door=city.sites.find(s=>s.to===roomId),back=World.route(roomId,profile.id,0);
    assert(door&&back&&back.arrival.x===door.x&&back.arrival.y===door.y,'Stessa soglia al ritorno');
    let targets=room.sites;
    if(annexes.has(lot.interior)){
      const markers=room.region.landmarks.slice(old.region.landmarks.length);
      assert(markers.length>0,lot.interior);
      targets=targets.concat(markers);
      const baseSites=old.sites.map(s=>[s.id==='shop'&&lot.room==='store'?'freight-ledger':s.id,s.x,s.y,s.range]);
      assert.equal(JSON.stringify(room.sites.map(s=>[s.id,s.x,s.y,s.range])),JSON.stringify(baseSites));
      let extra=0;
      for(let y=2;y<room.region.height;y+=2)for(let x=2;x<room.region.width;x+=2){
        if(old.canWalk(x,y,6)){
          assert(room.canWalk(x,y,6),'Vecchia posizione chiusa in '+lot.interior+' '+x+','+y);
          preserved++;
        }else if(room.canWalk(x,y,6))extra++;
      }
      assert(extra>0,'La variante deve aggiungere spazio percorribile');
      added+=extra;
    }else{
      assert(newRooms.has(lot.interior));
      targets=targets.concat(room.region.landmarks);
      assert(room.sites.filter(s=>s.message).length===2);
    }
    accessible(room,targets,lot.interior);
    rooms++;
  }
}
assert.equal(rooms,9);
console.log('OK: nove varianti, '+preserved+' campioni storici conservati, '+added+' nuovi campioni percorribili, servizi raggiungibili.');
