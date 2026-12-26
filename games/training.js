/* Practice stops: after every lesson one topic with three levels (★ Erkennen, ★★ Anwenden, ★★★ Profi).
     training.html            overview of all topics by part of the course
     training.html?t=hinher   one topic (ids in data/training/index.js); &l=2 starts a round of that level at once (from the hub)
     training.html?z=2        "Zwischenstopp": a mixed round over all topics of part 2
     training.html?t=heute    repeats what is due today, across all topics

   Content: data/training/<topic>.js calls TRAINING('<topic>', {levels:[[…],[…],[…]], explore?:['label',fn(element)]}).
   Every exercise is an array [number, type, …]. The number is permanent (progress is stored as "<topic>.<number>"),
   so an exercise may move to another level, but never gets a new number, and new ones get unused numbers.
     w  choose       [n,'w', prompt, [right, wrong, …], why, picture?]
     l  write        [n,'l', prompt with ___, 'answer|also right' (or one per gap in an array), why, picture?]   '=Answer' = only written exactly so (capitals, ß, commas)
     s  sort         [n,'s', question, {basket:[…], …}, why]
     b  build        [n,'b', situation, 'first part / part / part.', why, [other right orders]?]   the first part is given
     f  find errors  [n,'f', title, 'text with [wrong>right>why]']
     p  pairs        [n,'p', question, [[left, right], …], why?]
     t  text         [n,'t', title, 'text with {right/wrong/wrong|why}']
   Prompts of w and l may start with a situation: 'Du stehst draußen. ¦ Komm ___!'. Pictures are drawn by training-bilder.js.
   After changing content adjust the counts c in index.js.

   Repetition (own rule, the card games keep the boxes of engine.js; counted for the hub by STAND.wiederholen in ../fortschritt.js):
     right at first sight → box 5 = done. 21 days after its last answer it may fill a free place of „Heute wiederholen“ as a refresher.
     wrong → box 1: back from the next day. Right then → box 4: once more a week later. Right again → box 5. Wrong at any time → box 1.
     „Heute wiederholen“ is one portion of at most 12: the due ones first, free places get refreshers.

   Storage: progress deck "training" (see engine.js), deutschgame:training:best = {'hinher:0': best % of level ★, 'z2': …} (the hub reads it
   for its stars), deutschgame:training:heute = {t: day of the last finished round „Heute wiederholen“} and
   deutschgame:training:stufe = {t: day of the last finished round of a level ★★ or ★★★, of an older lesson or of a checkpoint}: one star a day is enough for the hub. */
