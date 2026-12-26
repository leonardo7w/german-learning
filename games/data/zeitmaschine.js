/* Data for zeitmaschine.html: the same sentences in all six tenses, and what each tense is used for.

   tenses     in the order of the comparison: id, n(ame), c(olour), bau = how it is built, kern = the one idea to remember,
              mehr = [title, HTML] for the view of one tense
   uses       '<tense>-<x>': n = name, d = explanation, sig = signal words, tl = timeline (see TL in zeitmaschine.html),
              wo = where you meet it, ex = example with its {verb parts}
   sentences  id, title, en, tip = what is special here, fut? = the same for Futur I/II, t = {tense: [use, bare form, real situation, English, note?]}
              {…} marks the verb parts. The situation must contain the same parts as the bare form.
              A sentence may set skip = tenses that are not practised, because nobody says them.
   cases      id, sit(uation), ok, no = [wrong…], why   → "Was sagst du?"
   meanings   id, q = sentence, ctx?, ok, no, why       → "Was bedeutet das?"
              The wrong options are good German too, they just mean something else. So the situation has to rule them out.
   Ids are permanent, progress is stored under them: f:<sentence>:<tense>, s:<case id>, m:<meaning id>. */
(()=>{
'use strict';
const DG=window.DG;

const tenses=[
  {id:'pr',n:'Präsens',c:'var(--c1,#1d7a46)',kern:'Jetzt, immer oder bald',bau:'Verb auf Position 2: Sie {schreibt}.',
    mehr:['Anders als im Englischen','Für einen Plan brauchst du kein „will“ und kein „going to“: „Ich fahre morgen nach Bern.“ Und mit „seit“ bleibst du im Präsens: „Ich lerne seit fünf Jahren Deutsch.“']},
  {id:'pf',n:'Perfekt',c:'var(--c2,#1f5fb0)',kern:'Vergangen, im Gespräch',bau:'{haben/sein} im Präsens + {Partizip II}: Sie {hat} … {geschrieben}.',
    mehr:['Perfekt oder Präteritum?','Beide erzählen dasselbe, nur der Ort ist anders: Perfekt im Gespräch, Präteritum im Text. Das englische „I have written“ und „I wrote“ ist ein anderer Unterschied, den es im Deutschen so nicht gibt. Mehr dazu in <a href="../lessons/0033-perfekt-praeteritum.html">Lektion „Perfekt &amp; Präteritum“</a>.']},
  {id:'pt',n:'Präteritum',c:'var(--c3,#7a3aa6)',kern:'Vergangen, im Text',bau:'ein Wort, eigene Form: Sie {schrieb}.',
    mehr:['🇨🇭 In Zürich','Der Schweizer Dialekt kennt kein Präteritum. Deshalb sagen viele auch auf Hochdeutsch „Ich bin müde gewesen“. Schreiben solltest du „Ich war müde“. Die Formen übst du im <a href="tresor.html">Verb-Tresor</a>.']},
  {id:'pq',n:'Plusquamperfekt',c:'var(--pq,#44506b)',kern:'Noch früher als früher',bau:'{hatte/war} + {Partizip II}: Sie {hatte} … {geschrieben}.',
    mehr:['nachdem','Nach „nachdem“ ist das Verb immer einen Schritt früher: „Nachdem ich gegessen <b>hatte</b>, ging ich.“ (beides vorbei) und „Nachdem ich gegessen <b>habe</b>, gehe ich.“ (jetzt oder immer).<br>🇨🇭 Im Süden und in der Schweiz hörst du statt „Ich hatte es schon gemacht“ oft „Ich habe es schon gemacht gehabt“. Verstehen: ja. Schreiben: lieber nicht.']},
  {id:'f1',n:'Futur I',c:'var(--c4,#a8480f)',kern:'Vorhersage oder Vermutung',bau:'{werden} im Präsens + {Infinitiv}: Sie {wird} … {schreiben}.',
    mehr:['Drei Rollen von „werden“','„Er <b>wird</b> Arzt.“ → Vollverb, Präsens: Er ist auf dem Weg dorthin.<br>„Er <b>wird</b> Arzt <b>sein</b>.“ → + Infinitiv = Futur I: Ich vermute es.<br>„Er <b>wird</b> <b>gefragt</b>.“ → + Partizip II = Passiv: Jemand fragt ihn.']},
  {id:'f2',n:'Futur II',c:'var(--c6,#a3264f)',kern:'„Das ist wohl schon passiert“',bau:'{werden} im Präsens + {Partizip II + haben/sein}: Sie {wird} … {geschrieben haben}.',
    mehr:['Muss ich das können?','Verstehen: ja, denn in Zeitungen und Mails kommt es vor. Selbst kommst du im Alltag gut mit dem Perfekt aus: „Sie hat <b>wohl</b> den Zug verpasst.“ und „<b>Bis Freitag</b> habe ich das erledigt.“']}
];

const uses={
  'pr-jetzt':{n:'Es passiert jetzt',d:'Etwas passiert in diesem Moment oder ist gerade so.',sig:'gerade, jetzt, im Moment',tl:'now',wo:'überall',ex:'Ich {telefoniere} gerade.'},
  'pr-immer':{n:'Es ist immer so',d:'Gewohnheiten, Regeln und Tatsachen.',sig:'immer, oft, jeden Montag, normalerweise',tl:'always',wo:'überall',ex:'Unser Team {trifft} sich jeden Montag.'},
  'pr-seit':{n:'Es dauert noch an',d:'Es hat früher angefangen und ist noch nicht vorbei. Deshalb steht Präsens, auch wenn das Englische hier „have been“ nimmt.',sig:'seit drei Jahren, schon lange, seitdem',tl:'since',wo:'überall',ex:'Ich {lerne} seit fünf Jahren Deutsch.'},
  'pr-plan':{n:'Die Zukunft ist klar',d:'Ein Zeitwort zeigt schon, dass es um die Zukunft geht. Dann reicht das Präsens. Im Alltag ist das die normale Form.',sig:'morgen, am Freitag, nächste Woche, um acht',tl:'future',wo:'überall',ex:'Morgen {arbeite} ich zu Hause.'},
  'pr-hist':{n:'Geschichte lebendig erzählen',d:'Zeittafeln, Porträts und Reportagen erzählen Vergangenes oft im Präsens. So wirkt es näher.',sig:'1998, im selben Jahr, dann',tl:'past',wo:'geschrieben',ex:'1998 {kommt} Lea in Bern zur Welt.'},

  'pf-ges':{n:'Erzählen, was passiert ist',d:'Im Gespräch ist das Perfekt die normale Vergangenheitsform.',sig:'gestern, letzte Woche, vor zwei Tagen',tl:'past',wo:'im Gespräch, im Chat, in E-Mails',ex:'Gestern {habe} ich lange {gearbeitet}.'},
  'pf-res':{n:'Das Ergebnis sieht man jetzt',d:'Es ist vorbei, aber die Folge ist noch da: Der Schlüssel fehlt, der Zug steht im Bahnhof.',sig:'schon, gerade eben, endlich',tl:'result',wo:'überall, auch in Texten',ex:'Schau mal, es {hat} {geschneit}!'},
  'pf-bis':{n:'In der Zukunft fertig',d:'Mit „bis“ oder „dann“ zeigt das Perfekt, dass etwas in der Zukunft fertig ist. Im Alltag ersetzt es so das Futur II.',sig:'bis morgen, bis Freitag, dann schon',tl:'until',wo:'im Gespräch, in E-Mails',ex:'Bis morgen {habe} ich das {erledigt}.'},

  'pt-erz':{n:'Eine Geschichte erzählen',d:'In Büchern, Zeitungen, Berichten und Protokollen erzählt man im Präteritum, Schritt für Schritt.',sig:'dann, danach, damals, eines Tages',tl:'story',wo:'vor allem geschrieben',ex:'Das Team {suchte} den Fehler und {fand} ihn nach zwei Stunden.'},
  'pt-kurz':{n:'Auch im Gespräch: war, hatte, konnte',d:'sein, haben, „es gibt“ und die Modalverben stehen auch im Gespräch meistens im Präteritum, weil es kürzer ist.',sig:'war, hatte, gab, konnte, musste, wollte',tl:'past',wo:'überall, auch im Gespräch',ex:'Ich {war} müde und {musste} früh aufstehen.'},
  'pt-hoef':{n:'Höflich nachfragen',d:'Die Frage meint jetzt, nicht früher. Das Präteritum macht sie nur weicher.',sig:'Wie war noch mal …? Wer bekam …?',tl:'polite',wo:'am Telefon, im Restaurant',ex:'Wie {war} noch mal Ihr Name?'},

  'pq-vor':{n:'Es war vorher schon passiert',d:'Du erzählst von früher und gehst noch einen Schritt weiter zurück. Allein steht das Plusquamperfekt fast nie: Es braucht einen zweiten Moment in der Vergangenheit.',sig:'nachdem, bevor, als … schon, vorher',tl:'before',wo:'überall, wo man von früher erzählt',ex:'Als ich ankam, {war} der Zug schon {abgefahren}.'},

  'f1-vors':{n:'Vorhersage, Versprechen, fester Wille',d:'Du sagst, was kommen wird oder was du dir vornimmst. Für einfache Pläne mit Zeitwort nimmst du besser das Präsens.',sig:'bestimmt, sicher, eines Tages',tl:'future',wo:'überall',ex:'Ich {werde} dich nie {vergessen}.'},
  'f1-verm':{n:'Vermutung über jetzt',d:'Kein Blick in die Zukunft! Du weißt es nicht sicher, aber du glaubst, dass es jetzt so ist.',sig:'wohl, wahrscheinlich, sicher',tl:'guessnow',wo:'überall',ex:'Er geht nicht ans Telefon. Er {wird} im Meeting {sein}.'},
  'f1-bef':{n:'Strenge Aufforderung',d:'Mit „du wirst“ oder „ihr werdet“ und der richtigen Betonung wird das Futur zum Befehl.',sig:'jetzt, sofort',tl:'order',wo:'im Gespräch, sehr direkt',ex:'Du {wirst} dich jetzt {entschuldigen}!'},

  'f2-verm':{n:'Vermutung über früher',d:'Es ist schon passiert, aber du weißt es nicht sicher. Das ist die häufigste Aufgabe des Futur II.',sig:'wohl, wahrscheinlich, sicher',tl:'guesspast',wo:'eher selten. Im Gespräch meist Perfekt + „wohl“',ex:'Sie {wird} den Zug {verpasst haben}.'},
  'f2-bis':{n:'In der Zukunft schon fertig',d:'Du stellst dir einen Moment in der Zukunft vor und schaust von dort zurück: Dann ist es vorbei.',sig:'bis Freitag, bis dahin, in einem Jahr',tl:'until',wo:'selten. Im Alltag meist Perfekt',ex:'Bis 2030 {werden} wir das System {ersetzt haben}.'}
};

const sentences=[
  {id:'schreiben',title:'den Bericht schreiben',en:'to write the report',
    tip:'Ein starkes Verb mit „haben“: schreiben – schrieb – geschrieben.',fut:'Bei einer Handlung wie dieser schaut das Futur meistens wirklich nach vorn.',
    t:{
      pr:['pr-jetzt','Anna {schreibt} den Bericht.','Bitte stör Anna nicht. Sie {schreibt} gerade den Bericht.','Anna is writing the report.'],
      pf:['pf-ges','Anna {hat} den Bericht {geschrieben}.','Um den Bericht musst du dich nicht mehr kümmern. Anna {hat} ihn gestern {geschrieben}.','Anna wrote the report.'],
      pt:['pt-erz','Anna {schrieb} den Bericht.','Zuerst sammelte das Team alle Daten. Danach {schrieb} Anna den Bericht.','Anna wrote the report.','So steht es zum Beispiel im Projektprotokoll. Beim Kaffee würdest du sagen: „Danach hat Anna den Bericht geschrieben.“'],
      pq:['pq-vor','Anna {hatte} den Bericht {geschrieben}.','Als der Chef nach dem Bericht fragte, {hatte} Anna ihn schon {geschrieben}.','Anna had written the report.'],
      f1:['f1-vors','Anna {wird} den Bericht {schreiben}.','Mach dir keine Sorgen: Anna {wird} den Bericht pünktlich {schreiben}.','Anna will write the report.','Mit Zeitwort reicht das Präsens: „Anna schreibt den Bericht morgen.“'],
      f2:['f2-bis','Anna {wird} den Bericht {geschrieben haben}.','Bis Freitag {wird} Anna den Bericht {geschrieben haben}.','Anna will have written the report.','Im Alltag: „Bis Freitag hat Anna den Bericht geschrieben.“']}},

  {id:'fahren',title:'nach Bern fahren',en:'to go to Bern',
    tip:'Bewegung von A nach B: Perfekt, Plusquamperfekt und Futur II brauchen „sein“.',fut:'Und schon im Präsens steckt hier die Zukunft.',
    t:{
      pr:['pr-plan','Wir {fahren} nach Bern.','Morgen {fahren} wir nach Bern. Kommst du mit?','We’re going to Bern tomorrow.','„Morgen“ zeigt schon die Zukunft. Du brauchst kein „werden“.'],
      pf:['pf-ges','Wir {sind} nach Bern {gefahren}.','Am Wochenende {sind} wir nach Bern {gefahren}. Es war super!','We went to Bern.'],
      pt:['pt-erz','Wir {fuhren} nach Bern.','Im Sommer 2019 {fuhren} wir zum ersten Mal nach Bern.','We went to Bern.','Das passt in einen Reiseblog oder ein Buch.'],
      pq:['pq-vor','Wir {waren} nach Bern {gefahren}.','Der Pöstler klingelte umsonst: Wir {waren} nach Bern {gefahren}.','We had gone to Bern.','„Der Pöstler“ sagt man in der Schweiz, in Deutschland „der Postbote“.'],
      f1:['f1-vors','Wir {werden} nach Bern {fahren}.','Eines Tages {werden} wir nach Bern {fahren}, aber dieses Jahr klappt es nicht.','We will go to Bern one day.'],
      f2:['f2-bis','Wir {werden} nach Bern {gefahren sein}.','Komm nicht erst um zehn. Dann {werden} wir schon nach Bern {gefahren sein}.','We will already have left for Bern.','Im Alltag: „Dann sind wir schon nach Bern gefahren.“']}},

  {id:'krank',title:'krank sein',en:'to be ill',
    tip:'„Sein“ beschreibt einen Zustand.',fut:'Bei solchen Verben schaut das Futur meistens nicht nach vorn, sondern ist eine Vermutung.',
    t:{
      pr:['pr-jetzt','Tim {ist} krank.','Tim kommt heute nicht. Er {ist} krank.','Tim is ill.'],
      pf:['pf-ges','Tim {ist} krank {gewesen}.','Tim {ist} letzte Woche krank {gewesen}.','Tim was ill.','Richtig und in der Schweiz oft zu hören. Im übrigen Standarddeutsch sagt man meist „Tim war krank“.'],
      pt:['pt-kurz','Tim {war} krank.','Tim {war} letzte Woche krank. Jetzt geht es ihm besser.','Tim was ill.'],
      pq:['pq-vor','Tim {war} krank {gewesen}.','Tim {war} lange krank {gewesen}. Deshalb kannte er das neue Team noch nicht.','Tim had been ill.'],
      f1:['f1-verm','Tim {wird} krank {sein}.','Tim ist heute nicht im Büro. Er {wird} wohl krank {sein}.','Tim is probably ill.','Genauso gut: „Er ist wohl krank.“'],
      f2:['f2-verm','Tim {wird} krank {gewesen sein}.','Tim war gestern nicht im Büro. Er {wird} wohl krank {gewesen sein}.','Tim was probably ill.','Im Alltag: „Er war wohl krank.“']}},

  {id:'wohnen',title:'in Zürich wohnen',en:'to live in Zurich',
    tip:'Der wichtigste Unterschied zum Englischen: „Lea wohnt seit drei Jahren hier“ heißt, dass sie noch da ist. „Lea hat drei Jahre hier gewohnt“ heißt, dass sie weg ist.',
    t:{
      pr:['pr-seit','Lea {wohnt} in Zürich.','Lea {wohnt} seit drei Jahren in Zürich.','Lea has been living in Zurich for three years.'],
      pf:['pf-ges','Lea {hat} in Zürich {gewohnt}.','Lea {hat} drei Jahre in Zürich {gewohnt}. Jetzt lebt sie in Basel.','Lea lived in Zurich for three years.'],
      pt:['pt-erz','Lea {wohnte} in Zürich.','Damals {wohnte} Lea in Zürich und arbeitete in einer kleinen Firma.','Lea lived in Zurich.'],
      pq:['pq-vor','Lea {hatte} in Zürich {gewohnt}.','Bevor Lea nach Basel zog, {hatte} sie in Zürich {gewohnt}.','Lea had lived in Zurich.'],
      f1:['f1-verm','Lea {wird} in Zürich {wohnen}.','Lea steigt jeden Morgen ins Tram Nummer 4. Sie {wird} wohl in Zürich {wohnen}.','Lea probably lives in Zurich.','Genauso gut: „Sie wohnt wohl in Zürich.“ Mit „ab Mai“ oder „bald“ wäre es dagegen echte Zukunft.'],
      f2:['f2-verm','Lea {wird} in Zürich {gewohnt haben}.','Lea kennt hier jedes Café. Sie {wird} früher wohl in Zürich {gewohnt haben}.','Lea probably used to live in Zurich.','Im Alltag: „Sie hat früher wohl in Zürich gewohnt.“']}},

  {id:'vergessen',title:'den Schlüssel vergessen',en:'to forget the key',
    tip:'„Ver-“ ist untrennbar, also gibt es kein ge-: vergessen – vergaß – vergessen. Infinitiv und Partizip sehen gleich aus.',
    t:{
      pr:['pr-immer','Marco {vergisst} den Schlüssel.','Typisch! Marco {vergisst} immer den Schlüssel.','Marco always forgets the key.'],
      pf:['pf-res','Marco {hat} den Schlüssel {vergessen}.','Marco steht vor der Tür und kommt nicht rein. Er {hat} den Schlüssel {vergessen}.','Marco has forgotten the key.'],
      pt:['pt-erz','Marco {vergaß} den Schlüssel.','Marco {vergaß} den Schlüssel und musste zwei Stunden im Treppenhaus warten.','Marco forgot the key.'],
      pq:['pq-vor','Marco {hatte} den Schlüssel {vergessen}.','Marco kam nicht ins Haus. Er {hatte} den Schlüssel {vergessen}.','Marco had forgotten the key.'],
      f1:['f1-vors','Marco {wird} den Schlüssel {vergessen}.','Wetten? Marco {wird} den Schlüssel wieder {vergessen}!','Marco will forget the key.'],
      f2:['f2-verm','Marco {wird} den Schlüssel {vergessen haben}.','Es klingelt schon wieder. Marco {wird} den Schlüssel {vergessen haben}.','Marco has probably forgotten the key.','Im Alltag: „Marco hat wohl den Schlüssel vergessen.“']}},

  {id:'esgibt',title:'es gibt ein Problem',en:'there is a problem',
    tip:'„Es gab“ ist eine Ausnahme wie „war“ und „hatte“: Diese Form sagt man auch im Gespräch, das Perfekt ist seltener.',
    t:{
      pr:['pr-jetzt','Es {gibt} ein Problem.','Kannst du kurz kommen? Es {gibt} ein Problem.','There is a problem.'],
      pf:['pf-ges','Es {hat} ein Problem {gegeben}.','Gestern {hat} es ein Problem {gegeben}.','There was a problem.','Richtig und in der Schweiz häufig. Sonst sagt man meist „Gestern gab es ein Problem“.'],
      pt:['pt-kurz','Es {gab} ein Problem.','Gestern {gab} es ein Problem, aber jetzt läuft alles wieder.','There was a problem.'],
      pq:['pq-vor','Es {hatte} ein Problem {gegeben}.','Der Kunde war nervös, denn es {hatte} schon einmal ein Problem {gegeben}.','There had been a problem.'],
      f1:['f1-vors','Es {wird} ein Problem {geben}.','Wenn wir das nicht testen, {wird} es ein Problem {geben}.','There will be a problem.'],
      f2:['f2-verm','Es {wird} ein Problem {gegeben haben}.','Der Zug kam 40 Minuten zu spät. Es {wird} wohl ein Problem {gegeben haben}.','There was probably a problem.','Im Alltag: „Es gab wohl ein Problem.“']}},

  {id:'ankommen',title:'in Zürich ankommen',en:'to arrive in Zurich',
    tip:'Ein trennbares Verb: Im Präsens und Präteritum steht „an“ am Satzende. Im Partizip rückt „ge“ in die Mitte: an-ge-kommen.',
    t:{
      pr:['pr-plan','Der Zug {kommt} in Zürich {an}.','Der Zug {kommt} um 8.02 Uhr in Zürich {an}.','The train arrives in Zurich at 8:02.'],
      pf:['pf-res','Der Zug {ist} in Zürich {angekommen}.','Wir müssen aussteigen! Der Zug {ist} in Zürich {angekommen}.','The train has arrived in Zurich.'],
      pt:['pt-erz','Der Zug {kam} in Zürich {an}.','Nach elf Stunden {kam} der Zug endlich in Zürich {an}.','The train arrived in Zurich.'],
      pq:['pq-vor','Der Zug {war} in Zürich {angekommen}.','Als ich aufwachte, {war} der Zug schon in Zürich {angekommen}.','The train had arrived in Zurich.'],
      f1:['f1-vors','Der Zug {wird} in Zürich {ankommen}.','Der Zug {wird} mit zehn Minuten Verspätung in Zürich {ankommen}.','The train will arrive in Zurich ten minutes late.'],
      f2:['f2-verm','Der Zug {wird} in Zürich {angekommen sein}.','Es ist halb neun. Der Zug {wird} schon in Zürich {angekommen sein}.','The train will have arrived in Zurich by now.','Im Alltag: „Der Zug ist wohl schon in Zürich angekommen.“']}},

  {id:'freuen',title:'sich über das Angebot freuen',en:'to be pleased with the offer',
    tip:'Reflexive Verben bilden das Perfekt immer mit „haben“. „Sich“ steht im Hauptsatz gleich nach dem konjugierten Verb.',
    t:{
      pr:['pr-jetzt','Die Kundin {freut} sich über das Angebot.','Gute Nachrichten: Die Kundin {freut} sich sehr über das Angebot.','The client is pleased with the offer.'],
      pf:['pf-ges','Die Kundin {hat} sich über das Angebot {gefreut}.','Ich habe gerade telefoniert. Die Kundin {hat} sich sehr über das Angebot {gefreut}.','The client was pleased with the offer.'],
      pt:['pt-erz','Die Kundin {freute} sich über das Angebot.','Die Kundin {freute} sich über das Angebot und unterschrieb noch am selben Tag.','The client was pleased with the offer.'],
      pq:['pq-vor','Die Kundin {hatte} sich über das Angebot {gefreut}.','Die Kundin {hatte} sich über das Angebot {gefreut}. Umso mehr überraschte uns ihre Absage.','The client had been pleased with the offer.'],
      f1:['f1-vors','Die Kundin {wird} sich über das Angebot {freuen}.','Schick die E-Mail noch heute ab! Die Kundin {wird} sich über das Angebot {freuen}.','The client will be pleased with the offer.'],
      f2:['f2-verm','Die Kundin {wird} sich über das Angebot {gefreut haben}.','Die Kundin hat sofort unterschrieben. Sie {wird} sich also über das Angebot {gefreut haben}.','The client was probably pleased with the offer.','Im Alltag: „Die Kundin hat sich wohl über das Angebot gefreut.“']}},

  {id:'werden',title:'besser werden',en:'to get better',
    tip:'Achtung, zwei Rollen: „Das Wetter wird besser“ ist Präsens, denn „werden“ ist hier das Vollverb. Erst mit einem Infinitiv am Ende ist es Futur: „Das Wetter wird besser werden.“',
    t:{
      pr:['pr-plan','Das Wetter {wird} besser.','Morgen {wird} das Wetter besser.','The weather will get better tomorrow.'],
      pf:['pf-res','Das Wetter {ist} besser {geworden}.','Endlich Sonne! Das Wetter {ist} besser {geworden}.','The weather has got better.'],
      pt:['pt-erz','Das Wetter {wurde} besser.','Am dritten Tag {wurde} das Wetter besser, und wir gingen wandern.','The weather got better.'],
      pq:['pq-vor','Das Wetter {war} besser {geworden}.','Wir konnten doch noch wandern, denn das Wetter {war} besser {geworden}.','The weather had got better.'],
      f1:['f1-vors','Das Wetter {wird} besser {werden}.','Das Wetter {wird} erst am Sonntag besser {werden}.','The weather won’t get better until Sunday.'],
      f2:['f2-bis','Das Wetter {wird} besser {geworden sein}.','Bis zum Sommerfest {wird} das Wetter besser {geworden sein}.','The weather will have got better by then.','Im Alltag: „Bis zum Sommerfest ist das Wetter bestimmt besser geworden.“']}},

  {id:'koennen',title:'nicht kommen können',en:'not to be able to come',skip:['f2'],
    tip:'Modalverb + Infinitiv: Im Perfekt stehen zwei Infinitive am Ende, „kommen können“ und nicht „kommen gekonnt“. Deshalb sagt fast jeder lieber „konnte“.',
    t:{
      pr:['pr-plan','Tom {kann} nicht {kommen}.','Tom {kann} morgen leider nicht {kommen}.','Tom can’t come tomorrow.'],
      pf:['pf-ges','Tom {hat} nicht {kommen können}.','Tom {hat} gestern leider nicht {kommen können}.','Tom wasn’t able to come.','Richtig, aber lang. Im Alltag: „Tom konnte leider nicht kommen.“'],
      pt:['pt-kurz','Tom {konnte} nicht {kommen}.','Tom {konnte} gestern leider nicht {kommen}.','Tom couldn’t come.'],
      pq:['pq-vor','Tom {hatte} nicht {kommen können}.','Das Team musste alles noch einmal erklären, denn Tom {hatte} beim ersten Mal nicht {kommen können}.','Tom hadn’t been able to come.'],
      f1:['f1-vors','Tom {wird} nicht {kommen können}.','Tom {wird} am Freitag leider nicht {kommen können}.','Tom won’t be able to come.','In E-Mails eine übliche, höfliche Absage: „Ich werde leider nicht kommen können.“'],
      f2:['f2-verm','Tom {wird} nicht {haben kommen können}.','Tom war nicht da. Er {wird} wohl nicht {haben kommen können}.','Tom probably wasn’t able to come.','Das sagt fast niemand. Normal ist: „Er konnte wohl nicht kommen.“']}},

  {id:'dass',title:'…, dass der Server ausfällt',en:'that the server goes down',
    tip:'Im Nebensatz steht das konjugierte Verb ganz am Ende, in jeder Zeitform: ausgefallen ist, ausgefallen war, ausfallen wird.',
    t:{
      pr:['pr-immer','…, dass der Server {ausfällt}.','Der Kunde beschwert sich, dass der Server ständig {ausfällt}.','… that the server keeps going down.'],
      pf:['pf-ges','…, dass der Server {ausgefallen ist}.','Der Kunde beschwert sich, dass der Server heute Nacht {ausgefallen ist}.','… that the server went down last night.'],
      pt:['pt-erz','…, dass der Server {ausfiel}.','Der Kunde beschwerte sich, dass der Server ständig {ausfiel}.','… that the server kept going down.'],
      pq:['pq-vor','…, dass der Server {ausgefallen war}.','Der Kunde beschwerte sich, dass der Server in der Nacht {ausgefallen war}.','… that the server had gone down.'],
      f1:['f1-vors','…, dass der Server {ausfallen wird}.','Der Kunde befürchtet, dass der Server wieder {ausfallen wird}.','… that the server will go down.','Genauso gut: „…, dass der Server wieder ausfällt.“'],
      f2:['f2-verm','…, dass der Server {ausgefallen sein wird}.','Der Kunde meint, dass der Server wohl {ausgefallen sein wird}.','… that the server has probably gone down.','Sehr selten. Im Alltag: „…, dass der Server wohl ausgefallen ist.“']}},

  {id:'passiv',title:'Passiv: renoviert werden',en:'to be renovated',
    tip:'Das Passiv hat auch alle Zeitformen. „Wird renoviert“ ist Präsens Passiv, kein Futur! Im Perfekt heißt es „worden“, nicht „geworden“.',
    t:{
      pr:['pr-jetzt','Die Wohnung {wird} {renoviert}.','Entschuldigen Sie den Lärm! Die Wohnung {wird} gerade {renoviert}.','The flat is being renovated.'],
      pf:['pf-ges','Die Wohnung {ist} {renoviert worden}.','Die Wohnung {ist} letztes Jahr {renoviert worden}.','The flat was renovated last year.'],
      pt:['pt-erz','Die Wohnung {wurde} {renoviert}.','Die Wohnung {wurde} 2019 komplett {renoviert}.','The flat was completely renovated in 2019.','Im Passiv hörst du „wurde“ auch im Gespräch oft.'],
      pq:['pq-vor','Die Wohnung {war} {renoviert worden}.','Als wir einzogen, {war} die Wohnung gerade {renoviert worden}.','The flat had just been renovated.'],
      f1:['f1-vors','Die Wohnung {wird} {renoviert werden}.','Die Wohnung {wird} vor dem Einzug noch {renoviert werden}.','The flat will be renovated before you move in.','Im Alltag reicht das Präsens: „Die Wohnung wird vor dem Einzug noch renoviert.“'],
      f2:['f2-bis','Die Wohnung {wird} {renoviert worden sein}.','Bis Ende Mai {wird} die Wohnung {renoviert worden sein}.','The flat will have been renovated by the end of May.','Vier Verbteile! Im Alltag: „Bis Ende Mai ist die Wohnung renoviert.“']}}
];

const cases=[
  {id:'seit',sit:'Du bist vor drei Jahren nach Zürich gezogen und lebst immer noch hier. Was sagst du?',ok:'Ich wohne seit drei Jahren in Zürich.',
    no:['Ich habe drei Jahre in Zürich gewohnt.','Ich hatte drei Jahre in Zürich gewohnt.'],why:'Es dauert noch an, also Präsens mit „seit“. „Ich habe drei Jahre in Zürich gewohnt“ heißt: Jetzt wohnst du nicht mehr hier.'},
  {id:'schnee',sit:'Du schaust am Morgen aus dem Fenster: Alles ist weiß, aber der Himmel ist blau. Was rufst du?',ok:'Es hat geschneit!',
    no:['Es schneit!','Es wird schneien!'],why:'Der Schnee fiel in der Nacht, das Ergebnis siehst du jetzt: Perfekt. „Es schneit“ heißt: Es fällt gerade Schnee.'},
  {id:'zugweg',sit:'Du warst zu spät am Bahnhof. Der Zug war schon weg. Was erzählst du?',ok:'Als ich ankam, war der Zug schon abgefahren.',
    no:['Als ich ankam, fuhr der Zug gerade ab.','Wenn ich ankomme, ist der Zug schon abgefahren.'],why:'Die Abfahrt war vor deiner Ankunft: Plusquamperfekt. Mit „fuhr gerade ab“ hättest du den Zug noch gesehen. „Wenn ich ankomme“ schaut in die Zukunft.'},
  {id:'zugda',sit:'Du hast den Zug noch gesehen: Genau bei deiner Ankunft ist er losgefahren. Was erzählst du?',ok:'Als ich ankam, fuhr der Zug gerade ab.',
    no:['Als ich ankam, war der Zug schon abgefahren.','Bevor ich ankam, war der Zug abgefahren.'],why:'Beides passierte gleichzeitig, also steht beides im Präteritum. Das Plusquamperfekt würde bedeuten: Der Zug war schon weg.'},
  {id:'bern',sit:'Eine Kollegin fragt: „Was machst du morgen?“ Du hast schon ein Ticket nach Bern. Was sagst du?',ok:'Morgen fahre ich nach Bern.',
    no:['Morgen bin ich nach Bern gefahren.','Morgen werde ich nach Bern gefahren sein.'],why:'Zeitwort + Präsens ist im Alltag die normale Zukunft. „Ich werde nach Bern fahren“ wäre auch richtig, klingt aber schwerer.'},
  {id:'schluessel',sit:'Marco steht vor der verschlossenen Tür und sucht in allen Taschen. Was ist los?',ok:'Er hat den Schlüssel vergessen.',
    no:['Er vergisst den Schlüssel.','Er wird den Schlüssel vergessen.'],why:'Das Vergessen ist vorbei, die Folge ist jetzt da: Perfekt.'},
  {id:'krankheute',sit:'Tim ist heute nicht im Büro. Du kennst den Grund nicht, aber du vermutest etwas. Was sagst du?',ok:'Er wird wohl krank sein.',
    no:['Er wird wohl krank werden.','Er wird wohl krank gewesen sein.'],why:'Vermutung über jetzt: Futur I von „krank sein“. „Krank werden“ heißt, dass die Krankheit erst kommt. „Krank gewesen sein“ meint früher.'},
  {id:'krankgestern',sit:'Tim war gestern nicht im Büro, heute ist er wieder gesund da. Was vermutest du?',ok:'Er wird wohl krank gewesen sein.',
    no:['Er wird wohl krank sein.','Er wird wohl krank werden.'],why:'Vermutung über früher: Futur II. Im Alltag sagst du einfacher: „Er war wohl krank.“'},
  {id:'fehlersuche',sit:'Um acht hast du angefangen, einen Fehler zu suchen. Jetzt ist es elf, und du suchst immer noch. Was sagst du?',ok:'Ich suche den Fehler seit drei Stunden.',
    no:['Ich habe den Fehler drei Stunden gesucht.','Ich suchte den Fehler drei Stunden lang.'],why:'Du bist noch nicht fertig: Präsens mit „seit“. Perfekt und Präteritum sagen, dass die Suche vorbei ist.'},
  {id:'fehlerfertig',sit:'Der Fehler ist endlich behoben. Im Standup erzählst du von der langen Suche. Was sagst du?',ok:'Ich habe den Fehler drei Stunden gesucht.',
    no:['Ich suche den Fehler seit drei Stunden.','Ich werde den Fehler drei Stunden suchen.'],why:'Die Suche ist vorbei, und du sprichst: Perfekt. Mit „ich suche seit …“ denken alle, dass du noch suchst.'},
  {id:'besuchgestern',sit:'Du hast um acht gegessen, um neun kam dein Besuch. Am nächsten Tag erzählst du davon. Was sagst du?',ok:'Als der Besuch kam, hatte ich schon gegessen.',
    no:['Als der Besuch kam, aß ich gerade.','Wenn der Besuch kommt, habe ich schon gegessen.'],why:'Zuerst das Essen, dann der Besuch, beides vorbei: Plusquamperfekt. „Aß ich gerade“ hieße: gleichzeitig.'},
  {id:'besuchheute',sit:'Dein Besuch kommt heute Abend um neun. Du isst schon um acht. Was sagst du?',ok:'Wenn der Besuch kommt, habe ich schon gegessen.',
    no:['Als der Besuch kam, hatte ich schon gegessen.','Wenn der Besuch kommt, esse ich gerade.'],why:'Das Perfekt kann auch in der Zukunft „schon fertig“ bedeuten. Formeller wäre Futur II: „werde ich schon gegessen haben“.'},
  {id:'bisdonnerstag',sit:'Dein Chef braucht den Bericht am Freitag. Du versprichst ihm, dass du vorher fertig bist. Was sagst du?',ok:'Bis Donnerstagabend habe ich den Bericht geschrieben.',
    no:['Bis Donnerstagabend hatte ich den Bericht geschrieben.','Am Donnerstagabend schrieb ich den Bericht.'],why:'„Bis“ + Perfekt = dann ist es fertig. Die beiden anderen Sätze erzählen von einem Donnerstag in der Vergangenheit.'},
  {id:'update',sit:'Du schreibst einen Bericht über einen Ausfall. Zuerst kam das Update, danach fiel der Server aus. Was schreibst du?',ok:'Nachdem wir das Update installiert hatten, fiel der Server aus.',
    no:['Nachdem der Server ausgefallen war, installierten wir das Update.','Bevor wir das Update installierten, fiel der Server aus.'],why:'Das frühere Ereignis steht mit „nachdem“ im Plusquamperfekt, das spätere im Präteritum. Die anderen Sätze drehen die Reihenfolge um.'},
  {id:'absage',sit:'Du musst für nächsten Freitag höflich absagen. Was schreibst du in der E-Mail?',ok:'Ich werde am Freitag leider nicht kommen können.',
    no:['Ich konnte am Freitag leider nicht kommen.','Ich habe am Freitag leider nicht kommen können.'],why:'Der Freitag kommt noch. Futur I mit „können“ ist eine übliche höfliche Absage. Auch gut: „Ich kann am Freitag leider nicht kommen.“'},
  {id:'telefonjetzt',sit:'Du rufst deine Kollegin an, aber sie nimmt nicht ab. Du überlegst laut, warum. Was sagst du?',ok:'Sie wird in einer Besprechung sein.',
    no:['Sie wird in einer Besprechung gewesen sein.','Sie war in einer Besprechung.'],why:'Du vermutest, was jetzt gerade ist: Futur I. Das hat nichts mit der Zukunft zu tun.'},
  {id:'telefongestern',sit:'Gestern hat deine Kollegin nicht abgenommen. Heute überlegst du, warum. Was sagst du?',ok:'Sie wird in einer Besprechung gewesen sein.',
    no:['Sie wird in einer Besprechung sein.','Sie wird in eine Besprechung gehen.'],why:'Du vermutest etwas über gestern: Futur II. Einfacher: „Sie war wohl in einer Besprechung.“'},
  {id:'mut',sit:'Dein Kollege hat gleich eine wichtige Präsentation und ist nervös. Du machst ihm Mut. Was sagst du?',ok:'Du wirst das gut machen!',
    no:['Du hast das gut gemacht!','Du wirst das gut gemacht haben!'],why:'Vorhersage und Zuspruch: Futur I. „Du hast das gut gemacht“ sagst du erst nach der Präsentation.'},
  {id:'renovjetzt',sit:'Die Handwerker sind im Moment in der Wohnung und streichen die Wände. Was sagst du?',ok:'Die Wohnung wird gerade renoviert.',
    no:['Die Wohnung ist gerade renoviert worden.','Die Wohnung wird bald renoviert werden.'],why:'„Wird renoviert“ ist Präsens Passiv: Es passiert jetzt. „Ist gerade renoviert worden“ heißt, dass die Arbeiten eben fertig sind.'},
  {id:'renovfertig',sit:'Die Handwerker sind weg, alles ist neu. Was sagst du beim Rundgang?',ok:'Die Wohnung ist gerade renoviert worden.',
    no:['Die Wohnung wird gerade renoviert.','Die Wohnung wird noch renoviert.'],why:'Die Arbeiten sind vorbei, das Ergebnis siehst du: Perfekt Passiv, „ist … worden“.'},
  {id:'kuendigung',sit:'Zuerst gab es mehrere Ausfälle, erst danach hat der Kunde gekündigt. Was schreibst du im Bericht?',ok:'Der Kunde kündigte, weil der Server mehrmals ausgefallen war.',
    no:['Der Server fiel mehrmals aus, weil der Kunde gekündigt hatte.','Der Kunde kündigt, weil der Server mehrmals ausfallen wird.'],why:'Der Grund liegt vor der Kündigung: Plusquamperfekt im weil-Satz, Präteritum im Hauptsatz.'}
];

const meanings=[
  {id:'stau',q:'Er wird im Stau stehen.',ctx:'Antwort auf die Frage: „Wo bleibt denn Jonas?“',ok:'Ich glaube, er steht jetzt im Stau.',no:['Er kommt nächste Woche in einen Stau.','Er stand gestern im Stau.'],
    why:'Futur I ist hier eine Vermutung über jetzt, keine Aussage über die Zukunft.'},
  {id:'verpasst',q:'Sie wird den Zug verpasst haben.',ctx:'Lena ist noch nicht da.',ok:'Ich glaube, sie hat den Zug verpasst.',no:['Sie verpasst den Zug bestimmt morgen.','Ich weiß sicher, dass sie den Zug verpasst hat.'],
    why:'Futur II ist eine Vermutung über etwas, das schon passiert ist. Im Alltag: „Sie hat wohl den Zug verpasst.“'},
  {id:'seit2021',q:'Ich arbeite seit 2021 bei der SBB.',ok:'Ich arbeite immer noch dort.',no:['Ich habe dort 2021 aufgehört.','Ich fange dort bald an.'],
    why:'„Seit“ + Präsens: Es hat früher angefangen und dauert noch an.'},
  {id:'sbb',q:'Ich habe drei Jahre bei der SBB gearbeitet.',ok:'Ich arbeite nicht mehr dort.',no:['Ich arbeite seit drei Jahren dort.','Ich fange bald für drei Jahre dort an.'],
    why:'Das Perfekt sagt: Diese drei Jahre sind vorbei. Arbeitest du noch dort? Dann: „Ich arbeite seit drei Jahren bei der SBB.“'},
  {id:'befehl',q:'Du wirst dich jetzt sofort entschuldigen!',ok:'Das ist ein strenger Befehl.',no:['Das ist eine Vermutung.','Das ist ein freundlicher Vorschlag.'],
    why:'Mit „du wirst … jetzt sofort“ wird das Futur I zur Aufforderung. Sehr direkt, im Büro also lieber nicht.'},
  {id:'name',q:'Wie war noch mal Ihr Name?',ctx:'am Telefon',ok:'Ich frage höflich nach, weil ich den Namen vergessen habe.',no:['Die Person hieß früher anders.','Die Person ist nicht mehr da.'],
    why:'Das Präteritum macht die Frage nur weicher. Gemeint ist der Name, den die Person jetzt hat.'},
  {id:'freitag',q:'Bis Freitag habe ich das erledigt.',ctx:'Heute ist Mittwoch.',ok:'Spätestens am Freitag ist es fertig.',no:['Es ist schon jetzt fertig.','Am Freitag fange ich damit an.'],
    why:'„Bis“ + Perfekt schaut in die Zukunft und meint: Dann ist es fertig.'},
  {id:'konzertschon',q:'Als wir ankamen, hatte das Konzert schon angefangen.',ok:'Wir haben den Anfang verpasst.',no:['Wir kamen genau zum Anfang.','Wir mussten noch auf den Anfang warten.'],
    why:'Plusquamperfekt: Der Anfang war vor unserer Ankunft.'},
  {id:'konzertgerade',q:'Als wir ankamen, fing das Konzert gerade an.',ok:'Wir kamen genau zum Anfang.',no:['Wir haben den Anfang verpasst.','Wir mussten noch lange warten.'],
    why:'Zweimal Präteritum mit „gerade“: Beides passierte im selben Moment.'},
  {id:'lissabon',q:'Ich fliege am Montag nach Lissabon.',ctx:'Heute ist Samstag.',ok:'Die Reise kommt noch.',no:['Ich bin schon in Lissabon.','Ich fliege jeden Montag nach Lissabon.'],
    why:'Präsens + Zeitwort = Zukunft. „Jeden Montag“ wäre „montags“.'},
  {id:'klappen',q:'Das wird schon klappen!',ok:'Keine Sorge, ich glaube, es geht gut.',no:['Es hat schon geklappt.','Es muss sofort klappen!'],
    why:'Eine typische Vorhersage zum Mutmachen. „Schon“ heißt hier nicht „bereits“, sondern „bestimmt, keine Angst“.'},
  {id:'arztwerden',q:'Mein Bruder wird Arzt.',ok:'Er studiert noch und ist später Arzt.',no:['Ich vermute, dass er Arzt ist.','Er war früher Arzt.'],
    why:'„Werden“ + Nomen ist kein Futur, sondern das Vollverb „werden“ im Präsens: Er ist auf dem Weg dorthin.'},
  {id:'arztsein',q:'Der Mann dort wird Arzt sein.',ctx:'Er trägt einen weißen Kittel.',ok:'Ich vermute, dass er Arzt ist.',no:['Er studiert noch und ist später Arzt.','Er war früher Arzt.'],
    why:'„Wird … sein“ ist Futur I, und bei einem Zustand ist das meistens eine Vermutung über jetzt.'},
  {id:'eingeladen',q:'Anna wird eingeladen.',ok:'Jemand lädt Anna ein.',no:['Anna lädt jemanden ein.','Anna hat jemanden eingeladen.'],
    why:'„Wird“ + Partizip II = Passiv im Präsens. Anna bekommt die Einladung.'},
  {id:'einladen',q:'Anna wird uns einladen.',ok:'Wir bekommen eine Einladung von Anna.',no:['Wir laden Anna ein.','Anna hat uns schon eingeladen.'],
    why:'„Wird“ + Infinitiv = Futur I. Anna macht etwas, und es kommt noch.'},
  {id:'portraet',q:'1998 kommt Lea in Bern zur Welt.',ctx:'aus einem Porträt in der Zeitung',ok:'Lea ist 1998 geboren. Das Präsens macht den Text lebendig.',no:['Lea ist noch nicht geboren.','Der Satz ist falsch, denn 1998 ist vorbei.'],
    why:'Das historische Präsens: In Porträts und Zeittafeln steht Vergangenes oft im Präsens.'},
  {id:'nachdem',q:'Nachdem sie den Vertrag gelesen hatte, unterschrieb sie.',ok:'Zuerst las sie, dann unterschrieb sie.',no:['Zuerst unterschrieb sie, dann las sie.','Sie las und unterschrieb gleichzeitig.'],
    why:'Was im Plusquamperfekt steht, war zuerst.'},
  {id:'bevor',q:'Bevor sie unterschrieb, hatte sie den Vertrag gelesen.',ok:'Zuerst las sie, dann unterschrieb sie.',no:['Zuerst unterschrieb sie, dann las sie.','Sie las und unterschrieb gleichzeitig.'],
    why:'Nicht die Reihenfolge im Satz zählt, sondern die Zeitform: Plusquamperfekt war zuerst.'}
];

DG.zeit={tenses,uses,sentences,cases,meanings};
})();
