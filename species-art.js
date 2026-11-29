/* Piani corporei della Fase 3. Coordinate intere relative al punto d'appoggio. */
(() => {
  'use strict';
  window.ActorArt.extendSpecies(({px,line,poly,oval,local,spark,eyes,ink,ivory}) => {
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

    function naga(p,q) {
      const [d,m,l,h,e] = p, f = q.form, adult = f >= 3;
      const tailX = q.side ? -4 : 0, wave = q.flex + q.stretch, x = q.side ? 5+q.reach : 0;
      const y = [ -20,-24,-23,-29,-27 ][f] + q.crouch;
      // Spire pesanti. Il profilo allunga la coda e la vista posteriore mette in mostra gli scuti.
      const tail = q.side
        ? [tailX+5,-12,tailX+5,-7,tailX,-4,tailX-8,-4,tailX-12,-7,tailX-16,-6-wave,tailX-16,-2-wave,tailX-10,0,tailX+2,0,tailX+8,-4,tailX+10,-8]
        : [0,-13,6,-12,9+wave,-9,9+wave,-4,6,0,-8,0,-13,-4,-12,-9,-8,-10,-7,-7,-9,-5,-5,-4,3,-4,4,-6,0,-8];
      poly(d,tail);
      if (q.side) {
        line(m,[tailX+6,-10,tailX+5,-6,tailX,-3,tailX-9,-3,tailX-14,-5-wave],2);
        line(h,[tailX+4,-6,tailX+1,-4,tailX-6,-4,tailX-9,-5]);
      } else {
        line(m,[-10,-6,-9,-3,-5,-2,5,-2,8+wave,-5,8+wave,-7,5,-9,1,-11],2);
        line(h,[-8,-4,-4,-3,4,-3,7,-5]);
      }
      if (adult) {
        line(q.branch?l:h,q.side ? [-13,-3,-8,-1,0,-1,6,-3,9,-6] : [-11,-3,-6,-1,5,-1,9,-3,10+wave,-6]);
        for (const n of [-7,-4,-1,2,5]) px(l,n,-3-(n%2),2,1);
      }

      const joint = q.side ? tailX+7 : 2;
      line(d,[x-2,y+9,x-2,-13,joint-1,-9],5);
      line(m,[x-1,y+10,x-1,-13,joint,-10],2);
      px(l,joint,-11,2,1);
      const hood = [5,9,7,13,11][f], brow = q.branch ? 8 : 3;
      local(x,y,false,() => {
        poly(d,[-4,-4,3,-4,6,0,6,7,4,13,1,15,-4,13,-6,9,-5,4,-7,0]);
        poly(m,[-3,-2,3,-2,5,1,5,6,3,12,0,14,-3,12,-4,8,-4,3]);
        if (q.back) {
          line(l,[0,-2,-1,2,1,5,0,8,1,12],2);
          px(h,-1,5,1,2);
        } else for (let n = 3; n < 13; n += 3) px(n === 6 ? h : l,-2,n,5,1);
        if (q.branch) {
          const arm = q.side?5:-6, relief = q.reach>2 ? -2 : 0;
          poly('#554e55',[arm-3,-1+relief,arm+3,-2+relief,arm+5,0+relief,arm+4,6,arm+1,10,arm-3,8]);
          poly('#938c77',[arm-2,-1+relief,arm+2,-1+relief,arm+3,1+relief,arm+2,6,arm,8,arm-2,7]);
          line(h,[arm-1,1+relief,arm+1,1+relief,arm,3,arm+2,3,arm,5]); px(e,arm,2+relief);
          if (adult) line(e,[arm-2,6,arm,7,arm+2,5]);
        } else if (f) {
          const arm = 5+q.reach;
          line(d,[1,2,arm,3,arm+2,0,arm+2,-3],2); line(h,[arm+1,1,arm+3,-1,arm+2,-4]);
        }
        for (const s of (q.side ? [-1] : [-1,1])) local(0,0,s<0,() => {
          if (q.branch) {
            poly(d,[3,-3,4,-brow,hood-2,-brow-2,hood,-brow,hood-1,1,5,3]);
            poly(l,[4,-3,5,-brow+1,hood-2,-brow-1,hood-1,-brow,hood-2,0,5,1]);
            line(h,[6,-brow+1,hood-2,-brow,hood-3,0]);
            if (adult) { px(e,hood-3,-5,2,1); px(m,hood-3,-3,1,2); }
          } else {
            poly(d,[3,-5,hood-1,-7,hood,-4,hood-2,0,hood-4,0,hood-5,4,2,3]);
            poly(l,[3,-4,hood-1,-6,hood-1,-3,hood-4,0,hood-5,2,3,2]);
            line(h,[4,-3,hood-1,-5,hood-2,-2]);
            if (adult) line(h,[8,-6,10,-9,12,-9]);
          }
        });
        poly(d,[-5,0,-5,-4,-1,-7,3,-6,5,-4,q.side?7:5,0,4,3,0,4,-3,2]);
        poly(l,[-4,-1,-3,-4,-1,-6,3,-5,4,-2,4,1,1,3,-2,2]);
        if (q.back) line(m,[-3,-4,-2,-2,-3,0,0,2,2,1]);
        else {
          eyes(0,-2,q.side,e); px(d,1,1,3);
          if (q.attack && !q.branch) { px(e,q.side?6:3,1,2,1); px(ivory,q.side?6:3,2); }
        }
      });
    }

    function leviathan(p,q) {
      const [d,m,l,h,e] = p, f = q.form, adult = f >= 3;
      const y = -16-q.hover, x = q.side ? 8+q.reach : 0;
      const tailX = q.side ? -13-q.stretch : -8;
      const wide = [10,13,12,15,16][f], tide = q.flex+q.stretch;
      poly(d,[tailX+8,y+9,tailX+3,y+9,tailX-1,y+6,tailX-4,y+4,tailX-7,y-1-tide,tailX-3,y-1-tide,tailX-1,y-4-tide,tailX+1,y+3,tailX+5,y+4,tailX+10,y+5]);
      line(m,[tailX-5,y-tide,tailX-2,y+3,tailX+2,y+6,tailX+8,y+7],2);
      line(h,[tailX-4,y-tide,tailX-2,y+1,tailX+1,y+3]);
      // Pinne basse sulla risacca, frange ascendenti nel ramo abissale.
      for (const s of (q.side ? [-1,1] : [1,-1])) local(q.side&&s===1?-5:0,y,s<0,() => {
        if (q.branch) {
          poly(d,[3,2,7,1,wide+3,3+tide,wide+1,8,wide-3,10,6,8]);
          poly(m,[5,3,8,2,wide+2,4+tide,wide,7,wide-4,8,7,7]);
          line(l,[7,3,wide-3,4,wide+1,5+tide]); line(h,[wide-4,7,wide-1,6]);
        } else {
          const tip = f ? -4-q.reach-tide : -2-tide;
          poly(d,[3,3,7,0,wide-2,tip-2,wide+2,tip,wide,tip+6,wide-3,tip+7,6,9]);
          poly(m,[6,3,8,0,wide-2,tip-1,wide,tip,wide-2,tip+4,wide-4,tip+7,7,7]);
          line(l,[8,2,wide-3,tip,wide-1,tip]); if (adult) line(h,[wide-1,tip+2,wide-4,tip+6]);
        }
      });
      const crown = q.branch ? [4,4,12,4,16][f] : [6,9,6,14,6][f];
      if (q.branch) {
        poly(d,[-12,y+3,-11,y-4,-6,y-crown+3,-1,y-crown-1,5,y-crown,10,y-7,13,y,13,y+5,8,y+9,-7,y+9]);
        poly(m,[-10,y+3,-9,y-4,-5,y-crown+4,0,y-crown,5,y-crown+1,9,y-6,11,y,10,y+5,6,y+8,-6,y+7]);
        poly(l,[-8,y-4,-3,y-crown+2,2,y-crown+1,6,y-crown+4,6,y-4,2,y,0,y-3,-5,y-1]);
        line(h,[-7,y-4,-3,y-crown+3,1,y-crown+2,5,y-crown+4]);
        if (adult) {
          line(h,[-7,y-2,-3,y-4,0,y-3,1,y+2,5,y,8,y+1]);
          line(m,[-6,y-8,-4,y-5,-3,y-4]); line(m,[1,y-crown+3,3,y-9,6,y-6]);
          px(e,1,y-crown+2,2,1);
        }
      } else {
        poly(d,[-13,y+3,-13,y-2,-7,y-5,-4,y-crown,-2,y-crown-2,1,y-crown+3,6,y-9,8,y-4,12,y+1,12,y+7,3,y+10,-9,y+8]);
        poly(m,[-11,y+2,-10,y-2,-6,y-4,-4,y-crown+2,-2,y-crown,1,y-crown+5,5,y-7,7,y-3,10,y+1,10,y+5,2,y+8,-7,y+7]);
        line(l,[-9,y-1,-6,y-3,-3,y-crown+2,-2,y-crown+1,0,y-crown+5]);
        if (adult) {
          line(h,[-2,y-crown,0,y-crown+5,3,y-7,6,y-8]);
          for (const [dx,dy] of [[-8,0],[-4,1],[-5,4],[-2,4],[1,6]]) px(l,dx,y+dy,2,1);
        }
      }
      local(x,y+q.crouch,false,() => {
        const muzzle = q.side ? 7 : 5, back = q.back;
        poly(d,[-7,-3,-5,-6,2,-6,6,-3,muzzle+1,0,muzzle+1,4,muzzle-2,6,-4,6,-7,3]);
        poly(l,[-5,-2,-3,-5,2,-5,5,-2,muzzle,0,muzzle,3,muzzle-3,5,-3,5,-5,3]);
        if (back) {
          line(h,[-3,-4,0,-5,3,-3,4,1]); line(m,[-4,2,1,4,4,3]);
        } else {
          eyes(1,0,q.side,e); line(d,[0,4,muzzle-2,4,muzzle,3]);
          if (f === 3) {
            line(ink,[-4,2,-2,3,muzzle-1,3,muzzle+1,2]);
            for (const a of [-2,1,4]) px(e,a,3,1,q.attack ? 2 : 1);
            px(h,muzzle-1,0,2,1);
          }
          for (const a of q.side ? [-4,-3,-2] : [-4,5]) px(h,a,1,1,2);
          if (q.attack && !q.branch) { px(ink,muzzle-3,3,4,2); px(ivory,muzzle-1,3); }
        }
      });
      if (q.attack && q.branch) {
        const dx = q.side ? 13+q.reach : 8;
        line(l,[dx-2,y+4,dx+1,y+2,dx+2,y]); px(e,dx,y+1,2,1);
      }
    }

    function hare(p,q) {
      const [d,m,l,h,e] = p, f = q.form, adult = f >= 3;
      const hx = q.side ? 6+q.reach : 0, hy = (q.branch ? -16 : -17)+q.crouch;
      const hind = q.side ? -7-q.stretch : 5, fold = q.flex+(q.fast ? 2 : 0);
      const tail = q.side ? -12-q.stretch : -6;
      oval(d,tail,-8,4,4); oval(h,tail,-9,3,2);
      if (q.branch && adult) {
        // Il disco della veglia si legge anche da dietro, fra le due orecchie.
        oval(d,hx,hy-8,10,10); oval(m,hx,hy-8,9,9);
        line(h,[hx-8,hy-5,hx-8,hy-11,hx-4,hy-16,hx+2,hy-17,hx+7,hy-13]);
        line(e,[hx-4,hy-16,hx-1,hy-17,hx+2,hy-17]);
      }
      if (q.side) {
        poly(d,[-14,-7,-11,-13,-6,-16,1,-14,6,-11,9,-7,7,-3,-3,-1,-10,-2]);
        poly(m,[-12,-7,-10,-12,-6,-14,1,-13,5,-10,7,-7,5,-4,-3,-3,-10,-4]);
        oval(l,-7,-10,5,3);
        poly(d,[hind-4,-10,hind+1,-11,hind+3,-7,hind+1,-5,hind+5,-3-q.a,hind+5,-1-q.a,hind-4,-1-q.a]);
        line(h,[hind-3,-3-q.a,hind+2,-3-q.a,hind+4,-2-q.a]);
        line(l,[3,-8,4,-5-q.b,8,-4-q.b],2);
        if (!q.branch && q.attack) line(e,[5,-8,8+q.reach,-6,11+q.reach,-6],2);
      } else {
        oval(d,0,-8,q.branch ? 10 : 8,8); oval(m,0,-9,q.branch ? 9 : 7,6);
        oval(l,0,-8,q.branch ? 6 : 5,4);
        for (const s of [-1,1]) local(0,0,s<0,() => {
          const lift = s===1 ? q.a : q.b;
          poly(d,[2,-9,6,-10,8,-6,8,-2-lift,2,-1-lift,1,-4]);
          line(h,[3,-4-lift,6,-3-lift,7,-3-lift]);
        });
        if (q.back) { oval(h,0,-7,4,3); px(e,0,-9,2); }
      }
      local(hx,hy,false,() => {
        for (const s of [-1,1]) local(0,0,s<0,() => {
          const tall = q.branch ? (adult ? 10 : 13) : (adult ? 17 : 14);
          const bend = q.side ? (s === 1 ? -1-fold : fold-1) : fold;
          poly(d,[2,-2,2,-7,3+bend,-tall+1,6+bend,-tall,8+bend,-tall+3,7+bend,-7,5,-3]);
          poly(l,[3,-4,3,-8,4+bend,-tall+2,6+bend,-tall+2,6+bend,-7,5,-4]);
          line(q.branch?'#cc9aa9':h,[4,-6,5+bend,-tall+3]);
          if (!q.branch && adult) px(e,6+bend,-tall+1,2,1);
        });
        poly(d,[-7,2,-6,-4,-3,-7,3,-7,6,-4,q.side?9:7,1,7,5,3,8,-4,7,-6,5]);
        poly(l,[-5,1,-4,-4,-2,-6,3,-6,5,-3,q.side?8:6,1,5,5,2,7,-3,6,-5,4]);
        if (q.back) {
          line(m,[-4,-4,-2,-5,2,-5,5,-2]); px(h,-1,2,3,1);
        } else {
          const snout = q.side ? 5 : 1;
          oval(h,snout,4,3,2); eyes(0,-1,q.side,e);
          px(d,snout+1,3,2); px(e,snout-1,5,2);
          if (q.branch && !adult) spark(e,0,-6);
          if (!q.branch) line(h,[-4,-2,-3,-4,-1,-4]);
        }
      });
      if (q.branch && q.attack) spark(e,q.side ? 14+q.reach : 10,hy+4);
    }

    function paw(p,x,y,reach,lift,w=3) {
      const [d,m,l] = p;
      poly(d,[x-2,y-7,x+2,y-7,x+reach+2,y-3-lift,x+reach+w,y-lift,x+reach-2,y-lift,x+reach-3,y-2-lift]);
      px(m,x+reach-1,y-2-lift,w+1,1);
      px(l,x+reach,y-1-lift,w,1);
    }

    function fox(p,q) {
      const [d,m,l,h,e] = p, f=q.form, adult=f>=3;
      const x=q.side ? 8+q.reach : 0, y=(q.branch ? -17 : -15)+q.crouch;
      const tailWidth=adult ? 20 : f===1 ? 19 : 17;
      const tip=q.side ? -tailWidth-q.stretch : -(tailWidth-5);
      const flick=-14-q.flex-q.stretch, plumes=adult && q.branch;
      if (plumes) {
        poly(d,[tip-1,flick-4,tip+3,flick-7,tip+6,flick-4,tip+10,-11,-3,-9,0,-6,-8,-5,tip+4,-8,tip,-11]);
        poly(l,[tip+1,flick-4,tip+3,flick-5,tip+6,flick-2,tip+9,-12,-5,-9,-8,-7,tip+2,-10]);
        line(e,[tip+3,flick-5,tip+5,flick-2,tip+8,-12]);
      }
      // La coda conserva la punta chiara anche quando diventa un pennacchio di brace.
      if (f===3) {
        poly(d,[tip-1,flick-5,tip+4,flick-2,tip+4,flick-6,tip+7,flick-3,tip+10,flick-4,tip+9,flick,tip+13,-9,-1,-7,-5,-4,tip+4,-6,tip+1,-8]);
        poly(m,[tip+1,flick-4,tip+5,flick-1,tip+5,flick-4,tip+8,flick-1,tip+9,flick,tip+12,-9,-4,-7,-5,-6,tip+4,-7]);
        line(e,[tip+2,flick-4,tip+4,flick-1,tip+5,flick-3,tip+8,flick]);
      } else {
        const up=q.branch ? -14-q.flex : flick-(f===1 ? 5 : 2);
        poly(d,[tip,up,tip+3,up-2,tip+7,up,tip+10,-11,-2,-10,1,-7,-5,-4,tip+5,-6,tip+1,-9]);
        poly(m,[tip+1,up,tip+3,up-1,tip+6,up+1,tip+9,-11,-4,-9,-5,-6,tip+5,-7,tip+2,-9]);
        poly(h,[tip+1,up,tip+3,up-1,tip+6,up+1,tip+5,up+3,tip+5,-10,tip+3,-9]);
        if (f===1) line(e,[tip+2,up,tip+3,up-1,tip+5,up+1]);
      }
      if (q.side) {
        paw(p,-10,-1,-q.stretch,q.b); paw(p,3,-1,q.stretch,q.a);
        poly(d,[-13,-9,-11,-15,-6,-17,1,-16,8,-18,11,-13,10,-7,7,-5,-1,-5,-8,-4,-12,-6]);
        poly(m,[-11,-9,-9,-14,-5,-16,0,-15,7,-17,9,-12,8,-8,5,-6,-1,-7,-8,-6]);
        poly(l,[-10,-12,-6,-15,-1,-14,3,-13,4,-11,-1,-11,-5,-12,-8,-10]);
        paw(p,-7,-1,-q.stretch,q.a); paw(p,8,-1,q.stretch,q.b);
      } else {
        poly(d,[-9,-7,-9,-13,-6,-17,5,-17,9,-12,9,-6,6,-3,-6,-3]);
        poly(m,[-7,-8,-8,-12,-4,-16,4,-16,8,-12,7,-7,4,-5,-5,-5]);
        paw(p,-6,-1,-1,q.a); paw(p,5,-1,1,q.b);
      }
      if (q.branch) {
        poly(d,[-9,-13,-8,-17,-5,-20,5,-20,8,-16,10,-12,6,-12,5,-7,1,-10,-1,-7,-3,-10,-7,-10]);
        poly(h,[-7,-14,-6,-17,-3,-19,4,-19,7,-16,8,-14,5,-13,4,-9,1,-12,-1,-9,-3,-12,-6,-12]);
        if (adult) line(l,[-6,-15,-2,-17,0,-16,5,-16,7,-14]);
      } else if (f) {
        if (f===1) {
          poly(d,[-9,-14,-7,-19,-3,-17,-2,-20,0,-17,3,-19,5,-14]);
          line(e,[-7,-17,-5,-17,-3,-16,-2,-18,0,-16,2,-17]);
        }
        line(h,[-8,-15,-5,-17,-2,-16,1,-17,5,-16]); px(e,-3,-17,2);
        if (adult) line(l,[-7,-11,-4,-13,-2,-12,1,-13,4,-12]);
      }
      local(x,y,false,() => {
        const ear=f===3 ? 13 : q.branch ? 8 : 10;
        poly(d,[-7,-1,-7,-ear,-3,-ear+3,-1,-5,2,-5,5,-ear,8,-ear+1,7,-3,9,-1,q.side?10:6,3,4,6,-3,6,-6,4]);
        poly(l,[-6,-1,-6,-ear+2,-3,-ear+4,-1,-5,2,-5,6,-ear+2,7,-ear+2,6,-3,8,0,6,3,3,5,-3,5,-5,3]);
        line(m,[-6,-ear+3,-4,-5]); line(m,[6,-ear+3,5,-4]);
        if (q.back) line(m,[-4,-3,-1,-4,3,-4,5,-2]);
        else {
          const bill=q.side ? 6 : 0;
          poly(h,[bill-4,1,bill-1,1,bill+2,0,bill+4,1,bill+3,4,bill,5,bill-3,3]);
          eyes(0,-2,q.side,e); px(ink,bill+2,2,2,1);
          if (q.attack) { line(d,[bill-2,4,bill+2,4]); px(e,bill+1,5); }
        }
      });
    }

    function salamander(p,q) {
      const [d,m,l,h,e]=p, f=q.form, serpent=f===3, adult=f>=3;
      const stretch=q.stretch, x=q.side ? (serpent ? 11 : 6)+q.reach : 0;
      const y=(q.branch ? -13 : -11)+q.crouch, tip=q.side ? -20-stretch+(q.attack ? 3 : 0) : -16;
      const bend=-10-q.flex-q.stretch;
      if (serpent) {
        poly(d,[tip-1,bend-2,tip+5,bend-4,tip+9,bend-2,tip+12,-8,-3,-7,4,-8,8,-11,14,-12,15,-7,9,-3,2,-2,-6,-4,tip+7,-6,tip+1,-7]);
        poly(m,[tip+1,bend-2,tip+5,bend-3,tip+8,bend-1,tip+11,-8,-2,-6,4,-7,8,-10,12,-10,13,-7,9,-5,2,-4,-6,-5,tip+7,-7,tip+2,-8]);
        line(l,[tip+1,bend-2,tip+5,bend-3,tip+8,bend-1,tip+12,-7,1,-5]);
        for (const [a,b] of [[-12,-10],[-8,-9],[-4,-9],[1,-9],[6,-10]]) {
          poly(d,[a-2,b,a,b-4,a+3,b-4,a+4,b,a+2,b+2]); px(h,a,b-1,2);
        }
      } else {
        poly(d,[tip,bend-4,tip+3,bend-7,tip+7,bend-4,tip+8,-9,-7,-8,-3,-6,-6,-4,tip+6,-5,tip+2,-8]);
        line(l,[tip+2,bend-4,tip+3,bend-5,tip+6,bend-3,tip+8,-9,-6,-7],2);
        if (q.branch) line(e,[tip+3,bend-5,tip+5,bend-3,tip+7,-11]);
        else line(h,[tip+4,bend-5,tip+6,bend-2,tip+7,-11],2);
        const w=adult ? 12 : 10, crown=adult ? -21 : q.branch ? -17 : -14;
        poly(d,[-w,-5,-w,-11,-w+4,crown+3,-3,crown,3,crown,w-3,crown+4,w,-10,w,-5,7,-2,-6,-2]);
        poly(m,[-w+2,-5,-w+1,-10,-w+4,crown+4,-3,crown+1,2,crown+1,w-4,crown+4,w-2,-10,w-2,-5,6,-3,-6,-3]);
        if (q.branch) {
          poly(l,[-w+3,-10,-w+5,crown+4,-3,crown+2,3,crown+2,w-4,crown+6,w-4,-10,2,-9,-1,-11,-5,-9]);
          line(h,[-w+4,-11,-w+5,crown+4,-2,crown+2,3,crown+2]);
          px(e,-3,crown+3,3); px(h,-7,-9,3,2); px(e,2,-11,2,2);
        } else for (const [a,b] of [[-6,-11],[-2,-13],[3,-12],[6,-10]]) {
          px(l,a,b,3,2); px(h,a,b,1,1);
        }
      }
      const fore=q.side?8:6;
      for (const s of [-1,1]) {
        const lift=s===1 ? q.a : q.b, fx=q.side ? fore-s*2 : fore*s;
        line(d,[fx,-7,fx+s*2,-5,fx+s*3,-2-lift],2);
        px(h,fx+s*3,-2-lift,3,1);
        if (!serpent) {
          const rear=q.side ? -8+s*2 : s*8;
          line(d,[rear,-6,rear+s,-4,rear+s,-1-lift],2); px(l,rear+s,-1-lift,3,1);
        }
      }
      local(x,y,false,() => {
        const width=serpent ? 9 : q.branch ? 8 : 7;
        poly(d,[-width,0,-width+1,-4,-4,-6,2,-6,5,-4,width,-2,width,2,width-3,5,-4,5,-width,3]);
        poly(l,[-width+2,0,-width+2,-3,-4,-5,2,-5,4,-3,width-1,-1,width-1,2,width-3,3,-3,4,-width+2,2]);
        if (q.back) {
          line(m,[-4,-4,-2,-3,1,-4,4,-2]); px(h,0,-4,2);
        } else {
          eyes(0,-2,q.side,e); px(d,q.side?width-2:1,2,2);
          if (q.attack && !q.branch) {
            const tongue = q.side ? Math.min(width+5,23-x) : 9;
            line(h,[q.side?width-2:3,3,tongue-2,3,tongue,2],2);
          }
        }
        if (q.branch && adult) for (const s of (q.side?[-1]:[-1,1])) local(0,0,s<0,() => {
          poly(d,[4,-3,8,-7,11,-8,10,-4,12,-3,10,0,6,1]);
          line(h,[6,-2,8,-4,10,-7]); line(l,[7,-1,11,-3]);
        });
      });
    }

    function chimera(p,q) {
      const [d,m,l,h,e]=p, f=q.form, adult=f>=3;
      const mainX=q.side ? 8+q.reach : 5, mainY=(q.branch?-17:-15)+q.crouch;
      const sproutX=q.side ? -4 : -6, sproutY=(adult?-25:f?-22:-20)-q.flex;
      const tail=-16-Math.min(1,q.stretch), curl=-15-q.flex;
      line(d,[-5,-8,-11,-10,tail+1,curl+2,tail-1,curl-3],3);
      line(m,[-6,-8,-11,-10,tail+1,curl+1,tail,curl-3],2);
      if (f===3) {
        // La terza fauce è in coda. Le due teste anteriori conservano i rispettivi profili.
        poly(d,[tail-5,curl-7,tail-3,curl-11,tail+2,curl-11,tail+5,curl-8,tail+2,curl-4,tail-3,curl-4]);
        poly(l,[tail-4,curl-8,tail-2,curl-10,tail+2,curl-10,tail+3,curl-8,tail+1,curl-6,tail-3,curl-6]);
        if (!q.back) {
          px(ink,tail-3,curl-8,2); px(e,tail-2,curl-8);
          line(d,[tail-4,curl-6,tail-1,curl-6,tail,curl-7]); px(h,tail-4,curl-5,2);
          if (q.attack) px(ivory,tail-3,curl-6,1,2);
        }
      } else if (q.branch) {
        poly(d,[tail-2,curl-2,tail-5,curl-6,tail-4,curl-10,tail-1,curl-9,tail+1,curl-6,tail+5,curl-9,tail+5,curl-5,tail+2,curl-1]);
        line(h,[tail-1,curl-3,tail-3,curl-7,tail-3,curl-9]); line(l,[tail,curl-3,tail+2,curl-5,tail+4,curl-7]);
      }
      const width=adult ? 12 : 9;
      for (const [i,a] of (q.side?[-11,-6,4,8]:[-7, -4,4,7]).entries()) {
        paw(p,a,-1,i<2 ? -q.stretch : q.stretch,i%2 ? q.b : q.a,adult?4:3);
      }
      poly(d,[-width,-9,-width+2,-16,-7,-19,0,-17,7,-19,width,-14,width+1,-8,7,-4,-6,-4]);
      poly(m,[-width+2,-9,-width+3,-15,-7,-17,0,-15,7,-17,width-2,-13,width-1,-9,5,-6,-6,-6]);
      line(l,[-width+3,-12,-7,-16,-3,-15,0,-14,3,-14]); px(h,-7,-14,2);
      if (q.branch) {
        for (const [a,b] of [[-8,-15],[-3,-13],[4,-16]]) {
          poly(l,[a-2,b,a-4,b-4,a-2,b-7,a+1,b-4,a+2,b-1]);
          line(h,[a,b-4,a+1,b]); if (adult) px(e,a-2,b-6,2);
        }
      } else if (adult) line(h,[-9,-12,-7,-10,-4,-11,-2,-9,1,-10]);
      else if (f===1) {
        poly(d,[-10,-13,-9,-18,-6,-21,-4,-17,-1,-19,1,-14]);
        line(h,[-9,-17,-6,-19,-4,-16,-2,-17]);
      }
      line(d,[sproutX-1,sproutY+3,sproutX-2,-16],4);
      line(l,[sproutX,sproutY+4,sproutX-1,-17],2);
      local(sproutX,sproutY,false,() => {
        poly(d,[-6,1,-8,-2,-8,-5,-4,-3,-3,-6,2,-6,4,-4,7,-6,7,-2,5,1,4,4,0,6,-4,3]);
        poly(q.branch?'#758e6c':l,[-6,-3,-4,-2,-2,-5,2,-5,4,-3,6,-4,5,0,4,2,2,4,-1,4,-4,2]);
        line(h,[-5,-2,-2,-3,0,-4,3,-3]); px(e,0,-4);
        if (!q.back) {eyes(-1,-1,q.side,e);px(d,0,2,3);px(h,2,3,2,1);}
        else line(m,[-2,-3,0,-1,2,-1]);
        if (q.branch && adult) {
          line(l,[-1,-5,-3,-9,-5,-10]); line(h,[2,-5,4,-8,6,-9]); px(e,6,-10,2);
        }
      });
      local(mainX,mainY,false,() => {
        const tusk=q.branch?7:adult?11:9;
        poly(d,[-7,0,-8,-7,-5,-tusk,-2,-7,2,-7,5,-tusk,8,-8,7,-4,q.side?11:9,0,9,4,5,7,-4,6,-7,3]);
        poly(l,[-6,0,-6,-6,-4,-tusk+2,-2,-6,3,-6,5,-tusk+2,7,-7,6,-3,q.side?9:7,0,8,3,4,5,-3,5]);
        line(h,[-5,-3,-3,-5,1,-4,3,-4]); px(m,6,-6,1,2);
        if (q.back) {line(m,[-5,-3,-2,-2,-1,1,3,3]);px(h,0,-4,2);}
        else {
          eyes(0,-2,q.side,e);
          poly(h,[0,1,4,0,8,1,8,3,4,5,1,4]); px(ink,5,2,3,1);
          if (q.attack) {px(d,2,4,6,1);px(ivory,3,4,1,2);px(ivory,7,4,1,2);}
        }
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
      ]},
      naga:{paint:naga,radius:12,floats:false,portraitTrim:2,elements:['water','water','quartz','water','quartz'],colors:[
        ['#283c40','#41695d','#79a88d','#b4ca90','#eef3bc'],['#253e42','#366c5c','#72ab8c','#bbdc9d','#eff9c5'],
        ['#394344','#576f5b','#91a17f','#c4c39a','#f3efc5'],['#253c49','#317966','#71bfa6','#b4e2a1','#f5fbb2'],
        ['#35474a','#607d71','#9db4a6','#c9cdae','#f0efc7']
      ]},
      leviathan:{paint:leviathan,radius:13,floats:true,portraitTrim:0,elements:['water','shade','water','shade','water'],colors:[
        ['#2c344d','#49567a','#6e97b6','#a5c8d7','#e6f3e0'],['#2e304f','#444b7a','#6573ac','#a1a7dc','#f0e3b4'],
        ['#263f54','#446883','#76a8bc','#a9d3d8','#e3f7df'],['#292a43','#3e456b','#6565a4','#a29fd6','#f1e6c1'],
        ['#2b455c','#567897','#8eb7c6','#baebdc','#f2f4ce']
      ]},
      hare:{paint:hare,firstForm:1,radius:9,floats:false,portraitTrim:1,elements:[null,'ice','star','ice','star'],colors:[
        null,['#32384f','#717d9d','#a7c9d5','#dbebdf','#fff1cf'],['#403a57','#766e8e','#b6abd0','#e8d4df','#fff1c7'],
        ['#30384f','#647caa','#a9cbdc','#e4f4ec','#fff1ca'],['#45415e','#8b80a7','#cec0e0','#f4dfca','#fff6cb']
      ]},
      fox:{paint:fox,radius:11,floats:false,portraitTrim:2,elements:['dust','ember','ember','ember','shade'],colors:[
        ['#453744','#975b51','#c98c63','#f5d09b','#fff0c9'],['#4d3444','#ad5346','#db8652','#ffd18b','#fff0b0'],
        ['#57404b','#9c6557','#ca936e','#ecd1a2','#fff1c8'],['#512c3f','#b14441','#eb764a','#ffc56f','#fff0a5'],
        ['#40334d','#805b75','#ad8d9d','#e1c6bd','#ffedc9']
      ]},
      salamander:{paint:salamander,firstForm:1,radius:13,floats:false,portraitTrim:0,elements:[null,'ember','ember','ember','water'],colors:[
        null,['#563443','#a4514c','#db755b','#ffad68','#fff0b6'],['#53384a','#976455','#c59263','#efb773','#ffedb0'],
        ['#373241','#59434d','#855761','#ef9a61','#ffdfa0'],['#38494b','#56766c','#8ea48b','#d7c08f','#fff2b6']
      ]},
      chimera:{paint:chimera,radius:13,floats:false,portraitTrim:1,elements:['leaf','leaf','leaf','leaf','leaf'],colors:[
        ['#383c41','#636b52','#989966','#c9ba7d','#f4eaba'],['#394142','#657758','#9da16f','#dbc58a','#ffefb9'],
        ['#3a4841','#526e55','#86a46d','#bfcc86','#f1ecb7'],['#323a42','#655f53','#a39660','#e4c179','#fff0b3'],
        ['#35483d','#526f54','#8db378','#cada93','#fff0c1']
      ]}
    };
  });
})();
