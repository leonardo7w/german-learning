/* A conversation with branches: the learner picks the next line, the other person reacts to it. No points, nothing is stored. Needs lektion.js ($) and sprechen.js (🔊) before it.
     gespraech(id,{wer:['👩','Nuria'],los:'Gespräch beginnen',ohr:true,start:'a',teile:{
       a:['*Regie* line of the other person',[['the learner says',2,'comment','b'],…]],   2 fits best · 1 also works · 0 does not fit · 'b' = the next part
       ende:['last line']}})                                                               ohr: the text is hidden at first, you only hear it (needs a German voice)
   A weak line leads to a part where the other person is surprised and the learner gets a second chance. tools/test/eigenes.js walks through every branch. */
function gespraech(id,o){
  const box=$(id), el=(t,c,h)=>{ const e=document.createElement(t); if(c) e.className=c; if(h!=null) e.innerHTML=h; if(t==='button') e.type='button'; return e; };
  if(!gespraech.css) document.head.append(gespraech.css=el('style','',`
.gs{display:flex;flex-direction:column;gap:9px;margin:12px 0 0}
.gs-z{display:flex;gap:8px;align-items:flex-start;max-width:96%} .gs-z>i{flex:none;font-style:normal;font-size:1.5rem;line-height:1.35}
.gs-b{min-width:0;padding:7px 13px 10px;border:1px solid var(--line);border-radius:4px 14px 14px 14px;background:var(--soft,#f3f5fb)} .gs-b b{display:block;font-size:.82rem;color:var(--accent)} .gs-b span{display:block;margin-bottom:7px}
.stumm .gs-b span{margin-bottom:0} .gs-zu span{filter:blur(6px);user-select:none} .gs-b button{margin-right:7px}
.gs-auf{font:inherit;font-size:.92rem;font-weight:700;min-height:40px;padding:5px 11px;border:1.5px solid var(--line);border-radius:10px;background:var(--field,#fff);color:inherit;cursor:pointer}
.gs-du{align-self:flex-end;max-width:90%;padding:8px 13px;border:1px solid var(--info-line,#cfe0ff);border-radius:14px 4px 14px 14px;background:var(--info,#eaf2ff);font-weight:600;scroll-margin-top:52px}
.gs-k{align-self:flex-end;max-width:90%;margin:-3px 0 5px;font-size:.92rem;color:var(--good)} .gs-k1{color:var(--tip-ink,#7a5b00)} .gs-k0{color:var(--bad)}
.gs-regie{margin:2px 0;color:var(--muted);font-style:italic} .gs-w p{margin:2px 0 0;font-size:.9rem;font-weight:700;color:var(--muted)} .gs-w button.opt{font-weight:600}
.gs-los{align-self:flex-start;font:inherit;font-weight:700;min-height:44px;padding:9px 16px;border:0;border-radius:10px;background:var(--accent);color:var(--on,#fff);cursor:pointer}
.gs-ende{margin:4px 0;padding:10px 14px;border-radius:10px;background:var(--good-bg);color:var(--good-ink,#155e34)}`));
  box.classList.add('gs'); box.teile=o.teile; box.anfang=o.start||'a';   // the last two for tools/test
  box.setAttribute('role','log'); let gut, alle;
  const knopf=(text,k)=>{ const b=el('button','gs-los',text); b.onclick=()=>{ gut=alle=0; box.innerHTML=''; teil(k); }; box.append(b); };
  function teil(k){
    const [satz,wahl]=o.teile[k], [,regie,text]=satz.match(/^(?:\*(.+?)\*)?\s*([^]*)$/);
    if(regie) box.append(el('p','gs-regie',regie));
    if(text){
      const zu=o.ohr&&kannSagen(), z=el('div','gs-z'), b=el('div','gs-b'+(zu?' gs-zu':''),'<b>'+o.wer[1]+'</b><span>'+text+'</span>'), v=el('button','','Hören'); v.dataset.sag=text; b.append(v);
      if(zu){ const a=el('button','gs-auf','Text zeigen'); a.onclick=()=>{ b.classList.remove('gs-zu'); a.remove(); }; b.append(a); sag(text); }
      z.append(el('i','emo',o.wer[0]),b); box.append(z);
    }
    if(!wahl){ box.append(el('p','gs-ende','Geschafft! An '+gut+' von '+alle+' Stellen hast du sofort den Satz gewählt, der am besten passt. Lies deine Sätze jetzt noch einmal laut.')); return knopf('Noch einmal, mit anderen Sätzen',o.start||'a'); }
    const w=el('div','opts long gs-w'); w.append(el('p','','Was sagst du?'));
    wahl.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).forEach(([,[s,wie,warum,weiter]])=>{ const b=el('button','opt',s);
      b.onclick=()=>{ if(wahl.length>1){ alle++; if(wie===2) gut++; } w.remove(); const du=el('div','gs-du',s); box.append(du,el('p','gs-k gs-k'+wie,['✗ ','○ ','✓ '][wie]+warum)); teil(weiter);
        du.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}); };
      w.append(b); });
    box.append(w);
  }
  knopf(o.los,o.start||'a');
}
