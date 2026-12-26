(()=>{
/* „Wem oder wen?“: one card = one verb. Every time it comes up, one of its sentences is taken, so the learner remembers the verb, not a sentence.
   [verb, case, English, [sentences], note?]  case: D = Dativ, A = Akkusativ, DA = person in the dative and thing in the accusative
     (sentences of a DA verb ask for the person; with „A:“ in front they ask for the thing).
   Gap: {m der Kollege>Kollegen} = gender (m f n, p = plural), base form, > the noun as it stands in the sentence if it changes; the gap takes only the
     determiner. {ich} {du} {er} {Sie} {wer} = a pronoun.
   Exactly one of the forms may be right, so read every sentence with all of them:
   - plural only with nouns that end in -n in every case (Kunden, Regeln): with others the noun shows the dative;
   - with a dative verb no noun like Kollege, Kunde, Nachbar: „Ich helfe den Nachbarn“ is right too (plural);
   - with an accusative verb the subject must be clear by itself: „Das Team lobt der Praktikant“ is correct German too (the trainee praises the team).
     Safe are ich, du, wir, er, a masculine subject, or a noun that shows the case (Kollegen, Praktikanten);
   - no verbs that take both cases for the same thing (kosten, kündigen in the south).
   Every topic holds verbs of both kinds, otherwise its round would always have the same answer. The verb is the id: never change it. */
const DET={d:{m:['der','den','dem'],f:['die','die','der'],n:['das','das','dem'],p:['die','die','den']},
  dies:{m:['dieser','diesen','diesem'],f:['diese','diese','dieser'],n:['dieses','dieses','diesem'],p:['diese','diese','diesen']},
  ein:{m:['','en','em'],f:['e','e','er'],n:['','','em'],p:['e','e','en']}};
const PRO={ich:['ich','mich','mir'],du:['du','dich','dir'],er:['er','ihn','ihm'],Sie:['Sie','Sie','Ihnen','Ihr'],wer:['wer','wen','wem']};
// Feminine, neuter and plural have only two forms. Their third option never fits: dem (feminine), den (neuter), der (plural).
const EXTRA={f:['m',2],n:['m',1],p:['f',2]};
const up=s=>s.charAt(0).toUpperCase()+s.slice(1), en=s=>'<span lang="en">'+s+'</span>', GAP='<span class="gap">&nbsp;</span>';
function forms(g,base){   // → {f:[Nominativ, Akkusativ, Dativ], opts, noun}
  if(!g) return {f:PRO[base],opts:[...new Set(PRO[base])],noun:''};
  const [det,...rest]=base.split(' '), noun=rest.join(' '), d=/^d(er|ie|as)$/.test(det), dies=/^dies/.test(det), stem=d||dies?'':det.replace(/e$/,'');
  const row=x=>(d?DET.d:dies?DET.dies:DET.ein)[x].map(e=>stem+e), f=row(g);
  const x=EXTRA[g], more=x?[row(x[0])[x[1]]]:[];
  return {f,opts:[...new Set(f.concat(more))],noun};
}
const FALL={A:['Akkusativ','wen oder was?'],D:['Dativ','wem?']};
const any=a=>a[Math.random()*a.length|0];
function exercise(it,raw){
  const thing=raw.startsWith('A:'), c=thing||it.c==='A'?'A':'D', s=thing?raw.slice(2):raw;
  const m=/\{(?:([mfnp]) )?([^}>]+)(?:>([^}]+))?\}/.exec(s), {f,opts,noun}=forms(m[1],m[2]), shown=noun&&(m[3]||noun), first=!m.index, cap=x=>first?up(x):x;
  const right=f[c==='A'?1:2], put=x=>s.replace(m[0],()=>x+(shown?' '+shown:'')).replace(/\s+/g,' ');
  const hint=m[2]==='wer'?'':m[2]+(m[1]==='p'?' (Plural)':''), full=put('\u0001').replace('\u0001'+(shown?' '+shown:''),'<b>'+cap(right)+(shown?' '+shown:'')+'</b>');
  const rule=it.c==='DA'?'<b>'+it.id+'</b>: die Person im Dativ (wem?), die Sache im Akkusativ (was?)':'<b>'+it.id+'</b> + '+FALL[c][0]+' ('+FALL[c][1]+')';
  const why=rule+' · '+en(it.en)+(it.note?'<br>'+it.note:''), sub=(hint?hint+' · ':'')+en(it.en);
  return {long:true,front:put(GAP),frontSub:sub,back:'<div class="big">'+full+'</div><div class="small">'+why+'</div>',
    quiz:{prompt:put(GAP),sub,opts:DG.shuffle(opts.map(x=>({t:cap(x),ok:x===right})))},
    type:{prompt:put(GAP),sub,accept:[cap(right)].concat(shown?right+' '+shown:[])},
    explain:full+'<br>'+why,say:put(cap(right))};
}
const V=(group,rows)=>rows.map(([id,c,en,s,note])=>({id,group,c,en,s,note}));

