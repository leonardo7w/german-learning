#!/usr/bin/env node
/* Turns the learner's export (deutsch-lernstand-….json or .txt) into a report for the teacher.
     node tools/progress-report.js <file> [--all] [--today YYYY-MM-DD]
   --all lists every recorded mistake, --today sets the day for "not touched" and "due" (default: the day of the export).
   Needs nothing but node. Names and the "wobbles" rule come from fortschritt.js and games/data/training/index.js, so that the report and the
   website say the same. The report quotes the learner: do not commit it (see docs/learner-data.md). */
'use strict';
const fs=require('fs'), path=require('path'), S=require('../assets/fortschritt.js');
const arg=process.argv.slice(2), file=arg.find((a,i)=>!a.startsWith('--')&&arg[i-1]!=='--today'), ALL=arg.includes('--all');
if(!file){ console.error('Usage: node tools/progress-report.js <export file> [--all] [--today YYYY-MM-DD]'); process.exit(2); }
let p; try{ p=S.pruefe(fs.readFileSync(file,'utf8')); }catch(e){ console.error('Cannot read '+file+': '+e.message); process.exit(1); }

// ---- the course: order, names, practice ----
global.DG={}; require(path.join(__dirname,'../games/data/training/index.js'));
const plain=s=>s.replace(/&amp;/g,'&').replace(/<[^>]+>/g,'');
const kurs=S.kursAus(DG.kurs);   // the same list as the hub uses: {slug,nr,z part,t practice topic,name,href,ueb}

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
// result of a lesson: current run, else the last finished one
const result=l=>{ const x=l.alt[l.alt.length-1]; return l.fertig||!x?{r:l.richtig,n:l.fertig,all:l.n}:{r:x.r,n:x.g,all:x.n}; };
const minutes=l=>{ const s=l.s||(l.alt.length&&!l.fertig?l.alt[l.alt.length-1].s:0); return s>=60?Math.round(s/60):0; };
const hints=S.empfehlung(get,kurs,today), weak=hints.alle;
const repeated=mistakes.filter(x=>x.n>=2&&x.g<2).sort((a,b)=>b.n-a.n||(a.wann<b.wann?1:-1));
// the same confusion across different questions: short answers only („aus“ instead of „von“)
const conf={}; mistakes.forEach(x=>x.gab.forEach(([,a,r])=>{ if(a&&r&&a.length<=22&&r.length<=22&&!/^(nicht |\(fehlt|Richtig$|Falsch$)/.test(a)){ const k=a+' → '+r, c=conf[k]=conf[k]||{n:0,q:new Set()}; c.n++; c.q.add(where(x.q)); } }));
const pairs=Object.entries(conf).filter(([,c])=>c.n>=3).sort((a,b)=>b[1].n-a[1].n).slice(0,12);
const ratings=quellen.filter(q=>q.startsWith('uebung:')).flatMap(q=>Object.entries(hist(q).um||{}).filter(([,u])=>Array.isArray(u)).map(([lv,u])=>({q,lv,u:u[0],zu:String(u[1]||''),r:(hist(q).u||{})[lv]||[0,0]})));

P('# Learner report','','Export from '+(p.erstellt||'(unknown date)')+', days counted from '+today+'.');
P('','- Answers (first tries): **'+sum.antworten+'**, right: '+pct(sum.richtig,sum.antworten)+', on '+sum.tage+(sum.tage===1?' day':' days')+', last one '+since(sum.zuletzt),'- Lessons: '+lessons.filter(x=>x.l.fertig&&x.l.fertig>=x.l.n||x.l.alt.some(a=>a.g>=a.n)).length+' finished, '+lessons.filter(x=>x.l.fertig&&x.l.fertig<x.l.n).length+' in progress, of '+kurs.length,
  '- Recorded mistakes: '+mistakes.length+' questions, '+repeated.length+' of them missed twice or more and not yet fixed');

/* ---- plan the next session: where the learner stands, how fast it goes, tapped against typed, last speaking and writing ----
   The first lines repeat what the hub shows (empfehlung() in fortschritt.js), so that teacher and learner talk about the same next step. */
const best=get('deutschgame:training:best')||{}, star=k=>(+best[k]||0)>=75, raw=k=>get('deutsch:lektion:'+k.slug)||{}, known=x=>x.l.fertig>0||x.l.alt.length>0, isDay=d=>/^\d{4}-\d\d-\d\d/.test(d||'');
const finished=l=>[...l.alt.filter(a=>a.n&&a.g>=a.n).map(a=>a.zu),...(l.fertig&&l.fertig>=l.n?[l.zu]:[])].filter(isDay).sort()[0]||'';   // the day a lesson was finished first
{ H('Plan the next session');
  const first=hints.find(e=>e.weg), st=hints.stand||{}, ART={start:'start with lesson',offen:'finish lesson',ueben:'the practice for lesson',stopp:'the checkpoint (Zwischenstopp)',weiter:'lesson',wackelt:'weak, practise again:'};
  P('- **First button on the hub:** '+(first?(ART[first.art]||first.art)+' '+[first.nr,plain(String(first.name||''))].filter(Boolean).join(' ')+(first.art==='offen'?' ('+first.n+' questions open)':'')+(first.ab?' (from the second way, for a change)':'')+'.':'none, every lesson is known.'));
  [['erster','Main way (grammar, vocabulary, style)'],['zweiter','Second way (speaking, reading, writing)']].forEach(([w,name])=>{ const x=st[w]; if(x&&x.n) P('- '+name+': '+x.da+' of '+x.n+' lessons known'+(x.next?', next '+x.next.nr+' '+x.next.name:', finished')+'.'); });
  // pace: lessons finished for the first time and active minutes in lessons, in the last four weeks of seven days, the newest last
  const wk=d=>Math.floor((num(today)-num(d))/7), fin=[0,0,0,0], min=[0,0,0,0];
  lessons.forEach(({l})=>{ const d=finished(l); if(d&&wk(d)>=0&&wk(d)<4) fin[3-wk(d)]++; [...l.alt.map(a=>[a.zu,a.s]),[l.zu,l.s]].forEach(([z,sec])=>{ if(isDay(z)&&wk(z)>=0&&wk(z)<4) min[3-wk(z)]+=(+sec||0)/60; }); });
  if(lessons.length) P('- Pace, last four weeks (oldest first): '+fin.join(', ')+' lessons finished; '+min.map(m=>Math.round(m)).join(', ')+' active minutes in lessons.');
  // recognised against produced: practice level ★ and quiz cards are tapped; levels ★★, ★★★ and typed cards are written or built
  const tap=[0,0], typ=[0,0], add=(o,x)=>{ if(Array.isArray(x)){ o[0]+=+x[0]||0; o[1]+=(+x[0]||0)+(+x[1]||0); } };
  quellen.forEach(q=>{ const u=hist(q).u||{}; if(q.startsWith('uebung:')){ add(tap,u[1]); add(typ,u[2]); add(typ,u[3]); } else if(q.startsWith('karten:')){ add(tap,u.quiz); add(typ,u.type); } });
  if(tap[1]+typ[1]) P('- Recognised against produced (practice and cards): tapped '+pct(tap[0],tap[1])+' of '+tap[1]+', typed or built '+pct(typ[0],typ[1])+' of '+typ[1]+'.'+(tap[1]>=20&&typ[1]<tap[1]/4?' Little typed work: suggest the levels ★★ and ★★★.':'')+(typ[1]>=20&&tap[1]>=20&&tap[0]/tap[1]-typ[0]/typ[1]>=.2?' Knows it when seen, not yet when writing.':''));
  // speaking and own texts: when last
  const rz=get('deutschgame:reden:zeit')||{}, spoke=[...lessons.map(x=>String((x.l.um||{}).sprichZu||'')),String(rz.t||'')].filter(isDay).sort().pop();
  const wrote=lessons.flatMap(x=>[String((x.l.um||{}).satzZu||''),String((x.l.um||{}).briefZu||'')]).filter(isDay).sort().pop();
  if(lessons.length) P('- Last speaking task or Redezeit: '+(spoke?since(spoke):'not yet (or before the day was recorded)')+'. Last own sentences or text: '+(wrote?since(wrote):'not yet')+'.');
  const packs=kurs.filter(k=>k.t), got=i=>packs.filter(k=>star(k.t+':'+i)).length, begun=packs.filter(k=>[0,1,2].some(i=>best[k.t+':'+i]!=null)).length;
  if(begun) P('- Practice packs begun: '+begun+', with stars ★ '+got(0)+', ★★ '+got(1)+', ★★★ '+got(2)+'. Checkpoints passed: '+DG.kurs.teile.filter(([z])=>star('z'+z)).length+' of '+DG.kurs.teile.length+'.'); }

// ---- suggestions: each line names its rule ----
H('Suggestions');
const sug=[];
weak.forEach(x=>sug.push('**Recycle '+x.name+'**: '+x.r+'/'+x.n+' right in '+where(x.q)+', '+since(x.zu)+'.'));
lessons.forEach(({k,l})=>{ const e=result(l), u=l.um||{}, m=minutes(l), n='lesson '+k.nr+' '+k.name, res=e.n?' ('+e.r+'/'+e.n+')':'';
  if(u.schwer==='zu schwer') sug.push('**Easier or split: '+n+'**: rated too hard'+res+'.'); else if(u.schwer==='zu leicht') sug.push(e.n>=S.GENUG&&e.r/e.n>=.85?'**Harder: '+n+'**: rated too easy'+res+'.':'**Check '+n+'**: rated too easy, but the result does not fit'+res+'.');
  if(u.klar==='nein'||u.klar==='teilweise') sug.push('**Explain again: '+n+'**: explanations clear? '+en(u.klar)+(u.text?', see the note below':'')+'.');
  if(u.lang==='zu lang'||m>35) sug.push('**Shorten '+n+'**: '+(u.lang==='zu lang'?'rated too long':'')+(m?(u.lang==='zu lang'?', ':'')+'about '+m+' active minutes':'')+' (target 20–30).'); else if(u.lang==='zu kurz') sug.push('**More in '+n+'**: rated too short'+(m?', about '+m+' minutes':'')+'.'); });
ratings.filter(x=>x.u!=='genau richtig').forEach(x=>sug.push('**'+(x.u==='zu schwer'?'Easier':'Harder')+': '+where(x.q)+', level '+'★'.repeat(+x.lv||1)+'**: rated '+en(x.u)+' ('+x.r[0]+'/'+(x.r[0]+x.r[1])+' right).'));
(hints.offen||[]).forEach(x=>sug.push('Lesson '+x.nr+' '+x.name+' was begun, '+x.n+' questions are still open.'));
P(...(sug.length?sug.map(s=>'- '+s):['Nothing stands out'+(sum.antworten<30?': too little data yet':'')+'.']));

if(lessons.length){ H('Lessons');
  table(['Lesson','Right','Parts','Earlier','Min.','Difficulty','Clear?','Length','Last'],lessons.map(({k,l,v})=>{ const e=result(l), u=l.um||{}; const w=+raw(k).wdh||0; return [k.nr+' '+k.name,e.n?e.r+'/'+e.n+(e.n<e.all?' ('+(e.all-e.n)+' open)':'')+(w&&l.fertig?', after a second try at '+w:''):'–',subs(v),(l.fertig?l.alt:l.alt.slice(0,-1)).map(x=>x.r+'/'+x.g).join(', ')||'–',minutes(l)||'–',en(u.schwer),en(u.klar),en(u.lang),since(l.zu||(l.alt.length?l.alt[l.alt.length-1].zu:''))]; }));
  const notes=lessons.filter(x=>x.l.um&&typeof x.l.um.text==='string'&&x.l.um.text); if(notes.length) P('','What was unclear, in the learner\'s words:','',...notes.map(({k,l})=>'- '+k.nr+' '+k.name+': „'+l.um.text.replace(/\s+/g,' ')+'“'));
  const own=lessons.filter(x=>x.l.um&&typeof x.l.um.satz==='string'&&x.l.um.satz).sort((a,b)=>String(b.l.um.satzZu||'').localeCompare(String(a.l.um.satzZu||'')));
  if(own.length) P('','Own sentences to correct with the learner, newest first (skip those written before the last session):','',...own.map(({k,l})=>'- '+String(l.um.satzZu||'?').slice(0,10)+', '+k.nr+' '+k.name+': „'+l.um.satz.replace(/\s+/g,' ')+'“'));
  const long=lessons.filter(x=>x.l.um&&typeof x.l.um.brief==='string'&&x.l.um.brief).sort((a,b)=>String(b.l.um.briefZu||'').localeCompare(String(a.l.um.briefZu||'')));
  if(long.length) P('','Longer texts to correct with the learner, newest first:','',...long.map(({k,l})=>'- '+String(l.um.briefZu||'?').slice(0,10)+', '+k.nr+' '+k.name+':\n\n  > '+l.um.brief.trim().replace(/\n/g,'\n  > ')+'\n'));
  // speaking: one verdict per task (sprichJe: {box id: [verdict, title]}); older exports have one per lesson (sprich)
  const verdict=v=>v==='gut'?'went well':'wants to repeat', tasks=u=>u.sprichJe&&typeof u.sprichJe==='object'?Object.values(u.sprichJe).filter(Array.isArray):[];
  const spoken=lessons.filter(x=>x.l.um&&x.l.um.sprich); if(spoken.length) P('','Speaking tasks, own verdict (a talk about a task marked „wants to repeat“ is a good start of a session):','',...spoken.map(({k,l})=>'- '+k.nr+' '+k.name+': '+(tasks(l.um).length?tasks(l.um).map(([v,t])=>'„'+String(t||'task')+'“ '+verdict(v)).join('; '):verdict(l.um.sprich))+(l.um.sprichZu?', '+since(String(l.um.sprichZu)):''))); }

const practice=quellen.filter(q=>q.startsWith('uebung:'));
if(practice.length){ H('Practice stops'); table(['Topic','Right','Last 12','Levels','Best round','Rating','Last'],practice.map(q=>{ const v=hist(q), t=totals(v), id=q.slice(7); return [where(q).replace(/^Practice /,''),t.r+'/'+t.n+' ('+pct(t.r,t.n)+')',last(v),subs(v,k=>'★'.repeat(+k||1)),[0,1,2].map(i=>best[id+':'+i]!=null?'★'.repeat(i+1)+' '+(+best[id+':'+i]||0)+' %':'').filter(Boolean).join(', ')||'–',ratings.filter(x=>x.q===q).map(x=>'★'.repeat(+x.lv||1)+' '+en(x.u)).join(', ')||'–',since(v.zu)]; })); }

{ // what waits in „Heute wiederholen“ (rule: games/training.js, counted by STAND.wiederholen)
  const w=S.wiederholen(get,null,today), box=get('deutschgame:training')||{}, due=get('deutschgame:training:due')||{}, seen=Object.keys(box).length;
  if(seen){ const old=w.faellig.map(i=>String(due[i]||'')).filter(Boolean).sort()[0];
    P('','Repetition: '+seen+' exercises seen, '+Object.values(box).filter(b=>+b>=5).length+' done (box 5). Due today: **'+w.faellig.length+'**'+(old?' (the oldest since '+old+')':'')+
      ', refreshers ready (done, not seen for three weeks): '+w.alt.length+'.'+(w.faellig.length>36?' More than three portions wait: the learner does not keep up, suggest „Heute wiederholen“ before new lessons.':'')); } }

const other=quellen.filter(q=>!/^(lektion|uebung):/.test(q));
if(other.length){ H('Warm-ups, cards and games'); table(['Source','Right','Last 12','Detail','Last'],other.map(q=>{ const v=hist(q), t=totals(v); return [where(q),t.r+'/'+t.n+' ('+pct(t.r,t.n)+')',last(v),subs(v),since(v.zu)]; })); }
const decks=Object.keys(S.SPIELE).filter(q=>get('deutschgame:'+q.split(':')[1])&&q.startsWith('karten:')).map(q=>{ const id=q.split(':')[1], b=get('deutschgame:'+id), due=get('deutschgame:'+id+':due')||{}, c=Object.keys(b); return [S.SPIELE[q][0],c.length,c.filter(i=>b[i]>=4).length,c.filter(i=>b[i]===1).length,c.filter(i=>(due[i]||'')<=today).length]; }).filter(r=>r[1]);
if(decks.length){ P('','Card boxes (4 and 5 = mastered, 1 = last answer wrong):',''); table(['Deck','Seen','Mastered','Box 1','Due'],decks); }
{ const b=get('deutschgame:reden')||{}, z=get('deutschgame:reden:zeit')||{}, c=Object.keys(b); if(c.length||+z.n) P('','Speaking game „Redezeit“ (own verdict, nobody grades): '+(+z.n||0)+' talks, '+Math.round((+z.s||0)/60)+' minutes; went well: '+c.filter(i=>b[i]>=5).length+', to repeat: '+(c.filter(i=>b[i]<5).join(', ')||'none')+' (ids in games/data/reden.js).'); }

/* ---- which case was taken for which ----
   Only what the form says. FORM = forms with one possible case. OFFEN = forms that fit two cases (den: accusative singular or dative plural; der, die, das, ihr …):
   pairs with one of them are listed as they are, without a guess. An answer counts when its first word, or the word after a preposition, is such a form, or when it names a case. */
const FORM={ich:'N',du:'N',er:'N',wir:'N',wer:'N', mich:'A',dich:'A',ihn:'A',wen:'A',einen:'A',jeden:'A',ins:'A',ans:'A',aufs:'A',fürs:'A',durchs:'A',ums:'A',
  mir:'D',dir:'D',ihm:'D',ihnen:'D',wem:'D',dem:'D',einem:'D',diesem:'D',jedem:'D',welchem:'D',meinem:'D',deinem:'D',seinem:'D',ihrem:'D',unserem:'D',eurem:'D',keinem:'D',im:'D',am:'D',vom:'D',beim:'D',zum:'D',zur:'D',
  des:'G',eines:'G',wessen:'G',meines:'G',deines:'G',seines:'G',ihres:'G',unseres:'G',keines:'G'};
const OFFEN=new Set('der die das den ein eine einer dieser diese dieses diesen jeder jede jedes welcher welche welches welchen mein meine meinen meiner dein deine deinen deiner sein seine seinen seiner ihr ihre ihren ihrer unser unsere unseren unserer euer eure euren eurer kein keine keinen keiner alle allen aller sie es uns euch'.split(' '));
const PRAEP=new Set('aus bei mit nach seit von zu gegenüber außer durch für gegen ohne um in an auf über unter vor hinter neben zwischen wegen trotz während statt bis entlang'.split(' '));
const KURZ={im:'in',am:'an',vom:'von',beim:'bei',zum:'zu',zur:'zu',ins:'in',ans:'an',aufs:'auf',fürs:'für',durchs:'durch',ums:'um'};   // the preposition inside a short form
const NAME={nominativ:'N',akkusativ:'A',dativ:'D',genitiv:'G'}, FALL={N:'Nominativ',A:'Akkusativ',D:'Dativ',G:'Genitiv'};
// → {c: case or '' if the form is open, w: the form, p: preposition inside the answer, name: the answer names a case}, or null if the answer is no such form
function kasus(a){
  const w=String(a||'').toLowerCase().replace(/[.,!?;:„“"]/g,' ').trim().split(/\s+/).filter(Boolean); if(!w.length||w.length>4) return null;
  const n=w.filter(x=>NAME[x]); if(n.length===1&&w.every(x=>NAME[x]||/^(nom|akk|dat|gen)$/.test(x))) return {c:NAME[n[0]],w:FALL[NAME[n[0]]],name:true};
  const p=PRAEP.has(w[0])&&w.length>1?w[0]:'', f=w[p?1:0], zeig=(p?p+' ':'')+f; return FORM[f]?{c:FORM[f],w:zeig,p:p||KURZ[f]||''}:OFFEN.has(f)?{c:'',w:zeig,p}:null;
}
// Not a question of case: der/die/das of a noun (gender), and answers with different prepositions (ins Büro for aus dem Büro: the preposition was the mistake).
const genus=x=>x.q==='karten:gender'||x.q==='spiel:blitz'||/^Der, die oder das\?/.test(x.t);
const vorLuecke=(t,k)=>{ const teil=String(t||'').split('___'); if(k+1>=teil.length) return ''; const m=teil[k].toLowerCase().match(/([a-zäöüß]+)\s*$/); return m&&PRAEP.has(m[1])?m[1]:''; };
const misch={}, offenePaare={};
mistakes.filter(x=>!genus(x)).forEach(x=>x.gab.forEach(([,a,r])=>{ const A=String(a||'').split(' · '), R=String(r||'').split(' · '); if(A.length!==R.length) return;
  A.forEach((g,k)=>{ const G=kasus(g), W=kasus(R[k]); if(!G||!W||G.w===W.w||!G.name!==!W.name||(G.p||'')!==(W.p||'')) return;
    if(G.c&&W.c){ if(G.c===W.c) return; const key=G.c+W.c, m=misch[key]=misch[key]||{n:0,name:0,p:{},b:{},q:new Set()}; m.n++; if(G.name) m.name++; const pr=G.name?'':W.p||vorLuecke(x.t,k); if(pr) m.p[pr]=(m.p[pr]||0)+1; if(!G.name){ const b=G.w+' → '+W.w; m.b[b]=(m.b[b]||0)+1; } m.q.add(where(x.q)); }
    else{ const b=G.w+' → '+W.w; offenePaare[b]=(offenePaare[b]||0)+1; } }); }));
const zaehl=o=>Object.entries(o).sort((a,b)=>b[1]-a[1]).map(([k,n])=>k+(n>1?' ×'+n:'')).join(', ');
if(Object.keys(misch).length||Object.keys(offenePaare).length){ H('Cases mixed up');
  P('Counted from the given and the right answer of every recorded mistake, only where the form leaves no doubt (dem, einem, ihm, mir, des …) or the learner named a case.');
  if(Object.keys(misch).length){ P(''); table(['Given','Right','Times','Of these: case named','Directly after a preposition','Forms','Where'],Object.entries(misch).sort((a,b)=>b[1].n-a[1].n).map(([k,m])=>[FALL[k[0]],FALL[k[1]],m.n,m.name||'–',zaehl(m.p)||'–',zaehl(m.b)||'–',[...m.q].slice(0,3).join('; ')+(m.q.size>3?'; …':'')])); }
  if(Object.keys(offenePaare).length) P('','Forms that fit two cases (den, der, die, das, ihr …), as given → right, not interpreted: '+zaehl(offenePaare)+'.'); }

/* ---- mistakes in sentences with a dative verb ----
   The verb stands in the question; whether it caused the mistake has to be read. Only verbs whose forms are not easily taken for another word. */
const DATIV={helfen:/\b(helfe|hilfst|hilft|helfen|helft|half|halfen|geholfen)\b|\bHilf\b/,danken:/\b(dankst|dankt|danken|dankte|dankten|gedankt)\b|\b[Ii]ch danke\b/,antworten:/\b(antworte|antwortest|antwortet|antworten|antwortete|geantwortet)\b/,
  gratulieren:/\bgratulier/i,gefallen:/\b(gefällt|gefiel|gefielen|gefallt)\b|\bha(t|be|st|ben|bt)\b[^.!?]*\bgefallen\b/,'gehören':/\bgehör(t|en|st|te|ten)\b(?! zu\b)/,'zuhören':/\bzuhör|\bzugehört|\bhör\w* (\w+ ){0,3}zu\b/,
  zustimmen:/zustimm|zugestimmt|\bstimm\w* (\w+ ){0,4}zu\b/,widersprechen:/widersprech|widersprich|widersprochen|widersprach/,vertrauen:/\bvertrau(e|st|t|en|te)\b/,begegnen:/\bbegegn/,verzeihen:/\bverzeih|\bverzieh/,
  schaden:/\bschade(t|n|st|te)\b/,'nützen':/\bnütz(t|en|e|te)\b/,gelingen:/\bgeling|\bgelang|\bgelungen/,wehtun:/\btu(t|n|st) (\w+ ){0,3}weh\b|wehtun|wehgetan/,schmecken:/\bschmeck/,folgen:/\b(folge|folgst|folgt|folgen|folgte|gefolgt)\b/,fehlen:/\b(fehlt|fehlen|fehlte|fehlten|gefehlt)\b/};
const mitVerb=mistakes.filter(x=>x.g<2).map(x=>{ const t=x.t.replace(/\[|\]/g,'')+' '+x.r; const v=Object.keys(DATIV).filter(k=>DATIV[k].test(t)&&!(k==='gehören'&&/\bha(t|be|st|ben|bt)\b[^.!?]*\bgehört\b/.test(t))); return v.length?{x,v}:null; }).filter(Boolean);

const line=x=>'- '+x.t+'\n  given: '+x.gab.map(([d,a,r])=>(a?'**'+a+'**':'(no answer)')+(r!==x.r?' for '+r:'')+' '+S.datum(d)).join(', ')+' · right: **'+x.r+'**'+(x.n>x.gab.length?' · '+x.n+' times wrong':'')+(x.g?' · right '+x.g+'× since':'')+' `'+x.q.replace(/^(uebung|lektion):/,'')+(x.q.startsWith('uebung:')?'.'+x.id:'')+'`';
if(mitVerb.length){ H('Mistakes in sentences with a dative verb'); const n={}; mitVerb.forEach(({v})=>v.forEach(k=>n[k]=(n[k]||0)+1));
  P(mitVerb.length+' open mistakes have one of these verbs in the question: '+zaehl(n)+'. The verb is in the sentence; read whether it caused the mistake.','',...mitVerb.slice(0,ALL?1e4:10).map(({x})=>line(x))); if(!ALL&&mitVerb.length>10) P('- … '+(mitVerb.length-10)+' more (`--all`)'); }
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
if(lessons.length){ P('','Position by part of the course (known = begun or finished; stars of the practice packs; the checkpoint is the mixed round at the end of a part):','');
  table(['Part','Lessons known','★','★★','★★★','Checkpoint'],DG.kurs.teile.map(([z,name],i)=>{ const ks=kurs.filter(k=>k.z===z), ts=ks.filter(k=>k.t), n=ks.filter(k=>lessons.some(x=>x.k===k&&known(x))).length, c=best['z'+z];
    return [(i+1)+' '+plain(name),n+' of '+ks.length,...[0,1,2].map(j=>ts.filter(k=>star(k.t+':'+j)).length||'–'),c==null?'–':star('z'+z)?'passed ('+c+' %)':c+' %']; })); }

// ---- for the workspace files ----
H('For the workspace files'); const log=lessons.map(x=>[x,result(x.l)]).filter(([,e])=>e.n>=S.GENUG&&e.n>=e.all);
if(log.length) P('Result lines (check them, then add them to the table in NOTES.md):','',...log.map(([{k,l,v},e])=>{ const u=l.um||{}, parts=Object.entries(v.u||{}).filter(([,x])=>Array.isArray(x)&&x[0]+x[1]>=3).sort((a,b)=>a[1][0]/(a[1][0]+a[1][1])-b[1][0]/(b[1][0]+b[1][1])); return '- `'+k.slug+'` ('+k.nr+'): **'+e.r+'/'+e.n+'**, '+(l.zu||(l.alt[l.alt.length-1]||{}).zu||'?').slice(0,10)+(parts.length&&parts[0][1][1]?', weakest part '+parts[0][0]+' ('+parts[0][1][0]+'/'+(parts[0][1][0]+parts[0][1][1])+')':'')+(u.schwer?', '+en(u.schwer):'')+'.'; }),'');
const solid=log.filter(([{k},e])=>{ const q=k.ueb.map(([h])=>S.quelleVon(h)).find(Boolean), x=q&&S.ergebnis(get,q); return e.r/e.n>=.85&&x&&x.r/x.n>=.8; });
P(solid.length?'Candidates for a learning record "understood" (lesson ≥ 85 % and practice ≥ 80 %): '+solid.map(([{k}])=>k.nr+' '+k.name).join(', ')+'.':'No topic has enough evidence yet for a learning record "understood" (needs lesson ≥ 85 % and practice ≥ 80 %).',
  'Repeated mistakes above are candidates for "misconception corrected", once the learner has explained the right answer.','Do not commit the export, this report or the learner\'s free-text notes without asking first.');
console.log(out.join('\n'));
