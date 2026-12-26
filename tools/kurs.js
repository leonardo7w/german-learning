/* Brings everything in line with the order in games/data/training/index.js, the only place where the order of the course is written.
     node tools/kurs.js            renumber: file names, labels, links, neighbours, hub, 404.html
     node tools/kurs.js --probe    only say what would change
   Move a lesson: move its line in index.js. New lesson: write a line with f:'0000-<slug>' (n and c are filled in), run the tool: it creates the
   lesson, the cheat sheet, the practice pack and the hub tile as skeletons with TODO (tools/test finds every TODO that is left).
   Numbers appear only in file names and labels; texts use the names of the lessons. */
const fs=require('fs'), path=require('path'), vm=require('vm'), ROOT=path.join(__dirname,'..')+'/', probe=process.argv.includes('--probe');
const read=f=>fs.readFileSync(ROOT+f,'utf8'), changed=new Map(), write=(f,s)=>changed.set(f,s), p4=n=>String(n).padStart(4,'0'), p2=n=>String(n).padStart(2,'0');
const plain=s=>s.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&'), die=m=>{ console.error('✗ '+m); process.exit(1); };
const INDEX='games/data/training/index.js', ctx={DG:{}}; vm.runInNewContext(read(INDEX),ctx); const {teile,stops}=ctx.DG.kurs;

// ---- old number → new number ----
const list=d=>fs.readdirSync(ROOT+d).filter(f=>/^\d{4}-.*\.html$/.test(f)), lessons=list('lessons'), sheets=list('reference'), slug=f=>f.replace(/^\d{4}-|\.html$/g,'');
const L={}, B={}; lessons.forEach(f=>{ if(L[slug(f)]) die('two lessons with the name '+slug(f)); L[slug(f)]=f; });
stops.forEach((s,i)=>{ s.neu=i+1; s.slug=s.f.slice(5); s.alt=L[s.slug]?L[s.slug].slice(0,4):null; s.blatt=(s.alt&&sheets.find(f=>f.startsWith(s.alt+'-'))||'').slice(5,-5)||s.slug+'-cheatsheet'; });
const names=stops.map(s=>s.slug), extra=Object.keys(L).filter(x=>!names.includes(x)); if(extra.length) die('not in index.js: '+extra.join(', ')); if(new Set(names).size<names.length) die('a lesson is in index.js twice');
stops.forEach((s,i)=>{ if(i&&teile.findIndex(t=>t[0]===s.z)<teile.findIndex(t=>t[0]===stops[i-1].z)) die('„'+s.slug+'“ stands outside its part'); });
const num={}; stops.forEach(s=>{ num[s.slug]=s.neu; num[s.blatt]=s.neu; });

// ---- links: the name after the number says which page is meant ----
const files=['index.html','mission.html','glossary.html','resources.html','GLOSSARY.md','MISSION.md','NOTES.md','RESOURCES.md','README.md','CLAUDE.md',
  ...lessons.map(f=>'lessons/'+f),...sheets.map(f=>'reference/'+f),...fs.readdirSync(ROOT+'games').filter(f=>/\.(html|js)$/.test(f)).map(f=>'games/'+f),
  ...['games/data/','games/data/training/','assets/','docs/','tools/','tools/test/'].flatMap(d=>fs.readdirSync(ROOT+d).filter(f=>/\.(js|md)$/.test(f)).map(f=>d+f))];
const relink=s=>s.replace(/\b\d{4}-([a-z][a-z0-9-]*[a-z0-9])/g,(m,n)=>num[n]?p4(num[n])+'-'+n:m);
const text=new Map(files.map(f=>[f,relink(read(f))]));

// ---- skeletons ----
const nameOf=s=>plain(s.lt), nav=(s,i)=>{ const a=stops[i-1], z=stops[i+1]; return '<nav class="lessonnav">\n    '+(a?'<a href="'+p4(a.neu)+'-'+a.slug+'.html">← '+a.lt+'</a>':'<span class="none">← Start hier</span>')+
  '\n    <a class="hub" href="../index.html">⌂ Alle Lektionen</a>\n    '+(z?'<a href="'+p4(z.neu)+'-'+z.slug+'.html">'+z.lt+' →</a>':'<span class="none">Das war die letzte 🎉</span>')+'\n  </nav>'; };
