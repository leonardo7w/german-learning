/* Questions and building blocks of every lesson. Load after warmup.js and before the script of the lesson; end that script with tally();
     mc(id,[[prompt,[options],index of the right one,explanation],…])      choose
     wr(id,[[prompt with ___,'answer|other right answer',explanation],…])  type; '=answer' counts only when written exactly so (capitals, ß, commas)
     rf(id,[[sentence,true|false,explanation],…])                          right or wrong
     makeMC(el,{prompt,options:[{label,correct}],explain}) and makeGap(el,{prompt,answers,explain}) for anything else
     steps(tabs,stage,[[colour c1–c6,name,html with {marked} words],…])    buttons that change a stage
     schreib(id,{auftrag,ziel,anfang:[…],pruefe:[…],muster})               a longer text of the learner's own (ziel = number of words); stored for the teacher
     sprich(id,{…}) and data-sag="…"                                       speaking and reading aloud, see sprechen.js (load it before the lesson's script)
   assets/merken.js stores the answers: it finds a question by its words, so every prompt must be different. */
let score=0,total=0,answered=0;
const scEl=document.getElementById('sc'),totEl=document.getElementById('tot'),rankEl=document.getElementById('rank');
function rank(){if(answered<5)return '—';const p=score/answered;
  return p>=.9?'🏆 stark':p>=.75?'💪 sicher':p>=.5?'📈 auf gutem Weg':'🌱 weiter üben';}
function tally(){scEl.textContent=score;rankEl.textContent=rank();}
function block(container,q){
  total++;totEl.textContent=total;
  const el=document.createElement('div');el.className='q-block';
  const prompt=document.createElement('div');prompt.className='q-prompt';prompt.innerHTML=q.prompt;
  const fb=document.createElement('div');fb.className='fb';fb.setAttribute('role','status');
  el.append(prompt);container.appendChild(el);
  return {el,fb,done(ok,html){answered++;if(ok)score++;tally();fb.className='fb show '+(ok?'ok':'no');fb.innerHTML=(ok?'✓ ':'✗ ')+html;}};
}
// Auswahl: options = [{label,correct}]
function makeMC(container,q){
  const {el,fb,done}=block(container,q), opts=document.createElement('div');opts.className='opts';
  q.options.forEach(opt=>{
    const b=document.createElement('button');b.type='button';b.className='opt';b.innerHTML=opt.label;
    if(opt.correct)b.dataset.c='1';
    b.onclick=()=>{
      [...opts.children].forEach(c=>{c.disabled=true;if(c.dataset.c)c.classList.add('correct');});
      if(!opt.correct)b.classList.add('wrong');
      done(!!opt.correct,q.explain);
    };
    opts.appendChild(b);
  });
  if([...opts.children].some(b=>b.textContent.length>24))opts.classList.add('long');
  el.append(opts,fb);
}
// Schreiben: answers = alle richtigen Antworten, die erste ist die Musterlösung. ae/oe/ue/ss zählen auch.
const norm=s=>s.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[.,!?;:„“"'’]/g,' ').replace(/\s+/g,' ').trim();
// Groß geschrieben, aber klein getippt? Am Satzanfang zählt es nicht.
const gross=(p,a,x)=>{const w=x.trim().split(/\s+/),vorn=/(^|[.!?:„–→])\s*$/.test(p.replace(/<[^>]+>/g,'').split('___')[0]);
  return a.split(' ').filter((y,i)=>!(vorn&&!i)&&/^\p{Lu}/u.test(y)&&/^\p{Ll}/u.test(w[i]||''));};
function makeGap(container,q){
  const {el,fb,done}=block(container,q), f=document.createElement('form');f.className='gap';
  f.innerHTML='<input type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Deine Antwort"><button class="opt">Prüfen</button><button type="button" class="opt dunno">Weiß ich nicht</button>';
  const [inp,go,no]=f.children;
  const streng=q.answers[0][0]==='=', A=streng?[q.answers[0].slice(1),...q.answers.slice(1)]:q.answers, form=streng?s=>s.trim().replace(/\s+/g,' ').replace(/[.!]$/,''):norm;
  const solve=give=>{
    if(inp.disabled)return;
    const passt=give?[]:A.filter(a=>form(a)===form(inp.value)),ok=passt.length>0,g=ok&&!streng?gross(q.prompt,passt[0],inp.value):[];
    inp.disabled=true;inp.classList.add(ok?'ok':'no');go.remove();no.remove();
    done(ok,(!ok?'Richtig ist: <b>'+A[0]+'</b>. ':g.length?'Achte auf '+(g.length>1?'die großen':'den großen')+' Anfangsbuchstaben: '+g.map(x=>'<b>'+x+'</b>').join(', ')+'. ':'')+q.explain);
  };
  f.onsubmit=e=>{e.preventDefault();inp.value.trim()?solve(false):inp.focus();};
  no.onclick=()=>solve(true);
  el.append(f,fb);
}
const pick=(choices,c)=>choices.map(x=>({label:x,correct:x===c}));
const tf=ok=>[{label:'✅ Richtig',correct:ok},{label:'❌ Falsch',correct:!ok}];
const mark=s=>s.replace(/\{([^}]+)\}/g,'<mark>$1</mark>'), $=id=>document.getElementById(id);
// Schritt für Schritt vergleichen: items = [Farbe c1–c6, Name auf dem Knopf, HTML der Bühne (Verbteile in {…})]
function steps(tabs,stage,items){
  tabs=$(tabs);stage=$(stage);tabs.innerHTML='';
  items.forEach(([c,name,html])=>{
    const b=document.createElement('button');b.type='button';b.className=c;b.textContent=name;
    b.onclick=()=>{[...tabs.children].forEach(x=>x.setAttribute('aria-pressed',x===b));stage.className='stage '+c;stage.innerHTML=mark(html);};
    tabs.appendChild(b);
  });
  tabs.firstChild.onclick();
}
// Kurzformen
const mc=(id,list)=>list.forEach(([p,ch,c,e])=>makeMC($(id),{prompt:p,options:pick(ch,ch[c]),explain:e}));
const wr=(id,list)=>list.forEach(([p,a,e])=>makeGap($(id),{prompt:p,answers:a.split('|'),explain:e}));
const rf=(id,list)=>list.forEach(([p,ok,e])=>makeMC($(id),{prompt:'„'+p+'“',options:tf(ok),explain:e}));

