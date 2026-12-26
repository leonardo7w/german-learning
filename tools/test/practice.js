// Plays every exercise of every practice pack twice, once right and once wrong: verdict, stars, width. The clock is moved instead of waiting.
const {course,NUR}=require('./lib');
const play=async good=>{ const out=[], no=m=>out.push(m), D=Date.now, $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], html=s=>{ const d=document.createElement('div'); d.innerHTML=s; return d.innerHTML; }; let shift=0, n=0; Date.now=()=>D()+shift;
  const click=e=>{ shift+=1000; if(!e) throw Error('nothing to tap'); e.click(); }, t=new URLSearchParams(location.search).get('t'), word=e=>e.innerHTML.replace(/<kbd>.*?<\/kbd>/,'');
  const {packs}=DG.training;
  for(const [lv,items] of packs[t].levels.entries()){ const seen=new Set();
    for(let r=0;r<6&&seen.size<items.length;r++){ click($('[data-l="'+lv+'"]'));
      for(let k=0;k<60&&$('#q');k++){ const x=DG.training.now, T=x[1], again=!!$('.re'), right=good||again, wrongs=T==='l'?'xx':''; seen.add(x.id); n++;
        if($$('#q button,#q input').some(e=>{ const b=e.getBoundingClientRect(); return b.width&&(b.left<0||b.right>innerWidth+.5); })||document.documentElement.scrollWidth>innerWidth) no(x.id+' is too wide');
        if(T==='w'){ const o=$$('#q .opt'), y=o.find(e=>word(e)===html(x[3][0])); click(right?y:o.find(e=>e!==y)); }
        else if(T==='l'){ const a=[].concat(x[3]); $$('#q input').forEach((e,j)=>e.value=right?' '+a[j].split('|').pop()+' ':wrongs); shift+=1000; $('#f').requestSubmit(); }
        else if(T==='s'){ const K=Object.keys(x[3]); for(let g=0;g<20&&$('#c');g++){ const j=K.findIndex(q=>x[3][q].includes($('#c').textContent)); click($$('.bask button')[right?j:(j+1)%K.length]); } }
        else if(T==='b'){ if(right){ x[3].replace(/[.!?]$/,'').split(' / ').slice(1).forEach(w=>click($$('#po button').find(e=>e.textContent===w))); click($('#ck')); } else click($('#dunno')); }
        else if(T==='f'){ if(right) $$('#tx [data-bad]').forEach(click); else click($('#dunno')); }
        else if(T==='p'){ if(!right) for(let m=0;m<2;m++){ click($('[data-a="0"]')); click($('[data-b="1"]')); } x[3].forEach((_,i)=>{ click($('[data-a="'+i+'"]')); click($('[data-b="'+i+'"]')); }); }
        else if(T==='t') x[3].match(/\{[^}]+\}/g).map(y=>y.slice(1).split('/')[0]).forEach(a=>{ const o=$$('#op .opt'), y=o.find(e=>e.lastChild.textContent===a); click(right?y:o.find(e=>e!==y)); });
        const fb=$('.fb'); if(!fb){ no(x.id+': no answer after tapping'); return {out,n}; } if(fb.classList.contains('ok')!==right) no(x.id+': the '+(right?'right':'wrong')+' answer counts as '+(right?'wrong':'right'));
        if(/undefined|NaN|___/.test($('#panel').textContent)) no(x.id+': shows „undefined“ or a gap'); click($('#next')); }
      const size=Math.min(8,items.length), s=$('.score'); if(!s){ no('level '+(lv+1)+': the round has no end'); return {out,n}; } if(s.textContent!==(good?size:0)+' / '+size) no('level '+(lv+1)+': result '+s.textContent);
      const best=(JSON.parse(localStorage['deutschgame:training:best']||'{}'))[t+':'+lv]; if(best!==(good?100:0)) no('level '+(lv+1)+': star saved as '+best);
      const b=$$('.btns button').find(e=>/Übersicht/.test(e.textContent)); if(b) click(b); else{ click($('.btns .main')); click($('#quit')); } }
    if(seen.size!==items.length) no('level '+(lv+1)+': only '+seen.size+' of '+items.length+' exercises come up'); }
  return {out,n}; };
module.exports=async(t,T)=>{
  const {stops,packs}=course(); let n=0;
  await t.each(stops.filter(s=>s.t&&(!NUR.length||NUR.includes(s.f.slice(5)))).flatMap(s=>[true,false].map(good=>({name:'practice '+s.t,t:s.t,good}))),T,async(p,x)=>{
    await p.goto(t.url+'games/training.html?t='+x.t); await p.waitForSelector('[data-l]'); const r=await p.evaluate(play,x.good); r.out.forEach(m=>T(false,x.name+': '+m)); n+=r.n; T(r.n>=packs[x.t].levels.flat().length,x.name+': only '+r.n+' answers'); });
};
