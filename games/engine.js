/* ===========================================================================
   Mini-game engine for the German learning workspace.
   Card games:  data/<name>.js registers a deck with DECK({...}); the page runs GAME(DG.decks.<id>).
   Other games: build their own play area on the DG toolkit (documented at DG below) and can use
                any deck by loading its data file.

   Modes: Karteikarten (flash) · Quiz · Schreiben (type) · Liste (browse)
   Spaced repetition: 5 Leitner boxes with real intervals. A card you know comes
   back after 1, 3, 7, then 21 days; a card you miss comes back in the same round
   and stays due today.

   Storage (localStorage, per game id):
     deutschgame:<id>        {cardId: box}          (same format since v1 — keep it!)
     deutschgame:<id>:due    {cardId: 'YYYY-MM-DD'} (missing entry = due now)
     deutschgame:<id>:n      number of cards        (read by games/index.html)
     deutschgame:<id>:opts   {topic, dir}
     deutschgame:<id>:status {text, pct?}           (tile text of non-card games, see DG.status)
     deutschgame:_days       {'YYYY-MM-DD': answers} (for the streak)
     deutschgame:_mute       true = sound effects off
   Card ids are therefore permanent: never rename one, or its progress is lost.
   Typing exercises that test a different skill (plural, Partizip II) keep their
   own progress under "<cardId>#<track>".

   To add a card game: data/<name>.js with DECK({id, kind, title, subtitle, items, …}) plus a page.
   Kinds and the item fields they expect are documented at KINDS below.
   After changing this file or a data file, bump ?v=N in every game page (browsers cache them).
   =========================================================================== */