(()=>{
'use strict';
const CSS=`
  .hint{margin:0 0 10px;font-size:.9rem;color:var(--muted);}
  h2.teil{font-size:.95rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin:24px 0 8px;} h2.teil:first-child{margin-top:4px;}
  details.teil{border-bottom:1px solid var(--line);} details.teil summary{cursor:pointer;list-style:none;position:relative;padding:12px 30px 12px 0;} details.teil summary::-webkit-details-marker{display:none;} details.teil summary::after{content:'▾';position:absolute;right:6px;top:12px;color:var(--accent);font-weight:800;} details.teil[open] summary::after{content:'▴';}
  details.teil summary h2.teil{margin:0;} details.teil summary small{color:var(--muted);font-size:.86rem;font-weight:700;} details.teil[open]{padding-bottom:12px;}
  .go{display:block;width:100%;border:0;border-radius:12px;background:var(--accent);color:var(--on,#fff);font-weight:800;font-size:1.06rem;padding:13px;cursor:pointer;margin:0 0 14px;text-align:center;text-decoration:none;} .go small{display:block;font-weight:600;font-size:.86rem;} .go.leise{background:var(--field,#fff);color:var(--accent);border:1.5px solid var(--line);}
  .stop{display:flex;gap:12px;align-items:center;width:100%;text-align:left;text-decoration:none;color:inherit;border:1.5px solid var(--line);border-radius:12px;background:var(--field,#fff);padding:10px 13px;margin:0 0 8px;cursor:pointer;}
  .stop:hover{border-color:var(--accent);} .stop .ic{font-size:1.45rem;} .stop .in{flex:1;min-width:0;overflow-wrap:anywhere;hyphens:auto;} .stop b{display:block;line-height:1.35;} .stop small{color:var(--muted);display:block;line-height:1.4;}
  .stop.next{border-color:var(--accent);background:var(--info,#f5f9ff);} .stop.zw{border-style:dashed;}
  .st{white-space:nowrap;color:var(--star,#c3c9da);font-size:1rem;letter-spacing:1px;} .st i{font-style:normal;color:#e0a72e;}
  .more{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 12px;} .more a{font-size:.86rem;font-weight:700;color:var(--accent);text-decoration:none;border:1px solid var(--line);border-radius:20px;padding:7px 13px;background:var(--field,#fff);}
  .read{display:block;font-weight:700;color:var(--accent);text-decoration:none;background:var(--info,#f5f9ff);border:1px solid var(--line);border-radius:10px;padding:10px 13px;margin:0 0 12px;}
  .bar2{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:.92rem;font-weight:700;} .bar2 .skip{min-height:40px;} .bar2 .re{color:var(--warm);}
  .steps{height:6px;background:var(--off,#e9ecf5);border-radius:6px;overflow:hidden;margin:2px 0 12px;} .steps i{display:block;height:100%;background:linear-gradient(90deg,var(--accent),var(--das));}
  .runde>.home{visibility:hidden;} .runde>.gamenav,.runde>footer{display:none;}
  .task{color:var(--muted);font-size:.86rem;font-weight:700;text-align:center;margin:0 0 6px;}
  .ctx{text-align:center;color:var(--muted);margin:0 0 4px;font-size:.98rem;} .q-prompt small{font-weight:600;color:var(--muted);font-size:.86em;}
  .q-prompt input{width:var(--w);max-width:100%;padding:6px 8px;margin:3px 0;line-height:1.4;border:1.5px solid var(--edge,#cfd5e6);border-radius:9px;font-weight:700;text-align:center;font-size:1.06rem;}
  .q-prompt input.ok{border-color:var(--good);background:var(--good-bg);} .q-prompt input.no{border-color:var(--bad);background:var(--bad-bg);}
  .pic{display:block;width:100%;max-width:360px;margin:2px auto 8px;}
  .fb{text-align:left;} .fb p{margin:.35em 0;} .fb .full{color:var(--ink);font-weight:600;} .fb ul{margin:.3em 0;padding-left:1.2em;}
  .card1{font-size:1.25rem;font-weight:800;text-align:center;border:1.5px dashed var(--edge,#cfd5e6);border-radius:12px;padding:16px 12px;margin:8px 0 12px;overflow-wrap:anywhere;}
  .bask{display:grid;grid-template-columns:repeat(var(--k),1fr);gap:8px;} .bask>div{min-width:0;}
  .bask button{width:100%;font-weight:700;border:1.5px solid var(--line);border-top:5px solid var(--accent);background:var(--field,#fff);border-radius:10px;padding:11px 5px;cursor:pointer;min-height:48px;overflow-wrap:anywhere;hyphens:auto;line-height:1.3;} .bask button:disabled{cursor:default;color:inherit;}
  .bask span{display:block;font-size:.88rem;border-radius:8px;padding:4px 7px;margin-top:5px;background:var(--good-bg);color:var(--good-ink,#155e34);overflow-wrap:anywhere;hyphens:auto;line-height:1.35;} .bask span.no{background:var(--bad-bg);color:var(--bad-ink,#922);}
  .line{min-height:58px;border-bottom:2px solid var(--line);padding:4px 0 8px;margin:8px 0 12px;display:flex;flex-wrap:wrap;gap:7px;align-items:center;}
  .chip{font-weight:700;border:1.5px solid var(--edge,#cfd5e6);background:var(--field,#fff);border-radius:10px;padding:9px 12px;cursor:pointer;} .chip:disabled{color:inherit;opacity:1;cursor:default;} .line .chip:disabled{background:var(--soft,#f3f5fb);}
  .pool{display:flex;flex-wrap:wrap;gap:7px;min-height:46px;}
  .txt{font-size:1.08rem;line-height:2;margin:8px 0 12px;overflow-wrap:anywhere;} .txt button{display:inline;font:inherit;text-align:left;border:0;background:none;padding:1px 0;margin:0;cursor:pointer;border-radius:5px;} .txt button:hover{background:var(--info,#eef2fb);} .txt button:disabled{cursor:default;color:inherit;}
  .txt .fine{text-decoration:underline dotted var(--faint,#9aa1b5);} .txt s{color:var(--bad);} .txt b{color:var(--good);} .txt .hole{display:inline-block;min-width:3.4em;text-align:center;border-bottom:2.5px dashed var(--edge,#9aa6c4);line-height:1.5;} .txt .hole.now{background:var(--gap,#fff3c4);border-color:#e0a72e;border-radius:5px;}
  .txt .bad{color:var(--bad);font-weight:700;} .txt .good{color:var(--good);font-weight:700;}
  .pairs{display:grid;grid-template-columns:1fr 1fr;gap:8px;} .pairs>div{display:grid;gap:8px;align-content:start;min-width:0;}
  .pairs button{border:1.5px solid var(--line);background:var(--field,#fff);border-radius:10px;padding:10px 8px;font-weight:700;cursor:pointer;min-height:52px;font-size:.96rem;line-height:1.3;overflow-wrap:anywhere;hyphens:auto;}
  .pairs button[aria-pressed=true]{border-color:var(--accent);background:var(--info,#eaf2ff);} .pairs button.ok{background:var(--good-bg);border-color:var(--good);color:var(--good-ink,#155e34);opacity:1;} .pairs button.no{background:var(--bad-bg);border-color:var(--bad);}
  .stars{font-size:2.2rem;line-height:1.2;letter-spacing:4px;color:var(--star,#d5d9e6);} .stars i{font-style:normal;color:#e0a72e;}
  .missed .plain{padding:7px 0;border-bottom:1px solid var(--line);font-size:.97rem;} .missed small{display:block;color:var(--muted);}
  .wie{text-align:center;margin:16px 0 0;} .wie .say{margin:4px 2px;min-height:40px;} .wie .say[aria-pressed=true]{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent);}
  @media (max-width:400px){.panel{padding:14px 12px;} .bask button{font-size:.92rem;}}
`;
const V=(document.currentScript.src.split('?')[1]||''), {shuffle,load,store,norm}=DG, {teile,stops}=DG.kurs, platz=z=>teile.findIndex(x=>x[0]===z)+1;   // z = permanent id of a part, platz(z) = its place now
const SIZE=8, MIX=12, STAR=75, BEST='deutschgame:training:best', q=new URLSearchParams(location.search), P=DG.progress('training');
const WIE=['zu leicht','genau richtig','zu schwer'], LEVEL=[['Erkennen','Auswählen und zuordnen'],['Anwenden','Selbst schreiben und bauen'],['Profi','Ganze Texte und feine Unterschiede']];
const best=()=>{const b=load(BEST,{});return b&&typeof b==='object'?b:{};};
const star=k=>(+best()[k]||0)>=STAR, stars=t=>[0,1,2].map(i=>star(t+':'+i)?'<i>★</i>':'★').join('');
const say3=t=>'<span class="st" aria-label="'+[0,1,2].filter(i=>star(t+':'+i)).length+' von 3 Sternen">'+stars(t)+'</span>';
const topics=stops.filter(s=>s.t), byId=Object.fromEntries(topics.map(s=>[s.t,s])), lesson=s=>'../lessons/'+s.f+'.html', nr=n=>String(n).padStart(2,'0');
store('deutschgame:training:n',topics.reduce((a,s)=>a+s.c[0]+s.c[1]+s.c[2],0));
const style=document.createElement('style'); style.textContent=CSS; document.head.appendChild(style);

// ---- loading ----
const packs={};
window.TRAINING=(id,p)=>{ packs[id]=p; p.levels.forEach((l,i)=>l.forEach(x=>{ x.id=id+'.'+x[0]; x.lv=i;
  if(x[1]==='l'){ const a=[].concat(x[3]); x.streng=a.map(y=>y[0]==='='); x[3]=a.map(y=>y.replace(/^=/,'')); } })); };
const need=ids=>Promise.all(ids.filter(i=>!packs[i]).map(i=>new Promise((ok,no)=>{ const s=document.createElement('script'); s.src='data/training/'+i+'.js?'+V; s.onload=ok; s.onerror=no; document.head.appendChild(s); })));
const all=ids=>ids.flatMap(i=>packs[i].levels.flat());
// What waits today: {faellig:[ids], alt:[ids of refreshers], n: size of the portion}
const lage=()=>window.STAND?STAND.wiederholen(STAND.lies,t=>!!byId[t]):{faellig:[],alt:[],n:0};
const dauer=n=>(n===1?'Eine Aufgabe':n+' Aufgaben')+', '+STAND.dauer(n);
// One answer at first try. Practising ahead of its date changes nothing, and a mistake of today is not repaired today.
function note(id,ok){
  if(!ok) return P.set(id,1);
  if(!P.seen(id)) return P.set(id,5);
  if(!P.isDue(id)||P.box(id)===1&&P.due(id)===DG.day()) return;
  P.set(id,P.box(id)<4?4:5);
}

let panel,$,root,keys=null,shown=0,round=null;
const foot=(links,extra='')=>'<nav class="gamenav">'+links.join('')+'</nav><footer>'+extra+'Methode: aktives Abrufen und Wiederholen mit wachsenden Abständen.</footer>';
function page(cfg){
  ({root,panel,$}=DG.page(cfg));
  const h=root.querySelector('.home'); if(h){ h.href='../index.html'; h.textContent='← Alle Lektionen'; }   // the practice stops belong to the course
  // The second tap of a double tap must not hit a button of the screen that just appeared.
  panel.addEventListener('click',e=>{ if(Date.now()-shown<250){ e.preventDefault(); e.stopPropagation(); } },true);
}
const draw=html=>{ keys=null; shown=Date.now(); panel.innerHTML=html; };
/* During a round only „Beenden“ leads out: the links around the panel are hidden, so that a slip of the finger does not cost the round.
   A round of a topic also gets its own history entry: the back gesture then ends the round like „Beenden“ and the learner stays on the page of the topic.
   Mixed rounds (today, checkpoint) are the whole page, there „back“ leads to where the learner came from. */
let eintrag=false, eigene=0;   // eigene: our own history.back() calls that are still on their way
const imSpiel=on=>{ if(root) root.classList.toggle('runde',on); };
const eintragWeg=()=>{ if(eintrag){ eintrag=false; eigene++; history.back(); } };
addEventListener('popstate',()=>{ if(eigene){ eigene--; return; } if(eintrag&&round){ eintrag=false; round.meta.back(); } });
try{ if(history.state&&history.state.runde) history.back(); }catch(e){}   // reloaded in the middle of a round: drop the old entry
const top=()=>{ if(root.getBoundingClientRect().top<-140) panel.scrollIntoView({block:'start'}); };

// ---- overview ----
function overview(){
  page({title:'Üben, Schritt für Schritt 🎯',tag:'Zu den Lektionen',subtitle:'Zu jeder Lektion gehört eine Übung mit drei Stufen. Lies zuerst die Lektion, dann hol dir hier die Sterne.',
    footer:foot(['<a href="index.html">← Alle Spiele</a>','<a href="../index.html">⌂ Alle Lektionen</a>'])});
  const w=lage(), next=topics.find(s=>[0,1,2].some(i=>!star(s.t+':'+i))&&Object.keys(load('deutschgame:training',{})||{}).some(k=>k.startsWith(s.t+'.')))||topics.find(s=>!star(s.t+':0'));
  draw((w.n?'<a class="go" href="?t=heute">🔁 Heute wiederholen<small>'+dauer(w.n)+'</small></a>':w.frisch&&!w.erledigt?'<a class="go leise" href="?t=heute">🔁 Altes auffrischen<small>Heute ist nichts fällig. Wenn du magst: '+w.frisch+' Aufgaben von früher.</small></a>':'')+
    teile.map(([z,name])=>{ const eig=topics.filter(s=>s.z===z), hat=eig.reduce((n,s)=>n+[0,1,2].filter(i=>star(s.t+':'+i)).length,0);
      return '<details class="teil"'+(z===(next||topics[0]).z?' open':'')+'><summary><h2 class="teil">Teil '+platz(z)+' · '+name+'</h2><small>'+(hat?hat+' von '+eig.length*3+' Sternen':eig.length+' Übungen')+'</small></summary>'+stops.filter(s=>s.z===z).map(s=>
      (s.t?'<a class="stop'+(s===next?' next':'')+'" href="?t='+s.t+'"><span class="ic" aria-hidden="true">'+s.ic+'</span><span class="in"><b>'+s.name+'</b><small>Zu Lektion '+nr(s.n)+' · '+s.d+'</small></span>'+say3(s.t)+'</a>'
          :'<div class="hint" style="margin:10px 0 6px">Zu Lektion '+nr(s.n)+': '+s.name+'</div>')+
      (s.more?'<div class="more">'+s.more.map(([h,n])=>'<a href="'+h+'">'+n+'</a>').join('')+'</div>':'')).join('')+
      '<a class="stop zw" href="?z='+z+'"><span class="ic" aria-hidden="true">🏁</span><span class="in"><b>Zwischenstopp Teil '+platz(z)+'</b><small>Zwölf Aufgaben quer durch alle Themen</small></span><span class="st">'+(star('z'+z)?'<i>★</i>':'★')+'</span></a></details>'; }).join(''));
}

// ---- one topic ----
const low=(a,b)=>P.box(a.id)-P.box(b.id);
const pick=(items,n)=>{ const due=shuffle(items.filter(x=>P.isDue(x.id))).sort(low), fresh=shuffle(items.filter(x=>!P.seen(x.id))), rest=shuffle(items.filter(x=>P.seen(x.id)&&!P.isDue(x.id))).sort(low);
  return shuffle(fresh.concat(due,rest).slice(0,n)); };
function follow(s){ const i=stops.indexOf(s), n=stops[i+1]; return n&&n.z===s.z?'<a href="'+lesson(n)+'">Weiter: Lektion '+nr(n.n)+' →</a>':'<a href="?z='+s.z+'">Zwischenstopp Teil '+platz(s.z)+' →</a>'; }   // the last lesson of a part leads to its checkpoint
function topic(s){
  page({title:s.name+' '+s.ic,tag:'Übung zu Lektion '+nr(s.n),subtitle:s.d+(/[?!…]$/.test(s.d)?'':'.'),
    footer:foot(['<a href="training.html">← Alle Übungen</a>','<a href="../index.html">⌂ Alle Lektionen</a>',follow(s)])});
  const menu=()=>{
    round=null; imSpiel(false); eintragWeg(); const pk=packs[s.t], nx=[0,1,2].find(i=>!star(s.t+':'+i));
    draw('<a class="read" href="'+lesson(s)+'">📖 Lektion '+nr(s.n)+': '+s.lt+'</a>'+
      (pk.explore?'<button type="button" class="stop" id="ex"><span class="ic" aria-hidden="true">🔎</span><span class="in"><b>'+pk.explore[0]+'</b><small>Zum Ausprobieren, ohne Punkte</small></span></button>':'')+
      LEVEL.map(([n,d],i)=>{ const b=best()[s.t+':'+i], seen=pk.levels[i].filter(x=>P.seen(x.id)).length;
        return '<button type="button" class="stop'+(i===nx?' next':'')+'" data-l="'+i+'"><span class="st" aria-hidden="true">'+(star(s.t+':'+i)?'<i>'+'★'.repeat(i+1)+'</i>':'★'.repeat(i+1))+'</span><span class="in"><b>'+n+'</b><small>'+d+'<br>'+
          (seen?seen+' von '+pk.levels[i].length+' geübt'+(b!=null?' · beste Runde '+b+' %':''):pk.levels[i].length+' Aufgaben')+'</small></span></button>'; }).join('')+
      (s.more?'<p class="hint" style="margin:14px 0 6px">Dazu passt auch:</p><div class="more">'+s.more.map(([h,n])=>'<a href="'+h+'">'+n+'</a>').join('')+'</div>':'')+
      '<div class="note">Acht Aufgaben pro Runde. Ab sechs richtigen bekommst du den Stern. Was du verfehlst, kommt am nächsten Tag wieder und eine Woche später noch einmal. Was du gleich kannst, ist erledigt und kommt frühestens nach drei Wochen zur Auffrischung.<br><b>Am Computer:</b> Zifferntasten für Antworten, Enter für „Weiter“.</div><div id="foot"></div>');
    $('foot').appendChild(DG.muteButton());
    panel.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>level(+b.dataset.l));
    if(pk.explore) $('ex').onclick=()=>{ draw('<div class="bar2"><button type="button" class="skip" id="quit">← Zurück</button></div><div id="exp"></div>'); $('quit').onclick=menu; pk.explore[1]($('exp')); };
  };
  const level=i=>start(pick(packs[s.t].levels[i],SIZE),{key:s.t+':'+i,again:()=>level(i),back:menu,s,i,next:i<2?()=>level(i+1):null});
  menu(); const l=+q.get('l'); if(l>=1&&l<=3){ history.replaceState(null,'','?t='+s.t); level(l-1); }   // only once: „back“ and a reload lead to the page of the topic
}
function mixed(title,sub,items,meta){
  page({title,tag:'Gemischt',subtitle:sub,footer:foot(['<a href="training.html">← Alle Übungen</a>','<a href="../index.html">⌂ Alle Lektionen</a>'])});
  if(!items.length){ draw('<div class="end"><div class="score">🎉</div><b>Heute ist nichts mehr fällig.</b></div><div class="btns"><a class="go" href="training.html">Alle Übungen</a></div>'); return; }
  start(items,meta);
}

// ---- a round ----
const MULTI='sfpt';
function start(items,meta){
  round={items,meta,queue:items.map(x=>({x})),i:0,right:0,done:0,missed:[]}; imSpiel(true);
  if(meta.s&&!eintrag){ try{ history.pushState({runde:1},''); eintrag=true; }catch(e){} }
  ask();
}
const gapped=(s,a)=>{ let i=0; return s.replace(/___/g,()=>'<b>'+a[i++]+'</b>'); };
const body=s=>{ const k=s.indexOf(' ¦ '); return k<0?['',s]:[s.slice(0,k),s.slice(k+3)]; };
const quiz=s=>s.replace(/___/g,'<span class="gap">&nbsp;</span>');
/* A typed answer is right in small letters too (phone keyboards), but German writes nouns and „Sie/Ihnen“ with a capital: the words to point out.
   Same rule and wording as makeGap in the lessons. vor = text before the gap, a = accepted answer, x = typed; the first word of a sentence is left out. */
const gross=(vor,a,x,erste)=>{ const w=x.trim().split(/\s+/), vorn=(erste?/(^|[.!?:„–→])\s*$/:/[.!?:„–→]\s*$/).test(vor);
  return a.split(' ').filter((y,i)=>!(vorn&&!i)&&/^\p{Lu}/u.test(y)&&/^\p{Ll}/u.test(w[i]||'')); };
function ask(){
  if(DG.canSpeak) speechSynthesis.cancel();
  if(round.i>=round.queue.length) return finish();
  const card=round.queue[round.i], x=card.x, n=round.items.length, s=byId[x.id.split('.')[0]];
  draw('<div class="bar2"><button type="button" class="skip" id="quit">✕ Beenden</button><span>'+(card.retry?'<span class="re">↻ nochmal</span>':(round.done+1)+' / '+n)+'</span></div><div class="steps"><i style="width:'+Math.round(100*round.done/n)+'%"></i></div>'+
    (round.meta.s?'':'<p class="task">'+s.ic+' '+s.name+'</p>')+'<div id="q"></div><div id="after"></div>');
  $('quit').onclick=round.meta.back; TYPES[x[1]](x,$('q'),card); top();
}
const pic=(x,k)=>x[k]?DG.bild(x[k]):'';
const TYPES={
  w(x,el,card){
    const [ctx,main]=body(x[2]), opts=shuffle(x[3]), g=main.includes('___');
    el.innerHTML=pic(x,5)+(ctx?'<p class="ctx">'+ctx+'</p>':'')+'<div class="q-prompt long">'+quiz(main)+'</div><div class="opts" style="margin-top:12px">'+opts.map((t,i)=>'<button type="button" class="opt"><kbd>'+(i+1)+'</kbd>'+t+'</button>').join('')+'</div>';
    const b=[...el.querySelectorAll('.opt')], answer=i=>{ if(!b[i]||b[0].disabled) return; const ok=opts[i]===x[3][0];
      b.forEach((y,j)=>{ y.disabled=true; if(opts[j]===x[3][0]){ y.classList.add('correct'); y.append(' ✓'); } else if(j===i){ y.classList.add('wrong'); y.append(' ✗'); } });
      result(card,ok,(g?'<p class="full">'+gapped(main,[x[3][0]])+'</p>':'')+'<p>'+x[4]+'</p>',g?gapped(main,[x[3][0]]):x[3][0],opts[i],x[3][0]); };
    b.forEach((y,i)=>y.onclick=()=>answer(i)); keys=e=>{ if(/^[1-5]$/.test(e.key)){ answer(e.key-1); return true; } };
  },
  l(x,el,card){
    const [ctx,main]=body(x[2]), sol=[].concat(x[3]).map(a=>a.split('|')); let n=0;
    el.innerHTML=pic(x,5)+(ctx?'<p class="ctx">'+ctx+'</p>':'')+'<form id="f"><div class="q-prompt long" style="line-height:2.1">'+main.replace(/___/g,()=>{ const i=n++; return '<input style="--w:'+Math.max(6,Math.min(20,sol[i][0].length+3))+'ch" aria-label="Lücke '+(i+1)+'" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="de" enterkeyhint="'+(i<sol.length-1?'next':'done')+'">'; })+
      '</div><div class="btns"><button type="button" id="dunno">Weiß ich nicht</button><button class="main">Prüfen</button></div></form>';
    const ins=[...el.querySelectorAll('input')]; ins[0].focus({preventScroll:true});
    const solve=give=>{ if(ins[0].disabled) return; const form=i=>x.streng[i]?s=>s.trim().replace(/\s+/g,' '):norm, hit=ins.map((b,i)=>!give&&sol[i].some(a=>form(i)(a)===form(i)(b.value))), ok=hit.every(Boolean), seen=sol.map((a,i)=>hit[i]?a.find(y=>form(i)(y)===form(i)(ins[i].value)):a[0]);
      ins.forEach((b,i)=>{ b.disabled=true; b.classList.add(hit[i]?'ok':'no'); }); el.querySelector('.btns').remove();
      const vor=main.replace(/<[^>]+>/g,'').split('___'), klein=ok?ins.flatMap((b,i)=>x.streng[i]?[]:gross(vor[i]||'',seen[i],b.value,!i)):[];
      result(card,ok,'<p class="full">'+gapped(main.replace(/<small>.*?<\/small>/g,''),seen)+'</p>'+(klein.length?'<p>Achte auf '+(klein.length>1?'die großen':'den großen')+' Anfangsbuchstaben: '+klein.map(y=>'<b>'+y+'</b>').join(', ')+'.</p>':'')+'<p>'+x[4]+'</p>',gapped(main.replace(/<small>.*?<\/small>/g,''),seen),give?'':ins.map(b=>DG.esc(b.value)).join(' · '),sol.map(a=>a[0]).join(' · ')); };
    $('dunno').onclick=()=>solve(true);
    $('f').onsubmit=e=>{ e.preventDefault(); const empty=ins.find(b=>!b.value.trim()); empty?empty.focus():solve(false); };
  },
  s(x,el,card){
    const K=Object.keys(x[3]), list=shuffle(K.flatMap(k=>x[3][k].map(t=>[t,k]))), bad=[]; let i=0,right=0;
    el.innerHTML='<p class="ctx">'+x[2]+'</p><div class="card1" id="c" aria-live="polite"></div><div class="bask" style="--k:'+K.length+'">'+K.map((k,j)=>'<div><button type="button">'+k+'</button></div>').join('')+'</div>';
    const cols=[...el.querySelectorAll('.bask>div')], show=()=>{ $('c').textContent=list[i][0]; };
    const put=j=>{ if(i>=list.length||!cols[j]) return; const [t,k]=list[i], ok=K[j]===k, y=document.createElement('span'); y.textContent=t; if(ok) right++; else{ y.className='no'; bad.push([t+' → '+K[j],t+' → '+k]); } cols[K.indexOf(k)].append(y); i++;
      ok?i<list.length&&DG.sound.ok():DG.sound.bad(); if(i<list.length) return show();
      $('c').remove(); cols.forEach(c=>c.firstChild.disabled=true); result(card,right/list.length>=.8,'<p><b>'+right+' von '+list.length+'</b> richtig.'+(right<list.length?' Die roten gehören dorthin, wo sie jetzt stehen.':'')+'</p>'+(x[4]?'<p>'+x[4]+'</p>':''),'',...both(bad)); };
    cols.forEach((c,j)=>c.firstChild.onclick=()=>put(j)); keys=e=>{ if(/^[1-4]$/.test(e.key)){ put(e.key-1); return true; } }; show();
  },
  b(x,el,card){
    const end=(x[3].match(/[.!?]$/)||['.'])[0], cut=s=>s.replace(/[.!?]$/,'').split(' / '), sol=cut(x[3]), rest=shuffle(sol.slice(1)), orders=[sol].concat((x[5]||[]).map(cut)).map(o=>o.join(' ')); let put=[];
    const same=()=>rest.join(' ')===sol.slice(1).join(' '); for(let k=0;k<9&&same()&&rest.length>1;k++) rest.push(rest.shift());
    el.innerHTML='<p class="task">Bau den Satz</p>'+(x[2]?'<p class="ctx">'+x[2]+'</p>':'')+'<div class="line" id="ln"></div><div class="pool" id="po"></div><div class="btns"><button type="button" id="dunno">Weiß ich nicht</button><button type="button" class="main" id="ck" disabled>Prüfen</button></div>';
    const join=o=>o.join(' ').replace(/ ,/g,',')+end;
    const redraw=()=>{ $('ln').innerHTML='<button type="button" class="chip" disabled>'+sol[0]+'</button>'; $('po').innerHTML='';
      put.forEach((r,j)=>{ const b=document.createElement('button'); b.type='button'; b.className='chip'; b.textContent=rest[r]; b.onclick=()=>{ put.splice(j,1); redraw(); }; $('ln').append(b); });
      rest.forEach((t,r)=>{ if(put.includes(r)) return; const b=document.createElement('button'); b.type='button'; b.className='chip'; b.textContent=t; b.onclick=()=>{ put.push(r); redraw(); }; $('po').append(b); });
      $('ck').disabled=put.length<rest.length; };
    const solve=give=>{ const mine=[sol[0]].concat(put.map(r=>rest[r])), ok=!give&&orders.includes(mine.join(' ')); el.querySelectorAll('.chip').forEach(b=>b.disabled=true); el.querySelector('.btns').remove();
      result(card,ok,'<p class="full">'+(ok?join(mine):join(sol))+'</p>'+(!ok&&x[5]?'<p>Auch richtig: '+x[5].map(o=>join(cut(o))).join(' ')+'</p>':'')+'<p>'+x[4]+'</p>',ok?join(mine):join(sol),give?'':join(mine),join(sol)); };
    $('dunno').onclick=()=>solve(true); $('ck').onclick=()=>solve(false); redraw();
    keys=e=>{ if(e.key==='Enter'&&!$('ck').disabled){ solve(false); return true; } if(e.key==='Backspace'&&put.length){ put.pop(); redraw(); return true; } const b=/^[1-9]$/.test(e.key)&&$('po').children[e.key-1]; if(b){ b.click(); return true; } };
  },
  f(x,el,card){
    const bits=x[3].split(/(\[[^\]]+\])/).flatMap(s=>s[0]==='['?[s.slice(1,-1).split('>')]:s.split(/(\s+)/)), bad=bits.filter(Array.isArray), extra=[]; let found=0,miss=0,done=false;
    el.innerHTML='<p class="task">Finde '+(bad.length===1?'den Fehler':'die '+bad.length+' Fehler')+' und tippe sie an</p><p class="ctx">'+x[2]+'</p><div class="txt" id="tx"></div><div class="btns"><button type="button" id="dunno">Auflösen</button></div>';
    const tx=$('tx'), fix=[], end=()=>{ done=true; const at=[...tx.querySelectorAll('[data-bad]')], lost=bad.filter((b,i)=>!at[i].dataset.ok); fix.forEach(f=>f()); tx.querySelectorAll('button').forEach(b=>b.disabled=true); el.querySelector('.btns').remove();
      result(card,found===bad.length&&miss<=1,'<p><b>'+found+' von '+bad.length+'</b> gefunden'+(miss?', '+miss+(miss===1?' Wort war':' Wörter waren')+' schon richtig':'')+'.</p><ul>'+bad.map(b=>'<li><s>'+b[0]+'</s> → <b>'+b[1]+'</b>: '+b[2]+'</li>').join('')+'</ul>','',...both(lost.map(b=>['„'+b[0]+'“ nicht gefunden',b[0]+' → '+b[1]]).concat(extra.map(w=>['„'+w+'“ für falsch gehalten',w+' ist richtig'])))); };
    bits.forEach(w=>{ if(typeof w==='string'&&!w.trim()){ tx.append(w); return; } const b=document.createElement('button'); b.type='button';
      if(Array.isArray(w)){ b.textContent=w[0]; b.dataset.bad=1; const open=()=>{ if(b.dataset.ok) return; b.dataset.ok=1; b.innerHTML='<s>'+w[0]+'</s> <b>'+w[1]+'</b>'; b.disabled=true; }; fix.push(open); b.onclick=()=>{ if(done||b.dataset.ok) return; open(); found++; if(found===bad.length) end(); else DG.sound.ok(); }; }
      else{ b.textContent=w; b.onclick=()=>{ if(done||b.className) return; b.className='fine'; miss++; extra.push(w); DG.sound.bad(); }; }
      tx.append(b); });
    $('dunno').onclick=end;
  },
  p(x,el,card){
    const L=shuffle(x[3].map((a,i)=>i)), R=shuffle(x[3].map((a,i)=>i)), bad=[]; let sel=null,done=0,miss=0;
    el.innerHTML='<p class="ctx">'+x[2]+'</p><div class="pairs"><div>'+L.map(i=>'<button type="button" data-a="'+i+'">'+x[3][i][0]+'</button>').join('')+'</div><div>'+R.map(i=>'<button type="button" data-b="'+i+'">'+x[3][i][1]+'</button>').join('')+'</div></div>';
    const mark=()=>el.querySelectorAll('.pairs button').forEach(b=>b.setAttribute('aria-pressed',b===sel));
    el.querySelectorAll('.pairs button').forEach(b=>b.onclick=()=>{ const side=y=>'a' in y.dataset, val=y=>y.dataset.a||y.dataset.b;
      if(!sel||side(sel)===side(b)){ sel=sel===b?null:b; return mark(); }
      if(val(sel)===val(b)){ [sel,b].forEach(y=>{ y.disabled=true; y.className='ok'; }); sel=null; mark(); if(++done===x[3].length) result(card,miss<=1,'<p>'+(miss?(miss===1?'Ein Paar war':miss+' Versuche waren')+' zuerst falsch.':'Alle Paare auf Anhieb!')+'</p>'+(x[4]?'<p>'+x[4]+'</p>':''),'',...both(bad)); else DG.sound.ok(); }
      else{ miss++; DG.sound.bad(); const two=[sel,b], [l,m]=side(sel)?[sel,b]:[b,sel], k=l.dataset.a; bad.push([l.textContent+' + '+m.textContent,x[3][k][0]+' + '+x[3][k][1]]); sel=null; mark(); two.forEach(y=>y.classList.add('no')); setTimeout(()=>two.forEach(y=>y.classList.remove('no')),600); } });
  },
  t(x,el,card){
    const holes=[], html=x[3].replace(/\{([^}]+)\}/g,(m,s)=>{ const [o,why]=s.split('|'); holes.push([o.split('/'),why]); return '<span class="hole">&nbsp;</span>'; }), bad=[]; let i=0,right=0; const notes=[];
    el.innerHTML='<p class="task">Was passt in die gelbe Lücke?</p><p class="ctx">'+x[2]+'</p><div class="txt">'+html+'</div><div class="opts" id="op"></div>';
    const hs=[...el.querySelectorAll('.hole')]; let opts=[];
    const show=()=>{ hs[i].classList.add('now'); opts=shuffle(holes[i][0]); $('op').innerHTML=opts.map((t,j)=>'<button type="button" class="opt"><kbd>'+(j+1)+'</kbd>'+t+'</button>').join(''); [...$('op').children].forEach((b,j)=>b.onclick=()=>put(j)); };
    const put=j=>{ if(i>=holes.length||opts[j]===undefined) return; const [o,why]=holes[i], ok=opts[j]===o[0], h=hs[i]; h.className=ok?'good':'bad'; h.textContent=o[0]; if(ok) right++; else bad.push([opts[j]+' (Lücke '+(i+1)+')',o[0]]), notes.push('<li><s>'+opts[j]+'</s> → <b>'+o[0]+'</b>'+(why?': '+why:'')+'</li>'); i++;
      if(i<holes.length){ ok?DG.sound.ok():DG.sound.bad(); return show(); } $('op').remove(); el.querySelector('.task').remove();
      result(card,right/holes.length>=.8,'<p><b>'+right+' von '+holes.length+'</b> richtig.</p>'+(notes.length?'<ul>'+notes.join('')+'</ul>':''),DG.plain(el.querySelector('.txt').innerHTML),...both(bad)); };
    keys=e=>{ if(/^[1-4]$/.test(e.key)){ put(e.key-1); return true; } }; show();
  }
};
// Several mistakes in one exercise: [[given, right],…] → given and right answer for the learning record
const both=l=>[l.map(x=>x[0]).join(' · '),l.map(x=>x[1]).join(' · ')];
function result(card,ok,html,say,a,r){   // a given answer, r right answer
  const x=card.x, info={q:'uebung:'+x.id.split('.')[0],id:x[0],ok,neu:!card.retry,sub:x.lv+1,t:quiz(x[2]||'Bau den Satz'),a,r}; DG.logAnswer(info); ok?DG.sound.ok():DG.sound.bad();
  if(ok&&a&&MULTI.includes(x[1])&&window.STAND) STAND.log({...info,ok:false,neu:false});   // passed, but not without a mistake
  if(!ok){ note(x.id,false); if(!card.retry) round.missed.push(x); // comes back up to twice in the same round, so that every round ends
    const again=(card.retry||0)+1; if(again<3&&!MULTI.includes(x[1])) round.queue.splice(Math.min(round.i+4,round.queue.length),0,{x,retry:again}); }
  else if(!card.retry){ round.right++; note(x.id,true); }
  if(!card.retry) round.done++;
  shown=Date.now(); $('after').innerHTML='<div class="fb show '+(ok?'ok':'no')+'" role="status"><b>'+(ok?'✓ Richtig!':'✗ Noch nicht.')+'</b>'+html+'</div><div class="btns"><button type="button" class="main" id="next">Weiter →</button></div>';
  if(DG.canSpeak&&say){ const b=document.createElement('button'); b.type='button'; b.className='say'; b.textContent='🔊 Anhören'; b.onclick=()=>DG.speak(DG.plain(say)); $('after').firstChild.appendChild(b); }
  $('next').onclick=()=>{ round.i++; ask(); }; $('next').focus({preventScroll:true}); $('next').scrollIntoView({block:'nearest'});
  keys=e=>{ if(e.key==='Enter'){ $('next').click(); return true; } };
}
// One exercise in short, for the list at the end.
const short=x=>{ const [,m]=body(x[2]), clean=s=>s.replace(/<small>.*?<\/small>/g,'');
  return x[1]==='w'?(m.includes('___')?gapped(m,[x[3][0]]):DG.plain(m)+' → <b>'+x[3][0]+'</b>')+'<small>'+x[4]+'</small>':x[1]==='l'?gapped(clean(m),[].concat(x[3]).map(a=>a.split('|')[0]))+'<small>'+x[4]+'</small>':
    x[1]==='b'?x[3].replace(/ \/ /g,' ').replace(/ ,/g,',')+'<small>'+x[4]+'</small>':DG.plain(x[2])+(x[1]!=='f'&&x[1]!=='t'&&x[4]?'<small>'+x[4]+'</small>':''); };
