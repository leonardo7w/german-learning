/* Hub only: result of every lesson in its tile, the card „Dein Stand“ (first the way forward as a button, then up to two hints), export and import.
   Data and rules: fortschritt.js. The course (order, names, practice links) is read from the tiles of the page itself. */
(()=>{
'use strict';
const S=window.STAND, box=document.getElementById('stand'); if(!S||!box) return;
const el=(tag,cls,text)=>{ const e=document.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; if(tag==='button') e.type='button'; return e; };
const style=el('style','',`
.fs-tile{display:inline-block;margin:0 0 7px 10px;font-size:.85rem;font-weight:700;color:var(--muted,#5b6172)}
#stand{margin:18px 0 0;background:var(--bg,#fff);border:1px solid var(--line,#e6e9f2);border-radius:14px;padding:4px 18px;scroll-margin-top:12px}
#stand h2{border:0;margin:12px 0 0;padding:0} #stand ul{list-style:none;margin:0;padding:0 0 6px}
#stand li{padding:9px 0;border-bottom:1px solid var(--line,#e6e9f2);font-size:.97rem} #stand li:last-child{border:0} #stand li a{display:inline-block;font-weight:700;color:var(--accent,#1f5fb0);margin-right:16px;padding:4px 0}
#stand li a.haupt{background:var(--accent,#1f5fb0);color:var(--on,#fff);text-decoration:none;border-radius:10px;padding:10px 18px;margin:7px 16px 3px 0;min-height:44px;line-height:1.5}
#stand summary{cursor:pointer;font-weight:700;font-size:.95rem;color:var(--accent,#1f5fb0);padding:10px 0;min-height:44px} #stand ul+details{border-top:1px solid var(--line,#e6e9f2)}
#stand details p{margin:0 0 10px;font-size:.93rem} #stand .fs-klein{color:var(--muted,#5b6172);font-size:.88rem} #stand .fs-klein:empty{display:none}
#stand button{font:inherit;font-size:.93rem;font-weight:700;color:var(--accent,#1f5fb0);background:var(--bg,#fff);border:1.5px solid var(--accent,#1f5fb0);border-radius:10px;padding:8px 14px;min-height:44px;margin:0 8px 8px 0;cursor:pointer}
#stand button.haupt{background:var(--accent,#1f5fb0);color:var(--on,#fff)}`); document.head.append(style);

const kacheln=[...document.querySelectorAll('a.tile[href^="lessons/"]')];
const kurs=kacheln.map(t=>{ const href=t.getAttribute('href'), m=href.match(/(\d{4})-(.+)\.html/), ueb=[]; let n=t.nextElementSibling;
  for(;n&&n.classList.contains('ueb')&&!n.classList.contains('zw');n=n.nextElementSibling) ueb.push([n.getAttribute('href'),n.querySelector('span').textContent.replace(/^.*?Üben: /,'')]);
  return {slug:m[2],nr:String(+m[1]).padStart(2,'0'),name:t.querySelector('h3').textContent,href,ueb,t}; });

function zeigeKacheln(){
  kurs.forEach(k=>{ const alt=k.t.querySelector('.fs-tile'), l=S.lektion(S.lies,k.slug); if(alt) alt.remove(); if(!l) return;
    const x=l.alt[l.alt.length-1]; let s='';
    if(l.fertig) s=l.fertig>=l.n?'✓ '+l.richtig+' von '+l.n+' richtig':l.fertig+' von '+l.n+' beantwortet';
    else if(x) s=(x.g>=x.n?'✓ ':'')+x.r+' von '+x.g+' richtig';
    if(s) k.t.querySelector('.num').after(el('span','fs-tile',s)); });
}
// The ten parts of the course are closed; the one with the last lesson used is open (all done: the next one, none used yet: the first), or the one in the address (#teil3).
function zeigeTeile(auf){
  const teile=[...document.querySelectorAll('details.teil')]; let hier=teile[0], zuletzt='', voll=new Set();
  teile.forEach(d=>{ const k=kurs.filter(k=>d.contains(k.t)), l=k.map(k=>S.lektion(S.lies,k.slug)), fertig=l.filter(l=>l&&(l.alt.length||l.n&&l.fertig>=l.n)).length;
    l.forEach(l=>{ if(l&&l.zu>zuletzt){ zuletzt=l.zu; hier=d; } }); const b=d.querySelector('summary b'); if(b) b.textContent=fertig?' · '+fertig+' von '+k.length+' geschafft':''; if(k.length&&fertig===k.length) voll.add(d); });
  while(voll.has(hier)&&teile[teile.indexOf(hier)+1]) hier=teile[teile.indexOf(hier)+1];
  if(auf&&hier) hier.open=true;
}
const ziel=()=>{ const d=/^#teil\d+$/.test(location.hash)&&document.querySelector(location.hash); if(d){ d.open=true; d.scrollIntoView(); } return d; };
const liste=el('div'), msg=el('p','fs-klein'), mehr=el('details'); msg.setAttribute('role','status');
function zeigeListe(){
  liste.textContent=''; const e=S.empfehlung(S.lies,kurs); if(!e.length) return;
  liste.append(el('h2','','Dein Stand')); const ul=el('ul'); liste.append(ul);
  e.forEach(x=>{ const li=el('li'), [a,b,c]=S.satz(x); li.append(a,el('b','',b),c||'',el('br')); x.links.forEach(([h,t],i)=>{ const l=el('a',x.weg&&!i?'haupt':'',t+' →'); l.href=h; li.append(l); }); ul.append(li); });
}
const zeige=()=>{ try{ zeigeKacheln(); zeigeTeile(); zeigeListe(); }catch(e){} };

function bauen(){
  if(!S.geht()){ box.append(liste,el('p','fs-klein','Dein Browser speichert hier nichts. Du kannst alles benutzen, aber dein Lernstand geht beim Schließen verloren.')); return; }
  const knopf=(t,fn,haupt)=>{ const b=el('button',haupt?'haupt':'',t); b.onclick=fn; return b; }, reihe=el('div'), wahl=el('input'); wahl.type='file'; wahl.hidden=true;
  mehr.append(el('summary','','Lernstand für deinen Lehrer speichern'),el('p','','Lade die Datei herunter und gib sie deinem Lehrer im Chat. Er sieht dann deine Ergebnisse und deine Fehler und sagt dir, was du üben solltest. Mit derselben Datei kannst du deinen Stand auch auf ein anderes Gerät holen.'),reihe,msg,
    el('p','fs-klein','Nichts wird automatisch verschickt. In der Datei stehen deine Antworten und deine Notizen zu den Lektionen.'),wahl);
  const leer=()=>{ if(S.schluessel().length) return false; msg.textContent='Noch ist nichts gespeichert. Mach zuerst eine Lektion oder eine Übung.'; return true; };
  reihe.append(knopf('Datei herunterladen',()=>{ if(leer()) return; S.speichern(); msg.textContent='✓ Die Datei liegt bei deinen Downloads.'; },true));
  if(S.kannTeilen()) reihe.append(knopf('Teilen',()=>{ if(!leer()) S.teilen().catch(e=>{ if(e.name!=='AbortError') msg.textContent='Teilen klappt hier nicht. Lade die Datei herunter.'; }); }));
  reihe.append(knopf('Kurzen Bericht kopieren',async()=>{ if(leer()) return; const t=S.kurzbericht(S.lies,S.schluessel(),kurs); let ok=true;
      try{ await navigator.clipboard.writeText(t); }catch(e){ const f=el('textarea'); f.value=t; f.style.cssText='position:fixed;top:0;opacity:0'; document.body.append(f); f.select(); try{ ok=document.execCommand('copy'); }catch(x){ ok=false; } f.remove(); }
      msg.textContent=ok?'✓ Kopiert. Füge den Bericht im Chat ein.':'Kopieren klappt hier nicht. Lade die Datei herunter.'; }),
    knopf('Datei laden',()=>wahl.click()));
  wahl.onchange=()=>{ const f=wahl.files[0]; wahl.value=''; if(f) S.laden(f,msg,()=>{ zeige(); dispatchEvent(new Event('stand')); }); };
  box.append(liste,mehr); if(location.hash==='#stand'){ mehr.open=true; box.scrollIntoView(); }
}
bauen(); zeige(); if(!ziel()) try{ zeigeTeile(true); }catch(e){}
addEventListener('pageshow',e=>{ if(e.persisted) zeige(); });
addEventListener('storage',zeige);
addEventListener('hashchange',()=>{ ziel(); if(location.hash==='#stand') mehr.open=true; });
})();
