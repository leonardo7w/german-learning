/* Shared parts of the comparison games (zeitmaschine.html, modalverben.html): tabs, remembered settings,
   marked verb parts, deep links and the practice rounds. Load it after engine.js.

   const C = DG.compare({
     id        storage id, also the arcade tile's data-id
     page      settings for DG.page()
     css       extra styles of this game
     views     [[key, icon, label, render], …]   the practice tab "ueben" is added at the end
     opts      default settings {view, …}; valid(o) puts invalid remembered values right
     hash(h,o) handles a deep link such as #krank: change o, return true
     kinds     {key: {ic, n, d, items}} groups of exercises for the practice tab
     note      extra HTML for the practice tab
   })

   Exercises, all in one spaced-repetition deck (ids are permanent):
     choice  {id, task, prompt, ctx?, ok, no: [wrong…], why, say, solved}
     form    {id, c: colour, to: 'ins Perfekt' (HTML), from, full, more (after a right answer), help (after a wrong one), other(typed)}
             from/full mark the verb parts with {…}; neighbouring parts share one gap.
             other(typed) may name the form that was typed instead. */
(()=>{
'use strict';
const CSS=`
  .hint{margin:0 0 8px;font-size:.9rem;color:var(--muted);}
  .tipbox{background:var(--tip,#fffaf0);border-left:4px solid #e0a72e;padding:9px 13px;border-radius:6px;font-size:.93rem;margin:12px 0;}
  .tools{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 10px;} .tools .say{margin:0;min-height:40px;} .tools .say[aria-pressed=true]{border-color:var(--accent);color:var(--accent);font-weight:700;}
  .form{display:block;font-size:1.14rem;font-weight:600;line-height:1.55;overflow-wrap:anywhere;}
  mark{background:none;color:var(--c);font-weight:800;box-shadow:inset 0 -2.5px 0 var(--c);border-radius:2px;}
  .meta{font-size:.88rem;color:var(--muted);} .meta b{color:var(--ink);}
  .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-bottom:14px;}
  .grid button{border:1.5px solid var(--line);border-top:5px solid var(--c);background:var(--field,#fff);border-radius:10px;padding:8px 3px;font-weight:700;font-size:.84rem;cursor:pointer;min-height:46px;overflow-wrap:anywhere;hyphens:auto;}
  .grid button[aria-pressed=true]{background:var(--c);border-color:var(--c);color:var(--on,#fff);}
  h3.sub{font-size:.86rem;color:var(--muted);text-transform:uppercase;letter-spacing:.05em;margin:20px 0 8px;}
  .job{border:1px solid var(--line);border-radius:12px;padding:10px 14px;margin-bottom:9px;} .job p{margin:.35em 0;} .job .t{font-weight:800;} .job .form{font-size:1.06rem;}
  .plain{padding:7px 0;border-bottom:1px solid var(--line);} .plain small{display:block;color:var(--muted);}
  .go{display:block;width:100%;border:0;border-radius:12px;background:var(--accent);color:var(--on,#fff);font-weight:800;font-size:1.08rem;padding:13px;cursor:pointer;margin-top:14px;} .go small{display:block;font-weight:600;font-size:.86rem;}
  .kinds{display:grid;gap:8px;} .kinds button{display:flex;gap:12px;align-items:center;text-align:left;border:1.5px solid var(--line);border-radius:12px;background:var(--field,#fff);padding:10px 13px;cursor:pointer;}
  .kinds button:hover{border-color:var(--accent);} .kinds .ic{font-size:1.5rem;} .kinds .in{flex:1;min-width:0;} .kinds b{display:block;} .kinds small{color:var(--muted);}
  .bar2{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:.92rem;font-weight:700;} .bar2 .skip{min-height:40px;} .bar2 .re{color:var(--warm);}
  .task{color:var(--muted);font-size:.86rem;font-weight:700;text-align:center;margin:0 0 6px;} .task b{color:var(--c);}
  .build{font-size:1.2rem;font-weight:600;line-height:2.5;text-align:center;margin:10px 0;overflow-wrap:anywhere;}
  .build input{width:var(--w);max-width:100%;padding:7px 8px;margin:4px 0;line-height:1.4;vertical-align:middle;border:1.5px solid var(--edge,#cfd5e6);border-radius:9px;font-weight:700;text-align:center;font-size:1.08rem;}
  .build input.ok{border-color:var(--good);background:var(--good-bg);} .build input.no{border-color:var(--bad);background:var(--bad-bg);}
  .fb{text-align:left;} .fb p{margin:.4em 0;} .fb .form{color:var(--ink);}
  .missed .plain{font-size:.98rem;}
  @media (max-width:400px){.panel{padding:14px 12px;} .grid button{font-size:.8rem;}}
`;
const {esc,shuffle,load,store,norm}=DG, SIZE=10, MASTERED=4;
const marks=s=>esc(s).replace(/\{([^}]+)\}/g,'<mark>$1</mark>'), clean=s=>s.replace(/[{}]/g,'');
const parts=s=>[...s.replace(/\} \{/g,' ').matchAll(/\{([^}]+)\}/g)].map(m=>m[1]);   // neighbouring verb parts count as one
const color=c=>'style="--c:'+c+'"';