// Lesson not opened yet: a round of ★★ is then the question „Kann ich das schon?“ (STAND.empfehlung counts its star as known).
const begonnen=s=>{ const l=window.STAND&&STAND.lektion(STAND.lies,s.f.slice(5)); return !!l&&(l.fertig>0||l.alt.length>0); };
const naechste=()=>window.STAND?STAND.empfehlung(STAND.lies,STAND.kursAus(DG.kurs)).naechste:null;   // the next lesson on the way through the course, or null
function finish(){
  const {right,items,missed,meta}=round, n=items.length, pct=Math.round(100*right/n), won=pct>=STAR, had=meta.key&&star(meta.key);
  if(meta.key){ const b=best(); if(!(b[meta.key]>=pct)){ b[meta.key]=pct; store(BEST,b); } }
  if(won) DG.sound.win();
  imSpiel(false); eintragWeg();
  const btn=[], weiter=meta.stopp&&won?naechste():null, probe=!!meta.s&&meta.i===1&&!!window.STAND&&STAND.geht()&&!begonnen(meta.s), alt=()=>{ const l=STAND.lektion(STAND.lies,meta.s.f.slice(5)); return !!l&&l.zu.slice(0,10)<DG.day(); };
  if(meta.stopp||meta.s&&window.STAND&&!probe&&(meta.i>0||alt())) store('deutschgame:training:stufe',{t:DG.day()});
  if(probe) btn.push(won?['Trotzdem zur Lektion',()=>{ location.href=lesson(meta.s); }]:['Übersicht',meta.back],won?['Weiter →',()=>{ location.href='../index.html'; },1]:['Zur Lektion →',()=>{ location.href=lesson(meta.s); },1]);
  else if(meta.s){
    if(won&&meta.next) btn.push(['Nochmal',meta.again],['Weiter zu '+'★'.repeat(meta.i+2)+' →',meta.next,1]);
    else if(won) btn.push(['Nochmal',meta.again],['Übersicht →',meta.back,1]);
    else btn.push(['Übersicht',meta.back],['Noch eine Runde →',meta.again,1]);
  }else if(meta.heute){ store('deutschgame:training:heute',{t:DG.day()}); btn.push(['Noch eine Runde',meta.again],['Fertig für heute →',()=>{ location.href='../index.html'; },1]); }
  else if(won&&meta.key&&weiter) btn.push(['Noch eine Runde',meta.again],['Weiter: Lektion '+weiter.nr+' →',()=>{ location.href='../'+weiter.href; },1]);   // checkpoint passed: the next lesson on the way
  else btn.push(['Alle Übungen',meta.back],['Noch eine Runde →',meta.again,1]);
  const lob=probe?won?'Das kannst du schon! Lektion '+nr(meta.s.n)+' darfst du überspringen.':'Da fehlt noch etwas. Genau dafür ist Lektion '+nr(meta.s.n)+' da.':'';
  draw('<div class="end">'+(meta.s?'<div class="stars">'+stars(meta.s.t)+'</div>':'')+'<div class="score">'+right+' / '+n+'</div>'+
    (lob?lob:won?(meta.key&&!had?'⭐ Stern geholt! ':'')+(pct===100?'Alles richtig, das sitzt.':'Stark, das meiste sitzt.'):pct>=50?(meta.key?'Fast! Ab '+Math.ceil(n*STAR/100)+' richtigen gibt es den Stern.':'Gut geübt. Was du verfehlt hast, kommt morgen wieder.'):'Das war schwer.'+(meta.s?' Lies noch einmal in <a href="'+lesson(meta.s)+'">Lektion '+nr(meta.s.n)+'</a> nach'+(meta.i?' oder nimm eine Stufe leichter.':'.'):' Was du verfehlt hast, kommt morgen wieder.'))+'</div>'+
    (missed.length?'<div class="missed"><h3>Schau dir diese nochmal an</h3>'+missed.map(x=>'<div class="plain">'+short(x)+'</div>').join('')+'</div>':'')+
    '<div class="btns">'+btn.map(([t,,m],i)=>'<button type="button" data-i="'+i+'"'+(m?' class="main"':'')+'>'+t+'</button>').join('')+'</div>'+
    (won&&meta.s&&meta.i===2?'<p style="text-align:center;margin:14px 0 0;font-weight:700">'+follow(meta.s).replace('<a ','<a style="color:var(--accent)" ')+'</p>':'')+(meta.s&&window.STAND&&STAND.geht()?'<p class="hint wie" role="group" aria-label="Wie war diese Runde?">Diese Runde war: '+WIE.map(w=>'<button type="button" class="say" aria-pressed="false">'+w+'</button>').join(' ')+'</p>':''));
  // One tap, optional: rating of this level for the teacher
  panel.querySelectorAll('.wie button').forEach(b=>b.onclick=()=>{ const on=b.getAttribute('aria-pressed')!=='true'; STAND.werte('uebung:'+meta.s.t,meta.i+1,on?b.textContent:null); panel.querySelectorAll('.wie button').forEach(y=>y.setAttribute('aria-pressed',on&&y===b)); });
  panel.querySelectorAll('.btns [data-i]').forEach(b=>b.onclick=btn[b.dataset.i][1]); panel.querySelector('.btns .main').focus({preventScroll:true}); round=null; top();
}
document.addEventListener('keydown',e=>{
  if(!keys||e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.target.tagName==='INPUT') return;
  if(e.key==='Enter'&&e.target.closest('button,a')) return;   // the focused element handles it
  if(keys(e)) e.preventDefault();
});

