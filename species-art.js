/* Piani corporei della Fase 3. Coordinate intere relative al punto d'appoggio. */
(() => {
  'use strict';
  window.ActorArt.extendSpecies(({px,line,poly,oval,local,spark,facet,eyes,ink,ivory}) => {
    function raven(p,q) {
      const [d,m,l,h,e] = p, f = q.form, adult = f >= 3;
      const x = q.side ? 5 + q.reach : 0, y = -17 - q.hover, reach = [8,12,11,19,16][f];
      // Timone a ventaglio nel ramo custode, coda dritta e penne taglienti in assalto.
      const tailX = q.side ? -11 : 0, fan = q.branch ? 6 : 3;
      poly(d,[tailX-fan,y+8,tailX-fan-1,y+12,tailX-3,y+17,tailX,y+15,tailX+4,y+17,tailX+fan+1,y+10,tailX+4,y+7]);
      line(l,[tailX-fan,y+11,tailX-3,y+15]); line(h,[tailX+fan,y+10,tailX+3,y+14]);
      for (const s of (q.side ? [-1] : [-1,1])) local(0,y,s<0,() => {
        const tip = -8 - q.flex*2 - (q.attack ? q.reach : 0);
        if (q.branch) {
          poly(d,[3,-5,7,-10,reach-3,tip-3,reach,tip-1,reach,tip+5,reach-3,tip+8,reach-3,tip+11,6,9,3,4]);
          poly(m,[5,-4,9,-8,reach-3,tip-1,reach-1,tip,reach-1,tip+4,reach-4,tip+8,6,7]);
          line(l,[6,-4,reach-4,tip+1,reach-2,tip+3]); line(h,[7,1,reach-4,tip+4,reach-5,tip+8],2);
          if (adult) line(e,[reach-4,tip+7,reach-6,tip+11,8,8]);
        } else {
          poly(d,[3,-4,reach-3,tip-2,reach,tip-4,reach-2,tip+3,reach+2,tip+2,reach-4,tip+7,reach-1,tip+8,reach-6,tip+12,6,6,1,3]);
          poly(m,[4,-3,reach-3,tip-1,reach-1,tip-2,reach-5,tip+7,7,5]);
          line(l,[6,-3,reach-4,tip,reach-2,tip-2]); line(h,[reach-1,tip,reach-5,tip+6,reach-2,tip+4]);
          if (adult) line(e,[reach-3,tip+6,reach-7,tip+10]);
        }
      });
      poly(d,[-6,y-3,-4,y-7,4,y-7,7,y-2,7,y+4,3,y+9,-3,y+9,-7,y+5]);
      oval(m,-1,y+2,5,6); line(l,[-5,y+1,-3,y+5,0,y+6,3,y+4]);
      if (q.back) {
        line(h,[-3,y+1,-1,y+4,1,y+4,3,y+1]);
      } else {
        px(h,-3,y+8,2,1); px(h,1,y+8,2,1);
        if (q.branch) {
          oval(d,0,y+1,3,3); spark(h,0,y+1); px(e,0,y);
        }
      }
      local(x,y-7+q.crouch,false,() => {
        poly(d,[-5,0,-4,-4,0,-6,4,-5,5,-2,7,q.side?0:1,5,4,-3,4,-5,2]);
        poly(m,[-4,0,-3,-4,0,-5,3,-4,4,-1,3,2,-2,3]);
        if (!q.back) {
          const bill = q.side ? 8 + (f === 1 || f === 3 ? 2 : 0) : 3;
          poly(h,[0,1,q.side?4:1,-1,bill,1,bill-1,3,q.side?2:-2,4]);
          px(e,bill-2,1,2);
          eyes(0,-2,q.side,e);
        } else line(l,[-3,-3,1,-4,3,-3]);
        if (adult) px(h,-3,-5,4,1);
      });
    }

    function harpy(p,q) {
      const [d,m,l,h,e] = p, f = q.form, y = -19 - q.hover;
      const storm = f === 1 || f === 3, adult = f >= 3, long = [10,13,12,19,17][f];
      const skin = q.branch ? '#e1b8a5' : '#df9d8b';
      // Le ali partono dalle spalle della figura e lasciano libere le zampe prensili.
      for (const s of (q.side ? [-1,1] : [1,-1])) local(q.side&&s===1?-5:0,y,s<0,() => {
        const n = q.side&&s===1 ? long-5 : long;
        const tip = (q.branch ? -11 : -5) - q.flex - (q.attack ? q.reach : 0);
        const featherEnd = storm ? 8 : q.branch ? 12 : 10;
        poly(d,[4,-4,8,-9,n,tip,n+2,tip+2,n-1,tip+6,n+1,tip+8,n-4,tip+10,n-3,featherEnd,7,9,4,5]);
        poly(m,[5,-3,8,-7,n-1,tip+1,n,tip+2,n-3,tip+6,n-2,tip+8,n-5,tip+10,n-5,featherEnd-2,7,7]);
        line(l,[6,-3,9,-6,n,tip+1]); line(h,[8,-4,n-4,tip+4,n-2,tip+3]);
        line(l,[8,0,11,featherEnd-1]);
        if (storm) {
          line(h,[n-2,tip+5,n-6,tip+7,n-6,tip+10,n-9,tip+11]); px(e,n-6,tip+8);
        }
        if (q.branch) line(h,[n-4,tip+8,n-6,featherEnd-1,n-8,8]);
      });
      const lean = q.side ? 2 : 0;
      for (const s of [-1,1]) {
        const a = s === 1 ? q.a : q.b, x = lean+s*3;
        line(d,[x,y+8,x+s,y+13-a,x,y+17-a],2);
        line(h,[x,y+15-a,x+s,y+17-a,x+s*3,y+17-a]);
      }
      poly(d,[-4,y-5,4,y-5,6,y+3,5,y+8,8,y+13,5,y+11,3,y+14,0,y+11,-3,y+14,-6,y+11,-7,y+12,-5,y+6,-6,y+1]);
      poly(m,[-3,y-4,4,y-4,4,y+4,3,y+7,5,y+10,1,y+9,-1,y+11,-4,y+9,-3,y+5,-5,y+2]);
      line(l,[-3,y+2,1,y+5,3,y+4]); line(h,[-3,y+7,-1,y+9,1,y+7,3,y+8]);
      local(lean + (q.side?q.reach:0),y-8+q.crouch,false,() => {
        poly(d,[-6,-2,-5,-6,-2,-8,3,-7,5,-5,6,0,4,4,1,5,-3,4,-5,2]);
        poly('#604b61',[-5,-2,-4,-5,-1,-7,3,-6,4,-3,1,-3,-3,-1,-4,3]);
        if (q.back) { line(l,[-4,-4,-1,-6,2,-5,3,-2,2,2]); }
        else {
          poly(skin,[-3,-1,1,-3,4,-2,5,0,2,4,-1,4,-3,2]); eyes(0,0,q.side,ivory); px(d,1,3,2,1);
        }
        if (storm) {
          line(l,[-4,-4,-3,-8,-1,-8,1,-11,2,-8,4,-7]); px(e,1,-10);
        } else if (q.branch) {
          line(h,[-7,-1,-8,-5,-6,-7,-4,-8]); line(h,[5,-7,7,-5,7,-2]);
          if (adult) { px(e,-6,-9,2); px(e,5,-8,2); }
        }
      });
    }

    function phoenix(p,q) {
      const [d,m,l,h,e] = p, f = q.form, solar = f === 1 || f === 3;
      const y = -18-q.hover, x = q.side ? 6+q.reach : 0;
      const tail = q.side ? -11-q.stretch : 0, tiers = f >= 3 ? 3 : f ? 2 : 1;
      for (let i = -tiers; i <= tiers; i++) {
        const root = tail + i*2, tip = root + (q.side ? -5 : i*2), end = y+18-Math.abs(i)*2+q.flex;
        poly(d,[root-2,y+5,root+3,y+4,tip+2,end-2,tip,end,tip-2,end-3]);
        line(i%2 ? h : l,[root,y+6,tip+1,end-4,tip,end-1],2);
        px(e,tip,end-3);
      }
      const span = [10,15,13,20,16][f];
      for (const s of [-1,1]) local(q.side&&s===1?-7:0,y,s<0,() => {
        const top = -8-q.flex-(solar && q.attack ? q.reach : 0);
        if (solar) {
          poly(d,[4,-4,span-4,top,span,top-5,span-1,top+2,span+2,top,span-2,top+8,span,top+8,span-5,top+12,9,7,4,4]);
          poly(m,[5,-3,span-4,top+1,span-1,top-3,span-3,top+5,span,top+2,span-5,top+10,9,5]);
          line(l,[6,-3,span-6,top+1,span-2,top-2],2);
          line(h,[span-2,top+1,span-5,top+6,span-2,top+5]); px(e,span-1,top-3);
        } else {
          poly(d,[3,-3,7,-8,span-3,top-2,span,top,span+1,top+4,span-2,top+8,span-5,top+11,8,9,4,5]);
          poly(m,[5,-3,8,-6,span-3,top,span-1,top+1,span,top+4,span-4,top+9,8,7,6,5]);
          line(l,[7,-3,span-5,top+1,span-2,top+2],2);
          line(h,[span-2,top+5,span-6,top+8,8,4],2);
          if (f === 4) line(e,[span-6,top+11,span-8,8,8,9]);
        }
      });
      poly(d,[-5,y-6,4,y-7,6,y-1,6,y+5,3,y+9,-3,y+8,-6,y+3]);
      poly(l,[-3,y-5,3,y-5,4,y-1,4,y+4,1,y+7,-2,y+6,-4,y+2]);
      line(h,[-2,y,0,y+2,1,y+4,2,y+4]);
      if (q.back) line(m,[-2,y-6,-2,y,0,y+4,1,y+6],2);
      local(x,y-6+q.crouch,false,() => {
        const crown = f >= 3 ? 12 : f ? 8 : 6;
        poly(d,[-4,4,-4,-2,-3,-6,-2,-crown,1,-7,4,-crown+3,5,-6,5,-3,6,2,3,5]);
        poly(l,[-3,3,-3,-2,-2,-6,-2,-crown+2,1,-6,4,-crown+4,4,-3,4,1,2,4]);
        if (!q.back) {
          poly(h,[1,0,q.side?7:3,-1,q.side?8:4,1,q.side?5:2,2,2,3]); eyes(0,-2,q.side,e);
          if (solar && q.attack) spark(e,q.side ? 10 : 5,2);
        }
        line(h,[-1,-crown+2,1,-6,3,-4]); px(e,-2,-crown+1);
      });
    }

    return {
      raven:{paint:raven,radius:8,floats:true,portraitTrim:3,elements:['shade','quartz','star','quartz','star'],colors:[
        ['#282b3d','#4b5166','#768080','#b4926d','#f9dd9a'],['#342d45','#65526a','#a28273','#cba36d','#fff0b0'],
        ['#233749','#425f70','#829888','#c4b17f','#ffedb7'],['#332a40','#674957','#a77157','#de9b55','#ffe3a1'],
        ['#223945','#426677','#8bada4','#d7bf83','#fff0b3']
      ]},
      harpy:{paint:harpy,radius:9,floats:true,portraitTrim:3,elements:['dust','ice','star','ice','star'],colors:[
        ['#383549','#735978','#a283ab','#d8b6c3','#ffe1b8'],['#303751','#566984','#8fbbce','#c6ebea','#eff9e7'],
        ['#47384e','#866383','#b38fa1','#e0bca5','#fff2c8'],['#30304c','#535580','#6593b8','#a0d6ea','#e8f5ff'],
        ['#394054','#666c92','#9ba4bf','#d6d8d9','#fff0bb']
      ]},
      phoenix:{paint:phoenix,radius:9,floats:true,portraitTrim:0,elements:['ember','ember','star','ember','star'],colors:[
        ['#582e40','#a75048','#de9055','#f8bd67','#ffe6ab'],['#632e3f','#ae453d','#ef824e','#ffc364','#fff2b4'],
        ['#53364b','#9c5d73','#e5a493','#f2c493','#fff0c7'],['#63303e','#af4a3c','#ed814a','#ffd36d','#fff4b7'],
        ['#533751','#a46679','#dda299','#f5d1ab','#fff5ce']
      ]}
    };
  });
})();
