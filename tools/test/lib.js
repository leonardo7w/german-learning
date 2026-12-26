// Shared by the checks: the files, a small server that behaves like GitHub Pages, one browser, work in parallel.
const fs=require('fs'), path=require('path'), http=require('http'), vm=require('vm'), os=require('os');
const ROOT=path.resolve(__dirname,'../..')+'/', BASE='/german-learning/';
const read=f=>fs.readFileSync(ROOT+f,'utf8'), html=d=>fs.readdirSync(ROOT+d).filter(f=>f.endsWith('.html')).sort().map(f=>(d?d+'/':'')+f);
const LESSONS=html('lessons').filter(f=>/\/\d{4}-/.test(f)), SHEETS=html('reference'), PAGES=[...html(''),...LESSONS,...SHEETS,...html('games')];
// --nur=<slug>,<slug> limits the checks to these lessons with their cheat sheets and practice packs
const NUR=(process.argv.find(a=>a.startsWith('--nur='))||'').slice(6).split(',').filter(Boolean);
const NRS=NUR.map(s=>{ const f=LESSONS.find(f=>f.slice(13,-5)===s); if(!f){ console.error('No lesson is called „'+s+'“.'); process.exit(2); } return f.slice(8,12); });
const TYPE={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.png':'image/png'};

// The practice packs and the order of the course, read without a browser
function course(){
  const DG={}, packs={}, ctx=vm.createContext({DG,TRAINING:(id,p)=>packs[id]=p});
  vm.runInContext(read('games/data/training/index.js'),ctx);
  const stops=DG.kurs.stops; stops.filter(s=>s.t).forEach(s=>vm.runInContext(read('games/data/training/'+s.t+'.js'),ctx));
  return {stops,packs};
}
async function start(browser){
  const server=http.createServer((q,r)=>{
    let u=decodeURIComponent(q.url.split(/[?#]/)[0]); u=u.startsWith(BASE)?u.slice(BASE.length):' '; if(u===''||u.endsWith('/')) u+='index.html';
    const f=path.resolve(ROOT,u), ok=f.startsWith(ROOT)&&fs.existsSync(f)&&fs.statSync(f).isFile();
    r.writeHead(ok?200:404,{'content-type':TYPE[path.extname(ok?f:'x.html')]||'application/octet-stream'}); r.end(fs.readFileSync(ok?f:ROOT+'404.html'));
  });
  await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
  const url='http://127.0.0.1:'+server.address().port+BASE, br=browser&&await require('playwright').chromium.launch();
  return {url,
    // each(list,fn): fn(page,item) with a fresh, empty profile per item, several at once; script errors on the page count as wrong
    async each(list,T,fn){
      const todo=[...list], one=async()=>{ for(let x;(x=todo.shift())!==undefined;){
        const name=String(x.name||x), c=await br.newContext({viewport:{width:360,height:740},reducedMotion:'reduce'}), p=await c.newPage(), errs=[]; p.setDefaultTimeout(5000);
        p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>m.type()==='error'&&errs.push(m.text())); p.on('dialog',d=>d.accept());
        try{ await fn(p,x); }catch(e){ T(false,name+': crashed, '+e.message.split('\n').slice(0,3).join(' ')); }
        T(!errs.length,name+': script error, '+errs.slice(0,2).join(' | ')); await c.close(); } };
      await Promise.all(Array.from({length:Math.max(3,Math.min(8,2*os.cpus().length))},one));
    },
    async stop(){ if(br) await br.close(); server.close(); }};
}
const only=l=>NUR.length?l.filter(f=>/^(lessons|reference)\//.test(f)&&NRS.includes(f.split('/')[1].slice(0,4))):l;
module.exports={ROOT,LESSONS,SHEETS,PAGES,NUR,only,read,course,start};
