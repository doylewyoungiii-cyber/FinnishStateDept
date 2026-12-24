/* FFO v2.5 — persistent cable-originated situation lifecycle. */
(()=>{
 const KEY='ffoSituationCasesV25';
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch{return {}}};
 let cases=read();
 function persist(){localStorage.setItem(KEY,JSON.stringify(cases));window.FFO_CONNECTION?.schedule?.();render();}
 function seed(){(window.FFO_SYSTEMS?.getState?.().cables||[]).forEach(c=>{if(!cases[c.id])cases[c.id]={id:'CASE-'+c.id,cableId:c.id,subject:c.subject,origin:c.from,priority:c.priority||'Normal',stage:'Incoming',createdAt:new Date().toISOString(),recommendations:[],developments:[],tasks:[],meetings:[],outcome:null}});persist()}
 function ensure(id){if(!cases[id]){const c=(window.FFO_SYSTEMS?.getState?.().cables||[]).find(x=>x.id===id);if(c)cases[id]={id:'CASE-'+id,cableId:id,subject:c.subject,origin:c.from,priority:c.priority||'Normal',stage:'Incoming',createdAt:new Date().toISOString(),recommendations:[],developments:[],tasks:[],meetings:[],outcome:null};}return cases[id]}
 function recommend(id,text,decisionId){const c=ensure(id);if(!c)return;c.recommendations.push({id:decisionId||'DIR-'+Date.now(),text,at:new Date().toISOString()});c.stage='Under review';c.developments.push({type:'Ministerial direction',text,at:new Date().toISOString()});
  const lower=text.toLowerCase();let route='staff_assessment',label='Commission staff assessment';
  if(/meet|consult|call|summit|engage/.test(lower)){route='meeting_proposal';label='Prepare diplomatic meeting proposal';c.stage='Active'}
  else if(/reply|respond|note|letter|message|communicat/.test(lower)){route='draft_response';label='Prepare diplomatic response';c.stage='Active'}
  else if(/agreement|negotia|framework|treaty/.test(lower)){route='negotiation';label='Prepare negotiation options';c.stage='Active'}
  else if(/review|assess|report|brief|options|analysis/.test(lower)){route='staff_assessment';label='Prepare requested assessment';c.stage='Active'}
  const task={id:'CASE-T-'+Date.now(),caseId:c.id,title:`${label}: ${c.subject}`,owner:c.origin,due:(window.FFO_SYSTEMS?.getState?.().day||1)+3,status:'Open',priority:c.priority,kind:route};c.tasks.push(task);
  window.FFO_SYSTEMS?.addTask?.(task);window.FFO_LEDGER?.emit('situation_direction',{caseId:c.id,cableId:id,decisionId,route,summary:`${label} commissioned for ${c.subject}.`});window.FFO_MEMORY?.add('commitment',`${label} — ${c.subject}`,{caseId:c.id,cableId:id});persist();return c;
 }
 function addDevelopment(cableId,type,text){const c=ensure(cableId);if(!c)return;c.developments.push({type,text,at:new Date().toISOString()});c.stage='Active';persist()}
 function render(){const host=document.querySelector('#situation-board');if(!host)return;const list=Object.values(cases);const order=['Incoming','Under review','Active','Awaiting outcome','Resolved'];host.innerHTML=order.map(stage=>{const items=list.filter(c=>c.stage===stage);return `<section class="panel" style="margin:12px 0"><div class="panelhead"><h3>${stage} · ${items.length}</h3></div>${items.length?items.map(c=>`<article class="cable"><div class="sc-meta"><span class="pill blue">${esc(c.cableId)}</span><span class="pill amber">${esc(c.priority)}</span></div><b>${esc(c.subject)}</b><p>Origin: ${esc(c.origin)} · ${c.recommendations.length} ministerial directions · ${c.tasks.length} follow-ups</p><p>${esc(c.developments.at(-1)?.text||'Awaiting first ministerial recommendation.')}</p><details><summary>Case history</summary>${c.developments.map(d=>`<p><b>${esc(d.type)}</b> · ${new Date(d.at).toLocaleString()}<br>${esc(d.text)}</p>`).join('')||'<p>No developments recorded.</p>'}</details></article>`).join(''):'<p class="empty-state">No situations at this stage.</p>'}</section>`}).join('')||'<p class="empty-state">No cable-originated situations found.</p>';}
 window.FFO_CASES={all:()=>Object.values(cases),get:id=>cases[id]||null,recommend,addDevelopment,render,refresh:seed};
 document.addEventListener('DOMContentLoaded',()=>{seed();render()});
})();
