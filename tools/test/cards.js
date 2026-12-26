// Card games: every card in every direction has one right option and accepts its typed answers; a real round on a phone; the speaking game (reden.js).
const {read,PAGES}=require('./lib');
const draw=()=>{ const deck=Object.values(DG.decks)[0], bad=[], dirs=[...document.querySelectorAll('#dir option')].map(o=>o.value).filter(Boolean); let n=0;
  for(const it of deck.items) for(const dir of dirs.length?dirs:['']) for(let i=0;i<4;i++){ let x; try{ x=DG.ask(deck,it,{dir}); }catch(e){ bad.push(it.id+' '+dir+': '+e.message); break; } if(!x) break; n++;
    if(x.quiz){ const o=x.quiz.opts, t=o.map(y=>DG.plain(y.t).trim()); if(o.filter(y=>y.ok).length!==1||new Set(t).size!==t.length||t.some(y=>!y)) bad.push(it.id+' '+dir+': options '+t.join(' | ')); }
    if(/undefined|\bnull\b|NaN/.test([x.front,x.back,x.explain,x.say||'',x.why||''].join(' '))) bad.push(it.id+' '+dir+': „undefined“ in the text');
    if(x.type){ x.type.accept.forEach(a=>{ if(DG.judge(x.type,a)!=='ok') bad.push(it.id+' '+dir+': does not accept „'+a+'“'); }); if(DG.judge(x.type,'qqq')==='ok') bad.push(it.id+': accepts everything'); } }
  const ids=deck.items.map(i=>i.id), has=new Set(ids), lists={late:deck.late?deck.late.split('|'):[],near:(((DG.challenge||{}).near||{})[deck.id]||[]).flat()}; if(has.size!==ids.length) bad.push('a card id twice');
  for(const k in DG.answers||{}) lists[k]=Object.keys(DG.answers[k][deck.id]||{}); for(const k in lists) lists[k].forEach(i=>{ if(!has.has(i)) bad.push('„'+k+'“ names a card that does not exist: '+i); });
  return {n,bad:[...new Set(bad)]}; };
module.exports=async(t,T)=>{
  await require('./reden')(t,T);
  const games=PAGES.filter(f=>f.startsWith('games/')&&!/index|training/.test(f)), cards=games.filter(f=>/GAME\(DG\.decks\./.test(read(f)));
  T(cards.length>=11,'only '+cards.length+' card games found: '+cards); const list=read('games/index.html'); games.forEach(g=>T(list.includes('href="'+g.slice(6)+'"'),'games/index.html does not lead to '+g));
  await t.each(cards,T,async(p,f)=>{ await p.goto(t.url+f); await p.waitForSelector('[data-m=quiz]'); const r=await p.evaluate(draw); T(r.n>100,f+': only '+r.n+' draws'); r.bad.slice(0,10).forEach(m=>T(false,f+': '+m));
    await p.waitForTimeout(320); await p.click('[data-m=quiz]');
    for(let i=0;i<4;i++){ await p.waitForTimeout(330); await p.locator('#opts button').nth(i%2).click(); T(await p.locator('#fb.show').count()===1,f+': no answer after tapping'); T(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),f+': too wide in the round'); await p.waitForTimeout(330); await p.click('#next',{timeout:3000}).catch(()=>{}); }
    T(await p.evaluate(()=>Object.keys(localStorage).some(k=>/verlauf/.test(k))),f+': the round leaves no record');
    // a new card: wrong = box 1, right at first sight = box 3 (known words skip a step), never box 2
    const boxes=await p.evaluate(()=>Object.keys(localStorage).filter(k=>/^deutschgame:[a-z]+$/.test(k)&&k!=='deutschgame:training').flatMap(k=>Object.values(JSON.parse(localStorage[k])))); T(boxes.length>0&&boxes.every(b=>b===1||b===3),f+': new cards are in the boxes '+boxes+', expected 1 or 3'); });
};
