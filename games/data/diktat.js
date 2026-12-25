(()=>{
// Content and pure logic of games/diktat.html (no DOM, no speech): DG.diktat =
//   {kategorien, aufgabe, pruefen}   generated numbers: make a task, check the typed answer
//   {saetze, vergleich, tipps}       sentences: word-by-word comparison and what to say about it
//   {nachrichten, laut, lesbar}      messages; {laut|lesbar} = what the voice says | what the transcript shows
const rnd=n=>Math.random()*n|0, one=a=>a[rnd(a.length)], range=(a,b)=>a+rnd(b-a+1);

// ---------- numbers as words ----------
const E=['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf'];
const Z=['','','zwanzig','dreißig','vierzig','fünfzig','sechzig','siebzig','achtzig','neunzig'];
// eins: form of a final 1 ("eins", but "ein Uhr"). lead: "ein" inside a bigger number (tausendeinhundert, but: hundert).
function zahl(n,eins='eins',lead=''){
  const u=n%10;
  if(n<13) return n===1?eins:E[n];
  if(n<20) return ({6:'sech',7:'sieb'}[u]||E[u])+'zehn';
  if(n<100) return (u?(u===1?'ein':E[u])+'und':'')+Z[n/10|0];
  if(n<1000){ const h=n/100|0; return (h===1?lead:E[h])+'hundert'+(n%100?zahl(n%100,eins):''); }
  if(n<1e6){ const t=n/1000|0; return (t===1?lead:zahl(t,'ein',lead))+'tausend'+(n%1000?zahl(n%1000,eins,'ein'):''); }
  const m=n/1e6|0; return (m===1?'eine Million':zahl(m)+' Millionen')+(n%1e6?' '+zahl(n%1e6,eins,'ein'):'');
}
const jahr=y=>y<1100||y>1999?zahl(y):zahl(y/100|0)+'hundert'+(y%100?zahl(y%100):'');
const ordinal=(n,end)=>({1:'erst',3:'dritt',7:'siebt',8:'acht'}[n]||zahl(n)+(n<20?'t':'st'))+end;
const MONATE=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const zeit=(h,m)=>zahl(h,'ein')+' Uhr'+(m?' '+zahl(m):'');
function umgang(h,m){
  const H=x=>zahl(x%12||12), M=k=>k===15?'Viertel':k%5?(k===1?'eine Minute':zahl(k)+' Minuten'):zahl(k);
  if(!m) return 'Punkt '+zahl(h%12||12,'ein')+' Uhr';
  if(m<=20) return M(m)+' nach '+H(h);
  if(m<30) return M(30-m)+' vor halb '+H(h+1);
  if(m===30) return 'halb '+H(h+1);
  if(m<40) return M(m-30)+' nach halb '+H(h+1);
  return M(60-m)+' vor '+H(h+1);
}

const p2=n=>String(n).padStart(2,'0');
const tausend=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'’');
const gross=s=>s[0].toUpperCase()+s.slice(1);
const punkt=s=>/[.–…]$/.test(s)?s:s+'.';   // full stop, unless there is one already
const letters=s=>DG.norm(s).replace(/[^a-z]/g,'').replace(/^ein(hundert|tausend)/,'$1');

// ---------- reading typed numbers ----------
// "1'250.50", "1.250,50", "1250,5" → 1250.5. A separator before exactly three digits marks thousands.
function num(s){
  s=s.replace(/[\s'’‘`´]/g,'');
  if(/^\d{1,3}([.,])\d{3}(\1\d{3})*$/.test(s)) return +s.replace(/\D/g,'');
  const m=s.match(/^(\d*|\d{1,3}(?:[.,]\d{3})+)(?:[.,](\d{1,2}))?$/);
  return m&&(m[1]||m[2])?+(m[1].replace(/\D/g,'')||0)+(m[2]?+m[2].padEnd(2,'0')/100:0):NaN;
}
const split=x=>isNaN(x)?null:[Math.floor(x+1e-6),Math.round(x*100)%100];
const groups=n=>{ const g=[]; do{ g.unshift(n%1000); n=n/1000|0; }while(n); return g; };
const lev=(a,b)=>{   // edits, a swap of two neighbours counts as one
  const d=[...Array(a.length+1)].map((_,i)=>[i]); for(let j=1;j<=b.length;j++) d[0][j]=j;
  for(let i=1;i<=a.length;i++) for(let j=1;j<=b.length;j++){
    d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]!==b[j-1]));
    if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]) d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1);
  }
  return d[a.length][b.length];
};

const FAKTEN={1291:'Aus diesem Jahr stammt der Bundesbrief. Er gilt als Gründungsurkunde der Eidgenossenschaft.',1833:'Die Universität Zürich wird gegründet.',
  1848:'Die Schweiz bekommt ihre Bundesverfassung.',1855:'In Zürich beginnt der Unterricht an der ETH.',
  1863:'In Genf entsteht das Rote Kreuz.',1882:'Der Gotthard-Eisenbahntunnel geht in Betrieb.',
  1905:'Albert Einstein schreibt in Bern seine berühmtesten Artikel.',1912:'Die Jungfraubahn fährt bis aufs Jungfraujoch.',
  1941:'Konrad Zuse stellt den Computer Z3 vor.',1969:'Zum ersten Mal betritt ein Mensch den Mond.',
  1971:'Die Schweizer Frauen bekommen auf Bundesebene das Stimmrecht.',1989:'In Berlin fällt die Mauer.',
  1990:'Deutschland ist wieder vereinigt.',2002:'Die Schweiz tritt der UNO bei.',2007:'Das erste iPhone kommt auf den Markt.',
  2016:'Der Gotthard-Basistunnel wird eröffnet.'};
const STRASSEN=['Bahnhofstraße','Seestraße','Schulhausstraße','Gartenstraße','Bergstraße','Dorfstraße','Lindenstraße','Industriestraße',
  'Wiesenstraße','Feldstraße','Mühlegasse','Kirchgasse','Brunnengasse','Birkenweg','Rosenweg','Ahornweg','Sonnenweg','Tannenweg'];
const street=s=>DG.norm(s).replace(/[^a-z]/g,'').replace(/str$/,'strasse');

/* One category: make(level) → value · words(v) → spoken words · show(v) → normal notation · frames(v) → sentences with {}
   want(v) → accepted readings · read(input) → reading, or null if it isn't this kind of thing.
   A reading is an array of its spoken parts (12.50 → [12,50]), so a mistake can be explained part by part. */
