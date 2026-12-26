/* Questions and building blocks of every lesson. Load after warmup.js and before the script of the lesson; end that script with tally();
     mc(id,[[prompt,[options],index of the right one,explanation],…])      choose
     wr(id,[[prompt with ___,'answer|other right answer',explanation],…])  type
     rf(id,[[sentence,true|false,explanation],…])                          right or wrong
     makeMC(el,{prompt,options:[{label,correct}],explain}) and makeGap(el,{prompt,answers,explain}) for anything else
     steps(tabs,stage,[[colour c1–c6,name,html with {marked} words],…])    buttons that change a stage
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
  const solve=give=>{
    if(inp.disabled)return;
    const passt=give?[]:q.answers.filter(a=>norm(a)===norm(inp.value)),ok=passt.length>0,g=ok?gross(q.prompt,passt[0],inp.value):[];
    inp.disabled=true;inp.classList.add(ok?'ok':'no');go.remove();no.remove();
    done(ok,(!ok?'Richtig ist: <b>'+q.answers[0]+'</b>. ':g.length?'Achte auf '+(g.length>1?'die großen':'den großen')+' Anfangsbuchstaben: '+g.map(x=>'<b>'+x+'</b>').join(', ')+'. ':'')+q.explain);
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
