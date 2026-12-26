/* Hub only: result of every lesson in its tile, the card „Dein Stand“ (first the way forward as a button, then a menu for short moments), export and import.
   Data and rules: fortschritt.js. The course (order, parts, names, practice links) is read from the tiles of the page itself. */
(()=>{
'use strict';
const S=window.STAND, box=document.getElementById('stand'); if(!S||!box) return;
const el=(tag,cls,text)=>{ const e=document.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; if(tag==='button') e.type='button'; return e; };
const style=el('style','',`
.fs-tile{display:inline-block;margin:0 0 7px 10px;font-size:.85rem;font-weight:700;color:var(--muted,#5b6172)}
#stand{margin:18px 0 0;background:var(--bg,#fff);border:1px solid var(--line,#e6e9f2);border-radius:14px;padding:4px 18px;scroll-margin-top:12px}
#stand h2{border:0;margin:12px 0 0;padding:0}
#stand .fs-weg{margin:0;padding:9px 0 8px;font-size:.97rem} #stand .fs-weg a{display:inline-flex;align-items:center;min-height:44px;font-weight:700;color:var(--accent,#1f5fb0);margin-right:18px}
#stand .fs-weg a.haupt{vertical-align:middle;background:var(--accent,#1f5fb0);color:var(--on,#fff);text-decoration:none;border-radius:10px;padding:8px 18px;margin:7px 18px 3px 0;line-height:1.35}
#stand .fs-kurz{margin:0;padding:10px 0 2px;border-top:1px solid var(--line,#e6e9f2);font-size:.95rem;font-weight:700} #stand h2+.fs-kurz{border:0;padding-top:4px} #stand ul{list-style:none;margin:0;padding:4px 0 10px}
#stand li a{display:flex;align-items:center;gap:11px;min-height:52px;padding:7px 12px;margin:6px 0;border:1px solid var(--line,#e6e9f2);border-radius:11px;background:var(--soft,#f3f5fb);color:inherit;text-decoration:none;line-height:1.35} #stand li a:hover{border-color:var(--accent,#1f5fb0)}
#stand li i{flex:none;font-style:normal;font-size:1.25rem} #stand li span{flex:1;min-width:0;overflow-wrap:anywhere;hyphens:auto} #stand li b{display:block;font-size:.96rem} #stand li small{display:block;font-size:.86rem;color:var(--muted,#5b6172)} #stand li em{flex:none;font-style:normal;font-weight:700;color:var(--accent,#1f5fb0)}
#stand summary{cursor:pointer;font-weight:700;font-size:.95rem;color:var(--accent,#1f5fb0);padding:10px 0;min-height:44px} #stand div+details{border-top:1px solid var(--line,#e6e9f2)}
#stand details p{margin:0 0 10px;font-size:.93rem} #stand .fs-klein{color:var(--muted,#5b6172);font-size:.88rem} #stand .fs-klein:empty{display:none}
#stand button{font:inherit;font-size:.93rem;font-weight:700;color:var(--accent,#1f5fb0);background:var(--bg,#fff);border:1.5px solid var(--accent,#1f5fb0);border-radius:10px;padding:8px 14px;min-height:44px;margin:0 8px 8px 0;cursor:pointer}
#stand button.haupt{background:var(--accent,#1f5fb0);color:var(--on,#fff)}`); document.head.append(style);

const kacheln=[...document.querySelectorAll('a.tile[href^="lessons/"]')];
const kurs=kacheln.map(t=>{ const href=t.getAttribute('href'), m=href.match(/(\d{4})-(.+)\.html/), ueb=[]; let n=t.nextElementSibling;
  for(;n&&n.classList.contains('ueb')&&!n.classList.contains('zw');n=n.nextElementSibling) ueb.push([n.getAttribute('href'),n.querySelector('span').textContent.replace(/^.*?Üben: /,'')]);
  return {slug:m[2],nr:String(+m[1]).padStart(2,'0'),name:t.querySelector('h3').textContent,href,ueb,t,z:+(t.closest('details.teil')||{id:''}).id.slice(4)}; });

function zeigeKacheln(){
  kurs.forEach(k=>{ const alt=k.t.querySelector('.fs-tile'), l=S.lektion(S.lies,k.slug); if(alt) alt.remove(); if(!l) return;
    const x=l.alt[l.alt.length-1]; let s='';
    if(l.fertig) s=l.fertig>=l.n?'✓ '+l.richtig+' von '+l.n+' richtig':l.fertig+' von '+l.n+' beantwortet';
    else if(x) s=(x.g>=x.n?'✓ ':'')+x.r+' von '+x.g+' richtig';
    if(s) k.t.querySelector('.num').after(el('span','fs-tile',s)); });
}
// The parts of the course are closed; open is the one of the way forward (course finished: the last one), or the one in the address (#teil3).
function zeigeTeile(auf){
  const teile=[...document.querySelectorAll('details.teil')];
  teile.forEach(d=>{ const k=kurs.filter(k=>d.contains(k.t)), fertig=k.map(k=>S.lektion(S.lies,k.slug)).filter(l=>l&&(l.alt.length||l.n&&l.fertig>=l.n)).length, b=d.querySelector('summary b');
    if(b) b.textContent=fertig?' · '+fertig+' von '+k.length+' geschafft':''; });
  if(auf){ const w=S.empfehlung(S.lies,kurs)[0], d=w&&w.weg?document.getElementById('teil'+w.z):teile[teile.length-1]; if(d) d.open=true; }
}
const ziel=()=>{ const d=/^#teil\d+$/.test(location.hash)&&document.querySelector(location.hash); if(d){ d.open=true; d.scrollIntoView(); } return d; };
const liste=el('div'), msg=el('p','fs-klein'), mehr=el('details'); msg.setAttribute('role','status');
function zeigeListe(){
  liste.textContent=''; const e=S.empfehlung(S.lies,kurs); if(!e.length) return;
  liste.append(el('h2','','Dein Stand'));
  const link=([h,t],cls)=>{ const l=el('a',cls,t+' →'); l.href=h; return l; }, w=e.find(x=>x.weg), kurz=e.filter(x=>!x.weg);
  if(w){ const p=el('p','fs-weg'), [a,b,c]=S.satz(w); p.append(a,el('b','',b),c||'',el('br')); w.links.forEach((x,i)=>p.append(link(x,i?'':'haupt'))); liste.append(p); }
  if(!kurz.length) return;
  const ul=el('ul'); liste.append(el('p','fs-kurz','Nur ein paar Minuten? Such dir eins aus:'),ul);
  kurz.forEach(x=>{ const [i,t,s]=S.zeile(x), li=el('li'), a=el('a'), k=el('i','',i), m=el('span'), pf=el('em','','→'); [k,pf].forEach(y=>y.setAttribute('aria-hidden','true')); m.append(el('b','',t),el('small','',s)); a.href=x.links[0][0]; a.append(k,m,pf); li.append(a); ul.append(li); });
}
/* The day of the last saved file: deutsch:gesichert = {t:'YYYY-MM-DD', n: answers at that time}. It travels with the file, so a loaded state knows its own backup.
   One quiet line under the box, nothing more: the day, and after two weeks with 100 new answers how many came since; never saved → a line only from 100 answers on. */
const GES='deutsch:gesichert', sich=el('p','fs-klein'), antworten=()=>S.summe(S.lies,S.schluessel()).antworten;
function merkeSicherung(){ let alt=null; try{ alt=localStorage.getItem(GES); }catch(e){} S.schreib(GES,{t:S.tag(),n:antworten()}); return ()=>{ try{ alt==null?localStorage.removeItem(GES):localStorage.setItem(GES,alt); }catch(e){} zeigeSicherung(); }; }
function zeigeSicherung(){
  const g=S.lies(GES), n=antworten(), d=g&&S.datum(String(g.t||'')), seit=g?n-(+g.n||0):n, tage=d?Math.round((new Date(S.tag())-new Date(String(g.t).slice(0,10)))/864e5):0;
  sich.textContent=d?'Zuletzt gesichert am '+d+(tage>=14&&seit>=100?' Seitdem sind '+seit+' Antworten dazugekommen.':''):n>=100?'Noch nicht gesichert: Dein Lernstand liegt nur in diesem Browser.':'';
}
const zeige=()=>{ try{ zeigeKacheln(); zeigeTeile(); zeigeListe(); zeigeSicherung(); }catch(e){} };

function bauen(){
  if(!S.geht()){ box.append(liste,el('p','fs-klein','Dein Browser speichert hier nichts. Du kannst alles benutzen, aber dein Lernstand geht beim Schließen verloren.')); return; }
  const knopf=(t,fn,haupt)=>{ const b=el('button',haupt?'haupt':'',t); b.onclick=fn; return b; }, reihe=el('div'), wahl=el('input'); wahl.type='file'; wahl.hidden=true;
  mehr.append(el('summary','','Lernstand für deinen Lehrer speichern'),el('p','','Lade die Datei herunter und gib sie deinem Lehrer im Chat. Er sieht dann deine Ergebnisse und deine Fehler und sagt dir, was du üben solltest. Mit derselben Datei kannst du deinen Stand auch auf ein anderes Gerät holen.'),reihe,msg,
    el('p','fs-klein','Nichts wird automatisch verschickt. In der Datei stehen deine Antworten und deine Notizen zu den Lektionen.'),wahl);
  const leer=()=>{ if(S.schluessel().length) return false; msg.textContent='Noch ist nichts gespeichert. Mach zuerst eine Lektion oder eine Übung.'; return true; };
  reihe.append(knopf('Datei herunterladen',()=>{ if(leer()) return; bleib(true); merkeSicherung(); S.speichern(); zeigeSicherung(); msg.textContent='✓ Die Datei liegt bei deinen Downloads.'; },true));
  if(S.kannTeilen()) reihe.append(knopf('Teilen',()=>{ if(leer()) return; bleib(true); const zurueck=merkeSicherung(); S.teilen().then(zeigeSicherung).catch(e=>{ zurueck(); if(e.name!=='AbortError') msg.textContent='Teilen klappt hier nicht. Lade die Datei herunter.'; }); }));
  reihe.append(knopf('Kurzen Bericht kopieren',async()=>{ if(leer()) return; const t=S.kurzbericht(S.lies,S.schluessel(),kurs); let ok=true;
      try{ await navigator.clipboard.writeText(t); }catch(e){ const f=el('textarea'); f.value=t; f.style.cssText='position:fixed;top:0;opacity:0'; document.body.append(f); f.select(); try{ ok=document.execCommand('copy'); }catch(x){ ok=false; } f.remove(); }
      msg.textContent=ok?'✓ Kopiert. Füge den Bericht im Chat ein.':'Kopieren klappt hier nicht. Lade die Datei herunter.'; }),
    knopf('Datei laden',()=>wahl.click()));
  wahl.onchange=()=>{ const f=wahl.files[0]; wahl.value=''; if(f) S.laden(f,msg,()=>{ zeige(); dispatchEvent(new Event('stand')); }); };
  box.append(liste,mehr,sich); if(location.hash==='#stand'){ mehr.open=true; box.scrollIntoView(); }
  bleib(false);
}
// Asks the browser to keep the data when space gets short. Chrome and Safari decide without a question; Firefox asks the user, so there only when a file is saved.
function bleib(klick){ try{ if(navigator.storage&&navigator.storage.persist&&S.schluessel().length&&(klick||!/Firefox\//.test(navigator.userAgent))) navigator.storage.persist().catch(()=>{}); }catch(e){} }

/* Search: lesson tiles (with their practice rows) and cheat sheets. Nothing changes until two letters are typed; an empty field brings everything back,
   also which parts were open. Umlauts may be typed as ä, ae or a, ß as ss. Extra words for a tile or a cheat sheet: data-w="obwohl deren". */
function suchen(){
  const feld=document.getElementById('suche'), info=document.getElementById('suchinfo'); if(!feld||!info) return;
  const form=(t,ohne)=>{ t=String(t).toLowerCase().replace(/\u00ad/g,'').replace(/ß/g,'ss'); return ohne?t.replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u'):t.replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue'); };
  const eintrag=(e,mit,art)=>{ const t=[e,...mit].map(x=>x.textContent).join(' ')+' '+(e.dataset.w||''); return {alle:[e,...mit],a:form(t),b:form(t,true),art}; };
  const liste=kacheln.map(t=>{ const mit=[]; for(let n=t.nextElementSibling;n&&n.classList.contains('ueb')&&!n.classList.contains('zw');n=n.nextElementSibling) mit.push(n); return eintrag(t,mit,'l'); })
    .concat([...document.querySelectorAll('.sheets a')].map(a=>eintrag(a,[],'s')));
  const gruppen=[...document.querySelectorAll('details.teil, details.blatt')], stopps=[...document.querySelectorAll('.ueb.zw')]; let vorher=null;
  const suche=()=>{
    const q=feld.value.trim(), an=q.length>=2, qa=form(q), qb=form(q,true); let l=0, sp=0;
    if(an&&!vorher) vorher=gruppen.map(d=>d.open);
    liste.forEach(x=>{ const da=!an||x.a.includes(qa)||x.b.includes(qb); x.alle.forEach(e=>e.classList.toggle('weg',!da)); if(an&&da) x.art==='l'?l++:sp++; });
    stopps.forEach(e=>e.classList.toggle('weg',an));
    gruppen.forEach((d,i)=>{ const hat=!an||d.querySelector('a.tile:not(.weg), .sheets a:not(.weg)'); d.classList.toggle('weg',!hat); if(an) d.open=!!hat; else if(vorher) d.open=vorher[i]; });
    if(!an) vorher=null;
    info.textContent=''; if(!an) return;
    if(!l&&!sp){ info.textContent='Nichts gefunden. Probier ein Wort aus einem Titel, zum Beispiel „Passiv“ oder „seit“.'; return; }
    if(l) info.append((l===1?'1 Lektion':l+' Lektionen')+(sp?', ':'')); if(sp){ const a=el('a','',sp+' Spickzettel ↓'); a.href='#spickzettel'; info.append(a); }
  };
  feld.addEventListener('input',suche); feld.addEventListener('search',suche); if(feld.value) suche();
}
bauen(); zeige(); if(!ziel()) try{ zeigeTeile(true); }catch(e){}
try{ suchen(); }catch(e){}
addEventListener('pageshow',e=>{ if(e.persisted) zeige(); });
addEventListener('storage',zeige);
addEventListener('hashchange',()=>{ ziel(); if(location.hash==='#stand') mehr.open=true; });
})();