const KAT={
  zahl:{ name:'Zahlendreher', icon:'🔀', ask:'Welche Zahl hörst du?', ph:'z. B. 58', mode:'decimal',
    make(level){
      if(level>4){ let n; do n=range(102,999); while(n%100<2); return n; }
      if(rnd(4)===0) return one([13,14,15,16,17,18,19,30,40,50,60,70,80,90]);
      let n; do n=range(21,98); while(n%10===0||n%11===0); return n;
    },
    words:n=>zahl(n), show:n=>''+n,
    frames:n=>n<100?['{}.','Nummer {}, bitte.','Sie haben die Nummer {}.','Das steht auf Seite {}.','Es haben sich {} Leute angemeldet.']
      :['{}.','Das steht auf Seite {}.','Sie haben die Nummer {}.','Zimmer {}, bitte.','Es haben sich {} Leute angemeldet.'],
    want:n=>[[n]], read:s=>{ const x=num(s); return x%1===0?[x]:null; } },

  preis:{ name:'Preise', icon:'💰', ask:'Welchen Preis hörst du?', ph:'z. B. 24.90', mode:'decimal',   // value in Rappen
    make(){
      const k=rnd(8), rp=()=>range(2,19)*5;
      if(k===0) return rp();
      if(k===1) return range(10,29)*10000+one([0,2000,3500,4000,5000,7000,8500]);
      if(k===2){ let f; do f=range(102,980); while(f%100<2); return f*100+(rnd(2)?rp():0); }
      return range(1,99)*100+(rnd(6)?rp():0);
    },
    words(v,acc){ const f=v/100|0, r=v%100;
      return f?zahl(f,acc?'einen':'ein')+' Franken'+(r?' '+zahl(r):''):zahl(r)+' Rappen'; },
    show:v=>'Fr. '+tausend(v/100|0)+'.'+(v%100?p2(v%100):'–'),
    // {} = accusative (einen Franken), {n} = nominative (ein Franken)
    frames:v=>v>=100000?['Die Miete beträgt {} im Monat.','Die Reparatur kostet {}.','Das macht zusammen {}.']
      :['{n}.','Das macht {}, bitte.','Das kostet {}.','Das macht dann {}.','Mit Rabatt bezahlen Sie noch {}.'],
    want:v=>[[v/100|0,v%100]],
    read(s){
      s=s.toLowerCase().trim(); let m=s.match(/^(\d{1,2})\s*(rappen|rp\.?)$/); if(m) return [0,+m[1]];
      m=s.match(/^(\d[\d'’ .]*?)\s*(?:franken|sfr\.?|fr\.?|chf)\s*(?:und\s*)?(\d{1,2})\s*(?:rappen|rp\.?)?$/)||s.match(/^(\d{1,3}) (\d\d)$/);
      if(m) return split(num(m[1])+ +m[2]/100);
      return split(num(s.replace(/sfr\.?|chf|franken|fr\.?/g,'').replace(/[.,]?\s*[–—-]+\s*$/,'').trim()));
    } },

  uhr:{ name:'Uhrzeit offiziell', icon:'🕒', ask:'Welche Uhrzeit hörst du?', ph:'z. B. 17.48', mode:'decimal',   // value [h,m]
    make:()=>[rnd(5)?range(6,21):rnd(24),rnd(7)?range(1,59):0],
    words:v=>zeit(...v), show:v=>p2(v[0])+'.'+p2(v[1])+' Uhr',
    frames:([h])=>h<6||h>21?['Es ist {}.','Der letzte Zug fährt um {}.','Der Nachtbus fährt um {}.']
      :['{}.','Es ist {}.','Der nächste Zug fährt um {}.','Abfahrt um {}.','Die Sitzung beginnt um {}.','Ihr Termin ist um {}.'],
    want:v=>v[0]?[v]:[v,[24,v[1]]], read:readTime },

  umgang:{ name:'Uhrzeit im Alltag', icon:'🥨', ask:'Welche Uhrzeit hörst du?', ph:'z. B. 9.40', mode:'decimal',
    make:()=>[range(1,12),rnd(4)?range(0,11)*5:one([1,2,3,4,26,27,28,29,31,32,33,34,56,57,58,59])],
    words:v=>umgang(...v), show:([h,m])=>(h%12||12)+'.'+p2(m)+' oder '+(h%12?h%12+12:0)+'.'+p2(m)+' Uhr',
    frames:([,m])=>m%5?['Es ist {}.','Es ist schon {}.']
      :['Es ist {}.','Es ist schon {}.','Wir treffen uns um {}.','Kannst du um {} da sein?','Um {} hole ich die Kinder ab.','Das Essen ist um {} fertig.'],
    want:([h,m])=>h%12?[[h%12,m],[h%12+12,m]]:[[12,m],[0,m],[24,m]], read:readTime },

  datum:{ name:'Daten', icon:'📅', mode:'decimal',   // value [day, month, year?], spoken month number: [day, month, 0]
    ask:v=>v[2]?'Welches Datum hörst du? (Tag, Monat, Jahr)':'Welches Datum hörst du? (Tag und Monat)',
    ph:v=>v[2]?'z. B. 24.12.2019':'z. B. 24.12.',
    make(level){
      const m=range(1,12), y=rnd(3)?undefined:level>2&&rnd(2)?range(1950,2005):range(2027,2035);
      return [range(1,new Date(y||2028,m,0).getDate()),m,y===undefined&&level>4&&rnd(3)===0?0:y];
    },
    words:([d,m,y],nom)=>ordinal(d,nom?'e':'en')+' '+(y===0?gross(ordinal(m,nom?'e':'en')):MONATE[m-1])+(y?' '+jahr(y):''),
    show:([d,m,y])=>d+'. '+MONATE[m-1]+(y?' '+y:'')+' ('+d+'.'+m+'.'+(y||'')+')',
    // {} = "dritten", {n} = nominative ("der dritte")
    frames:([,,y])=>y&&y<2010?['Ich bin am {} geboren.','Geboren am {}.']
      :y?['Der Ausweis ist bis zum {} gültig.','Der Vertrag endet am {}.','Stichtag ist der {n}.']
      :['Am {}.','Die Rechnung ist bis zum {} fällig.','Der Vertrag beginnt am {}.','Ihr Termin ist am {}.','Heute ist der {n}.','Ab dem {} bin ich in den Ferien.'],
    want:([d,m,y])=>y?[[d,m,y],[d,m,y%100]]:[[d,m]],
    read(s){
      s=DG.norm(s).replace(/^(am|der|den|dem) /,'');
      let m=s.match(/^(\d{4})-(\d\d?)-(\d\d?)$/); if(m) return [+m[3],+m[2],+m[1]];
      m=s.match(/^(\d\d?)(?:[\s.,\/-]+(\d\d?)|[\s.,\/-]*([a-z]{3,}))(?:[\s.,\/-]+(\d{4}|\d\d))?$/); if(!m) return null;
      const mo=m[2]?+m[2]:({jaenner:1,mrz:3}[m[3]]||MONATE.findIndex(x=>DG.norm(x).startsWith(m[3]))+1);
      return mo>=1&&mo<=12&&+m[1]>=1&&+m[1]<=31?[+m[1],mo].concat(m[4]?+m[4]:[]):null;
    } },

  telefon:{ name:'Telefon', icon:'☎️', ask:'Welche Telefonnummer hörst du?', ph:'z. B. 079 555 40 20', mode:'tel',
    // 555 in the middle: clearly invented numbers. v[2] = read digit by digit ("zwo" instead of "zwei").
    make:level=>[one(['076','077','078','079','079','044','043','031','061','041']),p2(rnd(100))+p2(rnd(100)),level>2&&rnd(3)===0],
    words([a,b,single]){
      const d=s=>[...s].map(c=>single&&c==='2'?'zwo':E[+c]).join(' '), pair=s=>single||s[0]==='0'?d(s):zahl(+s);
      return [d(a),'fünf fünf fünf',pair(b.slice(0,2)),pair(b.slice(2))].join(', ');
    },
    show:([a,b])=>a+' 555 '+b.slice(0,2)+' '+b.slice(2),
    frames:()=>['{}.','Meine Nummer ist {}.','Sie erreichen uns unter {}.','Rufen Sie bitte zurück, unter {}.'],
    want:([a,b])=>[[a,'555',b.slice(0,2),b.slice(2)]],
    read(s){
      const d=s.replace(/\(0\)/,'').replace(/^\s*(\+|00)\s*41/,'0').replace(/[\s.,()\/’'-]/g,'');
      return /^\d{2,}$/.test(d)?[d.slice(0,3),d.slice(3,6),d.slice(6,8),d.slice(8)]:null;
    } },

  jahr:{ name:'Jahreszahlen', icon:'🏛️', ask:'Welches Jahr hörst du?', ph:'z. B. 1764', mode:'decimal',
    make:()=>rnd(3)?range(1801,2025):+one(Object.keys(FAKTEN)),
    words:jahr, show:y=>''+y,
    frames:y=>FAKTEN[y]?['Das war {}.','Im Jahr {}.']:['Das war {}.','Im Jahr {}.','Das Haus wurde {} gebaut.','Die Firma gibt es seit {}.'],
    after:y=>FAKTEN[y]?y+': '+FAKTEN[y]:'',
    want:y=>[[y/100|0,y%100]], read:s=>{ s=s.replace(/[\s'’]/g,''); return /^\d{3,4}$/.test(s)?[+s.slice(0,-2),+s.slice(-2)]:null; } },

  prozent:{ name:'Prozente', icon:'📈', ask:'Wie viel Prozent hörst du?', ph:'z. B. 6,4', mode:'decimal',   // value in hundredths
    make:()=>one([()=>range(2,99)*100,()=>range(1,19)*100+range(1,9)*10,()=>range(0,12)*100+range(1,9)*10,()=>range(0,9)*100+range(1,9)*10+range(1,9)])(),
    words:v=>zahl(v/100|0)+(v%100?' Komma '+[...String(v%100/100).slice(2,4)].map(c=>E[+c]).join(' '):'')+' Prozent',
    show:v=>String(v/100).replace('.',',')+' %',
    frames:v=>['{}.'].concat(v<1300?['Die Mieten sind um {} gestiegen.','Der Zinssatz liegt bei {}.','Die Preise steigen um {}.']
      :v%100?['Der Anteil liegt bei {}.']:['Die Beteiligung lag bei {}.','Etwa {} haben zugestimmt.','Der Anteil liegt bei {}.']),
    want:v=>[[v/100|0,v%100]], read:s=>split(num(s.toLowerCase().replace(/%|prozent/g,'').trim())) },

  gross:{ name:'Große Zahlen', icon:'🏙️', ask:'Welche Zahl hörst du?', ph:'z. B. 12’480', mode:'decimal',
    make(level){
      let n; do{
        const k=rnd(2)+Math.min(2,level/3|0);
        n=k===0?range(1002,9998):k===1?range(102,998)*100:k===2?range(10,998)*1000+one([0,range(1,9)*100,range(102,998)]):range(11,99)*1e5;
      }while(n%100===1||(n/1000|0)%100===1&&n>2000||(n/1e6|0)%100===1&&n>2e6);
      return n;
    },
    words:n=>n>2e6?(n%1e6?zahl(n/1e6|0)+' Komma '+E[n/1e5%10]:zahl(n/1e6|0))+' Millionen':zahl(n),
    voice:w=>w.replace(/tausend(?=.)/,'tausend '),   // a short breath makes the long word easier for the voice
    show:tausend,
    frames:()=>['{}.','Das Projekt kostet {} Franken.','Der Kredit beträgt {} Franken.','Die Stadt hat {} Einwohner.'],
    want:n=>[groups(n)],
    read(s){
      s=s.toLowerCase().replace(/franken|chf|fr\.?|einwohner/g,'').trim();
      let m=s.match(/^([\d.,]+)\s*(mio\.?|millionen|million|tausend)(?:\s+([\d'’ .]+))?$/);
      const x=m?Math.round(num(m[1])*(m[2]==='tausend'?1e3:1e6))+(m[3]?num(m[3]):0):num(s);
      return x>=0&&x%1===0?groups(x):null;
    } },

  adresse:{ name:'Adressen', icon:'🏠', ask:'Welche Adresse hörst du?', ph:'Straße und Hausnummer', mode:'text',   // value [street, number, letter]
    make(){ let n; do n=rnd(4)?range(13,99):range(102,389); while(n%100<2); return [one(STRASSEN),n,rnd(4)?'':one(['a','b','c'])]; },
    words:([s,n,b])=>s+' '+zahl(n)+(b?' '+b.toUpperCase():''), show:([s,n,b])=>s+' '+n+b,
    frames:([s])=>['{}.','Die Adresse ist {}.','Die neue Adresse lautet {}.','Das Paket geht an folgende Adresse: {}.',
      /weg$/.test(s)?'Ich wohne am {}.':'Ich wohne an der {}.'],
    want:([s,n,b])=>[[street(s),n,b]],
    read(s){ const m=s.trim().match(/^(\D*[a-zäöüß]\D*?)\s*(\d{1,4})\s*([a-z]?)\.?$/i); return m?[street(m[1]),+m[2],m[3].toLowerCase()]:null; } }
};
function readTime(s){
  s=s.toLowerCase().replace(/^(um|punkt)\s+/,'').trim();
  const m=s.match(/^(\d\d?)\s*(?:uhr|h|[.:,-])?\s*(\d\d)\s*(?:uhr|h)?\.?$/)||s.match(/^(\d\d?)()\s*(?:uhr|h)?\.?$/);
  return m&&+m[1]<25&&+m[2]<60?[+m[1],+m[2]]:null;
}

// k: category, v: value (given in tests) → everything the page needs for one question
function aufgabe(k,level=0,v=KAT[k].make(level)){
  const c=KAT[k], f=one(c.frames(v)), nom=f.includes('{n}'), w=c.words(v,k==='datum'?nom:!nom);
  const put=x=>{ return gross(f.replace(/\{n?\}/,x)); }, fn=x=>typeof x==='function'?x(v):x;
  return {k,v,words:w,show:c.show(v),text:put(w),say:put(c.voice?c.voice(w):w),ask:fn(c.ask),ph:fn(c.ph),mode:c.mode,after:c.after?c.after(v):''};
}
// → {ok, tip?} or {again: hint} if the input can't be read as an answer at all (doesn't count)
function pruefen(t,input){
  const c=KAT[t.k], want=c.want(t.v), same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const got=c.read(input), ph=punkt(t.k==='adresse'?'z. B. Seeweg 5':t.ph);
  if(!got){   // written in words, or mixed ("5 nach halb 3")
    const x=letters(input.replace(/\d+/g,d=>zahl(+d)));
    if(x&&[c.words(t.v),c.words(t.v,true)].some(w=>letters(w)===x)) return {ok:true};
    return {again:(/\d/.test(input)?'Das kann ich nicht lesen. So geht es: ':'Schreib bitte Ziffern, ')+ph};
  }
  if(want.some(w=>same(w,got))) return {ok:true};
  // A street name may have one slip of the finger, the number may not.
  if(t.k==='adresse'&&got[1]===want[0][1]&&got[2]===want[0][2]&&lev(got[0],want[0][0])===1) return {ok:true,tip:'Fast perfekt. Genau geschrieben: '+t.show+'.'};
  return {ok:false,tip:warum(t,want,got)};
}
function warum(t,want,got){
  const q=s=>'„'+s+'“', w=want[0];
  if(t.k==='umgang'){
    const [h,m]=t.v, g=got[0]*60+got[1], diff=((g-h*60-m)%720+720)%720, next=zahl((h+1)%12||12);
    if(diff===60&&m>20&&m<40) return q('halb '+next)+' ist eine halbe Stunde <b>vor</b> '+next+', also '+(h%12||12)+'.30 und nicht '+((h+1)%12||12)+'.30.';
    if(diff===60&&m>=40) return q('vor '+next)+': Es ist noch nicht '+next+'. Die Stunde davor zählt, also '+(h%12||12)+'.'+p2(m)+'.';
    const ref=m>20&&m<40?30:0, off=m-ref-(m>=40?60:0);
    if(off&&diff===((-2*off)%720+720)%720) return q('vor')+' oder '+q('nach')+'? Hier war es '+q(t.words)+'.';
    if(m===30) return q('halb '+next)+' heißt: Die Hälfte der Stunde bis '+next+' ist vorbei.';
  }
  if(t.k==='uhr'&&w[0]>12&&got[1]===w[1]&&got[0]===w[0]-12) return 'Offiziell zählt man bis 24: '+q(t.words)+' ist nachmittags oder abends.';
  if(t.k==='datum'){
    if(!t.v[2]&&got.length===3&&got[0]===w[0]&&got[1]===w[1]) return 'Tag und Monat stimmen, aber ein Jahr war nicht zu hören.';
    if(t.v[2]&&got.length===2) return 'Das Jahr fehlt noch: '+q(jahr(t.v[2]))+' = '+t.v[2]+'.';
    if(got[0]===w[0]&&got[1]+w[1]===13&&Math.abs(got[1]-w[1])===1) return 'Juni oder Juli? Am Telefon klingt das fast gleich. Manche sagen deshalb „Juno“ und „Julei“.';
  }
  const i=w.findIndex((x,j)=>x!==got[j]), a=+w[i], b=+got[i];
  if(!isNaN(a)&&!isNaN(b)&&(a/100|0)===(b/100|0)&&!(t.k==='telefon'&&(i<2||t.v[2]))&&!(t.k==='prozent'&&i)){
    const x=a%100, y=b%100;
    if(x>20&&x%10&&y===x%10*10+(x/10|0))
      return 'Zahlendreher! Der Einer kommt zuerst: '+q((x%10===1?'ein':E[x%10])+' + und + '+Z[x/10|0])+' = '+x+'.';
    const teen=Math.min(x,y), ty=Math.max(x,y);
    if(teen>12&&teen<20&&ty===teen%10*10) return 'Achte auf die Endung: '+q(zahl(teen))+' = '+teen+', '+q(zahl(ty))+' = '+ty+'.';
  }
  if(t.k==='telefon') return t.v[2]&&/zwo/.test(t.words)&&/2/.test(w[i])?'„zwo“ = 2. Am Telefon sagt man das, damit niemand „drei“ versteht.'
    :'Hier war es '+q(t.words.split(', ')[i])+' = '+w[i]+'.';
  if(t.k==='gross'&&got.length!==w.length&&t.v<1e6) return 'Nach '+q('tausend')+' stehen immer drei Ziffern: '+t.show+'.';
  if(t.k==='gross'&&t.v>2e6&&t.v%1e6) return 'Eine Million hat sechs Nullen: '+q(t.words)+' = '+t.show+'.';
  if(t.k==='prozent'&&i===1&&w[1]) return 'Nach dem Komma liest man jede Ziffer einzeln: '+q(t.words)+' = '+t.show+'.';
  if(t.k==='adresse'&&!i) return 'Die Straße heißt '+q(t.v[0])+'.';
  return punkt(q(t.words)+' = '+t.show);
}

// ---------- sentences: comparison ----------
// Number words of a sentence can also be typed as digits.
let byWord=null;
const wert=w=>{
  if(!byWord){ byWord={}; for(let n=0;n<2100;n++){ byWord[DG.norm(zahl(n))]='n'+n; if(n>1100&&n<2000) byWord[DG.norm(jahr(n))]='n'+n; }
    for(let n=1;n<32;n++) ['e','en','er','es','em'].forEach(e=>byWord[DG.norm(ordinal(n,e))]='o'+n); }
  return /^ein(e|en|em|er|es)?$/.test(w)?'n1':byWord[w];
};
const clean=w=>DG.norm(w).replace(/[^a-z0-9]/g,'');
const woerter=s=>s.split(/\s+/).map(raw=>({full:raw,raw:raw.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,''),n:clean(raw),dot:/^\d+\./.test(raw)})).filter(w=>w.n);
const ziffern=s=>s.replace(/(\d)['’](?=\d{3})/g,'$1')
  .replace(/(\d+)[.,](\d\d)\s*(?:Franken|Fr\.?|CHF)(?=\W|$)/gi,'$1 Franken $2')
  .replace(/\b(?:CHF|Fr\.)\s*(\d+)(?:[.,](\d\d))?/gi,(m,a,b)=>a+' Franken'+(b?' '+b:''))
  .replace(/(\d+)\s*(?:Fr\.|CHF)/gi,'$1 Franken')
  .replace(/\b(\d\d?)[.:](\d\d)(?!\d)(\s*(?:Uhr|h)\b)?/gi,(m,h,mi)=>h+' Uhr'+(+mi?' '+(+mi):''))
  .replace(/\b(\d+)\s*h\b/g,'$1 Uhr').replace(/(\d+)[.,](\d+)/g,'$1 Komma $2').replace(/%/g,' Prozent');
// Both spellings are correct, so splitting or joining these is no mistake.
const BEIDE=['zuhause','aufgrund','mithilfe','anstelle','sodass','infrage','zugunsten','kennenlernen'];
const ohneUmlaut=w=>w.replace(/([aou])e/g,'$1');
const nurUmlaut=(a,b)=>a!==b&&ohneUmlaut(a)===ohneUmlaut(b);
// A slip of the finger: one letter off inside a longer word. Endings and umlauts are never slips, they change the grammar.
const vertippt=(a,b)=>a.length>5&&b.length>4&&a[0]===b[0]&&a.slice(-2)===b.slice(-2)&&!nurUmlaut(a,b)&&lev(a,b)===1;
const gleich=(w,g)=>w.n===g.n||/^\d+$/.test(g.n)&&(v=>v==='n'+ +g.n||g.dot&&v==='o'+ +g.n)(wert(w.n));

/* → {teile, pct, ok} with teile = [{t, want?, got?, satz?, gross?}] (satz = want with its punctuation), t: ok · slip (typo) · wrong · miss · extra ·
   join (one word, typed as two) · part (two words, typed as one). gross: 1 = needs a capital, -1 = needs a small letter */
function vergleich(satz,input){
  const W=woerter(satz), G=woerter(ziffern(input)), n=W.length, m=G.length, c=[], from=[];
  const cost=(w,g)=>gleich(w,g)?0:vertippt(w.n,g.n)?.3:.5+lev(w.n,g.n)/Math.max(w.n.length,g.n.length);
  const cat=(a,i,k)=>a.slice(i,i+k).map(x=>x.n).join('');
  for(let i=0;i<=n;i++){ c[i]=[]; from[i]=[];
    for(let j=0;j<=m;j++){
      let best=i||j?1e9:0, f=null; const tryIt=(di,dj,x)=>{ if(i>=di&&j>=dj&&c[i-di][j-dj]+x<best){ best=c[i-di][j-dj]+x; f=[di,dj]; } };
      if(i&&j) tryIt(1,1,cost(W[i-1],G[j-1]));
      for(const k of [2,3]){
        if(i&&j>=k&&cat(G,j-k,k)===W[i-1].n) tryIt(1,k,.1);
        if(j&&i>=k&&cat(W,i-k,k)===G[j-1].n) tryIt(k,1,.1);
      }
      tryIt(1,0,.75); tryIt(0,1,.75); c[i][j]=best; from[i][j]=f;
    }
  }
  const teile=[]; let i=n,j=m;
  const raw=(a,x,k,f='raw')=>a.slice(x,x+k).map(y=>y[f]).join(' ');
  while(i||j){
    const [di,dj]=from[i][j]; i-=di; j-=dj;
    const want=raw(W,i,di), got=raw(G,j,dj), p={want,got,satz:raw(W,i,di,'full')};
    if(!di) p.t='extra'; else if(!dj) p.t='miss';
    else if(di+dj>2) p.t=BEIDE.includes(cat(W,i,di))?'ok':dj>1?'join':'part';
    else p.t=gleich(W[i],G[j])?'ok':vertippt(W[i].n,G[j].n)?'slip':'wrong';
    if(p.t==='ok'&&i&&/^\p{L}/u.test(got)&&di+dj===2){
      const up=x=>x[0]!==x[0].toLowerCase(); if(up(want)!==up(got)) p.gross=up(want)?1:-1;
    }
    p.n=di; teile.unshift(p);
  }
  const right=teile.reduce((s,p)=>s+({ok:p.n,join:p.n,part:p.n,slip:.5}[p.t]||0),0), extra=teile.filter(p=>p.t==='extra').length;
  const pct=Math.round(100*right/(n+extra));
  return {teile,pct,ok:pct>=90,perfekt:teile.every(p=>p.t==='ok')};
}
// Specific remarks about one comparison (plain text, may contain user input → escape before inserting)
function tipps(teile){
  const q=s=>'„'+s+'“', list=f=>teile.filter(f), out=[];
  list(p=>p.t==='wrong').forEach(p=>{
    const w=clean(p.want), g=clean(p.got), k=Math.min(w.length,g.length);
    if([w,g].sort().join()==='das,dass') out.push(w==='dass'?'„dass“ mit ss leitet einen Nebensatz ein. „das“ kann man durch „dieses“ oder „welches“ ersetzen.':'„das“ mit einem s: Man kann es durch „dieses“ oder „welches“ ersetzen.');
    else if(nurUmlaut(w,g)) out.push('Der Umlaut macht den Unterschied: '+q(p.want)+', nicht '+q(p.got)+'.');
    else if(k>1&&w.slice(0,Math.max(2,k-2))===g.slice(0,Math.max(2,k-2))&&lev(w,g)<=(k>3?2:1)) out.push('Achte auf die Endung: '+q(p.want)+', nicht '+q(p.got)+'.');
  });
  const miss=list(p=>p.t==='miss'), named=(a,x)=>a.slice(0,5).map(p=>q(p[x])).join(', ')+(a.length>5?' …':'');
  if(miss.length&&miss.length<6) out.push('Überhört: '+named(miss,'want')+'.');
  const slip=list(p=>p.t==='slip'); if(slip.length) out.push('Nur vertippt? Richtig ist '+named(slip,'want')+'.');
  list(p=>p.t==='join').forEach(p=>out.push('Das ist ein Wort: '+q(p.want)+'.'));
  list(p=>p.t==='part').forEach(p=>out.push('Getrennt geschrieben: '+q(p.want)+'.'));
  [[1,'Großgeschrieben'],[-1,'Kleingeschrieben']].forEach(([g,name])=>{
    const a=[...new Set(list(p=>p.gross===g).map(p=>p.want))]; if(a.length) out.push(name+': '+a.slice(0,8).join(', ')+(a.length>8?' …':'')+'.');
  });
  return out;
}

// ---------- sentences: [id, Niveau, Satz, Erklärung] ----------
const S=(group,rows)=>rows.map(([id,lv,text,note])=>({id:'s-'+id,lv,text,note,group}));
const saetze=[
  ...S('Büro',[
    ['unterlagen','B1+','Könntest du mir die Unterlagen bis morgen Mittag schicken?','jemandem (Dativ: mir) etwas (Akkusativ: die Unterlagen) schicken. Nach „morgen“ schreibt man die Tageszeit groß.'],
    ['sitzung-ausfallen','B1+','Die Sitzung fällt heute leider aus, weil zwei Kollegen krank sind.','ausfallen ist trennbar: „fällt … aus“. Nach „weil“ steht das Verb am Ende.'],
    ['melden','B1+','Ich melde mich bei dir, sobald ich mehr weiß.','sich melden bei + Dativ. Nach „sobald“ steht das Verb am Ende.'],
    ['verschieben','B1+','Wir sollten den Termin auf nächsten Donnerstag verschieben.','verschieben auf + Akkusativ: „auf nächsten Donnerstag“.'],
    ['geeinigt','B2','Bevor wir weitermachen, möchte ich kurz zusammenfassen, worauf wir uns geeinigt haben.','sich einigen auf → Fragewort „worauf“. Im Nebensatz steht das Verb am Ende.'],
    ['zeitplan','B2','Trotz des engen Zeitplans haben wir alle Tests rechtzeitig abgeschlossen.','trotz + Genitiv: „des engen Zeitplans“. In der Schweiz hört man oft auch den Dativ.'],
    ['deine-stelle','B2','An deiner Stelle würde ich den Vorschlag zuerst mit dem Team besprechen.','„An deiner Stelle würde ich …“ ist ein höflicher Rat. mit + Dativ: „mit dem Team“.'],
    ['schnittstelle','B2','Für die neue Schnittstelle brauchen wir noch eine saubere Dokumentation.','für + Akkusativ: „für die neue Schnittstelle“. Eine Schnittstelle verbindet zwei Systeme.'],
    ['umsetzung','C1','Der Entwurf überzeugt mich grundsätzlich, allerdings sehe ich bei der Umsetzung noch einige Risiken.','„allerdings“ steht hier auf Position 1, danach kommt direkt das Verb: „allerdings sehe ich“.'],
    ['einbezogen','C1','Es wäre hilfreich gewesen, wenn man uns früher einbezogen hätte.','Konjunktiv II der Vergangenheit: „wäre … gewesen“, „hätte … einbezogen“. Es ist also nicht passiert.'],
    ['aufwand','C1','Ob sich der zusätzliche Aufwand lohnt, lässt sich im Moment kaum abschätzen.','„lässt sich kaum abschätzen“ = man kann es kaum abschätzen. Der ob-Satz steht auf Position 1.'],
    ['mittel','C1','Angesichts der knappen Mittel müssen wir uns auf das Wesentliche beschränken.','angesichts + Genitiv. „das Wesentliche“ ist ein nominalisiertes Adjektiv und wird großgeschrieben.']
  ]),
  ...S('Telefon',[
    ['langsamer','B1+','Können Sie bitte etwas langsamer sprechen?','Komparativ: langsam → langsamer. Dein wichtigster Satz am Telefon!'],
    ['frau-keller','B1+','Guten Tag, ich möchte gern mit Frau Keller sprechen.','sprechen mit + Dativ. „möchte gern“ klingt höflicher als „will“.'],
    ['verbindung','B1+','Die Verbindung ist schlecht, ich rufe Sie gleich zurück.','zurückrufen ist trennbar und hat den Akkusativ: jemanden zurückrufen.'],
    ['ausrichten','B2','Könnten Sie ihm bitte ausrichten, dass ich angerufen habe?','jemandem (Dativ: ihm) etwas ausrichten = eine Nachricht weitergeben. „dass“ mit ss.'],
    ['besprechung','B2','Sie ist gerade in einer Besprechung, soll sie Sie zurückrufen?','Wo? → Dativ: „in einer Besprechung“. Zuerst „sie“ (die Kollegin), dann „Sie“ (höfliche Anrede).'],
    ['worum','B2','Darf ich fragen, worum es geht?','es geht um … → Fragewort „worum“.'],
    ['zustaendig','B2','Einen Moment bitte, ich verbinde Sie mit der zuständigen Kollegin.','verbinden mit + Dativ: „mit der zuständigen Kollegin“.'],
    ['hinterlassen','B2','Falls niemand abnimmt, hinterlassen Sie mir einfach eine Nachricht.','abnehmen ist trennbar, hinterlassen nicht. „falls“ = wenn (aber es ist nicht sicher).'],
    ['rechnung','B2','Ich hätte da noch eine Frage zu meiner letzten Rechnung.','„Ich hätte eine Frage“ ist höflicher als „ich habe“. eine Frage zu + Dativ.'],
    ['unterbreche','B2','Entschuldigen Sie, dass ich Sie unterbreche, aber den letzten Satz habe ich nicht verstanden.','unterbrechen ist untrennbar: „ich unterbreche Sie“. Akkusativ: „den letzten Satz“.'],
    ['ruecksprache','C1','Da muss ich zuerst Rücksprache mit meiner Vorgesetzten halten.','Rücksprache halten mit + Dativ = etwas mit jemandem klären, bevor man entscheidet.'],
    ['frueher-melden','C1','Sie hätten sich ruhig schon früher bei uns melden können.','Vergangenheit mit Modalverb: „hätten … melden können“ (zwei Infinitive). „ruhig“ heißt hier: Das wäre kein Problem gewesen.']
  ]),
  ...S('Ämter & Verträge',[
    ['ausweis','B1+','Bitte bringen Sie einen gültigen Ausweis und zwei Fotos mit.','mitbringen ist trennbar. Akkusativ maskulin: „einen gültigen Ausweis“.'],
    ['adresse-melden','B1+','Bis wann muss ich der Gemeinde meine neue Adresse melden?','jemandem (Dativ: der Gemeinde) etwas (Akkusativ: meine neue Adresse) melden.'],
    ['anmelden','B1+','Innerhalb von vierzehn Tagen müssen Sie sich bei der Gemeinde anmelden.','innerhalb von + Dativ: „von vierzehn Tagen“. sich anmelden bei + Dativ.'],
    ['ausgefuellt','B2','Das Formular muss vollständig ausgefüllt und unterschrieben sein.','Zustandspassiv: „muss ausgefüllt sein“ = Beim Abgeben ist das schon gemacht.'],
    ['bewilligung','B2','Für die Verlängerung der Bewilligung sind folgende Unterlagen nötig.','Genitiv: „die Verlängerung der Bewilligung“. 🇨🇭 die Bewilligung = die Erlaubnis.'],
    ['frist','B2','Der Mietvertrag kann mit einer Frist von drei Monaten gekündigt werden.','Passiv mit Modalverb: „kann … gekündigt werden“. „von drei Monaten“ ist Dativ Plural.'],
    ['verordnung','B2','Die Krankenkasse übernimmt die Kosten nur, wenn eine ärztliche Verordnung vorliegt.','„liegt vor“ = ist vorhanden. „die Verordnung“ heißt hier: Die Ärztin hat es verschrieben.'],
    ['steuern','B2','Haben Sie die Steuererklärung schon eingereicht oder brauchen Sie eine Fristverlängerung?','einreichen, eingereicht = offiziell abgeben. Zwei lange Wörter: Steuer-erklärung, Frist-verlängerung.'],
    ['ueberweisen','B2','Wir bitten Sie, den ausstehenden Betrag umgehend zu überweisen.','jemanden bitten, etwas zu tun. „ausstehend“ = noch nicht bezahlt, „umgehend“ = sofort.'],
    ['einsprache','C1','Gegen diesen Entscheid können Sie innert dreißig Tagen Einsprache erheben.','🇨🇭 „innert“ = innerhalb von, „der Entscheid“ = die Entscheidung, „die Einsprache“ = der Einspruch.'],
    ['in-kraft','C1','Sofern keine Einwände bestehen, tritt die Regelung am ersten Januar in Kraft.','in Kraft treten = ab dann gelten. „sofern“ = wenn, unter der Bedingung.'],
    ['gesuch','C1','Aufgrund fehlender Angaben konnte Ihr Gesuch bisher nicht bearbeitet werden.','aufgrund + Genitiv: „fehlender Angaben“. 🇨🇭 das Gesuch = der Antrag.']
  ]),
  ...S('Unterwegs',[
    ['gleis','B1+','Der Zug nach Bern fährt heute ausnahmsweise von Gleis acht ab.','abfahren ist trennbar. „ausnahmsweise“ = anders als normal.'],
    ['bus-halten','B1+','Entschuldigung, hält dieser Bus auch am Hauptbahnhof?','halten mit Umlaut: „der Bus hält“. am = an dem (Dativ, wo?).'],
    ['anschluss','B1+','Wir haben den Anschluss verpasst, weil unser Zug Verspätung hatte.','verpassen + Akkusativ: „den Anschluss“. Nach „weil“ steht das Verb am Ende.'],
    ['tram-flughafen','B1+','Am schnellsten kommst du mit dem Tram zum Flughafen.','🇨🇭 „das Tram“, in Deutschland meist „die Tram“. Superlativ: am schnellsten.'],
    ['abo','B1+','Ihr Abonnement ist auf dieser Strecke leider nicht gültig.','Wo? → Dativ: „auf dieser Strecke“.'],
    ['stoerung','B2','Wegen einer technischen Störung ist die Strecke zwischen Zürich und Winterthur unterbrochen.','wegen + Genitiv: „wegen einer technischen Störung“.'],
    ['umsteigen','B2','Reisende nach Basel werden gebeten, in Olten umzusteigen.','Bei trennbaren Verben steht „zu“ in der Mitte: um-zu-steigen.'],
    ['nicht-ueberall','B2','Bitte beachten Sie, dass dieser Zug nicht an allen Bahnhöfen hält.','„dass“ leitet einen Nebensatz ein: Das Verb „hält“ steht am Ende.'],
    ['bahnsteig','B2','Achten Sie beim Aussteigen bitte auf den Abstand zwischen Zug und Bahnsteig.','achten auf + Akkusativ: „auf den Abstand“. 🇨🇭 In der Schweiz heißt er meist „der Perron“.'],
    ['erstatten','C1','Fahrkarten, die online gekauft wurden, können am Schalter nicht erstattet werden.','Relativsatz im Passiv: „die … gekauft wurden“. Passiv mit Modalverb: „können … erstattet werden“.'],
    ['frueheres-tram','C1','Hätten wir das frühere Tram genommen, wären wir jetzt schon da.','Bedingung ohne „wenn“: Das Verb rückt auf Position 1. „Hätten wir …“ = Wenn wir … hätten.'],
    ['fahrleitung','C1','Infolge einer Fahrleitungsstörung kommt es auf dieser Linie zu erheblichen Verspätungen.','infolge + Genitiv. „es kommt zu“ + Dativ = etwas passiert. Typische Durchsage!']
  ]),
  ...S('Small Talk',[
    ['wochenende','B1+','Hast du am Wochenende schon etwas vor?','etwas vorhaben = etwas geplant haben. Das Verb ist trennbar: „hast … vor“.'],
    ['seit-wann','B1+','Seit wann wohnst du eigentlich in Zürich?','„seit“ + Präsens: Du wohnst jetzt noch da. „seit“ mit t = Zeit.'],
    ['ferien','B1+','Ich freue mich schon auf die Ferien in den Bergen.','sich freuen auf + Akkusativ (Zukunft). „in den Bergen“ ist Dativ Plural (wo?).'],
    ['wetter','B1+','Bei diesem Wetter würde ich am liebsten zu Hause bleiben.','bei + Dativ: „bei diesem Wetter“. „zu Hause“ und „zuhause“ sind beide richtig.'],
    ['laeden','B1+','Stimmt es, dass die Läden hier am Sonntag geschlossen sind?','der Laden, die Läden. Nach „dass“ steht das Verb am Ende.'],
    ['eingelebt','B2','Hast du dich in der Schweiz schon gut eingelebt?','sich einleben = sich an einem neuen Ort langsam wohlfühlen.'],
    ['empfohlen','B2','Das Restaurant, das du mir empfohlen hast, war wirklich ausgezeichnet.','Relativpronomen „das“ mit einem s: Es bezieht sich auf „das Restaurant“.'],
    ['dialekt','B2','An den Dialekt habe ich mich immer noch nicht ganz gewöhnt.','sich gewöhnen an + Akkusativ: „an den Dialekt“.'],
    ['grill','C1','Kaum hatten wir den Grill angezündet, fing es an zu regnen.','kaum + Plusquamperfekt, dann Präteritum: Das eine war gerade fertig, da kam das andere.'],
    ['je-desto','B2','Je länger ich hier lebe, desto besser verstehe ich den Humor.','je + Komparativ (Verb am Ende), desto + Komparativ (danach direkt das Verb).'],
    ['umzug','C1','Ehrlich gesagt hätte ich mir den Umzug einfacher vorgestellt.','sich (Dativ: mir) etwas vorstellen. „hätte … vorgestellt“: In Wirklichkeit war es schwerer.'],
    ['anders-gemacht','C1','An seiner Stelle hätte ich das wahrscheinlich auch nicht anders gemacht.','Konjunktiv II der Vergangenheit: „hätte … gemacht“. „an seiner Stelle“ = wenn ich er wäre.']
  ]),
  ...S('Wohnen & Alltag',[
    ['schluessel','B1+','Der Schlüssel liegt unter der Matte vor der Tür.','Wo liegt er? → Dativ: „unter der Matte“, „vor der Tür“.'],
    ['heizung','B1+','Die Heizung funktioniert seit gestern Abend nicht mehr.','seit + Präsens. Nach „gestern“ schreibt man die Tageszeit groß: „gestern Abend“.'],
    ['handwerker','B1+','Der Handwerker kommt am Montag zwischen acht und zehn Uhr vorbei.','vorbeikommen ist trennbar. „zwischen acht und zehn Uhr“: Ziffern sind auch richtig.'],
    ['paket','B2','Das Paket ist gestern beim Nachbarn abgegeben worden.','Passiv im Perfekt: „ist … abgegeben worden“ (ohne ge-). n-Deklination: „beim Nachbarn“.'],
    ['kaution','B2','Für die Wohnung mussten wir drei Monatsmieten als Kaution hinterlegen.','eine Kaution hinterlegen = Geld als Sicherheit bezahlen. „mussten“ (Vergangenheit) ohne Umlaut.'],
    ['laerm','B2','Nach zweiundzwanzig Uhr sollte man im Haus keinen Lärm mehr machen.','„sollte“ = Empfehlung. Akkusativ maskulin: „keinen Lärm“.'],
    ['arzttermin','B2','Ich habe den Arzttermin völlig vergessen und muss einen neuen vereinbaren.','„einen neuen“ (Termin): Das Nomen fehlt, aber die Endungen bleiben.'],
    ['kratzer','B2','Bei der Wohnungsübergabe wurden mehrere Kratzer im Boden festgestellt.','Passiv im Präteritum: „wurden … festgestellt“ (ohne Umlaut).'],
    ['schaden','B2','Die Verwaltung hat uns versprochen, dass der Schaden noch diese Woche behoben wird.','einen Schaden beheben = reparieren. „noch diese Woche“ ist Akkusativ (Zeitangabe).'],
    ['abfall','C1','Wer seinen Abfall nicht richtig trennt, muss mit einer Buße rechnen.','rechnen mit + Dativ = etwas erwarten. 🇨🇭 die Buße (Busse) = das Bußgeld.'],
    ['klingeln','C1','Anstatt sich zu beschweren, hätte er doch einfach klingeln können.','anstatt … zu + Infinitiv. Vergangenheit mit Modalverb: „hätte … klingeln können“.'],
    ['nebenkosten','C1','Die Nebenkosten sind im Mietzins nicht enthalten und werden einmal im Jahr abgerechnet.','enthalten sein in + Dativ: „im Mietzins“. 🇨🇭 der Mietzins = die Miete.']
  ])
];

// ---------- messages: q = [Frage, richtig, falsch, falsch, Erklärung] ----------
const nachrichten=[
  {id:'n-gleiswechsel',lv:'B1+',icon:'🚉',titel:'Durchsage am Bahnhof',
    text:'Information zum Interregio nach Luzern, Abfahrt um {vierzehn Uhr fünfunddreißig|14.35 Uhr}. Dieser Zug fährt heute nicht auf Gleis {sieben|7} ab, sondern auf Gleis {neun|9}. Die Abfahrt verspätet sich um etwa {zehn|10} Minuten. Wir bitten um Entschuldigung.',
    q:[['Auf welchem Gleis fährt der Zug heute ab?','Gleis 9','Gleis 7','Gleis 10','„nicht auf Gleis 7 ab, sondern auf Gleis 9“. Nach „sondern“ kommt die richtige Information.'],
       ['Wann fährt der Zug ungefähr ab?','um 14.45 Uhr','um 14.35 Uhr','um 14.25 Uhr','Geplant war 14.35 Uhr, dazu kommen etwa 10 Minuten Verspätung.']]},
  {id:'n-anschluss',lv:'B2',icon:'🚆',titel:'Durchsage im Zug',
    text:'Meine Damen und Herren, unser Zug hat zurzeit {sechs|6} Minuten Verspätung. Der Grund dafür ist eine Störung an einem Signal. Die Anschlüsse nach Chur und {Sankt Gallen|St. Gallen} warten. Reisende nach Schaffhausen nehmen bitte die S-Bahn um {achtzehn Uhr zwölf|18.12 Uhr}.',
    q:[['Warum hat der Zug Verspätung?','wegen eines technischen Problems','wegen eines Unfalls','weil zu viele Leute eingestiegen sind','„eine Störung an einem Signal“ ist ein technisches Problem.'],
       ['Wer erreicht den geplanten Anschluss nicht?','Reisende nach Schaffhausen','Reisende nach Chur','Reisende nach St. Gallen','Die Anschlüsse nach Chur und St. Gallen warten. Nur für Schaffhausen gibt es eine andere Verbindung.']]},
  {id:'n-wasser',lv:'B2',icon:'📞',titel:'Sprachnachricht der Hausverwaltung',
    text:'Guten Tag, hier ist die Hausverwaltung. Am Donnerstag wird bei Ihnen im Haus das Wasser abgestellt, und zwar von neun bis ungefähr elf Uhr. Füllen Sie vorher am besten einen Krug mit Wasser, falls Sie in dieser Zeit zu Hause sind. Die Heizung ist davon nicht betroffen.',
    q:[['Was passiert am Donnerstag?','Es gibt etwa zwei Stunden lang kein Wasser.','Die Heizung wird repariert.','Die Verwaltung kommt in die Wohnung.','„das Wasser abstellen“ = Es kommt kein Wasser mehr. Von neun bis elf Uhr sind es zwei Stunden.'],
       ['Was gilt für die Heizung?','Sie funktioniert wie immer.','Sie ist zwei Stunden lang aus.','Man soll sie vorher ausschalten.','„nicht betroffen“ = Für die Heizung ändert sich nichts.'],
       ['Was soll man vorher tun?','Wasser in einen Krug füllen','die Verwaltung zurückrufen','die Fenster schließen','„Füllen Sie vorher am besten einen Krug mit Wasser.“']]},
  {id:'n-praxis',lv:'B1+',icon:'🩺',titel:'Sprachnachricht der Arztpraxis',
    text:'Guten Tag, hier ist die Praxis am See. Wir müssen Ihren Termin vom Dienstag leider verschieben, weil die Ärztin krank ist. Wir können Ihnen Mittwoch um Viertel nach acht oder Freitag um halb drei anbieten. Bitte rufen Sie uns bis morgen Mittag zurück.',
    q:[['Warum wird der Termin verschoben?','Die Ärztin ist krank.','Die Praxis zieht um.','Die Patientin hat abgesagt.','„weil die Ärztin krank ist“'],
       ['Um wie viel Uhr wäre der Termin am Freitag?','um 14.30 Uhr','um 15.30 Uhr','um 15.00 Uhr','„halb drei“ ist eine halbe Stunde vor drei, am Nachmittag also 14.30 Uhr.'],
       ['Was soll man tun?','bis morgen Mittag anrufen','am Mittwoch in die Praxis kommen','auf einen Anruf warten','„Bitte rufen Sie uns bis morgen Mittag zurück.“ Erst dann ist ein neuer Termin fest.']]},
  {id:'n-version',lv:'B2',icon:'💬',titel:'Nachricht vom Team',
    text:'Hallo zusammen, eine kurze Info zur neuen Version. Wir haben gestern Abend noch einen Fehler bei der Anmeldung gefunden. Deshalb veröffentlichen wir die neue Version nicht heute, sondern erst am Montag. Wer bis dahin noch etwas testen kann, meldet sich bitte bei mir. Die Präsentation beim Kunden findet trotzdem wie geplant statt.',
    q:[['Warum kommt die neue Version später?','Es gibt noch einen Fehler.','Der Kunde hat neue Wünsche.','Im Team sind Leute krank.','„noch einen Fehler bei der Anmeldung gefunden“. „Deshalb“ zeigt: Das ist der Grund.'],
       ['Was findet wie geplant statt?','die Präsentation beim Kunden','die Veröffentlichung','das Treffen am Montag','„trotzdem wie geplant“: Die Präsentation wird nicht verschoben.'],
       ['Wer soll sich melden?','Leute, die beim Testen helfen können','Leute, die den Fehler gemacht haben','Leute, die nicht zur Präsentation kommen','„Wer bis dahin noch etwas testen kann, meldet sich bitte bei mir.“ „Wer …“ heißt: jede Person, die …']]},
  {id:'n-laden',lv:'B1+',icon:'🛒',titel:'Durchsage im Supermarkt',
    text:'Liebe Kundinnen und Kunden, wir schließen in {fünfzehn|15} Minuten. Bitte gehen Sie mit Ihren Einkäufen langsam zur Kasse. Morgen bleibt unser Geschäft wegen des Feiertags geschlossen. Am Freitag sind wir ab {sieben|7} Uhr wieder für Sie da.',
    q:[['Wie lange ist der Laden heute noch offen?','noch 15 Minuten','noch 50 Minuten','noch eine Stunde','„in fünfzehn Minuten“. Achte auf die Endung: fünfzehn (15), fünfzig (50).'],
       ['Wann kann man hier wieder einkaufen?','am Freitag ab 7 Uhr','morgen ab 7 Uhr','morgen, aber nur bis Mittag','Morgen ist Feiertag. Der Laden öffnet erst am Freitag wieder.']]},
  {id:'n-amt',lv:'B2',icon:'🏛️',titel:'Sprachnachricht vom Einwohneramt',
    text:'Guten Tag, hier ist das Einwohneramt. Ihre Anmeldung ist bei uns eingegangen, aber es fehlt noch eine Kopie Ihres Mietvertrags. Sie können sie uns per E-Mail schicken oder persönlich vorbeibringen. Sobald alles vollständig ist, bekommen Sie die Bestätigung mit der Post.',
    q:[['Was braucht das Amt noch?','eine Kopie des Mietvertrags','eine Kopie des Ausweises','eine Unterschrift','„es fehlt noch eine Kopie Ihres Mietvertrags“'],
       ['Wie bekommt man die Bestätigung?','per Post','per E-Mail','persönlich am Schalter','E-Mail und Schalter gelten für die Kopie. Die Bestätigung kommt „mit der Post“.']]},
  {id:'n-stau',lv:'B2',icon:'🚗',titel:'Sprachnachricht einer Kollegin',
    text:'Hallo, ich stehe im Stau und schaffe es nicht pünktlich zur Sitzung. Könntest du bitte schon ohne mich anfangen und die ersten zwei Punkte übernehmen? Die Folien liegen im gemeinsamen Ordner. Ich komme spätestens um {zehn Uhr dreißig|10.30 Uhr} dazu.',
    q:[['Was soll man für die Kollegin tun?','die Sitzung ohne sie beginnen','die Sitzung verschieben','die Folien vorbereiten','„ohne mich anfangen und die ersten zwei Punkte übernehmen“'],
       ['Wo sind die Folien?','im gemeinsamen Ordner','bei der Kollegin im Auto','im Sitzungszimmer','„Die Folien liegen im gemeinsamen Ordner.“ Sie sind also schon fertig.'],
       ['Wann kommt die Kollegin?','um 10.30 Uhr oder etwas früher','erst nach 10.30 Uhr','Sie kommt heute nicht.','„spätestens um 10.30 Uhr“ = nicht später als 10.30 Uhr.']]},
  {id:'n-versicherung',lv:'C1',icon:'🧾',titel:'Sprachnachricht der Versicherung',
    text:'Guten Tag, ich rufe wegen Ihrer Schadensmeldung an. Grundsätzlich übernehmen wir die Kosten für die Reparatur, allerdings abzüglich des Selbstbehalts von {zweihundert|200} Franken. Damit wir den Fall abschließen können, benötigen wir noch die Originalrechnung. Ein Kostenvoranschlag reicht dafür leider nicht aus.',
    q:[['Wer bezahlt die Reparatur?','die Versicherung, bis auf 200 Franken','die Versicherung, höchstens 200 Franken','der Kunde, den ganzen Betrag','„abzüglich des Selbstbehalts“ = minus 200 Franken. Diesen Teil bezahlt der Kunde selbst.'],
       ['Welches Dokument fehlt noch?','die Originalrechnung','ein Kostenvoranschlag','die Schadensmeldung','Ein Kostenvoranschlag (vorher geschätzte Kosten) „reicht dafür leider nicht aus“.']]},
  {id:'n-flughafen',lv:'B2',icon:'✈️',titel:'Durchsage am Flughafen',
    text:'Letzter Aufruf für alle Passagiere nach Hamburg. Bitte begeben Sie sich umgehend zum Ausgang {B siebenunddreißig|B 37}. Der Ausgang schließt in wenigen Minuten. Wer nicht rechtzeitig dort ist, wird nicht mehr mitgenommen, und das Gepäck wird wieder ausgeladen.',
    q:[['Zu welchem Ausgang muss man gehen?','B 37','B 73','B 27','„siebenunddreißig“: zuerst der Einer (7), dann der Zehner (30).'],
       ['Was passiert mit Passagieren, die zu spät kommen?','Sie dürfen nicht mehr mitfliegen.','Sie bekommen sofort einen neuen Platz.','Das Flugzeug wartet noch auf sie.','„Wer nicht rechtzeitig dort ist, wird nicht mehr mitgenommen“. Auch das Gepäck bleibt hier.']]},
  {id:'n-velo',lv:'B2',icon:'🚲',titel:'Sprachnachricht der Velowerkstatt',
    text:'Guten Tag, Ihr Velo ist fertig. Wir haben die Bremsen ersetzt und die Kette geölt. Das Hinterrad war in Ordnung, deshalb ist es günstiger geworden als gedacht, nämlich {hundertzwanzig|120} Franken. Abholen können Sie es heute noch bis {achtzehn|18} Uhr und samstags nur am Vormittag.',
    q:[['Was wurde ersetzt?','die Bremsen','die Kette','das Hinterrad','Die Bremsen sind neu, die Kette wurde nur geölt, und das Hinterrad war in Ordnung.'],
       ['Was sagt die Werkstatt zum Preis?','Er ist niedriger als erwartet.','Er ist höher als erwartet.','Er steht noch nicht fest.','„günstiger geworden als gedacht“ = Es kostet weniger, nämlich 120 Franken.'],
       ['Wann kann man das Velo am Samstag abholen?','am Vormittag','am Nachmittag','den ganzen Tag bis 18 Uhr','„samstags nur am Vormittag“. Bis 18 Uhr geht es nur heute.']]},
  {id:'n-kita',lv:'C1',icon:'🧸',titel:'Nachricht der Kita',
    text:'Liebe Eltern, wegen einer Weiterbildung bleibt die Kita am kommenden Freitag geschlossen. Wer für diesen Tag keine andere Lösung findet, kann sich bis Mittwoch bei der Leitung melden. Für diese Kinder richten wir eine kleine Notgruppe ein, allerdings nur bis {vierzehn|14} Uhr. An den Kosten ändert sich dadurch nichts.',
    q:[['Warum ist die Kita am Freitag geschlossen?','Das Team hat eine Weiterbildung.','Es ist ein Feiertag.','Zu viele Kinder sind krank.','„wegen einer Weiterbildung“'],
       ['Für wen ist die Notgruppe?','für Kinder, die sonst niemand betreuen kann','für alle Kinder, die gern kommen möchten','für kranke Kinder','„Wer für diesen Tag keine andere Lösung findet“, kann sich melden. Für diese Kinder gibt es die Gruppe.'],
       ['Was gilt für die Notgruppe?','Sie endet um 14 Uhr.','Sie kostet extra.','Sie beginnt um 14 Uhr.','„allerdings nur bis 14 Uhr“. An den Kosten ändert sich nichts.']]},
  {id:'n-baustelle',lv:'B2',icon:'🚧',titel:'Durchsage im Tram',
    text:'Wegen Bauarbeiten fährt das Tram Nummer {dreizehn|13} am Wochenende nur bis zum Hauptbahnhof. Auf der restlichen Strecke sind Ersatzbusse im Einsatz. Planen Sie bitte etwa {zwanzig|20} Minuten mehr Zeit ein. Ab Montag fahren alle Trams wieder normal.',
    q:[['Was gilt am Wochenende?','Auf einem Teil der Strecke fahren Busse.','Das Tram fährt gar nicht.','Das Tram fährt nur am Hauptbahnhof nicht.','„nur bis zum Hauptbahnhof“, danach gibt es „Ersatzbusse“.'],
       ['Wie viel länger dauert die Fahrt ungefähr?','20 Minuten','13 Minuten','30 Minuten','„etwa 20 Minuten mehr Zeit“. Die 13 war die Nummer des Trams.']]},
  {id:'n-bewerbung',lv:'B2',icon:'💼',titel:'Sprachnachricht nach einem Gespräch',
    text:'Guten Tag, vielen Dank für das Gespräch in der letzten Woche. Sie haben uns überzeugt, und wir möchten Sie gern ein zweites Mal einladen. Diesmal sprechen Sie mit der Abteilungsleiterin und lösen eine kleine Aufgabe. Passt Ihnen der {zwölfte|12.} Mai um {neun|9} Uhr?',
    q:[['Was ist die wichtigste Information?','Es gibt ein zweites Gespräch.','Man bekommt die Stelle.','Man bekommt eine Absage.','„wir möchten Sie gern ein zweites Mal einladen“. Das ist noch keine Zusage.'],
       ['Was ist beim nächsten Mal neu?','Man muss eine Aufgabe lösen.','Man lernt das ganze Team kennen.','Das Gespräch findet am Telefon statt.','„Diesmal sprechen Sie mit der Abteilungsleiterin und lösen eine kleine Aufgabe.“'],
       ['Welcher Termin wird vorgeschlagen?','12. Mai, 9 Uhr','2. Mai, 9 Uhr','9. Mai, 12 Uhr','„der zwölfte Mai um neun Uhr“']]},
  {id:'n-wetter',lv:'C1',icon:'🌫️',titel:'Wetterbericht im Radio',
    text:'Und nun das Wetter für die Deutschschweiz. Am Vormittag hält sich im Flachland zäher Nebel, darüber scheint verbreitet die Sonne. Im Laufe des Nachmittags löst sich der Nebel fast überall auf. Die Höchstwerte liegen bei {dreizehn|13} Grad, in der Nacht sinken die Temperaturen unter null.',
    q:[['Wo scheint am Vormittag die Sonne?','in den Bergen, über dem Nebel','im Flachland','nirgends','Im Flachland „hält sich“ der Nebel (er bleibt), „darüber“ scheint die Sonne.'],
       ['Was passiert am Nachmittag?','Der Nebel verschwindet fast überall.','Der Nebel wird dichter.','Es beginnt zu regnen.','„löst sich … auf“ = verschwindet langsam.'],
       ['Wie warm wird es höchstens?','13 Grad','30 Grad','3 Grad','„dreizehn Grad“. Achte auf die Endung: dreizehn (13), dreißig (30).']]},
  {id:'n-uebung',lv:'B2',icon:'🚨',titel:'Durchsage im Bürogebäude',
    text:'Achtung, dies ist eine Übung. Bitte verlassen Sie das Gebäude ruhig über die Treppen und benutzen Sie nicht den Lift. Lassen Sie Ihre Sachen am Arbeitsplatz und nehmen Sie nur das Nötigste mit. Der Sammelplatz ist auf dem Parkplatz hinter dem Haus.',
    q:[['Brennt es wirklich?','Nein, es ist nur eine Übung.','Ja, im Lift.','Ja, auf dem Parkplatz.','„Achtung, dies ist eine Übung.“'],
       ['Wo trifft man sich draußen?','hinter dem Haus','vor dem Haupteingang','im Treppenhaus','„Der Sammelplatz ist auf dem Parkplatz hinter dem Haus.“']]}
];
const laut=s=>s.replace(/\{([^|}]*)\|[^}]*\}/g,'$1'), lesbar=s=>s.replace(/\{[^|}]*\|([^}]*)\}/g,'$1');

DG.diktat={kategorien:KAT,aufgabe,pruefen,saetze,vergleich,tipps,nachrichten,laut,lesbar,
  zahl,jahr,ordinal,zeit,umgang,num,
  // One utterance per sentence: long ones are cut off by some browsers.
  teile:s=>s.match(/[^.!?]+[.!?]+/g).map(x=>x.trim())};
})();
