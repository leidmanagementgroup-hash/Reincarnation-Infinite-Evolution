/* Piani a pixel per il catalogo residuo della Fase 3. Coordinate relative al suolo. */
(() => {
  'use strict';
  window.ActorArt.extendSpecies(({px,line,poly,oval,local,spark,eyes,ink,ivory}) => {
    const sides = [-1,1];

    function terrapin(p,q) {
      const [d,m,l,h,e] = p, f = q.form;
      const r = [10,12,13,15,15][f];
      const dome = [-14,-17,-14,-21,-24][f]+q.crouch;
      const hx = q.side ? r-2+Math.min(3,q.reach) : 0;
      const swim = q.branch && f>0;
      for (const s of sides) local(0,0,s<0,() => {
        for (const [i,a] of [r-4,5].entries()) {
          const tuck = (i ? q.b : q.a), y = -2-tuck;
          poly(d,[a-2,-9,a+2,-8,a+4,y-2,a+(swim?6:3),y,a-2,y]);
          line(h,[a,y-1,a+(swim?4:2),y-1]);
        }
      });
      line(d,[-r+2,-5,-r-3,-3-q.flex,-r-4,-4-q.flex],2);
      poly(d,[-r,-7,-r+2,dome+6,-r+6,dome+1,-1,dome,r-6,dome+1,r-2,dome+6,r,-9,r-2,-4,-r+3,-4]);
      poly(m,[-r+2,-7,-r+3,dome+7,-r+7,dome+2,-1,dome+1,r-7,dome+2,r-3,dome+7,r-2,-8,r-4,-6,-r+4,-6]);
      if (f === 4) {
        poly(l,[-r+2,-12,-r+2,-18,-7,-21,-3,-19,1,-24,6,-22,9,-18,r-2,-17,r-3,-9,6,-9,1,-12,-6,-10]);
        line(h,[-r+4,-17,-7,-19,-2,-17,1,-22,6,-20]); line(d,[-7,-18,-6,-13,-8,-11]);
        px(e,5,-20,2,1); px(h,-r+4,-12,3,1);
      } else if (swim) {
        poly(l,[-r+3,-9,-r+5,dome+3,-1,dome+1,r-5,dome+3,r-3,-9,7,-7,-7,-7]);
        line(h,[-r+4,-10,-8,-12,-4,-11,0,-13,4,-11,8,-12,r-4,-10]);
        for (const s of sides) local(0,0,s<0,() => { px(e,r-4,-8,2); px(l,r-6,-6,2); });
      } else {
        for (const s of sides) local(0,0,s<0,() => {
          poly(l,[1,dome+2,r-6,dome+3,r-3,dome+8,r-5,-7,5,-8,1,-12]);
          line(h,[2,dome+3,r-6,dome+4,r-4,dome+8]); line(d,[5,-8,6,-11,r-6,-12]);
          if (f === 3) {
            poly(h,[r-7,dome+2,r-6,dome-4,r-4,dome-2,r-3,dome+5]); px(e,r-5,dome-2);
          }
        });
        line(d,[-2,dome+2,0,dome+4,0,-10,-2,-7]); px(e,-3,dome+4,2);
      }
      if (!q.back) local(hx,-6+q.crouch,false,() => {
        const neck = q.side ? 4 : 0;
        poly(d,[-5,2,-5,-3,-2,-5,3+neck,-5,5+neck,-2,5+neck,1,3+neck,4,-3,4]);
        poly(l,[-4,1,-4,-2,-2,-4,3+neck,-4,4+neck,-2,4+neck,1,2+neck,3,-3,3]);
        eyes(neck,-2,q.side,e); px(d,neck+1,2,3,1);
      });
      else px(h,-2,-5-q.flex,4,1);
      if (q.attack && !swim) line(e,[hx+2,-8,hx+5,-9,hx+6,-7]);
    }

    function scarabkin(p,q) {
      const [d,m,l,h,e] = p, f = q.form, adult = f>=3;
      const y = -9+q.crouch, reach = q.side ? 7+q.reach : 0;
      const r = [8,10,10,13,11][f], hinge = f===3 ? 4+q.flex : f===1 ? q.flex+1 : q.flex;
      for (const s of sides) local(0,y,s<0,() => {
        for (let i=0;i<3;i++) {
          const x=5+i*2, v=i*4-4, lift=i%2 ? q.a : q.b;
          line(d,[x-3,v,x+3,v+1,x+5,v+5-lift-q.crouch],2);
          line(h,[x+2,v+1,x+5,v+5-lift-q.crouch]);
        }
      });
      oval(d,-2,y-2,r,9); oval(m,-2,y-4,r-2,7);
      for (const s of sides) local(q.side && s===1 ? -4 : 0,y,s<0,() => {
        const twist = q.branch ? 1 : hinge;
        poly(d,[1,-10,5,-11-twist,r,-8-twist,r+3,-3,r+1,3,5,5,0,3]);
        poly(l,[2,-9,5,-10-twist,r-1,-8-twist,r+1,-3,r,1,5,4,2,2]);
        poly(m,[3,-6,r-3,-7-twist,r,-4,r-1,1,6,3,3,2]);
        line(h,[3,-9,5,-10-twist,r-2,-8-twist]); line(h,[r-1,-4,r-2,0,5,3]);
        if (f===3) {
          poly(h,[r-5,-6,r+2,-11-twist,r+5,-12-twist,r+3,-7,r,0]); px(e,r+2,-10-twist,2);
        }
        if (f===4) {
          poly(m,[r-3,-9,r,-10,r+2,-7,r+2,-1,r-1,0,r-4,-4]);
          line(e,[r-2,-8,r,-7,r-2,-5,r,-4]); px(h,r,-2);
        }
      });
      line(h,[0,y-9,0,y-5,1,y-1,1,y+2]);
      if (f===2) {
        oval(d,-2,y-13-q.flex,5,5); oval(h,-2,y-14-q.flex,4,3);
        px(e,-4,y-16-q.flex,3); line(m,[-6,y-12-q.flex,-2,y-11-q.flex,2,y-12-q.flex]);
      }
      if (!q.back) local(reach,y+2,false,() => {
        oval(d,0,0,7,5); oval(m,0,-1,6,4); px(l,-4,-2,7,1);
        eyes(0,0,q.side,e);
        if (!q.branch) {
          const tips = f===3 ? 7 : f===1 ? 5 : 3;
          line(h,[1,0,4,1,4+tips+Math.min(2,q.reach),-4],2);
          if (!q.side || adult) line(l,[-4,0,-5,1,-5-tips,-4],2);
          px(e,4+tips+Math.min(2,q.reach),-4);
        } else {
          const ball = q.side ? 7 : 1, dy = -3-q.flex;
          oval(d,ball,dy,adult?4:3,adult?4:3); oval(h,ball,dy,adult?3:2,adult?3:2); px(e,ball-1,dy-2,2);
        }
      });
      else line(l,[-3,y+1,0,y+3,3,y+1]);
    }

    return {
      terrapin:{paint:terrapin,radius:12,floats:false,portraitTrim:1,elements:['water','water','water','ice','leaf'],colors:[
        ['#293e3e','#476b58','#78a46f','#bbcc87','#f7e9b0'],['#284354','#386a7b','#5b9b9d','#9adbd1','#eaefbf'],
        ['#3a4441','#5c6860','#8a9980','#c5bf8d','#f2e4b1'],['#24414e','#39768b','#77bcc9','#bce6df','#f4f5c8'],
        ['#374b46','#586b62','#8b9e85','#bdd39b','#efe7b2']
      ]},
      scarabkin:{paint:scarabkin,radius:11,floats:false,portraitTrim:1,elements:['dust','dust','ember','dust','quartz'],colors:[
        ['#413444','#785345','#ad8153','#e5bd71','#ffe7a5'],['#4a3640','#885d43','#c39759','#eec984','#fff0b1'],
        ['#483447','#896053','#bb8263','#efb879','#ffedab'],['#47333f','#865044','#c4844d','#f0bb63','#fff1ac'],
        ['#403d4b','#745f57','#9e8b69','#d5c392','#ffebbb']
      ]}
    };
  });
})();
