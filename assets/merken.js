/* Remembers the answers of a lesson, brings them back after a reload, and asks for two own sentences and a short rating at the end.
   Loaded after the scripts of the lesson (lektion.js builds the questions). It knows nothing about the quiz helpers: it watches the question blocks
   (.q-block > .q-prompt + button.opt or form.gap, result in .fb.show.ok|no) and restores by answering again with the stored answers.

   deutsch:lektion:<slug> = {v:1, n questions, lauf run number, von, zu first and last answer, s active seconds,
     a:{question id:{k 1 right 0 wrong, z when, p part, t question, a answer,     answers of the current run
                     w 1 = wrong and opened again by „Nur die Fehler noch einmal“, see nurFehler()}}
     wdh: number of questions opened again in this run (missing = a run of first tries)
     alt:[[von,zu,right,answered,n,s],…]                                          finished or restarted runs; a run before a second try at its mistakes
     um:{schwer,klar,lang,text,zu,                                                rating
         satz, satzZu,                                                           two sentences of the learner's own for the teacher, and when they were changed
         brief, briefZu,                                                         a longer text from schreib() in lektion.js
         sprich, sprichZu,                                                       own verdict after the speaking task used last (sprechen.js): gut | nochmal, and when
         sprichJe:{id of the task box:[verdict, title of the task]}}}           the same for every speaking task of the lesson
   The question id is a hash of the prompt without punctuation. If a prompt was corrected, the most similar one is used, see zuordnen(). */
