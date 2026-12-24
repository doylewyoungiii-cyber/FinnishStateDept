const fs=require('fs'),assert=require('assert');const root=__dirname;const html=fs.readFileSync(root+'/index.html','utf8'),js=fs.readFileSync(root+'/app.js','utf8'),css=fs.readFileSync(root+'/styles.css','utf8');
assert.strictEqual((html.match(/id="advance-day"/g)||[]).length,1,'one shared day advance');
for(const v of ['overview','missions','briefing','countries','personnel','inbox','archive','record'])assert(html.includes(`data-view="${v}"`),`navigation view ${v}`);
assert((js.match(/'OP-\d{3}'/g)||[]).length>=10,'ten seeded operations');
assert(js.includes('function nextMission()'),'replacement mission generator');assert(js.includes('countrySeed')&&js.includes('trust'),'country trust scoring');assert(js.includes('function closeMission'),'mission closure/archive');assert(js.includes('localStorage.setItem(\'britishSISCampaignV5\''),'persistent local campaign');
assert(!/finland|finnish|helsinki|ulkoministeriö/i.test(html+js+css),'no Finnish remnants');assert(css.includes('.case-columns')&&css.includes('@media'),'responsive case UI');console.log('All British SIS campaign structural tests passed.');
