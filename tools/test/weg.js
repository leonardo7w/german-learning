// The way through the course and the menu on the hub: STAND.empfehlung() with made-up learners, without a browser.
const {ROOT}=require('./lib');
module.exports=async(t,T)=>{
  const S=require(ROOT+'assets/fortschritt.js'), D=globalThis.DG; globalThis.DG={}; delete require.cache[require.resolve(ROOT+'games/data/training/index.js')]; require(ROOT+'games/data/training/index.js'); const K=S.kursAus(globalThis.DG.kurs); globalThis.DG=D;
  const HEUTE='2027-03-10', tag=n=>new Date(Date.UTC(2027,2,10)+n*864e5).toISOString().slice(0,10), spaet=[13,14,10], erster=K.filter(k=>!spaet.includes(k.z)), zweiter=K.filter(k=>spaet.includes(k.z)), teile=[...new Set(K.map(k=>k.z))];
  // A learner: lessons finished in this order, one a day, the last one „vor“ days ago, 9 of 10 right, each practised with ★ right after it.
  const lerner=(lektionen,{vor=1,stern=1,d={}}={})=>{ const x={'deutschgame:training:best':{},...d};
    lektionen.forEach((k,i)=>{ const zu=tag(i-lektionen.length+1-vor)+' 07:'; x['deutsch:lektion:'+k.slug]={v:1,n:10,zu:zu+'30',a:Object.fromEntries([...Array(10)].map((_,j)=>['q'+j,{k:j?1:0}]))};
      if(k.t&&stern){ x['deutsch:verlauf:uebung:'+k.t]={v:1,zu:zu+'45',z:'11111111'}; for(let l=0;l<stern;l++) x['deutschgame:training:best'][k.t+':'+l]=100; } }); return x; };
  const rat=(x,heute=HEUTE)=>S.empfehlung(k=>x[k]||null,K,heute), is=(e,m,c)=>T(c,'weg: '+m+': '+JSON.stringify(e.map(x=>[x.art,x.nr||x.name||x.n]))), arten=e=>e.filter(x=>!x.weg).map(x=>x.art).join();
  const ziel=e=>(e[0].links[0][0].match(/lessons\/\d+-(.+)\.html/)||[])[1];
  let e;

  e=rat({}); is(e,'a new learner sees the first lesson and nothing else',e.length===1&&e[0].art==='start'&&ziel(e)===K[0].slug&&/&l=2$/.test(e[0].links[1][0]));
  // the way: one lesson after the other, as the hub says, until the course is finished
  { const da=[], n=[]; let x=lerner([]);
    for(let i=0;i<K.length*2+40;i++){ e=rat(x); if(!e.length||!e[0].weg) break; if(e[0].art==='stopp'){ x['deutschgame:training:best']['z'+e[0].z]=80; n.push(e[0].z); continue; }
      const k=K.find(k=>k.slug===ziel(e)); if(!k||da.includes(k)){ is(e,'step '+i+' leads nowhere new',false); break; } da.push(k); const b=Object.fromEntries(n.map(z=>['z'+z,80])); x=lerner(da); Object.assign(x['deutschgame:training:best'],b); }
    is(e,'the way does not reach every lesson ('+da.length+' of '+K.length+')',da.length===K.length); is(e,'the way does not pass every checkpoint: '+n,n.length===teile.length&&new Set(n).size===n.length);
    const folge=da.map(k=>spaet.includes(k.z)?'z':'e').join(''), i=folge.lastIndexOf('z'); T(folge.slice(0,i+1)==='eeez'.repeat(zweiter.length),'weg: after three lessons of the main way comes one of the second: '+folge);
    [erster,zweiter].forEach((w,j)=>T(da.filter(k=>w.includes(k)).every((k,i)=>k===w[i]),'weg: way '+(j+1)+' is not in the order of the course')); is(rat(x),'course finished: no way forward',!rat(x).some(y=>y.weg)); }
  // jumps
  e=rat(lerner([...erster.slice(0,24),zweiter[9]])); is(e,'a jump to a later speaking lesson moves the way',ziel(e)===erster[24].slug&&!e[0].ab);
  e=rat(lerner([...erster.slice(0,5),erster[60]])); is(e,'a jump inside the main way moves the way',e.naechste.slug===zweiter[0].slug&&e[0].links.some(([h])=>h===erster[5].href));
  e=rat(lerner(erster.slice(0,3))); is(e,'the second way comes „zur Abwechslung“, the other one as a link',e[0].ab&&ziel(e)===zweiter[0].slug&&e[0].links[1][0]===erster[3].href&&S.satz(e[0]).join('').startsWith('Zur Abwechslung'));
  // known without the lesson: the star of ★★
  { const x=lerner(erster.slice(0,2)); x['deutschgame:training:best'][erster[2].t+':1']=75; e=rat(x); is(e,'the star of level ★★ does not skip a lesson',ziel(e)===erster[3].slug); x['deutschgame:training:best'][erster[2].t+':1']=60; e=rat(x); is(e,'60 % skip a lesson, or the question comes twice',ziel(e)===erster[2].slug&&e[0].links.length===1); }
  // practice after the lesson, checkpoint after the part
  e=rat(lerner(erster.slice(0,2),{stern:0})); is(e,'a finished lesson leads to its practice',e[0].art==='ueben'&&e[0].slug===erster[1].slug&&e[0].links.length===2);
  { const x=lerner(erster.slice(0,2)); x['deutschgame:training:best']={}; x['deutsch:verlauf:uebung:'+erster[1].t].zu='2027-01-01 10:00'; e=rat(x); is(e,'„Kann ich das schon?“ before the lesson counts as its practice',e[0].art==='ueben'); }
  { const l=lerner(erster.filter(k=>k.z===teile[0])); e=rat(l); is(e,'a finished part leads to its checkpoint',e[0].art==='stopp'&&e[0].links[0][0].endsWith('?z='+teile[0])&&!arten(e).includes('pruefung')); l['deutschgame:training:best']['z'+teile[0]]=50; e=rat(l); is(e,'a checkpoint that was tried stands in the way',e[0].art==='weiter'); }
  // the menu: what was done today is gone
  { const x=lerner(erster.slice(0,2),{vor:0}); e=rat(x); is(e,'the day of the lesson: speaking and challenge',arten(e)==='reden,challenge'); x['deutschgame:reden:zeit']={s:30,n:1,t:HEUTE}; x['deutschgame:challenge:days']={[HEUTE]:[1,1,1,0,1]}; e=rat(x); is(e,'done today, but still in the menu',arten(e)===''); }
  { const x=lerner(erster.slice(0,2),{vor:0}); x['deutsch:lektion:'+erster[1].slug].um={sprich:'gut',sprichZu:HEUTE+' 08:00'}; e=rat(x); is(e,'spoken in the lesson today, but still in the menu',arten(e)==='challenge'); }
  { const x=lerner([erster[0]],{vor:2}); e=rat(x); is(e,'★★ after two days',e.some(y=>y.art==='stufe'&&y.i===1&&y.links[0][0].endsWith('t='+erster[0].t+'&l=2'))); is(rat(lerner([erster[0]],{vor:1})),'★★ too early',!arten(rat(lerner([erster[0]],{vor:1}))).includes('stufe'));
    x['deutschgame:training:stufe']={t:HEUTE}; is(rat(x),'a second star on the same day',!arten(rat(x)).includes('stufe')); is(rat(x,tag(1)),'no star on the next day',arten(rat(x,tag(1))).includes('stufe')); is(rat(lerner([erster[0]],{vor:9,stern:2})),'★★★ before ten days',!arten(rat(lerner([erster[0]],{vor:9,stern:2}))).includes('stufe')); e=rat(lerner([erster[0]],{vor:10,stern:2})); is(e,'★★★ after ten days',e.some(y=>y.art==='stufe'&&y.i===2)); }
  { const x=lerner(erster.slice(0,9),{vor:3}); x['deutsch:verlauf:uebung:'+erster[4].t].z='110000000000'; const zwei=[0,1].map(d=>arten(rat(x,tag(d)))); T(zwei.some(a=>/wackelt/.test(a)&&!/pruefung/.test(a))&&zwei.some(a=>/pruefung/.test(a)&&!/wackelt/.test(a)),'weg: „Das wackelt“ and the next star do not take turns: '+zwei.join(' | ')); }
  // repetition: due today, refreshers, done today
  { const x=lerner([erster[0]]), t0=erster[0].t, set=(n,b,d)=>{ x['deutschgame:training']=Object.fromEntries([...Array(n)].map((_,i)=>[t0+'.'+(i+1),b])); x['deutschgame:training:due']=Object.fromEntries([...Array(n)].map((_,i)=>[t0+'.'+(i+1),d])); };
    set(3,1,tag(-1)); is(rat(x),'three mistakes of yesterday',rat(x).some(y=>y.art==='heute'&&y.n===3)); set(3,1,HEUTE); is(rat(x),'mistakes of today are not due today',!/heute|frisch/.test(arten(rat(x)))); set(20,5,tag(-1)); is(rat(x),'refreshers, nothing due',rat(x).some(y=>y.art==='frisch'&&y.n===12));
    set(5,5,tag(-1)); is(rat(x),'five refreshers are too few',!arten(rat(x)).includes('frisch')); set(20,5,tag(-1)); x['deutschgame:training:heute']={t:HEUTE}; is(rat(x),'repeated today, but still in the menu',!/heute|frisch/.test(arten(rat(x)))); }
  // every line has words
  [{art:'heute',n:1},{art:'frisch',n:8},{art:'stufe',i:1,name:'x'},{art:'pruefung',nr:2},{art:'wackelt',name:'x',r:1,n:8},{art:'reden'},{art:'challenge'}].forEach(y=>{ const z=S.zeile(y); T(z.length===3&&z.every(Boolean)&&!/undefined|NaN/.test(z.join()),'weg: the line „'+y.art+'“ has no text: '+z); });
  ['start','offen','ueben','stopp','weiter','wackelt'].forEach(a=>{ const z=S.satz({art:a,nr:'03',name:'x',n:2,r:1}).join(''); T(/\.$/.test(z)&&!/undefined|NaN/.test(z),'weg: the sentence „'+a+'“ is wrong: '+z); });
};
