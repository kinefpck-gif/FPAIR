/* Preferencias públicas de interfaz. Los permisos de cuenta se gestionan por separado. */
(()=>{
 const languages=['es','en','pt','fr','ht'],modes=['system','light','dark'];
 const read=k=>{try{return localStorage.getItem(k)}catch{return null}};
 const write=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
 const media=matchMedia('(prefers-color-scheme: dark)');
 const detected=(navigator.languages||[navigator.language]).map(x=>x.toLowerCase().split('-')[0]).find(x=>languages.includes(x))||'es';
 const savedMode=()=>[read('fpair:mode'),read('fpair:theme'),read('fpair-theme')].find(x=>modes.includes(x))||'system';
 const savedLanguage=()=>languages.includes(read('fpair:language'))?read('fpair:language'):detected;
 let mode=savedMode(),lang=savedLanguage();
 function apply(){
   const dark=mode==='dark'||(mode==='system'&&media.matches);
   document.documentElement.classList.toggle('dark',dark);
   document.documentElement.style.colorScheme=dark?'dark':'light';
   document.querySelector('meta[name="theme-color"]')?.setAttribute('content',dark?'#091c25':'#0E8A82');
   return dark?'dark':'light';
 }
 const api={
   get lng(){return lang},get mode(){return mode},apply,
   set(l,m,persist=true){
     if(languages.includes(l))lang=l;
     if(modes.includes(m))mode=m;
     const theme=apply();
     if(persist){
       write('fpair:language',lang);write('fpair:mode',mode);
       write('fpair:theme',theme);write('fpair-theme',theme);
     }
     window.dispatchEvent(new Event('fpair:changed'));
   }
 };
 window.FpairPreferences=api;
 apply();
 media.addEventListener?.('change',()=>{if(mode==='system')apply()});
 window.addEventListener('pageshow',e=>{if(e.persisted)api.set(savedLanguage(),savedMode(),false)});
 window.addEventListener('storage',e=>{if(e.key==='fpair:mode'||e.key==='fpair:language')api.set(savedLanguage(),savedMode(),false)});
})();