(()=>{
'use strict';
const S=window.STAND; if(!S||!S.geht()) return;
const slug=decodeURIComponent(location.pathname).split('/').pop().replace(/^\d{4}-|\.html$/g,''), KEY=S.LEKTION+slug, Q='lektion:'+slug;
const obj=o=>!!o&&typeof o==='object'&&!Array.isArray(o);
const lies=()=>{ const v=S.lies(KEY); if(v){ if(!obj(v.a)) v.a={}; Object.keys(v.a).forEach(i=>{ if(!obj(v.a[i])) delete v.a[i]; }); if(!Array.isArray(v.alt)) delete v.alt; if(!obj(v.um)) delete v.um; } return v; };
const aender=fn=>{ const v=lies()||{v:1,n:0,lauf:1,von:'',zu:'',s:0,a:{}}; fn(v); const ok=S.schreib(KEY,v); if(!ok) voll(); return v; };
const el=(tag,cls,text)=>{ const e=document.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; if(tag==='button') e.type='button'; return e; };

// ---- questions ----
const bloecke=()=>[...document.querySelectorAll('.q-block')].filter(b=>!b.closest('#aufwaermen'));
const worte=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const hash=s=>{ let h=2166136261; for(const c of s){ h^=c.codePointAt(0); h=Math.imul(h,16777619); } return (h>>>0).toString(36); };
const infos=new WeakMap(); let ende=false;   // ende: every question is answered
function lerne(){   // before the first answer, because some prompts change afterwards
  const da={}; bloecke().forEach(b=>{ let i=infos.get(b);
    if(!i){ const t=S.frageText(b.querySelector('.q-prompt').innerHTML,200), p=b.closest('[id^=part]'), r=[...b.querySelectorAll('.opt')].find(x=>x.dataset.c||x.dataset.correct); i={t,h:hash(worte(t)),p:p?p.id.slice(4):'',r:r?S.klar(r.innerHTML):''}; infos.set(b,i); ende=false; }
    da[i.h]=(da[i.h]||0)+1; i.id=i.h+(da[i.h]>1?'~'+da[i.h]:''); });
}
const optionen=b=>[...b.querySelectorAll('.opts .opt')], fertig=b=>!!b.querySelector('.fb.show'), gut=b=>b.querySelector('.fb').classList.contains('ok');

// ---- recording ----
let spielt=false; const erfasst=new WeakSet();
function pruefe(e){
  const b=e.composedPath().find(x=>x.classList&&x.classList.contains('q-block')); if(!b||b.closest('#aufwaermen')||erfasst.has(b)||!fertig(b)) return;
  erfasst.add(b); if(spielt) return;
  const i=infos.get(b); if(!i) return;
  const ok=gut(b), inp=b.querySelector('.gap input'), wahl=e.target.closest('.opt'), keine=!!inp&&!!wahl&&wahl.classList.contains('dunno');
  const a=inp?(keine?'':inp.value.trim()):S.klar((ok?optionen(b).find(x=>x.classList.contains('correct')):b.querySelector('.opt.wrong')||wahl||b).innerHTML), r=inp&&!ok?S.klar((b.querySelector('.fb b')||b).innerHTML):i.r;
  zeit(); const n=bloecke().length, wann=S.jetzt();
  let zweiter=false;   // a second try after „Nur die Fehler noch einmal“: the history counts first tries only
  aender(v=>{ v.n=n; v.zu=wann; v.von=v.von||wann; v.s=(+v.s||0)+Math.round(sek); sek=0; zweiter=!!(v.a[i.id]&&v.a[i.id].w);
    const x=v.a[i.id]={k:ok?1:0,z:wann,p:i.p,t:i.t}; if(!ok||inp) x.a=a; });
  S.log({q:Q,id:i.id,ok,neu:!zweiter,sub:i.p,t:S.flucht(i.t),a:S.flucht(a),r:S.flucht(r)});
  ende=bloecke().every(fertig); zeige();
}
['click','submit'].forEach(t=>document.addEventListener(t,pruefe));

// ---- time: only while something happens, a pause counts at most 90 seconds ----
let sek=0, zuletzt=Date.now();
function zeit(){ const t=Date.now(); if(!document.hidden&&!ende) sek+=Math.min(90,(t-zuletzt)/1000); zuletzt=t; }
['pointerdown','keydown','scroll'].forEach(t=>addEventListener(t,zeit,{passive:true}));
document.addEventListener('visibilitychange',()=>{ if(!document.hidden){ zuletzt=Date.now(); return; } if(sek>=1&&S.lies(KEY)) aender(v=>{ v.s=(+v.s||0)+Math.round(sek); sek=0; }); });

// ---- bring answers back ----
const aehnlich=(a,b)=>{ const x=new Set(worte(a).split(' ')), y=new Set(worte(b).split(' ')); return 2*[...x].filter(w=>y.has(w)).length/(x.size+y.size); };
// stored answer → block: same id, else the most similar open prompt (the text was corrected). Unmatched answers stay stored.
function zuordnen(v){
  const offen=bloecke().filter(b=>!fertig(b)), paare=[], frei=[], umzug=[];
  Object.keys(v.a).forEach(id=>{ const b=offen.find(b=>infos.get(b).id===id); if(b) paare.push([id,b]); else if(!bloecke().some(b=>infos.get(b).id===id)) frei.push(id); });
  const rest=()=>offen.filter(b=>!paare.some(p=>p[1]===b));
  frei.forEach(id=>{ const x=rest().map(b=>[aehnlich(infos.get(b).t,String(v.a[id].t||'')),b]).sort((a,b)=>b[0]-a[0])[0]; if(x&&x[0]>=.65){ const n=infos.get(x[1]).id; v.a[n]=v.a[id]; v.a[n].t=infos.get(x[1]).t; delete v.a[id]; paare.push([n,x[1]]); umzug.push([id,n]); } });
  return {paare,umzug};
}
function zurueck(){
  const v=lies(); if(!v) return; const {paare,umzug}=zuordnen(v); let anders=umzug.length>0; spielt=true;
  try{ paare.forEach(([id,b])=>{ const x=v.a[id], f=b.querySelector('form.gap'); if(x.w) return;   // opened again: stays open
    if(f){ if(x.a){ f.querySelector('input').value=x.a; f.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true})); } else f.querySelector('.dunno').click(); }
    else{ const o=optionen(b), y=x.k?o.find(y=>y.dataset.c||y.dataset.correct):o.find(y=>S.klar(y.innerHTML)===x.a); if(y) y.click(); }
    if(fertig(b)&&gut(b)!==!!x.k){ x.k=gut(b)?1:0; anders=true; } }); }catch(e){}
  spielt=false; ende=bloecke().every(fertig); if(anders) S.schreib(KEY,v);
  const w=umzug.length&&S.lies(S.VERLAUF+Q); if(w&&w.m){ umzug.forEach(([alt,neu])=>{ if(w.m[alt]&&!w.m[neu]){ w.m[neu]=w.m[alt]; delete w.m[alt]; } }); S.schreib(S.VERLAUF+Q,w); }
}
addEventListener('storage',e=>{ if(e.key===KEY||e.key===null){ zurueck(); zeige(); chips(); } });   // the same lesson in another tab

