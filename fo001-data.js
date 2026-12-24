/* FO-001 scenario content. Fictional diplomatic simulation. */
window.FO001_DATA = {
  id: 'FO-001', title: 'Nordic Security Consultation',
  countries: {
    SWE: { name: 'Sweden', leader: 'Karin Lind', goals: ['Establish a regular Nordic consultation mechanism','Secure a visible Swedish leadership role','Keep the format compatible with NATO and EU structures'], redLines: ['No obligations outside existing national and alliance commitments','No Finnish-led process that sidelines Stockholm'], trust: 60, preferences: {formal:2, practical:1, declaration:2}, redLineRules:[{offer:'none',result:'stall'}] },
    NOR: { name: 'Norway', leader: 'Ingrid Solheim', goals: ['Improve practical Nordic security coordination','Keep NATO as the central security framework','Avoid a costly or over-formalized structure'], redLines: ['No competing collective-defence guarantee','No binding security commitment outside NATO'], trust: 60, preferences: {formal:-1, practical:2, declaration:-2}, redLineRules:[{offer:'declaration',result:'refuse'},{commitment:'binding',result:'refuse'}] }
  },
  directors: {
    political: { name:'Markus Aalto', office:'Political Affairs', voice:'Political and strategic', advice:'Move early. A visible Finnish initiative can establish influence, but do not mistake a warm Swedish response for a trilateral agreement.', bias:'Overvalues political momentum and visibility.' },
    security: { name:'Erik Lund', office:'Security Policy', voice:'Direct and security-minded', advice:'Keep the mechanism consultative and explicitly NATO-compatible. A grand declaration creates expectations Finland cannot control.', bias:'Can underestimate the political value of symbolism.' },
    europe: { name:'Johanna Niemi', office:'European Affairs', voice:'Coalition-focused', advice:'Start with practical coordination and build a common text after both partners have shaped it. Avoid presenting a finished Finnish design as a fait accompli.', bias:'Can over-prioritize consensus and lose momentum.' }
  },
  offers: [
    {id:'practical', label:'Practical coordination', description:'Regular official-level consultations, shared agenda and voluntary workstreams.'},
    {id:'formal', label:'Formal consultation mechanism', description:'A recurring ministerial and senior-official format with a published mandate.'},
    {id:'declaration', label:'Joint political declaration', description:'A public declaration establishing a high-profile Nordic security initiative.'},
    {id:'none', label:'No new mechanism', description:'Continue through existing bilateral and NATO channels.'}
  ],
  tones: [ {id:'cooperative',label:'Cooperative'}, {id:'firm',label:'Firm'}, {id:'cautious',label:'Cautious'} ],
  commitments: [ {id:'informal',label:'Informal / non-binding'}, {id:'ministerial',label:'Ministerial political commitment'}, {id:'binding',label:'Binding political commitment'} ]
};
