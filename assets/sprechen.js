/* Speaking: nothing here is graded by a machine, nothing leaves the device.
     sprich(id,{auftrag,zeit,hilfe:[…],muster,achte})   a task to speak about, with a clock and an optional recording
        auftrag  situation and task (HTML) · zeit  seconds, default 45 · hilfe  words or first halves of sentences, closed at first
        muster   one good answer as plain text (it is also read aloud) · achte  one line: what to listen for in your own recording
        nach     function(verdict), only for games; lessons store the verdict through merken.js („gut“ / „nochmal“): the box sends the event „gesprochen“, so it needs an id
        Also for games: kurz  seconds for a button „Dasselbe in … Sekunden“ after a full attempt (the same talk again, faster) ·
        ende  function(seconds, timeUp) after each attempt · urteil:false  no verdict
        → returns a function that ends the clock and the recording at once, for a page that leaves the task
     <button data-sag="Guten Tag!">                     reads the German text aloud; data-tempo=".7" slower. Without a German voice these buttons disappear.
     sag(text,tempo), stumm() stop, kannSagen()
   Used by lessons and by games/reden.html. The recording lives in the memory of the page and is gone when it closes. */
const {sprich,sag,stumm,kannSagen}=(()=>{
'use strict';
const syn=window.speechSynthesis, el=(t,c,h)=>{ const e=document.createElement(t); if(c) e.className=c; if(h!=null) e.innerHTML=h; if(t==='button') e.type='button'; return e; };
document.head.append(el('style','',`
.sp-auf{margin:0 0 8px} .sp-reihe{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 0}
.sp-knopf,[data-sag]{font:inherit;font-weight:700;min-height:44px;padding:8px 14px;border-radius:10px;border:1.5px solid var(--line);background:var(--field,#fff);color:inherit;cursor:pointer}
.sp-knopf.los{border-color:transparent;background:var(--accent);color:var(--on,#fff)} .sp-knopf[aria-pressed=true]{border-color:var(--accent);color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}
[data-sag]{min-height:40px;padding:5px 11px;font-size:.92rem} [data-sag]::before{content:"🔊 ";font-weight:400} .stumm [data-sag]{display:none}
.sp-uhr{height:10px;border-radius:6px;background:var(--off,#e9ecf5);overflow:hidden;margin:12px 0 4px} .sp-uhr i{display:block;height:100%;background:var(--accent);width:100%}
.sp-zahl{font-weight:800;font-size:1.05rem;font-variant-numeric:tabular-nums} .sp-rot{color:var(--bad)}
.sp details{margin:8px 0 0} .sp summary{cursor:pointer;font-weight:700;color:var(--accent);min-height:32px} .sp details ul{margin:.3em 0;padding-left:1.2em}
.sp-muster{margin:10px 0 0;padding:11px 14px;border-radius:10px;background:var(--good-bg);color:var(--good-ink,#155e34)} .sp-muster:focus{outline:none} .sp-muster p{margin:.3em 0}
.sp audio{display:block;width:100%;margin:10px 0 0} .sp-klein{font-size:.88rem;color:var(--muted)}`));

// ---- reading aloud ----
const guete=v=>(/^de[-_](DE|CH)/i.test(v.lang)?2:0)+(/google|natural|neural|premium|enhanced|siri/i.test(v.name)?4:0)-(/^(eddy|flo|grandma|grandpa|oma|opa|reed|rocko|sandy|shelley)\b/i.test(v.name)?9:0);   // joke voices last
let stimme=null; const wahl=()=>{ stimme=(syn&&syn.getVoices()||[]).filter(v=>/^de/i.test(v.lang)).sort((a,b)=>guete(b)-guete(a))[0]||null; document.documentElement.classList.toggle('stumm',!stimme); };
if(syn&&window.SpeechSynthesisUtterance){ wahl(); syn.addEventListener&&syn.addEventListener('voiceschanged',wahl); } else document.documentElement.classList.add('stumm');
let auftrag=0; const kannSagen=()=>!!stimme, stumm=()=>{ auftrag++; if(syn) syn.cancel(); };
// one utterance per sentence: some browsers stop after 15 seconds, and swallow a text right after cancel()
function sag(text,tempo){ if(!syn) return; if(!stimme) wahl(); const nr=++auftrag, pause=syn.speaking||syn.pending?80:0; syn.cancel();
  setTimeout(()=>{ if(nr!==auftrag) return; (text.match(/[^.!?…]+[.!?…]*["“”)]*\s*/g)||[text]).forEach(x=>{ const u=new SpeechSynthesisUtterance(x.trim()); u.lang='de-DE'; if(stimme) u.voice=stimme; u.rate=+tempo||.95; syn.speak(u); }); },pause); }
document.addEventListener('click',e=>{ const b=e.target.closest('[data-sag]'); if(b) sag(b.dataset.sag,b.dataset.tempo); });

// ---- a task to speak about ----
let laeuft=null;   // only one clock at a time
function sprich(wo,o){
  const box=typeof wo==='string'?document.getElementById(wo):wo; box.classList.add('sp'); const zeit=o.zeit||45, dauer=s=>s<60?s+' Sekunden':s%60?Math.floor(s/60)+' Min. '+s%60+' Sek.':s/60+(s===60?' Minute':' Minuten');
  const kann=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder); let versuche=0, weg=false;
  box.append(el('div','sp-auf',o.auftrag));
  if(o.hilfe&&o.hilfe.length) box.append(el('details','','<summary>Hilfe: So kannst du anfangen</summary><ul><li>'+o.hilfe.join('</li><li>')+'</li></ul>'));
  const feld=el('div'); feld.setAttribute('aria-live','polite'); box.append(feld);
  const knopf=(t,fn,c)=>{ const b=el('button','sp-knopf'+(c?' '+c:''),t); b.onclick=fn; return b; }, reihe=(...k)=>{ const r=el('div','sp-reihe'); r.append(...k); return r; };
  const leeren=()=>{ const f=feld.contains(document.activeElement); feld.textContent=''; return f?b=>b.focus({preventScroll:true}):()=>{}; };   // the button that was pressed goes: hand the focus to its successor
  function start(){ const fokus=leeren(), wahl=reihe(...(kann?[knopf('🎙️ Sprechen und aufnehmen',()=>los(true),'los'),knopf('⏱️ Nur sprechen',()=>los(false))]:[knopf('⏱️ Los, '+dauer(zeit)+' sprechen',()=>los(false),'los')])); feld.append(wahl); fokus(wahl.firstChild);
    if(!versuche) feld.append(el('p','sp-klein',dauer(zeit)+', laut und ohne Pause zum Nachschlagen.'+(kann?' Die Aufnahme bleibt auf deinem Gerät und verschwindet, wenn du die Seite schließt.':''))); }
  async function los(mit,sek=zeit){
    if(laeuft) laeuft(); stumm(); let rec=null, ton=null; const teile=[], fokus=leeren();
    if(mit){ try{ ton=await navigator.mediaDevices.getUserMedia({audio:true}); if(weg) return ton.getTracks().forEach(t=>t.stop()); rec=new MediaRecorder(ton); rec.ondataavailable=e=>{ if(e.data.size) teile.push(e.data); }; rec.start(); }
      catch(e){ if(ton) ton.getTracks().forEach(t=>t.stop()); ton=rec=null; feld.append(el('p','sp-klein','Kein Zugriff auf das Mikrofon. Sprich trotzdem laut, nur ohne Aufnahme.')); } }
    if(weg) return; versuche++; const uhr=el('div','sp-uhr','<i></i>'), zahl=el('div','sp-zahl'), anfang=Date.now(); zahl.setAttribute('role','timer'); let t, aus=false;
    const ende=()=>{ if(aus) return; aus=true; clearInterval(t); laeuft=null; const s=Math.min(sek,Math.round((Date.now()-anfang)/1000)), zeigen=url=>{ if(weg) return; fertig(url,!!rec,sek); if(o.ende) o.ende(s,s>=sek); };
      if(rec){ rec.onstop=()=>{ ton.getTracks().forEach(t=>t.stop()); zeigen(teile.length&&!weg?URL.createObjectURL(new Blob(teile,{type:rec.mimeType||'audio/webm'})):''); }; rec.stop(); } else zeigen(''); };
    const zeige=()=>{ const rest=sek-(Date.now()-anfang)/1000; uhr.firstChild.style.width=Math.max(0,rest/sek*100)+'%'; zahl.innerHTML=(rec?'<span class="sp-rot">●</span> ':'')+'Noch '+Math.max(0,Math.ceil(rest))+' Sekunden'; if(rest<=0) ende(); };
    const f=knopf('Fertig',ende); laeuft=ende; feld.append(uhr,zahl,reihe(f)); fokus(f); zeige(); t=setInterval(zeige,200);
  }
  function fertig(url,mit,sek){ const fokus=leeren(), nochmal=fn=>()=>{ if(url) URL.revokeObjectURL(url); fn(); };
    if(url){ const a=el('audio'); a.controls=true; a.src=url; feld.append(el('p','sp-klein','Deine Aufnahme:'+(o.achte?' Hör dir zu und achte auf eines: '+o.achte:'')),a); } else if(o.achte) feld.append(el('p','sp-klein','Denk kurz zurück: '+o.achte));
    const m=el('div','sp-muster'); m.hidden=true; m.tabIndex=-1; m.append(el('p','','<b>So könnte es klingen:</b>'),el('p','',o.muster)); const s=el('button','','Vorlesen'); s.type='button'; s.dataset.sag=o.muster.replace(/<[^>]+>/g,''); m.append(s);
    const zeigen=knopf('Musterantwort zeigen',()=>{ const f=document.activeElement===zeigen; m.hidden=false; zeigen.remove(); if(f) m.focus({preventScroll:true}); },'los'), urteil=reihe();
    [['gut','👍 Ging gut'],['nochmal','🔁 Nochmal üben']].forEach(([k,n])=>{ const b=knopf(n,()=>{ urteil.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b)); if(o.nach) o.nach(k); else box.dispatchEvent(new CustomEvent('gesprochen',{detail:k,bubbles:true})); }); urteil.append(b); });
    feld.append(reihe(zeigen,knopf('Gleich noch einmal',nochmal(start)),...(o.kurz&&sek===zeit?[knopf('⏩ Dasselbe in '+dauer(o.kurz),nochmal(()=>los(mit,o.kurz)))]:[])),m,...(o.urteil===false?[]:[urteil])); fokus(zeigen); }
  start();
  return ()=>{ weg=true; if(laeuft) laeuft(); stumm(); };
}
addEventListener('pagehide',()=>{ if(laeuft) laeuft(); stumm(); });
return {sprich,sag,stumm,kannSagen};
})();
