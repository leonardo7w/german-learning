// Without a browser: numbers, script versions, order of the course, build of every practice exercise.
const fs=require('fs'), {ROOT,LESSONS,SHEETS,PAGES,read,course}=require('./lib');
module.exports=async(t,T)=>{
  // Number on the page = number in the file name = position in the course
  LESSONS.forEach((f,i)=>{ const n=f.slice(8,12), s=read(f); T(+n===i+1,f+': the numbers of the lessons have a gap or a double');
    T(new RegExp('class="eyebrow">\\s*Lektion '+n.slice(2)+'\\b').test(s),f+': the line above the title does not say „Lektion '+n.slice(2)+'“');
    const foot=(s.match(/Lektion (\d{4}) ·/)||[])[1]; T(!foot||foot===n,f+': the last line says Lektion '+foot); });
  // Shared code lives in assets/, a lesson holds only its own content
  LESSONS.forEach(f=>{ const s=read(f); ['lektion.css','lektion.js','merken.js'].forEach(x=>T(s.includes('"../assets/'+x+'?v='),f+': does not load assets/'+x));
    const own=['function makeMC','function makeGap','function steps','function tally','const mark=','const mc=','const wr=','const rf='].filter(x=>s.includes(x)); T(!own.length,f+': has its own copy of '+own.join(', ')+' (assets/lektion.js)'); });
  SHEETS.forEach(f=>{ const n=f.slice(12,14), m=read(f).match(/Referenz 00(\d\d) \(zu Lektion (\d\d)\)/); T(m&&m[1]===n&&m[2]===n,f+': label is „'+(m&&m[0])+'“'); });
  // Every page asks for the same version of a shared script, otherwise the phone keeps an old one
  const v={}; [...PAGES,...fs.readdirSync(ROOT+'games').filter(f=>f.endsWith('.js')).map(f=>'games/'+f)].forEach(f=>{ for(const m of read(f).matchAll(/(?:src|href)="([^"?]+\.(?:js|css))(?:\?(v=\d+))?"/g)){
    const name=m[1].split('/').pop(); ((v[name]=v[name]||{})[m[2]||'no version']=v[name][m[2]||'no version']||[]).push(f); } });
  for(const [name,x] of Object.entries(v)) T(Object.keys(x).length===1,name+' is asked for in different versions: '+Object.entries(x).map(([k,l])=>k+' ('+l.length+'×, '+l[0]+')').join(', '));
  // Course list, hub and files name the same lessons
  const {stops,packs}=course(), hub=read('index.html');
  T(stops.filter(s=>s.f).length===LESSONS.length,'games/data/training/index.js has '+stops.filter(s=>s.f).length+' lessons, the folder '+LESSONS.length);
  stops.filter(s=>s.f).forEach(s=>{ T(+s.f.slice(0,4)===s.n&&fs.existsSync(ROOT+'lessons/'+s.f+'.html'),'index.js, lesson '+s.n+': „'+s.f+'“ is not its file'); });
  const inHub=(re,list,what)=>{ const l=[...new Set([...hub.matchAll(re)].map(m=>m[1]))]; T(l.join()===list.join(),'hub: '+what+' missing or in another order: '+(list.filter(x=>!l.includes(x)).concat(l.filter(x=>!list.includes(x))).join(', ')||'order')); };
  inHub(/href="(lessons\/\d{4}-[^"]+)"/g,LESSONS,'lessons'); inHub(/href="(reference\/\d{4}-[^"]+)"/g,SHEETS,'cheat sheets');
  // Practice packs
  const norm=s=>s.toLowerCase().replace(/[.!?,…]+$/,'').trim(), twice=l=>new Set(l).size!==l.length;
  for(const s of stops.filter(s=>s.t)){ const p=packs[s.t], nums=[], seen=new Set(); if(!T(p,s.t+': no pack')) continue;
    T(p.levels.map(l=>l.length).join()===s.c.join(),s.t+': has '+p.levels.map(l=>l.length)+' exercises, index.js says '+s.c);
    p.levels.flat().forEach(x=>{ const id=s.t+' '+x[0], no=m=>T(false,id+': '+m), all=JSON.stringify(x), gaps=(String(x[2]).match(/___/g)||[]).length, same=x[2]+JSON.stringify(x[3]);
      T(!nums.includes(x[0]),id+': number used twice'); nums.push(x[0]); if(seen.has(same)) no('same exercise twice'); seen.add(same);
      if((all.match(/„/g)||[]).length!==(all.match(/“/g)||[]).length) no('a quotation mark is missing');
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
