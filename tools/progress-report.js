#!/usr/bin/env node
/* Turns the learner's export (deutsch-lernstand-….json or .txt) into a report for the teacher.
     node tools/progress-report.js <file> [--all] [--today YYYY-MM-DD]
   --all lists every recorded mistake, --today sets the day for "not touched" and "due" (default: the day of the export).
   Needs nothing but node. Names and the "wobbles" rule come from fortschritt.js and games/data/training/index.js, so that the report and the
   website say the same. The report quotes the learner: do not commit it (see NOTES.md, "Learner data"). */
'use strict';
const fs=require('fs'), path=require('path'), S=require('../fortschritt.js');
const arg=process.argv.slice(2), file=arg.find((a,i)=>!a.startsWith('--')&&arg[i-1]!=='--today'), ALL=arg.includes('--all');
if(!file){ console.error('Usage: node tools/progress-report.js <export file> [--all] [--today YYYY-MM-DD]'); process.exit(2); }
let p; try{ p=S.pruefe(fs.readFileSync(file,'utf8')); }catch(e){ console.error('Cannot read '+file+': '+e.message); process.exit(1); }

// ---- the course: order, names, practice ----
global.DG={}; require(path.join(__dirname,'../games/data/training/index.js'));
const plain=s=>s.replace(/&amp;/g,'&').replace(/<[^>]+>/g,'');
const kurs=DG.kurs.stops.map(s=>({slug:s.f.slice(5),nr:String(s.n).padStart(2,'0'),name:plain(s.lt),href:'lessons/'+s.f+'.html',t:s.t,ueb:(s.t?[['games/training.html?t='+s.t,plain(s.name)]]:[]).concat((s.t?[]:s.more||[]).map(([h,n])=>['games/'+h,plain(n)]))}));

const keys=Object.keys(p.werte), get=k=>{ try{ const v=JSON.parse(p.werte[k]); return v&&typeof v==='object'&&!Array.isArray(v)?v:null; }catch(e){ return null; } };
const today=(arg.includes('--today')?arg[arg.indexOf('--today')+1]:p.erstellt.slice(0,10))||S.tag(), num=d=>Date.UTC(+d.slice(0,4),d.slice(5,7)-1,+d.slice(8,10))/864e5, ago=d=>/^\d{4}-\d\d-\d\d/.test(d||'')?num(today)-num(d):null;
const out=[], P=(...l)=>out.push(...l), H=t=>P('','## '+t,''), pct=(r,n)=>n?Math.round(100*r/n)+' %':'–', days=n=>n===0?'today':n===1?'1 day ago':n+' days ago', since=d=>d&&ago(d)!=null?days(ago(d)):'?';
const table=(head,rows)=>{ const c=s=>String(s==null?'':s).replace(/\|/g,'/').replace(/\s+/g,' '); P('| '+head.join(' | ')+' |','| '+head.map(()=>'---').join(' | ')+' |',...rows.map(r=>'| '+r.map(c).join(' | ')+' |')); };
const quellen=keys.filter(k=>k.startsWith(S.VERLAUF)).map(k=>k.slice(S.VERLAUF.length)), hist=q=>get(S.VERLAUF+q)||{};
const totals=v=>{ const t=[0,0]; Object.values(v.d&&typeof v.d==='object'?v.d:{}).concat([v.vor]).forEach(x=>{ if(Array.isArray(x)){ t[0]+=+x[0]||0; t[1]+=+x[1]||0; } }); return {r:t[0],n:t[0]+t[1]}; };
const last=v=>{ const z=String(v.z||'').slice(-12); return z?z.split('1').length-1+'/'+z.length:'–'; };
const subs=(v,name=x=>x)=>Object.entries(v.u&&typeof v.u==='object'?v.u:{}).filter(([,x])=>Array.isArray(x)).sort().map(([k,x])=>name(k)+' '+(+x[0]||0)+'/'+((+x[0]||0)+(+x[1]||0))).join(', ');
const EN={'zu leicht':'too easy','zu schwer':'too hard','genau richtig':'just right','ja':'yes','teilweise':'partly','nein':'no','zu kurz':'too short','zu lang':'too long'}, en=x=>EN[x]||(x?String(x):'–');
const where=q=>{ const k=kurs.find(k=>q==='lektion:'+k.slug), t=kurs.find(k=>q==='uebung:'+k.t); return k?'Lesson '+k.nr+' '+k.name:t?'Practice '+t.name+' (to lesson '+t.nr+')':q==='aufwaermen'?'Warm-ups':S.SPIELE[q]?(q.startsWith('karten:')?'Cards: ':'Game: ')+S.SPIELE[q][0]:q; };

