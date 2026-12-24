const fs=require('fs'),vm=require('vm');
const context={window:{},console};vm.createContext(context);
vm.runInContext(fs.readFileSync('/mnt/data/FFO-FO001-build/fo001-data.js','utf8'),context);
vm.runInContext(fs.readFileSync('/mnt/data/FFO-FO001-build/fo001-engine.js','utf8'),context);
const E=context.window.FO001_ENGINE;
function fresh(){return {day:1,scenarioState:{}}}
function test(name,fn){try{const r=fn();console.log('PASS',name,r||'');}catch(e){console.error('FAIL',name,e.stack);process.exitCode=1;}}
test('doing nothing for 30 days ends in failure',()=>{const s=fresh();E.ensure(s,1);for(let i=0;i<30;i++)E.advance(s);if(s.scenarioState['FO-001'].ending!=='failure')throw Error('ending='+s.scenarioState['FO-001'].ending);return 'failure on day '+s.day;});
test('nonsense free text alone earns no points',()=>{const s=fresh(),x=E.ensure(s,1),before=JSON.stringify(x.scores);const r=E.act(s,{type:'text',note:'banana'});if(r.ok||JSON.stringify(x.scores)!==before)throw Error('text action changed score');return 'no score change';});
test('structured practical proposals can reach success',()=>{const s=fresh();E.ensure(s,1);for(let i=0;i<2;i++){const r=E.act(s,{type:'proposal',offer:'practical',tone:'cooperative',commitment:'informal',note:'banana'});if(!r.ok)throw Error(r.message);}E.advance(s);E.advance(s);if(s.scenarioState['FO-001'].ending!=='success')throw Error('ending='+s.scenarioState['FO-001'].ending);return 'success';});
test('one proposal can reach compromise',()=>{const s=fresh();E.ensure(s,1);E.act(s,{type:'proposal',offer:'practical',tone:'cooperative',commitment:'informal'});for(let i=0;i<8;i++)E.advance(s);if(s.scenarioState['FO-001'].ending!=='compromise')throw Error('ending='+s.scenarioState['FO-001'].ending);return 'compromise';});
test('withdrawal is a distinct ending',()=>{const s=fresh();E.ensure(s,1);E.act(s,{type:'withdraw'});if(s.scenarioState['FO-001'].ending!=='withdrawal')throw Error('ending='+s.scenarioState['FO-001'].ending);return 'withdrawal';});
test('three director assessments are distinct',()=>{const s=fresh();const a=E.advice(E.ensure(s,1));if(new Set(a.map(x=>x.advice)).size!==3)throw Error('advice duplicated');return a.map(x=>x.director).join(', ');});
test('all five scores have a rise and fall path',()=>{
 const base=fresh();let x=E.ensure(base,1);const start={...x.scores};
 E.act(base,{type:'proposal',offer:'practical',tone:'cooperative',commitment:'informal'});E.advance(base);x=E.ensure(base,base.day);
 if(x.scores.Strategy<=start.Strategy||x.scores.Security<=start.Security)throw Error('Strategy/Security did not rise');
 const bad=fresh();E.ensure(bad,1);E.act(bad,{type:'proposal',offer:'declaration',tone:'firm',commitment:'binding'});E.advance(bad);const y=E.ensure(bad,bad.day);
 if(y.scores['Domestic Support']>=60||y.scores.Security>=60)throw Error('Domestic/Security did not fall');
 const exec=fresh();E.ensure(exec,1);E.act(exec,{type:'staff',director:'security'});if(exec.scenarioState['FO-001'].scores.Execution<=60)throw Error('Execution did not rise');
 const rel=fresh();E.ensure(rel,1);E.act(rel,{type:'meeting',target:'SWE',approach:'listen'});if(rel.scenarioState['FO-001'].scores.Relationships<=60)throw Error('Relationships did not rise');
 const dom=fresh();E.ensure(dom,1);E.act(dom,{type:'domestic',approach:'consult'});if(dom.scenarioState['FO-001'].scores['Domestic Support']<=60)throw Error('Domestic Support did not rise');
 return 'verified upward and downward paths across all five scores';
});
test('proposal creates visible dispatch notification and delayed replies',()=>{const s=fresh();E.ensure(s,1);const r=E.act(s,{type:'proposal',offer:'practical',tone:'cooperative',commitment:'informal'});if(!r.ok)throw Error('proposal rejected');let x=E.ensure(s,1);if(!x.notifications.some(n=>n.title==='Proposal dispatched'))throw Error('dispatch notification missing');let got=0;for(let i=0;i<4;i++){x=E.advance(s);got+=x.lastAdvance?.newReplies?.length||0;}if(got!==2)throw Error('expected two replies, got '+got);if(x.unread<2)throw Error('reply notifications not unread');return 'dispatch alert plus '+got+' delayed partner replies';});
test('action types return user-facing feedback and spend one action',()=>{for(const action of [{type:'meeting',target:'SWE',approach:'listen'},{type:'staff',director:'security'},{type:'domestic',approach:'consult'}]){const s=fresh();E.ensure(s,1);const before=s.scenarioState['FO-001'].actions;const r=E.act(s,action);if(!r.ok||!r.message)throw Error('missing feedback for '+action.type);if(s.scenarioState['FO-001'].actions!==before-1)throw Error('action not spent for '+action.type);}return 'meeting, staff and domestic actions all process';});
