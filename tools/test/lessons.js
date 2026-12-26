// Plays every lesson: number and build of the questions, saved answers come back, the record fits, „Nur die Fehler noch einmal“, „Von vorn anfangen“, own sentences, report for the teacher.
const fs=require('fs'), os=require('os'), path=require('path'), {execFileSync}=require('child_process'), {ROOT,LESSONS,only}=require('./lib');
const MAX=20, own=()=>{ window.own=()=>[...document.querySelectorAll('.q-block')].filter(b=>!b.closest('#aufwaermen')); };
module.exports=async(t,T)=>{
  const record={};
  await t.each(only(LESSONS),T,async(p,f)=>{
    const slug=f.slice(13,-5), is=(c,m)=>T(c,f+': '+m); await p.addInitScript(own); await p.goto(t.url+f); await p.waitForTimeout(100);
    const keys=()=>p.evaluate(()=>Object.keys(localStorage).filter(k=>/lektion|verlauf/.test(k))); is(!(await keys()).length,'only opening the page already saves something');
    const Q=await p.evaluate(()=>window.own().map(b=>({q:b.querySelector('.q-prompt').textContent.trim(),typed:!!b.querySelector('form.gap'),part:b.parentElement.id,opts:[...b.querySelectorAll('.opts .opt')].map(o=>[o.textContent.trim(),!!(o.dataset.c||o.dataset.correct)])}))), n=Q.length;
    is(n&&n<=MAX,n+' questions, at most '+MAX); is(n===+await p.textContent('#tot'),'the counter does not say '+n); is(Q.some(q=>q.typed),'no question where you type'); is(new Set(Q.map(q=>q.q)).size===n,'the same question twice (answers are found again by their text)');
    Q.forEach((q,i)=>{ if(!q.typed) is(q.opts.filter(o=>o[1]).length===1&&new Set(q.opts.map(o=>o[0])).size===q.opts.length,'question '+(i+1)+' needs exactly one right option and no option twice: '+q.opts.map(o=>o[0]).join(' | ')); });
    // the right option must not give itself away: not the longest nearly every time, not nearly always in the same place
    const mc=Q.filter(q=>q.opts.length>2).map(q=>({r:q.opts.findIndex(o=>o[1]),len:q.opts.map(o=>o[0].length)})), free=mc.filter(q=>Math.max(...q.len)-Math.min(...q.len)>5), long=free.filter(q=>q.len.every((l,i)=>i===q.r||l<q.len[q.r]));
    is(free.length<5||long.length/free.length<=.7,'the right option is the longest in '+long.length+' of '+free.length+' questions'); [0,1,2].forEach(i=>{ const k=mc.filter(q=>q.r===i).length; is(mc.length<6||k/mc.length<=.7,'the right option is number '+(i+1)+' in '+k+' of '+mc.length+' questions'); });
    // right or wrong: no fixed rhythm (R F R F)
    for(const part of new Set(Q.map(q=>q.part))){ const rf=Q.filter(q=>q.part===part&&q.opts.length===2&&/Richtig/.test(q.opts[0][0])&&/Falsch/.test(q.opts[1][0])).map(q=>q.opts[0][1]?'R':'F').join(''); is(rf.length<4||!/^(F?(RF)+R?)$/.test(rf),'part '+part+': right and wrong take turns ('+rf+')'); }
    // answer: every third one wrong; the last one stays open at first
    const play=list=>p.evaluate(list=>list.map(i=>{ const b=window.own()[i], good=i%3!==1, form=b.querySelector('form.gap');
      if(form){ if(good){ form.querySelector('.dunno').click(); } else{ form.querySelector('input').value='quatsch'; form.requestSubmit(); } return false; }
      const o=[...b.querySelectorAll('.opts .opt')], r=o.find(x=>x.dataset.c||x.dataset.correct); (good?r:o.find(x=>x!==r)).click(); return b.querySelector('.fb').classList.contains('ok')===good&&good; }),list);
    const state=()=>p.evaluate(()=>window.own().map(b=>[b.querySelector('.fb').className,b.querySelector('.fb').textContent,[...b.querySelectorAll('.opt')].map(o=>o.className+o.disabled).join(),(b.querySelector('input')||{}).value||'']).concat([document.querySelector('#sc').textContent]));
    const saved=()=>p.evaluate(s=>JSON.parse(localStorage['deutsch:lektion:'+s]),slug);
    const right=(await play([...Array(n-1).keys()])).filter(Boolean).length; is(+await p.textContent('#sc')===right,'the score is not '+right);
    await p.click('#rueckblick button:text-is("teilweise")'); await p.fill('#rueckblick [data-t=satz]','Ich helfe <b>dem</b> Kind.'); await p.waitForTimeout(650);
    const before=JSON.stringify(await state()); await p.reload(); await p.waitForTimeout(100);
    is(JSON.stringify(await state())===before,'the answers do not come back after loading again'); is(await p.inputValue('#rueckblick [data-t=satz]')==='Ich helfe <b>dem</b> Kind.','the own sentences do not come back');
    await play([n-1]); await p.waitForTimeout(50); const s=await saved(); is(Object.keys(s.a).length===n&&s.n===n,'saved '+Object.keys(s.a).length+' of '+n+' answers');
    Object.assign(record,await p.evaluate(()=>({...localStorage})));
    // „Nur die Fehler noch einmal“: exactly the wrong ones are open again, the first result is kept, and a second try does not count as a first one
    const falsch=Object.values(s.a).filter(x=>!x.k).length, tage=()=>p.evaluate(s=>JSON.stringify(JSON.parse(localStorage['deutsch:verlauf:lektion:'+s]).d),slug), vorher=await tage();
    await p.click('#rueckblick button:text-is("Nur die Fehler noch einmal")'); await p.waitForLoadState('load'); await p.waitForTimeout(150);
    const offen=await p.evaluate(()=>window.own().filter(b=>!b.querySelector('.fb.show')).length), w=await saved();
    is(falsch>0&&offen===falsch&&w.wdh===falsch&&w.alt.length===1&&w.alt[0][2]===n-falsch&&Object.keys(w.a).length===n,'„Nur die Fehler noch einmal“ opens '+offen+' questions, '+falsch+' were wrong');
    await p.evaluate(()=>window.own().filter(b=>!b.querySelector('.fb.show')).forEach(b=>{ const f=b.querySelector('form.gap'); f?f.querySelector('.dunno').click():b.querySelector('.opt[data-c],.opt[data-correct]').click(); })); await p.waitForTimeout(50);
    is(await tage()===vorher&&!Object.values((await saved()).a).some(x=>x.w),'a second try at the mistakes counts as a first try, or a question stays marked as open');
    await p.reload(); await p.click('.mk-da button:text-is("Von vorn anfangen")'); await p.waitForTimeout(250); const z=await saved(); is(!Object.keys(z.a).length&&z.alt.length===2&&!z.wdh&&await p.textContent('#sc')==='0','„Von vorn anfangen“ does not start again'); is(z.um.satz,'„Von vorn anfangen“ loses the own sentences');
  });
  await require('./eigenes')(t,T);
  // The export of all these answers can be read by the report
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'deutsch-')), file=dir+'/stand.json';
  fs.writeFileSync(file,JSON.stringify({format:'deutsch-lernstand',version:1,gespeichert:new Date().toISOString(),daten:Object.fromEntries(Object.entries(record).map(([k,v])=>{ try{ return [k,JSON.parse(v)]; }catch(e){ return [k,v]; } }))}));
  try{ const out=execFileSync('node',[ROOT+'tools/progress-report.js',file],{encoding:'utf8'}); T(!/undefined|NaN/.test(out)&&/Ich helfe/.test(out),'tools/progress-report.js: „undefined“, or the own sentences are missing'); }
  catch(e){ T(false,'tools/progress-report.js fails: '+e.message.split('\n').slice(0,3).join(' ')); }
  fs.rmSync(dir,{recursive:true});
};
