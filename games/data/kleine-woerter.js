(()=>{
/* „Kleine Wörter“: adverbs and other small words, asked in a situation, because their English meaning alone is often ambiguous.
   [word, English, 'three wrong | words | ', [sentences with ___], note?]   One of the sentences is taken each time.
   - The situation must rule out every wrong word in every sentence. So: a reason, a number or a contrast in the sentence, never only „Er kommt ___“.
     Read each sentence with all three. Synonyms (mittlerweile, inzwischen) go into data/answers.js (same / alt), never into the wrong words.
   - The quiz shows no English, writing does. The capital letter at the start of a sentence is set by the script.
   - Not here: words that another deck has (vorläufig in „Adjektive“, inzwischen in „Konnektoren“; „allerdings“ only as an answer: „Allerdings!“).
   The word is the id: never change it. */
const GAP='<span class="gap">&nbsp;</span>', en=s=>'<span lang="en">'+s+'</span>', any=a=>a[Math.random()*a.length|0];
const START=/(^|[.!?:]“? |„)___/;   // the gap opens a sentence
const tipp=w=>w.split(' ').map(x=>x[0]+'…').join(' ')+' ('+w.length+' Zeichen)';
// English for the wrong words that have no card here: shown after a wrong choice.
const FREMD={'plötzlich':'suddenly','überall':'everywhere','niemals':'never',leider:'unfortunately',genau:'exactly','über':'more than, over',vorwärts:'forwards',nachts:'at night',
  geradeaus:'straight ahead','jeden Tag':'every day',schon:'already','noch nie':'never before',zweieinhalb:'two and a half',dreieinhalb:'three and a half',doppelt:'double, twice','zum ersten Mal':'for the first time','ein einziges Mal':'just once','zweimal am Tag':'twice a day',
  'zweimal pro Woche':'twice a week','alle zwei Monate':'every two months','für immer':'forever','übermorgen':'the day after tomorrow',nacheinander:'one after the other','ein bisschen':'a little',
  'überhaupt':'at all',bestens:'very well',sogar:'even',hervorragend:'excellent','mündlich':'orally',schriftlich:'in writing',schlagartig:'all of a sudden',
  'öffentlich':'in public',laut:'loudly',allein:'alone','zu dritt':'as a group of three',zweimal:'twice',genauso:'just the same',miteinander:'with each other',ruhig:'feel free to; quietly','auf jeden Fall':'definitely'};

function exercise(it,raw){
  const cap=x=>START.test(raw)?x.charAt(0).toUpperCase()+x.slice(1):x, right=cap(it.id), put=x=>raw.replace('___',()=>x), full=put('<b>'+right+'</b>');
  const info='<b>'+it.id+'</b> = '+en(it.en)+(it.note?'<br>'+it.note:'');
  return {long:true,front:full,frontSub:'Was heißt das fett gedruckte Wort?',
    back:'<div class="big">'+it.id+'</div><div class="mid">'+en(it.en)+'</div>'+(it.note?'<div class="small">'+it.note+'</div>':'')+'<div class="ex">'+put(right)+'</div>',
    quiz:{prompt:put(GAP),opts:DG.shuffle([{t:right,ok:true}].concat(it.d.map(x=>({t:cap(x),ok:false}))))},
    type:{prompt:put(GAP),sub:en(it.en)+'<br>Tipp: '+tipp(it.id),accept:[right]},
    explain:full+'<br>'+info,say:put(right),
    why:t=>{ const w=it.d.find(x=>cap(x)===t), y=items.find(x=>x.id===w), e=y?y.en:FREMD[w]; return e?'„'+w+'“ = '+en(e)+'.':''; }};
}
const W=(group,rows)=>rows.map(([id,e,d,s,note])=>({id,group,en:e,d:d.split(' | '),s,note}));

const items=[
  ...W('Wann?',[
    ['neulich','recently, the other day','demnächst | künftig | übermorgen',['___ habe ich Anna im Tram getroffen, ich glaube, das war letzte Woche.','Der Film, den wir ___ gesehen haben, hat einen Preis gewonnen.']],
    ['demnächst','soon, in the near future','neulich | damals | vorhin',['Das Café ist noch zu, aber an der Tür steht: „Wir eröffnen ___!“','Ich habe noch keinen genauen Termin, aber wir treffen uns ___.']],
    ['mittlerweile','by now','neulich | vorhin | damals',['Am Anfang fand ich den Dialekt schwer, aber ___ verstehe ich fast alles.','Das war einmal eine kleine Firma. ___ arbeiten dort 300 Leute.']],
    ['fürs Erste','for the time being','für immer | neulich | damals',['Das neue Sofa kommt erst im März. ___ sitzen wir auf Kisten.','Der Workaround reicht ___, aber im Herbst brauchen wir eine richtige Lösung.'],'auch: vorläufig'],
    ['vorhin','a little while ago, earlier today','demnächst | übermorgen | seither',['Dein Chef hat ___ angerufen, vor etwa einer Stunde.','Wo ist mein Schlüssel? ___ lag er noch hier auf dem Tisch.'],'heute, vor kurzer Zeit'],
    ['soeben','just now','demnächst | stundenlang | künftig',['Der Zug ist ___ abgefahren, du siehst ihn noch.','Ich habe ___ gehört, dass die Sitzung ausfällt.'],'formell für „gerade“'],
    ['damals','back then, at that time','demnächst | künftig | vorhin',['Vor dreißig Jahren war ich ein Kind. ___ hatten wir zu Hause noch kein Internet.','Als Schüler wohnte ich auf dem Land. ___ fuhr ich jeden Tag mit dem Velo zur Schule.'],'in einer Zeit, die lange vorbei ist'],
    ['künftig','in future, from now on','damals | neulich | vorhin',['Die Regeln ändern sich ab Januar: ___ müssen alle ihre Stunden erfassen.','Das war mein Fehler. ___ frage ich zuerst dich.']],
    ['bisher','so far, until now','künftig | demnächst | übermorgen',['Ich warte seit drei Wochen auf eine Antwort. ___ hat sich niemand gemeldet.','___ habe ich in Bern gearbeitet, ab Mai arbeite ich in Zürich.'],'🇨🇭 auch: bis anhin'],
    ['seither','since then','vorher | neulich | vorhin',['2019 bin ich nach Zürich gezogen. ___ habe ich kein Auto mehr.','Im März hatte er einen Unfall. ___ fährt er sehr vorsichtig.']],
    ['zuletzt','last, most recently','künftig | demnächst | übermorgen',['Wann hast du deine Eltern ___ gesehen?','Ich finde mein Handy nicht. ___ hatte ich es im Zug.']],
    ['vorher','beforehand, before that','hinterher | neulich | seither',['Wir gehen um acht ins Kino. ___ essen wir noch etwas, so gegen sieben.','Unser Zug fährt um sechs, aber ich muss ___ noch zur Bank, die schließt um fünf.']],
    ['hinterher','afterwards','vorher | neulich | demnächst',['Vor der Prüfung war ich nervös, ___ war ich einfach nur müde.','___ ist man immer klüger: Jetzt weiß ich, was ich falsch gemacht habe.']],
    ['endlich','at last, finally','neulich | damals | ab und zu',['Nach zwei Stunden Verspätung ist der Zug ___ da!','___! Ich warte schon seit einer Stunde auf dich.']],
    ['schließlich','after all','neulich | kaum | vorhin',['Frag doch Lea, sie ist ___ die Expertin.','Natürlich helfe ich dir, du bist ___ mein Bruder.'],'nennt einen Grund, den alle kennen · auch: am Ende („Schließlich haben wir Ja gesagt.“)'],
    ['rechtzeitig','in time','stundenlang | künftig | umsonst',['Geh jetzt los, dann bist du ___ am Bahnhof. Der Zug fährt in zwanzig Minuten.','Wir haben den Fehler zum Glück ___ gefunden, einen Tag vor dem Release.']],
    ['unverzüglich','without delay, immediately','allmählich | neulich | demnächst',['Bitte melden Sie einen Wasserschaden ___, denn jede Minute zählt.','Eine verlorene Kreditkarte müssen Sie ___ sperren lassen, sonst kauft jemand damit ein.'],'formell für „sofort“'],
    ['gleichzeitig','at the same time','nacheinander | vorher | neulich',['Alle reden ___, da versteht man kein Wort.','Die zwei Züge fahren ___ ab, beide um 9.02 Uhr.']],
    ['tagsüber','during the day','nachts | neulich | rund um die Uhr',['___ ist es warm, aber am Abend brauchst du eine Jacke.','Der Nachbar arbeitet nachts und schläft ___.']],
    ['über Nacht','overnight','tagsüber | demnächst | künftig',['Der Akku lädt am besten ___, während du schläfst.','Es hat ___ geschneit: Als ich aufwachte, war alles weiß.']],
    ['stundenlang','for hours','beinahe | plötzlich | demnächst',['Wir haben ___ gewartet, von neun bis um eins.','Am Samstag bin ich ___ gewandert. Jetzt tun mir die Füße weh.'],'genauso: tagelang, wochenlang, jahrelang'],
    ['heutzutage','nowadays','damals | neulich | vorhin',['Früher schrieb man Briefe, ___ schickt man eine Nachricht.','___ hat fast jeder ein Smartphone.']],
    ['jederzeit','at any time','niemals | neulich | kaum',['Wenn du Fragen hast, kannst du mich ___ anrufen, auch am Abend.','Die Tür ist immer offen, Sie können ___ hereinkommen.']],
    ['erst','not until, only (later than expected)','schon | bereits | höchstens',['Der Laden macht ___ um zehn auf. Jetzt ist es neun, wir müssen warten.','Früher geht es leider nicht: Ich komme ___ um acht nach Hause.'],'später als erwartet'],
    ['bereits','already','erst | demnächst | nie wieder',['Die Rechnung ist ___ bezahlt, Sie müssen nichts mehr überweisen.','Das Konzert ist ___ ausverkauft, es gibt keine Karten mehr.'],'formeller als „schon“'],
    ['immer noch','still','noch nie | neulich | vorhin',['Es ist elf Uhr, und er schläft ___!','Ich habe vor zwei Wochen geschrieben und warte ___ auf eine Antwort.']],
    ['irgendwann','at some point','neulich | vorhin | damals',['Ich will ___ einmal nach Japan, aber ich weiß noch nicht, wann.','Nichts hält ewig: ___ geht jede Maschine kaputt.']],
    ['auf einmal','all of a sudden','allmählich | künftig | demnächst',['Alles war ruhig, und ___ schrie jemand laut.','Es knallte, und ___ war alles dunkel.']],
    ['kurz darauf','shortly afterwards','heutzutage | demnächst | künftig',['Um acht gingen die Gäste, ___ rief schon der Nachbar an.','Ich drückte auf „Senden“. ___ kam die Antwort.']],
    ['ursprünglich','originally','künftig | demnächst | hoffentlich',['___ war das Haus eine Fabrik, heute sind dort Wohnungen.','Das Treffen war ___ für Montag geplant, aber dann haben wir es verschoben.']]
  ]),
  ...W('Wie oft?',[
    ['ab und zu','now and then','nie wieder | ständig | rund um die Uhr',['Ich koche fast immer selbst, nur ___ hole ich eine Pizza.','Wir sehen uns nicht oft, aber ___ trinken wir einen Kaffee zusammen.']],
    ['alle zwei Wochen','every two weeks','jeden zweiten Tag | zweimal pro Woche | alle zwei Monate',['Das Altpapier wird ___ abgeholt, also zweimal im Monat.','Unser Sprint dauert 14 Tage. Das Review findet also ___ statt.'],'alle + Zahl + Plural'],
    ['jeden zweiten Tag','every other day','zweimal am Tag | alle zwei Wochen | jeden Tag',['Die Pflanze braucht am Montag, am Mittwoch und am Freitag Wasser, also ___.','Ich jogge nicht täglich, aber ___: heute ja, morgen nein.'],'auch: alle zwei Tage'],
    ['ständig','constantly, all the time','kaum | niemals | ausnahmsweise',['So kann ich nicht arbeiten: ___ klingelt das Telefon!','Das alte Programm stürzt ___ ab, heute schon fünfmal.']],
    ['mehrmals','several times','ein einziges Mal | beinahe | niemals',['Ich habe dich ___ angerufen, drei- oder viermal, aber du hast nicht abgenommen.','Nehmen Sie die Tropfen ___ am Tag: morgens, mittags und abends.']],
    ['meistens','mostly, usually','niemals | neulich | kaum',['Am Sonntag gehen wir ___ wandern, nur bei Regen bleiben wir zu Hause.','Ich nehme ___ das Velo, etwa viermal pro Woche.']],
    ['jeweils','each (time), in each case','neulich | beinahe | stundenlang',['Der Kurs findet im Mai ___ am Dienstag statt, also viermal.','Es gibt drei Gruppen mit ___ fünf Personen, zusammen also fünfzehn.'],'jedes Mal, für jeden Teil gleich'],
    ['rund um die Uhr','around the clock','tagsüber | ab und zu | vorhin',['Die Notaufnahme ist ___ offen, auch nachts und am Sonntag.','Das System wird ___ überwacht: In jeder Stunde, Tag und Nacht, sitzt jemand am Bildschirm.']],
    ['immer wieder','again and again','nie wieder | zum ersten Mal | mindestens',['Derselbe Fehler kommt ___, obwohl wir ihn schon dreimal behoben haben.','Ich vergesse das Wort ___, gestern zweimal und heute schon wieder!']],
    ['nie wieder','never again','immer wieder | meistens | jederzeit',['Das Hotel war schmutzig und laut. Dort übernachte ich ___!','Er hat mich angelogen. Ich leihe ihm ___ Geld.']]
  ]),
  ...W('Wie viel, wie stark?',[
    ['ziemlich','quite, rather','überhaupt nicht | kaum | mindestens',['Das Hotel war ___ gut: nicht perfekt, aber besser als gedacht.','Ich bin ___ müde, das war ein langer Tag.'],'weniger als „sehr“'],
    ['äußerst','extremely','teilweise | kaum | überhaupt nicht',['Seien Sie ___ vorsichtig: Hier kann ein Fehler Menschen verletzen.','Dieser Fehler ist ___ selten, ich habe ihn in zehn Jahren nur einmal gesehen.'],'stärker als „sehr“'],
    ['kaum','hardly, barely','äußerst | bestens | völlig',['Es ist so laut, dass ich dich ___ verstehe.','Der Kühlschrank ist fast leer, wir haben ___ noch Milch.']],
    ['beinahe','almost, nearly','mindestens | absichtlich | kaum',['Das war knapp: Ich hätte ___ den Zug verpasst.','Es ist ___ Mitternacht, nur noch fünf Minuten.']],
    ['mindestens','at least','höchstens | beinahe | kaum',['Schlaf ist wichtig: Erwachsene brauchen ___ sieben Stunden pro Nacht, besser acht.','Das Passwort muss ___ zwölf Zeichen haben, kürzer geht nicht.'],'nicht weniger · Gegenteil: höchstens'],
    ['höchstens','at most','mindestens | überhaupt | völlig',['Im Lift ist Platz für ___ acht Personen. Bei neun fährt er nicht los.','Ich habe wenig Zeit, ___ zehn Minuten.'],'nicht mehr · Gegenteil: mindestens'],
    ['ungefähr','about, approximately','genau | völlig | überhaupt',['Ich habe sie nicht gezählt, aber es waren ___ fünfzig Leute da.','Bis zum See sind es ___ zehn Minuten, mal neun, mal elf.']],
    ['knapp','just under, not quite','über | mindestens | gut',['Wir haben ___ eine Stunde gebraucht, genau 57 Minuten.','___ die Hälfte war dafür: 48 Prozent.'],'etwas weniger · etwas mehr = gut'],
    ['gut','a good …, a little over','knapp | beinahe | höchstens',['Die Fahrt dauert ___ eine Stunde, genau 65 Minuten.','___ die Hälfte war dagegen: 52 Prozent.'],'etwas mehr · etwas weniger = knapp'],
    ['überhaupt nicht','not at all','ziemlich | völlig | äußerst',['„Stört dich die Musik?“ – „Nein, ___. Lass sie ruhig an.“','Von Fußball habe ich keine Ahnung, das interessiert mich ___.']],
    ['völlig','completely, totally','kaum | ein bisschen | überhaupt nicht',['Der Keller steht unter Wasser, alles ist ___ nass.','Das habe ich ___ vergessen! Ich habe den ganzen Tag nicht daran gedacht.']],
    ['teilweise','partly','völlig | überhaupt nicht | äußerst',['Das Projekt ist ___ fertig: Zwei von vier Teilen laufen schon.','Die Straße ist nur ___ gesperrt, auf einer Seite kann man noch fahren.']],
    ['größtenteils','mostly, for the most part','überhaupt nicht | kaum | gleichzeitig',['Das Publikum war ___ jung, nur zwei oder drei Leute waren über vierzig.','Der Text ist ___ richtig, ich habe nur zwei kleine Fehler gefunden.']],
    ['besonders','especially, particularly','kaum | beinahe | insgesamt',['Ich mag alle Jahreszeiten, aber ___ den Herbst.','Am Morgen sind die Züge voll, ___ zwischen sieben und acht.']],
    ['lediglich','merely, only','sogar | mindestens | äußerst',['Keine Sorge, das ist kein Virus, ___ eine Warnung.','Die Reparatur war billig: Sie hat ___ dreißig Franken gekostet.'],'formell für „nur“'],
    ['einigermaßen','reasonably, more or less','überhaupt nicht | völlig | hervorragend',['„Wie geht es dir?“ – „___. Nicht super, aber besser als gestern.“','Mein Deutsch ist ___ gut: Ich mache Fehler, aber alle verstehen mich.']],
    ['insgesamt','altogether, in total','jeweils | beinahe | möglichst',['Miete 2000, Nebenkosten 200: Das macht ___ 2200 Franken.','Am Montag kamen dreißig, am Dienstag vierzig Leute, ___ also siebzig.']],
    ['bei Weitem','by far','kaum | beinahe | mindestens',['Zürich ist ___ die größte Stadt der Schweiz, Genf hat nicht einmal halb so viele Einwohner.','Wir sind ___ nicht fertig, es fehlt noch mehr als die Hälfte.'],'bei Weitem nicht = noch lange nicht'],
    ['nicht einmal','not even','ziemlich | besonders | ständig',['Er ist einfach gegangen und hat ___ Tschüs gesagt.','Ich kenne ihn gar nicht, ich weiß ___ seinen Namen.']],
    ['erst recht','all the more, even more so','beinahe | kaum | höchstens',['Wenn du mir das verbietest, mache ich es ___! Ich bin kein Kind.','Schon für die Schweizer ist dieses Formular schwer, und für Ausländer ___.']],
    ['nur noch','only … left','bereits | noch nie | überhaupt nicht',['Beeil dich, es gibt ___ zwei Karten!','Gleich geschafft: Von zwanzig Kilometern sind es ___ zwei.']],
    ['anderthalb','one and a half','zweieinhalb | dreieinhalb | doppelt',['Der Film dauert ___ Stunden, genau neunzig Minuten.','Er war achtzehn Monate in Japan, also ___ Jahre.'],'= eineinhalb'],
    ['eher','rather (more this than that)','kaum | überhaupt nicht | höchstens',['Das Zimmer ist nicht groß, ___ klein.','Ich bin ___ ein Morgenmensch: Um sechs bin ich schon wach.']]
  ]),
  ...W('Wie sicher? Was denkst du?',[
    ['vermutlich','presumably, probably','absichtlich | selbstverständlich | glücklicherweise',['Ich weiß es nicht genau, aber er steht ___ im Stau.','Sicher bin ich nicht, aber ___ liegt es am Netzwerk.']],
    ['möglicherweise','possibly','selbstverständlich | auf keinen Fall | umsonst',['___ fällt der Zug aus, das ist noch nicht sicher.','Das ist nur eine Idee: ___ hilft ein Neustart.']],
    ['bestimmt','surely, certainly','auf keinen Fall | kaum | versehentlich',['Mach dir keine Sorgen, das klappt ___!','Frag Herrn Keller, der weiß das ___, er arbeitet seit zwanzig Jahren hier.']],
    ['angeblich','supposedly, allegedly','glücklicherweise | selbstverständlich | absichtlich',['___ war er krank, aber ich habe ihn am See gesehen!','Das Hotel hat ___ fünf Sterne. Ich glaube das erst, wenn ich es sehe.'],'Andere sagen es, ich bin nicht sicher.'],
    ['offenbar','apparently, evidently','absichtlich | umsonst | mindestens',['Alle Fenster sind dunkel. ___ ist niemand zu Hause.','Du gähnst ja ständig. Du hast ___ schlecht geschlafen.'],'Ich sehe Zeichen dafür.'],
    ['hoffentlich','hopefully','leider | versehentlich | umsonst',['Morgen wollen wir draußen essen. ___ regnet es nicht!','Ich habe die Prüfung geschrieben, ___ habe ich bestanden. Das Resultat kommt erst im Mai.']],
    ['glücklicherweise','fortunately, luckily','leider | versehentlich | absichtlich',['Das Velo ist kaputt, aber ___ ist niemand verletzt.','Ich hatte den Schlüssel vergessen, ___ war meine Nachbarin da.'],'auch: zum Glück'],
    ['immerhin','at least, still (that is something)','leider | absichtlich | höchstens',['Wir haben verloren, aber ___ haben wir zwei Tore geschossen.','Die Wohnung ist klein, aber sie hat ___ einen Balkon.'],'Nicht viel, aber besser als nichts.'],
    ['zumindest','at least (as far as that goes)','kaum | ziemlich | äußerst',['Alle Restaurants sind zu, ___ in dieser Straße.','Er spricht perfekt Deutsch, das sagt er ___ selbst.'],'macht eine Aussage kleiner · Zahlen: mindestens'],
    ['jedenfalls','in any case, anyway','kaum | auf keinen Fall | versehentlich',['Ob Tom kommt, weiß ich nicht. Ich komme ___, du kannst mit mir rechnen.','Vielleicht war es der Router, vielleicht das Kabel. ___ läuft jetzt alles wieder.']],
    ['ohnehin','anyway (it makes no difference)','kaum | versehentlich | nie wieder',['Ich nehme dein Paket mit, ich muss ___ zur Post.','Lass den Schirm zu, wir sind ___ schon nass.'],'auch: sowieso'],
    ['selbstverständlich','of course, naturally','überhaupt nicht | angeblich | kaum',['„Können Sie mir kurz helfen?“ – „___! Worum geht es?“','Haben Sie einen Fehler gefunden? Dann ersetzen wir Ihnen das Gerät ___ kostenlos.']],
    ['tatsächlich','really, in fact','kaum | künftig | niemals',['Ich dachte, das ist ein Witz, aber er hat ___ gekündigt.','Niemand hat an Schnee geglaubt, aber heute hat es ___ geschneit!']],
    ['eigentlich','actually, really (but …)','hoffentlich | versehentlich | angeblich',['___ wollte ich heute früh ins Bett, aber dann hat Paul angerufen.','Ich trinke ___ keinen Kaffee, aber heute mache ich eine Ausnahme.'],'nicht „aktuell“ (= jetzt, zurzeit)'],
    ['grundsätzlich','in principle, as a rule','versehentlich | kaum | neulich',['___ bin ich dafür, aber ich habe noch zwei Fragen.','Wir testen ___ jede Änderung. Ausnahmen gibt es nur im Notfall.']],
    ['auf keinen Fall','under no circumstances, no way','auf jeden Fall | ruhig | ab und zu',['Fass das Kabel ___ an, da ist Strom drauf!','„Springst du mit mir vom Zehnmeterturm?“ – „___! Ich habe Höhenangst.“']],
    ['allerdings','indeed, you bet (as an answer)','überhaupt nicht | höchstens | hoffentlich',['„War die Prüfung schwer?“ – „___! Nach drei Stunden war ich fix und fertig.“','„Das ist aber eine steile Treppe.“ – „___! Ich muss erst mal Luft holen.“'],'Im Satz heißt es meistens „aber“: Es ist schön, allerdings teuer.'],
    ['sozusagen','so to speak','kaum | neulich | versehentlich',['Sie hilft bei jedem Problem. Sie ist ___ die gute Fee unseres Teams.','Mein Velo ist ___ mein zweites Zuhause: Ich sitze jeden Tag zwei Stunden darauf.']],
    ['gegebenenfalls','if necessary, if applicable','versehentlich | auf keinen Fall | neulich',['Bringen Sie alle Zeugnisse mit und ___ eine Übersetzung, falls sie nicht auf Deutsch sind.','Wir prüfen den Fall und melden uns ___ noch einmal, wenn etwas fehlt.'],'formell · in Briefen kurz: ggf.'],
    ['ehrlich gesagt','to be honest','hoffentlich | umsonst | angeblich',['___ schmeckt mir die Suppe nicht. Aber sag es nicht dem Koch!','„Wie fandest du meinen Vortrag?“ – „___ war er ein bisschen lang.“']],
    ['scheinbar','seemingly (but not really)','tatsächlich | hoffentlich | mindestens',['Das Problem war nur ___ gelöst: Am nächsten Tag war der Fehler wieder da.','Er hört ___ zu, aber in Wirklichkeit denkt er ans Wochenende.'],'es stimmt nicht · anscheinend = es sieht so aus, und ich glaube es'],
    ['ausgerechnet','of all things, of all times','kaum | neulich | höchstens',['___ heute ist der Herd kaputt, heute kommen doch zwölf Gäste!','Ich habe drei Regenschirme, und ___ heute habe ich keinen dabei.']],
    ['dummerweise','stupidly, unfortunately','glücklicherweise | hoffentlich | freundlicherweise',['Ich stehe vor der Tür, aber ___ liegt der Schlüssel im Büro.','Ich wollte zahlen, hatte aber ___ kein Geld dabei.']],
    ['freundlicherweise','kindly','dummerweise | versehentlich | leider',['Sie hat ___ auf mich gewartet, obwohl sie es eilig hatte. Das fand ich sehr nett.','Danke, dass Sie mir ___ Ihr Werkzeug geliehen haben!']]
  ]),
  ...W('Wie? Auf welche Art?',[
    ['zufällig','by chance','absichtlich | auswendig | stundenlang',['Wir hatten nichts abgemacht. Wir haben uns ganz ___ im Zug getroffen.','Ich habe den Fehler nicht gesucht, ich habe ihn ___ gefunden.']],
    ['absichtlich','on purpose, deliberately','zufällig | versehentlich | beinahe',['Das war kein Versehen, er hat mich ___ nicht gegrüßt.','Entschuldigung, das habe ich nicht ___ gemacht!']],
    ['versehentlich','by mistake','absichtlich | selbstverständlich | demnächst',['Ich wollte die E-Mail nur speichern, habe sie aber ___ an alle geschickt.','Jemand hat ___ meinen Koffer mitgenommen, weil er genauso aussieht wie seiner.'],'auch: aus Versehen'],
    ['ausnahmsweise','as an exception, just this once','grundsätzlich | ständig | niemals',['Hunde sind hier sonst verboten, aber heute darf er ___ mitkommen.','Wir haben schon geschlossen. ___ lasse ich Sie noch herein, aber nur dieses eine Mal.']],
    ['umsonst','for nothing, in vain','rechtzeitig | gleichzeitig | beinahe',['Der Weg war ___: Der Laden hatte heute zu.','Ich habe ___ gewartet, niemand ist gekommen.'],'heißt auch: kostenlos'],
    ['auswendig','by heart','versehentlich | mündlich | kaum',['Sie braucht keine Noten, sie spielt das ganze Stück ___.','Ich kann ihre Telefonnummer ___, ich muss nie nachsehen.']],
    ['unbedingt','absolutely, at all costs','höchstens | zufällig | kaum',['Das ist wichtig: Du musst ___ pünktlich sein!','Den Film musst du ___ sehen, er ist großartig!']],
    ['nebenbei','on the side, while doing something else','niemals | neulich | jeweils',['Ich höre beim Kochen Podcasts. So lerne ich ganz ___ Deutsch.','Er studiert und verdient ___ etwas Geld in einem Café.']],
    ['allmählich','gradually','plötzlich | schlagartig | umsonst',['Nach dem Winter wird es ___ wärmer, jede Woche ein bisschen.','Die Schmerzen waren nicht auf einmal weg, sie wurden ___ schwächer.']],
    ['heimlich','secretly','öffentlich | laut | persönlich',['Seine Eltern wissen nichts davon: Er raucht ___.','Wir planen ___ eine Party. Lea darf nichts merken!']],
    ['persönlich','in person','schriftlich | versehentlich | kaum',['Schick ihr den Vertrag nicht mit der Post, gib ihn ihr bitte ___.','Wir haben immer nur telefoniert und uns noch nie ___ getroffen.']],
    ['vor allem','above all, mainly','niemals | kaum | versehentlich',['Sie liest viel, ___ Krimis. Davon hat sie über hundert im Regal.','Wir brauchen mehr Zeit, aber ___ brauchen wir mehr Leute.']],
    ['möglichst','as … as possible','kaum | beinahe | überhaupt nicht',['Ich brauche deine Antwort ___ schnell, am besten noch heute.','Ich hätte gern ein ___ leises Zimmer, denn ich schlafe schlecht.'],'möglichst schnell = so schnell wie möglich'],
    ['zu zweit','as a pair, the two of us','allein | zu dritt | zweimal',['Das Sofa ist schwer, das tragen wir am besten ___: du vorne, ich hinten.','Einen Tisch für zwei, bitte. Wir sind ___.'],'genauso: zu dritt, zu viert'],
    ['schrittweise','step by step','plötzlich | gleichzeitig | umsonst',['Wir wechseln nicht alles auf einmal, sondern ___: zuerst die Datenbank, dann den Rest.','Nach der Verletzung steigert sie das Training ___, jede Woche um zehn Minuten.']],
    ['umgekehrt','the other way round','gleichzeitig | genauso | zufällig',['Nicht ich habe ihn angerufen, es war ___: Er hat mich angerufen.','In der Schweiz sagt man „Velo“ und in Deutschland „Fahrrad“, nicht ___.']],
    ['durcheinander','mixed up, in a mess','auswendig | geradeaus | miteinander',['Nach dem Umzug ist im Büro noch alles ___, ich finde nichts mehr.','Ich bringe die zwei Namen immer ___: Heißt er Jan oder Jonas?'],'mit „bringen“ ein Wort: Ich habe die Namen durcheinandergebracht.']
  ]),
  ...W('Wo?',[
    ['irgendwo','somewhere','nirgends | überall | geradeaus',['Meine Brille muss ___ in der Wohnung sein, ich hatte sie heute früh noch auf.','Ich habe ihn schon ___ gesehen, aber ich weiß nicht mehr, wo.']],
    ['nirgends','nowhere','überall | unterwegs | rückwärts',['Ich habe die ganze Wohnung abgesucht, der Schlüssel ist ___!','Am Feiertag sind alle Läden zu. Man bekommt ___ Brot.'],'auch: nirgendwo'],
    ['woanders','somewhere else','überall | mitten | auswendig',['Hier ist es zu laut. Können wir uns ___ hinsetzen?','In diesem Laden sind die Schuhe zu teuer, ich kaufe sie lieber ___.']],
    ['unterwegs','on the way, out and about','nirgends | überall | rückwärts',['Ich bin schon ___ und in zehn Minuten bei dir.','Der Lieferant ist noch ___, er steht im Stau.']],
    ['auswärts','out (not at home)','rückwärts | nirgends | geradeaus',['Am Mittag essen wir meistens ___, denn im Büro gibt es keine Küche.','Heute kocht niemand: Wir essen ___ und probieren das neue Restaurant aus.']],
    ['nebenan','next door','unterwegs | überall | auswärts',['Frau Meier wohnt gleich ___, ich höre sie durch die Wand.','Dieses Zimmer ist besetzt, aber das Zimmer ___ ist frei.']],
    ['mitten','right in the middle','kaum | ziemlich | überall',['Der Alarm ging ___ in der Nacht los, um drei Uhr.','Das Auto blieb ___ auf der Kreuzung stehen, und niemand kam mehr durch.'],'mitten in / auf / durch …'],
    ['rückwärts','backwards','vorwärts | auswendig | nirgends',['Er ist ___ aus der Garage gefahren und hat den Mann hinter dem Auto nicht gesehen.','Zähl mal ___: zehn, neun, acht …']],
    ['nebeneinander','next to each other','nacheinander | durcheinander | auswendig',['Im Kino gab es nur noch einzelne Plätze, wir saßen leider nicht ___.','Die zwei Häuser stehen direkt ___, nur ein Weg liegt dazwischen.']]
  ])
];

DECK({
  id:'kleinewoerter', kind:'gen', tag:'Adverbien', make:it=>exercise(it,any(it.s)), items,
  late:'gegebenenfalls|scheinbar|anderthalb|freundlicherweise|dummerweise|sozusagen|bei Weitem|rückwärts',
  title:'Kleine Wörter',
  subtitle:'<b>Neulich</b> oder <b>demnächst</b>? <b>Mindestens</b> oder <b>höchstens</b>? Ein kleines Wort dreht den ganzen Satz um.',
  what:{quiz:'Welches Wort passt?',type:'Schreib das fehlende Wort'},
  tip:'Lies den ganzen Satz: Eine Zahl, eine Zeit oder ein Gegensatz zeigt dir, welches Wort allein passt.',
  row:it=>'<div class="row-item"><span style="flex:0 0 34%"><span class="a">'+it.id+'</span></span><span class="r">'+en(it.en)+(it.note?' · '+it.note:'')+'<br><i>'+exercise(it,it.s[0]).explain.split('<br>')[0]+'</i></span></div>',
  browseNote:'In diesen Sätzen haben die Wörter <b>keine Endung</b>. Vor einem Nomen bekommen manche eine: ein <b>zufälliges</b> Treffen. Stehen sie am Satzanfang, kommt danach direkt das Verb: <b>Neulich habe</b> ich Anna getroffen.',
  footer:'<nav class="gamenav"><a href="index.html">← Alle Spiele</a><a href="../index.html">⌂ Hub</a><a href="konnektoren.html">Konnektoren →</a></nav>'+
    '<footer>Mehr dazu: <a href="../lessons/0069-vermutlich-immerhin.html">Lektion „vermutlich, immerhin“</a> und <a href="../lessons/0070-ziemlich-aeusserst-kaum.html">Lektion „ziemlich, äußerst, kaum“</a>. '+
    'Quellen: <a href="https://www.duden.de/">Duden</a> · <a href="https://www.dwds.de/">DWDS</a></footer>'
});
})();