const v=name=>(read('lessons/'+(lessons[0])).match(new RegExp(name.replace('.','\\.')+'(\\?v=\\d+)'))||read('index.html').match(new RegExp(name.replace('.','\\.')+'(\\?v=\\d+)'))||[,''])[1], blattV=(sheets.length&&read('reference/'+sheets[0]).match(/blatt\.css(\?v=\d+)/)||[,''])[1], warmV=(lessons.map(f=>read('lessons/'+f).match(/warmup\.js(\?v=\d+)/)).find(Boolean)||[,''])[1];
const head=(title,css,page)=>'<!DOCTYPE html>\n<html lang="de">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>'+title+'</title>\n<link rel="stylesheet" href="../assets/schrift.css">\n<link rel="stylesheet" href="../assets/farben.css">\n<link rel="stylesheet" href="../assets/'+css+'">\n<meta name="theme-color" content="'+page+'" media="(prefers-color-scheme:light)">\n<meta name="theme-color" content="#141922" media="(prefers-color-scheme:dark)">\n</head>\n<body>\n';
const lesson=s=>head('Lektion 0 — '+nameOf(s),'lektion.css'+v('lektion.css'),'#eef0f7')+`<div class="score" id="scorebar">Punkte: <b id="sc">0</b> / <span id="tot">0</span> &nbsp;·&nbsp; <span id="rank">—</span></div>
<div class="wrap">
  <a class="home" href="../index.html">← Hub</a>
  <div class="eyebrow">Lektion 0 · TODO Bereich</div>
  <h1>TODO Titel</h1>
  <p class="lead">TODO Worum es geht, in zwei Sätzen.</p>

  <div class="card">
    <p><b>Dein Ziel.</b> TODO Wozu brauchst du das in Zürich? Danach kannst du … Etwa 20 Minuten.</p>
  </div>

  <div id="aufwaermen"></div>

  <!-- WISSEN -->
  <div class="card">
    <h2><span class="n">i</span>TODO Die Idee</h2>
  </div>

  <!-- ÜBEN -->
  <div class="card">
    <h2><span class="n">A</span>TODO Was passt?</h2>
    <p>TODO</p>
    <div id="partA"></div>
  </div>

  <div class="card">
    <h2><span class="n">B</span>TODO Schreib …</h2>
    <p>TODO</p>
    <div id="partB"></div>
  </div>

  <div class="card">
    <h2><span class="n">C</span>TODO Finde den Fehler</h2>
    <p>Richtig oder falsch?</p>
    <div id="partC"></div>
  </div>

  <div class="card">
    <h2><span class="n">D</span>TODO Szene</h2>
    <p>TODO</p>
    <div id="partD"></div>
  </div>

  <div class="card">
    <h2><span class="n">E</span>Sprich selbst</h2>
    <div id="sprechen"></div>
  </div>

  <div class="ask">
    <h3>Ich bin dein Lehrer — frag einfach</h3>
    <ul>
      <li>„TODO“</li>
      <li>„Hier ist mein Lernstand. Was soll ich üben?“ Die Datei dafür speicherst du <a href="../index.html#stand">auf der Startseite</a>.</li>
    </ul>
  </div>

  <!-- practice -->
  <div class="prac">
    <b>Jetzt vertiefen</b>
    <p>Drei Stufen: erkennen, anwenden, Profi. Was du verfehlst, kommt später wieder.</p>
    <a href="../games/training.html?t=${s.t}" class="los">🎯 ${s.name} →</a>
  </div>
  <!-- /practice -->
  <nav class="lessonnav"></nav>
  <p class="related">📎 <a href="../reference/${p4(s.neu)}-${s.blatt}.html">Spickzettel: ${s.lt}</a></p>
  <p class="related">📖 Zum Weiterlesen: <a href="TODO">TODO</a></p>

  <footer>
    Quellen: TODO
    <br>Lektion 0000 · Deutsch für Leben &amp; Arbeit in Zürich.
  </footer>
</div>

<script src="../assets/warmup.js${warmV}"></script>
<script src="../assets/lektion.js${v('lektion.js')}"></script>
<script src="../assets/sprechen.js${v('sprechen.js')||'?v=1'}"></script>
<script>
Aufwaermen('kette','fehler');

mc('partA',[
 ['TODO',['richtig','falsch'],0,'TODO']
]);
wr('partB',[
 ['TODO ___','Antwort','TODO']
]);
rf('partC',[
 ['TODO',true,'TODO']
]);
mc('partD',[
 ['TODO Szene',['richtig','falsch'],0,'TODO']
]);
sprich('sprechen',{auftrag:'<p>TODO</p>',zeit:45,hilfe:['TODO'],muster:'TODO',achte:'TODO'});
tally();
</script>
<script src="../assets/fortschritt.js${v('fortschritt.js')}"></script>
<script src="../assets/merken.js${v('merken.js')}"></script>
</body>
</html>
`;
const sheet=s=>head('Spickzettel — '+nameOf(s),'blatt.css'+blattV,'#f5f6fa')+`<div class="sheet">
  <h1>Spickzettel — ${s.lt}</h1>
  <p class="sub">TODO Ein Satz. Referenz 0000 (zu Lektion 00).</p>

  <div class="rule">TODO <b>die eine Regel</b></div>

  <h2>TODO</h2>

  <footer>
    Üben: <a href="../lessons/${p4(s.neu)}-${s.slug}.html">Lektion „${s.lt}“</a><br>
    Quellen: TODO.
    Für „Deutsch für Leben &amp; Arbeit in Zürich“.
  </footer>
</div>
</body>
</html>
`;
stops.forEach(s=>{ if(s.alt) return; text.set('lessons/0000-'+s.slug+'.html',lesson(s)); text.set('reference/0000-'+s.blatt+'.html',sheet(s));
  if(s.t&&!fs.existsSync(ROOT+'games/data/training/'+s.t+'.js')) text.set('games/data/training/'+s.t+'.js','/* Practice for „'+nameOf(s)+'“. Exercise types and rules: see training.js. */\nTRAINING(\''+s.t+'\',{levels:[[\n  [1,\'w\',\'TODO ___\',[\'richtig\',\'falsch\',\'auch falsch\'],\'TODO\']\n],[\n],[\n]]});\n'); });

