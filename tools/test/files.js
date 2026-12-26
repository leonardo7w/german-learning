// Without a browser: order and numbers of the course, script versions, build of every practice exercise.
const fs=require('fs'), {execFileSync}=require('child_process'), {ROOT,LESSONS,SHEETS,PAGES,NUR,only,read,course}=require('./lib');
const git=(...a)=>{ try{ return execFileSync('git',a,{cwd:ROOT,encoding:'utf8',stdio:['ignore','pipe','ignore']}); }catch(e){ return ''; } };
module.exports=async(t,T)=>{
  // File names, labels, neighbours, hub and 404.html follow the order in index.js
  const probe=NUR.length?'Would change 0 files,':execFileSync('node',[ROOT+'tools/kurs.js','--probe'],{encoding:'utf8'}); T(/^Would change 0 files,/.test(probe),'the course is out of order, run node tools/kurs.js: '+probe.trim());
  // Texts use the names of the lessons (numbers change), and no skeleton is left unfinished
  const {stops,packs}=course(), mine=only([...LESSONS,...SHEETS]), games=['games/','games/data/'].flatMap(d=>fs.readdirSync(ROOT+d).filter(f=>/\.(js|html)$/.test(f)).map(f=>d+f)), chosen=stops.filter(s=>s.t&&(!NUR.length||NUR.includes(s.f.slice(5))));
  [...mine,...chosen.map(s=>'games/data/training/'+s.t+'.js'),...(NUR.length?[]:[...games,'index.html'])].forEach(f=>{ const s=read(f), n=(s.match(/TODO/g)||[]).length; T(!n,f+': '+n+' × TODO');
    if(f==='index.html') return; const m=s.replace(/<title>[^<]*|class="eyebrow">[^<]*|Lektion \d{4} ·|\(zu Lektion \d+\)/g,'').match(/(Lektion(en)?|Spickzettel) \d+[^<\n]{0,20}/); T(!m,f+': says „'+(m&&m[0])+'“. Use the name of the lesson, its number changes'); });
  // Shared code lives in assets/, a lesson holds only its own content
  only(LESSONS).forEach(f=>{ const s=read(f); ['lektion.css','lektion.js','merken.js'].forEach(x=>T(s.includes('"../assets/'+x+'?v='),f+': does not load assets/'+x));
    const own=['function makeMC','function makeGap','function steps','function gespraech','function sprich','function tally','const mark=','const mc=','const wr=','const rf='].filter(x=>s.includes(x)); T(!own.length,f+': has its own copy of '+own.join(', ')+' (assets/lektion.js)'); });
  only(SHEETS).forEach(f=>T(read(f).includes('"../assets/blatt.css?v='),f+': does not load assets/blatt.css'));
  // The home-screen icon: the hub names the manifest, the manifest starts at the hub with addresses that also work under /german-learning/, and its icons exist
  if(!NUR.length){ let m=null; try{ m=JSON.parse(read('manifest.webmanifest')); }catch(e){} T(!!m&&/<link rel="manifest" href="manifest\.webmanifest">/.test(read('index.html')),'manifest.webmanifest cannot be read, or index.html does not link it');
    if(m){ T(m.start_url==='./index.html'&&m.scope==='./'&&m.display==='standalone'&&m.name&&m.short_name,'manifest.webmanifest: name, short_name, start_url ./index.html, scope ./ and display standalone are needed');
      T(Array.isArray(m.icons)&&['192x192','512x512'].every(g=>m.icons.some(i=>i.sizes===g&&i.type==='image/png'))&&m.icons.every(i=>!/^[/]|:/.test(i.src)&&fs.existsSync(ROOT+i.src)),'manifest.webmanifest: icons with 192 and 512 px as PNG, all of them relative and present'); } }
  // The repo is public: no e-mail address, no path of a session, no exported progress file (docs/learner-data.md)
  const alle=git('ls-files','-co','--exclude-standard').split('\n').filter(f=>f&&!/\.(png|woff2?)$/.test(f)&&fs.existsSync(ROOT+f)); T(alle.length>300,'git lists only '+alle.length+' files, private data cannot be looked for');
  alle.forEach(f=>{ const s=read(f), m=s.match(/[\w.+-]+@[\w-]+\.[a-z]{2,}|\/tmp\/claude[\w/-]*/i); T(!m,f+': contains „'+(m&&m[0])+'“, is that private?'); T(!/^\s*\{[^]{0,200}"format"\s*:\s*"deutsch-lernstand"/.test(s),f+': looks like the progress file of the learner'); });
  // Every page asks for the same version of a shared script, otherwise the phone keeps an old one
  const v={}; [...PAGES,...fs.readdirSync(ROOT+'games').filter(f=>f.endsWith('.js')).map(f=>'games/'+f)].forEach(f=>{ for(const m of read(f).matchAll(/(?:src|href)="([^"?]+\.(?:js|css))(?:\?(v=\d+))?"/g)){
    const name=m[1].split('/').pop(); ((v[name]=v[name]||{})[m[2]||'no version']=v[name][m[2]||'no version']||[]).push(f); } });
  for(const [name,x] of Object.entries(v)) T(Object.keys(x).length===1,name+' is asked for in different versions: '+Object.entries(x).map(([k,l])=>k+' ('+l.length+'×, '+l[0]+')').join(', '));
  // A shared file that differs from the published one needs a new version (no answer from git, for example in a shallow copy: nothing to compare)
  git('diff','--name-only','--diff-filter=M','origin/main','--','assets','games').split('\n').filter(f=>/^assets\/.*\.(js|css)$|^games\/.*\.js$/.test(f)).forEach(f=>{ const name=f.startsWith('games/')?'engine.js':f.split('/').pop(), now=Object.keys(v[name]||{})[0];
    if(now) T(!git('grep','-hF','-m1',name+(now==='no version'?'"':'?'+now+'"'),'origin/main','--','*.html'),f+': changed, but the published pages already ask for '+name+'?'+now+'. Raise it, otherwise the phone keeps the old file'); });
  // Practice packs
  const norm=s=>s.toLowerCase().replace(/[.!?,…]+$/,'').trim(), twice=l=>new Set(l).size!==l.length;
  for(const s of chosen){ const p=packs[s.t], nums=[], seen=new Set(); if(!T(p,s.t+': no pack')) continue;
    T(p.levels.map(l=>l.length).join()===s.c.join(),s.t+': has '+p.levels.map(l=>l.length)+' exercises, index.js says '+s.c);
    p.levels.flat().forEach(x=>{ const id=s.t+' '+x[0], no=m=>T(false,id+': '+m), all=JSON.stringify(x), gaps=(String(x[2]).match(/___/g)||[]).length, same=x[2]+JSON.stringify(x[3]);
      T(!nums.includes(x[0]),id+': number used twice'); nums.push(x[0]); if(seen.has(same)) no('same exercise twice'); seen.add(same);
      if((all.match(/„/g)||[]).length!==(all.match(/“/g)||[]).length) no('a quotation mark is missing');
      if(!'wl'.includes(x[1])&&all.includes('¦')) no('„¦“ is shown as a character here, only w and l split at it');
      if(!'wlsbfpt'.includes(x[1])) return no('unknown kind '+x[1]); if('wlsb'.includes(x[1])&&!x[4]) no('no explanation');
      if(x[1]==='w'){ if(x[3].length<3||twice(x[3].map(norm))) no('needs three different options'); if(gaps>1) no('more than one gap'); }
      if(x[1]==='l'&&[].concat(x[3]).length!==gaps) no(gaps+' gaps, '+[].concat(x[3]).length+' answers');
      if(x[1]==='s'){ const l=Object.values(x[3]).flat(); if(l.length>10||twice(l)||Object.keys(x[3]).length>3) no('at most 3 baskets and 10 different words'); }
      if(x[1]==='b'){ const cut=o=>o.replace(/[.!?]$/,'').split(' / '), k=cut(x[3]).sort().join(); if(!/[.!?]$/.test(x[3])) no('no mark at the end'); if(cut(x[3]).length<4||cut(x[3]).length>12) no('needs 4 to 12 parts'); if((x[5]||[]).some(o=>cut(o).sort().join()!==k)) no('the other right order has other words'); }
      if(x[1]==='f'){ const m=x[3].match(/\[[^\]]+\]/g)||[]; if(!m.length||m.some(y=>y.split('>').length!==3)) no('mistakes are written [wrong>right>why]'); }
      if(x[1]==='p'&&(twice(x[3].map(y=>y[0]))||twice(x[3].map(y=>y[1])))) no('two pairs share a side');
      if(x[1]==='t'){ const m=x[3].match(/\{[^}]+\}/g)||[]; if(m.length<4||m.some(y=>{ const o=y.slice(1,-1).split('|')[0].split('/'); return o.length!==3||twice(o); })) no('needs 4 or more gaps with three different options'); }
    }); }
};
