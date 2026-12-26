// The parts where the learner produces language: a spoken answer (sprechen.js), a conversation with branches (gespraech.js) and a longer text (schreib() in lektion.js). Part of the check „lessons“.
const {LESSONS,only,read}=require('./lib');
module.exports=async(t,T)=>{
  const list=only(LESSONS).filter(f=>/\n\s*(sprich|schreib|gespraech)\(/.test(read(f)));
  await t.each(list,T,async(p,f)=>{
    const is=(c,m)=>T(c,f+': '+m), slug=f.slice(13,-5), saved=()=>p.evaluate(s=>(JSON.parse(localStorage['deutsch:lektion:'+s]||'{}').um||{}),slug);
    await p.addInitScript(()=>{ Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia:()=>Promise.reject(Error('no microphone'))}}); }); await p.goto(t.url+f);
    const boxes=await p.$$('.sp'); for(const b of boxes){ await (await b.$('button.los')).click(); await (await b.$('button:text-is("Fertig")')).click(); await (await b.$('button:text-is("Musterantwort zeigen")')).click();
      is((await (await b.$('.sp-muster')).innerText()).trim().length>60,'the model answer is missing or very short'); await (await b.$('button:has-text("Nochmal üben")')).click(); }
    if(boxes.length) is((await saved()).sprich==='nochmal','the verdict after speaking is not saved');
    for(const g of await p.$$('.gs')){
      const wrong=await g.evaluate(b=>{ const T=b.teile, seen=new Set(), out=[], go=k=>{ if(seen.has(k)) return; seen.add(k); if(!T[k]) return out.push('part „'+k+'“ does not exist'); const w=T[k][1]; if(!w) return;
        if(w.filter(x=>x[1]===2).length!==1) out.push('part „'+k+'“ needs exactly one line that fits best'); w.forEach(x=>{ if(x.length!==4||!x[0]||!x[2]) out.push('part „'+k+'“: a line without comment or next part'); go(x[3]); }); };
        go(b.anfang); Object.keys(T).filter(k=>!seen.has(k)).forEach(k=>out.push('part „'+k+'“ is never reached')); if(![...seen].some(k=>T[k]&&!T[k][1])) out.push('the conversation has no end'); return out; }); is(!wrong.length,'conversation: '+wrong.join('; '));
      is(await g.evaluate(b=>{ b.querySelector('.gs-los').click(); let k=b.anfang, i=0; while(b.teile[k][1]&&i++<40){ const x=b.teile[k][1].find(y=>y[1]===2), o=[...b.querySelectorAll('.gs-w .opt')].find(e=>{ const t=document.createElement('p'); t.innerHTML=x[0]; return e.textContent===t.textContent; }); o.click(); k=x[3]; } return !!b.querySelector('.gs-ende'); }),'the best lines do not lead to the end of the conversation'); }
    if(await p.$('.schreib')){ await p.fill('.schreib textarea','Sehr geehrte Frau Keller, hier ist mein Text.'); await p.waitForTimeout(700); is((await saved()).brief,'the longer text is not saved'); is(/^8 Wörter/.test(await p.innerText('.schreib .zaehl')),'the counter does not say 8 words');
      await p.reload(); is(/Keller/.test(await p.inputValue('.schreib textarea')),'the longer text does not come back'); await p.click('.schreib [data-m]'); is((await p.innerText('.schreib .muster')).trim().length>120,'the model text is missing or very short'); is(await p.$$eval('.schreib .check input',l=>l.length)>=3,'fewer than three points to check your own text'); }
  });
};
