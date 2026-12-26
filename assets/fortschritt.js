/* Learning record of the whole site: what was answered, which mistakes were made, how lessons were rated.
   Everything stays in localStorage of this browser. Nothing is ever sent anywhere; the learner exports a file by hand.
   Loaded before engine.js (games), before merken.js (lessons) and before stand.js (hub); tools/progress-report.js loads it in node.
   Documentation of the format: docs/learner-data.md. Keys:

     deutsch:lektion:<slug>    state of one lesson (written by merken.js); slug = file name without the number
     deutsch:verlauf:<source>  history of one source, written by STAND.log():
       lektion:<slug> · uebung:<topic> · karten:<deck> · spiel:<name> · aufwaermen
       {v:1, zu:'YYYY-MM-DD HH:MM' last answer, d:{day:[right,wrong]}, vor:[right,wrong] days that were dropped from d,
        z:'1101…' last 30 answers, u:{part|level|mode:[right,wrong]},
        m:{id:{t question with the marked words in [ ], r right answer, n how often wrong, g right answers since then, x:[[when, given, right answer if different],…]}},
        weg: number of mistakes dropped from m}
     deutsch:aufwaermen        tasks of the warm-up already seen (warmup.js), and all deutschgame:* keys of the games (see engine.js)

   d, z and u count first tries only; a wrong repetition in the same round only adds to m. */