// ---- texts on the page ----
const CSS=`
.mk-da{margin:12px 0 0;padding:10px 14px;border:1px solid var(--line,#e6e9f2);border-radius:12px;background:var(--bg,#fff);font-size:.95rem}
.mk-da button,.mk-klein button{font:inherit;font-weight:700;color:var(--accent,#1f5fb0);background:none;border:0;padding:6px 0;min-height:44px;margin-right:16px;cursor:pointer;text-decoration:underline;text-underline-offset:3px}
.mk h2{margin-top:0} .mk p{margin:.3em 0}
.mk-reihe{display:block;margin:12px 0 0} .mk-reihe b{display:block;font-size:.92rem;margin-bottom:5px} .mk-reihe>span:not(.mk-klein){display:flex;gap:7px}
.mk-reihe button{font:inherit;font-size:.92rem;line-height:1.25;flex:1;min-width:0;min-height:44px;padding:6px 4px;color:inherit;background:var(--field,#fff);border:1.5px solid var(--edge,var(--line,#e6e9f2));border-radius:10px;cursor:pointer}
.mk-reihe button[aria-pressed=true]{border-color:var(--accent,#1f5fb0);color:var(--accent,#1f5fb0);font-weight:700;box-shadow:inset 0 0 0 1px var(--accent,#1f5fb0)}
.mk textarea{font:inherit;font-size:1rem;display:block;width:100%;min-height:52px;margin-top:5px;padding:8px 10px;color:inherit;background:var(--field,#fff);border:1.5px solid var(--edge,var(--line,#e6e9f2));border-radius:10px;resize:vertical}
.mk-ueben{display:block;background:var(--cta,#b8501a);color:var(--on,#fff);border-radius:10px;padding:12px 14px;margin:10px 0 18px;text-align:center;font-weight:700;text-decoration:none} .mk-ueben[hidden]{display:none}
.mk-klein{font-size:.88rem;color:var(--muted,#5b6172)} .mk-erg{margin:.7em 0} .mk-nur{display:block;font-size:.95rem} .mk-nur button{margin:0}
.mk-wdh{margin:0 0 8px;font-size:.92rem;font-weight:700;color:var(--cta-ink,#a4470f)} .mk-erg a{display:inline-block;position:relative;min-width:30px;padding:8px 6px;text-align:center;font-weight:700} .mk-erg a::after{content:"";position:absolute;inset:-4px -2px}`;
const FRAGEN=[['schwer','Wie schwer war die Lektion?',['zu leicht','genau richtig','zu schwer']],['klar','Waren die Erklärungen klar?',['ja','teilweise','nein']],['lang','Wie war die Länge?',['zu kurz','genau richtig','zu lang']]];
let da, erg, ueben, box, info, felder;
const hin=b=>{ b.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}); };
const knopf=(text,fn)=>{ const b=el('button','',text); b.onclick=fn; return b; };
function voll(){ if(info) info.textContent='Dein Browser hat keinen Platz mehr. Diese Antworten werden nicht gespeichert.'; }
function vonVorn(){
  if(!confirm('Alle Fragen dieser Lektion wieder öffnen? Dein bisheriges Ergebnis bleibt im Lernstand.')) return;
  aender(v=>{ const a=Object.values(v.a); v.alt=(v.alt||[]).concat([[v.von,v.zu,a.filter(x=>x.k).length,a.length,v.n,v.s]]).slice(-30); v.a={}; delete v.wdh; v.lauf=(+v.lauf||1)+1; v.von=''; v.s=0; }); sek=0;
  scrollTo(0,0); location.reload();
}
/* „Nur die Fehler noch einmal“: the run so far is kept in alt as the result of the first try, the right answers stay answered,
   the wrong ones are marked (w) and are open again after the reload. Nothing is lost, so there is no question first. */
