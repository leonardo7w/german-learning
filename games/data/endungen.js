(()=>{
/* A generated drill. Each card is one CELL of the declension tables (pattern × case × gender),
   e.g. "mixed / Dativ / neuter", so spaced repetition targets exactly the cells that wobble.
   Every time a cell comes up, a new sentence is built from the word lists below. */
const G={m:'maskulin',f:'feminin',n:'neutrum',p:'Plural'}, CASES=['Nominativ','Akkusativ','Dativ','Genitiv'];
const PATTERN={schwach:'der-Wort → schwach',gemischt:'ein-Wort → gemischt',stark:'kein Artikel → stark'};

// Endings: [m,f,n,p] per case
const DER=[['er','e','es','e'],['en','e','es','e'],['em','er','em','en'],['es','er','es','er']];
const EIN=[['','e','','e'],['en','e','','e'],['em','er','em','en'],['es','er','es','er']];
const ADJ={
  schwach:[['e','e','e','en'],['en','e','e','en'],['en','en','en','en'],['en','en','en','en']],
  gemischt:[['er','e','es','en'],['en','e','es','en'],['en','en','en','en'],['en','en','en','en']],
  stark:[['er','e','es','e'],['en','e','es','e'],['em','er','em','en'],['en','er','en','er']]
};
const ARTIKEL=[['der','die','das','die'],['den','die','das','die'],['dem','der','dem','den'],['des','der','des','der']];

// [Nominativ, Dativ, Genitiv (null = skip), Adjektive]. No noun whose singular and plural look alike, and in the genitive
// no plural that looks like its dative: „trotz neuen Lösungen“ (Dativ) is normal in Switzerland, so it can't be marked wrong.
const NOUNS={
  m:[['Vertrag','Vertrag','Vertrags','neu alt wichtig lang'],['Termin','Termin','Termins','neu wichtig kurz'],['Bildschirm','Bildschirm','Bildschirms','neu groß alt'],
     ['Entwurf','Entwurf','Entwurfs','neu einfach gut'],['Auftrag','Auftrag','Auftrags','neu groß wichtig'],['Plan','Plan','Plans','neu gut einfach']],
  f:[['Lösung','Lösung','Lösung','neu gut einfach'],['Schnittstelle','Schnittstelle','Schnittstelle','neu alt stabil'],['Datenbank','Datenbank','Datenbank','neu groß alt'],
     ['Rechnung','Rechnung','Rechnung','neu alt lang'],['Wohnung','Wohnung','Wohnung','neu klein hell'],['Aufgabe','Aufgabe','Aufgabe','neu wichtig schwierig']],
  n:[['Projekt','Projekt','Projekts','neu groß wichtig'],['Programm','Programm','Programms','neu alt einfach'],['Formular','Formular','Formulars','neu lang wichtig'],
     ['Netzwerk','Netzwerk','Netzwerks','neu groß stabil'],['Konzept','Konzept','Konzepts','neu gut einfach'],['Gerät','Gerät','Geräts','neu alt klein']],
  p:[['Verträge','Verträgen','Verträge','neu alt wichtig'],['Termine','Terminen','Termine','neu wichtig kurz'],['Lösungen','Lösungen',null,'neu gut einfach'],
     ['Projekte','Projekten','Projekte','neu groß wichtig'],['Rechnungen','Rechnungen',null,'neu alt offen'],['Anforderungen','Anforderungen',null,'neu wichtig klar']]
};
// Without an article the singular only works with uncountable nouns. Not Käse, Essen, Wasser: their plural looks the same,
// so „Wir brauchen gute Käse“ would be right as well.
const MASS={
  m:[['Kaffee','Kaffee',null,'gut stark heiß'],['Tee','Tee',null,'gut heiß grün'],['Wein','Wein','Weins','gut alt rot'],['Salat','Salat','Salats','gut frisch grün']],
  f:[['Milch','Milch',null,'frisch kalt warm'],['Software','Software',null,'gut modern einfach'],['Musik','Musik','Musik','gut laut modern'],['Gesellschaft','Gesellschaft','Gesellschaft','gut nett']],
  n:[['Licht','Licht',null,'gut warm hell'],['Brot','Brot',null,'frisch gut warm'],['Bier','Bier','Biers','kalt gut frisch'],['Obst','Obst','Obstes','gut frisch süß']]
};
// Determiners [stem, only for: s = Singular, p = Plural, '' = both, cases it sounds natural in]
const DET={
  schwach:[['d','','0123'],['dies','','0123'],['jed','s','12'],['all','p','012']],
  gemischt:[['ein','s','0123'],['mein','','0123'],['unser','','0123'],['kein','','012']]
};
/* Two dative frames have a dative verb instead of a preposition (the learner's weak spot: the case after helfen, zustimmen, vertrauen …).
   A frame may be [sentence, nouns]: it is only used with these nouns (first form in NOUNS), because the sentence must make sense with every one
   of them and with each of its adjectives. Read all combinations again when a noun or an adjective is added. */
const ZU=['Der Chef stimmt {} zu.','Vertrag Termin Entwurf Auftrag Plan Lösung Konzept Projekt Verträge Termine Lösungen Projekte Anforderungen'];
const TRAU=['Ich vertraue {}.','Vertrag Plan Lösung Schnittstelle Datenbank Programm Netzwerk Konzept Gerät Verträge Lösungen'];
const RELS={ // sentence frames per case; {} = the gap, V = ist/sind
  mass:[['Das V {}.'],['Wir brauchen {}.','Ohne {} geht es nicht.'],['Mit {} geht alles besser.'],['Trotz {} war der Abend langweilig.']],
  der:[['Wo V {}?','Hier V {}.'],['Ich suche {}.','Ich brauche das für {}.'],['Ich bin mit {} zufrieden.','Bei {} gab es Probleme.',ZU,TRAU],['Wegen {} arbeiten wir heute länger.','Trotz {} gab es Probleme.']],
  ein:[['Das V {}.'],['Wir brauchen {}.','Ich brauche das für {}.'],['Ich bin mit {} zufrieden.','Bei {} gab es Probleme.',ZU,TRAU],['Wegen {} arbeiten wir heute länger.','Trotz {} gab es Probleme.']]
};
const OWN={jed:[[],['Wir prüfen {}.'],['Bei {} gab es Probleme.',ZU,TRAU],[]],all:[['Das V {}.'],['Wir prüfen {}.'],['Bei {} gab es Probleme.',ZU,TRAU],[]],
  mein:[null,['Ich suche {}.','Ich brauche das für {}.'],null,null],unser:[null,['Ich suche {}.','Ich brauche das für {}.'],null,null],
  kein:[null,['Wir brauchen {}.','Ich finde {}.'],['Bei {} gab es Probleme.',ZU,TRAU],null]};
const WHY=[
  s=>/^Das/.test(s)?'nach „sein“ → Nominativ':'Subjekt (wer/was?) → Nominativ',
  s=>/Ohne/.test(s)?'„ohne“ → Akkusativ':/für/.test(s)?'„für“ → Akkusativ':'direktes Objekt (wen/was?) → Akkusativ',
  s=>/stimmt /.test(s)?'„zustimmen“ ist ein Dativ-Verb → Dativ':/vertraue /.test(s)?'„vertrauen“ ist ein Dativ-Verb → Dativ':/[Mm]it /.test(s)?'„mit“ → Dativ':'„bei“ → Dativ',
  s=>/Wegen/.test(s)?'„wegen“ → Genitiv':'„trotz“ → Genitiv'
];
const any=a=>a[Math.random()*a.length|0], gi=g=>'mfnp'.indexOf(g);
const label={d:'der/die/das',dies:'dieser',jed:'jeder',all:'alle'};

function det(pat,stem,c,g){
  if(pat==='stark') return '';
  if(stem==='d') return ARTIKEL[c][gi(g)];
  return stem+(pat==='schwach'?DER:EIN)[c][gi(g)];
}
function phrase(pat,stem,adj,c,g){ return (det(pat,stem,c,g)+' '+adj+ADJ[pat][c][gi(g)]).trim(); }

function make(it){
  const {pat,c,g}=it, mass=pat==='stark'&&g!=='p';
  const noun=any((mass?MASS:NOUNS)[g].filter(n=>c<3||n[2]));
  const adj=any(noun[3].split(' '));
  const stem=pat==='stark'?'':any(DET[pat].filter(d=>(d[1]===''||(d[1]==='p')===(g==='p'))&&d[2].includes(c)))[0];
  const frames=(OWN[stem]&&OWN[stem][c])||RELS[mass?'mass':pat==='schwach'?'der':'ein'][c];
  const frame=[].concat(any(frames.filter(f=>typeof f==='string'||f[1].split(' ').includes(noun[0]))))[0].replace('V',g==='p'?'sind':'ist');
  const right=phrase(pat,stem,adj,c,g), n=noun[c===2?1:c===3?2:0];
  // Wrong answers: the same words in other cells, plus the right determiner with a wrong adjective ending.
  const wrong=new Set();
  const add=s=>{ if(s!==right) wrong.add(s); };
  const cells=[]; for(let cc=0;cc<4;cc++) for(const gg of (g==='p'?'pmfn':'mfnp')) cells.push([cc,gg]);
  cells.filter(([cc,gg])=>(cc===c||gg===g)&&!((stem==='jed'||stem==='ein')&&gg==='p')&&!(stem==='all'&&gg!=='p')).forEach(([cc,gg])=>add(phrase(pat,stem,adj,cc,gg)));
  ['e','en','er','es','em'].forEach(x=>{ if(wrong.size<5||pat==='stark') add((det(pat,stem,c,g)+' '+adj+x).trim()); });
  const pick=[...wrong].map(s=>[Math.random(),s]).sort().slice(0,3).map(x=>x[1]);
  const opts=[right,...pick].map(t=>[Math.random(),t]).sort().map(([,t])=>({t,ok:t===right}));
  const show=x=>frame.replace('{}',x+' '+n);
  const cue=(stem?(label[stem]||stem)+' + ':'ohne Artikel: ')+adj;
  const full=show('<b>'+right+'</b>');
  const up=s=>s.charAt(0).toUpperCase()+s.slice(1);
  const why='„'+(g==='p'?n:noun[0])+'“ ist '+(g==='p'?'Plural':G[g])+' · '+WHY[c](frame)+' · '+PATTERN[pat];
  return {long:true,front:show('<span class="gap">&nbsp;</span>'),frontSub:cue,
    back:'<div class="big">'+up(full)+'</div><div class="small">'+why+'</div>',
    quiz:{prompt:show('<span class="gap">&nbsp;</span>'),sub:cue,opts},
    type:{prompt:show('<span class="gap">&nbsp;</span>'),sub:cue,accept:[right]},
    explain:up(full)+'<br>'+why,say:show(right)};
}

const items=[];
for(const pat of ['schwach','gemischt','stark']) for(let c=0;c<4;c++) for(const g of 'mfnp')
  items.push({id:pat+'-'+c+'-'+g,pat,c,g,group:PATTERN[pat]});

DECK({
  id:'endungen', kind:'gen', tag:'Fälle & Endungen',
  title:'Endungs-Trainer',
  subtitle:'Artikelwort + Adjektiv unter Last — unendlich viele neue Sätze. Das Spiel merkt sich, welche <b>Felder der Tabelle</b> bei dir wackeln, und bringt genau die zurück.',
  batch:12, make, items,
  row:it=>'<div class="row-item"><span class="a">'+PATTERN[it.pat]+'</span><span class="r">'+CASES[it.c]+' · '+G[it.g]+' · Adjektiv auf <b>-'+ADJ[it.pat][it.c][gi(it.g)]+'</b></span></div>',
  browse:level=>{
    const color=['#f4f5fa','#fbeaea','#fdf3e3','#eef6e6','#d9f0e1','#bfe6cd'].map((c,i)=>'var(--stufe'+i+','+c+')');
    return '<p class="legend">Deine Endungs-Landkarte. Je grüner ein Feld, desto sicherer sitzt es. <span style="color:var(--bad)">Rot</span> = zuletzt falsch, grau = noch nicht geübt.</p>'+
      ['schwach','gemischt','stark'].map(p=>'<div class="browse"><h3>'+PATTERN[p]+'</h3><table style="width:100%;border-collapse:collapse;font-size:.95rem;text-align:center">'+
        '<tr><th></th><th>mask</th><th>fem</th><th>neutr</th><th>Plural</th></tr>'+CASES.map((n,c)=>'<tr><th style="text-align:left">'+n.slice(0,3)+'</th>'+
        [...'mfnp'].map(g=>{ const b=level(items.find(i=>i.pat===p&&i.c===c&&i.g===g));
          return '<td title="Stufe '+b+' von 5" style="border:1px solid var(--line2,#dfe3ef);padding:7px;font-weight:800;background:'+color[b]+'">-'+ADJ[p][c][gi(g)]+'</td>'; }).join('')+'</tr>').join('')+'</table></div>').join('');
  },
  browseNote:'<b>Die Regel dahinter:</b> Das Kasus-Signal steht genau einmal — am Artikelwort oder am Adjektiv. Nachlesen: '+
    '<a href="../lessons/0003-adjective-endings.html">Lektion 03</a> · <a href="../lessons/0004-determiners-der-ein-words.html">Lektion 04</a> · '+
    '<a href="../reference/0003-adjective-endings-cheatsheet.html">Spickzettel</a>',
  footer:'<nav class="gamenav"><a href="index.html">← Alle Spiele</a>'+
    '<a href="../index.html">⌂ Hub</a><a href="perfekt.html">Perfekt &amp; Präteritum →</a></nav>'+
    '<footer>Zu Lektion 01, Lektion 03 und Lektion 04. Die Sätze werden jedes Mal neu gebaut — inhaltlich manchmal komisch, grammatisch immer richtig.</footer>'
});
})();