(()=>{
'use strict';
const NEU='deutsch:', SPIEL='deutschgame:', LEKTION=NEU+'lektion:', VERLAUF=NEU+'verlauf:', FORMAT='deutsch-lernstand', VERSION=1;
const MAX={fehler:80,antworten:6,tage:400,letzte:30};
const GENUG=8, FENSTER=12, WACKELT=.7, STERN=75;   // rules of the recommendations, see empfehlung(); STERN = result in % from which a practice level has its star
const ZWEITER=[13,14,10], ABWECHSLUNG=3, WARTEN=[1,2,10];   // the second way through the course (ids of its parts), main lessons between two of its lessons, days from the lesson to ★, ★★, ★★★

// Page and name of the games. Lessons and practice stops are named by the hub (or games/data/training/index.js in the report).
const SPIELE={'karten:dativ':['Wem oder wen?','dativ.html'],'karten:endungen':['Endungs-Trainer','endungen.html'],'karten:gender':['Der · Die · Das','gender.html'],'karten:perfekt':['Perfekt & Präteritum','perfekt.html'],
  'karten:verbprep':['Verben + Präpositionen','verb-prepositions.html'],'karten:konnektoren':['Konnektoren','konnektoren.html'],'karten:verbs':['Verb-Labor','verbs.html'],
  'karten:redemittel':['Redemittel fürs Büro','redemittel.html'],'karten:schweiz':['Schweiz-Wortschatz','schweiz.html'],'karten:adjektive':['Adjektive & falsche Freunde','adjektive.html'],'karten:kleinewoerter':['Kleine Wörter','kleine-woerter.html'],
  'spiel:zeitmaschine':['Zeitmaschine','zeitmaschine.html'],'spiel:modalverben':['Modal-Mischpult','modalverben.html'],'spiel:satzbau':['Satzbau','satzbau.html'],'spiel:tresor':['Verb-Tresor','tresor.html'],
  'spiel:diktat':['Ganz Ohr','diktat.html'],'spiel:blitz':['Artikel-Blitz','blitz.html'],'spiel:challenge':['Tages-Challenge','challenge.html'],'spiel:codereview':['Code-Review auf Deutsch','codereview.html'],
  'spiel:story':['Entscheide dich!','story.html'],'spiel:woertle':['Wörtle','woertle.html'],
  'spiel:reden':['Redezeit','reden.html']};   // speaking: only the learner's own verdict, so this source never gets a record; see the head of the script in games/reden.html

const zwei=n=>String(n).padStart(2,'0'), istObj=o=>!!o&&typeof o==='object'&&!Array.isArray(o), zahl=n=>Number.isFinite(+n)?+n:0;
const tag=(d=new Date())=>d.getFullYear()+'-'+zwei(d.getMonth()+1)+'-'+zwei(d.getDate());
const jetzt=(d=new Date())=>tag(d)+' '+zwei(d.getHours())+':'+zwei(d.getMinutes());
const datum=s=>/^\d{4}-\d\d-\d\d/.test(s||'')?+s.slice(8,10)+'.'+ +s.slice(5,7)+'.':'';   // 2026-12-26 → 26.12.

// ---- storage: may be blocked or full, the site must work without it ----
const geht=()=>{ try{ return typeof localStorage.length==='number'; }catch(e){ return false; } };
const schluessel=()=>{ try{ return Object.keys(localStorage).filter(k=>k.startsWith(NEU)||k.startsWith(SPIEL)).sort(); }catch(e){ return []; } };
const lies=k=>{ try{ const v=JSON.parse(localStorage.getItem(k)); return istObj(v)?v:null; }catch(e){ return null; } };
const halb=v=>{ if(istObj(v.m)) raeumen(v,Object.keys(v.m).length>>1); return v; };
function schreib(k,v){
  try{ localStorage.setItem(k,JSON.stringify(v)); return true; }catch(e){}
  // Full: give up the older half of the recorded mistakes, never anything of the games or lessons. Then one more try.
  try{
    schluessel().filter(x=>x.startsWith(VERLAUF)).forEach(x=>{ const o=lies(x); if(o) localStorage.setItem(x,JSON.stringify(halb(o))); });
    localStorage.setItem(k,JSON.stringify(k.startsWith(VERLAUF)?halb(v):v)); return true;
  }catch(e){ return false; }
}

// ---- texts ----
// HTML of an exercise → short plain text; gaps become ___
function klar(html,max=160){
  let s=String(html==null?'':html).replace(/<(span|b|i|u)[^>]*class="[^"]*\b(gap|blank|hole)\b[^"]*"[^>]*>.*?<\/\1>/g,'___').replace(/<kbd>.*?<\/kbd>/g,'').replace(/<br\s*\/?>|<\/(p|div|li)>/g,' ');
  if(/[<&]/.test(s)){ const t=document.createElement('template'); t.innerHTML=s; s=t.content.textContent; }
  const z=[...s.replace(/[✅❌✓✗\u00ad]/g,'').replace(/\s+/g,' ').trim()];
  return z.length>max?z.slice(0,max-1).join('')+'…':z.join('');
}
// The question keeps its marked words, they say what is asked: Er gibt [der Frau] einen Tipp.
const frageText=(html,max)=>klar(String(html==null?'':html).replace(/<(b|u|mark)>(.*?)<\/\1>/g,(m,_,x,i,s)=>m.length===s.trim().length?x:'['+x+']'),max);
const flucht=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// ---- history ----
const letzte=x=>Array.isArray(x.x)&&x.x.length?String(x.x[x.x.length-1][0]):'';
// Keeps the newest mistakes. The ones answered correctly twice since then go first.
function raeumen(v,n){
  const ids=Object.keys(v.m), zuViel=ids.length-n; if(zuViel<=0) return;
  ids.sort((a,b)=>(zahl(v.m[b].g)>=2)-(zahl(v.m[a].g)>=2)||(letzte(v.m[a])<letzte(v.m[b])?-1:1)).slice(0,zuViel).forEach(i=>delete v.m[i]);
  v.weg=zahl(v.weg)+zuViel;
}
const paar=(o,k,ok)=>{ const p=Array.isArray(o[k])?o[k]:[0,0]; o[k]=[zahl(p[0])+(ok?1:0),zahl(p[1])+(ok?0:1)]; };
/* One answer. q source · id permanent id of the exercise · ok · neu:false = repetition in the same round · sub part, level or mode
   t question, a given answer, r right answer: all HTML (escape typed text with STAND.flucht). */
function log({q,id,ok,neu=true,sub,t,a,r}){
  try{
    const k=VERLAUF+q, v=lies(k)||{v:1}, wann=jetzt(), d=wann.slice(0,10); v.zu=wann;
    ['d','u','m'].forEach(f=>{ if(!istObj(v[f])) v[f]={}; });
    if(neu){
      paar(v.d,d,ok); v.z=((typeof v.z==='string'?v.z:'')+(ok?1:0)).slice(-MAX.letzte); if(sub!=null&&sub!=='') paar(v.u,sub,ok);
      const tage=Object.keys(v.d); if(tage.length>MAX.tage) tage.sort().slice(0,-MAX.tage).forEach(x=>{ const o=v.vor||[0,0]; v.vor=[zahl(o[0])+zahl(v.d[x][0]),zahl(o[1])+zahl(v.d[x][1])]; delete v.d[x]; });
    }
    id=String(id); let x=istObj(v.m[id])?v.m[id]:null;
    if(ok){ if(x&&neu) x.g=zahl(x.g)+1; }
    else{
      const richtig=klar(r,120); if(!x) x=v.m[id]={x:[]}; if(!Array.isArray(x.x)) x.x=[];
      if(x.r!=null&&x.r!==richtig) x.x.forEach(y=>{ if(y.length<3) y.push(x.r); });
      x.t=frageText(t); x.r=richtig; x.n=zahl(x.n)+1; x.g=0; x.x.push([wann,klar(a,100)]); x.x=x.x.slice(-MAX.antworten);
      raeumen(v,MAX.fehler);
    }
    return schreib(k,v);
  }catch(e){ return false; }
}
// Rating of a practice level: 'zu leicht' | 'genau richtig' | 'zu schwer'
function werte(q,sub,wert){ const k=VERLAUF+q, v=lies(k)||{v:1}; if(!istObj(v.um)) v.um={}; if(wert) v.um[sub]=[wert,jetzt()]; else delete v.um[sub]; return schreib(k,v); }

// ---- reading (get = function key → object, so that the report can use an export instead of localStorage) ----
// Result of a lesson: current run, or the last finished one if a new run has just begun.
function lektion(get,slug){
  const v=get(LEKTION+slug); if(!v) return null;
  const a=Object.values(istObj(v.a)?v.a:{}).filter(istObj), alt=(Array.isArray(v.alt)?v.alt:[]).filter(Array.isArray), n=zahl(v.n);
  return {n,fertig:a.length,richtig:a.filter(x=>x.k).length,zu:String(v.zu||''),alt:alt.map(([von,zu,r,g,m,s])=>({von:String(von||''),zu:String(zu||''),r:zahl(r),g:zahl(g),n:zahl(m),s:zahl(s)})),um:istObj(v.um)?v.um:null,s:zahl(v.s),lauf:zahl(v.lauf)||1};
}
// The newest result that is big enough to say something: a lesson counts as a whole, everything else with its last 12 answers.
function ergebnis(get,q){
  if(q.startsWith('lektion:')){
    const l=lektion(get,q.slice(8)); if(!l) return null;
    if(l.fertig>=GENUG) return {q,r:l.richtig,n:l.fertig,zu:l.zu}; const x=l.alt[l.alt.length-1]; return x&&x.g>=GENUG?{q,r:x.r,n:x.g,zu:x.zu}:null;
  }
  const v=get(VERLAUF+q), z=String(v&&v.z||'').replace(/[^01]/g,'').slice(-FENSTER);
  return z.length>=GENUG?{q,r:z.split('1').length-1,n:z.length,zu:String(v.zu||'')}:null;
}
const quelleVon=href=>{ const t=/training\.html\?t=([\w-]+)/.exec(href||''); return t?'uebung:'+t[1]:Object.keys(SPIELE).find(k=>(href||'').endsWith(SPIELE[k][1])&&k!=='spiel:challenge'); };

/* Practice stops: what comes back today. The rule itself is in games/training.js:
     box 1–4 and its date reached = due (a mistake made today waits until tomorrow)
     box 5 = done; from its date on (21 days after the last answer) it may fill a free place of the portion as a refresher
   passt(topic) limits the count to the topics of the course. → {faellig:[ids], alt:[ids of possible refreshers], n: size of today's portion, 0 if nothing is due,
   frisch: size of a round of refreshers only, if nothing is due and at least 6 are ready,
   erledigt: a round „Heute wiederholen“ was finished today (deutschgame:training:heute = {t:day})} */
const PORTION=12, FRISCH=6;
function wiederholen(get,passt,heute=tag()){
  const box=get(SPIEL+'training')||{}, due=get(SPIEL+'training:due')||{}, faellig=[], alt=[];
  Object.keys(box).forEach(i=>{ const b=zahl(box[i]), d=String(due[i]||''); if(passt&&!passt(i.split('.')[0])||d>heute) return; if(b>=5) alt.push(i); else if(b>1||d<heute) faellig.push(i); });
  return {faellig,alt,n:faellig.length?Math.min(PORTION,faellig.length+alt.length):0,frisch:!faellig.length&&alt.length>=FRISCH?Math.min(PORTION,alt.length):0,erledigt:String((get(SPIEL+'training:heute')||{}).t||'')===heute};
}
const dauer=n=>n>=10?'etwa 5 Minuten':n>=5?'etwa 3 Minuten':'ein bis zwei Minuten';

// The course from games/data/training/index.js, in the form empfehlung() needs (the hub reads the same from its tiles).
const ohneTags=s=>String(s).replace(/<[^>]+>/g,'').replace(/&amp;/g,'&');
const kursAus=K=>K.stops.map(s=>({slug:s.f.slice(5),nr:zwei(s.n),z:s.z,t:s.t,name:ohneTags(s.lt),href:'lessons/'+s.f+'.html',
  ueb:s.t?[['games/training.html?t='+s.t,ohneTags(s.name)]]:(s.more||[]).map(([h,n])=>['games/'+h,ohneTags(n)])}));

/* What to do next. kurs = [{slug,nr,z,name,href,ueb:[[href,label],…]},…] in the order of the course; z = id of the part.

   Two ways through the course: the main one (grammar, vocabulary, style) and the second one (parts ZWEITER: speaking, reading and writing). Each has a pointer: its first
   lesson that is not known. After ABWECHSLUNG main lessons in a row the next lesson is one of the second way. So a jump somewhere into the course moves neither pointer.
   A lesson is known when it was begun, or when its practice has the star of level ★★ („Kann ich das schon?“).

   First line = the way forward (weg:true, the hub shows its first link as a button), one of:
     start    nothing used yet → lesson 01
     offen    the lesson used last still has open questions
     ueben    the lesson used last is finished, and its practice has no star and was not used since (second link: the next lesson);
              if that lesson went badly, its „wackelt“ line stands here instead (links: the practice, the lesson)
     stopp    every lesson of the part used last is known, its checkpoint was never tried (second link: the next lesson)
     weiter   the next lesson, see above (ab:true = from the second way, for a change); other links: „Kann ich das schon?“ (main way, level ★★ not tried yet) and
              the pointer of the other way, if it is that way's turn or the main way is finished. Course finished → no line
   Below it a menu for short moments, only after the first lesson. Each line is gone once it was done today:
     heute    a portion of practice exercises is due · frisch  nothing is due, but at least 6 refreshers are ready
     stufe    the next star, oldest lesson first: ★ one day, ★★ two days, ★★★ ten days after the lesson, and two days after the last answer in that practice;
              pruefung = the same for a checkpoint: every lesson of the part known, never tried (after the levels: without a star)
     wackelt  less than 70 % right in the newest result with at least 8 answers (lesson: whole run, practice: last 12 answers); a good practice round after a weak
              lesson removes it. Not for the lesson of the first line. One of stufe and wackelt a day, in turn; done today = deutschgame:training:stufe {t:day}
     reden    one card of „Redezeit“ (deutschgame:reden:zeit.t = day of the last talk; a speaking task in a lesson counts too: um.sprichZu)
     challenge  the „Tages-Challenge“ (deutschgame:challenge:days)
   liste.alle = every „wackelt“, liste.offen = every lesson with open questions (both for the reports), liste.naechste = the next lesson (entry of kurs) or null,
   liste.stand = {erster:{n,da,next}, zweiter:{n,da,next}}: lessons of each way, how many are known, and its pointer (entry of kurs or null). */
const thema=k=>(k.ueb.map(([h])=>/training\.html\?t=([\w-]+)/.exec(h)).find(Boolean)||[])[1];
const tagNr=d=>Math.round(Date.UTC(+d.slice(0,4),d.slice(5,7)-1,+d.slice(8,10))/864e5), vorTagen=(d,heute)=>/^\d{4}-\d\d-\d\d/.test(d||'')?tagNr(heute)-tagNr(d):-1;
function empfehlung(get,kurs,heute=tag()){
  const gezeigt=new Set(), wackelt=[], neuer=(a,b)=>a.zu<b.zu?1:-1;
  const dazu=(name,quellen,links,slug)=>{ quellen.forEach(q=>gezeigt.add(q)); const e=quellen.map(q=>ergebnis(get,q)).filter(Boolean).sort(neuer)[0]; if(e&&e.r/e.n<WACKELT) wackelt.push({art:'wackelt',name,r:e.r,n:e.n,q:e.q,zu:e.zu,links,slug}); };
  kurs.forEach(k=>{
    const ueb=k.ueb.filter(([h])=>quelleVon(h)), eigene=['lektion:'+k.slug,...ueb.map(([h])=>quelleVon(h))], lesen=[k.href,'Lektion '+k.nr];
    dazu(k.name,eigene,ueb.length?[[ueb[0][0],'Üben'],lesen]:[lesen],k.slug);
  });
  dazu('Fälle und Endungen',['aufwaermen'],[['games/training.html?z=1','Üben']]);
  Object.keys(SPIELE).filter(q=>q.startsWith('karten:')&&!gezeigt.has(q)).forEach(q=>dazu(SPIELE[q][0],[q],[['games/'+SPIELE[q][1],'Üben']]));
  wackelt.sort((a,b)=>a.r/a.n-b.r/b.n||neuer(a,b));

  // ---- where the learner stands: L = one entry per lesson {k, l record or null, t topic, zu last answer, da begun, kennt known} ----
  const best=get(SPIEL+'training:best')||{}, stern=x=>zahl(best[x])>=STERN;
  const L=kurs.map(k=>{ const l=lektion(get,k.slug), t=thema(k), da=!!l&&(l.fertig>0||l.alt.length>0); return {k,l,t,da,zu:!da?'':l.fertig?l.zu:l.alt[l.alt.length-1].zu,kennt:da||!!t&&stern(t+':1')}; });
  const offen=L.filter(({l})=>l&&l.fertig&&l.fertig<l.n).sort(neuer).map(({k,l})=>({art:'offen',name:k.name,nr:k.nr,z:k.z,n:l.n-l.fertig,slug:k.slug,links:[[k.href,'Weitermachen']]}));
  const weg2=x=>ZWEITER.includes(x.k.z), wege=[L.filter(x=>!weg2(x)),L.filter(weg2)], [next1,next2]=wege.map(w=>w.find(x=>!x.kennt)), da=L.filter(x=>x.da).sort(neuer), letzter2=(da.find(weg2)||{}).zu||'';
  const wechsel=!!next2&&(!next1||da.filter(x=>!weg2(x)&&x.zu>letzter2).length>=ABWECHSLUNG), nach=wechsel?next2:next1||null, anderer=wechsel?next1:null;
  const zuLektion=x=>x?[[x.k.href,'Gleich weiter mit Lektion '+x.k.nr]]:[], geuebt=t=>String((get(VERLAUF+'uebung:'+t)||{}).zu||'');
  const anfang=(x,art)=>({art,name:x.k.name,nr:x.k.nr,z:x.k.z,ab:wechsel&&!!next1,links:[[x.k.href,'Anfangen']].concat(!weg2(x)&&x.t&&best[x.t+':1']==null?[['games/training.html?t='+x.t+'&l=2','Kann ich das schon?']]:[],anderer?[[anderer.k.href,'Lieber Lektion '+anderer.k.nr]]:[])});
  const teile=[...new Set(kurs.map(k=>k.z))], teil=z=>L.filter(x=>x.k.z===z), stopp=z=>['games/training.html?z='+z,'Starten'];

  // ---- the way forward ----
  let weg=null; const letzte=da[0];
  if(!letzte){ if(nach) weg=anfang(nach,nach.k===kurs[0]?'start':'weiter'); }
  else{
    const {k,l,t}=letzte;
    if(l.fertig&&l.fertig<l.n) weg=offen.find(x=>x.slug===k.slug);
    else if(t&&![0,1,2].some(i=>stern(t+':'+i))&&geuebt(t)<letzte.zu)   // a weak lesson says so, its links are the practice and the lesson
      weg=Object.assign({z:k.z},wackelt.find(x=>x.slug===k.slug)||{art:'ueben',name:k.ueb.find(([h])=>h.includes('t='+t))[1],nr:k.nr,slug:k.slug,links:[['games/training.html?t='+t,'Üben']].concat(zuLektion(nach))});
    else if(k.z!=null&&best['z'+k.z]==null&&teil(k.z).every(x=>x.kennt)) weg={art:'stopp',nr:teile.indexOf(k.z)+1,z:k.z,links:[stopp(k.z)].concat(zuLektion(nach))};
    else if(nach) weg=anfang(nach,'weiter');
  }

  // ---- the menu for short moments ----
  const liste=weg?[Object.assign({weg:true},weg)]:[], topics=new Set(L.map(x=>x.t)), heuteSchon=k=>String((get(SPIEL+k)||{}).t||'').slice(0,10)===heute;
  if(letzte){
    const w=wiederholen(get,t=>topics.has(t),heute); if(!w.erledigt&&(w.n||w.frisch)) liste.push({art:w.n?'heute':'frisch',n:w.n||w.frisch,links:[['games/training.html?t=heute','Starten']]});
    if(!heuteSchon('training:stufe')){
      const reif=L.filter(x=>x.da&&x.t&&x.l.fertig>=x.l.n&&!(weg&&weg.slug===x.k.slug)).map(x=>({x,i:[0,1,2].find(i=>!stern(x.t+':'+i))})).filter(({x,i})=>i!=null&&vorTagen(x.zu,heute)>=WARTEN[i]&&(!geuebt(x.t)||vorTagen(geuebt(x.t),heute)>=2)).sort((a,b)=>a.x.zu<b.x.zu?-1:1)
        .map(({x,i})=>({art:'stufe',name:x.k.ueb.find(([h])=>h.includes('t='+x.t))[1],i,links:[['games/training.html?t='+x.t+'&l='+(i+1),'Starten']]}));
      const pruefung=neu=>teile.filter(z=>!(weg&&weg.z===z&&weg.art!=='weiter')&&(neu?best['z'+z]==null:best['z'+z]!=null&&!stern('z'+z))&&teil(z).every(x=>x.kennt)).map(z=>({art:'pruefung',nr:teile.indexOf(z)+1,links:[stopp(z)]}));
      const s=[...pruefung(true),...reif,...pruefung(false)][0], u=wackelt.find(x=>!(weg&&weg.slug&&x.slug===weg.slug)&&x.zu.slice(0,10)!==heute), e=tagNr(heute)%2?u||s:s||u; if(e) liste.push(e);
    }
    if(!heuteSchon('reden:zeit')&&!L.some(x=>x.l&&x.l.um&&String(x.l.um.sprichZu||'').slice(0,10)===heute)) liste.push({art:'reden',links:[['games/reden.html#karte','Starten']]});
    if(!(get(SPIEL+'challenge:days')||{})[heute]) liste.push({art:'challenge',links:[['games/challenge.html','Starten']]});
  }
  const spur=(w,n)=>({n:w.length,da:w.filter(x=>x.kennt).length,next:n?n.k:null});
  liste.alle=wackelt; liste.offen=offen; liste.naechste=nach?nach.k:null; liste.stand={erster:spur(wege[0],next1),zweiter:spur(wege[1],next2)}; return liste;
}
// The first line as a sentence in three pieces, the middle one is bold.
const satz=e=>e.art==='wackelt'?['Das wackelt: ',e.name,', zuletzt '+e.r+' von '+e.n+' richtig.']:
  e.art==='offen'?['Lektion '+e.nr+', ',e.name,': noch '+e.n+(e.n===1?' Frage':' Fragen')+' offen.']:
  e.art==='ueben'?['Lektion '+e.nr+' ist geschafft. Jetzt die Übung dazu: ',e.name,'.']:
  e.art==='stopp'?['Du hast alle Lektionen von Teil '+e.nr+' geschafft. Jetzt der ','Zwischenstopp',': zwölf Aufgaben, bunt gemischt.']:
  e.art==='start'?['Fang hier an: Lektion '+e.nr+', ',e.name,'.']:[(e.ab?'Zur Abwechslung':'Als Nächstes')+': Lektion '+e.nr+', ',e.name,'.'];
// A line of the menu: [icon, title, what and how long].
const STUFEN=['Erkennen','Anwenden','Profi'], aufgaben=n=>n===1?'Eine Aufgabe':n+' Aufgaben';
const zeile=e=>e.art==='heute'?['🔁',aufgaben(e.n)+' wiederholen',dauer(e.n).replace(/^./,c=>c.toUpperCase())]:
  e.art==='frisch'?['🔁','Altes auffrischen',aufgaben(e.n)+' von früher, '+dauer(e.n)]:
  e.art==='stufe'?['⭐','Stern holen: '+e.name,'Stufe '+'★'.repeat(e.i+1)+' '+STUFEN[e.i]+', '+dauer(8)]:
  e.art==='pruefung'?['🏁','Zwischenstopp Teil '+e.nr,'Bunt gemischt, '+dauer(12)]:
  e.art==='wackelt'?['🔧','Das wackelt: '+e.name,'Zuletzt '+e.r+' von '+e.n+' richtig']:
  e.art==='reden'?['🎙️','Eine Minute sprechen','Eine Karte, laut und ohne Vorbereitung']:
  ['📅','Tages-Challenge','Aus allen Kartenspielen, 5 Minuten'];

// Totals over all sources: {antworten, richtig, tage, zuletzt}
function summe(get,keys){
  const tage=new Set(); let r=0,f=0,zu='';
  keys.filter(k=>k.startsWith(VERLAUF)).forEach(k=>{ const v=get(k); if(!v) return; Object.entries(istObj(v.d)?v.d:{}).forEach(([d,p])=>{ tage.add(d); if(Array.isArray(p)){ r+=zahl(p[0]); f+=zahl(p[1]); } }); if(Array.isArray(v.vor)){ r+=zahl(v.vor[0]); f+=zahl(v.vor[1]); } if(String(v.zu||'')>zu) zu=String(v.zu); });
  return {antworten:r+f,richtig:r,tage:tage.size,zuletzt:zu};
}
const quellenName=(q,kurs)=>{ const k=kurs.find(k=>q==='lektion:'+k.slug||(q.startsWith('uebung:')&&k.ueb.some(([h])=>quelleVon(h)===q))); return k?(q[0]==='l'?'Lektion „':'Übung „')+k.name+'“':q==='aufwaermen'?'Aufwärmen':(SPIELE[q]||[q])[0]; };
// Every recorded mistake, newest first: {q,id,t,r,n,g,wann,gab:[[when, given, right]]}
function fehler(get,keys){
  return keys.filter(k=>k.startsWith(VERLAUF)).flatMap(k=>{ const v=get(k), m=v&&istObj(v.m)?v.m:{}; return Object.keys(m).filter(i=>istObj(m[i])).map(i=>{ const x=m[i], gab=(Array.isArray(x.x)?x.x:[]).filter(Array.isArray).map(y=>[String(y[0]||''),String(y[1]||''),String(y[2]==null?x.r||'':y[2])]);
    return {q:k.slice(VERLAUF.length),id:i,t:String(x.t||''),r:String(x.r||''),n:zahl(x.n),g:zahl(x.g),wann:letzte(x),gab}; }); }).sort((a,b)=>a.wann<b.wann?1:-1);
}
// Short report in German, to paste into the chat when a file is inconvenient.
function kurzbericht(get,keys,kurs){
  const s=summe(get,keys), z=['Lernstand Deutsch, '+jetzt(),s.antworten+' Antworten an '+s.tage+(s.tage===1?' Tag':' Tagen')+', '+s.richtig+' richtig, zuletzt am '+(datum(s.zuletzt)||'?')], l=[];
  kurs.forEach(k=>{ const x=lektion(get,k.slug); if(!x) return; const u=x.um||{}, a=x.alt[x.alt.length-1], teil=[];
    if(x.fertig) teil.push(x.richtig+' von '+x.fertig+' richtig'+(x.fertig<x.n?' ('+(x.n-x.fertig)+' offen)':'')); if(a) teil.push('früher '+a.r+' von '+a.g+(x.alt.length>1?' ('+x.alt.length+' Durchgänge)':'')); if(x.s>59) teil.push(Math.round(x.s/60)+' Min.');
    [['schwer','Schwierigkeit'],['klar','Erklärungen klar'],['lang','Länge']].forEach(([f,n])=>{ if(u[f]) teil.push(n+': '+u[f]); }); if(u.text) teil.push('Unklar: „'+u.text+'“'); if(u.satz) teil.push('Eigene Sätze: „'+u.satz+'“'); if(u.brief) teil.push('Eigener Text: „'+u.brief+'“'); if(u.sprich) teil.push('Sprechen: '+(u.sprich==='gut'?'ging gut':'nochmal üben'));
    if(teil.length) l.push('- '+k.nr+' '+k.name+': '+teil.join(', ')); });
  if(l.length) z.push('','Lektionen',...l);
  const e=empfehlung(get,kurs); if(e.alle.length) z.push('','Das wackelt',...e.alle.map(x=>'- '+x.name+': '+x.r+' von '+x.n+' richtig ('+quellenName(x.q,kurs)+', '+datum(x.zu)+')'));
  const f=fehler(get,keys).filter(x=>x.g<2); if(f.length) z.push('','Fehler ('+(f.length>30?'die neuesten 30 von '+f.length:f.length)+')',...f.slice(0,30).map(x=>'- '+quellenName(x.q,kurs)+': '+x.t+' | '+[...new Set(x.gab.map(y=>y[1]||'keine Antwort'))].join(', ')+' → '+x.r+(x.n>1?' ('+x.n+'-mal falsch)':'')));
  return z.join('\n')+'\n';
}

// ---- export and import ----
function paket(){
  const daten={}; schluessel().forEach(k=>{ try{ daten[k]=JSON.parse(localStorage.getItem(k)); }catch(e){} });
  return {format:FORMAT,version:VERSION,erstellt:jetzt(),hinweis:'Lernstand der Deutsch-Seite. Für den Lehrer: docs/learner-data.md; Auswertung mit: node tools/progress-report.js <Datei>',daten};
}
const text=()=>JSON.stringify(paket(),null,1);
function speichern(){   // download
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([text()],{type:'application/json'}));
  a.download=FORMAT+'-'+tag()+'.json'; document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),10000);
}
// Android's share sheet takes .json only in some browsers, .txt in all that can share files. Same content.
const blatt=(inhalt='')=>[['json','application/json'],['txt','text/plain']].map(([e,type])=>new File([inhalt],FORMAT+'-'+tag()+'.'+e,{type}));
const teilbar=()=>{ try{ return !!navigator.canShare&&blatt('{}').findIndex(f=>navigator.canShare({files:[f]})); }catch(e){ return -1; } };
const kannTeilen=()=>{ const i=teilbar(); return i!==false&&i>=0; };
const teilen=()=>navigator.share({files:[blatt(text())[teilbar()]],title:'Lernstand Deutsch'});

