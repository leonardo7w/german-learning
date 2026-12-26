/* ===========================================================================
   Mini-game engine for the German learning workspace.
   Card games:  data/<name>.js registers a deck with DECK({...}); the page runs GAME(DG.decks.<id>).
   Other games: build their own play area on the DG toolkit (documented at DG below) and can use
                any deck by loading its data file.

   A round of a card game has 10 cards: what is due first (weakest on top), then new cards. By default it is mixed:
   a new card comes as a flashcard or a quiz, a card in box 1–2 as a quiz, from box 3 on in writing (at most 5, at the end).
   „Karten“, „Quiz“ and „Schreiben“ play a round in one mode, „Liste“ shows the deck.
   Spaced repetition: 5 Leitner boxes with real intervals. A card you know comes back after 1, 3, 7, then 21 days;
   a card you miss comes back up to twice in the same round and stays due today. A new card that is right at first sight
   skips the first of these steps (box 3: back after three days, then in writing), so that known words take less time.

   A deck consists of tasks, see tasks(): one per card, and a second one with the id "<cardId>#<track>" where typing
   trains another skill (plural, Partizip II). Boxes, due dates and all counters belong to tasks.

   Storage (localStorage, per game id):
     deutschgame:<id>        {taskId: box}
     deutschgame:<id>:due    {taskId: 'YYYY-MM-DD'} (missing entry = due now)
     deutschgame:<id>:n      number of tasks        (read by games/index.html)
     deutschgame:<id>:opts   {topic, dir}
     deutschgame:<id>:status {text, pct?}           (tile text of non-card games, see DG.status)
     deutschgame:_days       {'YYYY-MM-DD': answers} (for the streak)
     deutschgame:_mute       true = sound effects off
   Card ids are therefore permanent: never rename one, or its progress is lost.

   To add a card game: data/<name>.js with DECK({id, kind, title, subtitle, items, …}) plus a page.
   Kinds and the item fields they expect are documented at KINDS below.
   After changing this file or a data file, bump ?v=N in every game page (browsers cache them).
   =========================================================================== */
