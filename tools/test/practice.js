// Plays every exercise of every practice pack twice, once right and once wrong: verdict, stars, width. The clock is moved instead of waiting.
// Then the way between hub, practice and checkpoint: „Kann ich das schon?“, the star of a part, one star a day (the rules themselves: weg.js).
const {course,NUR}=require('./lib');
// In every page: tippe(element) taps and moves the clock (a screen ignores taps right after it appeared), loese(exercise, right) answers the one on the screen.
const helfer=()=>{ const D=Date.now, $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], html=s=>{ const d=document.createElement('div'); d.innerHTML=s; return d.innerHTML; }, word=e=>e.innerHTML.replace(/<kbd>.*?<\/kbd>/,''); let shift=0; Date.now=()=>D()+shift;
  const click=window.tippe=e=>{ shift+=1000; if(!e) throw Error('nothing to tap'); e.click(); };
  window.loese=(x,right)=>{ const T=x[1];
    if(T==='w'){ const o=$$('#q .opt'), y=o.find(e=>word(e)===html(x[3][0])); click(right?y:o.find(e=>e!==y)); }
    else if(T==='l'){ const a=[].concat(x[3]); $$('#q input').forEach((e,j)=>e.value=right?' '+a[j].split('|').pop()+' ':'xx'); shift+=1000; $('#f').requestSubmit(); }
    else if(T==='s'){ const K=Object.keys(x[3]); for(let g=0;g<20&&$('#c');g++){ const j=K.findIndex(q=>x[3][q].includes($('#c').textContent)); click($$('.bask button')[right?j:(j+1)%K.length]); } }
    else if(T==='b'){ if(right){ x[3].replace(/[.!?]$/,'').split(' / ').slice(1).forEach(w=>click($$('#po button').find(e=>e.textContent===w))); click($('#ck')); } else click($('#dunno')); }
    else if(T==='f'){ if(right) $$('#tx [data-bad]').forEach(click); else click($('#dunno')); }
    else if(T==='p'){ if(!right) for(let m=0;m<2;m++){ click($('[data-a="0"]')); click($('[data-b="1"]')); } x[3].forEach((_,i)=>{ click($('[data-a="'+i+'"]')); click($('[data-b="'+i+'"]')); }); }
    else if(T==='t') x[3].match(/\{[^}]+\}/g).map(y=>y.slice(1).split('/')[0]).forEach(a=>{ const o=$$('#op .opt'), y=o.find(e=>e.lastChild.textContent===a); click(right?y:o.find(e=>e!==y)); }); }; };
const play=async good=>{ const out=[], no=m=>out.push(m), $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], t=new URLSearchParams(location.search).get('t'), {packs}=DG.training; let n=0;
  for(const [lv,items] of packs[t].levels.entries()){ const seen=new Set();
    for(let r=0;r<6&&seen.size<items.length;r++){ tippe($('[data-l="'+lv+'"]'));
      for(let k=0;k<60&&$('#q');k++){ const x=DG.training.now, right=good||!!$('.re'); seen.add(x.id); n++;
        if($$('#q button,#q input').some(e=>{ const b=e.getBoundingClientRect(); return b.width&&(b.left<0||b.right>innerWidth+.5); })||document.documentElement.scrollWidth>innerWidth) no(x.id+' is too wide');
        loese(x,right);
        const fb=$('.fb'); if(!fb){ no(x.id+': no answer after tapping'); return {out,n}; } if(fb.classList.contains('ok')!==right) no(x.id+': the '+(right?'right':'wrong')+' answer counts as '+(right?'wrong':'right'));
        if(/undefined|NaN|___/.test($('#panel').textContent)) no(x.id+': shows „undefined“ or a gap'); tippe($('#next')); }
      const size=Math.min(8,items.length), s=$('.score'); if(!s){ no('level '+(lv+1)+': the round has no end'); return {out,n}; } if(s.textContent!==(good?size:0)+' / '+size) no('level '+(lv+1)+': result '+s.textContent);
      const best=(JSON.parse(localStorage['deutschgame:training:best']||'{}'))[t+':'+lv]; if(best!==(good?100:0)) no('level '+(lv+1)+': star saved as '+best);
      const b=$$('.btns button').find(e=>/Übersicht/.test(e.textContent)); if(b) tippe(b); else{ tippe($('.btns .main')); tippe($('#quit')); } }
    if(seen.size!==items.length) no('level '+(lv+1)+': only '+seen.size+' of '+items.length+' exercises come up'); }
  return {out,n}; };