// ---- numbers ----
const sum=S.summe(get,keys), mistakes=S.fehler(get,keys), lessons=kurs.map(k=>({k,l:S.lektion(get,k.slug),v:hist('lektion:'+k.slug)})).filter(x=>x.l);
// result of a lesson: current run, else the last finished one; the drill (lesson 05) as a sum of its rounds
const result=l=>{ if(l.drill){ return l.alt.reduce((a,x)=>({r:a.r+x.r,n:a.n+x.g,all:a.all+x.g}),{r:0,n:0,all:0}); } const x=l.alt[l.alt.length-1]; return l.fertig||!x?{r:l.richtig,n:l.fertig,all:l.n}:{r:x.r,n:x.g,all:x.n}; };
const minutes=l=>{ const s=l.s||(l.alt.length&&!l.fertig?l.alt[l.alt.length-1].s:0); return s>=60?Math.round(s/60):0; };
const hints=S.empfehlung(get,kurs,today), weak=hints.alle;
const repeated=mistakes.filter(x=>x.n>=2&&x.g<2).sort((a,b)=>b.n-a.n||(a.wann<b.wann?1:-1));
// the same confusion across different questions: short answers only („aus“ instead of „von“)
const conf={}; mistakes.forEach(x=>x.gab.forEach(([,a,r])=>{ if(a&&r&&a.length<=22&&r.length<=22&&!/^(nicht |\(fehlt|Richtig$|Falsch$)/.test(a)){ const k=a+' → '+r, c=conf[k]=conf[k]||{n:0,q:new Set()}; c.n++; c.q.add(where(x.q)); } }));
const pairs=Object.entries(conf).filter(([,c])=>c.n>=3).sort((a,b)=>b[1].n-a[1].n).slice(0,12);
const ratings=quellen.filter(q=>q.startsWith('uebung:')).flatMap(q=>Object.entries(hist(q).um||{}).filter(([,u])=>Array.isArray(u)).map(([lv,u])=>({q,lv,u:u[0],zu:String(u[1]||''),r:(hist(q).u||{})[lv]||[0,0]})));

P('# Learner report','','Export from '+(p.erstellt||'(unknown date)')+', days counted from '+today+'.');
P('','- Answers (first tries): **'+sum.antworten+'**, right: '+pct(sum.richtig,sum.antworten)+', on '+sum.tage+(sum.tage===1?' day':' days')+', last one '+since(sum.zuletzt),'- Lessons: '+lessons.filter(x=>x.l.drill?x.l.alt.length:x.l.fertig&&x.l.fertig>=x.l.n||x.l.alt.some(a=>a.g>=a.n)).length+' finished, '+lessons.filter(x=>!x.l.drill&&x.l.fertig&&x.l.fertig<x.l.n).length+' in progress, of '+kurs.length,
  '- Recorded mistakes: '+mistakes.length+' questions, '+repeated.length+' of them missed twice or more and not yet fixed');

// ---- suggestions: each line names its rule ----
H('Suggestions');
const sug=[];
weak.forEach(x=>sug.push('**Recycle '+x.name+'**: '+x.r+'/'+x.n+' right in '+where(x.q)+', '+since(x.zu)+'.'));
lessons.forEach(({k,l})=>{ const e=result(l), u=l.um||{}, m=minutes(l), n='lesson '+k.nr+' '+k.name, res=e.n?' ('+e.r+'/'+e.n+')':'';
  if(u.schwer==='zu schwer') sug.push('**Easier or split: '+n+'**: rated too hard'+res+'.'); else if(u.schwer==='zu leicht') sug.push(e.n>=S.GENUG&&e.r/e.n>=.85?'**Harder: '+n+'**: rated too easy'+res+'.':'**Check '+n+'**: rated too easy, but the result does not fit'+res+'.');
  if(u.klar==='nein'||u.klar==='teilweise') sug.push('**Explain again: '+n+'**: explanations clear? '+en(u.klar)+(u.text?', see the note below':'')+'.');
  if(u.lang==='zu lang'||m>35) sug.push('**Shorten '+n+'**: '+(u.lang==='zu lang'?'rated too long':'')+(m?(u.lang==='zu lang'?', ':'')+'about '+m+' active minutes':'')+' (target 20–30).'); else if(u.lang==='zu kurz') sug.push('**More in '+n+'**: rated too short'+(m?', about '+m+' minutes':'')+'.'); });
ratings.filter(x=>x.u!=='genau richtig').forEach(x=>sug.push('**'+(x.u==='zu schwer'?'Easier':'Harder')+': '+where(x.q)+', level '+'★'.repeat(+x.lv||1)+'**: rated '+en(x.u)+' ('+x.r[0]+'/'+(x.r[0]+x.r[1])+' right).'));
hints.filter(x=>x.art==='offen').forEach(x=>sug.push('Lesson '+x.nr+' '+x.name+' was begun, '+x.n+' questions are still open.'));
P(...(sug.length?sug.map(s=>'- '+s):['Nothing stands out'+(sum.antworten<30?': too little data yet':'')+'.']));

if(lessons.length){ H('Lessons');
  table(['Lesson','Right','Parts','Earlier','Min.','Difficulty','Clear?','Length','Last'],lessons.map(({k,l,v})=>{ const e=result(l), u=l.um||{}; return [k.nr+' '+k.name,e.n?e.r+'/'+e.n+(e.n<e.all?' ('+(e.all-e.n)+' open)':''):'–',subs(v),l.drill?l.alt.length+' rounds: '+l.alt.slice(-6).map(x=>x.r+'/'+x.g).join(', '):(l.fertig?l.alt:l.alt.slice(0,-1)).map(x=>x.r+'/'+x.g).join(', ')||'–',minutes(l)||'–',en(u.schwer),en(u.klar),en(u.lang),since(l.zu||(l.alt.length?l.alt[l.alt.length-1].zu:''))]; }));
  const notes=lessons.filter(x=>x.l.um&&typeof x.l.um.text==='string'&&x.l.um.text); if(notes.length) P('','What was unclear, in the learner\'s words:','',...notes.map(({k,l})=>'- '+k.nr+' '+k.name+': „'+l.um.text.replace(/\s+/g,' ')+'“')); }

const practice=quellen.filter(q=>q.startsWith('uebung:')); const best=get('deutschgame:training:best')||{};
if(practice.length){ H('Practice stops'); table(['Topic','Right','Last 12','Levels','Best round','Rating','Last'],practice.map(q=>{ const v=hist(q), t=totals(v), id=q.slice(7); return [where(q).replace(/^Practice /,''),t.r+'/'+t.n+' ('+pct(t.r,t.n)+')',last(v),subs(v,k=>'★'.repeat(+k||1)),[0,1,2].map(i=>best[id+':'+i]!=null?'★'.repeat(i+1)+' '+(+best[id+':'+i]||0)+' %':'').filter(Boolean).join(', ')||'–',ratings.filter(x=>x.q===q).map(x=>'★'.repeat(+x.lv||1)+' '+en(x.u)).join(', ')||'–',since(v.zu)]; })); }

const other=quellen.filter(q=>!/^(lektion|uebung):/.test(q));
if(other.length){ H('Warm-ups, cards and games'); table(['Source','Right','Last 12','Detail','Last'],other.map(q=>{ const v=hist(q), t=totals(v); return [where(q),t.r+'/'+t.n+' ('+pct(t.r,t.n)+')',last(v),subs(v),since(v.zu)]; })); }
const decks=Object.keys(S.SPIELE).filter(q=>get('deutschgame:'+q.split(':')[1])&&q.startsWith('karten:')).map(q=>{ const id=q.split(':')[1], b=get('deutschgame:'+id), due=get('deutschgame:'+id+':due')||{}, c=Object.keys(b); return [S.SPIELE[q][0],c.length,c.filter(i=>b[i]>=4).length,c.filter(i=>b[i]===1).length,c.filter(i=>(due[i]||'')<=today).length]; }).filter(r=>r[1]);
if(decks.length){ P('','Card boxes (4 and 5 = mastered, 1 = last answer wrong):',''); table(['Deck','Seen','Mastered','Box 1','Due'],decks); }

const line=x=>'- '+x.t+'\n  given: '+x.gab.map(([d,a,r])=>(a?'**'+a+'**':'(no answer)')+(r!==x.r?' for '+r:'')+' '+S.datum(d)).join(', ')+' · right: **'+x.r+'**'+(x.n>x.gab.length?' · '+x.n+' times wrong':'')+(x.g?' · right '+x.g+'× since':'')+' `'+x.q.replace(/^(uebung|lektion):/,'')+(x.q.startsWith('uebung:')?'.'+x.id:'')+'`';
if(pairs.length){ H('The same confusion again and again'); P('Given → right, three times or more, over all lessons and games:','',...pairs.map(([k,c])=>'- **'+k+'** ×'+c.n+' ('+[...c.q].slice(0,3).join('; ')+(c.q.size>3?'; …':'')+')')); }
if(repeated.length){ H('Repeated mistakes'); P('Missed at least twice and not answered correctly twice since then.','',...repeated.slice(0,ALL?1e4:25).map(line)); if(!ALL&&repeated.length>25) P('','… and '+(repeated.length-25)+' more (`--all`).'); }
const single=mistakes.filter(x=>!repeated.includes(x)&&(ALL||x.g<2));
if(single.length){ H(ALL?'All other mistakes':'Other mistakes, newest first'); const by={}; single.forEach(x=>(by[x.q]=by[x.q]||[]).push(x)); Object.entries(by).sort((a,b)=>b[1].length-a[1].length).forEach(([q,l])=>{ P('**'+where(q)+'** ('+l.length+')',...l.slice(0,ALL?1e4:6).map(line)); if(!ALL&&l.length>6) P('- … '+(l.length-6)+' more'); P(''); }); }
const dropped=quellen.reduce((s,q)=>s+(+hist(q).weg||0),0); if(dropped) P('','('+dropped+' older mistakes were dropped by the size limit.)');

H('Activity');
const act={}; quellen.forEach(q=>Object.entries(hist(q).d||{}).forEach(([d,x])=>{ if(/^\d{4}-\d\d-\d\d$/.test(d)&&Array.isArray(x)){ act[d]=act[d]||[0,0,new Set()]; act[d][0]+=+x[0]||0; act[d][1]+=+x[1]||0; act[d][2].add(q); } }));
const ds=Object.keys(act).sort(); if(ds.length){ const weeks={}; ds.forEach(d=>{ const w=Math.floor((num(d)+3)/7); weeks[w]=weeks[w]||[0,0,0]; weeks[w][0]++; weeks[w][1]+=act[d][0]; weeks[w][2]+=act[d][0]+act[d][1]; });
  table(['Week from','Days','Answers','Right'],Object.keys(weeks).map(Number).sort((a,b)=>a-b).slice(-10).map(w=>[new Date((w*7-3)*864e5).toISOString().slice(0,10),weeks[w][0],weeks[w][2],pct(weeks[w][1],weeks[w][2])])); } else P('No dated answers.');
const old=quellen.filter(q=>ago(hist(q).zu)>=21).sort((a,b)=>hist(a).zu<hist(b).zu?-1:1); if(old.length) P('','Not touched for three weeks or more:','',...old.map(q=>'- '+where(q)+', '+since(hist(q).zu)));
const never=kurs.filter(k=>!lessons.some(x=>x.k===k)); if(lessons.length&&never.length) P('','Lessons not begun yet: '+never.map(k=>k.nr).join(', '));

// ---- for the workspace files ----
H('For the workspace files'); const log=lessons.map(x=>[x,result(x.l)]).filter(([,e])=>e.n>=S.GENUG&&e.n>=e.all);
if(log.length) P('Score log lines (check them, then copy to NOTES.md):','',...log.map(([{k,l,v},e])=>{ const u=l.um||{}, parts=Object.entries(v.u||{}).filter(([,x])=>Array.isArray(x)&&x[0]+x[1]>=3).sort((a,b)=>a[1][0]/(a[1][0]+a[1][1])-b[1][0]/(b[1][0]+b[1][1])); return '- `'+k.slug+'` ('+k.nr+'): **'+e.r+'/'+e.n+'**, '+(l.zu||(l.alt[l.alt.length-1]||{}).zu||'?').slice(0,10)+(parts.length&&parts[0][1][1]?', weakest part '+parts[0][0]+' ('+parts[0][1][0]+'/'+(parts[0][1][0]+parts[0][1][1])+')':'')+(u.schwer?', '+en(u.schwer):'')+'.'; }),'');
const solid=log.filter(([{k},e])=>{ const q=k.ueb.map(([h])=>S.quelleVon(h)).find(Boolean), x=q&&S.ergebnis(get,q); return e.r/e.n>=.85&&x&&x.r/x.n>=.8; });
P(solid.length?'Candidates for a learning record "understood" (lesson ≥ 85 % and practice ≥ 80 %): '+solid.map(([{k}])=>k.nr+' '+k.name).join(', ')+'.':'No topic has enough evidence yet for a learning record "understood" (needs lesson ≥ 85 % and practice ≥ 80 %).',
  'Repeated mistakes above are candidates for "misconception corrected", once the learner has explained the right answer.','Do not commit the export, this report or the learner\'s free-text notes without asking first.');
console.log(out.join('\n'));