const items=[
  ...V('Reden',[
    ['antworten','D','to answer sb.',['Warum hast du {m dein Bruder} noch nicht geantwortet?','Bitte antworten Sie {ich} bis Freitag.'],'Mit be- wird daraus ein Akkusativ-Verb: Ich <b>beantworte den</b> Brief.'],
    ['beantworten','A','to answer (a letter, a question)',['Ich habe {m der Brief} sofort beantwortet.','Wer beantwortet {f diese E-Mail}?'],'Ohne be- steht der Dativ: Ich <b>antworte dem</b> Kunden.'],
    ['fragen','A','to ask sb.',['Frag doch {m der Hausmeister}.','Darf ich {Sie} etwas fragen?','Ich frage {f meine Chefin}.']],
    ['anrufen','A','to call sb., phone',['Ich rufe {m der Vermieter} morgen an.','Ruf {ich} bitte heute Abend an.'],'In der Schweiz hörst du auch „jemandem anrufen“. In der Standardsprache steht der Akkusativ.'],
    ['danken','D','to thank sb.',['Wir danken {f die Kollegin} für die Hilfe.','Ich danke {Sie} für Ihre Geduld.']],
    ['gratulieren','D','to congratulate sb.',['Wir gratulieren {n das Paar} zur Hochzeit.','Ich gratuliere {du} zum neuen Job!']],
    ['loben','A','to praise sb.',['Die Chefin lobt {m der Praktikant>Praktikanten}.','Der Trainer lobt {n das Team}.']],
    ['zustimmen','D','to agree with sb. or sth.',['Ich stimme {m der Vorschlag} zu.','Da stimme ich {f meine Kollegin} zu.']],
    ['widersprechen','D','to contradict sb.',['Niemand wollte {m der Direktor} widersprechen.','Da muss ich {du} leider widersprechen.']],
    ['zuhören','D','to listen to sb.',['Hör {ich} bitte kurz zu.','Alle hören {f die Architektin} gespannt zu.'],'Ohne zu- steht der Akkusativ: Ich <b>höre den</b> Zug.'],
    ['glauben','D','to believe sb.',['Ich glaube {er} kein Wort.','Warum glaubst du {ich} nicht?']],
    ['raten','D','to advise sb.',['Was rätst du {ich}?','Der Arzt rät {f die Patientin} zu mehr Bewegung.'],'Mit be- wird daraus ein Akkusativ-Verb: Er <b>berät den</b> Kunden.'],
    ['beraten','A','to advise sb., give expert advice',['Die Bank berät {m der Kunde>Kunden} kostenlos.','Können Sie {ich} kurz beraten?'],'Ohne be- steht der Dativ: Was <b>rätst</b> du <b>dem</b> Kunden?'],
    ['bitten','A','to ask sb. for sth., request',['Ich bitte {Sie} um etwas Geduld.','Er hat {m sein Chef} um Hilfe gebeten.']],
    ['informieren','A','to inform sb.',['Bitte informieren Sie {m der Mieter} rechtzeitig.','Wer informiert {n das Team}?']],
    ['erinnern','A','to remind sb.',['Erinnere {ich} bitte an den Termin.','Ich erinnere {m der Kollege>Kollegen} an die Sitzung.']],
    ['warnen','A','to warn sb.',['Ich habe {du} gewarnt.','Wir warnen {m der Fahrer} vor dem Eis.']],
    ['drohen','D','to threaten sb.',['Der Vermieter droht {f die Mieterin} mit der Kündigung.','Er hat {ich} gedroht.'],'Mit be- wird daraus ein Akkusativ-Verb: Er <b>bedroht den</b> Nachbarn.']
  ]),
  ...V('Menschen',[
    ['helfen','D','to help sb.',['Kannst du {ich} kurz helfen?','Das neue Tool hilft {n das Team} sehr.','Ich helfe {m mein Bruder} beim Umzug.']],
    ['unterstützen','A','to support sb.',['Kannst du {ich} dabei unterstützen?','Wir unterstützen {m der Verein} mit einer Spende.'],'Fast wie „helfen“, aber mit Akkusativ.'],
    ['vertrauen','D','to trust sb.',['Wir vertrauen {n unser Team}.','Vertrau {ich}!','Viele Leute vertrauen {f diese Firma}.']],
    ['misstrauen','D','to distrust sb.',['Er misstraut {m der Verkäufer}.','Viele Leute misstrauen {p die Medien}.']],
    ['verzeihen','D','to forgive sb.',['Kannst du {ich} noch einmal verzeihen?','Sie hat {m ihr Bruder} längst verziehen.']],
    ['begegnen','D','to run into sb., encounter',['Ich bin heute {m der Direktor} begegnet.','Auf der Treppe sind wir {f die Nachbarin} begegnet.'],'Eine Ausnahme: Es beginnt mit be- und hat trotzdem den Dativ. Aber: Ich <b>treffe den</b> Direktor.'],
    ['treffen','A','to meet sb.',['Morgen treffe ich {m der Architekt>Architekten}.','Wo hast du {er} getroffen?'],'Fast wie „begegnen“, aber mit Akkusativ.'],
    ['besuchen','A','to visit sb.',['Am Sonntag besuchen wir {m mein Onkel}.','Wann besuchst du {ich} in Zürich?']],
    ['einladen','A','to invite sb.',['Wir laden {m der Nachbar>Nachbarn} zum Essen ein.','Ich lade {du} auf einen Kaffee ein.']],
    ['heiraten','A','to marry sb.',['Im Mai heirate ich {m mein Freund}.','Willst du {ich} heiraten?'],'Auf Deutsch ohne „mit“: Ich heirate <b>ihn</b>.'],
    ['kennen','A','to know sb.',['Kennst du {m der Mann} dort?','Ich kenne {Sie} aus dem Kurs.']],
    ['verstehen','A','to understand sb.',['Am Telefon verstehe ich {du} schlecht.','Ich verstehe {m dieser Dialekt} nicht.']],
    ['folgen','D','to follow sb. or sth.',['Bitte folgen Sie {f die Anleitung}.','Der Hund folgt {ich} durch die ganze Wohnung.'],'Mit be- wird daraus ein Akkusativ-Verb: Wir <b>befolgen den</b> Rat.'],
    ['zusehen','D','to watch sb. do sth.',['Das Kind sieht {m der Koch} beim Kochen zu.','Ich sehe {du} gern beim Malen zu.'],'Ohne zu- steht der Akkusativ: Ich <b>sehe den</b> Koch.'],
    ['ähneln','D','to resemble sb. or sth.',['Dein Plan ähnelt {m mein Entwurf}.','Die Tochter ähnelt {f die Mutter}.']],
    ['brauchen','A','to need',['Wir brauchen {du} im Team.','Für die Reise brauche ich {m ein Adapter}.']]
  ]),
  ...V('Gefallen & passieren',[
    ['gefallen','D','to please, be liked by',['Gefällt {du} die neue Wohnung?','Der Entwurf gefällt {f die Kundin} sehr.'],'Die Sache ist das Subjekt: <b>Der Entwurf</b> gefällt mir.'],
    ['freuen','A','to please, make happy',['Diese Nachricht freut {ich} sehr.','Der Erfolg freut {m der Trainer}.'],'Etwas freut <b>mich</b>, aber etwas gefällt <b>mir</b>.'],
    ['interessieren','A','to interest sb.',['Das Thema interessiert {ich} sehr.','Dieser Film interessiert {m mein Bruder} nicht.']],
    ['stören','A','to disturb, bother',['Störe ich {du} gerade?','Der Lärm stört {m der Nachbar>Nachbarn}.']],
    ['überzeugen','A','to convince',['Das Argument überzeugt {ich} nicht.','Wie überzeugen wir {m der Kunde>Kunden}?']],
    ['wundern','A','to surprise, make wonder',['Das wundert {ich} nicht.','Der Preis wundert {f die Käuferin}.'],'„Mich wundert das“ und „ich wundere mich“: beides mit Akkusativ.'],
    ['fehlen','D','to be missing, be missed by',['{ich} fehlt noch eine Unterschrift.','Seit dem Umzug fehlen {m mein Sohn} seine Freunde.'],'Was fehlt, ist das Subjekt: Mir fehlt <b>ein Schlüssel</b>.'],
    ['gehören','D','to belong to',['{wer} gehört dieser Schlüssel?','Das Velo gehört {f meine Schwester}.']],
    ['schmecken','D','to taste good to',['Schmeckt {Sie} das Fondue?','Die Suppe schmeckt {m mein Vater} nicht.']],
    ['passen','D','to suit, fit',['Passt {du} der Termin am Montag?','Die Jacke passt {m mein Sohn} nicht mehr.']],
    ['gelingen','D','to work out for, succeed',['Der Kuchen ist {ich} gut gelungen.','Die Präsentation ist {f die Kollegin} gut gelungen.'],'Die Sache ist das Subjekt: <b>Der Kuchen</b> gelingt mir. Im Perfekt mit „sein“.'],
    ['leidtun','D','to be sorry; to feel sorry for',['Das tut {ich} sehr leid.','{er} tut der Streit inzwischen leid.']],
    ['wehtun','D','to hurt',['Seit gestern tut {ich} der Rücken weh.','Nach dem Joggen tun {f meine Mutter} die Knie weh.']],
    ['auffallen','D','to be noticed by, strike',['Ist {du} der Fehler aufgefallen?','Das ist {m der Prüfer} sofort aufgefallen.']],
    ['einfallen','D','to come to mind, occur to',['{ich} fällt der Name nicht ein.','Dazu fällt {m der Chef} bestimmt etwas ein.']],
    ['schwerfallen','D','to be difficult for',['Das frühe Aufstehen fällt {ich} schwer.','Fällt {p die Kunden} die Bedienung schwer?'],'Genauso: Das <b>fällt mir leicht</b>.'],
    ['reichen','D','to be enough for',['Ein Kaffee am Morgen reicht {ich}.','Reicht {Sie} das als Antwort?']],
    ['passieren','D','to happen to',['Gestern ist {ich} etwas Dummes passiert.','So ein Fehler ist {f die Firma} noch nie passiert.']]
  ]),
  ...V('Büro & Amt',[
    ['entsprechen','D','to meet, correspond to',['Das Angebot entspricht {p unsere Erwartungen}.','Die Lösung entspricht {m der Standard}.']],
    ['erfüllen','A','to fulfil, meet',['Der Entwurf erfüllt {m der Zweck} nicht.','Wir erfüllen {m der Vertrag} genau.'],'Fast wie „entsprechen“, aber mit Akkusativ.'],
    ['schaden','D','to harm',['Zu viel Stress schadet {f die Gesundheit}.','Der Skandal hat {f die Firma} geschadet.']],
    ['beschädigen','A','to damage',['Der Sturm hat {m der Zaun} beschädigt.','Wer hat {m mein Wagen} beschädigt?'],'„Schaden“ hat den Dativ: Das <b>schadet dem</b> Wagen.'],
    ['nützen','D','to be of use to',['Dieser Tipp nützt {ich} nichts.','Die Änderung nützt vor allem {p die Familien}.']],
    ['dienen','D','to serve',['Die Daten dienen nur {f die Sicherheit}.','Das Treffen dient {m der Austausch}.'],'Mit be- wird daraus ein Akkusativ-Verb: Der Kellner <b>bedient den</b> Gast.'],
    ['bedienen','A','to serve sb.; to operate sth.',['Der Kellner bedient {m der Gast} am Fenster.','Können Sie {m dieser Automat>Automaten} bedienen?'],'Ohne be- steht der Dativ: Das <b>dient dem</b> Austausch.'],
    ['befolgen','A','to follow, obey',['Bitte befolgen Sie {m dieser Rat}.','Er hat {f die Regel} nicht befolgt.'],'Ohne be- steht der Dativ: Bitte <b>folgen</b> Sie <b>dem</b> Schild.'],
    ['erreichen','A','to reach sb.',['Ich kann {m der Kunde>Kunden} nicht erreichen.','Sie erreichen {ich} unter dieser Nummer.']],
    ['kontaktieren','A','to contact sb.',['Kontaktieren Sie bitte {m unser Kundendienst}.','Wir kontaktieren {Sie} nächste Woche.']],
    ['betreffen','A','to concern, affect',['Diese Änderung betrifft {ich} nicht.','Der Umbau betrifft {m der Eingang}.']],
    ['unterlaufen','D','to happen to (a mistake)',['Leider ist {ich} ein Fehler unterlaufen.','Dabei sind {n das Team} zwei Fehler unterlaufen.'],'Formell für „passieren“: Mir ist ein Fehler <b>unterlaufen</b>.'],
    ['beitreten','D','to join',['Die Schweiz ist 2002 {f die UNO} beigetreten.','Wann bist du {m der Verein} beigetreten?']],
    ['nachgehen','D','to look into, investigate',['Wir gehen {f die Sache} nach.','Die Polizei geht {m der Hinweis} nach.']],
    ['beiliegen','D','to be enclosed with',['Die Rechnung liegt {m der Brief} bei.','Der Schlüssel liegt {n das Paket} bei.']],
    ['vorbeugen','D','to prevent',['Gute Tests beugen {m ein Ausfall} vor.','Die Impfung beugt {f die Krankheit} vor.'],'Aber „verhindern“ hat den Akkusativ: Das <b>verhindert den</b> Ausfall.'],
    ['ausweichen','D','to avoid, swerve around',['Der Fahrer wich {n das Auto} aus.','Weich {f die Frage} bitte nicht aus!']],
    ['unterliegen','D','to be subject to',['Diese Daten unterliegen {m der Datenschutz}.','Das Dossier unterliegt {f die Schweigepflicht}.']],
    ['zur Verfügung stehen','D','to be available to',['Der Raum steht {p die Mieterinnen} zur Verfügung.','Ich stehe {Sie} gern zur Verfügung.']],
    ['sich nähern','D','to approach',['Der Zug nähert sich {m der Bahnhof}.','Wir nähern uns {n das Ziel}.']]
  ]),
  ...V('Person & Sache',[
    ['schicken','DA','to send sb. sth.',['Schick {f die Buchhaltung} bitte die Rechnung.','A:Ich schicke Ihnen {m der Vertrag} morgen.']],
    ['erklären','DA','to explain sth. to sb.',['Kannst du {ich} den Fehler erklären?','A:Erklär mir bitte {m der Plan}.']],
    ['zeigen','DA','to show sb. sth.',['Zeigst du {m der Gast} das Büro?','A:Zeig mir bitte {m dein Entwurf}.']],
    ['empfehlen','DA','to recommend sth. to sb.',['Was empfehlen Sie {p Ihre Kunden}?','A:Ich empfehle dir {m dieser Arzt}.']],
    ['erlauben','DA','to allow sb. sth.',['Meine Chefin erlaubt {ich} die Arbeit von zu Hause.','A:Der Vermieter erlaubt uns {m der Hund}.']],
    ['verbieten','DA','to forbid sb. sth.',['Niemand kann {du} das verbieten.','A:Der Arzt hat mir {m der Kaffee} verboten.']],
    ['versprechen','DA','to promise sb. sth.',['Versprich {ich}, dass du anrufst.','A:Ich habe meiner Tochter {m ein Hund} versprochen.']],
    ['mitteilen','DA','to inform sb. of sth.',['Teilen Sie {f die Versicherung} bitte Ihre neue Adresse mit.','A:Wir teilen Ihnen {m der Termin} noch mit.']],
    ['leihen','DA','to lend sb. sth.',['Kannst du {ich} dein Velo leihen?','A:Ich habe dem Nachbarn {m mein Bohrer} geliehen.']],
    ['wünschen','DA','to wish sb. sth.',['Wir wünschen {n das Team} viel Erfolg.','A:Ich wünsche dir {m ein Abend} ohne Telefon.']],
    ['geben','DA','to give sb. sth.',['Gib {er} bitte meine Nummer.','A:Gibst du mir mal {m der Stift}?']],
    ['erzählen','DA','to tell sb. sth.',['Erzähl {ich} von deinem Urlaub!','A:Er hat uns {m ein Witz} erzählt.']]
  ])
];