// Ein eigener Text: Feld, Wortzahl, Selbstkontrolle, Mustertext. Speichern: merken.js
function schreib(id,o){ const d=$(id); d.classList.add('schreib'); const ziel=o.ziel||80;
  d.innerHTML='<div>'+o.auftrag+'</div>'+(o.anfang?'<details><summary>Hilfe: Satzanfänge</summary><ul><li>'+o.anfang.join('</li><li>')+'</li></ul></details>':'')+
    '<textarea data-t="brief" rows="8" maxlength="3000" aria-label="Dein Text" placeholder="Dein Text …"></textarea><p class="en zaehl"></p>'+
    '<div class="check"><b>Prüf deinen Text:</b>'+o.pruefe.map(x=>'<label><input type="checkbox"><span>'+x+'</span></label>').join('')+'</div>'+
    '<div class="opts"><button type="button" class="opt" data-m>Mustertext zeigen</button><button type="button" class="opt" data-k>Text kopieren</button></div><div class="muster" hidden>'+o.muster+'</div>'+
    '<p class="en">Dein Lehrer korrigiert den Text, wenn du ihm deinen Lernstand gibst oder den Text in den Chat kopierst.</p>';
  const t=d.querySelector('textarea'), z=d.querySelector('.zaehl'), n=()=>{ const w=(t.value.match(/[\p{L}\d][\p{L}\d’'.-]*/gu)||[]).length; z.textContent=w+(w===1?' Wort':' Wörter')+', Ziel: etwa '+ziel; };
  t.addEventListener('input',n); n(); const m=d.querySelector('.muster'), b=d.querySelector('[data-m]'), k=d.querySelector('[data-k]');
  b.onclick=()=>{ m.hidden=!m.hidden; b.textContent=m.hidden?'Mustertext zeigen':'Mustertext verstecken'; };
  k.onclick=async()=>{ try{ await navigator.clipboard.writeText(t.value); }catch(e){ t.select(); document.execCommand('copy'); } k.textContent='✓ Kopiert'; setTimeout(()=>k.textContent='Text kopieren',1500); };
}