const HIN='deutsch:hin';
function nurFehler(){
  let n=0;
  aender(v=>{ const a=Object.values(v.a), f=a.filter(x=>!x.k&&!x.w); n=f.length; if(!n) return;
    v.alt=(v.alt||[]).concat([[v.von,v.zu,a.filter(x=>x.k).length,a.length,v.n,v.s]]).slice(-30); f.forEach(x=>{ x.w=1; }); v.wdh=a.filter(x=>x.w).length; v.lauf=(+v.lauf||1)+1; v.s=0; }); sek=0;
  if(!n) return; try{ sessionStorage.setItem(HIN,'1'); }catch(e){} location.reload();
}
function zeige(){
  if(!erg) return; const l=bloecke(), f=l.filter(fertig), r=f.filter(gut).length, falsch=f.filter(b=>!gut(b)), offen=l.filter(b=>!fertig(b));
  erg.textContent=''; if(ueben) ueben.hidden=!f.length; if(!f.length) return;
  erg.append(el('span','',offen.length?'Noch '+offen.length+(offen.length===1?' Frage ist':' Fragen sind')+' offen, '+r+' von '+f.length+' waren richtig. ':r+' von '+l.length+' Fragen waren richtig. '));
  if(falsch.length&&falsch.length<=12){ erg.append(document.createTextNode('Deine Fehler:')); falsch.forEach((b,i)=>{ const a=el('a','',String(i+1)); a.href='#'; a.setAttribute('aria-label','Zu Fehler '+(i+1)); a.onclick=e=>{ e.preventDefault(); hin(b); }; erg.append(' ',a); }); }
  if(falsch.length&&!offen.length){ const p=el('span','mk-klein mk-nur'); p.append(knopf('Nur die Fehler noch einmal',nurFehler)); erg.append(p); }
}
function chips(){ const u=(lies()||{}).um||{}; box.querySelectorAll('[data-f]').forEach(b=>b.setAttribute('aria-pressed',u[b.dataset.f]===b.textContent)); felder.forEach(([f,k])=>{ if(document.activeElement!==f){ f.value=typeof u[k]==='string'?u[k]:''; if(k==='brief') f.dispatchEvent(new Event('input')); } }); }
const gemerkt=()=>{ info.textContent='✓ Gemerkt. Du kannst es jederzeit ändern.'; };
function umfrage(fn){ aender(v=>{ const u=v.um||{}; fn(u); u.zu=S.jetzt(); if(Object.keys(u).length>1) v.um=u; else delete v.um; v.n=v.n||bloecke().length; }); }