// Reads a file: {erstellt, werte:{key:string}}. Throws an Error with a sentence for the learner.
function pruefe(inhalt){
  const nein=s=>{ throw new Error(s); }, kaputt='Diese Datei ist beschädigt.', werte={}; let o;
  try{ o=JSON.parse(String(inhalt).replace(/^\uFEFF/,'').trim()); }catch(e){}
  if(!istObj(o)||o.format!==FORMAT) nein('Diese Datei ist kein Lernstand.');
  if(o.version>VERSION) nein('Diese Datei ist neuer als diese Seite. Lade die Seite neu und versuch es noch einmal.');
  if(!(zahl(o.version)>=1)||!istObj(o.daten)) nein(kaputt);
  Object.keys(o.daten).forEach(k=>{ if(!/^deutsch(game)?:./.test(k)||/^deutsch:(lektion|verlauf):/.test(k)&&!istObj(o.daten[k])) nein(kaputt); werte[k]=JSON.stringify(o.daten[k]); });
  if(!Object.keys(werte).length) nein('In dieser Datei ist noch nichts gespeichert.');
  return {erstellt:String(o.erstellt||''),werte};
}
const kurzInfo=(get,keys)=>{ const s=summe(get,keys), l=keys.filter(k=>k.startsWith(LEKTION)).length; return s.antworten+(s.antworten===1?' Antwort':' Antworten')+', '+l+(l===1?' Lektion':' Lektionen')+(s.zuletzt?', zuletzt am '+datum(s.zuletzt):'.'); };   // a date ends with its own full stop
// Sentence for the confirm dialog: what comes, what goes.
function frage(p){
  const g=k=>{ try{ return JSON.parse(p.werte[k]); }catch(e){ return null; } };
  return 'In der Datei'+(datum(p.erstellt)?' vom '+datum(p.erstellt):'')+': '+kurzInfo(g,Object.keys(p.werte))+'\nJetzt in diesem Browser: '+kurzInfo(lies,schluessel())+'\n\nDie Datei ersetzt den Stand in diesem Browser. Fortfahren?';
}
// Replaces the stored keys. Returns a function that brings the old state back; if anything fails, the old state is restored at once.
function ersetze(p){
  const alt={}; schluessel().forEach(k=>{ alt[k]=localStorage.getItem(k); });
  const setze=w=>{ schluessel().forEach(k=>localStorage.removeItem(k)); Object.keys(w).forEach(k=>localStorage.setItem(k,w[k])); };
  try{ setze(p.werte); }catch(e){ try{ setze(alt); }catch(x){} throw new Error('Der Platz in diesem Browser reicht nicht. Dein Stand ist unverändert.'); }
  return ()=>setze(alt);
}
/* For both import buttons: asks, replaces, shows the result with „Rückgängig“ in the element msg, then calls fertig(). */
async function laden(file,msg,fertig){
  try{
    const p=pruefe(await file.text()); if(!confirm(frage(p))) return;
    const zurueck=ersetze(p); fertig(); msg.textContent='✓ Lernstand geladen. ';
    const b=document.createElement('button'); b.type='button'; b.textContent='Rückgängig machen'; b.onclick=()=>{ try{ zurueck(); fertig(); msg.textContent='Der alte Stand ist wieder da.'; }catch(e){ msg.textContent='Das hat leider nicht geklappt.'; } }; msg.append(b);
  }catch(e){ msg.textContent=(e&&e.message||'Diese Datei konnte nicht gelesen werden.')+(/unverändert/.test(e&&e.message)?'':' Dein Stand ist unverändert.'); }
}

const STAND={LEKTION,VERLAUF,SPIELE,GENUG,PORTION,geht,lies,schreib,schluessel,klar,frageText,flucht,tag,jetzt,datum,log,werte,lektion,ergebnis,wiederholen,dauer,kursAus,empfehlung,satz,zeile,summe,fehler,quelleVon,quellenName,kurzbericht,paket,text,speichern,kannTeilen,teilen,pruefe,frage,ersetze,laden};
if(typeof module==='object'&&module.exports) module.exports=STAND; else window.STAND=STAND;
})();
