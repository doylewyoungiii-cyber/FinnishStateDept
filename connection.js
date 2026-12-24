/* Ordered, same-origin script loader for the plain-JavaScript GitHub Pages build. */
(async function loadForeignOffice(){
  const files=['chat-config.js','fo001-data.js','fo001-engine.js','app.js'];
  for(const file of files){
    await new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src=file;
      script.async=false;
      script.onload=resolve;
      script.onerror=()=>reject(new Error('Unable to load '+file));
      document.body.appendChild(script);
    });
  }
  document.documentElement.dataset.foreignOfficeReady='true';
})().catch(error=>{
  console.error('Finnish Foreign Office failed to initialize:',error);
  const notice=document.createElement('div');
  notice.className='load-error';
  notice.textContent='The simulation could not load. Refresh the page or check that all dashboard files were uploaded.';
  document.body.prepend(notice);
});