// A free text, saved while typing. k = its name in the rating
function schreibfeld(k,titel,hilfe){
  const lab=el('label','mk-reihe'), f=el('textarea'); lab.append(el('b','',titel)); if(hilfe) lab.append(el('span','mk-klein',hilfe)); f.maxLength=600; f.rows=2; f.dataset.t=k; lab.append(f); felder.push([f,k]);
  merke(f,k); return lab;
}
function merke(f,k){
  let t; const sichern=()=>{ clearTimeout(t); const w=f.value.trim(), u=(lies()||{}).um||{}; if((u[k]||'')===w) return; umfrage(u=>{ if(w) u[k]=w; else delete u[k]; if(k!=='text'){ if(w) u[k+'Zu']=S.jetzt(); else delete u[k+'Zu']; } }); gemerkt(); };
  f.addEventListener('input',()=>{ clearTimeout(t); t=setTimeout(sichern,600); }); f.onblur=sichern; addEventListener('pagehide',sichern);
}
function bauen(){
  felder=[];
  const st=el('style','',CSS); document.head.append(st);
  // returning: one line under the introduction
  const v=lies(), lead=document.querySelector('.lead');
  if(v&&lead){
    const l=bloecke(), f=l.filter(fertig), offen=l.filter(b=>!fertig(b)), x=(v.alt||[]).slice(-1)[0]; da=el('div','mk-da');
    if(f.length){
      da.append(el('div','',offen.length?'Willkommen zurück! '+f.length+' von '+l.length+' Fragen hast du schon beantwortet.':'Diese Lektion hast du schon gemacht: '+f.filter(gut).length+' von '+l.length+' richtig.'));
      if(offen.length) da.append(knopf('Weiter zur nächsten Frage',()=>hin(offen.find(b=>!fertig(b))||offen[0]))); else if(f.some(b=>!gut(b))) da.append(knopf('Nur die Fehler noch einmal',nurFehler));
      da.append(knopf('Von vorn anfangen',vonVorn));
    }else if(Array.isArray(x)) da.append(el('div','','Beim letzten Mal: '+(+x[2]||0)+' von '+(+x[3]||0)+' richtig'+(S.datum(x[1])?', am '+S.datum(x[1]):'')+'.'));
    if(da.firstChild) lead.after(da);
  }
  // at the end: result and rating
  box=el('div','card mk'); box.id='rueckblick'; box.append(el('h2','','Dein Rückblick'),erg=el('p','mk-erg'));
  const ziel=[...document.querySelectorAll('a[href*="games/"]')].find(a=>a.textContent.startsWith('🎯'));   // the practice of this lesson, from the box „Jetzt vertiefen“ further down
  if(ziel){ ueben=el('a','mk-ueben',ziel.textContent.replace('🎯','🎯 Jetzt üben:')); ueben.href=ziel.getAttribute('href'); box.append(ueben); }
  box.append(schreibfeld('satz','Schreib zwei eigene Sätze (freiwillig)','Benutz etwas Neues aus dieser Lektion, zum Beispiel für deine Arbeit. Dein Lehrer korrigiert die Sätze, wenn du ihm deinen Lernstand gibst.'));
  FRAGEN.forEach(([f,t,w])=>{ const d=el('div','mk-reihe'), s=el('span'); d.setAttribute('role','group'); d.setAttribute('aria-label',t); d.append(el('b','',t),s);
    w.forEach(x=>{ const b=el('button','',x); b.dataset.f=f; b.onclick=()=>{ const an=b.getAttribute('aria-pressed')!=='true'; umfrage(u=>{ if(an) u[f]=x; else delete u[f]; }); chips(); gemerkt(); }; s.append(b); }); box.append(d); });
  box.append(schreibfeld('text','Was war unklar? (freiwillig)'));
  info=el('p','mk-klein','Wähle in jeder Zeile eine Antwort. Damit passt dein Lehrer die nächsten Lektionen an.'); info.setAttribute('role','status');
  const mehr=el('p','mk-klein'), a=el('a','','Lernstand speichern'); a.href='../index.html#stand'; mehr.append('Alles bleibt in diesem Browser, bis du es selbst weitergibst: ',a,'.'); box.append(info,mehr);
  const ask=document.querySelector('.ask'); if(ask) ask.before(box); else document.querySelector('.wrap').append(box);
  document.querySelectorAll('.schreib textarea').forEach(f=>{ felder.push([f,'brief']); merke(f,'brief'); });
  // Speaking: the verdict of every task (sprechen.js sends the event from its box), and a reminder at the tasks the learner wanted to do again
  const titel=b=>{ const v=b.previousElementSibling, h=v&&v.tagName==='H3'?v:(b.closest('.card')||document).querySelector('h2'); return h?S.klar(h.innerHTML.replace(/<span class="n">.*?<\/span>/,''),60):''; };
  document.addEventListener('gesprochen',e=>{ const b=e.target&&e.target.closest?e.target.closest('.sp'):null; umfrage(u=>{ u.sprich=e.detail; u.sprichZu=S.jetzt(); if(b&&b.id){ if(!obj(u.sprichJe)) u.sprichJe={}; u.sprichJe[b.id]=[e.detail,titel(b)]; } }); gemerkt(); });
  const je=((lies()||{}).um||{}).sprichJe; if(obj(je)) Object.keys(je).forEach(id=>{ const b=document.getElementById(id); if(b&&b.classList.contains('sp')&&Array.isArray(je[id])&&je[id][0]==='nochmal') b.prepend(el('p','mk-wdh','🔁 Das wolltest du noch einmal üben.')); });
  chips(); zeige();
  try{ if(sessionStorage.getItem(HIN)){ sessionStorage.removeItem(HIN); const b=bloecke().find(b=>!fertig(b)); if(b) setTimeout(()=>hin(b),60); } }catch(e){}
}
try{ lerne(); zurueck(); bauen(); }catch(e){}
})();
