// The speaking game „Redezeit“: its cards (length, forbidden words, permanent ids) and one round without a microphone. Part of the check „cards“.
const {ROOT}=require('./lib');
const words=s=>s.split(/\s+/).filter(x=>/[\p{L}\d]/u.test(x)).length, stem=w=>{ w=w.replace(/^(der|die|das) /,'').toLowerCase(); return w.length>5?w.slice(0,-2):w; };
module.exports=async(t,T)=>{
  const {gruppen,regeln,karten}=require(ROOT+'games/data/reden.js'), ids=karten.map(k=>k.id);
  T(karten.length>=80&&regeln.length>=10,'reden: only '+karten.length+' cards and '+regeln.length+' rules'); T(new Set(ids).size===ids.length,'reden: a card number twice');
  gruppen.forEach(g=>[1,2,3].forEach(l=>T(g.karten.filter(k=>k.lv===l).length>=3,'reden '+g.id+': needs three cards at level '+l)));
  karten.forEach(k=>{ const is=(c,m)=>T(c,'reden '+k.id+': '+m), n=words(k.m), all=JSON.stringify({...k,g:0});
    is(k.z>=20&&k.z<=60&&n<=2*k.z&&n>=1.3*k.z,'the model answer has '+n+' words for '+k.z+' seconds'); is(k.h.length>=2&&k.h.length<=4,'needs 2–4 beginnings of sentences'); is(/\?/.test(k.o),'the point to listen for is a question');
    is(k.w?k.no.length===3:!!k.a,'no task'); is(!k.f===(k.lv<3)&&(!k.f||k.f.length===3),'exactly level 3 has a reaction'); is((all.match(/„/g)||[]).length===(all.match(/“/g)||[]).length,'a quotation mark is missing');
    if(k.w) [k.w,...k.no].forEach(w=>is(![k.m,...k.h].join(' ').toLowerCase().includes(stem(w)),'the model answer or the help uses „'+w+'“')); });
  const seite='games/reden.html', page={name:seite};
  await t.each([page],T,async p=>{
    const is=(c,m)=>T(c,seite+': '+m), get=k=>p.evaluate(k=>JSON.parse(localStorage['deutschgame:'+k]||'{}'),k), los=async()=>{ await p.waitForTimeout(330); await p.click('.sp .los'); await p.click('.sp button:text-is("Fertig")'); await p.click('.sp button:text-is("Musterantwort zeigen")'); is(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'too wide'); };
    await p.addInitScript(()=>{ Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia:()=>Promise.reject(Error('no microphone'))}}); }); await p.goto(t.url+seite); await p.waitForTimeout(330); await p.keyboard.press('Enter');
    for(let i=1;i<=3;i++){ await p.waitForTimeout(330); await p.keyboard.press(String(i)); await los(); await p.click('button:has-text("'+(i===1?'Nochmal üben':'Ging gut')+'")'); await p.click('#next'); }
    await los(); await p.click('#next'); is(await p.locator('.fazit li').count()>=4,'no summary after the round');
    const box=await get('reden'), due=await get('reden:due'), back=Object.keys(box).find(k=>box[k]===3), day=await p.evaluate(()=>[DG.day(),DG.day(3)]);
    is(Object.values(box).sort().join()==='3,5,5'&&due[back]===day[1],'„nochmal“ does not come back after three days: '+JSON.stringify([box,due]));
    is((await get('_days'))[day[0]]===3,'three talks do not count as three answers of the day'); is(await p.evaluate(()=>!Object.keys(localStorage).some(k=>/verlauf/.test(k))),'a verdict got into the record of right and wrong');
    // three days later: announced on the tile and on the start page, first card of its level
    await p.evaluate(([k,d])=>{ const x=JSON.parse(localStorage['deutschgame:reden:due']); x[k]=d; localStorage['deutschgame:reden:due']=JSON.stringify(x); },[back,day[0]]);
    await p.goto(t.url+'games/index.html'); is(/^1 fällig/.test(await p.innerText('a[href="reden.html"] .prog')),'the tile does not say „1 fällig“'); await p.goto(t.url+seite); is(/1 Karte kommt zurück/.test(await p.innerText('#go')),'the start page does not announce the card');
    await p.waitForTimeout(330); await p.click('#go'); is(/kommt zurück/.test(await p.locator('.karte').first().innerText()),'the card does not come first'); await p.waitForTimeout(330); await p.locator('.karte').first().click(); await p.waitForTimeout(330); await p.click('.sp .los'); await p.keyboard.press('Escape'); is(await p.locator('#go').count()===1,'Esc does not lead back'); });
  // „Eine Minute sprechen“ on the hub: one easy card, another one on request, back to the hub, gone for today
  await t.each([page],T,async p=>{
    const is=(c,m)=>T(c,seite+'#karte: '+m), warte=()=>p.waitForTimeout(330), auf='#stand a[href="games/reden.html#karte"]';
    await p.addInitScript(()=>{ Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia:()=>Promise.reject(Error('no microphone'))}}); localStorage['deutsch:lektion:the-four-cases']='{"v":1,"n":1,"zu":"2026-01-01 08:00","a":{"q":{"k":1}}}'; });
    await p.goto(t.url+'index.html'); await p.click(auf); await warte(); const eins=await p.innerText('.sp-auf'); is(/^\S+ .+ · \d+ Sekunden/.test(eins),'no card at once: '+eins.slice(0,60));
    await p.click('#tausch'); await warte(); is(await p.innerText('.sp-auf')!==eins,'„Andere Karte“ brings the same card');
    await p.click('.sp .los'); await p.click('.sp button:text-is("Fertig")'); await p.click('button:has-text("Ging gut")'); const id=await p.evaluate(()=>Object.keys(JSON.parse(localStorage['deutschgame:reden']))[0]); is((karten.find(k=>k.id===id)||{}).lv===1,'the first card is not an easy one: '+id);
    await p.click('#next'); await warte(); await p.click('#more'); await p.waitForSelector('#stand .fs-weg'); is(!await p.locator(auf).count(),'the hub still offers the minute of speaking'); });
};
