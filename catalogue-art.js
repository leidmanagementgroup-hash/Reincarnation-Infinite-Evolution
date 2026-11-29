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

    function spider(p,q) {
      const [d,m,l,h,e] = p, f=q.form, span=[0,14,13,20,18][f], adult=f>=3;
      const x=q.side ? 5+q.reach : 0, y=-10+q.crouch;
      for (const s of sides) local(q.side&&s===1 ? -4 : 0,y,s<0,() => {
        for (let i=0;i<4;i++) {
          const tip=span-(i===0 || i===3 ? 2 : 0), bend=-9+i*3;
          const lift=i%2 ? q.a : q.b, reach=i===3 ? Math.min(2,q.reach) : 0;
          line(d,[3,bend+2,8,bend-4,tip-4,bend-5,tip+reach,bend+4-lift],2);
          line(i%2?h:l,[8,bend-4,tip-4,bend-5,tip+reach,bend+4-lift]);
          if (q.branch && adult) px(e,tip+reach-1,bend+3-lift);
        }
      });
      const abdomen=q.side ? -7 : 0, high=q.branch ? -15 : -12;
      if (q.branch) {
        oval(d,abdomen,y-5,adult?11:8,adult?12:9); oval(m,abdomen,y-6,adult?9:7,adult?10:8);
        line(h,[abdomen-6,y-4,abdomen-4,y-12,abdomen+2,y-high-23,abdomen+6,y-9,abdomen+4,y+1]);
        line(l,[abdomen-6,y-9,abdomen,y-9,abdomen+5,y-6]); px(e,abdomen,y-12,2);
        if (adult) { oval(l,abdomen-6,y-5,3,4); px(h,abdomen-7,y-7,2); }
      } else {
        poly(d,[abdomen-9,y,abdomen-8,y+high+4,abdomen-4,y+high,abdomen+4,y+high,abdomen+9,y+high+6,abdomen+9,y-2,abdomen+4,y+3,abdomen-6,y+3]);
        poly(m,[abdomen-7,y,abdomen-6,y+high+4,abdomen-3,y+high+1,abdomen+3,y+high+1,abdomen+7,y-6,abdomen+6,y,abdomen+2,y+2,abdomen-5,y+1]);
        line(h,[abdomen-7,y-3,abdomen-4,y-8,abdomen-2,y-6,abdomen+2,y-10,abdomen+6,y-5]);
        if (adult) line(l,[abdomen-5,y-5,abdomen-4,y-15,abdomen-6,y-17]);
      }
      local(x,y+3,false,() => {
        oval(d,0,0,6,4); oval(l,0,-1,5,3);
        if (!q.back) {
          eyes(0,-2,q.side,e); px(h,-1,-1,2);
          line(d,[-4,0,-5,3,-2,4]); line(d,[4,0,5+q.reach,3,2+q.reach,4]); px(e,2+q.reach,4);
        } else line(m,[-3,-1,0,1,3,-1]);
      });
    }

    function mantis(p,q) {
      const [d,m,l,h,e] = p, f=q.form, adult=f>=3;
      const x=q.side ? 4+q.reach : 0, head=(q.branch ? -26 : -29)+q.crouch;
      const wing=q.branch ? (adult?12:9) : 5, y=-12;
      for (const s of sides) local(0,0,s<0,() => {
        const lift=s===1 ? q.a : q.b;
        line(d,[2,-11,7,-9,10,-4-lift],2); line(h,[7,-8,10,-4-lift]);
        line(m,[3,-7,6,-5,8,-1-lift],2); px(h,8,-1-lift,2);
        poly(d,[1,-18,wing-1,-20,wing+2,-15,wing,-8,3,-5]);
        poly(l,[2,-17,wing-1,-19,wing+1,-15,wing-1,-9,4,-7]);
        line(q.branch?h:m,[4,-17,wing-1,-14,wing-2,-10]);
      });
      poly(d,[-4,y+5,-4,y-9,-2,head+5,3,head+5,5,y-8,4,y+5,1,-2,-2,-3]);
      line(l,[-2,head+6,-1,y-7,-1,y+3,1,-4],2);
      for (const s of sides) local(q.side&&s===1 ? -4 : 0,0,s<0,() => {
        const reach=Math.min(19,[0,11,7,16,9][f]+q.reach), bend=(q.branch ? -15 : -20)+q.flex;
        line(d,[3,-18,reach-5,-14,reach-2,bend],2);
        poly(d,[reach-3,bend+3,reach-2,bend-4,reach+1,bend-9,reach+3,bend-7,reach+1,bend-3,reach+3,bend,reach+1,bend+4]);
        line(h,[reach-1,bend+2,reach,bend-4,reach+1,bend-7]); px(e,reach+2,bend-7);
      });
      local(x,head,false,() => {
        poly(d,[-6,-2,-4,-5,3,-5,6,-1,2,5,-2,5]);
        poly(l,[-4,-2,-3,-4,3,-4,4,-1,1,4,-1,4]);
        if (!q.back) eyes(0,-1,q.side,e); else line(m,[-3,-2,0,1,3,-2]);
        line(h,[-2,-4,-4,-7-q.flex,-6,-10]); line(h,[2,-4,4,-7,6,-10+q.flex]);
        if (q.branch && adult) {px(e,-7,-10,2);px(e,5,-10,2);}
      });
    }

    function fungus(p,q) {
      const [d,m,l,h,e]=p, f=q.form, adult=f>=3;
      const w=[0,11,9,17,13][f], x=q.side?3+q.reach:0, cap=[0,-21,-18,-25,-22][f]+q.crouch, lean=Math.min(5,x+q.flex);
      for (const s of sides) {
        const lift=s===1?q.a:q.b, root=s*(q.branch?7:4);
        line(d,[s*2,-11,root,-6,root+s,-2-lift],3);
        px(h,root,-2-lift,3,1);
        if (q.branch) { line(l,[root,-8,root+s*3,-6,root+s*4,-3-lift]); px(e,root+s*4,-3-lift); }
      }
      poly(d,[-7,-4,-6,-10,x-6,cap+5,x+6,cap+5,7,-9,7,-5,3,-2,-4,-2]);
      poly(l,[-5,-6,-4,-10,x-4,cap+6,x+4,cap+6,5,-9,4,-5,-3,-4]);
      line(m,[x-4,cap+8,x-3,-13,0,-7]); px(h,2,-7,2);
      if (!q.back) { eyes(x,-12+q.crouch,q.side,e); px(d,x,-8+q.crouch,2); }
      function shelf(at,y,r) {
        poly(d,[at-r,y+5,at-r+2,y,at-3,y-5,at+3,y-5,at+r-3,y-1,at+r,y+4,at+r-2,y+7,at-r+3,y+7]);
        poly(m,[at-r+2,y+4,at-r+4,y,at-3,y-4,at+3,y-4,at+r-4,y,at+r-2,y+4,at+r-4,y+6,at-r+4,y+6]);
        line(l,[at-r+3,y+3,at-3,y-3,at+3,y-3,at+r-5,y+1]);
        for (let k=-r+4;k<r-3;k+=4) { px(h,at+k,y+1,2); px(l,at+k,y+5,1,2); }
      }
      if (q.branch && adult) {
        shelf(-11,cap+4,6); shelf(10,cap-3-q.flex,7); line(d,[6,-10,9,cap+1],3);
      }
      shelf(lean,cap,w);
      if (!q.branch && (adult || q.attack)) {
        px(e,lean-w-1,cap+3+q.flex,1,2); spark(e,lean+w,cap+9-q.flex);
      } else if (q.branch) line(h,[-5,-5,0,-3,5,-5]);
    }

    function mimic(p,q) {
      const [d,m,l,h,e]=p, f=q.form, adult=f>=3, iron=!q.branch;
      const w=[0,10,12,15,13][f], x=q.side?4:0, lean=q.side?2:0;
      const jaw=-13-(q.attack?2+q.reach:q.flex), top=jaw-(adult?12:q.branch?9:7);
      for (const s of sides) {
        const lift=s===1?q.a:q.b, a=s*(w-4);
        line(d,[a,-7,a+s,-4,a+s*2,-2-lift],3); px(h,a+s*2,-2-lift,3);
      }
      poly(d,[-w,-12,-w+3,-16,w-3,-16,w,-12,w,-3,w-2,0,-w+2,0,-w,-3]);
      poly(m,[-w+2,-11,-w+4,-14,w-4,-14,w-2,-11,w-2,-3,-w+2,-3]);
      if (q.side) poly(l,[4+lean,-14,w-2,-11,w-2,-4,4+lean,-6]);
      line(l,[-w+3,-5,w-3,-5]); px(h,-w+3,-11,2,7); px(h,w-4,-11,2,7);
      if (q.back) { line(h,[-w+3,-11,-w+4,-8,w-4,-8]); }
      else {
        px(ink,-w+3,jaw+3,w*2-5,Math.max(3,-jaw-7));
        for (let a=-w+4;a<w-2;a+=4) px(ivory,a,jaw+4,2,2);
        if (q.attack) line(l,[x,-9,x+4,-10,x+7+q.reach,-7],2);
      }
      poly(d,[-w,jaw+2,-w,top+4,-w+4,top, w-5,top,w,top+4,w,jaw+2,w-3,jaw+4,-w+3,jaw+4]);
      poly(l,[-w+2,jaw+1,-w+2,top+4,-w+4,top+1,w-5,top+1,w-2,top+4,w-2,jaw+1]);
      line(h,[-w+3,top+4,-w+5,top+2,w-5,top+2,w-3,top+4]);
      if (!q.back) {
        if (iron && adult) {
          oval(d,x,top+6,5,4); oval(m,x,top+6,3,2);
          line(h,[x-3,top+6,x+3,top+6]); px(e,x,top+4,1,5);
        } else if (q.branch) {
          poly(d,[x-3,top+2,x+3,top+2,x+5,top+6,x+3,top+9,x-4,top+9,x-6,top+5]);
          oval(h,x,top+6,3,3); px(e,x-1,top+4,2);
          if (adult) { line(h,[x-2,top+2,x-2,top-3,x,top-5,x+3,top-2,x+3,top+2]); px(e,x,top-4,2); }
        } else { px(h,x-2,jaw-1,5,3); px(m,x,jaw,2); }
      } else {
        for (const a of [-w+4,w-5]) { px(h,a,jaw-1,3,3); px(d,a+1,jaw,1,2); }
      }
    }

    function sylph(p,q) {
      const [d,m,l,h,e]=p, f=q.form, x=q.side?4+q.reach:0, y=-17-q.hover;
      const fan=[8,12,14,18,20][f], lift=q.flex+(q.fast?2:0);
      if (q.branch) {
        for (const s of sides) local(q.side&&s===1?-5:0,y,s<0,() => {
          poly(d,[2,-4,fan-4,-9-lift,fan,-12-lift,fan-2,-6-lift,fan-5,-4,fan-1,2,fan-7,0,fan-8,7,6,2,2,4]);
          poly(l,[4,-3,fan-4,-7-lift,fan-1,-10-lift,fan-3,-6-lift,fan-7,-2,fan-2,1,fan-8,-1,fan-9,5,5,1]);
          line(h,[5,-2,fan-6,-5-lift,fan-2,-8-lift]); px(e,fan-3,-8-lift);
        });
      } else {
        const bend=q.side?-4:0, apex=f===3?-17:f===1?-12:-6;
        poly(d,[bend-fan,y+8,bend-7,y+3,bend-7,y-2,bend+4,y-8,bend+fan,y+apex,bend+fan-1,y+apex+4,bend+9,y-3,bend+11,y+1,bend+6,y+6,bend-2,y+8,bend-7,y+12]);
        poly(m,[bend-fan+3,y+7,bend-5,y+3,bend-5,y-1,bend+5,y-7,bend+fan-1,y+apex+1,bend+fan-2,y+apex+3,bend+5,y-2,bend+8,y+1,bend+5,y+4,bend-1,y+6]);
        line(h,[bend-fan+4,y+7,bend-7,y+6,bend-1,y+4,bend+3,y+2,bend+2,y-1,bend+fan-3,y+apex+4]);
        if (f===3) line(e,[bend-8,y-4,bend-6,y-7,bend+2,y-11,bend+3,y-13]);
      }
      local(x,y+q.crouch,false,() => {
        poly(d,[-5,3,-7,-3,-6,-8,-3,-13,0,-13,5,-10,6,-4,4,2,1,5,-3,6]);
        poly(m,[-4,3,-5,-3,-5,-7,-3,-11,0,-12,4,-10,5,-5,3,1,0,4,-3,4]);
        poly(l,[-4,-6,-2,-9,1,-9,4,-7,3,-3,1,-1,-2,-1,-4,-3]);
        if (!q.back) eyes(0,-5,q.side,e);
        else line(m,[-2,-8,0,-6,3,-7]);
        line(h,[-4,-9,-2,-12,1,-11,4,-9]); px(e,0,-11,2);
        if (q.attack) line(e,[5,0,8+q.reach,-3,11+q.reach,-6]);
      });
    }

    function djinn(p,q) {
      const [d,m,l,h,e]=p, f=q.form, adult=f>=3, x=q.side?4+q.reach:0, y=-13-q.hover;
      const cup=[7,10,9,13,11][f], drift=q.flex+q.stretch;
      poly(d,[-cup,y+5,-cup+1,y+9,-5,y+12,5,y+12,cup-1,y+9,cup,y+5,cup-4,y+3,-cup+4,y+3]);
      poly(m,[-cup+2,y+6,-cup+3,y+9,-4,y+11,4,y+11,cup-3,y+9,cup-2,y+6]);
      line(h,[-cup+1,y+5,-cup+4,y+4,cup-4,y+4,cup-1,y+5]); px(e,0,y+9,3,1);
      if (q.branch) {
        poly(d,[-9,y+5,-10,y,-7,y-4,-3,y-4,-3,y-9,4,y-12,8,y-9,9,y-5,6,y-2,8,y+1,6,y+5]);
        poly(l,[-7,y+4,-8,y,-6,y-3,-1,y-3,0,y-8,4,y-10,7,y-8,6,y-4,3,y-1,6,y+1,4,y+4]);
        line(h,[-5,y+3,-4,y,1,y-2,2,y-5,5,y-7]);
        if (adult) {
          line(l,[-cup,y+1,-cup-3,y-2,-cup-3,y-6,-cup,y-9,-cup+3,y-7]);
          line(h,[cup-4,y-7,cup,y-6,cup+2,y-3,cup,y+1,cup-3,y+2]); px(e,cup,y-6,2);
        }
      } else {
        const shoulder=[9,13,9,17,11][f];
        for (const s of sides) local(q.side&&s===1?-5:0,y,s<0,() => {
          const reach=shoulder+(q.attack ? Math.min(3,q.reach) : 0);
          poly(d,[2,-2,5,-11,reach-4,-10-drift,reach-1,-13-drift,reach+2,-8-drift,reach,-3,reach-3,0,7,-2,4,2]);
          poly(m,[4,-3,6,-9,reach-4,-8-drift,reach-1,-11-drift,reach,-8-drift,reach-1,-4,reach-4,-2,7,-3]);
          line(h,[7,-7,reach-4,-6-drift,reach-2,-9-drift]); px(e,reach-1,-9-drift);
          if (adult) line(l,[reach-1,-6-drift,reach-3,-4,reach-6,-2]);
        });
        poly(d,[-6,y+5,-6,y-2,-4,y-8,5,y-8,6,y-1,5,y+3,2,y+5]); line(l,[-4,y-1,-2,y+2,2,y+4]);
      }
      local(x,y-12+q.crouch,false,() => {
        const blaze=adult && !q.branch ? 12 : 8;
        poly(d,[-6,1,-6,-4,-5,-8,-2,-blaze,1,-8,4,-blaze+2,6,-6,6,1,2,5,-3,5]);
        poly(l,[-5,0,-5,-4,-2,-blaze+2,1,-6,4,-blaze+4,5,-5,5,1,1,4,-3,4]);
        if (!q.back) {eyes(0,-3,q.side,e);px(m,-1,1,3);}
        else line(m,[-3,-6,0,-4,2,-6]);
        if (q.branch) {line(h,[-5,-6,-2,-8,2,-8,5,-6]);px(e,0,-8,2);}
      });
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
      ]},
      spider:{paint:spider,firstForm:1,radius:11,floats:false,portraitTrim:1,elements:[null,'ice','star','ice','star'],colors:[
        null,['#293b58','#536888','#829bc4','#badde2','#edfbdf'],['#353951','#596488','#8d97bc','#cabbd8','#f3eccc'],
        ['#273852','#416590','#739ec7','#a8e1e9','#ecffed'],['#35374f','#5d5d8b','#9d9fc5','#d6d6ea','#faf1ce']
      ]},
      mantis:{paint:mantis,firstForm:1,radius:9,floats:false,portraitTrim:0,elements:[null,'quartz','leaf','quartz','leaf'],colors:[
        null,['#3d4745','#6e7861','#a8b295','#d6d9b3','#fff0c6'],['#3b4b44','#586c5e','#87a182','#b9c59a','#eef0c4'],
        ['#3c4547','#727d70','#b6c1a7','#e6eac8','#fff6d3'],['#394a4b','#5b756b','#86b4a0','#c1d9af','#f5f3cb']
      ]},
      fungus:{paint:fungus,firstForm:1,radius:10,floats:false,portraitTrim:0,elements:[null,'ember','leaf','ember','leaf'],colors:[
        null,['#533245','#9b4b58','#cb776a','#efb084','#ffebba'],['#354b42','#647e53','#95a969','#c0c987','#f2ecba'],
        ['#57323f','#a55257','#d17f61','#f1ad77','#fff0b9'],['#3a483c','#718058','#9eaa70','#c9d296','#f2f0c0']
      ]},
      mimic:{paint:mimic,firstForm:1,radius:11,floats:false,portraitTrim:0,elements:[null,'dust','star','dust','star'],colors:[
        null,['#453645','#835548','#b67c57','#d8bc7e','#fff0bc'],['#513647','#945e5c','#bb8c63','#e6c284','#fff0c3'],
        ['#353846','#606072','#8d9394','#c1beb0','#fff0bf'],['#523b4b','#8b626b','#b68877','#e8c28c','#fff4c7']
      ]},
      sylph:{paint:sylph,radius:7,floats:true,portraitTrim:0,elements:['star','ice','star','ice','star'],colors:[
        ['#354356','#627988','#8eb6b4','#c8e2cf','#f7f2ca'],['#344157','#576d93','#8fb4c7','#bedce1','#f6f4d5'],
        ['#403a58','#75668d','#a3a3bb','#d2d2d1','#fff0d3'],['#303e58','#536c98','#87abc7','#c6e6e9','#eef9dd'],
        ['#354754','#5b8995','#8bbfb8','#c6e7cd','#ffefc8']
      ]},
      djinn:{paint:djinn,radius:10,floats:true,portraitTrim:0,elements:['ember','ember','star','ember','star'],colors:[
        ['#4d344a','#8d5267','#bd7883','#eab493','#fff0bd'],['#503145','#994754','#ce6d65','#f0a777','#fff1b5'],
        ['#4c3c55','#8f667c','#bc929e','#ecc8a6','#fff0be'],['#523044','#a34b56','#df7666','#ffb774','#fff0ae'],
        ['#453b57','#806884','#baa0af','#e4c8b0','#fff3cb']
      ]}
    };
  });
})();
