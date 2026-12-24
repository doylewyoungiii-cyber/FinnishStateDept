/* FFO v2.5 — single authoritative cross-module persistence bridge.
   All FFO localStorage records are snapshotted to the dedicated Worker STATE KV.
   This is single-ministry/single-writer storage, not a multi-user database. */
(()=>{
 const API=window.FFO_BACKEND_CONFIG?.stateEndpoint;
 const PREFIXES=['ffo','FFO']; const LEGACY=['ffoCampaignV1'];
 const originalSet=Storage.prototype.setItem; let timer=null, syncing=false, ready=false, lastRemote=null;
 const status=()=>document.querySelector('#ffo-sync-status');
 function localSnapshot(){const records={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&(PREFIXES.some(p=>k.startsWith(p))||LEGACY.includes(k)))records[k]=localStorage.getItem(k)}return records}
 function snapshot(){const records=localSnapshot();let day=1;for(const k of Object.keys(records)){try{const x=JSON.parse(records[k]);if(Number.isFinite(+x.day))day=Math.max(day,+x.day)}catch{}}return {schemaVersion:'2.3',day,records,updatedAt:new Date().toISOString()}}
 async function push(){if(!API||syncing)return;syncing=true;try{const r=await fetch(API,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({state:snapshot()})});if(!r.ok)throw Error(`HTTP ${r.status}`);lastRemote=new Date().toISOString();if(status())status().textContent='All ministry systems synced';}catch(e){if(status())status().textContent='Local save · server sync pending';console.warn('FFO central sync failed',e)}finally{syncing=false}}
 function schedule(){if(!ready)return;clearTimeout(timer);timer=setTimeout(push,450);if(status())status().textContent='Saving ministry record…'}
 async function hydrate(){if(!API){ready=true;return}try{const r=await fetch(API);if(!r.ok)throw Error(`HTTP ${r.status}`);const payload=await r.json();const remote=payload?.state;if(remote?.records&&typeof remote.records==='object'){const local=localSnapshot();const localDay=Number(snapshot().day)||1,remoteDay=Number(remote.day)||1;
   // Server record wins when it is at least as advanced; local-only keys are retained.
   if(remoteDay>=localDay){syncing=true;for(const [k,v] of Object.entries(remote.records))originalSet.call(localStorage,k,v);for(const [k,v] of Object.entries(local))if(!(k in remote.records))originalSet.call(localStorage,k,v);syncing=false;}
  }ready=true;if(status())status().textContent='All ministry systems synced';
 }catch(e){ready=true;if(status())status().textContent='Local save · server unavailable';console.warn('FFO remote hydration unavailable',e)}}
 Storage.prototype.setItem=function(k,v){originalSet.call(this,k,v);if(this===localStorage&&(PREFIXES.some(p=>String(k).startsWith(p))||LEGACY.includes(String(k))))schedule()};
 window.FFO_CONNECTION={schedule,push,snapshot,ready:()=>ready,record(type,detail={}){const key='ffoConnectionEventsV23';let a=[];try{a=JSON.parse(localStorage.getItem(key)||'[]')}catch{}a.unshift({id:'CE-'+Date.now(),type,at:new Date().toISOString(),...detail});originalSet.call(localStorage,key,JSON.stringify(a.slice(0,1000)));schedule();return a[0]},async boot(){await hydrate();for(const src of ['app.js','systems.js','ministry-memory.js','score-engine.js','integration.js','gameplay.js','situation-engine.js'])await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=()=>reject(Error('Could not load '+src));document.body.appendChild(s)});schedule()}};
 window.addEventListener('pagehide',()=>{if(ready)push()});
 window.FFO_CONNECTION.boot();
})();
