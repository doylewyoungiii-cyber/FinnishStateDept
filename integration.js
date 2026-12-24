/* FFO v2.5 — shared event projection and refresh surface. */
(()=>{
 const KEY='ffoIntegrationProjectionV24';
 const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{"events":[]}')}catch{return {events:[]}}};
 const write=x=>localStorage.setItem(KEY,JSON.stringify(x));
 function project(e){const p=read();p.events.unshift(e);p.events=p.events.slice(0,1000);p.lastEventAt=e.at;write(p);
  // Cable response is projected into the systems cable record and decision record.
  if(e.type==='cable_response_submitted'&&e.cableId){const c=window.FFO_SYSTEMS?.getState?.().cables?.find(x=>x.id===e.cableId);if(c){c.reviewed=true;c.status='Director-level response submitted';c.responseAt=e.at;}window.FFO_SYSTEMS?.persist?.();}
  window.FFO_MEMORY?.render?.();window.FFO_GAME?.render?.();
 }
 window.addEventListener('ffo:simulation-event',ev=>project(ev.detail));
 window.FFO_INTEGRATION={refresh(){window.FFO_MEMORY?.render?.();window.FFO_GAME?.render?.();window.FFO_SYSTEMS?.persist?.();window.FFO_CONNECTION?.schedule?.();},projection:read};
})();