// ---- which page? ----
const home=()=>{ location.href='training.html'; }, fail=()=>{ panel||page({title:'Üben 🎯',tag:'Zu den Lektionen',subtitle:'',footer:''}); draw('<p>Die Aufgaben konnten nicht geladen werden. Bitte lade die Seite neu.</p><a class="go" href="training.html">Alle Übungen</a>'); };
const t=q.get('t'), z=+q.get('z');
if(t==='heute'){ const go=()=>{ const w=lage(), ids=w.faellig.concat(w.alt); return need([...new Set(ids.map(i=>i.split('.')[0]))]).then(()=>{
    // due ones: up to 8 from boxes 1–2, the rest from 3–4, the longest waiting first; free places: refreshers, ★★ and ★★★ before ★, the longest not seen first
    const by=Object.fromEntries(all(Object.keys(packs)).map(x=>[x.id,x])), have=l=>shuffle(l.map(i=>by[i]).filter(Boolean)), wait=(a,b)=>{ const x=P.due(a.id)||'', y=P.due(b.id)||''; return x<y?-1:x>y?1:0; };
    const F=have(w.faellig).sort(wait), A=F.filter(x=>P.box(x.id)<=2), B=F.filter(x=>P.box(x.id)>2), nA=Math.min(A.length,Math.max(8,MIX-B.length)), items=A.slice(0,nA).concat(B.slice(0,MIX-nA));
    const alt=have(w.alt).sort((a,b)=>((b.lv>0)-(a.lv>0))||wait(a,b)).slice(0,MIX-items.length);
    const nur=!items.length&&alt.length>0;   // nothing is due, only refreshers
    mixed(nur?'Altes auffrischen 🔁':'Heute wiederholen 🔁',nur?'Aufgaben, die du seit mindestens drei Wochen nicht gesehen hast.':'Zuerst das, was du verfehlt hast. Ist noch Platz, kommt Altes zur Auffrischung dazu.',shuffle(items.concat(alt)),{again:go,back:home,heute:true}); }).catch(fail); }; go(); }