DECK({
  id:'dativ', kind:'gen', tag:'Fälle & Verben', make:it=>exercise(it,any(it.s)), items,
  title:'Wem oder wen?',
  subtitle:'<b>Dem</b> Kollegen helfen, aber <b>den</b> Kollegen fragen: Das Verb entscheidet. Mit jedem Verb kommt jedes Mal ein anderer Satz.',
  what:{quiz:'Welche Form verlangt das Verb?',type:'Schreib das fehlende Wort'},
  tip:'Die meisten Verben haben den <b>Akkusativ</b> (wen?). Die Dativ-Verben (wem?) sind weniger: Lern sie wie Vokabeln.',
  row:it=>{ const s=exercise(it,it.s[0]); return '<div class="row-item"><span><span class="a">'+it.id+'</span> + '+(it.c==='DA'?'Dativ + Akkusativ':FALL[it.c][0])+'</span><span class="r">'+en(it.en)+'<br><i>'+s.explain.split('<br>')[0]+'</i></span></div>'; },
  browseNote:'<b>Ein Trick:</b> Die Vorsilbe be- macht aus vielen Dativ-Verben ein Akkusativ-Verb: dem Kunden antworten, aber den Brief <b>be</b>antworten; '+
    'dem Rat folgen, aber den Rat <b>be</b>folgen. Eine Ausnahme ist „begegnen“ (Dativ).',
  footer:'<nav class="gamenav"><a href="index.html">← Alle Spiele</a><a href="../index.html">⌂ Hub</a><a href="endungen.html">Endungs-Trainer →</a></nav>'+
    '<footer>Zur <a href="../lessons/0001-the-four-cases.html">Lektion „Die vier Fälle“</a> und <a href="../lessons/0005-pronomen-und-objekte.html">Lektion „Pronomen &amp; Objekte“</a>. '+
    'Quellen: <a href="https://www.duden.de/">Duden</a> · <a href="https://www.dwds.de/">DWDS</a></footer>'
});
})();