// ---- labels and neighbours ----
const ende=(s,i)=>stops[i+1]&&stops[i+1].z===s.z?'':'    <p class="auch">🏁 Teil '+(teile.findIndex(t=>t[0]===s.z)+1)+' ist geschafft: <a href="../games/training.html?z='+s.z+'">Zwischenstopp mit zwölf gemischten Aufgaben</a></p>\n';
const move=[]; stops.forEach((s,i)=>{ const old='lessons/'+(s.alt||'0000')+'-'+s.slug+'.html', to='lessons/'+p4(s.neu)+'-'+s.slug+'.html', oldB='reference/'+(s.alt||'0000')+'-'+s.blatt+'.html', toB='reference/'+p4(s.neu)+'-'+s.blatt+'.html';
  text.set(old,text.get(old).replace(/(<title>Lektion )\d+/,(m,a)=>a+s.neu).replace(/(class="eyebrow">\s*Lektion )\d+/,(m,a)=>a+p2(s.neu)).replace(/(Lektion )\d{4}( ·)/,(m,a,b)=>a+p4(s.neu)+b).replace(/(training\.html\?t=[\w-]+" class="los">🎯 )[^<]*( →<)/,(m,a,b)=>a+s.name+b).replace(/<nav class="lessonnav"[^>]*>[\s\S]*?<\/nav>/,()=>nav(s,i)).replace(/ *<p class="auch">🏁 Teil [^\n]*\n/,'').replace(/(  <\/div>\n  <!-- \/practice -->)/,(m,a)=>ende(s,i)+a));
  text.set(oldB,text.get(oldB).replace(/Referenz \d{4} \(zu Lektion \d+\)/,'Referenz '+p4(s.neu)+' (zu Lektion '+p2(s.neu)+')')); move.push([old,to],[oldB,toB]); });

// ---- index.js: numbers, file names, counts of exercises ----
const count=s=>{ if(!s.t) return null; const f='games/data/training/'+s.t+'.js'; let c=null; vm.runInNewContext(text.get(f)||read(f),{TRAINING:(t,p)=>{ c=p.levels.map(l=>l.length); },DG:new Proxy({},{get:()=>()=>''}),window:{}}); return c; };
{ let i=0; text.set(INDEX,read(INDEX).replace(/^( *\{)(?:n:\d+,)?(z:\d+,f:')\d{4}(-[^']+'.*)$/gm,(m,a,b,c)=>{ const s=stops[i++], k=count(s); return a+'n:'+s.neu+','+b+p4(s.neu)+(k?/,c:\[[\d,]*\]/.test(c)?c.replace(/,c:\[[\d,]*\]/,',c:['+k+']'):c.replace(/(,d:'(?:[^'\\]|\\.)*')/,'$1,c:['+k+']'):c); })); if(i!==stops.length) die('index.js: every lesson needs its own line that starts with {n:…,z:…,f:…'); }

// ---- hub: tiles and cheat sheets in the order of the course ----
{ let h=text.get('index.html'); const tiles={}, sheetsHub={};
  for(const m of h.matchAll(/ *<a class="tile" href="lessons\/\d{4}-([\w-]+)\.html"[\s\S]*?<\/a>\n/g)) tiles[m[1]]=m[0]; for(const m of h.matchAll(/ *<a href="reference\/\d{4}-([\w-]+)\.html"[^\n]*\n/g)) sheetsHub[m[1]]=m[0];
  const tile=s=>(tiles[s.slug]||'    <a class="tile" href="lessons/'+p4(s.neu)+'-'+s.slug+'.html" data-w="">\n      <span class="num">LEKTION 0</span>\n      <h3>'+(s.titel||s.lt)+'</h3>\n      <p>'+(s.text||'TODO')+'</p>\n    </a>\n').replace(/(class="num">LEKTION )\d+/,(m,a)=>a+p2(s.neu));
  const ueb=s=>s.t?'    <a class="ueb" href="games/training.html?t='+s.t+'" data-k="'+s.t+'"><span>🎯 Üben: '+s.name+'</span><i aria-hidden="true">★★★</i></a>\n':(s.more||[]).map(([p,n])=>'    <a class="ueb" href="games/'+p+'"><span>🎯 Üben: '+n.replace(/^[^\p{L}]+/u,'')+'</span><em>→</em></a>\n').join('');
  const parts=teile.map(([z,name,hint],i)=>{ const l=stops.filter(s=>s.z===z); if(!l.length) die('part '+z+' is empty'); return '  <details class="teil" id="teil'+z+'">\n    <summary><h2>Teil '+(i+1)+' · '+name+'</h2><span class="hint">'+hint+'</span><small class="hint">Lektion '+p2(l[0].neu)+'–'+p2(l[l.length-1].neu)+'<b></b></small></summary>\n\n'+
    l.map(s=>tile(s)+ueb(s)).join('\n')+'\n    <a class="ueb zw" href="games/training.html?z='+z+'" data-k="z'+z+'"><span>🏁 Zwischenstopp: alles aus Teil '+(i+1)+' gemischt</span><i aria-hidden="true">★</i></a>\n  </details>\n'; }).join('\n');
  const blatt=teile.map(([z,name])=>'  <details class="blatt"><summary>'+name+'</summary>\n  <div class="sheets">\n'+stops.filter(s=>s.z===z).map(s=>(sheetsHub[s.blatt]||'    <a href="reference/'+p4(s.neu)+'-'+s.blatt+'.html"><b>0</b> '+s.lt+'</a>\n').replace(/<b>\d+<\/b>/,'<b>'+p2(s.neu)+'</b>')).join('')+'  </div>\n  </details>\n').join('');
  const between=(a,b,t)=>{ const i=h.indexOf(a), j=h.indexOf(b); if(i<0||j<i) die('index.html: '+a+' is missing'); h=h.slice(0,i+a.length)+'\n'+t+'  '+h.slice(j); };
  between('<!-- KURS: made by tools/kurs.js -->','<!-- /KURS -->',parts); between('<!-- SPICKZETTEL: made by tools/kurs.js -->','<!-- /SPICKZETTEL -->',blatt); text.set('index.html',h); }

// ---- 404.html: every old number leads to the page with the same name ----
text.set('404.html',read('404.html').replace(/const NOW=\{[\s\S]*?\n\};/,()=>'const NOW={\n'+[['lessons','slug'],['reference','blatt']].map(([d,k])=>'  '+d+':{'+stops.map(s=>"'"+s[k]+"':"+s.neu).reduce((a,x)=>{ const l=a.length-1; if((a[l]+x).length>170) a.push(x); else a[l]+=(a[l]?', ':'')+x; return a; },['']).join(',\n    ')+'}').join(',\n')+'\n};'));

// ---- write: first out of the way, then to the new name ----
const target=new Map(move); let n=0, moved=0; const todo=[...text].filter(([f,s])=>{ const to=target.get(f)||f, same=to===f&&fs.existsSync(ROOT+f)&&read(f)===s; if(!same) n++; if(to!==f) moved++; return !same; });
if(!probe){ todo.forEach(([f])=>{ if(target.has(f)&&fs.existsSync(ROOT+f)) fs.unlinkSync(ROOT+f); }); todo.forEach(([f,s])=>fs.writeFileSync(ROOT+(target.get(f)||f),s)); }
console.log((probe?'Would change ':'Changed ')+n+' files, '+moved+' of them get a new number. '+stops.length+' lessons in '+teile.length+' parts.');
const neu=stops.filter(s=>!s.alt); if(neu.length) console.log('New skeletons: '+neu.map(s=>p4(s.neu)+'-'+s.slug).join(', '));