// One whole round on the open page → text of the last screen, and its main button
const runde=good=>{ const $=s=>document.querySelector(s); for(let k=0;k<60&&$('#q');k++){ loese(DG.training.now,good||!!$('.re')); tippe($('#next')); } return $('.end').innerText+' | '+$('.btns .main').textContent; };
const getan=(s,zu)=>['deutsch:lektion:'+s.f.slice(5),JSON.stringify({v:1,n:1,zu:zu+' 08:00',a:{q:{k:1}}})];   // a lesson that was finished on that day
async function wege(t,T,stops){
  const teile=[...new Set(stops.map(s=>s.z))], [a,b]=stops, hub=async p=>{ await p.goto(t.url+'index.html'); return p.$$eval('#stand .fs-weg a, #stand li a',l=>l.map(x=>x.getAttribute('href'))); };
  // Each item is a fresh profile: the lessons in „daten“ are done, then one round is played.
  const spiel=async(p,seite,good,daten=[])=>{ await p.addInitScript(helfer); await p.addInitScript(d=>{ if(!localStorage.da){ d.forEach(([k,v])=>{ localStorage[k]=v; }); localStorage.da='1'; } },daten);
    await p.goto(t.url+'games/training.html?'+seite); await p.waitForSelector('#q'); return p.evaluate(runde,good); };
  const tag=n=>{ const d=new Date(); d.setDate(d.getDate()-n); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }, kann='t='+a.t+'&l=2', is=(c,m)=>T(c,'practice, way: '+m);
  await t.each([
    {name:'practice: known',f:async p=>{ const e=await spiel(p,kann,true); is(/überspringen/.test(e)&&/Weiter →$/.test(e),'„Kann ich das schon?“ with a star says: '+e.slice(-90)); is((await hub(p))[0]==='lessons/'+b.f+'.html','the hub does not skip the known lesson'); }},
    {name:'practice: not known',f:async p=>{ const e=await spiel(p,kann,false); is(/Zur Lektion →$/.test(e),'„Kann ich das schon?“ without a star says: '+e.slice(-90)); is((await hub(p))[0]==='lessons/'+a.f+'.html','the hub skips a lesson that is not known'); }},
    {name:'practice: one star a day',f:async p=>{ await spiel(p,kann,true,[getan(a,tag(3)),getan(b,tag(3))]); const l=await hub(p); is(!l.some(h=>/training\.html\?(t=.*&l=|z=)/.test(h)),'a second star is offered on the same day: '+l); is(l.includes('games/reden.html#karte')&&l.includes('games/challenge.html'),'speaking or the challenge is missing: '+l); }},
    // the star of a part leads to the next lesson that is not known, after the last part to none
    ...teile.map((z,i)=>({name:'practice: checkpoint '+z,f:async p=>{ const da=stops.filter(s=>teile.indexOf(s.z)<=i), neu=stops.filter(s=>!da.includes(s)).map(s=>'Lektion '+String(s.n).padStart(2,'0')), e=await spiel(p,'z='+z,true,da.map(s=>getan(s,'2026-01-01')));
      const m=(/Weiter: (Lektion \d+) →$/.exec(e)||[])[1]; is(neu.length?neu.includes(m):!m,'the checkpoint of part '+(i+1)+' leads to '+(m||'no lesson')); }}))
  ],T,(p,x)=>x.f(p));
}
module.exports=async(t,T)=>{
  const {stops,packs}=course();
  await t.each(stops.filter(s=>s.t&&(!NUR.length||NUR.includes(s.f.slice(5)))).flatMap(s=>[true,false].map(good=>({name:'practice '+s.t,s,good}))),T,async(p,x)=>{
    await p.addInitScript(helfer); await p.addInitScript(([k,v])=>{ localStorage[k]=v; },getan(x.s,'2026-01-01'));   // the lesson was done, otherwise ★★ is „Kann ich das schon?“
    await p.goto(t.url+'games/training.html?t='+x.s.t); await p.waitForSelector('[data-l]'); const r=await p.evaluate(play,x.good); r.out.forEach(m=>T(false,x.name+': '+m)); T(r.n>=packs[x.s.t].levels.flat().length,x.name+': only '+r.n+' answers'); });
  if(!NUR.length) await wege(t,T,stops);
};