DG.compare=cfg=>{
  const KEY='deutschgame:'+cfg.id, P=DG.progress(cfg.id), {root,panel,$}=DG.page(cfg.page);
  const style=document.createElement('style'); style.textContent=CSS+(cfg.css||''); document.head.appendChild(style);
  const views=cfg.views.concat([['ueben','🎯','Üben',practice]]), saved=load(KEY+':opts',{}), o=Object.assign({},cfg.opts);
  if(saved&&typeof saved==='object') Object.keys(o).forEach(k=>{ if(typeof saved[k]===typeof o[k]) o[k]=saved[k]; });
  if(cfg.valid) cfg.valid(o); if(!views.some(v=>v[0]===o.view)) o.view=cfg.opts.view;
  let round=null, keys=null, shown=0;
  const keep=()=>store(KEY+':opts',o), hush=()=>{ if(DG.canSpeak) speechSynthesis.cancel(); };

  const tabs=document.createElement('div'); tabs.className='tabs'; tabs.style.gridTemplateColumns='repeat('+views.length+',1fr)';
  tabs.innerHTML=views.map(([v,i,n])=>'<button type="button" data-v="'+v+'"><span aria-hidden="true">'+i+'</span>'+n+'</button>').join('');
  panel.before(tabs);
  tabs.onclick=e=>{ const b=e.target.closest('button'); if(b) go(b.dataset.v); };
  const markTab=()=>tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===o.view));
  // The second tap of a double tap must not hit a button of the screen that just appeared.
  panel.addEventListener('click',e=>{ if(Date.now()-shown<300){ e.preventDefault(); e.stopPropagation(); } },true);
  function go(v){ hush(); round=null; keys=null; o.view=v; keep(); draw(); }
  function draw(){ markTab(); views.find(v=>v[0]===o.view)[3](); }
  function sayButton(text){
    const b=document.createElement('button'); b.type='button'; b.className='say'; b.textContent='🔊 Anhören'; b.onclick=()=>DG.speak(text); return b;
  }

  // ---- practice ----
  // New material alternates between the kinds.
  const K=Object.values(cfg.kinds), ALL=[]; for(let i=0;K.some(k=>k.items[i]);i++) K.forEach(k=>{ if(k.items[i]) ALL.push(k.items[i]); });
  store(KEY+':n',ALL.length);
  const box=it=>P.seen(it.id)?P.box(it.id):0;
  function pick(items){
    const low=(a,b)=>box(a)-box(b), due=shuffle(items.filter(it=>P.isDue(it.id))).sort(low);
    return due.concat(items.filter(it=>!P.seen(it.id)),shuffle(items.filter(it=>P.seen(it.id)&&!P.isDue(it.id))).sort(low)).slice(0,SIZE);
  }
  const count=items=>{ const d=items.filter(it=>P.isDue(it.id)).length, safe=items.filter(it=>box(it)>=MASTERED).length, seen=items.filter(it=>P.seen(it.id)).length;
    return seen?seen+' / '+items.length+' geübt'+(safe?' · '+safe+' sicher':'')+(d?' · '+d+' fällig':''):items.length+' Aufgaben'; };
  function practice(){
    const next=pick(ALL), due=next.filter(it=>P.isDue(it.id)).length, fresh=next.filter(it=>!P.seen(it.id)).length;
    const plan=[due&&due+(due===1?' Wiederholung':' Wiederholungen'),fresh&&fresh+' neue'].filter(Boolean).join(' + ');
    shown=Date.now();
    panel.innerHTML='<button type="button" class="go" id="mix" style="margin-top:0">▶ Gemischte Runde<small>'+(plan||'Für heute ist alles wiederholt 🎉')+'</small></button>'+
      '<h3 class="sub">Oder nur eins davon</h3><div class="kinds">'+Object.entries(cfg.kinds).map(([k,x])=>'<button type="button" data-k="'+k+'"><span class="ic" aria-hidden="true">'+x.ic+'</span><span class="in"><b>'+x.n+'</b><small>'+x.d+'<br>'+count(x.items)+'</small></span></button>').join('')+'</div>'+
      '<div class="note">Zehn Aufgaben pro Runde. Was du verfehlst, kommt gleich noch einmal, was du kannst, nach 1, 3, 7 und 21 Tagen.<br><b>Am Computer:</b> Tasten 1–3 für Antworten, Enter für „Weiter“.'+(cfg.note||'')+'</div><div id="foot"></div>';
    $('mix').onclick=()=>start(ALL);
    panel.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>start(cfg.kinds[b.dataset.k].items));
    $('foot').appendChild(DG.muteButton());
    if(ALL.some(it=>P.seen(it.id))){
      const r=document.createElement('button'); r.type='button'; r.className='skip'; r.style.marginLeft='12px'; r.textContent='Fortschritt zurücksetzen';
      r.onclick=()=>{ if(confirm('Fortschritt für dieses Spiel wirklich zurücksetzen?')){ P.reset(); practice(); } }; $('foot').appendChild(r);
    }
  }
  // Starts a round with the ten most useful exercises out of these.
  function start(from){
    o.view='ueben'; keep(); markTab();
    const items=pick(from); round={from,items,queue:items.map(it=>({it})),i:0,right:0,missed:[],done:0}; ask();
  }
  function ask(){
    hush(); keys=null; shown=Date.now();
    if(round.i>=round.queue.length) return finish();
    const card=round.queue[round.i];
    panel.innerHTML='<div class="bar2"><button type="button" class="skip" id="quit">✕ Beenden</button><span>'+(card.retry?'<span class="re">↻ nochmal</span>':(round.done+1)+' / '+round.items.length)+'</span></div><div id="q"></div><div id="after"></div>';
    $('quit').onclick=()=>go('ueben');
    card.it.full?askForm(card):askChoice(card);
    if(root.getBoundingClientRect().top<-120) tabs.scrollIntoView({block:'start'});
  }
  function askChoice(card){
    const x=card.it, opts=shuffle([x.ok,...x.no]);
    $('q').innerHTML='<p class="task">'+x.task+'</p><div class="q-prompt long">'+esc(x.prompt)+'</div><p class="q-sub">'+esc(x.ctx||'')+'</p>'+
      '<div class="opts">'+opts.map((t,i)=>'<button type="button" class="opt"><kbd>'+(i+1)+'</kbd>'+esc(t)+'</button>').join('')+'</div>';
    const btns=[...$('q').querySelectorAll('.opt')], answer=i=>{
      if(btns[0].disabled) return;
      btns.forEach((b,j)=>{ b.disabled=true; if(opts[j]===x.ok){ b.classList.add('correct'); b.append(' ✓'); } else if(j===i){ b.classList.add('wrong'); b.append(' ✗'); } });
      result(card,opts[i]===x.ok,'<p>'+esc(x.why)+'</p>',x.say,esc(opts[i]),esc(x.ok));
    };
    btns.forEach((b,i)=>b.onclick=()=>answer(i));
    keys=e=>{ if(/^[1-3]$/.test(e.key)){ answer(e.key-1); return true; } };
  }
  function askForm(card){
    const x=card.it, full=x.full.replace(/\} \{/g,' '), sol=parts(full);
    let n=0; const line=esc(full).replace(/\{[^}]+\}/g,()=>{ const i=n++;
      return '<input style="--w:'+Math.max(5,sol[i].length+3)+'ch" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="'+(i<sol.length-1?'next':'done')+'" aria-label="Verb, Teil '+(i+1)+'">'; });
    $('q').innerHTML='<p class="task" '+color(x.c)+'>Setz den Satz '+x.to+'</p><div class="q-prompt long" '+color('var(--ink)')+'>'+marks(x.from)+'</div>'+
      '<form id="f" class="build" '+color(x.c)+'>'+line+'<div class="btns"><button type="button" id="dunno">Weiß ich nicht</button><button class="main" id="check">Prüfen</button></div></form>';
    const ins=[...$('f').querySelectorAll('input')]; ins[0].focus({preventScroll:true});
    const solve=giveUp=>{
      if(ins[0].disabled) return;
      const hits=ins.map((b,i)=>!giveUp&&norm(b.value)===norm(sol[i])), ok=hits.every(Boolean), other=!ok&&!giveUp&&x.other&&x.other(norm(ins.map(b=>b.value).join(' ')));
      ins.forEach((b,i)=>{ b.disabled=true; b.classList.add(hits[i]?'ok':'no'); }); $('f').querySelector('.btns').remove();
      result(card,ok,'<div '+color(x.c)+'>'+(ok?x.more:'<p><span class="form">'+marks(full)+'</span></p>'+(other?'<p>'+other+'</p>':hits.some(Boolean)?'<p>Ein Teil stimmt schon!</p>':'')+x.help)+'</div>',clean(x.full),giveUp?'':ins.map(b=>esc(b.value)).join(' … '),sol.map(esc).join(' … '));
    };
    $('dunno').onclick=()=>solve(true);
    $('f').onsubmit=e=>{ e.preventDefault(); const empty=ins.find(b=>!b.value.trim()); empty?empty.focus():solve(false); };
  }
  function result(card,ok,html,say,a,r){   // a given answer, r right answer
    const {it}=card; DG.logAnswer({q:'spiel:'+cfg.id,id:it.id,ok,neu:!card.retry,sub:it.full?'schreiben':'waehlen',t:it.full?'Setz den Satz '+it.to+': '+marks(it.from):it.task+' '+esc(it.prompt)+(it.ctx?' ('+esc(it.ctx)+')':''),a,r}); ok?DG.sound.ok():DG.sound.bad();
    if(!ok){
      P.grade(it.id,false); if(!card.retry) round.missed.push(it);
      round.queue.splice(Math.min(round.i+4,round.queue.length),0,{it,retry:true});
    }else if(!card.retry){ round.right++; P.grade(it.id,true); }
    if(!card.retry) round.done++;
    shown=Date.now();
    $('after').innerHTML='<div class="fb show '+(ok?'ok':'no')+'" role="status"><b>'+(ok?'✓ Richtig!':'✗ Noch nicht.')+'</b>'+html+'</div><div class="btns"><button type="button" class="main" id="next">Weiter →</button></div>';
    if(DG.canSpeak) $('after').firstChild.appendChild(sayButton(say));
    $('next').onclick=()=>{ round.i++; ask(); }; $('next').focus({preventScroll:true}); $('next').scrollIntoView({block:'nearest'});
    keys=e=>{ if(e.key==='Enter'){ $('next').click(); return true; } };
  }
  const solved=it=>it.full?'<div class="plain" '+color(it.c)+'>'+marks(it.full)+'<small>'+DG.plain(it.to)+'</small></div>':'<div class="plain">'+esc(it.solved)+'<small>'+esc(it.why)+'</small></div>';
  function finish(){
    const n=round.items.length, part=round.right/n, {from,missed}=round; if(part>=.7) DG.sound.win();
    panel.innerHTML='<div class="end"><div class="score">'+round.right+' / '+n+'</div>'+(part===1?'Alles richtig! Das sitzt.':part>=.7?'Stark! Das meiste sitzt schon.':'Gut geübt. Was heute schwer war, kommt bald wieder.')+'</div>'+
      (missed.length?'<div class="missed"><h3>Schau dir diese nochmal an</h3>'+missed.map(solved).join('')+'</div>':'')+
      '<div class="btns"><button type="button" id="back">Übersicht</button><button type="button" class="main" id="again">Nächste Runde →</button></div>';
    round=null; $('back').onclick=()=>go('ueben'); $('again').onclick=()=>start(from); $('again').focus({preventScroll:true});
  }
  document.addEventListener('keydown',e=>{
    if(!keys||e.ctrlKey||e.metaKey||e.altKey||e.repeat) return;
    if(e.key==='Enter'&&e.target.closest('button,a,select')) return;   // the focused element handles it
    if(keys(e)) e.preventDefault();
  });

  function fromHash(){
    const h=decodeURIComponent(location.hash.slice(1)); if(!h) return false;
    if(h==='ueben') o.view=h; else if(!cfg.hash(h,o)) return false;
    hush(); round=null; keys=null; keep(); draw(); return true;
  }
  // Call run() once the page has set up everything its views need.
  const run=()=>{ addEventListener('hashchange',fromHash); if(!fromHash()) draw(); };
  return {o,keep,hush,go,draw,start,panel,$,sayButton,run};
};
Object.assign(DG.compare,{marks,clean,parts,color,
  // Turns the data of "Was sagst du?" and "Was bedeutet das?" into exercises.
  cases:list=>list.map(x=>({id:'s:'+x.id,task:'Was sagst du?',prompt:x.sit,ok:x.ok,no:x.no,why:x.why,say:x.ok,solved:'„'+x.ok+'“'})),
  meanings:list=>list.map(x=>({id:'m:'+x.id,task:'Was bedeutet das?',prompt:'„'+x.q+'“',ctx:x.ctx,ok:x.ok,no:x.no,why:x.why,say:x.q,solved:'„'+x.q+'“ → '+x.ok}))
});
})();
