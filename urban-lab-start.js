/* Avvio del laboratorio attraverso lo stesso varco, senza chiavi della campagna. */
(() => {
  'use strict';
  const size=window.UrbanLabSize,heading=document.querySelector('#titleScreen h1');
  document.title='Reincarnation · Laboratorio urbano · '+size+' edifici';
  heading.textContent='Confluenza';
  document.querySelector('#titleScreen .story').textContent=
    (size===120?'Sei quartieri, 120 edifici e 120 residenti.':size+' edifici nella città sperimentale.')+
    ' I salvataggi di questa build sono separati da quelli della campagna.';
  document.querySelector('#titleScreen .chapter span').textContent='LABORATORIO URBANO';
  document.querySelector('#titleScreen .chapter strong').textContent=size===120?'Sei Quartieri':'Cinque famiglie in città';
  // I mercati devono esistere prima che il menu iniziale convalidi il salvataggio.
  const profile=UrbanProfiles.find(entry=>entry.id==='city-urban-lab');
  for(const market of profile?.markets||[]){
    const {x,y}=UrbanDistricts.create(market.region,0).sites.find(site=>site.id==='shop');
    Economy.register({...market,x,y});
  }
  const enter=Game.newGame;
  Game.newGame=function(...args){
    const ok=enter.apply(this,args);
    if(ok)Game.action('interact');
    return ok;
  };
})();