else if(teile.some(x=>x[0]===z)){
  // Before the end of a part: only the topics whose lesson is begun or whose pack was practised (three or more, otherwise all). Then no star, it belongs to the whole part.
  const alle=topics.filter(s=>s.z===z), box=load('deutschgame:training',{})||{};
  const kennt=alle.filter(s=>begonnen(s)||Object.keys(box).some(k=>k.startsWith(s.t+'.'))), teil=kennt.length>=3&&kennt.length<alle.length, name=teile.find(x=>x[0]===z)[1];
  const ids=(teil?kennt:alle).map(s=>s.t), go=()=>need(ids).then(()=>{
    // one exercise per topic in turn, weak and due ones first, the easy level only when nothing else is left
    const per=shuffle(ids).map(i=>shuffle(packs[i].levels.flat()).sort((a,b)=>(P.isDue(b.id)-P.isDue(a.id))||((b.lv>0)-(a.lv>0)))), items=[]; for(let k=0;items.length<MIX;k++) per.forEach(l=>{ if(items.length<MIX&&l[k]) items.push(l[k]); });
    mixed('Zwischenstopp Teil '+platz(z)+' 🏁',teil?'Zwölf Aufgaben aus den '+kennt.length+' Lektionen von „'+name+'“, die du schon kennst. Den Stern gibt es am Ende des Teils.':'Zwölf Aufgaben quer durch „'+name+'“.',shuffle(items),{key:teil?'':'z'+z,stopp:!teil,again:go,back:home}); }).catch(fail); go(); }
else if(byId[t]) need([t]).then(()=>{ document.title='Üben — '+DG.plain(byId[t].name); topic(byId[t]); }).catch(fail);
else overview();
addEventListener('pageshow',e=>{ if(e.persisted&&!round) location.reload(); });
DG.training={packs,need,topics,TYPES,get now(){ const c=round&&round.queue[round.i]; return c&&c.x; }};   // now = the exercise on the screen, for tools/test
})();
