/* Small drawings for the practice stops: DG.bild('haus:innen>aussen@innen'), DG.bild('weg:durch'), DG.bild('lage:auf'), DG.bild('zeit:seit').
   Also the two pages for trying things out: DG.orte (place atlas) and DG.hinher (house with directions). */
(()=>{
'use strict';
const O='var(--warm,#b8521a)', G='var(--pic-line,#8a93ab)', svg=(w,h,alt,d)=>'<svg class="pic" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+alt+'">'+d+'</svg>';
const tip=(x,y,dx,dy)=>{ const n=Math.hypot(dx,dy),a=dx/n*9,b=dy/n*9; return '<path d="M'+(x+a)+' '+(y+b)+'L'+(x-b*.75)+' '+(y+a*.75)+'L'+(x+b*.75)+' '+(y-a*.75)+'z" fill="'+O+'"/>'; };
const line=(d,x,y,dx,dy)=>'<path d="'+d+'" fill="none" stroke="'+O+'" stroke-width="3.5" stroke-linejoin="round"/>'+tip(x,y,dx,dy);

// ---- house: where do you stand, where does the other person go? ----
const AT={oben:[62,66],innen:[62,136],aussen:[196,136],drueben:[322,136]}, WO={oben:'oben im Haus',innen:'unten im Haus',aussen:'draußen vor dem Haus',drueben:'auf der anderen Straßenseite'};
function haus(spec){
  const [move,ich]=spec.split('@'), [a,b]=move.split('>'), [ax,ay]=AT[a], [bx,by]=AT[b], up=ax===bx;
  const base='<path d="M14 78L74 14l60 64" fill="var(--pic,#fff)" stroke="'+G+'" stroke-width="3" stroke-linejoin="round"/><path d="M22 72V142H126V72" fill="var(--pic,#fff)" stroke="'+G+'" stroke-width="3"/><path d="M22 82H92" stroke="'+G+'" stroke-width="3"/><path d="M92 82l28 58" stroke="var(--pic-axis,#c9cfdf)" stroke-width="7" stroke-dasharray="4 4"/>'+
    '<path d="M126 104v38" stroke="var(--pic-gap,#eef0f7)" stroke-width="6"/><path d="M0 143H360" stroke="'+G+'" stroke-width="2.5"/><rect x="238" y="143" width="56" height="9" fill="var(--pic-road,#9aa1b5)"/><path d="M242 147.5h48" stroke="var(--pic-dash,#fff)" stroke-width="1.8" stroke-dasharray="8 6"/><text class="emo" x="332" y="104" font-size="26" text-anchor="middle">🏪</text>';
  const y=[ax,ay], me=AT[ich], mx=me[0]+(ich==='aussen'?-20:ich==='drueben'?22:-22), same=ich===a;
  const du='<text class="emo" x="'+mx+'" y="'+me[1]+'" font-size="25" text-anchor="middle">🧍</text><rect x="'+(mx-13)+'" y="'+(me[1]-46)+'" width="26" height="17" rx="8" fill="var(--accent,#1f5fb0)"/><text x="'+mx+'" y="'+(me[1]-33.5)+'" font-size="12" font-weight="700" fill="var(--on,#fff)" text-anchor="middle">du</text>';
  const tx=ax+(same?(up?6:12):(up?6:0)), tim='<text class="emo" x="'+tx+'" y="'+ay+'" font-size="25" text-anchor="middle">🚶</text>';
  const arrow=up?line('M'+(ax+24)+' '+(a==='oben'?52:128)+'L'+(ax+24)+' '+(a==='oben'?122:62),ax+24,a==='oben'?122:62,0,a==='oben'?1:-1):
    line('M'+(ax+(bx>ax?28:-18))+' 124H'+(bx+(bx>ax?(ich===b?-44:-24):(ich===b?18:24))),bx+(bx>ax?(ich===b?-44:-24):(ich===b?18:24)),124,bx-ax,0);
  return svg(360,154,'Du bist '+WO[ich]+'. Tim ist '+WO[a]+' und geht dorthin: '+WO[b]+'.',base+du+tim+arrow);
}
// ---- ways around a park, positions of a ball ----
const PARK='<rect x="90" y="30" width="80" height="46" rx="8" fill="var(--pic-park,#cfe8d3)" stroke="var(--good,#1d7a46)" stroke-width="2"/><text class="emo" x="130" y="59" font-size="17" text-anchor="middle">🌳</text>';
const WEG={durch:['mitten hinein und auf der anderen Seite hinaus',PARK+line('M20 45H236',234,45,1,0)],um:['außen um den Park herum',PARK+line('M20 53H74V16H186V92H82',84,92,-1,0)],vorbei:['neben dem Park, und dann weiter',PARK+line('M20 90H236',234,90,1,0)],
  bis:['bis an den Rand vom Park, dort ist Schluss',PARK+line('M20 53H76',74,53,1,0)],entlang:['genau am Rand vom Park mit',PARK+line('M90 86H166',166,86,1,0)],
  ueber:['von einer Straßenseite auf die andere','<rect x="0" y="34" width="260" height="36" fill="var(--pic-road,#dfe3ee)"/><path d="M6 52H254" stroke="var(--pic-dash,#fff)" stroke-width="3" stroke-dasharray="14 10"/>'+line('M130 98V14',130,14,0,-1)]};
const BOX='<rect x="105" y="42" width="50" height="40" rx="4" fill="var(--pic-box,#ead9bf)" stroke="var(--pic-wood,#8a7a5f)" stroke-width="2.5"/>', ball=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="10" fill="'+O+'"/>', FL='<path d="M30 83H230" stroke="'+G+'" stroke-width="2"/>';
const LAGE={auf:['Der Ball berührt die Kiste oben.',FL+BOX+ball(130,31)],ueber:['Der Ball schwebt oben, dazwischen ist Luft.',FL+BOX+ball(130,12)],unter:['Der Ball ist unten, die Kiste steht auf Beinen darüber.','<path d="M30 92H230M108 60V92M152 60V92" stroke="'+G+'" stroke-width="2.5"/><rect x="100" y="22" width="60" height="38" rx="4" fill="var(--pic-box,#ead9bf)" stroke="var(--pic-wood,#8a7a5f)" stroke-width="2.5"/>'+ball(130,81)],
  neben:['Der Ball liegt auf dem Boden, gleich daneben.',FL+BOX+ball(174,72)],in:['Der Ball ist drin, die Kiste ist offen.',FL+'<path d="M105 42V82H155V42" fill="var(--pic-in,#fff7ea)" stroke="var(--pic-wood,#8a7a5f)" stroke-width="3"/>'+ball(130,69)],
  zwischen:['Links eine Kiste, rechts eine Kiste, der Ball in der Mitte.',FL+'<rect x="66" y="42" width="44" height="40" rx="4" fill="var(--pic-box,#ead9bf)" stroke="var(--pic-wood,#8a7a5f)" stroke-width="2.5"/><rect x="150" y="42" width="44" height="40" rx="4" fill="var(--pic-box,#ead9bf)" stroke="var(--pic-wood,#8a7a5f)" stroke-width="2.5"/>'+ball(130,72)],
  an:['Eine Leiter lehnt senkrecht, sie berührt die Seite der Mauer.','<rect x="140" y="8" width="26" height="80" fill="var(--pic-box,#d9c2ae)" stroke="var(--pic-wood,#8a7a5f)" stroke-width="2.5"/>'+FL.replace('83','89').replace('83','89')+'<path d="M122 88V22M134 88V22M122 34h12M122 48h12M122 62h12M122 76h12" stroke="'+O+'" stroke-width="3.5"/>']};
// ---- time line ----
const zt=(a,b,open)=>'<path d="M6 40H250" stroke="var(--pic-axis,#c3c9da)" stroke-width="3"/><path d="M130 22V56" stroke="var(--ink,#1a1a2e)" stroke-width="2.5"/><text x="130" y="15" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted,#5b6172)">jetzt</text>'+
  (b==null?'<circle cx="'+a+'" cy="40" r="9" fill="'+O+'"/>':'<path d="M'+a+' 40H'+b+'" stroke="'+O+'" stroke-width="10" stroke-linecap="'+(open?'butt':'round')+'"/>'+(open?'<path d="M'+(b-2)+' 30l16 10-16 10z" fill="'+O+'"/>':''));
const ZEIT={vor:['ein Punkt in der Vergangenheit',zt(50)],seit:['eine Strecke von früher bis jetzt',zt(50,130)],ab:['eine Strecke, die in der Zukunft beginnt',zt(180,234,1)],in:['ein Punkt in der Zukunft',zt(196)],bis:['eine Strecke von jetzt bis zu einem Ende',zt(130,206)],vonbis:['eine Strecke in der Zukunft mit Anfang und Ende',zt(166,222)]};
DG.bild=s=>{ const [k,v]=s.split(':'); if(k==='haus') return haus(v); const [alt,d]=(k==='weg'?WEG:k==='lage'?LAGE:ZEIT)[v]; return svg(260,k==='zeit'?62:104,alt,d); };

const css=document.createElement('style'); css.textContent=`
  .chips{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 12px;} .chips button{border:1.5px solid var(--line);background:var(--field,#fff);border-radius:20px;padding:8px 13px;font-weight:700;font-size:.92rem;cursor:pointer;} .chips button[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:var(--on,#fff);}
  .drei{border:1px solid var(--line);border-radius:12px;overflow:hidden;margin:0 0 10px;} .drei div{display:flex;gap:10px;align-items:center;padding:11px 13px;border-bottom:1px solid var(--line);} .drei div:last-child{border:0;} .drei small{width:4.8em;flex:none;color:var(--muted);font-weight:700;} .drei span{font-size:1.1rem;font-weight:600;overflow-wrap:anywhere;} .drei b{color:var(--warm);}
  .drei button{font:inherit;font-weight:700;border:1.5px dashed var(--edge,#cfd5e6);background:var(--field,#fff);border-radius:9px;padding:5px 14px;cursor:pointer;color:var(--accent);} .lab{font-size:.86rem;font-weight:700;color:var(--muted);margin:0 0 6px;}`; document.head.appendChild(css);

/* ---- place atlas ---- [place, verb, where to, where, where from, why] */
const ORTE={'Räume & Gebäude':[
  ['das Büro','gehe','ins Büro','im Büro','aus dem Büro','Ein Raum: in, in, aus.'],['die Küche','gehe','in die Küche','in der Küche','aus der Küche','Ein Raum: in, in, aus.'],['das Kino','gehe','ins Kino','im Kino','aus dem Kino','Du sitzt drinnen und schaust einen Film.'],
  ['die Bibliothek','gehe','in die Bibliothek','in der Bibliothek','aus der Bibliothek','Ein Gebäude: in, in, aus.'],['der Supermarkt','gehe','in den Supermarkt','im Supermarkt','aus dem Supermarkt','„Zum Supermarkt“ ist auch richtig, wenn du nur das Ziel meinst.'],['der Zug','steige','in den Zug','im Zug','aus dem Zug','Man sitzt darin: in, in, aus.'],
  ['das Bett','gehe','ins Bett','im Bett','aus dem Bett','Unter der Decke ist man „im“ Bett.']],
 'Städte & Länder':[
  ['Bern','fahre','nach Bern','in Bern','aus Bern','Ein Name ohne Artikel: nach, in, aus.'],['Italien','fahre','nach Italien','in Italien','aus Italien','Ein Name ohne Artikel: nach, in, aus.'],['die Schweiz','fahre','in die Schweiz','in der Schweiz','aus der Schweiz','Ein Land mit Artikel: nie „nach“.'],
  ['die USA (Plural)','fliege','in die USA','in den USA','aus den USA','Plural: Im Dativ wird „die“ zu „den“.'],['der Iran','fliege','in den Iran','im Iran','aus dem Iran','Ein Land mit Artikel, maskulin.']],
 'Personen & Firmen':[
  ['der Arzt','gehe','zum Arzt','beim Arzt','vom Arzt','Eine Person: zu, bei, von.'],['Selma','gehe','zu Selma','bei Selma','von Selma','Eine Person: zu, bei, von.'],['meine Eltern','fahre','zu meinen Eltern','bei meinen Eltern','von meinen Eltern','Personen im Plural: Dativ mit -en.'],['die Polizei','gehe','zur Polizei','bei der Polizei','von der Polizei','Eine Behörde ist wie eine Person.'],['der Friseur','gehe','zum Friseur','beim Friseur','vom Friseur','Eine Person: zu, bei, von.']],
 'Wasser & Rand':[
  ['das Meer','fahre','ans Meer','am Meer','vom Meer','Du bist am Rand. „Im Meer“ bist du beim Schwimmen.'],['der See','fahre','an den See','am See','vom See','Der Rand: an, an, von.'],['das Fenster','gehe','ans Fenster','am Fenster','vom Fenster','Ganz nah dran, aber nicht darin.'],['die Haltestelle','gehe','an die Haltestelle','an der Haltestelle','von der Haltestelle','„Zur Haltestelle“ ist als Ziel genauso richtig.'],['die Kasse','gehe','an die Kasse','an der Kasse','von der Kasse','„Zur Kasse“ geht auch.']],
 'Flächen & oben':[
  ['der Berg','steige','auf den Berg','auf dem Berg','vom Berg','Oben: auf, auf, von.'],['der Markt','gehe','auf den Markt','auf dem Markt','vom Markt','Ein offener Platz.'],['der Balkon','gehe','auf den Balkon','auf dem Balkon','vom Balkon','Offen und ohne Dach: auf.'],['der Spielplatz','gehe','auf den Spielplatz','auf dem Spielplatz','vom Spielplatz','Eine offene Fläche.'],['eine Party','gehe','auf eine Party','auf einer Party','von einer Party','Feste und Partys: auf. „Zu einer Party“ geht auch.']],
 'Fest':[['Zuhause','gehe','nach Hause','zu Hause','von zu Hause','Ein fester Ausdruck, den lernst du auswendig.'],['die Arbeit','gehe','zur Arbeit','bei der Arbeit','von der Arbeit','Die Tätigkeit, nicht das Gebäude: zu, bei, von.'],['das Land','ziehe','aufs Land','auf dem Land','vom Land','Das Gegenteil von „in der Stadt“.']]};
const bold=s=>s.replace(/^(\S+( zu)?( (den|dem|der|die|das|einer?|einen|einem|meinen?) )?)/,m=>/^(ins|im|ans|am|vom|zum|zur|beim|aufs)$/.test(m.trim())?'<b>'+m.trim()+'</b>'+(m.endsWith(' ')?' ':''):'<b>'+m.trim()+'</b>'+(m.endsWith(' ')?' ':''));
DG.orte=el=>{
  let g=Object.keys(ORTE)[0], i=0, hide=false;
  const draw=()=>{ const p=ORTE[g][i], cell=s=>hide?'<button type="button" data-s="'+s.replace(/"/g,'')+'">zeigen</button>':'<span>'+s+'</span>';
    const rows=[['Wohin?','Ich '+p[1]+' '+bold(p[2])+'.'],['Wo?','Ich bin '+bold(p[3])+'.'],['Woher?','Ich komme '+bold(p[4])+'.']];
    el.innerHTML='<p class="lab">Was für ein Ort?</p><div class="chips" id="og">'+Object.keys(ORTE).map(k=>'<button type="button" aria-pressed="'+(k===g)+'">'+k+'</button>').join('')+'</div><p class="lab">Ort</p><div class="chips" id="oo">'+ORTE[g].map((x,j)=>'<button type="button" aria-pressed="'+(j===i)+'">'+x[0]+'</button>').join('')+'</div>'+
      '<div class="drei" aria-live="polite">'+rows.map(([q,s],j)=>'<div><small>'+q+'</small>'+(hide?'<button type="button" data-j="'+j+'">zeigen</button>':'<span>'+s+'</span>')+'</div>').join('')+'</div><p class="hint">'+(hide?'Sag den Satz zuerst laut, dann tippe auf „zeigen“.':p[5])+'</p><div class="btns"><button type="button" id="oh">'+(hide?'Alles zeigen':'Verdecken und selbst sagen')+'</button><button type="button" class="main" id="on">Nächster Ort →</button></div>';
    [...el.querySelector('#og').children].forEach((b,j)=>b.onclick=()=>{ g=Object.keys(ORTE)[j]; i=0; draw(); }); [...el.querySelector('#oo').children].forEach((b,j)=>b.onclick=()=>{ i=j; draw(); });
    el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{ const s=document.createElement('span'); s.innerHTML=rows[b.dataset.j][1]; b.replaceWith(s); });
    el.querySelector('#oh').onclick=()=>{ hide=!hide; draw(); }; el.querySelector('#on').onclick=()=>{ const G=Object.keys(ORTE); if(++i>=ORTE[g].length){ i=0; g=G[(G.indexOf(g)+1)%G.length]; } draw(); }; };
  draw();
};
DG.orte.list=ORTE;

/* ---- house with directions ---- movement: [label, from, to, away from you, towards you, spoken, with a noun, where afterwards, with "nach"] */
const GANG=[['nach draußen','innen','aussen','hinaus','heraus','raus','aus dem Haus','draußen'],['ins Haus','aussen','innen','hinein','herein','rein','ins Haus','drinnen'],['nach oben','innen','oben','hinauf','herauf','rauf','in den ersten Stock','oben'],['nach unten','oben','innen','hinunter','herunter','runter','ins Erdgeschoss','unten'],['über die Straße','aussen','drueben','hinüber','herüber','rüber','über die Straße','drüben']];
DG.hinher=el=>{
  let k=0, bei=0;
  const draw=()=>{ const [,a,b,hin,her,kurz,nomen,wo]=GANG[k], ich=bei?b:a, w=bei?her:hin, v=bei?'kommt':'geht';
    el.innerHTML='<p class="lab">Was macht Tim?</p><div class="chips" id="hg">'+GANG.map((x,j)=>'<button type="button" aria-pressed="'+(j===k)+'">'+x[0]+'</button>').join('')+'</div><p class="lab">Wo stehst du?</p><div class="chips" id="hb"><button type="button" aria-pressed="'+!bei+'">bei Tim, am Start</button><button type="button" aria-pressed="'+!!bei+'">am Ziel</button></div>'+haus(a+'>'+b+'@'+ich)+
      '<div class="drei" aria-live="polite"><div><small>genau</small><span>Tim '+v+' <b>'+w+'</b>.</span></div><div><small>Gespräch</small><span>Tim '+v+' <b>'+kurz+'</b>.</span></div><div><small>mit Nomen</small><span>Tim '+v+' <b>'+nomen+'</b>.</span></div><div><small>danach</small><span>Tim ist <b>'+wo+'</b>.</span></div></div><p class="hint">'+(bei?'Tim kommt zu dir → <b>her</b>.':'Tim geht weg von dir → <b>hin</b>.')+' Die Form im Gespräch bleibt gleich.</p>';
    [...el.querySelector('#hg').children].forEach((b,j)=>b.onclick=()=>{ k=j; draw(); }); [...el.querySelector('#hb').children].forEach((b,j)=>b.onclick=()=>{ bei=j; draw(); }); };
  draw();
};
})();
