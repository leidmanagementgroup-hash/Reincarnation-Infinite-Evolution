/* Ascensioni originali. Tutte le coordinate sono in pixel, relative ai piedi. */
(() => {
  'use strict';
  const base = window.ActorArt;
  const W = 54, H = 52, AX = 26, AY = 45;
  const INK = '#221e32', IVORY = '#fff5dc';
  const palettes = {
    slime: [['#17405c','#217b9d','#40bebe','#a3ece2','#f5ffd9'], ['#3b335f','#645393','#a090d1','#d7c4f0','#efffee']],
    goblin: [['#253b31','#506341','#88a259','#b9cb78','#f6d68a'], ['#263a33','#4b6850','#769b64','#b1bc83','#eced9e']],
    wolf: [['#293a5b','#41618b','#76a2bb','#cce3df','#f3eab5'], ['#344460','#677f9c','#a5c8d5','#e8eddf','#b9f7d2']],
    elf: [['#28364b','#3c5e75','#77a5b9','#cadfeb','#f7e9b6'], ['#273b35','#436754','#729c75','#b2d196','#eef0bc']],
    spirit: [['#593648','#9e4b49','#e88b53','#ffcc7e','#fff5c5'], ['#2e375d','#4d6598','#78a7bd','#b9e2dc','#fff7c5']],
    vampire: [['#432538','#732d4d','#b45268','#e79394','#ffe8d9'], ['#30263f','#504060','#8e688d','#c6a3b0','#f6e3d2']],
    demon: [['#382938','#624053','#b15c59','#ef965d','#ffe3a0'], ['#422e42','#744957','#b06055','#e89a65','#fff1b0']],
    drake: [['#593747','#965138','#cc8946','#edbc66','#fff0b0'], ['#413849','#655a76','#9383a9','#ccb2d6','#f2e6d5']],
    secret: [['#252137','#453960','#775b9e','#b9a2e0','#f9d498'], ['#372b53','#5a467e','#9672b6','#cfa6ce','#ffeba7']]
  };
  const skin = { goblin: ['#46613a','#91ad63','#c7d480'], elf: ['#9b6256','#d39773','#f0ba92'],
    vampire: ['#8b6375','#c59ba2','#f0d0bf'], demon: ['#713b4e','#ad555d','#e28072'] };
  let pixels, words, originX, originY, facing;
  const packedColors = new Map();
  function packedColor(color) {
    let value = packedColors.get(color);
    if (value === undefined) {
      const rgb = parseInt(color.slice(1), 16);
      value = new Uint32Array(Uint8Array.of(rgb >> 16, rgb >> 8, rgb, 255).buffer)[0];
      packedColors.set(color, value);
    }
    return value;
  }
  // Solo rettangoli opachi e coordinate intere. Le pose sono preparate su richiesta.
  function px(color, x, y, w = 1, h = 1) {
    const at = facing === 1 ? originX + x : originX - x - w;
    const left = Math.max(0, at), right = Math.min(W, at + w), top = originY + y;
    if (right <= left) return;
    const value = packedColor(color);
    for (let row = Math.max(0, top); row < Math.min(H, top + h); row++) {
      words.fill(value, row * W + left, row * W + right);
    }
  }
  function line(color, points, w = 1) {
    for (let i = 2; i < points.length; i += 2) {
      const x = points[i - 2], y = points[i - 1], dx = points[i] - x, dy = points[i + 1] - y;
      const n = Math.max(Math.abs(dx), Math.abs(dy), 1);
      for (let j = 0; j <= n; j++) px(color, Math.round(x + dx * j / n), Math.round(y + dy * j / n), w, w);
    }
  }
  // Riempie sul reticolo intero, inclusi i bordi dei tratti diagonali.
  function poly(color, points) {
    let top = Infinity, bottom = -Infinity;
    for (let i = 1; i < points.length; i += 2) {
      top = Math.min(top, points[i]); bottom = Math.max(bottom, points[i]);
    }
    for (let y = top; y <= bottom; y++) {
      const xs = [];
      for (let i = 0, j = points.length - 2; i < points.length; j = i, i += 2) {
        const a = points[j + 1], b = points[i + 1];
        if ((a > y) !== (b > y)) xs.push(points[j] + (y - a) * (points[i] - points[j]) / (b - a));
      }
      xs.sort((a, b) => a - b);
      for (let i = 0; i + 1 < xs.length; i += 2) {
        const x = Math.ceil(xs[i]);
        const w = Math.floor(xs[i + 1]) - x + 1;
        if (w > 0) px(color, x, y, w, 1);
      }
    }
    line(color, [...points, points[0], points[1]]);
  }
  function oval(color, x, y, rx, ry) {
    for (let j = -ry; j <= ry; j++) {
      const dx = Math.floor(rx * Math.sqrt(1 - (j / (ry + .35)) ** 2));
      px(color, x - dx, y + j, dx * 2 + 1);
    }
  }
  function local(x, y, flip, draw) {
    const oldX = originX, oldY = originY, oldFacing = facing;
    originX += facing * x;
    originY += y;
    if (flip) facing = -facing;
    draw();
    originX = oldX;
    originY = oldY;
    facing = oldFacing;
  }
  function spark(color, x, y) {
    px(color, x - 1, y, 3, 1); px(color, x, y - 1, 1, 3);
  }
  function facet(p, x, y, w, h, lean = 0) {
    const [d,m,l,hue,lit] = p;
    poly(d,[x-w,y,x-w+1,y-h+3,x+lean,y-h,x+w,y-h+4,x+w,y-1,x+2,y+2]);
    poly(m,[x-w+1,y-1,x-w+2,y-h+3,x+lean,y-h,x+2,y+1]);
    poly(l,[x+lean,y-h,x+w-1,y-h+4,x+w-1,y-2,x+2,y+1]);
    line(hue,[x-w+2,y-h+3,x+lean,y-h,x+1,y-2]);
    px(lit,x+lean,y-h+1);
  }
  function eyes(x, y, side, color) {
    for (const dx of side ? [1] : [-3,2]) {
      px(INK, x+dx, y, 2, 2); px(color, x+dx, y);
    }
  }
  function boots(p, q, width, rise = 0) {
    for (const s of [-1,1]) {
      const x = q.side ? s*3 : s*width;
      const lift = s === 1 ? q.a : q.b;
      poly(p[0],[x-2,-9+rise,x+2,-9+rise,x+3,-2-lift,x+3,-1-lift,x-2,-1-lift,x-3,-3-lift]);
      px(p[2],x-1,-3-lift,4,1);
    }
  }

  function slime(p, q) {
    const [d,m,l,h,e] = p;
    const x = q.side ? 3 : 0;
    if (q.branch) {
      const spread = 13 + q.stretch, crest = -18 - q.flex;
      poly(d,[-spread,-4,-12,-12,-5,-17,3,-19,10,-16,spread,-9,spread,-4,6,-1,-6,-1]);
      facet(p,-9,-6,5,13,-1); facet(p,9,-6,6,16+q.flex,0);
      facet(p,x-1,-5,9,19+q.flex,-2);
      poly(m,[-12,-5,-7,-7,2,-5,8,-7,13,-6,9,-2,-7,-2]);
      line(h,[-10,-4,-5,-3,1,-4,5,-3,10,-4]);
      px(e,x-3,crest,2,1); px(h,x+4,-10);
      if (!q.back) {
        px(d,x-4,-11,3,2); px(d,x+3,-11,2,2); px(e,x-3,-11); px(e,x+3,-11); px(h,x-1,-8,3,1);
      }
      if (q.attack) facet(p,q.side ? 13+q.reach : -7,-9-q.reach,3,7,0);
      return;
    }
    const surge = 4 + q.flex + q.reach;
    const sweep = 14 + q.stretch;
    poly(d,[-sweep,-5,-13,-11,-7,-16,-6,-21,-1,-25,5,-25,9,-22,6,-20,4,-20,4,-17,8,-15,13,-15,17,-9,19,-6,15,-2,8,-1,-5,-1,-13,-2]);
    poly(m,[-sweep+2,-5,-11,-11,-5,-15,-4,-20,2,-24,7,-23,3,-21,1,-17,6,-13,12,-13,sweep,-8,sweep,-4,9,-2,-8,-2]);
    poly(l,[-10,-7,-6,-12,1,-13,7,-11,12,-11,15,-6,11,-4,6,-6,-3,-4,-9,-5]);
    poly(l,[-4,-18,-3,-21,2,-24,6,-23,3,-22,0,-20,0,-17]);
    line(h,[-12,-8,-9,-10,-6,-10,-4,-12,0,-12]); line(h,[2,-23,5,-23,7,-22]);
    px(e,-10,-7,3); px(h,6,-5,3,1); px(m,-4,-7,2,1);
    if (q.back) {
      line(h,[-5,-12,-4,-16,-2,-19,0,-20]); px(e,1,-21);
    } else {
      eyes(x,-10,q.side,e); px(d,x,-7,2,1);
    }
    if (q.attack) {
      line(l,[11,-7,15,-9,17,-13,17,-surge-12],2);
      px(e,19,-surge-12,2,1);
    }
  }

  function goblin(p, q) {
    const [d,m,l,h,e] = p, [sd,sm,sl] = skin.goblin;
    const body = q.branch ? 6 : 8, y = q.branch ? -24 : -26;
    const hx = q.side ? 3 : 0;
    if (q.branch) {
      poly('#3f3440',[-2,y-3,-9,-21,-13,-14,-9,-11,-12,-3,-4,-5,0,0,5,-5,11,-2,8,-10,12,-13,8,-21]);
      for (const s of [-1,1]) local(0,0,s<0,() => {
        line('#7a5949',[2,y+1,7,y-2,9,y-8,13,y-10],2);
        line('#b59460',[8,y-4,6,y-9,7+q.flex,y-12]);
        line(l,[8,-18,10,-16,9,-12,12,-9,9,-6]);
        px(h,11,y-10,2,1); px(m,12,-9,2,1);
      });
      if (q.attack) line(e,[7,-17,13,-15,17+q.reach,-20,18+q.reach,-25],2);
    } else {
      const flag = q.side ? -12 : -14;
      line('#aa7950',[flag,-4,flag+2,-34],2); px(e,flag+1,-35,2,2);
      poly('#7c3547',[flag+3,-33,flag+11+q.flex,-33,flag+9,-29,flag+13,-27,flag+3,-27]);
      line('#d2796c',[flag+3,-32,flag+9+q.flex,-32]); px(e,flag+5,-31,2,2);
      boots(p,q,4);
      poly('#4c3543',[-7,-20,6,-21,9,-13,7,-3,2,-6,-2,-3,-8,-6]);
    }
    poly(d,[-body,-20,-body-2,-16,-body,-10,-5,-12,-4,-7,4,-7,6,-11,body,-10,body+2,-15,body-1,-21]);
    poly(m,[-body+1,-19,-5,-21,5,-21,body,-17,6,-12,3,-9,-4,-9,-6,-14]);
    if (q.branch) {
      line(h,[-7,-17,-5,-14,-6,-10,-7,-6]); line(l,[6,-19,3,-15,5,-12,4,-8,6,-4]);
      px('#a55d62',-7,-17,2,2); px(e,4,-16,2,2);
    } else {
      for (const [x,yy] of [[-8,-18], [5,-18], [-5,-15], [1,-15], [-4,-12], [2,-12]]) {
        px('#70554c',x,yy,4,2); px('#cf9d69',x,yy,3,1);
      }
      const ar = 1+q.reach;
      line('#93634b',[5,-11,10+ar,-14,11+ar,-25],2);
      poly('#758a83',[10+ar,-25,10+ar,-29,14+ar,-32,18+ar,-32,16+ar,-30,13+ar,-29,12+ar,-25]);
      line('#e1dbab',[11+ar,-28,14+ar,-31,17+ar,-31]);
    }
    local(hx,y, false,() => {
      poly(sd,[-6,-3,-12,-5,-9,0,-6,1,-4,4,3,4,6,1,10,-1,12,-5,5,-3]);
      poly(sm,[-9,-3,-5,-1,-4,-5,4,-5,6,-1,9,-3,6,1,3,3,-3,3,-6,1]);
      if (q.back) { px(m,-4,-4,8,6); line(l,[-2,-4,0,-2,2,-3,4,0]); }
      else {
        px(sl,-4,-4,5); eyes(0,-1,q.side,e); px(sd,-1,2,4,1); px(IVORY,2,1); px(sl,-1,1,2,1);
      }
      if (q.branch) {
        line('#af8756',[-5,-3,-3,-6,2,-6,5,-3]); px(e,0,-5,2,1);
        px('#57344b',q.side?-4:3,1,1,2);
      } else {
        poly('#573d46',[-5,-4,-5,-7,-2,-9,3,-9,6,-6,5,-4]);
        line('#b79265',[-5,-5,-2,-6,2,-6,5,-5]); px(e,0,-7,2,2);
      }
    });
  }

  function wolf(p, q) {
    const [d,m,l,h,e] = p, side = q.side, aurora = q.branch;
    const x = side ? 8 + q.reach : 0, y = (aurora ? -20 : -17) + q.crouch;
    const tail = -14 - q.stretch;
    poly(d,[tail-4,-14-q.flex,tail,-13,tail+3,-15,tail+5,-11,-5,-10,-2,-5,tail+7,-6,tail+2,-8]);
    poly(m,[tail-3,-13-q.flex,tail+2,-12,tail+5,-10,-6,-9,-5,-6,tail+6,-7]);
    line(h,[tail-3,-13-q.flex,tail,-12,tail+3,-12]);
    const feet = side ? [-10,-5,3,8] : [-7,-3,3,7];
    for (let i = 0; i < feet.length; i++) {
      const xx = feet[i] + (i < 2 ? -q.stretch : q.stretch);
      const lift = i % 2 ? q.a : q.b;
      poly(i % 2 ? m : d,[xx-2,-9,xx+2,-8,xx+1,-4,xx+3,-2-lift,xx-2,-2-lift]);
      px(i % 2 ? l : m,xx,-2-lift,3,1);
    }
    poly(d,[-13,-11,-11,-16,-5,-17,0,-15,7,-17,12,-13,11,-8,6,-4,-3,-5,-10,-6]);
    poly(m,[-12,-11,-10,-15,-6,-16,0,-14,8,-15,10,-12,6,-7,-3,-7,-8,-8]);
    line(l,[-10,-13,-7,-14,-5,-13,-1,-13]); px(h,-7,-14,2,1);
    if (aurora) {
      poly(d,[-11,y+1,-12,y-5,-8,y-3,-9,y-8,-3,y-6,0,y-10,3,y-6,8,y-8,8,y-3,13,y-5,11,y+2,8,y+8,2,y+12,-4,y+10,-8,y+7]);
      poly(l,[-10,y-2,-6,y-1,-6,y-6,-2,y-4,0,y-8,4,y-3,7,y-6,7,y,11,y-3,8,y+6,3,y+9,-2,y+10,-6,y+6]);
      line(h,[-9,y,-6,y+2,-4,y+5,-2,y+6,1,y+8,3,y+7]);
      line('#74c9b9',[4,y+6,7,y+3,8,y]); px(e,7,y+1);
    } else {
      poly(d,[-13,y+1,-13,y-3,-8,y-2,-7,y-6,-4,y-4,4,y-5,8,y-3,13,y-2,12,y+4,8,y+4,5,y+8,-1,y+7,-6,y+9,-7,y+5,-11,y+6]);
      poly(l,[-12,y-2,-7,y,-6,y-4,-3,y-2,6,y-3,11,y,9,y+3,6,y+2,3,y+6,-2,y+5,-5,y+7,-6,y+3,-10,y+4]);
      line(h,[-10,y,-7,y+2,-5,y+2,-4,y+4]); line('#a5dacd',[7,y+1,5,y+4,2,y+5]);
    }
    local(x,y,false,() => {
      const ear = aurora ? 9 : 7;
      poly(d,[-6,-2,-6,-ear,-3,-ear+2,-1,-4,2,-4,5,-ear,7,-ear+1,7,-1,8,1,6,5,1,7,-5,5,-7,2]);
      poly(m,[-5,-2,-5,-ear+2,-2,-4,3,-4,6,-ear+2,6,-1,7,1,5,4,0,5,-5,4,-6,1]);
      if (q.back) { line(l,[-4,-2,-1,-3,2,-3,5,-2]); line(l,[-5,1,0,3,4,2]); }
      else {
        const muzzle = side ? 5 : 0;
        poly(h,[muzzle-4,1,muzzle-1,0,muzzle+2,1,muzzle+5,2,muzzle+4,4,muzzle,5,muzzle-3,4]);
        eyes(muzzle-1,-1,side,e); px(d,muzzle+1+Number(side),2,2,1);
        if (q.attack) { px(INK,muzzle-1,4,4,1); px(IVORY,muzzle+2,4,1,2); }
      }
      line(l,[-3,-3,0,-2,2,-4]); px(e,0,-3);
    });
    if (q.attack) spark(aurora ? e : h, side ? 17+q.reach : 12, y+7);
  }

function elf(p, q) {
    const [d,m,l,h,e] = p, [sd,sm,sl] = skin.elf;
    const x = q.side ? 3 : 0, y = -27 + q.crouch;
    if (q.branch) {
      const cape = q.side ? -12 : -9;
      boots(p,q,3);
      poly(d,[-4,-23,-9,-20,cape,-7,cape-2,-2,-5,-4,-2,-1,1,-4,5,-1,8,-7,9,-16,5,-23]);
      poly(m,[-4,-22,-7,-18,cape+1,-8,cape,-4,-5,-6,-4,-3,0,-7,4,-3,6,-9,6,-18,4,-22]);
      line(l,[-5,-18,-4,-14,-6,-9,-5,-6]); line(l,[5,-17,3,-12,4,-7,5,-6]);
      line(h,[0,-16,1,-11,0,-8]); px('#d2a776',-2,-14,4,1);
      const root = q.side ? 11+q.reach : -12-q.reach;
      line('#74554c',[root,-1,root-1,-10,root+2,-19,root,-26],2);
      line('#ae8e61',[root+1,-18,root,-25,root-3,-30,root-2,-35]);
      line(l,[root-2,-29,root-5,-31,root-6,-35]); line(l,[root,-26,root+4,-30,root+4,-34]);
      for (const [dx,dy] of [[-6,-33],[-4,-29],[-2,-35],[4,-32],[3,-28]]) {
        px(h,root+dx,-1+dy-q.flex,2,3); px(e,root+dx,dy-q.flex);
      }
    } else {
      boots(p,q,3);
      poly(d,[-5,-23,-8,-19,-9,-12,-11,-4,-7,-6,-3,-5,-1,-9,5,-6,7,-8,5,-15,8,-19,4,-23]);
      poly(m,[-3,-22,-6,-18,-6,-12,-9,-5,-5,-7,-3,-6,0,-11,4,-9,3,-16,5,-20,2,-22]);
      line(h,[-6,-20,-4,-17,-5,-13,-7,-9]); px(l,-3,-15,7,1);
      const bow = q.side ? 11+q.reach : 10+q.reach, b = q.attack ? q.reach+1 : q.flex;
      line('#a88b62',[bow-4,-31,bow+1,-28,bow+4,-22,bow+5+b,-17,bow+3,-10,bow-2,-6],2);
      line(h,[bow-4,-30,bow+1,-27,bow+3,-22,bow+4+b,-17,bow+2,-11,bow-2,-7]);
      line(e,[bow-3,-30,bow-4-b,-19,bow-2,-7]);
      if (q.attack) {
        line(e,[bow-4-b,-19,bow+7,-19]); px(IVORY,bow+7,-20,2,2);
      }
      if (q.back) {
        line('#675469',[-6,-25,3,-9],3); line('#b79567',[-6,-25,1,-11]); px(h,-7,-26,3,1);
      }
    }
    local(x,y,false,() => {
      poly(d,[-6,-3,-3,-8,3,-8,6,-5,6,-2,9,-4,7,1,4,4,-1,5,-5,3,-7,0,-9,-3,-6,-2]);
      poly(sm,[-6,-2,-3,-5,3,-5,5,-2,8,-2,5,1,3,4,-1,4,-4,2]);
      poly(q.branch?l:h,[-6,-3,-4,-7,0,-9,4,-8,6,-5,4,-3,0,-5,-4,-2,-6,1]);
      if (q.back) {
        poly(q.branch?m:l,[-5,-5,4,-5,6,2,4,6,2,3,-1,6,-4,4,-6,1]);
        line(h,[-3,-6,-4,-3,-3,0,-4,3]);
      } else {
        eyes(0,0,q.side,e); px(sl,-1,-2,3); px(sd,0,3,3);
        if (!q.branch) spark(e,1,-6);
      }
      if (q.branch) {
        line('#8d7655',[-2,-7,-5,-10,-6,-13]); line(h,[-6,-13,-4,-12]);
        line('#8d7655',[3,-7,5,-9,6,-12]); px(h,6,-12,2,1);
      }
    });
  }

  function spirit(p, q) {
    const [d,m,l,h,e] = p, x = q.side ? 4 : 0;
    const y = -16 - q.hover, pull = q.reach+q.stretch, yTail = y-12-q.flex;
    if (q.branch) {
      line(h,[x-9,y-9,x-8,y-13,x-4,y-17,x,y-18,x+5,y-17,x+8,y-14,x+9,y-9]);
      px(e,x-1,y-19,3,2);
      poly(d,[x-11,y-7,x-7,y-11,x+6,y-11,x+11,y-6,x+10,y+4,x+6,y+9,x-6,y+9,x-10,y+4]);
      poly(m,[x-9,y-6,x-7,y-9,x+6,y-9,x+9,y-6,x+8,y+4,x+5,y+7,x-5,y+7,x-8,y+4]);
      poly(l,[x-6,y-5,x-4,y-8,x+5,y-8,x+7,y-4,x+6,y+3,x+4,y+6,x-4,y+6,x-7,y+2]);
      oval(h,x,y,5,5); oval(e,x-1,y-1,3,3);
      if (q.back) {
        line('#887458',[x-5,y-9,x-3,y+8]); line('#887458',[x+5,y-9,x+2,y+8]);
        px(e,x-1,y,3,1);
      } else {
        eyes(x,y-1,q.side,d); px(h,x,y+2,2);
      }
      line('#ab8d63',[x-9,y-5,x-8,y+4,x-5,y+8,x+5,y+8,x+9,y+3,x+10,y-6]);
      line(e,[x-7,y-10,x+5,y-10,x+8,y-7]);
      line(d,[x,y+9,x-1-q.flex,y+12,x+1,y+14],2); px(h,x+1,y+13,2,2);
      spark(e,x-14,y-6+q.flex); px(h,x+13,y+3-q.reach,2,2); px(e,x+14,y+2-q.reach);
      if (q.attack) spark(e,x+15+q.reach,y-7);
      return;
    }
    poly(d,[-17-pull,yTail-3,-12,yTail,-8,yTail-3,-5,yTail-1,-2,yTail-2,3,yTail+2,4,y-10,10,y-6,14+q.reach,y-1,12,y+6,7,y+10,-1,y+11,-8,y+7,-10,y+1,-10,y-5,-15,y-9]);
    poly(m,[-15-pull,yTail-2,-11,yTail+1,-7,yTail-1,-5,yTail+1,-2,yTail,2,yTail+4,3,y-9,9,y-5,12+q.reach,y-1,10,y+5,5,y+8,-1,y+9,-7,y+6,-8,y,-6,y-6]);
    poly(l,[-11,yTail+3,-7,yTail+2,-4,yTail+4,-1,yTail+2,1,y-8,5,y-5,9,y-2,9,y+3,5,y+6,1,y+7,-5,y+4,-6,y,-3,y-4,-7,y-7]);
    line(h,[-10,yTail+2,-7,yTail+2,-4,yTail+5,-2,yTail+4]); px(e,-1,y-7);
    oval(h,x+1,y+1,5,5); oval(e,x+2,y,3,3);
    if (!q.back) { eyes(x+1,y,q.side,d); px(m,x+1,y+3,2); }
    else line(l,[x-3,y+1,x,y+2,x+2,y+1,x+4,y+1]);
    if (q.attack) { line(e,[9,y-3,13+q.reach,y-2,16+q.reach,y+1],2); spark(h,16+q.reach,y+3); }
  }

  function vampire(p, q) {
    const [d,m,l,h,e] = p, [sd,sm,sl] = skin.vampire;
    const y = -27 + q.crouch;
    if (q.branch) {
      poly(d,[-7,y-6,-2,y-3,2,y-3,7,y-6,10,-21,11,-11,9,-7,11+q.stretch,-2,6,-3,0,-1,-7,-2,-12,-1,-9,-10,-10,-20]);
      poly(m,[-7,y-4,-4,-22,-7,-16,-8,-9,-10,-3,-5,-5,-1,-3,6,-5,9,-4,8,-10,7,-17,5,-22,7,y-4]);
      line(l,[-7,y-4,-6,y,-5,-21,-6,-14,-9,-5]); line(l,[7,y-4,6,-24,7,-17,8,-10,9,-6]);
      px(h,-7,y-3,1,2); px(h,7,y-3,1,2);
      if (q.back) {
        line(h,[-4,-19,0,-16,3,-19]); line(l,[0,-16,0,-8]);
      } else {
        poly('#60415d',[-4,-23,4,-23,5,-15,3,-9,-3,-9,-5,-15]);
        poly(h,[-3,-22,3,-22,2,-17,0,-15,-2,-17]); px(e,-1,-20,2,2);
        line(d,[-1,-17,-2,-13,-1,-9]); boots(p,q,3);
      }
      line(l,[6,-19,9+q.reach,-16,11+q.reach,-17-q.flex],2);
      px(sl,11+q.reach,-17-q.flex,2,2);
      if (q.attack) spark(e,14+q.reach,-18);
    } else {
      boots(p,q,3);
      const flap = q.flex - q.reach;
      for (const s of [-1,1]) {
        local(q.side&&s===1 ? -6 : 0,0,s<0,() => {
          poly(d,[4,-19,8,-24,13,-28+flap,19,-30+flap,17,-25+flap,20,-18+flap,15,-20+flap,16,-12,11,-16,9,-10,8,-14,5,-10]);
          poly(m,[6,-18,9,-23,14,-27+flap,17,-28+flap,16,-24+flap,18,-20+flap,14,-22+flap,14,-15,11,-18,9,-13,8,-16]);
          poly(l,[9,-22,14,-26+flap,16,-26+flap,13,-22+flap,13,-17,11,-19]);
          line(h,[7,-18,10,-23,14,-26+flap,18,-29+flap]); line(h,[10,-22,13,-21+flap,14,-17]);
        });
      }
      poly(d,[-5,-22,-7,-17,-5,-9,-3,-7,0,-10,3,-7,5,-10,6,-17,4,-22]);
      poly(m,[-4,-21,-4,-15,-2,-11,2,-10,4,-17,3,-22]);
      line(l,[-3,-22,-1,-18,1,-15,4,-18]); px(h,0,-17,2,2);
      if (q.attack) facet(p,q.side ? 12+q.reach : -12,-7,2,5);
    }
    local(q.side?3:0,y,false,() => {
      const claw = q.branch ? 3 : 5;
      poly(d,[-6,-2,-6,-6,-3,-9,2,-9,5,-7,6,-2,5,1,2,5,-2,5,-5,2]);
      poly(sm,[-4,-3,-1,-6,3,-5,5,-2,4,2,2,4,-1,4,-4,1]);
      poly(q.branch?INK:d,[-6,-2,-5,-7,-2,-8,3,-8,5,-7,6,-3,2,-5,-1,-3,-4,-2]);
      line(l,[-4,-5,-2,-7,2,-7,4,-6]); px(h,1,-8,2,1);
      if (q.back) { px(m,-4,-4,8,6); line(l,[-2,-5,-1,-3,-2,0,-1,2]); }
      else {
        eyes(0,0,q.side,e); px(sl,-1,-2,3); px(INK,-1,2,4); px(IVORY,1,2,1,2);
      }
      if (!q.branch) {
        line(l,[-5,-2,-8,-claw,-7,-claw-2]); line(l,[5,-2,8,-claw,7,-claw-2]);
      }
    });
  }

  function demon(p, q) {
    const [d,m,l,h,e] = p, [sd,sm,sl] = skin.demon;
    const y = (q.branch ? -24 : -28) + q.crouch;
    boots(p,q,q.branch?7:5);
    if (q.branch) {
      poly(d,[-14,-20,-9,-25,-4,-24,4,-24,10,-26,15,-20,16,-13,12,-9,7,-8,5,-4,-5,-4,-8,-7,-13,-8,-16,-13]);
      for (const s of [-1,1]) local(s*q.reach,0,s<0,() => {
        poly(m,[6,-23,10,-25,14,-21,15,-15,12,-11,7,-10,6,-14,7,-18]);
        poly(l,[7,-22,10,-24,13,-21,12,-19,8,-19]);
        line(h,[9,-20,10,-18,13,-17,13,-14]); px(e,10,-18-q.flex,1,2);
        poly(m,[6,-15,9,-13,12,-11,11,-7,8,-6,6,-8]); px(h,10,-8,2,1);
      });
      poly('#533e4c',[-6,-18,6,-18,9,-13,7,-8,3,-5,-3,-5,-7,-8,-9,-12]);
      poly(l,[-4,-16,1,-17,5,-14,4,-11,1,-9,-4,-11]);
      line(h,[-4,-14,-1,-12,1,-13,4,-12]); px(e,0,-12,2,2);
      if (q.back) line(m,[-5,-16,-3,-13,0,-11,3,-13,5,-16],2);
      if (q.attack) px(e,14+q.reach,-11,3,2);
    } else {
      poly(d,[-8,-21,-12,-18,-11,-11,-8,-10,-9,-5,-4,-8,3,-8,7,-5,8,-10,12,-10,13,-16,9,-21]);
      poly(m,[-7,-22,-7,-17,-5,-14,-6,-9,-1,-10,5,-9,5,-14,7,-19,5,-22]);
      poly(l,[-4,-22,-1,-19,1,-21,4,-18,4,-15,2,-12,0,-14,-2,-12,-4,-16]);
      if (!q.back) { line(h,[-2,-19,1,-17,1,-15]); px(e,0,-17,2,2); }
      else { line(d,[0,-20,-1,-16,0,-12],2); px(h,0,-14); }
      for (const s of [-1,1]) local(s*q.reach,0,s<0,() => {
        poly(d,[6,-19,10,-23,14,-22,11,-18,14,-17,13,-13,12,-10,9,-8,7,-10]);
        poly(l,[8,-19,11,-21,10,-17,13,-16,12,-12,9,-10,8,-13]);
        line(h,[8,-18,10,-19,9,-16]); px(e,10,-12,2,1);
        line(m,[9,-8,11,-7,13,-11+q.flex]);
      });
    }
    local(q.side?3:0,y,false,() => {
      const hornY = q.branch ? -7 : -12;
      for (const s of [-1,1]) local(0,0,s<0,() => {
        poly(d,[3,-3,4,-7,7,hornY+3,8,hornY,10,hornY+3,9,hornY+6,7,-2]);
        line(q.branch?h:l,[5,-6,8,hornY+2,8,hornY+1]); px(e,8,hornY+1);
      });
      poly(sd,[-6,-3,-4,-7,3,-7,6,-3,7,1,4,4,2,6,-2,5,-5,3]);
      poly(sm,[-4,-4,-1,-6,3,-5,5,-1,4,2,2,4,-2,4,-4,2]);
      if (q.back) { px(m,-3,-4,7,6); line(l,[-2,-5,-1,-2,1,-2,2,1]); }
      else { px(sl,-4,-2,8); eyes(0,0,q.side,e); px(d,-1,3,4,1); px(IVORY,2,3); }
      if (!q.branch) line(h,[-1,-6,0,-8-q.flex,2,-5,3,-4]);
    });
  }

function drake(p, q) {
    const [d,m,l,h,e] = p, x = q.side ? 8+q.reach : 0;
    const y = (q.branch ? -19 : -23) + q.crouch;
    const tail = q.side ? -14-q.stretch+Number(q.attack) : -11;
    poly(d,[tail-4,-10-q.flex,tail-2,-14,tail+1,-12,tail+5,-11,-3,-12,1,-9,-2,-5,tail+4,-7]);
    line(l,[tail-3,-10-q.flex,tail+1,-9,tail+5,-8,-4,-9]);
    for (const [i, xx] of (q.side ? [-10,-7,4,8] : [-7,-4,4,7]).entries()) {
      const lift = i % 2 ? q.a : q.b;
      poly(d,[xx-2,-10,xx+2,-9,xx+3,-4,xx+2,-2-lift,xx-3,-2-lift,xx-3,-3-lift]);
      px(h,xx-1,-3-lift,4); px(d,xx+1,-3-lift);
    }
    if (q.branch) {
      poly(d,[-13,-10,-12,-16,-6,-20,4,-21,11,-16,13,-9,9,-5,-6,-4,-11,-6]);
      poly(m,[-11,-10,-10,-15,-5,-18,3,-19,9,-15,11,-9,7,-6,-4,-5,-9,-7]);
      facet(p,q.side?-6:-8,-11,5,16,-1);
      facet(p,q.side?-2:6,-9,6,20+q.flex,1);
      if (q.back || q.side) facet(p,-1,-15,4,15,1);
      facet(p,q.side?6:9,-8,3,10-q.flex,1);
      line(h,[-10,-10,-8,-7,-5,-8,-2,-7,1,-8]); px(e,-6,-8,2,1);
    } else {
      const fold = q.flex+q.stretch;
      for (const s of [-1,1]) local(q.side&&s===1?-7:0,0,s<0,() => {
        poly(d,[4,-12,6,-21,12,-28-fold,20,-34+fold,19,-28+fold,20,-22+fold,16,-22+fold,15,-16,12,-17,9,-10]);
        poly(m,[6,-13,8,-21,13,-27-fold,18,-32+fold,17,-27+fold,18,-23+fold,15,-24+fold,14,-18,12,-19,9,-12]);
        poly(l,[9,-19,13,-26-fold,17,-29+fold,15,-24+fold,12,-20,10,-15]);
        line(h,[7,-14,10,-22,15,-29,19,-33+fold]); line(l,[10,-22,15,-24+fold,17,-23+fold]);
      });
      poly(d,[-11,-10,-9,-15,-6,-17,-2,-21,4,-21,8,-17,11,-12,10,-8,6,-5,-5,-6]);
      poly(m,[-9,-10,-7,-14,-3,-16,-1,-20,4,-20,7,-16,9,-12,7,-8,2,-6,-4,-7]);
      line(h,[-5,-12,-2,-12,1,-10,4,-11,7,-12]); px(l,0,-9,4,1);
      if (q.back) { line(e,[-2,-20,-1,-15,0,-11,-1,-8]); px(h,-1,-14,3,1); }
    }
    local(x,y,false,() => {
      const horns = q.branch ? 8 : 10;
      for (const s of [-1,1]) local(0,0,s<0,() => {
        poly(d,[3,-4,5,-8,6,-horns,8,-horns+2,7,-3]);
        line(h,[5,-4,6,-7,6,-horns]); px(e,6,-horns);
      });
      const nose = q.side ? 5 : 0;
      poly(d,[-6,-1,-5,-5,-1,-7,4,-6,6,-3,nose+7,1,nose+7,4,nose+4,6,-3,5,-6,3]);
      poly(l,[-4,-2,-3,-5,1,-5,4,-4,nose+5,0,nose+5,2,nose+1,4,-3,3]);
      if (q.back) { line(h,[-3,-4,-1,-1,2,-1,4,2]); px(e,0,-2); }
      else {
        eyes(nose-1,0,q.side,e); px(d,nose+2,2,2);
        line(h,[nose-1,3,nose+3,3,nose+5,2]); px(IVORY,nose+3,4,1,2);
        if (q.attack) { px(d,nose+1,4,5,1); px(e,nose+6,4,2,1); }
      }
    });
    if (q.attack && q.side && !q.branch) line(e,[17,y+3,20+Math.min(2,q.reach),y+2],2);
  }

  function secret(p, q) {
    const [d,m,l,h,e] = p, x = q.side ? 3 : 0, y = -18-q.hover;
    if (q.branch) {
      const span = 15+q.stretch;
      line(l,[-span,y-2,-11,y-9,-4,y-13,5,y-14,12,y-10,16,y-3,15,y+1]);
      line(h,[-span,y-1,-16,y+2,-12,y+7,-4,y+10,5,y+10,13,y+5,16,y-2]);
      line(m,[-11,y+7,-7,y+12,0,y+14,6,y+12,12,y+7]);
      poly(d,[x-8,y-1,x-6,y-10,x-2,y-14,x+3,y-13,x+7,y-7,x+9,y-1,x+8,y+4,x+4,y+8,x-2,y+9,x-7,y+5]);
      poly(m,[x-7,y-1,x-5,y-9,x-2,y-12,x+2,y-11,x+5,y-7,x+7,y,x+6,y+4,x+2,y+7,x-3,y+7,x-6,y+4]);
      poly(l,[x-4,y-5,x-2,y-11,x+1,y-11,x+3,y-6,x+4,y-3,x+1,y,x-1,y+3,x-3,y+2]);
      poly(h,[x,y-9,x+2,y-4,x+4,y,x+2,y+3,x-1,y+5,x-2,y+1]); px(e,x+1,y-2,2,3);
      if (q.back) line(l,[x-4,y-5,x-2,y-2,x-3,y+2,x,y+6]);
      else eyes(x,y,q.side,d);
      line(e,[-13,y+5,-8,y+8,-3,y+9,3,y+9,8,y+7,12,y+5]);
      spark(e,12+q.flex,y-10+q.reach); px(l,-14,y+4,2,1);
      if (q.attack) spark(e,17+q.reach,y-2);
      return;
    }
    const sweep = 2+q.flex+q.reach;
    poly(d,[-18,y-1,-17,y-9,-12,y-16,-5,y-19,4,y-18,9,y-14,5,y-14,-2,y-15,-7,y-11,-9,y-5,-6,y+2,0,y+5,5,y+4,10,y-1,13,y-3,11,y+6,14,y+9,9,y+8,4,y+12,0,y+9,-7,y+10,-14,y+6]);
    poly(l,[-16,y-5,-14,y-11,-9,y-16,-5,y-17,3,y-17,7,y-15,1,y-16,-5,y-14,-9,y-10,-11,y-4,-8,y+2,-4,y+6,3,y+8,-4,y+8,-11,y+5,-15,y+1]);
    line(h,[-16,y-5,-13,y-11,-10,y-14,-5,y-16,0,y-16]); px(e,-8,y-15,2); px(h,-15,y-6,1,3);
    poly(m,[x-9,y-7,x-4,y-12,x+3,y-13,x+8,y-10,x+11,y-4,x+10,y+2,x+6,y+6,x,y+7,x-6,y+3]);
    poly(INK,[x-6,y-5,x-2,y-10,x+3,y-11,x+7,y-8,x+9,y-3,x+7,y+2,x+5,y+4,x,y+5,x-5,y+1]);
    if (!q.back) {
      line(e,[x-4,y-1,x-2,y-3,x,y-3,x+1,y-2,x+4,y-4,x+7,y-4]); px(h,x,y-2);
      if (q.side) px(INK,x-4,y-1,4,2);
    } else { line(m,[x-5,y+1,x-2,y-2,x+1,y-2,x+5,y-5]); px(l,x-1,y-3); }
    line(l,[7,y+6,12,y+3,15,y-1,16+sweep,y-2]); px(h,16+sweep,y-3,2);
    if (q.attack) line(e,[14,y+1,18,y+1,19+q.reach,y-2],2);
  }

  const arts = { slime, goblin, wolf, elf, spirit, vampire, demon, drake, secret };
  const shadows = { slime: 12, goblin: 8, wolf: 12, elf: 7, spirit: 7, vampire: 8, demon: 11, drake: 13, secret: 8 };
  const floating = new Set(['spirit','secret']);
  const cycles = {
    idle: [[0,0,0,0,0,0],[0,0,1,0,0,0]],
    walk: [[0,2,0,0,0,0],[0,0,1,1,0,1],[2,0,0,0,0,0],[0,0,1,1,0,1]],
    run: [[0,3,2,2,0,1],[2,1,1,1,0,2],[3,0,1,2,0,0],[1,2,2,1,0,2]],
    attack: [[0,0,1,0,1,1],[0,0,0,1,4,0],[0,0,2,0,2,1]]
  };
  const poses = new Map();
  const MASK = new Uint8Array(W * H);

  function raster(kind, plan, form, dir, action, index, hit) {
    const key = kind + '/' + form + '/' + dir + '/' + action + '/' + index + '/' + Number(hit);
    const cached = poses.get(key);
    if (cached) return cached;
    const cv = document.createElement('canvas'), ctx = cv.getContext('2d');
    if (!pixels) {
      pixels = ctx.createImageData(W,H);
      words = new Uint32Array(pixels.data.buffer);
    }
    words.fill(0);
    const [a,b,flex,stretch,reach,lift] = cycles[action][index];
    const side = dir === 'right', back = dir === 'up', branch = form === 2 || form === 4;
    const attack = action === 'attack', moving = action === 'walk' || action === 'run';
    const hover = plan.floats ? flex + lift : 0;
    originX = AX; originY = AY - (moving ? lift : 0); facing = 1;
    plan.paint(plan.colors[form], {a,b,flex,stretch,reach,hover,side,back,form,branch,attack,moving,fast:action === 'run',crouch:attack ? 2-index : 0});

    const rgba = pixels.data;
    let left = W, right = 0, top = H, bottom = 0;
    for (let i = 0; i < MASK.length; i++) MASK[i] = rgba[i*4+3] > 0 ? 1 : 0;
    for (let y = 1; y < H-1; y++) for (let x = 1; x < W-1; x++) {
      const j = y*W+x, i = j*4;
      if (MASK[j]) {
        if (hit) {
          rgba[i] = (rgba[i]+255)>>1; rgba[i+1] = (rgba[i+1]+183)>>1; rgba[i+2] = (rgba[i+2]+184)>>1;
        }
      } else if (MASK[j-1] || MASK[j+1] || MASK[j-W] || MASK[j+W]) {
        rgba[i] = 34; rgba[i+1] = 30; rgba[i+2] = 50; rgba[i+3] = 255;
      } else continue;
      left = Math.min(x,left); right = Math.max(x,right); top = Math.min(y,top); bottom = Math.max(y,bottom);
    }
    cv.width = right-left+1; cv.height = bottom-top+1;
    ctx.putImageData(pixels,-left,-top,left,top,cv.width,cv.height);
    const frame = { cv, x:left-AX, y:top-AY };
    // Cache ritagliata, con un limite anche quando il giocatore cambia stirpe più volte.
    if (poses.size >= 384) poses.delete(poses.keys().next().value);
    poses.set(key,frame);
    return frame;
  }

  function shadow(c,x,y,r) {
    c.fillStyle = 'rgba(20,18,35,.27)';
    c.fillRect(x-r+2,y-2,2*r-3,3);
    c.fillRect(x-r,y-1,2*r+1,1);
  }
  const matter = {
    slime:['water','quartz'], goblin:['dust','leaf'], wolf:['ice','ice'], elf:['star','leaf'],
    spirit:['ember','star'], vampire:['quartz','shade'], demon:['ember','ember'],
    drake:['ember','quartz'], secret:['shade','star']
  };
  const plans = new Map(Object.entries(arts).map(([kind, paint]) => {
    const [assault, guard] = palettes[kind], [fire, ward] = matter[kind];
    return [kind, {paint, firstForm:3, colors:[assault,assault,guard,assault,guard],
      elements:[fire,fire,ward,fire,ward], radius:shadows[kind], floats:floating.has(kind),
      portraitTrim:kind === 'slime' || floating.has(kind) ? 0 : 5}];
  }));
  function extendSpecies(build, { preserveCompanions = false } = {}) {
    const additions = build({px,line,poly,oval,local,spark,facet,eyes,ink:INK,ivory:IVORY});
    for (const [kind, plan] of Object.entries(additions)) {
      if (plans.has(kind)) throw new Error('Sprite già registrato: ' + kind);
      plans.set(kind,{firstForm:0,...plan,residentsUseBase:true,companionUsesBase:preserveCompanions});
    }
  }

  function particle(c, element, x, y, sign, soft, light) {
    c.fillStyle = soft;
    switch (element) {
      case 'water': c.fillRect(x,y,3,1); c.fillRect(x+sign,y-1,2,1); break;
      case 'leaf': c.fillRect(x-sign,y-1,3,2); c.fillRect(x-sign*2,y+1,2,1); break;
      case 'quartz': c.fillRect(x,y-1,1,3); c.fillRect(x-1,y,3,1); break;
      case 'ice': c.fillRect(x-1,y,3,1); c.fillRect(x+sign,y-1,1,1); break;
      case 'ember': c.fillRect(x,y-2,1,3); c.fillRect(x-sign,y,2,1); break;
      case 'shade': c.fillRect(x-sign,y,4,1); c.fillRect(x,y-1,2,1); break;
      case 'star': c.fillRect(x-1,y,3,1); c.fillRect(x,y-1,1,3); break;
      default: c.fillRect(x,y,2,2);
    }
    c.fillStyle = light; c.fillRect(x,y,1,1);
  }
  function motes(c,plan,form,x,y,dir,action,index) {
    const [,,,soft,light] = plan.colors[form];
    const back = dir === 'up', left = dir === 'left', side = dir === 'right' || left;
    const sign = left ? -1 : 1, radius = plan.radius;
    const element = plan.elements[form];
    c.save();
    c.globalAlpha *= .72;
    if (action === 'run') {
      const sx = side ? -sign*(radius+index) : (index%2 ? -1 : 1)*(radius-1);
      const sy = y-(back ? 0 : 3);
      particle(c,element,x+sx,sy-1,sign,soft,light);
      c.fillStyle = soft; c.fillRect(x+sx-sign*3,sy+1,2,1);
    } else if (action === 'attack') {
      const dx = side ? sign*(radius+5) : 6;
      const dy = y-(back ? 31 : 12);
      particle(c,element,x+dx,dy,sign,soft,light);
    } else {
      const dx = side ? -sign*radius : -radius;
      const dy = y-(plan.floats ? 29 : 17);
      c.fillStyle = soft; c.fillRect(x+dx,dy,1,1);
      c.fillStyle = light; c.fillRect(x+dx+2,dy-3,1,1);
    }
    c.restore();
  }
  const hasArt = (plan, form) => plan && Number.isInteger(form) && form >= plan.firstForm && form <= 4;
  function drawForm(c,kind,plan,x,y,opts,form) {
    if (!hasArt(plan,form)) {
      base.draw(c,kind,x,y,opts);
      return;
    }
    const fast = opts.moving && opts.fast, t = opts.t || 0, dir = opts.dir || 'down';
    const calm = window.CombatFX?.calm() ?? false;
    const action = opts.attack ? 'attack' : fast ? 'run' : opts.moving ? 'walk' : 'idle';
    const time = opts.attackTime ?? .18;
    const index = action === 'attack' ? time > .14 ? 0 : time > .055 ? 1 : 2 :
      action === 'run' ? Math.floor(t*14)%4 : action === 'walk' ? Math.floor(t*9)%4 : calm ? 0 : Math.floor(t*2)%2;
    const f = raster(kind,plan,form,dir === 'left' ? 'right' : dir,action,index,!!opts.hit);
    x = Math.round(x); y = Math.round(y);
    c.save();
    c.imageSmoothingEnabled = false;
    shadow(c,x,y,plan.radius);
    if (dir === 'left') {
      c.translate(x,y); c.scale(-1,1);
      c.drawImage(f.cv,f.x,f.y);
    } else c.drawImage(f.cv,x+f.x,y+f.y);
    c.restore();
    if (!calm && (action === 'run' || (index === 1 && action !== 'walk'))) motes(c,plan,form,x,y,dir,action,index);
  }

  function planFor(kind, opts) {
    const plan = plans.get(kind);
    if ((opts.resident && plan?.residentsUseBase) || (opts.companion && plan?.companionUsesBase)) return;
    return plan;
  }

  function draw(c,kind,x,y,opts={}) {
    const morph = opts.morph, form = Number(opts.evolution) || 0;
    const plan = planFor(kind,opts);
    if (!morph || !plan) {
      drawForm(c,kind,plan,x,y,opts,form);
      return;
    }
    const previous = { ...opts, evolution:morph.from };
    if (morph.time < .15) {
      drawForm(c,kind,plan,x,y,previous,morph.from);
      return;
    }
    // La nuova sagoma affiora dal suolo. La posa resta ancorata alla posizione effettiva.
    const lineY = Math.round(y - 44*Math.min(1,(morph.time-.15)/.53));
    const x0 = Math.round(x)-27;
    c.save(); c.beginPath(); c.rect(x0,Math.round(y)-46,54,lineY-Math.round(y)+46); c.clip();
    drawForm(c,kind,plan,x,y,previous,morph.from);
    c.restore();
    c.save(); c.beginPath(); c.rect(x0,lineY,54,Math.round(y)-lineY+4); c.clip();
    drawForm(c,kind,plan,x,y,opts,form);
    c.restore();
    const [, , tint, glow] = plan.colors[form];
    const r = plan.radius+2;
    c.save();
    c.globalAlpha *= .72;
    c.fillStyle = tint; c.fillRect(Math.round(x)-r,lineY,2*r+1,1);
    c.fillStyle = glow; c.fillRect(Math.round(x)-r+2,lineY-1,3,1); c.fillRect(Math.round(x)+r-4,lineY-1,3,1);
    c.restore();
  }

  const portraits = new Map();
  function portrait(c,kind,x,y,size,opts={}) {
    const form = Number(opts.evolution) || 0;
    const plan = planFor(kind,opts);
    if (!hasArt(plan,form)) return base.portrait(c,kind,x,y,size,opts);
    const key = kind+'/'+form;
    let card = portraits.get(key);
    if (!card) {
      const f = raster(kind,plan,form,'down','idle',0,false);
      const [d,m,l,h,e] = plan.colors[form];
      card = document.createElement('canvas');
      card.width = card.height = 40;
      const ctx = card.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      const stripe = (color,a,b,w,h) => { ctx.fillStyle = color; ctx.fillRect(a,b,w,h); };
      stripe(INK,3,1,34,38); stripe(INK,1,3,38,34);
      stripe(d,3,3,34,34); stripe(m,4,4,32,11);
      stripe(d,6,6,28,8); stripe(l,5,5,7,1); stripe(l,28,5,7,1);
      stripe(m,4,27,32,9); stripe(d,4,30,32,5);
      for (const s of [5,34]) {
        stripe(l,s,9,1,2); stripe(m,s,29,1,4); stripe(h,s,29,1,1);
      }
      stripe(h,19,3,3,1); stripe(e,20,2,1,3);
      const displayW = Math.min(f.cv.width,35), sourceX = Math.max(0,Math.round((f.cv.width-displayW)/2));
      const trim = plan.portraitTrim;
      const displayH = Math.min(f.cv.height-trim,31);
      ctx.drawImage(f.cv,sourceX,0,displayW,displayH,Math.round((40-displayW)/2),Math.round((40-displayH)/2)+1,displayW,displayH);
      stripe(l,17,37,7,1);
      portraits.set(key,card);
    }
    c.save();
    c.imageSmoothingEnabled = false;
    c.drawImage(card,Math.round(x),Math.round(y),size,size);
    c.restore();
  }

  window.ActorArt = { ...base,draw,portrait,extendSpecies };
})();
