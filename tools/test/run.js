// All checks with one command:  node tools/test/run.js            (about a minute)
// Only some of them:            node tools/test/run.js files weg pages lessons practice cards
// Only some lessons:            node tools/test/run.js --nur=passiv,relativsaetze   (lesson, cheat sheet and practice pack; the names after the number)
// Needs Playwright with Chromium (npm install --no-save playwright && npx playwright install chromium).
// Runs on every push, see .github/workflows/test.yml. Exit code 1 = something is wrong; every line says what and where.
const {start}=require('./lib');
const ALL=['files','weg','pages','lessons','practice','cards'];
(async()=>{
  const nur=process.argv.find(a=>a.startsWith('--nur='));
  const want=process.argv.slice(2).filter(a=>a!==nur), names=want.length?want:nur?['files','pages','lessons','practice']:ALL, unknown=names.filter(n=>!ALL.includes(n));
  if(unknown.length){ console.error('Unknown check: '+unknown.join(', ')+'. There are: '+ALL.join(', ')); process.exit(2); }
  const t=await start(names.some(n=>n!=='files'&&n!=='weg')); let bad=0;
  const part=async n=>{
    const t0=Date.now(), fails=[]; let ok=0;
    const T=(good,what)=>{ if(good) ok++; else fails.push(what); return good; };
    try{ await require('./'+n)(t,T); }catch(e){ fails.push('crashed: '+e.stack.split('\n').slice(0,4).join(' ')); }
    if(!ok) fails.push('nothing was checked');
    console.log((fails.length?'✗ ':'✓ ')+n.padEnd(9)+(ok+' ok, '+fails.length+' wrong').padEnd(24)+Math.round((Date.now()-t0)/1000)+' s');
    fails.slice(0,40).forEach(f=>console.log('    '+f)); if(fails.length>40) console.log('    … and '+(fails.length-40)+' more'); bad+=fails.length;
  };
  // The lessons take as long as all the other parts together, so they run next to them.
  await Promise.all([names.filter(n=>n!=='lessons'),names.filter(n=>n==='lessons')].map(async lane=>{ for(const n of lane) await part(n); }));
  await t.stop(); process.exit(bad?1:0);
})();
