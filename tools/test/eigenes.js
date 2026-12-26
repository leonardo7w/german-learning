// The parts where the learner produces language: a spoken answer (sprechen.js), a conversation with branches (gespraech.js) and a longer text (schreib() in lektion.js);
// and the second round of the warm-up, which comes from the practice packs (warmup.js). Part of the check „lessons“.
const {LESSONS,only,read,course}=require('./lib');
module.exports=async(t,T)=>{
  const list=only(LESSONS).filter(f=>/\n\s*(sprich|schreib|gespraech)\('/.test(read(f)));
  // Every lesson lets the learner produce language, and a model answer can be said in the time of its task: one to two words per second
  only(LESSONS).forEach(f=>{ const s=read(f), calls=[...s.matchAll(/\nsprich\('([\w-]+)',\{([^]*?)\}\);/g)]; T(list.includes(f),f+': no speaking task, conversation or longer text');
    T(calls.length===(s.match(/\nsprich\(/g)||[]).length,f+': a sprich(…) call that the check cannot read (id in single quotes, the call ends with }); )');
    calls.forEach(([,id,o])=>{ const z=+(/zeit:(\d+)/.exec(o)||[0,45])[1], m=(/muster:'([^]*?)',\s*achte:/.exec(o)||/muster:'([^]*?)'\s*$/.exec(o)||[])[1]||'', w=m.replace(/<[^>]+>/g,' ').split(/\s+/).filter(x=>/[\p{L}\d]/u.test(x)).length;
      T(w>=z&&w<=2*z,f+', task „'+id+'“: the model answer has '+w+' words for '+z+' seconds (one to two words per second)'); }); });
  await t.each(list,T,async(p,f)=>{
    const is=(c,m)=>T(c,f+': '+m), slug=f.slice(13,-5), saved=()=>p.evaluate(s=>(JSON.parse(localStorage['deutsch:lektion:'+s]||'{}').um||{}),slug);
    await p.addInitScript(()=>{ Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia:()=>Promise.reject(Error('no microphone'))}}); }); await p.goto(t.url+f);
    const boxes=await p.$$('.sp'); for(const b of boxes){ await (await b.$('button.los')).click(); await (await b.$('button:text-is("Fertig")')).click(); await (await b.$('button:text-is("Musterantwort zeigen")')).click();
      is((await (await b.$('.sp-muster')).innerText()).trim().length>60,'the model answer is missing or very short'); await (await b.$('button:has-text("Nochmal üben")')).click(); }
    if(boxes.length){ const um=await saved(), je=um.sprichJe||{}, ids=await p.$$eval('.sp',l=>l.map(b=>b.id));   // one verdict per task, found again by the id of its box
      is(um.sprich==='nochmal'&&ids.every(i=>i&&Array.isArray(je[i])&&je[i][0]==='nochmal'&&je[i][1])&&new Set(ids).size===ids.length,'the verdict after speaking is not saved for every task (each box needs its own id and a heading)'); }
    for(const g of await p.$$('.gs')){
      const wrong=await g.evaluate(b=>{ const T=b.teile, seen=new Set(), out=[], go=k=>{ if(seen.has(k)) return; seen.add(k); if(!T[k]) return out.push('part „'+k+'“ does not exist'); const w=T[k][1]; if(!w) return;
        if(w.filter(x=>x[1]===2).length!==1) out.push('part „'+k+'“ needs exactly one line that fits best'); w.forEach(x=>{ if(x.length!==4||!x[0]||!x[2]) out.push('part „'+k+'“: a line without comment or next part'); go(x[3]); }); };
        go(b.anfang); Object.keys(T).filter(k=>!seen.has(k)).forEach(k=>out.push('part „'+k+'“ is never reached')); if(![...seen].some(k=>T[k]&&!T[k][1])) out.push('the conversation has no end'); return out; }); is(!wrong.length,'conversation: '+wrong.join('; '));
      is(await g.evaluate(b=>{ b.querySelector('.gs-los').click(); let k=b.anfang, i=0; while(b.teile[k][1]&&i++<40){ const x=b.teile[k][1].find(y=>y[1]===2), o=[...b.querySelectorAll('.gs-w .opt')].find(e=>{ const t=document.createElement('p'); t.innerHTML=x[0]; return e.textContent===t.textContent; }); o.click(); k=x[3]; } return !!b.querySelector('.gs-ende'); }),'the best lines do not lead to the end of the conversation'); }
    if(await p.$('.schreib')){ await p.fill('.schreib textarea','Sehr geehrte Frau Keller, hier ist mein Text.'); await p.waitForTimeout(700); is((await saved()).brief,'the longer text is not saved'); is(/^8 Wörter/.test(await p.innerText('.schreib .zaehl')),'the counter does not say 8 words');
      await p.reload(); is(/Keller/.test(await p.inputValue('.schreib textarea')),'the longer text does not come back'); await p.click('.schreib [data-m]'); is((await p.innerText('.schreib .muster')).trim().length>120,'the model text is missing or very short'); is(await p.$$eval('.schreib .check input',l=>l.length)>=3,'fewer than three points to check your own text'); }
  });
  /* The warm-up. Somebody who has practised before gets „Aus früheren Lektionen“ as second round: three choose exercises from those packs, never from the pack of the lesson itself;
     a mistake is due again in „Heute wiederholen“ (box 1). A new learner gets the two case rounds, and no pack is fetched. */
  const mit=only(LESSONS).filter(f=>/Aufwaermen\('detektiv','/.test(read(f))).slice(0,1), {stops}=course();
  await t.each(mit.flatMap(f=>[{name:f+' (warm-up, practised before)',f,alt:true},{name:f+' (warm-up, new learner)',f}]),T,async(p,{name,f,alt})=>{
    const is=(c,m)=>T(c,name+': '+m), eigen=(stops.find(s=>s.f===f.slice(8,-5))||{}).t||'x', geholt=[]; p.on('request',r=>{ if(/data\/training\//.test(r.url())) geholt.push(r.url().split('/').pop().split('.')[0]); });
    if(alt) await p.addInitScript(t=>{ if(!localStorage['deutschgame:training']) localStorage['deutschgame:training']=JSON.stringify({'faelle.1':5,'wechsel.1':5,'endung.1':1,[t+'.1']:5}); },eigen);
    await p.goto(t.url+f); const runde=()=>p.evaluate(()=>[...document.querySelectorAll('#aufwaermen .wu-round')].pop().dataset.f);
    for(let i=0;i<12&&await runde()==='detektiv';i++){ const o=p.locator('#aufwaermen .wu-opts button:not(:disabled)').first(); if(await o.count()) await o.click(); await p.locator('#aufwaermen .wu-go').first().click(); }
    if(!alt) return is(await runde()!=='frueher'&&await runde()!=='detektiv'&&!geholt.length,'a new learner should get the second case round and fetch no pack, got „'+await runde()+'“ and '+geholt);
    if(!is(await runde()==='frueher','the second round is „'+await runde()+'“, not „Aus früheren Lektionen“')) return; is(!geholt.includes(eigen),'the warm-up fetches the pack of the lesson itself');
    for(let i=0;i<3;i++){ await p.locator('#aufwaermen .wu-opts button'+(i?'[data-c]':':not([data-c])')).first().click(); is(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'too wide in the round from earlier lessons'); await p.locator('#aufwaermen .wu-go').first().click(); }
    const r=await p.evaluate(()=>{ const box=JSON.parse(localStorage['deutschgame:training']), due=JSON.parse(localStorage['deutschgame:training:due']||'{}'), d=new Date(), heute=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
      const miss=Object.keys(localStorage).filter(k=>k.startsWith('deutsch:verlauf:uebung:')).flatMap(k=>Object.keys(JSON.parse(localStorage[k]).m||{}).map(i=>k.slice(23)+'.'+i));
      return {miss,ok:miss.length===1&&box[miss[0]]===1&&due[miss[0]]===heute,n:Object.keys(localStorage).filter(k=>k.startsWith('deutsch:verlauf:uebung:')).reduce((n,k)=>n+JSON.parse(localStorage[k]).z.length,0),ende:!!document.querySelector('#aufwaermen .wu-end')}; });
    is(r.ok&&r.n===3&&r.ende,'after one mistake and two right answers: mistakes '+r.miss+', '+r.n+' answers in the records of the packs, warm-up finished: '+r.ende);
  });
};