(function(){
  'use strict';
  const CSS = `
  :root{--ink:#1a1a2e;--muted:#5b6172;--line:#e6e9f2;--bg:#fff;--page:#eef0f7;--accent:#1f5fb0;
    --der:#1f5fb0;--die:#c0392b;--das:#1d7a46;--haben:#1d7a46;--sein:#b8521a;--good:#1d7a46;--good-bg:#e7f5ec;--bad:#c0392b;--bad-bg:#fbeaea;--warm:#b8521a;}
  *{box-sizing:border-box}
  body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
    color:var(--ink);background:var(--page);margin:0;line-height:1.6;-webkit-text-size-adjust:100%;}
  #app{max-width:680px;margin:0 auto;padding:20px 16px 70px;}
  button,select,input{font:inherit;color:inherit;}
  :focus-visible{outline:3px solid var(--focus,rgba(31,95,176,.45));outline-offset:2px;}
  .home{display:inline-block;margin-bottom:6px;font-size:.85rem;color:var(--accent);text-decoration:none;}
  .eyebrow{color:var(--warm);font-weight:700;letter-spacing:.08em;text-transform:uppercase;font-size:.8rem;}
  h1{font-size:1.7rem;margin:.1em 0 .1em;line-height:1.2;}
  .lead{color:var(--muted);margin:.2em 0 14px;}
  .stats{background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:10px 14px;margin-bottom:12px;font-size:.9rem;}
  .stats .top{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-weight:600;}
  .stats .barwrap{flex:1;min-width:110px;height:9px;background:var(--off,#e9ecf5);border-radius:6px;overflow:hidden;}
  .stats .bar{height:100%;background:linear-gradient(90deg,var(--accent),var(--das));width:0;transition:width .3s;}
  .stats button{border:0;background:none;padding:4px 0;cursor:pointer;color:var(--muted);font-size:.82rem;}
  .stats button:hover{color:var(--ink);text-decoration:underline;}
  .stats .today{color:var(--muted);font-size:.84rem;margin-top:2px;}
  .tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:10px;}
  .tabs button{font-weight:700;cursor:pointer;border:1.5px solid var(--line);background:var(--field,#fff);
    color:var(--muted);padding:9px 4px;border-radius:10px;font-size:.9rem;line-height:1.3;}
  .tabs button span{display:block;font-size:1.05rem;}
  .tabs button[aria-pressed=true]{background:var(--accent);color:var(--on,#fff);border-color:var(--accent);}
  .controls{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;}
  .controls label{flex:1 1 200px;font-size:.8rem;font-weight:700;color:var(--muted);}
  .controls select{display:block;width:100%;margin-top:2px;padding:9px 10px;border:1.5px solid var(--edge,var(--line));border-radius:10px;
    background:var(--field,#fff);color:var(--ink);font-size:1rem;font-weight:600;}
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
  .counter .re{color:var(--warm);font-weight:700;}
  .q-prompt{font-size:1.45rem;font-weight:800;text-align:center;margin:6px 0 4px;line-height:1.35;overflow-wrap:anywhere;}
  .q-prompt.long{font-size:1.2rem;font-weight:700;}
  .q-sub{text-align:center;color:var(--muted);margin:0 0 14px;font-size:.95rem;}
  .gap{display:inline-block;min-width:3.2em;border-bottom:2.5px dashed var(--edge,#9aa6c4);}
  .opts{display:flex;flex-direction:column;gap:8px;}
  .opts.row{flex-direction:row;} .opts.row button{flex:1;text-align:center;}
  button.opt{cursor:pointer;border:1.5px solid var(--line);background:var(--field,#fff);padding:12px;border-radius:10px;font-weight:700;text-align:left;}
  button.opt:hover:enabled{border-color:var(--accent);} button.opt:disabled{cursor:default;opacity:1;}
  button.opt kbd{font:inherit;font-size:.8rem;font-weight:700;color:var(--faint,#9aa1b5);margin-right:8px;}
  @media (hover:none){button.opt kbd{display:none}}
  button.opt.correct{background:var(--good-bg);border-color:var(--good)!important;color:var(--good)!important;}
  button.opt.wrong{background:var(--bad-bg);border-color:var(--bad)!important;color:var(--bad)!important;}
  .typed{display:flex;gap:8px;}
  .typed input{flex:1;min-width:0;padding:12px;border:1.5px solid var(--edge,#cfd5e6);border-radius:10px;font-size:1.1rem;font-weight:600;}
  .typed button{border:0;background:var(--accent);color:var(--on,#fff);font-weight:700;border-radius:10px;padding:0 16px;cursor:pointer;}
  .skip{border:0;background:none;color:var(--muted);text-decoration:underline;cursor:pointer;font-size:.88rem;padding:8px 0;}
  .fb{margin-top:12px;font-size:.96rem;padding:10px 12px;border-radius:8px;display:none;text-align:center;overflow-wrap:anywhere;}
  .fb.show{display:block;} .fb.ok{background:var(--good-bg);color:var(--good-ink,#155e34);} .fb.no{background:var(--bad-bg);color:var(--bad-ink,#922);}
  .fb.hint{background:var(--tip,#fffaf0);color:var(--tip-ink,#6b5a2a);}
  .end{text-align:center;padding:10px 0;} .end .score{font-size:2.1rem;font-weight:800;line-height:1.2;}
  .missed{text-align:left;margin:16px 0 4px;} .missed h3,.browse h3{margin:14px 0 6px;font-size:.86rem;color:var(--muted);text-transform:uppercase;letter-spacing:.05em;}
  .search{width:100%;padding:10px 12px;border:1.5px solid var(--edge,var(--line));border-radius:10px;margin-bottom:8px;}
  .row-item{display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-bottom:1px solid var(--line);font-size:.95rem;}
  .row-item>span{min-width:0;overflow-wrap:anywhere;hyphens:auto;}
  .row-item .a{font-weight:700;} .row-item .r{color:var(--muted);text-align:right;}
  .row-item .a.der{color:var(--der)} .row-item .a.die{color:var(--die)} .row-item .a.das{color:var(--das)}
  .row-item .a.haben{color:var(--haben)} .row-item .a.sein{color:var(--sein)}
  .lv{display:inline-block;width:3.1em;font-size:.6rem;letter-spacing:1px;color:var(--star,#c3c9da);vertical-align:middle;} .lv i{color:var(--das);font-style:normal;}
  .legend{font-size:.85rem;color:var(--muted);margin:2px 0 12px;}
  .note{background:var(--tip,#fffaf0);border-left:4px solid #e0a72e;padding:9px 13px;border-radius:6px;font-size:.9rem;margin-top:14px;}
  footer{margin-top:22px;color:var(--muted);font-size:.82rem;text-align:center;} footer a{color:var(--accent);}
  .gamenav{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin:22px 0 4px;padding-top:14px;
    border-top:1px solid var(--line);font-size:.9rem;font-weight:600;} .gamenav a{color:var(--accent);text-decoration:none;}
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
  const senses=s=>s.replace(/\([^)]*\)/g,'').split(/[,;/]/).map(x=>x.trim().replace(/^to /,'').toLowerCase()).filter(Boolean);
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
     ask(it, ctx) turns a card into one exercise:
       front / back   flashcard HTML (long:true = smaller text)
       quiz           {prompt, sub?, opts:[{t,ok,tint?}], row?}
       type           {prompt, sub?, accept:[…], other?(input)→bool} or null
       explain        HTML shown after an answer
       say            German text for the 🔊 button
     canType(it), row(it) → [left, right] and legend serve the other tabs.
     typeTrack: name of a separate progress track for the typing mode.
     okMs: how long a correct answer stays on screen.

     Any card can also carry (usually from data/answers.js): same = other spellings that are right when typing,
     alt = other words that fit the gap (right if they match the hint on screen, else a free second try).

     Item fields per kind (all need id; group = topic):
       gender   id = noun, a = der/die/das, pl = plural or null, en, hint?
       meaning  q = German, a = English, sub?, ex?
       prep     v = verb, p = preposition, a = Akkusativ/Dativ, en, ex, no? = other valid "prep + Fall"
       aux      q = infinitive, a = haben/sein, pp, praet, en, note?, noquiz?, eg? = example that rules the other verb out
       cloze    q = sentence with ___, a = solution, d = [wrong…], en, note?
       konn     q = connector, t = word-order type, en, s = sentence with ___, d = [wrong…], note?
       gen      anything; cfg.make(it) must return the ask() object, cfg.browse(box) the Liste HTML
     ----------------------------------------------------------------------- */
  const TWO_WAY=['an','auf','hinter','in','neben','über','unter','vor','zwischen'];
  const ORDER={
    null:'Position 0 → Wortstellung bleibt normal',
    sub:'Nebensatz → Verb ans Ende',
    adv:'Position 1 → danach kommt direkt das Verb',
    inf:'Infinitivgruppe → „zu“ + Infinitiv ans Ende',
    duo:'zweiteiliger Konnektor'
  };
  const four=(right,wrong)=>shuffle([{t:right,ok:true}].concat(wrong.map(t=>({t,ok:false}))));

  const KINDS={
    gender:{
      typeTrack:'pl', okMs:900, canType:it=>!!it.pl,
      typeTask:'Schreib den Plural',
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
      dirs:[['de','Deutsch → Englisch'],['en','Englisch → Deutsch']], okMs:900, canType:()=>true,
      typeTask:'Schreib das deutsche Wort',
      ask(it,ctx){
        const extra=(it.sub?'<div class="small">'+it.sub+'</div>':'')+(it.ex?'<div class="ex">'+it.ex+'</div>':'');
        const toEn=ctx.dir!=='en';
        // Same topic first: those are the words you actually confuse.
        const rivals=shuffle(ctx.items).filter(x=>x!==it&&x.q!==it.q&&!sameSense(x.a,it.a)).sort((x,y)=>(y.group===it.group)-(x.group===it.group));
        const wrong=[];
        for(const r of rivals){
          if(wrong.length===3) break;
          if(!wrong.some(w=>toEn?sameSense(w.a,r.a):w.q===r.q)) wrong.push(r);
        }
        return {front:toEn?it.q:en(it.a),
          back:'<div class="big">'+it.q+'</div><div class="mid">'+en(it.a)+'</div>'+extra,
          quiz:{prompt:toEn?it.q:en(it.a),opts:toEn?four(it.a,wrong.map(x=>x.a)):four(it.q,wrong.map(x=>x.q))},
          type:{prompt:en(it.a),sub:'Tipp: '+shape(it.q),accept:[it.q,bare(it.q)],
            other:v=>ctx.items.some(x=>x!==it&&x.a.split(', ').some(s=>it.a.split(', ').includes(s))&&[norm(x.q),norm(bare(x.q))].includes(v))},
          explain:'<b>'+it.q+'</b> = '+en(it.a)+(it.sub?' · '+it.sub:'')+(it.ex?'<br><i>'+it.ex+'</i>':''),
          say:it.q+(it.ex?'. '+plain(it.ex):'')};
      },
      row:it=>['<span class="a">'+it.q+'</span>',en(it.a)+(it.sub?' · '+it.sub:'')+(it.ex?'<br><i>'+it.ex+'</i>':'')]
    },

    prep:{
      okMs:1500, canType:()=>true, typeTask:'Schreib die Präposition',
      ask(it,ctx){
        const kurz=c=>c==='Akkusativ'?'Akk':'Dat', right=it.p+' + '+kurz(it.a), wrong=[];
        // For two-way prepositions the wrong case is always on offer — that's the hard part.
        const other=it.p+' + '+(it.a==='Akkusativ'?'Dat':'Akk');
        if(TWO_WAY.includes(it.p)&&!(it.no||[]).includes(other)) wrong.push(other);
        shuffle(ctx.items).forEach(x=>{
          const t=x.p+' + '+kurz(x.a);
          if(wrong.length<3&&x.p!==it.p&&!wrong.includes(t)&&!(it.no||[]).includes(t)&&!wrong.some(w=>w.split(' ')[0]===x.p)) wrong.push(t);
        });
        const full='<b>'+it.v+' '+it.p+'</b> + '+it.a;
        return {front:it.v+' <span class="gap">&nbsp;</span>',frontSub:en(it.en),
          back:'<div class="big">'+it.v+' '+it.p+'</div><div class="mid">+ '+it.a+'</div><div class="small">'+en(it.en)+'</div><div class="ex">'+it.ex+'</div>',
          quiz:{prompt:it.v+' <span class="gap">&nbsp;</span>',sub:en(it.en),opts:four(right,wrong)},
          type:{prompt:it.v+' <span class="gap">&nbsp;</span> (+ '+kurz(it.a)+')',sub:en(it.en),accept:[it.p]},
          explain:full+' — '+en(it.en)+'<br><i>'+it.ex+'</i>',say:it.v+' '+it.p+'. '+it.ex};
      },
      row:it=>['<span class="a">'+it.v+' '+it.p+'</span> + '+it.a,en(it.en)+'<br><i>'+it.ex+'</i>']
    },

    aux:{
      typeTrack:'pp', okMs:1200, canType:()=>true, typeTask:'Schreib das Partizip II',
      ask(it){
        const h=it.a==='haben'?'hat':'ist';
        const back='<div class="big"><span class="art '+it.a+'">'+h+'</span> '+it.pp+'</div><div class="mid">Präteritum: '+it.praet+
          '</div><div class="small">'+en(it.en)+'</div>'+(it.note?'<div class="small">'+it.note+'</div>':'');
        return {front:it.q,back,
          quiz:{prompt:it.q,sub:en(it.en)+(it.eg?' · '+it.eg:''),row:true,opts:['haben','sein'].map(x=>({t:x,ok:x===it.a,tint:x}))},
          type:{prompt:it.q+' → <span class="gap">&nbsp;</span>',sub:en(it.en),accept:[it.pp,h+' '+it.pp]},
          explain:'<b>'+it.q+'</b> → '+h+' '+it.pp+' · Prät. '+it.praet+' — '+en(it.en)+(it.note?'<br>'+it.note:''),
          say:it.q+', '+it.praet+', '+h+' '+it.pp};
      },
      row:it=>['<span class="a '+it.a+'">'+it.q+'</span>',(it.a==='haben'?'hat':'ist')+' '+it.pp+' · '+it.praet+' · '+en(it.en)+(it.note?'<br>'+it.note:'')],
      legend:'<b style="color:var(--haben)">haben</b> = die meisten Verben · <b style="color:var(--sein)">sein</b> = Bewegung A→B &amp; Zustandsänderung'
    },

    cloze:{
      okMs:1800, canType:()=>true, typeTask:'Schreib das fehlende Wort',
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
      okMs:2200, canType:()=>true, typeTask:'Schreib den Konnektor',
      ask(it){
        const info=(it.note||ORDER[it.t]);
        return {front:it.q,
          back:'<div class="big">'+it.q+'</div><div class="mid">'+en(it.en)+'</div><div class="small">'+info+'</div><div class="ex">'+fill(it.s,it.a||it.q)+'</div>',
          quiz:{prompt:gap(it.s),sub:'Achte auf Bedeutung <b>und</b> Verbposition.',opts:four(it.a||it.q,it.d)},
          type:{prompt:gap(it.s),sub:en(it.en)+' · Tipp: '+shape(it.a||it.q),accept:[it.a||it.q]},
          explain:fill(it.s,it.a||it.q)+'<br><b>'+it.q+'</b> = '+en(it.en)+' · '+info,say:it.s.replace('___',it.a||it.q)};
      },
      row:it=>['<span class="a">'+it.q+'</span><br>'+en(it.en),(it.note||ORDER[it.t])+'<br><i>'+fill(it.s,it.a||it.q)+'</i>']
    },

    gen:{ okMs:1800, canType:()=>true, typeTask:'Schreib Artikelwort und Adjektiv' }
  };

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
      grade(cid,ok){
        if(!ok) P.set(cid,1);
        else if(!P.seen(cid)||P.isDue(cid)) P.set(cid,Math.min(5,P.box(cid)+1));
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
     DG.ask(deck,item,{dir})  exercise object of a card (front/back/quiz/type/explain/say, see KINDS)
     DG.canType(deck,item)    can this card be asked in writing?   DG.cid(deck,item,typing) progress id of a card
     DG.progress(deckId)      seen/box/isDue/weak/grade/set/reset — shares its data with the card games
     DG.logAnswer(info)       call once per answer (daily total + streak); info {q:'spiel:<name>',id,ok,neu,sub,t,a,r} goes to the learning record (../fortschritt.js)
     DG.status(id,text,pct?)  what the tile on games/index.html shows, e.g. ('blitz','Rekord: 1240')
     DG.sound.ok/bad/combo/win(), DG.muted(), DG.muteButton()
     DG.speak(text,rate?), DG.canSpeak
     DG.shuffle, esc (HTML-escape), plain (HTML → text), norm (forgiving comparison), day(offset), load, store
     ----------------------------------------------------------------------- */
  const DG=window.DG={
    decks:{},shuffle,esc,plain,norm,day,load,store,speak,canSpeak,progress,logAnswer,muted,
    ask:(deck,it,ctx={})=>(deck.kind==='gen'?deck.make:KINDS[deck.kind].ask)(it,{dir:ctx.dir||'',items:deck.items}),
    canType:(deck,it)=>KINDS[deck.kind].canType(it),
    cid:(deck,it,typing)=>it.id+(typing&&KINDS[deck.kind].typeTrack?'#'+KINDS[deck.kind].typeTrack:''),
    status:(id,text,pct)=>store('deutschgame:'+id+':status',pct==null?{text}:{text,pct}),
    sound:{
      ok:()=>beep([[660,0,.12],[880,.07,.16]]),
      bad:()=>beep([[190,0,.22]],'triangle',.12),
      combo:n=>beep([[520+40*Math.min(n||1,12),0,.1],[780+40*Math.min(n||1,12),.06,.14]]),
      win:()=>beep([[523,0,.16],[659,.12,.16],[784,.24,.16],[1047,.36,.34]])
    },
    muteButton(){
      const b=document.createElement('button'); b.type='button'; b.className='say';
      const draw=()=>{ b.textContent=muted()?'🔇 Ton aus':'🔊 Ton an'; b.setAttribute('aria-pressed',!muted()); };
      b.onclick=()=>{ store('deutschgame:_mute',!muted()); draw(); }; draw(); return b;
    },
    page(cfg){
      addCSS(); const root=document.getElementById('app');
      root.innerHTML=head(cfg)+'<div class="panel" id="panel"></div>'+(cfg.footer||'');
      return {root,panel:document.getElementById('panel'),$:id=>document.getElementById(id)};
    }
  };
  window.DECK=cfg=>{
    const extra=(table,it)=>((DG.answers||{})[table]||{})[cfg.id]&&DG.answers[table][cfg.id][it.id];
    cfg.items.forEach(it=>{
      if(it.q==null) it.q=it.id;
      const same=extra('same',it), alt=extra('alt',it), eg=extra('hint',it), no=cfg.kind==='prep'&&extra('no',it);
      if(same) it.same=same; if(alt) it.alt=alt; if(eg) it.eg=eg; if(no) it.no=(it.no||[]).concat(no);
    });
    store('deutschgame:'+cfg.id+':n',cfg.items.length);
    return DG.decks[cfg.id]=cfg;
  };

  function addCSS(){ const s=document.createElement('style'); s.textContent=CSS; document.head.prepend(s); }
  const head=cfg=>'<a class="home" href="index.html">← Spiele</a><div class="eyebrow">Spiel · '+(cfg.tag||'Wortschatz')+'</div>'+
    '<h1>'+cfg.title+'</h1><p class="lead">'+cfg.subtitle+'</p>';

  window.GAME=function(cfg){
    addCSS();
    const K=Object.assign({},KINDS[cfg.kind]);
    if(cfg.kind==='gen') K.ask=cfg.make;

    const KEY='deutschgame:'+cfg.id, P=progress(cfg.id);
    let opts=load(KEY+':opts',{});
    store(KEY+':n',cfg.items.length);
    const groups=[...new Set(cfg.items.map(it=>it.group).filter(Boolean))];
    if(!groups.includes(opts.topic)) opts.topic='';
    if(!K.dirs) opts.dir='';

    // ---- spaced repetition ----
    let mode='flash';
    const cid=it=>it.id+(mode==='type'&&K.typeTrack?'#'+K.typeTrack:'');
    const seen=it=>P.seen(cid(it)), box=it=>P.box(cid(it)), isDue=it=>P.isDue(cid(it));
    function grade(card,ok,x,a){   // x exercise, a given answer (HTML)
      const z=x.quiz||{}, w=mode==='type'&&x.type, r=(z.opts||[]).find(o=>o.ok);
      logAnswer({q:'karten:'+cfg.id,id:cid(card.it),ok,neu:!card.retry,sub:mode,t:w?K.typeTask+': '+w.prompt:mode==='flash'?'Karte: '+x.front:z.prompt+(z.sub?' ('+z.sub+')':''),a,r:w?w.accept[0]:r?r.t:x.explain});
      if(!ok){
        if(!card.retry) round.missed.push(card.it);
        P.grade(cid(card.it),false);
        round.queue.splice(Math.min(round.i+4,round.queue.length),0,{it:card.it,retry:true});
      }else if(!card.retry){
        round.right++; P.grade(cid(card.it),true);
      }
      stats();
    }
    const usable=it=>mode==='type'?K.canType(it):mode==='quiz'?!it.noquiz:true;
    const pool=()=>cfg.items.filter(it=>usable(it)&&(!opts.topic||it.group===opts.topic));
    function pick(ahead){
      const n=mode==='type'?10:(cfg.batch||15), mix=shuffle(pool()), low=(a,b)=>box(a)-box(b);
      if(ahead) return mix.sort(low).slice(0,n);
      const back=mix.filter(isDue).sort(low).slice(0,n);
      return shuffle(back.concat(mix.filter(it=>!seen(it)).slice(0,n-back.length)));
    }

    // ---- shell ----
    const app=document.getElementById('app');
    app.innerHTML=head(cfg)+
      '<div class="stats"><div class="top"><span>Gemeistert: <b id="mst"></b></span><div class="barwrap"><div class="bar" id="bar"></div></div>'+
      '<button id="reset">zurücksetzen</button></div><div class="today" id="today"></div></div>'+
      '<div class="tabs"><button data-m="flash"><span>🃏</span>Karten</button><button data-m="quiz"><span>✍️</span>Quiz</button>'+
      '<button data-m="type"><span>⌨️</span>Schreiben</button><button data-m="browse"><span>📖</span>Liste</button></div>'+
      '<div class="controls">'+
      (groups.length>1?'<label>Thema<select id="topic"><option value="">Alle Themen ('+cfg.items.length+')</option>'+groups.map(g=>
        '<option value="'+esc(g)+'">'+esc(g)+' ('+cfg.items.filter(it=>it.group===g).length+')</option>').join('')+'</select></label>':'')+
      (K.dirs?'<label id="dirbox">Richtung<select id="dir">'+K.dirs.map(([v,t])=>'<option value="'+v+'">'+t+'</option>').join('')+'</select></label>':'')+
      '</div><div class="panel" id="panel"></div>'+(cfg.footer||'');
    const $=id=>document.getElementById(id), panel=$('panel');

    function stats(){
      const inMode=cfg.items.filter(it=>usable(it)), m=inMode.filter(it=>box(it)>=MASTERED).length;
      $('mst').textContent=m+' / '+inMode.length;
      // Every correct answer moves the bar, not only a finished card.
      const s=inMode.reduce((x,it)=>x+Math.min(box(it)-1,MASTERED-1),0);
      $('bar').style.width=(100*s/((MASTERED-1)*Math.max(1,inMode.length))).toFixed(1)+'%';
      const p=pool();
      $('today').textContent='Heute fällig: '+p.filter(isDue).length+' · Neu: '+p.filter(it=>!seen(it)).length+
        (mode==='type'&&K.typeTrack?' · '+K.typeTask.replace('Schreib den ','').replace('Schreib das ','')+' zählt separat':'');
    }
    function go(m){
      mode=m;
      app.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));
      if($('dirbox')) $('dirbox').style.display=(m==='flash'||m==='quiz')?'':'none';
      if(m==='browse'){ stop(); stats(); return browse(); }
      start(pick());
    }
    app.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>go(b.dataset.m));
    if($('topic')){ $('topic').value=opts.topic; $('topic').onchange=e=>{opts.topic=e.target.value;store(KEY+':opts',opts);go(mode);}; }
    if($('dir')){ $('dir').value=opts.dir==='en'?'en':'de'; $('dir').onchange=e=>{opts.dir=e.target.value;store(KEY+':opts',opts);go(mode);}; }
    $('reset').onclick=()=>{ if(confirm('Fortschritt für dieses Spiel wirklich zurücksetzen?')){ P.reset(); go(mode); } };

    // ---- one round ----
    let round=null, timer=0, keys=null;
    // Leaving a screen must cancel its pending auto-advance, or it would overwrite the next one.
    function stop(){ clearTimeout(timer); keys=null; if(canSpeak) speechSynthesis.cancel(); }
    function start(items){
      stop(); stats();
      if(!items.length) return nothingDue();
      round={queue:items.map(it=>({it,retry:false})),i:0,right:0,total:items.length,items,missed:[]};
      show();
    }
    function next(){ round.i++; show(); }
    function show(){
      stop();
      if(round.i>=round.queue.length) return finish();
      const card=round.queue[round.i], x=K.ask(card.it,{dir:opts.dir,items:cfg.items});
      ({flash:showFlash,quiz:showQuiz,type:showType})[mode](card,x);
      const c=document.createElement('div'); c.className='counter';
      c.innerHTML=(card.retry?'<span class="re">↻ nochmal</span> · ':'')+'Karte '+(round.i+1)+' / '+round.queue.length+' · Stufe '+box(card.it)+' von 5';
      panel.appendChild(c);
    }
    function sayButton(text){
      const b=document.createElement('button'); b.className='say'; b.type='button'; b.textContent='🔊 Anhören';
      b.onclick=e=>{e.stopPropagation();speak(text);}; return b;
    }
    // Feedback + "Weiter". A correct answer moves on by itself, a wrong one waits for you.
    function feedback(ok,html,say){
      const fb=$('fb'); fb.className='fb show '+(ok?'ok':'no'); fb.innerHTML=(ok?'✓ ':'✗ ')+html;
      if(canSpeak&&say){ fb.appendChild(document.createElement('br')); fb.appendChild(sayButton(say)); }
      const w=document.createElement('div'); w.className='btns'; w.innerHTML='<button class="main">Weiter →</button>';
      w.firstChild.onclick=next; fb.after(w); w.firstChild.focus({preventScroll:true});
      if(ok) timer=setTimeout(next,K.okMs);
      keys=e=>{ if(e.key==='Enter'||e.key===' '){ next(); return true; } };
    }

    function showFlash(card,x){
      panel.innerHTML='<button class="fc" id="card"><span><span class="q'+(x.long?' long':'')+'">'+x.front+'</span>'+
        (x.frontSub?'<br><span class="small">'+x.frontSub+'</span>':'')+'<br><span class="tap">zum Aufdecken tippen</span></span></button>';
      const flip=()=>{
        const back=document.createElement('div'); back.className='fc'; back.innerHTML='<div>'+x.back+'</div>';
        if(canSpeak&&x.say) back.firstChild.appendChild(sayButton(x.say));
        $('card').replaceWith(back);
        const b=document.createElement('div'); b.className='btns';
        b.innerHTML='<button class="again">❌ Nochmal</button><button class="got">✅ Gewusst</button>'; back.after(b);
        const answer=ok=>{ grade(card,ok,x,'nicht gewusst'); next(); };
        b.children[0].onclick=()=>answer(false); b.children[1].onclick=()=>answer(true);
        keys=e=>{ if(e.key==='1'||e.key==='ArrowLeft'){answer(false);return true;} if(e.key==='2'||e.key==='ArrowRight'){answer(true);return true;} };
      };
      $('card').onclick=flip;
      keys=e=>{ if(e.key===' '||e.key==='Enter'){ flip(); return true; } };
    }

    function showQuiz(card,x){
      const z=x.quiz;
      panel.innerHTML='<div class="q-prompt'+(x.long||plain(z.prompt).length>34?' long':'')+'">'+z.prompt+'</div><p class="q-sub">'+(z.sub||'')+'</p>'+
        '<div class="opts'+(z.row?' row':'')+'" id="opts"></div><div class="fb" id="fb" role="status" aria-live="polite"></div>';
      const box=$('opts');
      const choose=i=>{
        const o=z.opts[i]; if(!o||box.children[i].disabled) return;
        [...box.children].forEach((b,j)=>{ b.disabled=true; if(z.opts[j].ok) b.classList.add('correct'); });
        if(!o.ok) box.children[i].classList.add('wrong');
        grade(card,o.ok,x,o.t); feedback(o.ok,x.explain,x.say);
      };
      z.opts.forEach((o,i)=>{
        const b=document.createElement('button'); b.className='opt'; b.innerHTML='<kbd>'+(i+1)+'</kbd>'+o.t;
        if(o.tint){ b.style.borderColor=b.style.color='var(--'+o.tint+')'; }
        b.onclick=()=>choose(i); box.appendChild(b);
      });
      keys=e=>{ if(/^[1-9]$/.test(e.key)){ choose(+e.key-1); return true; } };
    }

    function showType(card,x){
      const t=x.type;
      panel.innerHTML='<div class="q-sub" style="margin:0">'+K.typeTask+':</div><div class="q-prompt'+(plain(t.prompt).length>34?' long':'')+'">'+t.prompt+'</div>'+
        '<p class="q-sub">'+(t.sub||'')+'</p><form class="typed" id="form"><input id="in" aria-label="Deine Antwort" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="de" enterkeyhint="done">'+
        '<button>Prüfen</button></form><button class="skip" id="skip">Weiß ich nicht</button>'+
        '<div class="fb" id="fb" role="status" aria-live="polite"></div>';
      const input=$('in'); input.focus({preventScroll:true});
      const done=(ok,html,given=true)=>{ input.disabled=true; $('form').lastChild.disabled=true; $('skip').remove(); grade(card,ok,x,given?esc(input.value):''); feedback(ok,html,x.say); };
      $('form').onsubmit=e=>{
        e.preventDefault(); const v=norm(input.value); if(!v||input.disabled) return;
        const is=a=>norm(a)===v, alt=(card.it.alt||[]).find(is), key=w=>bare(w)[0].toLowerCase()+bare(w).length;
        if(t.accept.concat(card.it.same||[]).some(is)||(alt&&key(alt)===key(t.accept[0]))) return done(true,x.explain);
        if(alt||(t.other&&t.other(v))){ const fb=$('fb'); fb.className='fb show hint'; fb.textContent='Passt auch — gesucht ist hier aber ein anderes Wort. Schau auf den Tipp.'; input.select(); return; }
        done(false,'Deine Antwort: <s>'+esc(input.value)+'</s><br>'+x.explain);
      };
      $('skip').onclick=()=>done(false,x.explain,false);
    }

    function buttons(list){
      const b=document.createElement('div'); b.className='btns'; b.style.flexWrap='wrap';
      list.forEach(([label,fn,main])=>{ const x=document.createElement('button'); x.textContent=label; if(main) x.className='main'; x.onclick=fn; b.appendChild(x); });
      panel.appendChild(b); return b;
    }
    function finish(){
      const r=round, rows=r.missed.map(it=>listRow(it,false)).join('');
      panel.innerHTML='<div class="end"><div class="score">'+r.right+' / '+r.total+'</div>'+
        (r.right===r.total?'🏆 Fehlerfrei!':r.right>=r.total*.8?'💪 Stark!':r.right>=r.total*.5?'📈 Guter Fortschritt.':'🌱 Dranbleiben — genau diese Wörter kommen gleich wieder.')+'</div>'+
        (rows?'<div class="missed"><h3>Schau dir diese nochmal an</h3>'+rows+'</div>':'');
      const more=pick().length;
      buttons([['Dieselben Karten nochmal',()=>start(shuffle(r.items)),!more]].concat(more?[['Nächste Runde →',()=>start(pick()),true]]:[]))
        .querySelector('.main').focus({preventScroll:true});
    }
    function nothingDue(){
      const dates=pool().map(it=>P.due(cid(it))).filter(d=>d>day()).sort(), d=dates[0];
      const when=!d?'':d===day(1)?'morgen':'am '+d.split('-').reverse().slice(0,2).join('.')+'.';
      panel.innerHTML='<div class="end"><div class="score">🎉</div><b>Für heute ist hier alles erledigt.</b>'+
        (when?'<br>Die nächste Wiederholung kommt '+when+'.':'')+'<p class="small">Du kannst trotzdem weiterüben — richtige Antworten zählen dann nicht extra, Fehler kommen zurück in Stufe 1.</p></div>';
      if(pool().length) buttons([['Trotzdem weiterüben',()=>start(pick(true)),true]]);
    }

    // ---- Liste ----
    function listRow(it,level){
      if(!K.row) return cfg.row(it);
      const [l,r]=K.row(it), b=seen(it)?box(it):0;
      return '<div class="row-item"><span>'+(level?'<span class="lv" title="Stufe '+b+' von 5"><i>'+'●'.repeat(b)+'</i>'+'●'.repeat(5-b)+'</span> ':'')+l+'</span><span class="r">'+r+'</span></div>';
    }
    function browse(){
      const note=cfg.browseNote?'<div class="note">'+cfg.browseNote+'</div>':'';
      if(cfg.browse){ panel.innerHTML=cfg.browse(it=>seen(it)?box(it):0)+note; return; }
      const p=pool(), gs=groups.length?groups.filter(g=>!opts.topic||g===opts.topic):[undefined];
      panel.innerHTML='<input class="search" id="search" type="search" placeholder="Suchen (Deutsch oder Englisch) …" aria-label="Liste durchsuchen">'+
        (K.legend?'<div class="legend">'+K.legend+'</div>':'')+
        gs.map(g=>'<div class="browse">'+(g?'<h3>'+g+'</h3>':'')+p.filter(it=>it.group===g).map(it=>listRow(it,true)).join('')+'</div>').join('')+note;
      $('search').oninput=e=>{
        const v=norm(e.target.value);
        panel.querySelectorAll('.browse').forEach(s=>{
          let any=false;
          s.querySelectorAll('.row-item').forEach(r=>{ const hit=!v||norm(r.textContent).includes(v); r.style.display=hit?'':'none'; any=any||hit; });
          s.style.display=any?'':'none';
        });
      };
    }

    // ---- keyboard: 1–4 answer, space/enter flip or continue, ←/→ rate a card ----
    document.addEventListener('keydown',e=>{
      if(!keys||e.ctrlKey||e.metaKey||e.altKey||e.repeat) return;
      const tag=e.target.tagName;
      if(tag==='INPUT'||tag==='SELECT') return;
      if((tag==='BUTTON'||tag==='A')&&(e.key==='Enter'||e.key===' ')) return;   // the focused button handles it
      if(keys(e)) e.preventDefault();
    });

    go('flash');
  };
})();
