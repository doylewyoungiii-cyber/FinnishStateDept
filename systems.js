
/* Finnish Foreign Office 1.3 — six connected systems.
   This client-side release preserves the existing v1.2 chat and campaign code.
   Persistent data is stored locally until a server-side state service is configured. */
(() => {
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const KEY = 'ffoSystemsV13';
  const seed = {
    day: 1, date: '2026-12-22', cables: [], agreements: [], meetings: [], tasks: [],
    events: [{day:1,type:'SYSTEM',title:'Foreign Office simulation opened',body:'The ministry begins its first day. Staff, missions and foreign governments operate on their own institutional timelines.'}],
    history: []
  };
  let data;
  try { data = {...seed, ...JSON.parse(localStorage.getItem(KEY) || '{}')}; } catch { data = {...seed}; }
  const API = window.FFO_BACKEND_CONFIG?.stateEndpoint || '';
  let syncTimer = null;
  const persist = () => { localStorage.setItem(KEY, JSON.stringify(data)); if(API){ clearTimeout(syncTimer); syncTimer=setTimeout(syncRemote,700); } };
  async function syncRemote(){
    try { const r=await fetch(API,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({state:data})}); if(!r.ok) throw new Error(`State sync ${r.status}`); const s=await r.json(); const el=document.querySelector('#ffo-sync-status'); if(el)el.textContent='Server synced'; }
    catch(e){const el=document.querySelector('#ffo-sync-status');if(el)el.textContent='Local save · server sync pending';}
  }
  async function loadRemote(){
    if(!API)return;
    try { const r=await fetch(API); if(!r.ok)return; const remote=await r.json(); if(remote?.state && Number(remote.state.day)>=Number(data.day)){data={...data,...remote.state};localStorage.setItem(KEY,JSON.stringify(data));renderAllSystems();} const el=document.querySelector('#ffo-sync-status');if(el)el.textContent='Server synced'; }
    catch(e){const el=document.querySelector('#ffo-sync-status');if(el)el.textContent='Local save · server unavailable';}
  }
  const countries = [
    {id:'FIN',name:'Finland',region:'Nordic',capital:'Helsinki',form:'Parliamentary republic',profile:'A Nordic state and member of the European Union and NATO. Its foreign policy combines national defence, European cooperation, Nordic relationships and support for the rules-based international order.',interests:['National sovereignty and territorial security','Nordic and Baltic cooperation','EU influence and transatlantic relations','Resilience of critical infrastructure'],relations:'Home country · Ministry headquarters',sources:[['CIA World Factbook archive','https://www.cia.gov/the-world-factbook/'],['Statistics Finland','https://stat.fi/en/'],['Finnish Ministry for Foreign Affairs','https://um.fi/frontpage']]},
    {id:'SWE',name:'Sweden',region:'Nordic',capital:'Stockholm',form:'Constitutional monarchy · parliamentary democracy',profile:'A close Nordic neighbour with extensive economic, social and security ties to Finland. Swedish policy is shaped by Baltic security, European cooperation and transatlantic defence relationships.',interests:['Nordic and Baltic security','Defence-industrial cooperation','Critical infrastructure resilience','EU and NATO coordination'],relations:'Close bilateral partner · active consultation',sources:[['Government Offices of Sweden','https://www.government.se/'],['Statistics Sweden','https://www.scb.se/en/'],['CIA World Factbook archive','https://www.cia.gov/the-world-factbook/']]},
    {id:'NOR',name:'Norway',region:'Nordic',capital:'Oslo',form:'Constitutional monarchy · parliamentary democracy',profile:'A Nordic and NATO ally with major interests in the North Atlantic, Arctic, energy markets and regional security. Norway is not an EU member but participates in the European Economic Area.',interests:['Arctic and High North affairs','Energy security and maritime infrastructure','Nordic defence cooperation','North Atlantic security'],relations:'Close Nordic and NATO partner',sources:[['Government of Norway','https://www.regjeringen.no/en/'],['Statistics Norway','https://www.ssb.no/en/'],['CIA World Factbook archive','https://www.cia.gov/the-world-factbook/']]},
    {id:'EST',name:'Estonia',region:'Europe',capital:'Tallinn',form:'Parliamentary republic',profile:'A Baltic and EU/NATO partner with close historical, linguistic, digital and security connections to Finland. Maritime links across the Gulf of Finland are strategically important.',interests:['Baltic Sea security','Cybersecurity and digital government','Regional resilience','EU and NATO coordination'],relations:'Close Baltic partner',sources:[['Government of Estonia','https://www.valitsus.ee/en'],['Statistics Estonia','https://www.stat.ee/en'],['CIA World Factbook archive','https://www.cia.gov/the-world-factbook/']]},
    {id:'UKR',name:'Ukraine',region:'Europe',capital:'Kyiv',form:'Semi-presidential republic',profile:'A central European security partner whose sovereignty, territorial integrity and relationship with European institutions are major issues for Finnish and wider European diplomacy.',interests:['Sovereignty and territorial integrity','Security assistance and reconstruction','EU integration','Accountability and durable peace'],relations:'Priority partner · active political engagement',sources:[['Government of Ukraine','https://www.kmu.gov.ua/en'],['Ministry of Foreign Affairs of Ukraine','https://mfa.gov.ua/en'],['CIA World Factbook archive','https://www.cia.gov/the-world-factbook/']]},
    {id:'RUS',name:'Russia',region:'Eurasia',capital:'Moscow',form:'Federal semi-presidential republic (constitutional description)',profile:'Finland’s large eastern neighbour. The relationship is affected by the war against Ukraine, sanctions, border security, regional military posture and the limited channels that remain available for diplomatic and consular matters.',interests:['Border and regional security','Sanctions and diplomatic coordination','Consular issues','Risk reduction and crisis communication'],relations:'Restricted relationship · limited official contact',sources:[['Government of the Russian Federation','http://government.ru/en/'],['UN Data','https://data.un.org/'],['CIA World Factbook archive','https://www.cia.gov/the-world-factbook/']]},
    {id:'DEU',name:'Germany',region:'Europe',capital:'Berlin',form:'Federal parliamentary republic',profile:'A major EU and NATO partner with significant influence in European economic, industrial, defence and institutional policy.',interests:['EU policy and competitiveness','European security and defence','Industrial and energy transition','Support for Ukraine'],relations:'Major EU and NATO partner',sources:[['Federal Government of Germany','https://www.bundesregierung.de/breg-en'],['Destatis','https://www.destatis.de/EN/Home/_node.html'],['CIA World Factbook archive','https://www.cia.gov/the-world-factbook/']]},
    {id:'FRA',name:'France',region:'Europe',capital:'Paris',form:'Semi-presidential republic',profile:'A major EU and NATO state with global diplomatic reach, a permanent UN Security Council seat and significant defence and industrial capabilities.',interests:['EU strategic direction','European defence cooperation','Multilateral diplomacy','Trade and industrial partnerships'],relations:'Major EU and NATO partner',sources:[['French Government','https://www.gouvernement.fr/en'],['INSEE','https://www.insee.fr/en/accueil'],['CIA World Factbook archive','https://www.cia.gov/the-world-factbook/']]},
    {id:'USA',name:'United States',region:'North America',capital:'Washington, D.C.',form:'Federal presidential republic',profile:'A central transatlantic security, economic and diplomatic partner. US policy and congressional decisions can materially affect European security, trade and technology cooperation.',interests:['Transatlantic security','NATO and regional deterrence','Technology and trade','Arctic and North Atlantic affairs'],relations:'Strategic partner · active embassy channel',sources:[['White House','https://www.whitehouse.gov/'],['US Department of State','https://www.state.gov/'],['CIA World Factbook archive','https://www.cia.gov/the-world-factbook/']]},
    {id:'GBR',name:'United Kingdom',region:'Europe',capital:'London',form:'Constitutional monarchy · parliamentary system',profile:'A European security and NATO partner with substantial diplomatic, intelligence, financial and defence-industrial reach.',interests:['European and North Atlantic security','Defence cooperation','Trade and technology','Ukraine policy'],relations:'Close European security partner',sources:[['UK Government','https://www.gov.uk/'],['Office for National Statistics','https://www.ons.gov.uk/'],['CIA World Factbook archive','https://www.cia.gov/the-world-factbook/']]},
    {id:'CHN',name:'China',region:'Asia-Pacific',capital:'Beijing',form:'One-party socialist republic',profile:'A major global economic and diplomatic actor. Finnish engagement involves trade, technology, supply-chain resilience, EU policy and the wider strategic relationship between China and Europe.',interests:['Trade and investment','Critical technology and supply chains','EU-China relations','Multilateral governance'],relations:'Complex major-power relationship · active diplomatic channel',sources:[['Ministry of Foreign Affairs of China','https://www.mfa.gov.cn/eng/'],['National Bureau of Statistics of China','https://www.stats.gov.cn/english/'],['CIA World Factbook archive','https://www.cia.gov/the-world-factbook/']]},
    {id:'JPN',name:'Japan',region:'Asia-Pacific',capital:'Tokyo',form:'Constitutional monarchy · parliamentary system',profile:'A technologically advanced partner with interests in rules-based trade, maritime security, innovation and cooperation between like-minded democracies.',interests:['Technology and innovation','Rules-based international order','Trade and investment','Security dialogue'],relations:'Partner · developing cooperation',sources:[['Ministry of Foreign Affairs of Japan','https://www.mofa.go.jp/'],['Statistics Bureau of Japan','https://www.stat.go.jp/english/'],['CIA World Factbook archive','https://www.cia.gov/the-world-factbook/']]},
    {id:'BEL',name:'Belgium / EU',region:'Europe',capital:'Brussels',form:'Federal parliamentary constitutional monarchy · EU institutional seat',profile:'Belgium hosts key EU and NATO institutions in Brussels. Finnish diplomacy there involves both bilateral relations and engagement with European institutions.',interests:['EU institutional coordination','Sanctions and common foreign policy','European security','Coalition-building'],relations:'Essential EU institutional channel',sources:[['Belgian Government','https://www.belgium.be/en'],['European Union','https://european-union.europa.eu/'],['CIA World Factbook archive','https://www.cia.gov/the-world-factbook/']]}
  ];
  // Import existing v1.2 campaign records so the new modules are connected to the established game.
  try {
    if (typeof state !== 'undefined' && Array.isArray(state.agreements)) {
      data.agreements = [...state.agreements, ...data.agreements.filter(x=>!state.agreements.some(y=>y.id===x.id))];
    }
    if (typeof cables !== 'undefined' && Array.isArray(cables)) {
      data.cables = [...cables.map(c=>({id:c.id,day:1,country:c.country||'Simulation desk',from:c.from||'Embassy / Ministry',classification:c.classification||'INTERNAL',subject:c.subject,body:c.body,reviewed:!!(typeof state!=='undefined'&&state.reviewed?.includes(c.id))})), ...data.cables.filter(x=>!cables.some(y=>y.id===x.id))];
    }
  } catch (err) { /* keep the new systems usable if the legacy records are unavailable */ }
  const today = () => `Day ${String(data.day).padStart(3,'0')} · ${data.date}`;
  const dateAdvance = () => { const d = new Date(data.date+'T12:00:00Z'); d.setUTCDate(d.getUTCDate()+1); data.date=d.toISOString().slice(0,10); };
  const log = (type,title,body) => { data.events.unshift({day:data.day,type,title,body}); data.events=data.events.slice(0,60); };
  function countryCard(c){return `<article class="scenario-card"><div class="sc-meta"><span class="pill blue">${c.id}</span><span class="pill gray">${c.region}</span></div><h3>${esc(c.name)}</h3><p>${esc(c.capital)} · ${esc(c.form)}</p><button class="review" data-country="${c.id}">Open dossier →</button></article>`;}
  function renderCountries(){
    const q=($('#country-search')?.value||'').toLowerCase(), r=$('#country-region')?.value||'all';
    const list=countries.filter(c=>(r==='all'||c.region===r)&&[c.name,c.capital,c.region,c.profile,...c.interests].join(' ').toLowerCase().includes(q));
    $('#country-list').innerHTML=list.map(countryCard).join('')||'<p class="empty-state">No countries match that search.</p>';
  }
  function openCountry(id){
    const c=countries.find(x=>x.id===id); if(!c)return;
    const relatedCables=data.cables.filter(x=>(x.country||'').toLowerCase()===c.name.toLowerCase());
    const relatedAgreements=data.agreements.filter(x=>(x.parties||'').toLowerCase().includes(c.name.toLowerCase()));
    $('#country-detail').innerHTML=`<div class="panelhead"><div><small>COUNTRY DOSSIER · ${c.id}</small><h3>${esc(c.name)}</h3></div><span class="pill blue">${esc(c.region)}</span></div><div class="goal-item"><b>Capital</b> &nbsp; ${esc(c.capital)}</div><div class="goal-item"><b>Political system</b> &nbsp; ${esc(c.form)}</div><h4>Strategic overview</h4><p>${esc(c.profile)}</p><h4>Diplomatic interests</h4><ul>${c.interests.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h4>Finland relationship</h4><p>${esc(c.relations)}</p><h4>Reference sources</h4><div class="cable-list">${c.sources.map(s=>`<div class="cable"><b>${esc(s[0])}</b><p><a href="${esc(s[1])}" target="_blank" rel="noopener">Open official / reference source ↗</a></p></div>`).join('')}</div><p class="micro-note">This is a structured baseline profile. Check linked sources for current officeholders, statistics and policy changes. The profile does not claim that the source links have been checked today.</p><div class="scenario-actions"><button class="primary" data-country-cable="${c.id}">Create diplomatic cable</button><button class="secondary" data-country-meeting="${c.id}">Schedule consultation</button></div><h4>Related simulation records</h4><p>${relatedCables.length} cable(s) · ${relatedAgreements.length} agreement(s)</p>`;
    $('#country-detail').dataset.country=id;
  }
  function renderCableSystem(){
    const list=data.cables;
    $('#sim-unread').textContent=list.filter(x=>!x.reviewed).length;
  }
  function renderMeetings(){
    const list=data.meetings.slice().sort((a,b)=>a.day-b.day);
    $('#meeting-list').innerHTML=list.map(m=>`<div class="cable"><b>${esc(m.title)}</b><p>${esc(m.participants)} · ${esc(m.format)} · Day ${m.day}</p><small>${esc(m.owner)} · ${esc(m.status||'Scheduled')}</small><p>${esc(m.purpose)}</p><button class="link" data-meeting-done="${m.id}">Mark completed →</button></div>`).join('')||'<p class="empty-state">No meetings scheduled.</p>';
  }
  function renderAdmin(){
    $('#admin-workload').innerHTML=data.tasks.map(t=>`<div class="cable"><b>${esc(t.title)}</b><p>${esc(t.owner)} · Due day ${t.due} · ${esc(t.priority)}</p><small>${esc(t.disposition)} · ${esc(t.status)}</small><p>${esc(t.notes)}</p><button class="link" data-task-complete="${t.id}">Mark complete →</button></div>`).join('')||'<p class="empty-state">No delegated assignments.</p>';
    $('#admin-history').innerHTML=data.history.map(h=>`<div class="decision-entry"><b>${esc(h.title)}</b><p>${esc(h.body)}</p><small>Day ${h.day}</small></div>`).join('')||'<p class="empty-state">No administrative history yet.</p>';
  }
  function renderSimulation(){
    $('#sim-day').textContent=String(data.day).padStart(3,'0'); $('#sim-day-pill').textContent=today(); $('#sim-date').textContent=data.date;
    $('#sim-deadlines').textContent=data.tasks.filter(t=>t.status==='Open'&&t.due<=data.day).length;
    $('#sim-negotiations').textContent=data.agreements.filter(a=>['Exploratory','Negotiating'].includes(a.status)).length;
    $('#sim-log').innerHTML=data.events.slice(0,12).map(e=>`<div class="activity-row"><div class="activity-icon">◈</div><div><b>${esc(e.title)}</b><p>${esc(e.body)}</p><small>DAY ${String(e.day).padStart(3,'0')} · ${esc(e.type)}</small></div></div>`).join('');
    const risks=[...data.tasks.filter(t=>t.status==='Open'&&t.due<=data.day).map(t=>({title:t.title,body:`Overdue · ${t.owner}`})),...data.meetings.filter(m=>m.status==='Scheduled'&&m.day<data.day).map(m=>({title:m.title,body:'Meeting date passed without completion'}))];
    $('#sim-at-risk').innerHTML=risks.map(x=>`<div class="cable"><b>${esc(x.title)}</b><p>${esc(x.body)}</p></div>`).join('')||'<p class="empty-state">No overdue assignments or missed meetings.</p>';
    $('#sim-unread').textContent=data.cables.filter(x=>!x.reviewed).length;
    $('#sim-negotiations').textContent=data.agreements.filter(a=>['Exploratory','Negotiating'].includes(a.status)).length;
  }
  function advanceDay(){
    data.day++; dateAdvance(); log('DAILY TURN','Day advanced',`The ministry enters ${today()}. Foreign counterparts, missions and domestic offices continue their work.`);
    // Delegated routine work can progress without ministerial micromanagement.
    data.tasks.forEach(t=>{
      if(t.status!=='Open')return;
      if(t.disposition==='Delegated' && data.day>t.createdDay && t.priority==='Routine' && !t.progressed){
        t.progressed=true; log('STAFF ACTIVITY',`${t.owner} reports progress`,`${t.title}: initial work has begun. A completed deliverable still requires a staff update.`);
      }
      if(data.day>t.due && t.status==='Open') log('DEADLINE',`Overdue: ${t.title}`,`${t.owner} has not marked this assignment complete. The item remains on the ministerial register.`);
    });
    data.meetings.forEach(m=>{if(m.status==='Scheduled'&&m.day<data.day){m.status='Missed / follow-up required';log('DIPLOMATIC CALENDAR',`Meeting window passed: ${m.title}`,`No completion was recorded. The relevant office should seek a new date or explain the omission.`);}});
    // A restrained, rotating fictional event stream keeps the world active without claiming real news.
    const eventPool=[
      ['NORDIC WATCH','Stockholm requests a clearer Finnish agenda','The Swedish side asks whether the proposed consultation should focus on strategic dialogue, operational cooperation or political coordination.'],
      ['EU WATCH','Brussels begins preparing a coordination round','The Finnish Permanent Representation requests initial guidance on which policy files should receive ministerial attention.'],
      ['MISSION REPORT','An embassy requests ministerial guidance','A mission reports that its host ministry is willing to discuss a new bilateral workstream, but asks Finland to define the intended scope.'],
      ['ECONOMIC DIPLOMACY','Business groups seek policy clarity','A Finnish industry association asks the ministry to clarify how it should interpret current trade and strategic-risk priorities.'],
      ['SECURITY POLICY','A regional resilience issue enters the agenda','The Security Policy Directorate recommends a cross-government review and asks whether it should prepare options for ministerial consideration.'],
      ['MULTILATERAL','A partner proposes a joint statement','The Global Affairs Directorate receives an exploratory proposal and requests authority to begin informal drafting.']
    ];
    const ev=eventPool[(data.day-2)%eventPool.length]; log(ev[0],ev[1],ev[2]);
    // Seed an incoming cable from each new event so the systems connect.
    const incoming={id:'SIM-'+String(data.day).padStart(3,'0'),day:data.day,country:'Simulation desk',from:'Foreign Office Situation Room',classification:'INTERNAL',subject:ev[1],body:ev[2],reviewed:false};data.cables.unshift(incoming);try{cables.unshift({id:incoming.id,from:incoming.from,subject:incoming.subject,date:`Day ${data.day}`,priority:'Medium',body:incoming.body,scenario:'',recommendation:'Review and assign the appropriate directorate.'});}catch{}
    persist(); renderAllSystems();
  }
  function renderAllSystems(){
    try {
      if (typeof state !== 'undefined' && Array.isArray(state.agreements)) {
        const known=new Set(data.agreements.map(x=>x.id));
        state.agreements.forEach(a=>{if(!known.has(a.id))data.agreements.push(a);});
      }
    } catch {}
    renderCountries();renderMeetings();renderAdmin();renderSimulation();renderCableSystem();
  }
  document.addEventListener('click',e=>{
    const c=e.target.closest('[data-country]'); if(c){openCountry(c.dataset.country);return;}
    const cb=e.target.closest('[data-country-cable]'); if(cb){const country=countries.find(x=>x.id===cb.dataset.countryCable);const draft={id:'C-'+Date.now(),day:data.day,country:country.name,from:'Ministerial country desk',classification:'INTERNAL',subject:`${country.name}: request for reporting`,body:`Please prepare a current diplomatic assessment of ${country.name}, covering political developments, bilateral relations, economic issues and relevant security considerations. Distinguish confirmed facts from assessment.`,reviewed:false};data.cables.unshift(draft);try{cables.unshift({id:draft.id,from:draft.from,subject:draft.subject,date:`Day ${data.day}`,priority:'High',body:draft.body,scenario:'',recommendation:'Awaiting ministerial direction.'});}catch{}persist();renderAllSystems();alert('Draft tasking cable added to the simulation cable register.');return;}
    const mt=e.target.closest('[data-country-meeting]'); if(mt){const country=countries.find(x=>x.id===mt.dataset.countryMeeting);$('#meeting-title').value=`Bilateral consultation: ${country.name}`;$('#meeting-participants').value=`${country.name} Ministry of Foreign Affairs`;$('#meeting-purpose').value=`Discuss Finland–${country.name} relations, current priorities and possible areas for practical cooperation.`;document.querySelector('[data-view="meetings"]').click();return;}
    const done=e.target.closest('[data-meeting-done]'); if(done){const m=data.meetings.find(x=>x.id===done.dataset.meetingDone);if(m){m.status='Completed';log('MEETING',`Meeting completed: ${m.title}`,`Recorded as completed. Add a cable or ministerial decision to capture the outcome.`);persist();renderAllSystems();}return;}
    const task=e.target.closest('[data-task-complete]');if(task){const t=data.tasks.find(x=>x.id===task.dataset.taskComplete);if(t){t.status='Complete';data.history.unshift({day:data.day,title:`Completed: ${t.title}`,body:`${t.owner} assignment marked complete.`});persist();renderAllSystems();}return;}
  });
  $('#country-search')?.addEventListener('input',renderCountries); $('#country-region')?.addEventListener('change',renderCountries);
  $('#advance-day')?.addEventListener('click',()=>{if(confirm(`Advance the simulation from Day ${data.day} to Day ${data.day+1}? This cannot be undone.`))advanceDay();});
  $('#meeting-form')?.addEventListener('submit',e=>{e.preventDefault();data.meetings.push({id:'M-'+Date.now(),title:$('#meeting-title').value.trim(),participants:$('#meeting-participants').value.trim(),day:Number($('#meeting-day').value),format:$('#meeting-format').value,owner:$('#meeting-owner').value,purpose:$('#meeting-purpose').value.trim(),status:'Scheduled'});log('MEETING SCHEDULED',$('#meeting-title').value.trim(),`Scheduled for Day ${$('#meeting-day').value}.`);persist();e.target.reset();renderAllSystems();});
  $('#admin-form')?.addEventListener('submit',e=>{e.preventDefault();const t={id:'T-'+Date.now(),title:$('#admin-title').value.trim(),owner:$('#admin-owner').value,due:Number($('#admin-due').value),priority:$('#admin-priority').value,disposition:$('#admin-disposition').value,notes:$('#admin-notes').value.trim(),status:'Open',createdDay:data.day};data.tasks.unshift(t);data.history.unshift({day:data.day,title:`Task assigned: ${t.title}`,body:`Assigned to ${t.owner}. ${t.disposition}.`});log('TASKING',t.title,`Assigned to ${t.owner}; due Day ${t.due}.`);persist();e.target.reset();renderAllSystems();});
  // Hook legacy cable/agreement records into the shared systems state without replacing their existing UI.
  window.FFO_SYSTEMS = {getState:()=>data, countries, advanceDay, addCable:c=>{data.cables.unshift({...c,id:c.id||'C-'+Date.now(),day:data.day,reviewed:false});persist();renderAllSystems();}, addAgreement:a=>{data.agreements.unshift(a);persist();renderAllSystems();}};
  // Keep country and daily simulation panels current when opened.
  document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>{if(['countries','simulation','meetings','administration'].includes(b.dataset.view))renderAllSystems();}));
  renderAllSystems(); loadRemote();
})();