(function(){
  'use strict';
  const CSS = `
  :root{--ink:#1a1a2e;--muted:#5b6172;--line:#e6e9f2;--bg:#fff;--page:#eef0f7;--accent:#1f5fb0;
    --der:#1f5fb0;--die:#c0392b;--das:#1d7a46;--haben:#1d7a46;--sein:#b8521a;--good:#1d7a46;--good-bg:#e7f5ec;--bad:#c0392b;--bad-bg:#fbeaea;--warm:#a94a16;}
  *{box-sizing:border-box}
  body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
    color:var(--ink);background:var(--page);margin:0;line-height:1.6;-webkit-text-size-adjust:100%;}
  #app{max-width:680px;margin:0 auto;padding:6px 16px 70px;}
  button,select,input{font:inherit;color:inherit;}
  :focus-visible{outline:3px solid var(--focus,rgba(31,95,176,.45));outline-offset:2px;}
  .home{display:inline-flex;align-items:center;min-height:44px;padding-right:12px;font-size:.85rem;color:var(--accent);text-decoration:none;}
  .eyebrow{color:var(--warm);font-weight:700;letter-spacing:.08em;text-transform:uppercase;font-size:.8rem;}
  h1{font-size:1.7rem;margin:.1em 0 .1em;line-height:1.2;}
  .lead{color:var(--muted);margin:.2em 0 14px;}
  .go{display:block;width:100%;border:0;border-radius:12px;background:var(--accent);color:var(--on,#fff);font-weight:800;font-size:1.12rem;padding:14px;cursor:pointer;}
  .go small{display:block;font-weight:600;font-size:.86rem;opacity:.92;}
  .bar2{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:.92rem;font-weight:700;} .bar2 .skip{min-height:40px;} .bar2 .say{margin:0;}
  .dots{display:flex;gap:4px;margin:2px 0 10px;} .dots i{flex:1;max-width:44px;height:18px;border-radius:5px;background:var(--off,#e9ecf5);font-style:normal;font-size:.8rem;font-weight:800;line-height:18px;text-align:center;color:var(--on,#fff);}
  .dots .ok{background:var(--good)} .dots .no{background:var(--bad)} .dots .now{box-shadow:inset 0 0 0 2px var(--accent);}
  #app.round{padding:10px 10px 50px;} .round>:not(#panel){display:none;} .round>#panel{padding:12px;}
  .prog{display:grid;grid-template-columns:auto 1fr auto;gap:2px 10px;align-items:center;margin:14px 0 0;font-size:.9rem;font-weight:600;}
  .prog .track{height:8px;background:var(--off,#e9ecf5);border-radius:6px;overflow:hidden;} .prog .track i{display:block;height:100%;background:linear-gradient(90deg,var(--accent),var(--das));}
  .due{color:var(--muted);font-size:.88rem;margin:4px 0 0;}
  .sub{font-size:.86rem;color:var(--muted);text-transform:uppercase;letter-spacing:.05em;margin:20px 0 8px;}
  .tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:10px;}
  .tabs button{font-weight:700;cursor:pointer;border:1.5px solid var(--line);background:var(--field,#fff);
    color:var(--muted);padding:9px 4px;border-radius:10px;font-size:.9rem;line-height:1.3;}
  .tabs button span{display:block;font-size:1.05rem;}
  .tabs button[aria-pressed=true]{background:var(--accent);color:var(--on,#fff);border-color:var(--accent);}
  .controls{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;}
  .controls label{flex:1 1 200px;font-size:.8rem;font-weight:700;color:var(--muted);}
  .controls select{display:block;width:100%;margin-top:2px;padding:9px 10px;border:1.5px solid var(--edge,var(--line));border-radius:10px;
    background:var(--field,#fff);color:var(--ink);font-size:1.24rem;font-weight:600;}   /* fields: 1.24rem = 16px on phones; below that iPhones zoom in */
  .panel{background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:18px;box-shadow:0 2px 14px rgba(20,24,50,.04);}
  .fc{display:grid;place-items:center;width:100%;min-height:190px;text-align:center;cursor:pointer;background:var(--field,#fff);
    border:1.5px dashed var(--edge,#cfd5e6);border-radius:12px;padding:18px;overflow-wrap:anywhere;}
  div.fc{cursor:default;border-style:solid;}
  .fc .q{font-size:1.75rem;font-weight:800;line-height:1.3;}
  .fc .q.long{font-size:1.25rem;font-weight:700;}
  .fc .tap{color:var(--muted);font-size:.85rem;margin-top:8px;}
  .big{font-size:1.45rem;font-weight:800;line-height:1.35;} .mid{font-size:1.12rem;margin-top:4px;}
  .small{color:var(--muted);font-size:.92rem;margin-top:5px;} .ex{color:var(--muted);font-style:italic;font-size:.93rem;margin-top:6px;}
  .art{font-weight:800;padding:1px 10px;border-radius:8px;color:var(--on,#fff);}
  .art.der{background:var(--der)} .art.die{background:var(--die)} .art.das{background:var(--das)}
  .art.haben{background:var(--haben)} .art.sein{background:var(--sein)}
  .btns{display:flex;gap:8px;margin-top:12px;}
  .btns button{flex:1;font-weight:700;cursor:pointer;border:1.5px solid var(--line);background:var(--field,#fff);padding:12px;border-radius:10px;}
  .btns .again{color:var(--bad);border-color:var(--bad-line,#f0c7c7);} .btns .got{color:var(--good);border-color:var(--good-line,#bfe3cd);}
  .btns .main{background:var(--accent);border-color:var(--accent);color:var(--on,#fff);}
  .say{border:1.5px solid var(--line);background:var(--field,#fff);border-radius:20px;padding:4px 12px;cursor:pointer;font-size:.85rem;margin-top:10px;}
  .counter{text-align:center;color:var(--muted);font-size:.85rem;margin-top:12px;}
  .counter .re,.bar2 .re{color:var(--warm);font-weight:700;}
  .what{text-align:center;color:var(--muted);font-weight:700;font-size:.92rem;margin:4px 0 0;}
  .q-prompt{font-size:1.45rem;font-weight:800;text-align:center;margin:6px 0 4px;line-height:1.35;overflow-wrap:anywhere;}
  .q-prompt.long{font-size:1.2rem;font-weight:700;}
  .q-sub{text-align:center;color:var(--muted);margin:0 0 14px;font-size:.95rem;}
  .gap{display:inline-block;min-width:3.2em;border-bottom:2.5px dashed var(--edge,#9aa6c4);}
  .opts{display:flex;flex-direction:column;gap:8px;}
  .opts.row{flex-direction:row;} .opts.row button{flex:1;text-align:center;}
  button.opt{cursor:pointer;border:1.5px solid var(--line);background:var(--field,#fff);padding:12px;border-radius:10px;font-weight:700;text-align:left;}
  button.opt:hover:enabled{border-color:var(--accent);} button.opt:disabled{cursor:default;opacity:1;}
  button.opt kbd{font:inherit;font-size:.8rem;font-weight:700;color:var(--faint,#6d748a);margin-right:8px;}
  @media (hover:none){button.opt kbd{display:none}}
  button.opt.correct{background:var(--good-bg);border-color:var(--good)!important;color:var(--good)!important;}
  button.opt.wrong{background:var(--bad-bg);border-color:var(--bad)!important;color:var(--bad)!important;}
  /* der/die/das and haben/sein are colours to remember, and red and green are two of them: such options keep their own colour after the answer.
     Right = filled with its colour and ✓, a wrong tap = grey, dashed, struck through and ✗. Used as class="opt tint" style="--t:var(--die)". */
  button.opt.tint{border-color:var(--t);color:var(--t);}
  button.opt.tint.correct{background:var(--t);border-color:var(--t)!important;color:var(--on,#fff)!important;} button.opt.tint.correct kbd{color:inherit;}
  button.opt.tint.wrong{background:none;border-style:dashed;border-color:var(--muted)!important;color:var(--muted)!important;text-decoration:line-through;}
  .place{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;font-size:1.2rem;font-weight:600;line-height:1.35;margin:10px 0 4px;}
  .place .all{flex-basis:100%;text-align:center;} .place .part{display:inline-flex;gap:6px;align-items:center;} .place button{min-width:46px;min-height:44px;padding:4px 10px;border:2px dashed var(--edge,#9aa6c4);border-radius:10px;background:var(--field,#fff);color:var(--faint,#6d748a);font-weight:800;cursor:pointer;touch-action:manipulation;}
  .place button:hover:enabled{border-color:var(--accent);} .place button:disabled{cursor:default;opacity:1;} .place button.rest{display:none;}
  .place .correct{border:2px solid var(--good);background:var(--good-bg);color:var(--good);} .place .wrong{border:2px solid var(--bad);background:var(--bad-bg);color:var(--bad);text-decoration:line-through;}
  .typed{display:flex;gap:8px;}
  .typed input{flex:1;min-width:0;padding:12px;border:1.5px solid var(--edge,#cfd5e6);border-radius:10px;font-size:1.24rem;font-weight:600;}
  .typed button{min-height:46px;border:0;background:var(--accent);color:var(--on,#fff);font-weight:700;border-radius:10px;padding:0 16px;cursor:pointer;}
  .skip{border:0;background:none;color:var(--muted);text-decoration:underline;cursor:pointer;font-size:.88rem;padding:8px 0;}
  .fb{margin-top:12px;font-size:.96rem;padding:10px 12px;border-radius:8px;display:none;text-align:center;overflow-wrap:anywhere;}
  .fb.show{display:block;} .fb.ok{background:var(--good-bg);color:var(--good-ink,#155e34);} .fb.no{background:var(--bad-bg);color:var(--bad-ink,#922);}
  .fb.hint{background:var(--tip,#fffaf0);color:var(--tip-ink,#6b5a2a);}
  .end{text-align:center;padding:10px 0;} .end .score{font-size:2.1rem;font-weight:800;line-height:1.2;}
  .sum{list-style:none;display:inline-block;margin:10px 0 0;padding:0;text-align:left;}
  .missed{text-align:left;margin:16px 0 4px;} .missed h3,.browse h3{margin:14px 0 6px;font-size:.86rem;color:var(--muted);text-transform:uppercase;letter-spacing:.05em;}
  .search{width:100%;padding:10px 12px;font-size:1.24rem;border:1.5px solid var(--edge,var(--line));border-radius:10px;margin-bottom:8px;}
  .row-item{display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-bottom:1px solid var(--line);font-size:.95rem;}
  .row-item>span{min-width:0;overflow-wrap:anywhere;hyphens:auto;}
  .row-item .a{font-weight:700;} .row-item .r{color:var(--muted);text-align:right;}
  .row-item .a.der{color:var(--der)} .row-item .a.die{color:var(--die)} .row-item .a.das{color:var(--das)}
  .row-item .a.haben{color:var(--haben)} .row-item .a.sein{color:var(--sein)}
  .lv{display:inline-block;width:3.1em;font-size:.6rem;letter-spacing:1px;color:var(--star,#c3c9da);vertical-align:middle;} .lv i{color:var(--das);font-style:normal;}
  .legend{font-size:.85rem;color:var(--muted);margin:2px 0 12px;}
  .note{background:var(--tip,#fffaf0);border-left:4px solid #e0a72e;padding:9px 13px;border-radius:6px;font-size:.9rem;margin-top:14px;} .note a{color:var(--accent);}
  footer{margin-top:22px;color:var(--muted);font-size:.82rem;text-align:center;} footer a{color:var(--accent);}
  .gamenav{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin:22px 0 4px;padding-top:14px;
    border-top:1px solid var(--line);font-size:.9rem;font-weight:600;} .gamenav a{display:inline-flex;align-items:center;min-height:44px;color:var(--accent);text-decoration:none;}
  @media (prefers-reduced-motion:reduce){*{transition:none!important}}
  `;

  // ---- small helpers ----
  const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const plain=html=>{const d=document.createElement('div');d.innerHTML=html;return d.textContent;};
  const day=(offset=0)=>{const d=new Date();d.setDate(d.getDate()+offset);
    return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
  const load=(k,f)=>{try{const v=JSON.parse(localStorage.getItem(k));return v===null?f:v;}catch(e){return f;}};
  // Same, but only accepts a plain object: a damaged entry must not stop a game.
  const loadMap=(k,f)=>{const v=load(k,f);return v&&typeof v==='object'&&!Array.isArray(v)?v:{};};
  const store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
  const en=s=>'<span lang="en">'+s+'</span>';
  const fill=(s,a)=>s.replace('___','<b>'+a+'</b>');
  const gap=s=>s.replace('___','<span class="gap">&nbsp;</span>');

  // Typed answers: case, umlaut spelling (ae/oe/ue), ß/ss and accents don't matter.
  const norm=s=>s.normalize('NFC').toLowerCase().trim().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue')
    .replace(/ß/g,'ss').replace(/[éèê]/g,'e').replace(/[.!?,…]+$/,'').replace(/\s+/g,' ');
  const bare=s=>s.replace(/^(der|die|das|sich) /,'');
  // First letter + length, so an English prompt with several German translations stays solvable.
  const shape=s=>{const w=bare(s);return w[0]+'… ('+w.length+' Zeichen)';};

  // "to live, reside" → ['live','reside']; used so that no quiz ever offers two right answers.
  const senses=s=>s.replace(/\([^)]*\)/g,'').split(/[,;/]/).map(x=>x.trim().replace(/^(to|der|die|das) /,'').toLowerCase()).filter(Boolean);
  const sameSense=(a,b)=>{const B=senses(b);return senses(a).some(x=>B.includes(x));};

  function speak(text,rate){
    try{
      const u=new SpeechSynthesisUtterance(text); u.lang='de-DE'; u.rate=rate||.92;
      const v=speechSynthesis.getVoices().find(x=>/^de/i.test(x.lang)); if(v) u.voice=v;
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    }catch(e){}
  }
  const canSpeak='speechSynthesis' in window;

  /* ---- KINDS -------------------------------------------------------------
     ask(it, {dir, deck}) turns a card into one exercise:
       front / back   flashcard HTML (long:true = smaller text)
       quiz           {prompt, sub?, opts:[{t,ok,tint?}], row?, what?}
       place          instead of the quiz: tap the place of the verb (konn, see PLACE)
       type           {prompt, sub?, accept:[…], alt?:[…], other?(input)→bool, what?}, see judge()
       explain        HTML shown after an answer
       why(option)    extra HTML after a wrong choice
       say            German text for the 🔊 button
     what: the line above the exercise in quiz and typing (a deck or an exercise can bring its own).
     row(it) → [left, right] and legend serve the list.
     tracks: names of the tasks of a card; two names = typing is a task of its own with the id "<cardId>#<typeTrack>".

     Any card can also carry (usually from data/answers.js): same = other spellings that are right when typing,
     alt = other words that fit the gap (right if they match the hint on screen, else a free second try),
     opp = other opposites (deck adjektive).

     Item fields per kind (all need id; group = topic):
       gender   id = noun, a = der/die/das, pl = plural or null, en, hint?
       meaning  q = German, a = English, sub?, ex?
                deck.cue adds a direction without English: {dir, label, what?:{quiz,type}, of(it) → {p: prompt, a: answer, alt?} or null,
                at: the boxes in which the mixed round uses it}
       prep     v = verb, p = preposition, a = Akkusativ/Dativ, en, ex, no? = other valid "prep + Fall"
       aux      q = infinitive, a = haben/sein, pp, praet, en, note?, noquiz?, eg? = example that rules the other verb out
       cloze    q = sentence with ___, a = solution, d = [wrong…], en, note?
       konn     q = connector, t = word-order type, en, s = sentence with ___, d = [wrong…], note?, v? = see PLACE
       gen      anything; deck.make(it) must return the ask() object, deck.browse(box) the Liste HTML
     deck.tip = HTML below the options of the start screen. extra:true on a card: its typing task only comes when the learner chooses the topic.
     deck.late = 'id|id|…': rarer words; as new cards they come after all the others.
     deck.steady = n: from box n on, the mixed round no longer asks the first task of a card.
     ----------------------------------------------------------------------- */
  const TWO_WAY=['an','auf','hinter','in','neben','über','unter','vor','zwischen'];
  const ORDER={
    null:'Position 0 → Wortstellung bleibt normal',
    sub:'Nebensatz → Verb ans Ende',
    adv:'Position 1 → danach kommt direkt das Verb',
    inf:'Infinitivgruppe → „zu“ + Infinitiv ans Ende',
    duo:'zweiteiliger Konnektor'
  };
  const kurz=c=>c==='Akkusativ'?'Akk':'Dat';
  const four=(right,wrong)=>shuffle([{t:right,ok:true}].concat(wrong.map(t=>({t,ok:false}))));
  // Cards that are too close in meaning to stand against each other, see data/challenge.js.
  const near=(id,a,b)=>(((DG.challenge||{}).near||{})[id]||[]).some(l=>l.includes(a)&&l.includes(b));
  /* n cards that are clearly wrong for `it` and differ from each other; same topic first: those are the words you actually confuse.
     side(card) → {p: prompt, a: answer, alt?: other right answers} in the direction of the question, or null if the card has none. */
  function rivals(deck,it,n,side=x=>({p:x.q,a:x.a})){
    const out=[it], clash=(x,y)=>{ const s=side(x), t=side(y); return s.a===t.a||s.p===t.a||(s.alt||[]).includes(t.a)||s.p===t.p||sameSense(s.p,t.p)||sameSense(x.a,y.a)||near(deck.id,x.id,y.id); };
    for(const x of shuffle(deck.items).sort((x,y)=>(y.group===it.group)-(x.group===it.group))){
      if(out.length>n) break;
      if(x!==it&&side(x)&&!out.some(y=>clash(y,x))) out.push(x);
    }
    return out.slice(1);
  }
  // A false friend named on the card (nicht „actually“): the best wrong answer. Not if it is too close to the real meaning.
  function trap(deck,it){
    const m=/nicht „([^“]+)“/.exec(it.sub||'');
    return m&&(it.group==='Falsche Freunde'||/falscher Freund/.test(it.sub))&&!((DG.challenge||{}).notFalse||[]).includes(it.id)?(/^to /.test(it.a)?'to ':'')+m[1]:'';
  }
  /* PLACE, the game „Wohin mit dem Verb?“: 'Ich bleibe zu Hause, weil|ich|krank|=bin|.' = start | words … | end, with = before the verb.
     Every | is a place for the verb, and only the marked one may be right: the words around it must rule out all others. */
  function place(v){
    const all=v.split('|'), i=all.findIndex(x=>x[0]==='='), verb=all[i].slice(1), words=all.filter((x,k)=>k&&k!==i&&k<all.length-1), start=all[0], end=all[all.length-1];
    const at=start.lastIndexOf(' ')+1, main=words[0]+' '+verb+' '+words.slice(1).join(' ')+'.';
    return {verb,words,end,right:i-1,before:start.slice(0,at),word:start.slice(at),main:main[0].toUpperCase()+main.slice(1),
      text:(k,mark=x=>x)=>start+words.map((w,j)=>(j===k?' '+mark(verb):'')+' '+w).join('')+(k===words.length?' '+mark(verb):'')+end};
  }

  const KINDS={
    gender:{
      tracks:['Artikel','Plural'], typeTrack:'pl', what:{quiz:'Der, die oder das?',type:'Schreib den Plural'},
      ask(it){
        const full='<span class="art '+it.a+'">'+it.a+'</span> '+it.q;
        const pl=it.pl?'die '+it.pl:'kein Plural (üblich)';
        return {front:it.q,
          back:'<div class="big">'+full+'</div><div class="mid">'+pl+'</div><div class="small">'+en(it.en)+'</div>'+
            (it.hint?'<div class="small">'+it.hint+'</div>':''),
          // „der See · die See“: without the meaning both would be right
          quiz:{prompt:'<span class="gap">&nbsp;</span> '+it.q,sub:/· (der|die|das) /.test(it.hint||'')?en(it.en):'',row:true,opts:['der','die','das'].map(x=>({t:x,ok:x===it.a,tint:x}))},
          type:it.pl?{prompt:full+' → die <span class="gap">&nbsp;</span>',sub:en(it.en),accept:[it.pl,'die '+it.pl]}:null,
          explain:full+', '+pl+' — '+en(it.en)+(it.hint?'<br>'+it.hint:''),
          say:it.a+' '+it.q+(it.pl?', die '+it.pl:'')};
      },
      row:it=>['<span class="a '+it.a+'">'+it.a+' '+it.q+'</span>'+(it.pl?', die '+it.pl:''),en(it.en)+(it.hint?' · '+it.hint:'')],
      legend:'<b style="color:var(--der)">der</b> = maskulin · <b style="color:var(--die)">die</b> = feminin · <b style="color:var(--das)">das</b> = neutrum'
    },

    meaning:{
      dirs:[['de','Deutsch → Englisch'],['en','Englisch → Deutsch']], what:{quiz:'Was heißt das auf Deutsch?',type:'Schreib das deutsche Wort'},
      ask(it,{dir,deck}){
        const {items,cue}=deck, c=cue&&dir===cue.dir&&cue.of(it), toEn=!c&&dir!=='en'&&dir!==(cue||{}).dir;
        const side=c?cue.of:toEn?x=>({p:x.q,a:x.a}):x=>({p:x.a,a:x.q}), me=side(it), show=c?me.p:toEn?it.q:en(it.a), ex=it.ex?'<i>'+it.ex+'</i>':'';
        const other=rivals(deck,it,3,side).map(x=>side(x).a), t=toEn&&trap(deck,it), wrong=t?[t,...other.filter(x=>!sameSense(x,t)).slice(0,2)]:other;
        const pair=c&&me.a!==it.q;   // the answer is another word than the card, e.g. its opposite
        const word=c?me.a:it.q, forms=x=>[norm(x.q),norm(bare(x.q))];
        return {front:show,frontSub:c&&(cue.what||deck.what).quiz,
          back:'<div class="big">'+it.q+(pair?' ↔ '+me.a:'')+'</div><div class="mid">'+en(it.a)+'</div>'+(it.sub?'<div class="small">'+it.sub+'</div>':'')+(it.ex?'<div class="ex">'+it.ex+'</div>':''),
          quiz:{prompt:show,opts:four(me.a,wrong),what:toEn?'Was heißt das auf Englisch?':c&&cue.what&&cue.what.quiz},
          type:{prompt:c?me.p:en(it.a),sub:'Tipp: '+shape(word),accept:[word,bare(word)],alt:pair?me.alt||[]:null,what:c&&cue.what&&cue.what.type,
            other:v=>!pair&&items.some(x=>x!==it&&forms(x).includes(v)&&(x.a.split(', ').some(s=>it.a.split(', ').includes(s))||near(deck.id,it.id,x.id)))},
          explain:pair?'<b>'+it.q+'</b> ↔ <b>'+me.a+'</b> · '+en(it.a)+(ex?'<br>'+ex:''):'<b>'+it.q+'</b> = '+en(it.a)+(it.sub?' · '+it.sub:'')+(ex?'<br>'+ex:''),
          why:t=>{ const y=items.find(x=>side(x)&&side(x).a===t); return !y?'':'„'+(pair?t+'“ ist das Gegenteil von „'+y.q+'“.':toEn?en(t)+'“ heißt <b>'+y.q+'</b>.':t+(c?'“ = '+side(y).p:'“ heißt '+en(y.a))+'.'); },
          say:pair?it.q+', '+me.a:it.q+(it.ex?'. '+plain(it.ex):'')};
      },
      row:it=>['<span class="a">'+it.q+'</span>',en(it.a)+(it.sub?' · '+it.sub:'')+(it.ex?'<br><i>'+it.ex+'</i>':'')]
    },

    prep:{
      what:{quiz:'Welche Präposition, welcher Fall?',type:'Schreib die Präposition'},
      ask(it,{deck}){
        const right=it.p+' + '+kurz(it.a), wrong=[];
        // For two-way prepositions the wrong case is always on offer — that's the hard part.
        const other=it.p+' + '+(it.a==='Akkusativ'?'Dat':'Akk');
        if(TWO_WAY.includes(it.p)&&!(it.no||[]).includes(other)) wrong.push(other);
        shuffle(deck.items).forEach(x=>{
          const t=x.p+' + '+kurz(x.a);
          if(wrong.length<3&&x.p!==it.p&&!wrong.includes(t)&&!(it.no||[]).includes(t)&&!wrong.some(w=>w.split(' ')[0]===x.p)) wrong.push(t);
        });
        const full='<b>'+it.v+' '+it.p+'</b> + '+it.a;
        return {front:it.v+' <span class="gap">&nbsp;</span>',frontSub:en(it.en),
          back:'<div class="big">'+it.v+' '+it.p+'</div><div class="mid">+ '+it.a+'</div><div class="small">'+en(it.en)+'</div><div class="ex">'+it.ex+'</div>',
          quiz:{prompt:it.v+' <span class="gap">&nbsp;</span>',sub:en(it.en),opts:four(right,wrong)},
          type:{prompt:it.v+' <span class="gap">&nbsp;</span> (+ '+kurz(it.a)+')',sub:en(it.en),accept:[it.p],
            other:v=>(it.no||[]).some(s=>norm(s.split(' ')[0])===v&&s.endsWith(kurz(it.a)))},
          explain:full+' — '+en(it.en)+'<br><i>'+it.ex+'</i>',say:it.v+' '+it.p+'. '+it.ex,
          why:t=>t.split(' ')[0]===it.p?'Die Präposition stimmt, aber nicht der Fall. Er ist hier fest: '+it.a+'.':'Dieses Verb hat eine feste Präposition.'};
      },
      row:it=>['<span class="a">'+it.v+' '+it.p+'</span> + '+it.a,en(it.en)+'<br><i>'+it.ex+'</i>']
    },

    aux:{
      tracks:['haben oder sein','Partizip II'], typeTrack:'pp', what:{quiz:'Perfekt mit „haben“ oder „sein“?',type:'Schreib das Partizip II'},
      ask(it){
        const h=it.a==='haben'?'hat':'ist';
        const back='<div class="big"><span class="art '+it.a+'">'+h+'</span> '+it.pp+'</div><div class="mid">Präteritum: '+it.praet+
          '</div><div class="small">'+en(it.en)+'</div>'+(it.note?'<div class="small">'+it.note+'</div>':'');
        return {front:it.q,back,
          quiz:{prompt:it.q,sub:en(it.en)+(it.eg?' · '+it.eg:''),row:true,opts:['haben','sein'].map(x=>({t:x,ok:x===it.a,tint:x}))},
          type:{prompt:it.q+' → <span class="gap">&nbsp;</span>',sub:en(it.en),accept:[it.pp,h+' '+it.pp]},
          explain:'<b>'+it.q+'</b> → '+h+' '+it.pp+' · Prät. '+it.praet+' — '+en(it.en)+(it.note?'<br>'+it.note:''),
          why:()=>it.a==='haben'?'„sein“ steht nur bei Bewegung von A nach B und bei einem neuen Zustand. Sonst: „haben“.':
            /Bewegung/.test(it.group)?'Bewegung von A nach B, ohne Akkusativobjekt → „sein“.':'Etwas verändert sich oder passiert → „sein“ (auch bei sein und bleiben).',
          say:it.q+', '+it.praet+', '+h+' '+it.pp};
      },
      row:it=>['<span class="a '+it.a+'">'+it.q+'</span>',(it.a==='haben'?'hat':'ist')+' '+it.pp+' · '+it.praet+' · '+en(it.en)+(it.note?'<br>'+it.note:'')],
      legend:'<b style="color:var(--haben)">haben</b> = die meisten Verben · <b style="color:var(--sein)">sein</b> = Bewegung A→B &amp; Zustandsänderung'
    },

    cloze:{
      what:{quiz:'Was passt in die Lücke?',type:'Schreib das fehlende Wort'},
      ask(it){
        const note=it.note?'<div class="small">'+it.note+'</div>':'';
        return {front:gap(it.q),frontSub:en(it.en),long:true,
          back:'<div class="big">'+fill(it.q,it.a)+'</div><div class="small">'+en(it.en)+'</div>'+note,
          quiz:{prompt:gap(it.q),sub:en(it.en),opts:four(it.a,it.d)},
          type:{prompt:gap(it.q),sub:en(it.en)+'<br>Tipp: '+shape(it.a),accept:[it.a]},
          explain:fill(it.q,it.a)+note,say:it.q.replace('___',it.a)};
      },
      row:it=>[fill(it.q,it.a),en(it.en)+(it.note?'<br>'+it.note:'')]
    },

    konn:{
      what:{quiz:'Welcher Konnektor passt?',type:'Schreib den Konnektor'},
      ask(it){
        const info=(it.note||ORDER[it.t]), a=it.a||it.q, z=it.v&&place(it.v);
        if(z) z.explain=z.text(z.right,w=>'<b>'+w+'</b>')+'<br><b>'+it.q+'</b>: '+ORDER[it.t];
        return {front:it.q,place:z,
          back:'<div class="big">'+it.q+'</div><div class="mid">'+en(it.en)+'</div><div class="small">'+info+'</div><div class="ex">'+fill(it.s,a)+'</div>',
          quiz:{prompt:gap(it.s),sub:'Achte auf Bedeutung <b>und</b> Verbposition.',opts:four(a,it.d)},
          type:{prompt:gap(it.s),sub:en(it.en)+' · Tipp: '+shape(a),accept:[a]},
          explain:fill(it.s,a)+'<br><b>'+it.q+'</b> = '+en(it.en)+' · '+info,say:it.s.replace('___',a)};
      },
      row:it=>['<span class="a">'+it.q+'</span><br>'+en(it.en),(it.note||ORDER[it.t])+'<br><i>'+fill(it.s,it.a||it.q)+'</i>']
    },

    gen:{ what:{quiz:'Was passt in die Lücke?',type:'Schreib Artikelwort und Adjektiv'} }
  };

  // What a deck teaches: [{it, cid, typing}], one task per card or two (see tracks).
  const cid=(deck,it,typing)=>{ const t=KINDS[deck.kind].typeTrack; return it.id+(typing&&t?'#'+t:''); };
  const tasks=deck=>deck.items.flatMap(it=>[!it.noquiz&&{it,cid:it.id,typing:false},KINDS[deck.kind].typeTrack&&it.pl!==null&&{it,cid:cid(deck,it,true),typing:true}].filter(Boolean));

  // Typed answer: 'ok', 'no', or a sentence, if it is not what we want but not a mistake either (free second try).
  function judge(t,input){
    const v=norm(input), is=a=>norm(a)===v, key=w=>bare(w)[0].toLowerCase()+bare(w).length, alt=(t.alt||[]).find(is), main=t.accept[0];
    if(t.accept.some(is)||(alt&&key(alt)===key(main))) return 'ok';   // the hint on screen can't rule this one out
    if(alt||(t.other&&t.other(v))) return 'Das passt auch. Gesucht ist hier aber ein anderes Wort.'+(/Tipp:/.test(t.sub)?' Schau auf den Tipp.':'');
    if(/^(der|die|das) /i.test(input.trim())&&/^(der|die|das) /.test(main)&&norm(bare(v))===norm(bare(main))) return 'Das Wort stimmt, der Artikel noch nicht. Probier es noch einmal.';
    return 'no';
  }

  // Compact card lists: ROWS('id','a','en')('Topic',[['Tag','der','day'],…])
  window.ROWS=(...fields)=>(group,rows)=>rows.map(r=>{
    const it={group}; fields.forEach((f,i)=>{ if(r[i]!==undefined) it[f]=r[i]; }); return it;
  });

  const STEPS=[0,0,1,3,7,21];   // days until a card in box 1…5 is due again
  const MASTERED=4;

  // Spaced-repetition state of one deck. cid = card id, or "<card id>#<track>".
  function progress(deckId){
    const KEY='deutschgame:'+deckId;
    // Read again before every write: the same deck may be open in another tab or game.
    let boxes={}, due={}; const read=()=>{boxes=loadMap(KEY,boxes);due=loadMap(KEY+':due',due);}; read();
    const save=()=>{store(KEY,boxes);store(KEY+':due',due);};
    const P={
      seen:cid=>cid in boxes,
      box:cid=>boxes[cid]||1,
      due:cid=>due[cid],
      isDue:cid=>P.seen(cid)&&(due[cid]||'')<=day(),
      weak:cid=>boxes[cid]===1,                 // the last answer was wrong
      set(cid,b){ read(); boxes[cid]=b; due[cid]=day(STEPS[b]); save(); },
      // First answer to a card in a round. Practising ahead of schedule doesn't move a card up.
      // fast: a card never seen before goes straight to box 3 (the card games and the challenge, where one of four options or a typed word is the proof)
      grade(cid,ok,fast){
        if(!ok) P.set(cid,1);
        else if(!P.seen(cid)) P.set(cid,fast?3:2);
        else if(P.isDue(cid)) P.set(cid,Math.min(5,P.box(cid)+1));
      },
      reset(){ boxes={};due={};save(); }
    };
    return P;
  }
  // Counts one answer for today's total and the streak on games/index.html. info = the same answer for the learning record, see STAND.log in ../fortschritt.js.
  function logAnswer(info){
    if(info&&window.STAND) STAND.log(info);
    const log=loadMap('deutschgame:_days',{}); log[day()]=(log[day()]||0)+1;
    Object.keys(log).sort().slice(0,-90).forEach(k=>delete log[k]); store('deutschgame:_days',log);
  }

  // Short synthesised effects, no audio files. Browsers only allow sound after a first tap or key.
  let ac=null;
  const muted=()=>load('deutschgame:_mute',false);
  function beep(notes,type='sine',vol=.08){
    if(muted()) return;
    try{
      ac=ac||new (window.AudioContext||window.webkitAudioContext)(); if(ac.state==='suspended') ac.resume();
      notes.forEach(([freq,at,len])=>{
        const o=ac.createOscillator(), g=ac.createGain(), t=ac.currentTime+at;
        o.type=type; o.frequency.value=freq; g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(.0001,t+len);
        o.connect(g).connect(ac.destination); o.start(t); o.stop(t+len);
      });
    }catch(e){}
  }

  /* ---- DG: toolkit for games that are not card decks ---------------------
     DG.page({id,title,tag,subtitle,footer}) → {root, panel, $}   page shell in #app (same look as the card games)
     DG.decks.<id>            decks registered by the loaded data files ({id,kind,items,…})
     DG.ask(deck,item,{dir})  exercise object of a card (front/back/quiz/type/explain/why/say, see KINDS)
     DG.judge(type,input)     'ok', 'no' or a hint for a free second try, type = DG.ask(…).type
     DG.tasks(deck)           [{it, cid, typing}]: everything a deck teaches, cid = progress id; DG.cid(deck,item,typing) for one card
     DG.rivals(deck,item,n)   n cards that clearly mean something else
     DG.trap(deck,item)       the false friend named on the card, or ''
     DG.progress(deckId)      seen/box/isDue/weak/grade/set/reset — shares its data with the card games
     DG.logAnswer(info)       call once per answer (daily total + streak); info {q:'spiel:<name>',id,ok,neu,sub,t,a,r} goes to the learning record (../fortschritt.js)
     DG.status(id,text,pct?)  what the tile on games/index.html shows, e.g. ('blitz','Rekord: 1240')
     DG.sound.ok/bad/combo/win(), DG.muted(), DG.muteButton(small?)
     DG.speak(text,rate?), DG.canSpeak
     DG.shuffle, esc (HTML-escape), plain (HTML → text), norm (forgiving comparison), day(offset), load, store
     ----------------------------------------------------------------------- */
  const DG=window.DG={
    decks:{},shuffle,esc,plain,norm,day,load,store,speak,canSpeak,progress,logAnswer,muted,
    tasks,cid,judge,rivals,trap,
    ask(deck,it,{dir=''}={}){
      const K=KINDS[deck.kind], x=(deck.make||K.ask)(it,{dir,deck}), t=x.type;
      if(x.quiz) x.quiz.what=x.quiz.what||(deck.what||K.what).quiz;
      if(t){ t.what=t.what||(deck.what||K.what).type; if(!t.alt){ t.accept=t.accept.concat(it.same||[]); t.alt=it.alt||[]; } }
      return x;
    },
    status:(id,text,pct)=>store('deutschgame:'+id+':status',pct==null?{text}:{text,pct}),
    sound:{
      ok:()=>beep([[660,0,.12],[880,.07,.16]]),
      bad:()=>beep([[190,0,.22]],'triangle',.12),
      combo:n=>beep([[520+40*Math.min(n||1,12),0,.1],[780+40*Math.min(n||1,12),.06,.14]]),
      win:()=>beep([[523,0,.16],[659,.12,.16],[784,.24,.16],[1047,.36,.34]])
    },
    muteButton(small){
      const b=document.createElement('button'); b.type='button'; b.className='say'; if(small) b.setAttribute('aria-label','Ton');
      const draw=()=>{ b.textContent=(muted()?'🔇':'🔊')+(small?'':muted()?' Ton aus':' Ton an'); b.setAttribute('aria-pressed',!muted()); };
      b.onclick=()=>{ store('deutschgame:_mute',!muted()); draw(); }; draw(); return b;
    },
    page(cfg){
      addCSS(); const root=document.getElementById('app');
      root.innerHTML='<a class="home" href="index.html">← Spiele</a><div class="eyebrow">Spiel · '+(cfg.tag||'Wortschatz')+'</div>'+
        '<h1>'+cfg.title+'</h1><p class="lead">'+cfg.subtitle+'</p><div class="panel" id="panel"></div>'+(cfg.footer||'');
      return {root,panel:document.getElementById('panel'),$:id=>document.getElementById(id)};
    }
  };
  window.DECK=cfg=>{
    const extra=(table,it)=>((DG.answers||{})[table]||{})[cfg.id]&&DG.answers[table][cfg.id][it.id], late=new Set((cfg.late||'').split('|'));
    cfg.items.forEach(it=>{
      if(it.q==null) it.q=it.id;
      if(late.has(it.id)) it.late=true;
      const eg=extra('hint',it), no=cfg.kind==='prep'&&extra('no',it);
      ['same','alt','opp'].forEach(k=>{ const v=extra(k,it); if(v) it[k]=v; });
      if(eg) it.eg=eg; if(no) it.no=(it.no||[]).concat(no);
    });
    store('deutschgame:'+cfg.id+':n',tasks(cfg).filter(t=>!t.typing||!t.it.extra).length);
    return DG.decks[cfg.id]=cfg;
  };

  function addCSS(){ const s=document.createElement('style'); s.textContent=CSS; document.head.prepend(s); }

  window.GAME=function(cfg){
    const {root,panel,$}=DG.page(cfg), K=KINDS[cfg.kind], KEY='deutschgame:'+cfg.id, P=progress(cfg.id), TASKS=tasks(cfg), SIZE=10, WRITE=5;
    const groups=[...new Set(cfg.items.map(it=>it.group).filter(Boolean))], cue=cfg.cue;
    const dirs=K.dirs&&[['','Gemischt'],...(cue?[[cue.dir,cue.label]]:[]),...K.dirs];
    const opts=Object.assign({topic:'',dir:''},loadMap(KEY+':opts',{}));
    if(!groups.includes(opts.topic)) opts.topic='';
    if(!dirs||!dirs.some(d=>d[0]===opts.dir)) opts.dir='';
    const box=t=>P.seen(t.cid)?P.box(t.cid):0;   // 0 = new
    const count=(n,one,many)=>n+' '+(n===1?one:many);

    // ---- which cards; how = one mode, or '' for the mixed round ----
    const pool=how=>TASKS.filter(t=>(!opts.topic||t.it.group===opts.topic)&&(opts.topic||!t.typing||!t.it.extra||box(t))&&
      (how?!K.typeTrack||t.typing===(how==='type'):t.typing||!cfg.steady||box(t)<cfg.steady));
    function mode(t){
      if(t.typing) return 'type';
      const b=box(t); return !b?(Math.random()<.5?'flash':'quiz'):b>=3&&!K.typeTrack?'type':'quiz';
    }
    function pick(how,ahead){
      const all=shuffle(pool(how)), known=all.filter(box), out=[], later=[], used=new Set(); let write=0;
      const due=(ahead?known:known.filter(t=>P.isDue(t.cid))).sort((a,b)=>box(a)-box(b));
      // A new plural or participle only comes when the word itself is known; then it goes before new words. Rarer words come last.
      const fresh=ahead?[]:all.filter(t=>!box(t)&&(how||!t.typing||t.it.noquiz||P.box(t.it.id)>1)).sort((a,b)=>b.typing-a.typing||!!a.it.late-!!b.it.late);
      for(const t of due.concat(fresh)){
        if(out.length===SIZE) break;
        let m=how||mode(t);
        if(used.has(t.it)) continue;
        if(!how&&m==='type'&&write===WRITE){ if(t.typing){ later.push(t); continue; } m='quiz'; }
        if(m==='type') write++;
        used.add(t.it); out.push({...t,mode:m,box:box(t)});
      }
      later.filter(t=>!used.has(t.it)).slice(0,SIZE-out.length).forEach(t=>out.push({...t,mode:'type',box:box(t)}));
      return shuffle(out).sort((a,b)=>(a.mode==='type')-(b.mode==='type'));   // writing at the end: the keyboard of the phone opens only once
    }
    // Direction of a card: the chosen one; in a mixed round recognise first, then produce.
    function dir(card){
      if(card.mode==='type') return cue&&(opts.dir===cue.dir||(!opts.dir&&cue.at.includes(card.box)))?cue.dir:'en';
      return opts.dir||(cue&&cue.of(card.it)&&cue.at.includes(card.box)?cue.dir:card.box>1?'en':'de');
    }

    // ---- screens ----
    let round=null, timer=0, keys=null, shown=0;
    // The second tap of a double tap must not hit a button of the screen that has just appeared.
    panel.addEventListener('click',e=>{ if(Date.now()-shown<300){ e.preventDefault(); e.stopPropagation(); } },true);
    function screen(html,playing){
      clearTimeout(timer); keys=null; if(canSpeak) speechSynthesis.cancel();
      const old=[...panel.childNodes]; panel.insertAdjacentHTML('beforeend','<div>'+html+'</div>');
      // Focus the new field before the old one goes, so that the keyboard of the phone stays open.
      const field=panel.lastChild.querySelector('#in'); if(field) field.focus({preventScroll:true});
      old.forEach(n=>n.remove()); root.classList.toggle('round',!!playing); scrollTo(0,0); shown=Date.now();
    }
    function home(back){
      round=null; const next=pick(''), dates=pool('').map(t=>P.due(t.cid)).filter(d=>d>day()).sort(), old=next.filter(c=>c.box).length, fresh=next.length-old;
      const all=pool(''), due=all.filter(t=>P.isDue(t.cid)).length;
      const plan=next.length?count(next.length,'Karte','Karten')+': '+[old&&count(old,'Wiederholung','Wiederholungen'),fresh&&fresh+' neue'].filter(Boolean).join(', ')
        :'Für heute ist alles erledigt 🎉'+(dates[0]?' Weiter geht es '+(dates[0]===day(1)?'morgen':'am '+dates[0].split('-').reverse().slice(0,2).map(Number).join('.')+'.')+'.':'');
      screen('<button class="go" id="go">▶ '+(next.length?'Runde starten':'Trotzdem weiterüben')+'<small>'+plan+'</small></button>'+
        '<div class="prog">'+[false,true].map(typing=>{
          const l=TASKS.filter(t=>t.typing===typing&&(!typing||!t.it.extra||box(t))); if(!l.length) return '';
          return '<span>'+(K.tracks?K.tracks[+typing]:'Gemeistert')+'</span><span class="track"><i style="width:'+(100*l.reduce((s,t)=>s+Math.min(Math.max(box(t)-1,0),MASTERED-1),0)/((MASTERED-1)*l.length)).toFixed(1)+'%"></i></span><span>'+l.filter(t=>box(t)>=MASTERED).length+' / '+l.length+'</span>'; }).join('')+'</div>'+
        '<p class="due">Heute fällig: '+due+' · Neu: '+all.filter(t=>!box(t)).length+'</p>'+
        '<h2 class="sub">Oder nur eins davon</h2><div class="tabs">'+[['flash','🃏','Karten'],['quiz','✅','Quiz'],['type','⌨️','Schreiben'],['browse','📖','Liste']].map(([m,i,t])=>'<button type="button" data-m="'+m+'"><span>'+i+'</span>'+t+'</button>').join('')+'</div>'+
        '<div class="controls">'+(groups.length>1?'<label>Thema<select id="topic"><option value="">Alle Themen ('+cfg.items.length+')</option>'+groups.map(g=>
          '<option value="'+esc(g)+'">'+esc(g)+' ('+cfg.items.filter(it=>it.group===g).length+')</option>').join('')+'</select></label>':'')+
        (dirs?'<label>Richtung<select id="dir">'+dirs.map(([v,t])=>'<option value="'+v+'">'+t+'</option>').join('')+'</select></label>':'')+'</div>'+(cfg.tip?'<div class="note">'+cfg.tip+'</div>':''));
      panel.lastChild.appendChild(DG.muteButton());
      ['topic','dir'].forEach(k=>{ if($(k)){ $(k).value=opts[k]; $(k).onchange=e=>{ opts[k]=e.target.value; store(KEY+':opts',opts); home(); $(k).focus({preventScroll:true}); }; } });
      $('go').onclick=()=>start(next.length?next:pick('',true),''); if(back===true) $('go').focus({preventScroll:true});
      panel.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{ const m=b.dataset.m; if(m==='browse') return browse(); const l=pick(m); start(l.length?l:pick(m,true),m); });
      keys=e=>{ if(e.key==='Enter'){ $('go').click(); return true; } };
    }

    // ---- one round: how = its mode or ''; every card has its own mode ----
    function start(cards,how){
      round={how,n:cards.length,queue:cards,i:0,marks:[],streak:0,up:0,missed:[]}; show();
    }
    function next(){ if(round){ round.i++; show(); } }
    function show(){
      const card=round.queue[round.i]; if(!card) return finish();
      const x=DG.ask(cfg,card.it,{dir:dir(card)});
      ({flash:showFlash,quiz:x.place?showPlace:showQuiz,type:showType})[card.mode](card,x);
      const m=DG.muteButton(true); panel.querySelector('.bar2').appendChild(m); $('quit').onclick=()=>home(true); score(card);
    }
    const bar=card=>'<div class="bar2"><button type="button" class="skip" id="quit">✕ Beenden</button><span>'+(card.retry?'<span class="re">↻ nochmal</span>':(round.marks.length+1)+' / '+round.n)+'<span id="score"></span></span></div><div class="dots" id="dots" aria-hidden="true"></div>';
    function score(card){
      $('score').textContent=round.streak>2?' · 🔥 '+round.streak:'';
      $('dots').innerHTML=Array.from({length:round.n},(_,i)=>{ const m=round.marks[i]; return '<i class="'+(m||(card&&!card.retry&&i===round.marks.length?'now':''))+'">'+({ok:'✓',no:'✗'}[m]||'')+'</i>'; }).join('');
    }
    // One answer: x = exercise, sub = kind of exercise, t question, a given, r right answer (HTML) for the learning record.
    function grade(card,ok,sub,t,a,r){
      const again=card.retry||0, was=box(card);
      logAnswer({q:'karten:'+cfg.id,id:card.cid,ok,neu:!again,sub,t,a,r});
      if(ok){ if(!again){ P.grade(card.cid,true,true); if(box(card)>was) round.up++; } round.streak++; }
      else{
        P.grade(card.cid,false); round.streak=0; if(!again) round.missed.push(card.it);
        // comes back up to twice, a flashcard as a quiz
        if(again<2) round.queue.splice(Math.min(round.i+4,round.queue.length),0,{...card,retry:again+1,mode:card.mode==='flash'&&!round.how?'quiz':card.mode});
      }
      if(!again) round.marks.push(ok?'ok':'no');
      score(); ok?round.streak>2?DG.sound.combo(round.streak):DG.sound.ok():DG.sound.bad();
    }
    function sayButton(text){
      const b=document.createElement('button'); b.className='say'; b.type='button'; b.textContent='🔊 Anhören';
      b.onclick=e=>{e.stopPropagation();clearTimeout(timer);speak(text);}; return b;
    }
    // A right answer moves on by itself, sooner if there is little to read; a wrong one waits for you. button = existing „Weiter“ button.
    function feedback(ok,html,say,button){
      const fb=$('fb'); fb.className='fb show '+(ok?'ok':'no'); fb.innerHTML=(ok?'✓ ':'✗ ')+html;
      if(canSpeak&&say){ fb.appendChild(document.createElement('br')); fb.appendChild(sayButton(say)); }
      if(!button){ fb.insertAdjacentHTML('afterend','<div class="btns"><button type="button" class="main" id="next">Weiter →</button></div>'); button=$('next'); button.focus({preventScroll:true}); button.onclick=next; }
      shown=Date.now(); button.scrollIntoView({block:'nearest'}); fb.scrollIntoView({block:'nearest'});
      if(ok) timer=setTimeout(next,plain(html).length>45?2500:900);
      keys=e=>{ if(e.key==='Enter'||e.key===' '){ if(Date.now()-shown>300) next(); return true; } };
    }

    function showFlash(card,x){
      screen(bar(card)+'<button type="button" class="fc" id="card"><span>'+(x.frontSub&&!x.long?'<span class="small">'+x.frontSub+'</span><br>':'')+'<span class="q'+(x.long?' long':'')+'">'+x.front+'</span>'+
        (x.frontSub&&x.long?'<br><span class="small">'+x.frontSub+'</span>':'')+'<br><span class="tap">Tippen zum Umdrehen</span></span></button>',true);
      const flip=()=>{
        const back=document.createElement('div'); back.className='fc'; back.innerHTML='<div>'+x.back+'</div>';
        if(canSpeak&&x.say) back.firstChild.appendChild(sayButton(x.say));
        $('card').replaceWith(back); shown=Date.now();
        back.insertAdjacentHTML('afterend','<div class="btns"><button type="button" class="again">❌ Nochmal</button><button type="button" class="got">✅ Gewusst</button></div>');
        const answer=ok=>{ if(Date.now()-shown<300) return; grade(card,ok,'flash','Karte: '+x.front,'nicht gewusst',x.quiz&&(x.quiz.opts.find(o=>o.ok)||{}).t||x.explain); next(); };
        panel.querySelector('.again').onclick=()=>answer(false); panel.querySelector('.got').onclick=()=>answer(true);
        keys=e=>{ if(e.key==='1'||e.key==='ArrowLeft'){answer(false);return true;} if(e.key==='2'||e.key==='ArrowRight'){answer(true);return true;} };
      };
      $('card').onclick=flip;
      keys=e=>{ if(e.key===' '||e.key==='Enter'){ flip(); return true; } };
    }

    const prompt=(what,z,long)=>'<p class="what">'+what+'</p><div class="q-prompt'+(long||plain(z.prompt).length>34?' long':'')+'">'+z.prompt+'</div><p class="q-sub">'+(z.sub||'')+'</p>';
    const FB='<div class="fb" id="fb" role="status" aria-live="polite"></div>';
    function showQuiz(card,x){
      const z=x.quiz;
      screen(bar(card)+prompt(z.what,z,x.long)+'<div class="opts'+(z.row?' row':'')+'" id="opts">'+z.opts.map((o,i)=>'<button type="button" class="opt'+(o.tint?' tint" style="--t:var(--'+o.tint+')"':'"')+'><kbd>'+(i+1)+'</kbd>'+o.t+'</button>').join('')+'</div>'+FB,true);
      const buttons=[...$('opts').children];
      const choose=i=>{
        const o=z.opts[i]; if(!o||buttons[i].disabled) return;
        buttons.forEach((b,j)=>{ b.disabled=true; if(z.opts[j].ok){ b.classList.add('correct'); b.append(' ✓'); } }); if(!o.ok){ buttons[i].classList.add('wrong'); buttons[i].append(' ✗'); }   // a sign, not colour alone
        grade(card,o.ok,'quiz',z.what+' '+z.prompt+(z.sub&&cfg.kind!=='konn'?' ('+z.sub+')':''),o.t,z.opts.find(y=>y.ok).t);
        const why=!o.ok&&x.why?x.why(o.t):''; feedback(o.ok,x.explain+(why?'<br>'+why:''),x.say);
      };
      buttons.forEach((b,i)=>b.onclick=()=>choose(i));
      keys=e=>{ if(/^[1-9]$/.test(e.key)){ choose(+e.key-1); return true; } };
    }

    function showPlace(card,x){
      const z=x.place, last=z.words.length, dot=z.end==='.', spot=i=>'<button type="button" aria-label="Platz '+(i+1)+', nach „'+(i?z.words[i-1]:z.word)+'“">'+(i+1)+'</button>';
      screen(bar(card)+prompt('Wohin mit dem Verb?',{prompt:'<b>'+z.verb+'</b>',sub:z.main.replace(' '+z.verb+' ',' <b>'+z.verb+'</b> ')})+
        '<div class="place" id="opts">'+(z.before?'<span class="all">'+z.before+'</span>':'')+'<span class="part"><b>'+z.word+'</b>'+spot(0)+'</span>'+z.words.map((w,i)=>'<span class="part">'+w+spot(i+1)+(dot&&i+1===last?'.':'')+'</span>').join('')+(dot?'':'<span class="all">'+z.end.replace(/^, /,'… ')+'</span>')+'</div>'+FB,true);
      const spots=[...$('opts').querySelectorAll('button')];
      const choose=i=>{
        if(!spots[i]||spots[i].disabled) return; const ok=i===z.right;
        spots.forEach((b,j)=>{ b.disabled=true; b.className=j===z.right?'correct':j===i?'wrong':'rest'; if(b.className!=='rest') b.textContent=z.verb; });
        grade(card,ok,'verbplatz','Wohin mit dem Verb „'+z.verb+'“? '+z.before+z.word+' … '+z.words.join(' … ')+' …'+(dot?'':z.end),z.text(i,w=>'<b>'+w+'</b>'),z.text(z.right,w=>'<b>'+w+'</b>'));
        feedback(ok,z.explain,x.say&&plain(z.text(z.right)));
      };
      spots.forEach((b,i)=>b.onclick=()=>choose(i));
      keys=e=>{ if(/^[1-9]$/.test(e.key)){ choose(+e.key-1); return true; } };
    }

    function showType(card,x){
      const t=x.type; let given=null;
      screen(bar(card)+prompt(t.what+':',t)+'<form class="typed" id="form"><input id="in" aria-label="'+t.what+'" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="de" enterkeyhint="go">'+
        '<button id="check">Prüfen</button></form><button type="button" class="skip" id="skip">Weiß ich nicht</button>'+FB,true);
      const input=$('in'), check=$('check');
      // The field keeps the focus after the answer: the keyboard stays open, and Enter goes on.
      const done=(ok,html)=>{ given=input.value; check.textContent='Weiter →'; check.id='next'; $('skip').remove(); grade(card,ok,'type',t.what+': '+t.prompt,html===''?'':esc(given),t.accept[0]); feedback(ok,(html||'')+x.explain,x.say,check); };
      check.onmousedown=e=>e.preventDefault();
      input.oninput=()=>{ if(given!==null) input.value=given; };
      input.onkeydown=e=>{ if(e.key==='Enter'&&e.repeat) e.preventDefault(); };
      $('form').onsubmit=e=>{
        e.preventDefault(); if(given!==null){ if(Date.now()-shown>300) next(); return; }
        if(!norm(input.value)) return; const r=judge(t,input.value);
        if(r==='ok') return done(true,null);
        if(r==='no') return done(false,'Deine Antwort: <s>'+esc(input.value)+'</s><br>');
        const fb=$('fb'); fb.className='fb show hint'; fb.textContent=r; input.select();
      };
      $('skip').onclick=()=>{ input.value=''; done(false,''); };
    }

    function finish(){
      const r=round, right=r.marks.filter(m=>m==='ok').length, part=right/r.n, more=pick(r.how), all=pool(r.how);
      const today=all.filter(t=>P.isDue(t.cid)).length, soon=all.filter(t=>P.due(t.cid)===day(1)).length;
      if(part>=.8) DG.sound.win();
      screen('<div class="end"><div class="score">'+right+' / '+r.n+'</div><b>'+(part===1?'🏆 Fehlerfrei!':part>=.8?'💪 Stark!':part>=.5?'📈 Guter Fortschritt.':'🌱 Dranbleiben: Genau diese Karten kommen gleich wieder.')+'</b><br>'+
        '<ul class="sum"><li>⬆️ '+count(r.up,'Karte','Karten')+' eine Stufe höher</li>'+(today?'<li>🔁 '+count(today,'Karte','Karten')+' heute noch fällig</li>':'')+'<li>📅 '+count(soon,'Karte','Karten')+' morgen dran</li></ul></div>'+
        (r.missed.length?'<div class="missed"><h3>Schau dir diese nochmal an</h3>'+r.missed.map(it=>listRow(it)).join('')+'</div>':'')+
        '<div class="btns"><button type="button" id="over">Übersicht</button><button type="button" class="main" id="more">'+(more.length?'Noch eine Runde →':'Trotzdem weiterüben')+'</button></div>',true);
      $('over').onclick=()=>home(true); $('more').onclick=()=>start(more.length?more:pick(r.how,true),r.how); $('more').focus({preventScroll:true});
    }

    // ---- Liste ----
    const known=it=>box(TASKS.find(t=>t.it===it));
    function listRow(it,level){
      if(!K.row) return cfg.row(it);
      const [l,r]=K.row(it), b=known(it);
      return '<div class="row-item"><span>'+(level?'<span class="lv" title="Stufe '+b+' von 5"><i>'+'●'.repeat(b)+'</i>'+'●'.repeat(5-b)+'</span> ':'')+l+'</span><span class="r">'+r+'</span></div>';
    }
    function browse(){
      const list=cfg.items.filter(it=>!opts.topic||it.group===opts.topic), note=cfg.browseNote?'<div class="note">'+cfg.browseNote+'</div>':'';
      screen('<div class="bar2"><button type="button" class="skip" id="quit">← Zurück</button><span>'+esc(opts.topic||'Alle Themen')+'</span></div>'+(cfg.browse?cfg.browse(known)+note:
        '<input class="search" id="search" type="search" placeholder="Suchen (Deutsch oder Englisch) …" aria-label="Liste durchsuchen">'+(K.legend?'<div class="legend">'+K.legend+'</div>':'')+note+
        (groups.length?groups.filter(g=>!opts.topic||g===opts.topic):[undefined]).map(g=>'<div class="browse">'+(g?'<h3>'+g+'</h3>':'')+list.filter(it=>it.group===g).map(it=>listRow(it,true)).join('')+'</div>').join(''))+
        '<button type="button" class="skip" id="reset">Fortschritt für dieses Spiel zurücksetzen</button>',true);
      $('quit').onclick=()=>home(true);
      $('reset').onclick=()=>{ if(confirm('Fortschritt für dieses Spiel wirklich zurücksetzen?')){ P.reset(); home(true); } };
      if($('search')) $('search').oninput=e=>{
        const v=norm(e.target.value);
        panel.querySelectorAll('.browse').forEach(s=>{
          let any=false;
          s.querySelectorAll('.row-item').forEach(r=>{ const hit=!v||norm(r.textContent).includes(v); r.style.display=hit?'':'none'; any=any||hit; });
          s.style.display=any?'':'none';
        });
      };
    }

    // ---- keyboard: 1–4 answer, space/enter flip or continue, ←/→ rate a card, Esc back ----
    document.addEventListener('keydown',e=>{
      if(e.ctrlKey||e.metaKey||e.altKey||e.repeat) return;
      if(e.key==='Escape'&&root.classList.contains('round')) return home(true);
      const tag=e.target.tagName;
      if(!keys||tag==='INPUT'||tag==='SELECT') return;
      if((tag==='BUTTON'||tag==='A')&&(e.key==='Enter'||e.key===' ')) return;   // the focused button handles it
      if(keys(e)) e.preventDefault();
    });

    home();
  };
})();
