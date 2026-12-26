/* The warm-up at the start of a lesson: two short rounds. The first is about cases and endings, in one of eight formats.
   The second is „Aus früheren Lektionen“: three choose exercises from the practice packs the learner has already worked on
   (see frueher()); as long as there are none, or if they do not load, the second case format is played instead.
   In a lesson: <div id="aufwaermen"></div>, <script src="../assets/warmup.js"></script> with its ?v= number, then Aufwaermen('kette','detektiv');
   New content for the case rounds goes into POOL. Items that were not played yet come first (localStorage 'deutsch:aufwaermen'),
   together with some that went wrong earlier (ledger of ../fortschritt.js), see fresh().
   The rounds do not count for the points of the lesson. */
(()=>{
const POOL={
  /* Who does what? Only the case tells. [sentence, question, doer, other person, explanation] */
  detektiv:[
    ['Den Kellner sucht die Köchin.','Wer sucht wen?','👩‍🍳 Köchin','🤵 Kellner','„Den Kellner“ ist Akkusativ, also wird er gesucht. Das Subjekt ist „die Köchin“.'],
    ['Die Katze jagt der Hund.','Wer jagt wen?','🐕 Hund','🐈 Katze','Nur „der Hund“ kann hier Nominativ sein. Also jagt er, und die Katze rennt weg.'],
    ['Der Hund jagt die Katze.','Wer jagt wen?','🐕 Hund','🐈 Katze','„Der Hund“ ist Nominativ, also Subjekt. Hier steht es ganz normal auf Position 1.'],
    ['Meinen Bruder hat gestern die Chefin angerufen.','Wer hat angerufen?','👩‍💼 Chefin','👦 Bruder','„Meinen Bruder“ ist Akkusativ. Angerufen hat „die Chefin“.'],
    ['Dem Nachbarn hilft die Studentin beim Umzug.','Wer hilft wem?','👩‍🎓 Studentin','🧔 Nachbar','„Helfen“ + Dativ: „Dem Nachbarn“ bekommt die Hilfe.'],
    ['Das Kind sucht der Vater im ganzen Haus.','Wer sucht wen?','👨 Vater','🧒 Kind','„Der Vater“ ist eindeutig Nominativ. „Das Kind“ ist hier Akkusativ.'],
    ['Die Ärztin fragt den Patienten.','Wer fragt wen?','👩‍⚕️ Ärztin','🤕 Patient','„Den Patienten“ ist Akkusativ, also stellt die Ärztin die Frage.'],
    ['Der Großmutter zeigt das Mädchen die Fotos.','Wer zeigt die Fotos?','👧 Mädchen','👵 Großmutter','„Der Großmutter“ ist Dativ (feminin). Sie sieht die Fotos an, das Mädchen zeigt sie.'],
    ['Den Direktor kennt jeder Mitarbeiter.','Wer kennt wen?','👷 Mitarbeiter','🎩 Direktor','„Jeder Mitarbeiter“ ist Nominativ, „den Direktor“ ist Akkusativ.'],
    ['Der Kundin schreibt der Verkäufer eine E-Mail.','Wer schreibt?','👨‍💼 Verkäufer','👩 Kundin','Zweimal „der“: bei „Kundin“ ist es Dativ feminin, bei „Verkäufer“ Nominativ maskulin.'],
    ['Die Touristen fotografiert der Affe.','Wer macht das Foto?','🐒 Affe','📸 Touristen','„Fotografiert“ steht im Singular, und „der Affe“ ist Nominativ. Der Affe hat das Handy!'],
    ['Den Clown findet der Tiger lustig.','Wer lacht über wen?','🐅 Tiger','🤡 Clown','„Den Clown“ ist Akkusativ. „Der Tiger“ ist Subjekt und amüsiert sich.'],
    ['Der Tiger beobachtet den Clown.','Wer beobachtet wen?','🐅 Tiger','🤡 Clown','„Der Tiger“ ist Nominativ und „den Clown“ Akkusativ. Der Clown sollte vorsichtig sein.'],
    ['Dem Roboter erklärt die Ingenieurin das Problem.','Wer erklärt?','👩‍🔧 Ingenieurin','🤖 Roboter','„Dem Roboter“ ist Dativ: Er bekommt die Erklärung.'],
    ['Der Lehrerin dankt die ganze Klasse.','Wer dankt wem?','🧑‍🤝‍🧑 Klasse','👩‍🏫 Lehrerin','„Danken“ + Dativ: „der Lehrerin“ (feminin) bekommt den Dank.'],
    ['Den Opa begleitet der Enkel zum Arzt.','Wer begleitet wen?','🧑 Enkel','👴 Opa','„Der Enkel“ ist Nominativ. Der Opa muss zum Arzt, und der Enkel kommt mit.'],
    ['Den Busfahrer grüßt die Schülerin jeden Morgen.','Wer grüßt wen?','👧 Schülerin','🧑‍✈️ Busfahrer','„Den Busfahrer“ ist Akkusativ. Die Schülerin sagt zuerst Hallo.'],
    ['Der Schauspielerin gibt der Fan einen Brief.','Wer gibt wem einen Brief?','🤩 Fan','🎭 Schauspielerin','„Der Schauspielerin“ ist Dativ feminin: Sie bekommt den Brief. „Der Fan“ ist Nominativ.'],
    ['Den Koch lobt der Gast.','Wer lobt wen?','🍽️ Gast','👨‍🍳 Koch','„Den Koch“ ist Akkusativ. Dem Gast hat es geschmeckt.'],
    ['Das Pferd trägt der Riese.','Wer trägt wen?','🦸 Riese','🐴 Pferd','„Der Riese“ kann nur Nominativ sein. Also sitzt nicht er auf dem Pferd, sondern er trägt es!'],
    ['Den Torwart tröstet der Schiedsrichter.','Wer tröstet wen?','🧑‍⚖️ Schiedsrichter','🧤 Torwart','„Den Torwart“ ist Akkusativ. Er ist traurig, und der Schiedsrichter ist nett.'],
    ['Ihren Chef überrascht die Praktikantin mit einem Kuchen.','Wer überrascht wen?','👩‍🎓 Praktikantin','🧑‍💼 Chef','„Ihren Chef“ ist Akkusativ. Die Überraschung kommt von der Praktikantin.'],
    ['Dem Zauberer glaubt das Publikum kein Wort.','Wer glaubt wem nicht?','👏 Publikum','🎩 Zauberer','Glauben + Dativ: „Dem Zauberer“ glaubt niemand.'],
    ['Die Schafe zählt der Wolf.','Wer zählt wen?','🐺 Wolf','🐑 Schafe','„Zählt“ steht im Singular, und „der Wolf“ ist Nominativ. Die Schafe sollten schnell gehen.']
  ],
  /* Find the wrong cases. [kind of text, text] with [right phrase] and [wrong > right > why]; always three mistakes */
  fehler:[
    ['💬 Nachricht','Hallo Mia, ich bin schon [im Zug]. [Mit dem Bus] war es heute zu langsam. Kannst du mir bitte [der Schlüssel>den Schlüssel>mitbringen + Akkusativ, maskulin] mitbringen? Er liegt [auf den Tisch>auf dem Tisch>Wo? → Dativ] in [der Küche]. Danach gehen wir [zu meine Schwester>zu meiner Schwester>zu + Dativ, feminin]. Bis gleich!'],
    ['📄 Zettel im Treppenhaus','Liebe Nachbarn, am Samstag feiere ich [mein Geburtstag>meinen Geburtstag>feiern + Akkusativ, maskulin]. [Wegen der Musik] kann es etwas lauter werden. Klingeln Sie einfach [bei mir]. Nach [dem Fest] räume ich [der Hof>den Hof>aufräumen + Akkusativ, maskulin] natürlich auf. Danach freuen wir uns alle auf [eine ruhigen Woche>eine ruhige Woche>Akkusativ feminin: eine ruhige]!'],
    ['📧 E-Mail ans Team','Guten Morgen, [seit letzter Woche] läuft [das neue System]. Leider haben einige Kunden Probleme [mit die Anmeldung>mit der Anmeldung>mit + Dativ, feminin]. [Den Bericht] schicke ich [der Chefin] nach dem Meeting. Für [der nächste Montag>den nächsten Montag>für + Akkusativ, maskulin] planen wir [ein kurzen Test>einen kurzen Test>planen + Akkusativ, maskulin].'],
    ['🚲 Anzeige','Ich verkaufe [mein altes Velo]. [Die Reifen] habe ich [vor einen Monat>vor einem Monat>Wann? „vor“ steht dann mit Dativ] gewechselt. Es steht [in meinem Keller]. Bezahlen kannst du bar oder [mit deine Karte>mit deiner Karte>mit + Dativ, feminin]. Ich verkaufe es nur [an ein netten Menschen>an einen netten Menschen>verkaufen an + Akkusativ, maskulin]!'],
    ['🏔️ Postkarte','Liebe Oma, wir wohnen [in einem kleinen Hotel] [neben der Kirche]. Gestern sind wir [auf ein hohen Berg>auf einen hohen Berg>Wohin? → Akkusativ, maskulin] gestiegen. Morgen fahren wir [mit der Schiff>mit dem Schiff>mit + Dativ, neutral: das Schiff] über [den See]. Ich bringe [dich>dir>mitbringen: Wem? → Dativ] einen Käse mit!'],
    ['⭐⭐ Bewertung','[Das Essen] war gut, aber der Kellner hat [unserem Tisch>unseren Tisch>vergessen + Akkusativ, maskulin] vergessen. Wir haben fast eine Stunde [auf die Suppe] gewartet. [Den Kaffee>Der Kaffee>Subjekt → Nominativ] war leider kalt. Zum Glück hat [die Chefin] uns ein Dessert geschenkt. [Trotz die Wartezeit>Trotz der Wartezeit>trotz + Genitiv, feminin] kommen wir wieder.'],
    ['🐈 Zettel am Baum','Unsere Katze ist weg! Sie hat [ein weißes Fell] und [ein schwarzer Schwanz>einen schwarzen Schwanz>haben + Akkusativ, maskulin]. Wir haben sie am Sonntag [im Park] gesehen. Sie hat Angst [vor großen Hunden], geht aber gern [zu fremde Leuten>zu fremden Leuten>zu + Dativ Plural]. Wer sie findet, bekommt [ein großen Kuchen>einen großen Kuchen>bekommen + Akkusativ, maskulin]!'],
    ['🧊 Zettel am Kühlschrank','Liebes Team, [der Kühlschrank] ist [kein Museum]. Nehmt bitte [euer altes Essen] mit nach Hause. Die Milch gehört [in der Kühlschrank>in den Kühlschrank>Wohin? → Akkusativ, maskulin] und nicht [auf die Heizung]. Und wer hat [mein Kuchen>meinen Kuchen>essen + Akkusativ, maskulin] gegessen? Der war [für meiner Kollegin>für meine Kollegin>für + Akkusativ, feminin]!'],
    ['🏠 Wohnungsanzeige','Die Wohnung liegt [im dritten Stock] und hat [ein großer Balkon>einen großen Balkon>haben + Akkusativ, maskulin]. Von dort sieht man [den See]. Haustiere sind [in diesem Haus] leider nicht erlaubt. Ein Keller gehört [zu die Wohnung>zu der Wohnung>zu + Dativ, feminin]. Bei Interesse rufen Sie [mir>mich>anrufen + Akkusativ] bitte an!'],
    ['🎬 Nachricht','[Der neue Film] ist super! [Den Anfang] habe ich verpasst, weil [mein Bus] zu spät war. Ich saß [neben ein Mann>neben einem Mann>Wo? → Dativ, maskulin], der [den ganzen Abend] geredet hat. Danach habe ich noch [einer Freundin>eine Freundin>treffen + Akkusativ, feminin] getroffen. Das Kino ist direkt [bei den Bahnhof>beim Bahnhof>bei + Dativ: bei dem = beim].']
  ],
  /* One thing changes per step, and the marked words follow. [start, [change, sentence, right, wrong, wrong, why]…] */
  kette:[
    ['Ich frage <b>den neuen Chef</b>.',
      ['fragen → danken','Ich danke ___.','dem neuen Chef','den neuen Chef','der neue Chef','danken + Dativ'],
      ['Chef → Chefin','Ich danke ___.','der neuen Chefin','die neue Chefin','dem neuen Chefin','Dativ feminin: der'],
      ['danken → treffen','Ich treffe ___.','die neue Chefin','der neuen Chefin','die neuen Chefin','treffen + Akkusativ'],
      ['die → unsere','Ich treffe ___.','unsere neue Chefin','unserer neuen Chefin','unsere neuen Chefin','Akkusativ feminin bleibt: -e, -e'],
      ['Chefin → zwei Chefs','Ich treffe ___.','unsere neuen Chefs','unsere neue Chefs','unseren neuen Chefs','Plural nach „unsere“: neuen']],
    ['Wir ziehen in <b>ein altes Haus</b>.',
      ['ziehen → wohnen','Wir wohnen in ___.','einem alten Haus','ein altes Haus','einem altem Haus','Wo? → Dativ, und das Signal -em steht nur einmal'],
      ['Haus → Wohnung','Wir wohnen in ___.','einer alten Wohnung','eine alte Wohnung','einem alten Wohnung','Dativ feminin: einer'],
      ['wohnen in → suchen','Wir suchen ___.','eine alte Wohnung','einer alten Wohnung','eine alten Wohnung','suchen + Akkusativ'],
      ['Wohnung → Bauernhof','Wir suchen ___.','einen alten Bauernhof','ein alter Bauernhof','einem alten Bauernhof','Akkusativ maskulin: einen'],
      ['ein → der','Wir suchen ___.','den alten Bauernhof','der alte Bauernhof','dem alten Bauernhof','Akkusativ maskulin: den']],
    ['Hier gibt es <b>guten Kaffee</b>.',
      ['es gibt → schmecken','Mir schmeckt ___.','guter Kaffee','guten Kaffee','gutem Kaffee','Der Kaffee ist jetzt Subjekt. Ohne Artikel zeigt das Adjektiv den Fall: der → guter'],
      ['Kaffee → Bier','Mir schmeckt ___.','gutes Bier','guter Bier','gutem Bier','das Bier → gutes'],
      ['schmecken → mit','Das Rezept klappt nur mit ___.','gutem Bier','gutes Bier','guten Bier','mit + Dativ: dem → gutem'],
      ['Bier → Milch','Das Rezept klappt nur mit ___.','guter Milch','gute Milch','gutem Milch','Dativ feminin: der → guter'],
      ['mit → ohne','Das Rezept klappt nicht ohne ___.','gute Milch','guter Milch','guten Milch','ohne + Akkusativ: die → gute']],
    ['Ich rufe meinen Bruder an: Ich rufe <b>ihn</b> an.',
      ['anrufen → antworten','Mein Bruder schreibt. Ich antworte ___.','ihm','ihn','er','antworten + Dativ'],
      ['Bruder → Schwester','Meine Schwester schreibt. Ich antworte ___.','ihr','sie','ihm','Dativ feminin: ihr'],
      ['antworten → besuchen','Meine Schwester hat frei. Ich besuche ___.','sie','ihr','ihn','besuchen + Akkusativ'],
      ['Schwester → Eltern','Meine Eltern haben frei. Ich besuche ___.','sie','ihnen','ihr','Akkusativ Plural: sie'],
      ['besuchen → gratulieren','Meine Eltern feiern. Ich gratuliere ___.','ihnen','sie','ihn','gratulieren + Dativ Plural']],
    ['Das Bild hängt an <b>der Wand</b>.',
      ['Es hängt → ich hänge es','Ich hänge das Bild an ___.','die Wand','der Wand','den Wand','Wohin? → Akkusativ'],
      ['Wand → Nagel','Ich hänge das Bild an ___.','den Nagel','dem Nagel','der Nagel','Wohin? → Akkusativ maskulin: den'],
      ['ich hänge es → es hängt','Das Bild hängt an ___.','dem Nagel','den Nagel','der Nagel','Wo? → Dativ maskulin: dem'],
      ['an → über, Nagel → Sofa','Das Bild hängt über ___.','dem Sofa','das Sofa','den Sofa','Wo? → Dativ neutral: dem'],
      ['es hängt → ich hänge','Ich hänge die Lampe über ___.','das Sofa','dem Sofa','den Sofa','Wohin? → Akkusativ neutral: das']],
    ['<b>Mein Vater</b> hat ein Auto.',
      ['haben → gehören','Das Auto gehört ___.','meinem Vater','meinen Vater','mein Vater','gehören + Dativ'],
      ['gehören → das Auto von …','Das ist das Auto ___.','meines Vaters','meinem Vater','meines Vater','Wessen Auto? → Genitiv, maskulin mit -s'],
      ['Vater → Mutter','Das ist das Auto ___.','meiner Mutter','meine Mutter','meines Mutters','Genitiv feminin: meiner, ohne -s'],
      ['Wessen? → für wen?','Das Auto ist für ___.','meine Mutter','meiner Mutter','meinen Mutter','für + Akkusativ'],
      ['Mutter → Eltern','Das Auto ist für ___.','meine Eltern','meinen Eltern','meiner Eltern','für + Akkusativ Plural']],
    ['<b>Dieser Zug</b> fährt nach Bern.',
      ['fahren → nehmen','Ich nehme ___.','diesen Zug','dieser Zug','diesem Zug','nehmen + Akkusativ'],
      ['nehmen → fahren mit','Ich fahre mit ___.','diesem Zug','diesen Zug','dieser Zug','mit + Dativ'],
      ['Zug → Linie','Ich fahre mit ___.','dieser Linie','diese Linie','diesem Linie','Dativ feminin: dieser'],
      ['Linie → mehrere Züge','Ich fahre mit ___.','diesen Zügen','diesen Züge','diese Züge','Dativ Plural: -en und -n am Nomen'],
      ['fahren mit → warten auf','Ich warte auf ___.','diese Züge','diesen Zügen','dieser Züge','warten auf + Akkusativ']],
    ['Ich habe <b>einen guten Plan</b>.',
      ['ein → kein','Ich habe ___.','keinen guten Plan','kein guter Plan','keinem guten Plan','haben + Akkusativ: keinen'],
      ['Plan → Idee','Ich habe ___.','keine gute Idee','keine guten Idee','keiner guten Idee','Akkusativ feminin: keine gute'],
      ['Idee → Ideen','Ich habe ___.','keine guten Ideen','keine gute Ideen','keinen guten Ideen','Plural nach „keine“: guten'],
      ['ich habe → das ist, Ideen → Plan','Das ist ___.','kein guter Plan','keinen guten Plan','kein guten Plan','Nach „sein“ steht der Nominativ, und „guter“ zeigt das Signal'],
      ['kein → ohne einen','Ich fange nicht ohne ___ an.','einen guten Plan','einem guten Plan','ein guter Plan','ohne + Akkusativ']]
  ],
  /* Three have the same case, one doesn't. [right answer = the odd one, its case, others…, case of the others, tip] */
  ausreisser:[
    ['durch <b>den Park</b>','Akkusativ','mit <b>dem Bus</b>','bei <b>der Ärztin</b>','seit <b>einem Jahr</b>','Dativ','„Durch“ gehört zu für, um, ohne und gegen.'],
    ['aus <b>der Küche</b>','Dativ','für <b>den Chef</b>','ohne <b>einen Plan</b>','um <b>die Ecke</b>','Akkusativ','„Aus“ gehört zu mit, nach, bei, seit, von und zu.'],
    ['Ich frage <b>dich</b>.','Akkusativ','Ich helfe <b>dir</b>.','Das gefällt <b>mir</b>.','Wir danken <b>Ihnen</b>.','Dativ','Helfen, gefallen und danken sind Dativ-Verben.'],
    ['nach <b>der Arbeit</b>','Dativ','wegen <b>des Regens</b>','trotz <b>der Kälte</b>','während <b>der Woche</b>','Genitiv','Dreimal „der“, aber nicht derselbe Fall: Die Präposition entscheidet.'],
    ['Sie geht in <b>die Küche</b>.','Akkusativ','Es liegt auf <b>dem Regal</b>.','Wir sitzen vor <b>dem Haus</b>.','Er wartet vor <b>der Tür</b>.','Dativ','Nur hier fragst du: Wohin?'],
    ['Es steht unter <b>dem Bett</b>.','Dativ','Ich lege es auf <b>den Tisch</b>.','Wir fahren in <b>die Stadt</b>.','Stell es neben <b>das Sofa</b>.','Akkusativ','Nur hier fragst du: Wo?'],
    ['<b>Den Film</b> kenne ich.','Akkusativ','<b>Der Zug</b> kommt.','Hier wohnt <b>mein Bruder</b>.','Heute kocht <b>der Chef</b>.','Nominativ','Das Subjekt kann auch hinter dem Verb stehen.'],
    ['<b>Der Arzt</b> ist da.','Nominativ','mit <b>der Kollegin</b>','von <b>der Lehrerin</b>','bei <b>der Haltestelle</b>','Dativ','Viermal „der“: maskulin im Nominativ, feminin im Dativ.'],
    ['mit <b>den Kindern</b>','Dativ','für <b>den Vater</b>','durch <b>den Tunnel</b>','gegen <b>den Baum</b>','Akkusativ','Viermal „den“: maskulin im Akkusativ, Plural im Dativ.'],
    ['Er antwortet <b>mir</b>.','Dativ','Ich sehe <b>ihn</b>.','Sie ruft <b>uns</b> an.','Wir besuchen <b>euch</b>.','Akkusativ','„Uns“ und „euch“ sehen in beiden Fällen gleich aus. Das Verb entscheidet.'],
    ['teilnehmen an <b>der Sitzung</b>','Dativ','warten auf <b>den Bus</b>','sich freuen auf <b>das Fest</b>','denken an <b>die Zukunft</b>','Akkusativ','Bei festen Paaren lernst du den Fall mit: an kann beides haben.'],
    ['sich kümmern um <b>den Hund</b>','Akkusativ','Angst vor <b>der Prüfung</b>','zufrieden mit <b>dem Ergebnis</b>','fragen nach <b>dem Weg</b>','Dativ','„Um“ steht immer mit Akkusativ.'],
    ['ohne <b>warmes Wasser</b>','Akkusativ','mit <b>gutem Wein</b>','bei <b>schlechtem Wetter</b>','aus <b>altem Holz</b>','Dativ','Ohne Artikel zeigt das Adjektiv den Fall: -em ist Dativ.'],
    ['gegen <b>die Regeln</b>','Akkusativ','mit <b>vielen Freunden</b>','seit <b>drei Wochen</b>','zwischen <b>den Häusern</b>','Dativ','Im Dativ Plural endet das Nomen fast immer auf -n.'],
    ['Ich gebe es <b>der Frau</b>.','Dativ','das Auto <b>meines Vaters</b>','die Farbe <b>der Wand</b>','am Ende <b>des Tages</b>','Genitiv','Wem gebe ich es? Bei den anderen fragst du: Wessen?'],
    ['Wir treffen uns an <b>einem Montag</b>.','Dativ','Wir warten <b>den ganzen Tag</b>.','Sie kommt <b>nächsten Montag</b>.','Er schläft <b>jeden Nachmittag</b>.','Akkusativ','Zeitangaben ohne Präposition stehen meistens im Akkusativ.'],
    ['gegenüber <b>dem Bahnhof</b>','Dativ','durch <b>die Stadt</b>','um <b>das Haus</b>','über <b>die Brücke</b> gehen','Akkusativ','„Gegenüber“ steht mit Dativ. Bei „über“ fragst du hier: Wohin?'],
    ['Ich höre <b>ihm</b> zu.','Dativ','Ich höre <b>ihn</b>.','Ich verstehe <b>sie</b> nicht.','Ich vermisse <b>dich</b>.','Akkusativ','Zuhören ist ein Dativ-Verb, hören nicht.'],
    ['Das ist <b>ein guter Plan</b>.','Nominativ','Ich habe <b>einen Termin</b>.','Er sucht <b>den Fehler</b>.','Sie liest <b>einen Roman</b>.','Akkusativ','Nach „sein“ steht der Nominativ.'],
    ['aufgrund <b>des Wetters</b>','Genitiv','bei <b>dieser Hitze</b>','nach <b>dem Sturm</b>','seit <b>dem Winter</b>','Dativ','Formelle Präpositionen wie „aufgrund“ stehen meistens mit Genitiv.'],
    ['auf <b>der Straße</b> spielen','Dativ','auf <b>die Straße</b> laufen','in <b>den Keller</b> gehen','an <b>die Tafel</b> schreiben','Akkusativ','Nur hier fragst du: Wo?'],
    ['Sie setzt sich auf <b>den Stuhl</b>.','Akkusativ','Er sitzt auf <b>dem Stuhl</b>.','Das Bild hängt über <b>dem Bett</b>.','Der Hund schläft unter <b>dem Tisch</b>.','Dativ','Sich setzen ist eine Bewegung, sitzen nicht.'],
    ['der Name <b>des Hotels</b>','Genitiv','Ich vertraue <b>dem Arzt</b>.','Das passt <b>dem Chef</b> nicht.','Er folgt <b>dem Hund</b>.','Dativ','Wessen Name? Vertrauen, passen und folgen sind Dativ-Verben.'],
    ['Ich rufe <b>dich</b> an.','Akkusativ','Ich schreibe <b>dir</b>.','Ich gratuliere <b>ihr</b>.','Das tut <b>ihm</b> weh.','Dativ','Anrufen klingt nach „wem“, steht aber mit Akkusativ.']
  ],
  /* Speed round: [phrase, noun with article (shown as a hint), right article] */
  tempo:[
    ['mit ___ Zug','der Zug','dem'],['für ___ Chef','der Chef','den'],['ohne ___ Brille','die Brille','die'],['bei ___ Nachbarin','die Nachbarin','der'],
    ['durch ___ Wald','der Wald','den'],['nach ___ Essen','das Essen','dem'],['von ___ Kollegin','die Kollegin','der'],['aus ___ Haus','das Haus','dem'],
    ['gegen ___ Wand','die Wand','die'],['seit ___ Umzug','der Umzug','dem'],['mit ___ Ärztin','die Ärztin','der'],['um ___ Tisch','der Tisch','den'],
    ['mit ___ Kindern','die Kinder, Plural','den'],['ohne ___ Schlüssel','der Schlüssel','den'],['Ich sehe ___ Berg.','der Berg','den'],['Ich helfe ___ Mann.','der Mann','dem'],
    ['___ Suppe ist kalt.','die Suppe','die'],['___ Kaffee ist heiß.','der Kaffee','der'],['Ich frage ___ Lehrerin.','die Lehrerin','die'],['Das gehört ___ Kind.','das Kind','dem'],
    ['Ich danke ___ Ärztin.','die Ärztin','der'],['___ Fenster ist offen.','das Fenster','das'],['Ich suche ___ Handy.','das Handy','das'],['Wir warten auf ___ Bus.','der Bus','den'],
    ['Er wohnt in ___ Stadt.','die Stadt','der'],['Sie geht in ___ Schule.','die Schule','die'],['Stell es auf ___ Tisch!','der Tisch','den'],['Es liegt auf ___ Tisch.','der Tisch','dem'],
    ['Sie steht vor ___ Fenster.','das Fenster','dem'],['Leg dich auf ___ Sofa!','das Sofa','das'],['Er steht hinter ___ Tür.','die Tür','der'],['___ Film gefällt mir.','der Film','der'],
    ['Ich kenne ___ Film.','der Film','den'],['Ich glaube ___ Frau.','die Frau','der'],['Fahr mit ___ Velo!','das Velo','dem'],['Ich nehme ___ Zug.','der Zug','den'],
    ['Wir reden über ___ Problem.','das Problem','das'],['Ich denke an ___ Urlaub.','der Urlaub','den'],['Sie träumt von ___ Reise.','die Reise','der'],['Wer kümmert sich um ___ Hund?','der Hund','den'],
    ['Wo ist ___ Fernbedienung?','die Fernbedienung','die'],['Ich treffe ___ Nachbarin.','die Nachbarin','die'],['neben ___ Freunden sitzen','die Freunde, Plural','den'],['Ich rufe ___ Kinder.','die Kinder, Plural','die']
  ],
  /* The answer is there. Which beginnings fit? [phrase, [fitting…], [not fitting…], why] */
  rueckwaerts:[
    ['dem neuen Drucker',['Es gibt ein Problem mit …','Der Fehler liegt an …'],['Ich brauche …','Wir bezahlen …'],'„Dem“ ist Dativ: mit + Dativ, liegen an + Dativ. Brauchen und bezahlen haben den Akkusativ.'],
    ['den kleinen Hund',['Ich sehe …','Das Futter ist für …'],['Ich spiele mit …','Das Futter gehört …'],'„Den … Hund“ ist Akkusativ: sehen, für. Nach „mit“ und „gehören“ steht der Dativ.'],
    ['der netten Nachbarin',['Ich helfe …','Ich sitze neben …'],['Ich besuche …','Hier wohnt …'],'„Der“ bei einem femininen Nomen ist hier Dativ: helfen + Dativ, und neben wem? → Dativ.'],
    ['einen starken Kaffee',['Ich brauche …','Ich arbeite nie ohne …'],['Auf dem Tisch steht …','Der Tag beginnt mit …'],'„Einen“ ist Akkusativ. Nach „steht“ kommt das Subjekt: ein starker Kaffee.'],
    ['ihm',['Ich antworte …','Das Buch gehört …'],['Ich verstehe …','Wir fragen …'],'„Ihm“ ist Dativ: antworten und gehören. Verstehen und fragen brauchen „ihn“.'],
    ['mich',['Er versteht …','Der Brief ist für …'],['Sie hilft …','Der Kuchen schmeckt …'],'„Mich“ ist Akkusativ: verstehen, für. Helfen und schmecken brauchen „mir“.'],
    ['in der Stadt',['Wir wohnen …','Sie arbeitet …'],['Er zieht nächstes Jahr …','Kommst du mit …?'],'„In der Stadt“ antwortet auf „Wo?“. Bei „ziehen“ und „mitkommen“ fragst du „Wohin?“: in die Stadt.'],
    ['auf den Balkon',['Stell die Pflanze bitte …','Kommst du mit …?'],['Die Blumen stehen …','Heute frühstücken wir …'],'„Auf den Balkon“ antwortet auf „Wohin?“. Stehen und frühstücken sind „Wo?“: auf dem Balkon.'],
    ['meiner Eltern',['Das ist das Haus …','Ich habe die Nummer …'],['Ich besuche …','Ich telefoniere mit …'],'„Meiner Eltern“ ist Genitiv Plural: Wessen Haus? Richtig sind sonst „meine Eltern“ und „mit meinen Eltern“.'],
    ['kaltes Wasser',['Ich trinke gern …','In der Flasche ist …'],['Ich dusche mit …','Es liegt an …'],'„Kaltes“ zeigt „das“: Nominativ oder Akkusativ. Nach „mit“ und „liegen an“ heißt es „kaltem Wasser“.'],
    ['guten Freunden',['Ich koche gern mit …','Das erzähle ich nur …'],['Ich treffe heute …','Das sind …'],'„Guten Freunden“ ist Dativ Plural, das zeigt das -n am Nomen. Bei treffen und sein heißt es „gute Freunde“.'],
    ['der Chef',['Morgen kommt …','Das entscheidet …'],['Ich frage …','Der Brief ist für …'],'„Der Chef“ ist Nominativ, also Subjekt. Nach „fragen“ und „für“ steht „den Chef“.'],
    ['die Tür',['Ich öffne …','Dort ist …'],['Ich stehe hinter …','Das Schild hängt an …'],'„Die Tür“ ist Nominativ oder Akkusativ. Wo stehst du, wo hängt es? → Dativ: der Tür.'],
    ['diesem Moment',['Es passierte in …','Alles ist anders seit …'],['Ich genieße …','Sie wartet auf …'],'„Diesem“ ist Dativ. Genießen und warten auf brauchen den Akkusativ: diesen Moment.'],
    ['aus dem Haus',['Er kommt gerade …','Sie holt die Jacke …'],['Er ist noch …','Sie wartet …'],'„Aus“ antwortet auf „Woher?“. „Sein“ und „warten“ fragen nach dem Ort: im Haus.'],
    ['nach Hause',['Ich fahre jetzt …','Kommst du bald …?'],['Ich bin schon …','Heute arbeite ich …'],'„Nach Hause“ antwortet auf „Wohin?“. Bei „sein“ und „arbeiten“ heißt es „zu Hause“.'],
    ['unseren Nachbarn',['Ich frage …','Wir helfen …'],['Dort kommen …','Das sind …'],'„Unseren Nachbarn“ ist Akkusativ Singular oder Dativ Plural. Als Subjekt und nach „sind“ heißt es „unsere Nachbarn“.'],
    ['am Fenster',['Sie sitzt …','Der Tisch steht …'],['Setz dich …','Stell den Stuhl bitte …'],'„Am“ ist „an dem“, also Dativ: Wo? Bei „sich setzen“ und „stellen“ fragst du „Wohin?“: ans Fenster.'],
    ['eurem Lehrer',['Dankt …!','Redet doch mit …!'],['Fragt …!','Wartet auf …!'],'„Eurem“ ist Dativ: danken, mit. Fragen und warten auf brauchen den Akkusativ: euren Lehrer.'],
    ['ein neuer Kollege',['Morgen kommt …','Das ist …'],['Wir suchen …','Ich arbeite mit …'],'„Ein neuer“ ist Nominativ. Sonst heißt es „einen neuen Kollegen“ und „mit einem neuen Kollegen“.'],
    ['mir',['Ruf bei … an!','Kannst du … helfen?'],['Ruf … an!','Hast du … gesehen?'],'„Mir“ ist Dativ: bei, helfen. Anrufen und sehen brauchen „mich“.'],
    ['des Berges',['Das ist der Name …','Er wohnt auf der anderen Seite …'],['Wir sehen die Spitze von …','Das Haus steht auf …'],'„Des“ ist Genitiv: Wessen Name? Welche Seite? Nach „von“ und „auf“ (Wo?) steht der Dativ: dem Berg.']
  ],
  /* A small story with a box of words. [title, text with {word|why}, [words that fit nowhere]]. At every gap only one of the remaining words fits. */
  kiste:[
    ['Der Schlüssel','Lea sucht {den|suchen + Akkusativ} Schlüssel. Er liegt nicht auf {dem|Wo? → Dativ} Tisch, und er steckt auch nicht in {der|Wo? → Dativ feminin} Jacke. Sie schaut unter {das|Wohin schaut sie? → Akkusativ} Sofa: nichts! Da kommt ihr Bruder und lacht: „Suchst du {ihn|der Schlüssel → ihn}? Er steckt in der Tür.“',['ihm','des']],
    ['Im Café','Mara setzt sich an {einen|Wohin? → Akkusativ, maskulin} Tisch am Fenster und bestellt Kaffee. Aber der Kellner bringt {ihr|Wem? → Dativ: Mara → ihr} einen Tee. Er ist neu, und sie will {ihn|ärgern + Akkusativ: der Kellner → ihn} nicht ärgern. Also trinkt sie den Tee und dankt {dem|danken + Dativ} Kellner sogar. Da wird er rot und lädt {sie|einladen + Akkusativ: Mara → sie} zu einem Kaffee ein.',['ihm','einer']],
    ['Der falsche Zug','Tim sitzt im falschen Zug. Das merkt er erst, als {der|Subjekt → Nominativ} Schaffner kommt. „Wir fahren nach Genf“, sagt der zu {ihm|zu + Dativ}. Tim wollte aber zu {seinen|zu + Dativ Plural} Eltern nach Chur. Er ruft {sie|anrufen + Akkusativ: die Eltern → sie} an und erzählt alles. Am Abend trinkt er am Genfersee {eine|trinken + Akkusativ, feminin} heiße Schokolade.',['ihn','seiner']],
    ['Das Paket','Frau Keller ist nicht da. Also gibt der Bote das Paket {der|Wem? → Dativ feminin} Nachbarin. Sie stellt {es|das Paket → es} in den Flur. Leider hat sie einen Hund, und der liebt {gute|lieben + Akkusativ, feminin, ohne Artikel} Wurst. Um acht klingelt Frau Keller und fragt nach {ihrem|fragen nach + Dativ, neutral} Paket. „Da war Wurst für {den|für + Akkusativ, maskulin} Geburtstag meiner Mutter drin“, sagt sie.',['sie','ihren']],
    ['Der kleine Fehler','Nina sucht seit {einer|seit + Dativ, feminin} Stunde {einen|suchen + Akkusativ, maskulin} Fehler im Code. Ihr Kollege bringt {ihr|Wem? → Dativ: Nina → ihr} einen Kaffee. Zusammen sitzen sie vor {dem|Wo? → Dativ} Bildschirm. „Da fehlt nur {ein|Subjekt → Nominativ, neutral} Komma“, sagt er.',['ihn','eine']],
    ['Das Fest','Sofia lädt {ihre|einladen + Akkusativ Plural} Freunde ein. Sie kocht eine Suppe mit {frischem|mit + Dativ, neutral, ohne Artikel} Gemüse. Tom hat {einen|haben + Akkusativ, maskulin} großen Salat dabei, und Aylin schenkt {ihr|Wem? → Dativ: Sofia → ihr} Blumen. Um Mitternacht klopft {ein|Subjekt → Nominativ, maskulin} Nachbar. Er will mitfeiern!',['frisches','ihn']],
    ['Die Ente','Im Sommer gehen wir jeden Tag an {den|Wohin? → Akkusativ} See. Unsere Sachen liegen neben {dem|Wo? → Dativ} Baum. Gestern kam eine Ente und hat {mein|stehlen + Akkusativ, neutral} Brot gestohlen. Ich wollte {sie|fangen + Akkusativ: die Ente → sie} fangen, aber sie war schneller. Jetzt nehmen wir nur noch {grüne|Akkusativ Plural ohne Artikel} Äpfel mit.',['ihn','des']],
    ['Im Lift','Der Lift steckt fest. Herr Frei drückt auf {den|drücken auf + Akkusativ} roten Knopf. „Bitte bleiben Sie ruhig“, sagt {eine|Subjekt → Nominativ, feminin} Stimme. In {seiner|Wo? → Dativ feminin} Tasche findet er ein Brötchen. Das teilt er mit {dem|mit + Dativ, neutral} Kind neben ihm. „Danke, es schmeckt {mir|schmecken + Dativ}!“, sagt das Kind.',['mich','ihn']]
  ],
  /* Moving there or already there? [who, picture, picture of the place, verb, preposition, accusative, dative, [not there yet, already there]] */
  bild:[
    ['Die Katze','🐈','📦','springt','in','die Kiste','der Kiste',['noch draußen','schon drin']],
    ['Der Frosch','🐸','🪷','springt','in','den Teich','dem Teich',['noch draußen','schon drin']],
    ['Das Auto','🚗','🏙️','fährt','in','die Stadt','der Stadt',['noch draußen','schon drin']],
    ['Das Kind','🧒','🛏️','springt','auf','das Bett','dem Bett',['noch daneben','schon oben']],
    ['Der Vogel','🐦','🏠','fliegt','in','das Haus','dem Haus',['noch draußen','schon drin']],
    ['Die Tänzerin','💃','🎭','tanzt','auf','die Bühne','der Bühne',['noch daneben','schon oben']],
    ['Der Mann','🏃','🌲','rennt','in','den Wald','dem Wald',['noch draußen','schon drin']],
    ['Das Boot','⛵','⚓','fährt','in','den Hafen','dem Hafen',['noch draußen','schon drin']],
    ['Die Maus','🐁','👢','krabbelt','in','den Stiefel','dem Stiefel',['noch draußen','schon drin']],
    ['Der Roboter','🤖','🍳','rollt','in','die Küche','der Küche',['noch draußen','schon drin']],
    ['Die Ente','🦆','🛁','springt','in','die Badewanne','der Badewanne',['noch draußen','schon drin']],
    ['Der Hund','🐕','🌳','läuft','in','den Garten','dem Garten',['noch draußen','schon drin']],
    ['Die Skifahrerin','⛷️','🏔️','fährt','auf','den Berg','dem Berg',['noch unten','schon oben']],
    ['Die Kuh','🐄','🌾','läuft','auf','die Wiese','der Wiese',['noch daneben','schon dort']],
    ['Der Affe','🐒','🌴','klettert','auf','die Palme','der Palme',['noch unten','schon oben']],
    ['Das Huhn','🐔','🛋️','springt','auf','das Sofa','dem Sofa',['noch daneben','schon oben']],
    ['Der Pinguin','🐧','🌊','springt','in','das Wasser','dem Wasser',['noch draußen','schon drin']],
    ['Die Schülerin','🏃‍♀️','🏫','rennt','in','die Schule','der Schule',['noch draußen','schon drin']],
    ['Der Igel','🦔','🌿','läuft','unter','den Busch','dem Busch',['noch daneben','schon darunter']],
    ['Das Eichhörnchen','🐿️','🌳','klettert','auf','den Baum','dem Baum',['noch unten','schon oben']],
    ['Die Schlange','🐍','⛺','kriecht','in','das Zelt','dem Zelt',['noch draußen','schon drin']],
    ['Der Ballon','🎈','🏰','fliegt','über','das Schloss','dem Schloss',['noch daneben','schon darüber']]
  ]
};
const NAMES={
  detektiv:['🔍 Fall-Detektiv','Die Reihenfolge führt dich in die Irre. Nur der Fall zeigt, wer etwas tut.',4],
  fehler:['🕵️ Fehlerjagd','Drei Fehler verstecken sich in diesem Text. Tippe an, was falsch ist.',1],
  kette:['⛓️ Kettenreaktion','Bei jedem Schritt ändert sich eine Sache. Was wird aus den markierten Wörtern?',1],
  ausreisser:['🦓 Was passt nicht?','Achte auf die markierten Wörter. Drei stehen im selben Fall, eins nicht.',4],
  tempo:['⚡ 45 Sekunden','So viele Artikel wie möglich. Nicht rechnen, sondern hören, was richtig klingt!',10],
  rueckwaerts:['🔄 Rückwärts','Die Antwort steht schon da. Tippe alle Anfänge an, die dazu passen.',3],
  kiste:['🧰 Wortkiste','Welches Wort gehört in die gelbe Lücke? Zwei Wörter in der Kiste brauchst du nicht.',1],
  bild:['🖼️ Bild und Satz','Beide Sätze sind richtiges Deutsch. Aber nur einer passt zum Bild.',4],
  frueher:['📚 Aus früheren Lektionen','Drei Aufgaben zu Themen, die du schon geübt hast. Was nicht klappt, kommt morgen bei „Heute wiederholen“ wieder.',3]
};

const CSS=`
.wu-card{border:1px dashed var(--warm,#b8521a);background:var(--prac,#fdf6f0)}
.wu-card h2 .n{background:var(--warm,#b8521a)}
.wu-round{background:var(--bg,#fff);border:1px solid var(--prac-line,#f0ddcf);border-radius:12px;padding:14px 15px;margin-top:12px}
.wu-round h3{margin:0;font-size:1.08rem} .wu-how{margin:.25em 0 .7em;color:var(--muted);font-size:.93rem}
.wu-dots{display:flex;gap:6px;margin:0 0 10px} .wu-dots i{width:22px;height:7px;border-radius:5px;background:var(--off,#e8e2dc)}
.wu-dots i.now{background:var(--warm,#b8521a)} .wu-dots i.ok{background:var(--good)} .wu-dots i.no{background:var(--bad)}
.wu-s{font-size:1.22rem;font-weight:700;line-height:1.45;margin:.2em 0 .5em} .wu-s b{background:var(--mark,#fff3c4);padding:0 4px;border-radius:4px}
.wu-opts{display:flex;flex-wrap:wrap;gap:8px} .wu-opts.col{flex-direction:column}
.wu-opts button,.wu-go{font:inherit;font-weight:700;color:inherit;background:var(--field,#fff);border:1.5px solid var(--edge,#dcd5cd);border-radius:10px;min-height:44px;padding:8px 14px;cursor:pointer;text-align:left}
.wu-opts button b{color:var(--warm,#b8521a)} .wu-opts button small{display:block;font-weight:600;color:var(--muted)}
.wu-opts button[aria-pressed=true]{border-color:var(--warm,#b8521a);background:var(--prac2,#fdf0e6)}
.wu-opts button.ok{border-color:var(--good);background:var(--good-bg);color:var(--good-ink,#155e34)} .wu-opts button.no{border-color:var(--bad);background:var(--bad-bg);color:var(--bad-ink,#922)}
.wu-opts button:disabled{cursor:default} .wu-w{white-space:nowrap}
.wu-go{background:var(--warm,#b8521a);border-color:var(--warm,#b8521a);color:var(--on,#fff);margin-top:12px;margin-right:8px;text-align:center} .wu-go.soft{background:var(--field,#fff);color:var(--warm,#b8521a)} .wu-go:disabled{opacity:var(--dis,.45);cursor:default}
.wu-fb{margin:11px 0 0;padding:9px 12px;border-radius:8px;font-size:.94rem} .wu-fb.ok{background:var(--good-bg);color:var(--good-ink,#155e34)} .wu-fb.no{background:var(--bad-bg);color:var(--bad-ink,#922)}
.wu-text{font-size:1.06rem;line-height:2.15;margin:.3em 0}
.wu-seg{background:var(--prac2,#f8ede2);border-bottom:2px dotted var(--edge,#c9a88f);border-radius:5px;padding:4px 3px;cursor:pointer;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.wu-seg.ok{background:var(--good-bg);border-bottom:2px solid var(--good);cursor:default} .wu-seg.ok s{color:var(--bad-ink,#922);font-weight:400} .wu-seg.fine{background:none;border-bottom-color:transparent;color:var(--muted);cursor:default}
.wu-gap{display:inline;padding:3px 4px;white-space:nowrap;border-bottom:2px solid var(--edge,#c9a88f);font-weight:700;border-radius:4px} .wu-gap.now{background:var(--gap,#ffe9a8)} .wu-gap.done{border-color:transparent;color:var(--good);padding:0} .wu-gap.done.no{color:var(--bad)}
.wu-change{display:inline-block;background:var(--prac2,#fdf0e6);color:var(--cta-ink,#8a3a0c);border-radius:20px;padding:3px 13px;font-weight:700;font-size:.93rem}
.wu-pic{position:relative;height:118px;border-radius:12px;background:linear-gradient(var(--sky1,#eaf4ff),var(--sky2,#f7fbf2));display:flex;align-items:center;justify-content:center;gap:14px;font-size:2.7rem;line-height:1}
.wu-pic .p{font-size:4.4rem} .wu-pic .a{font-size:2rem;color:var(--warm,#b8521a);font-weight:800} .wu-pic.in .who{position:absolute;left:50%;top:50%;transform:translate(-30%,-28%);filter:var(--halo,drop-shadow(0 0 3px #fff) drop-shadow(0 0 3px #fff))}
.wu-cap{margin:4px 0 9px;font-size:.88rem;font-weight:700;color:var(--muted);text-align:center}
.wu-bar{height:8px;border-radius:6px;background:var(--off,#efe5dc);overflow:hidden;margin-bottom:12px} .wu-bar i{display:block;height:100%;width:100%;background:var(--warm,#b8521a)}
.wu-aus{margin:0 0 2px;font-size:.88rem;font-weight:700;color:var(--muted)} .wu-q{font-size:1.12rem} .wu-q u{text-decoration-thickness:2px;text-underline-offset:3px} .wu-q small{font-weight:600;color:var(--muted);font-size:.86em}
.wu-fast{display:grid;grid-template-columns:repeat(5,1fr);gap:7px} .wu-fast button{text-align:center;padding:8px 2px} .wu-sum{margin:.5em 0;padding-left:1.2em}
@media (prefers-reduced-motion:no-preference){.wu-shake{animation:wus .3s} @keyframes wus{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}}`;

const add=(to,tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(tag==='button')e.type='button';to.append(e);return e;};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
const KEY='deutsch:aufwaermen'; let mem={};
try{mem=JSON.parse(localStorage.getItem(KEY))||{};}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(mem));}catch(e){}};
// numbers of the tasks that went wrong and were not right twice since then. The ids are the ones of merk().
const offen=name=>{
  let m={};try{m=JSON.parse(localStorage.getItem('deutsch:verlauf:aufwaermen')).m||{};}catch(e){}
  const ids=Object.keys(m).filter(k=>k.startsWith(name+'.')&&!((m[k]||{}).g>=2)).map(k=>k.slice(name.length+1));
  const passt=(p,id)=>name==='kette'?p.slice(1).some(s=>s[0]+' '+s[1]===id):name==='fehler'?p[1].includes('['+id):id===p[0]||id.startsWith(p[0]+' ');
  return POOL[name].map((_,i)=>i).filter(i=>ids.some(id=>passt(POOL[name][i],id)));
};
// n tasks of a format: up to half of them went wrong earlier, the rest was not played yet. They count as played at the first answer.
let gezogen=null;
function fresh(name,n){
  const all=shuffle(POOL[name].map((_,i)=>i)),seen=(mem[name]||[]).filter(i=>i<all.length),weg=offen(name),
    alt=all.filter(i=>weg.includes(i)),neu=all.filter(i=>!seen.includes(i)).sort((a,b)=>weg.includes(b)-weg.includes(a));
  const nun=[...new Set([...alt.slice(0,n>>1),...neu,...alt,...all])].slice(0,n),dann=[...new Set([...seen,...nun])];
  gezogen=[name,dann.length<all.length?dann:nun];
  return shuffle(nun).map(i=>POOL[name][i]);
}
const gespielt=()=>{if(gezogen){mem[gezogen[0]]=gezogen[1];gezogen=null;save();}};
const say=(box,ok,html)=>{const f=add(box,'p','wu-fb '+(ok?'ok':'no'));f.setAttribute('role','status');f.innerHTML=(ok?'✓ ':'✗ ')+html;return f;};
const go=(box,label,fn)=>{const b=add(box,'button','wu-go',label);b.onclick=fn;b.focus({preventScroll:true});b.scrollIntoView({block:'nearest'});return b;};
// buttons with one right answer; the first option is the right one
// → ledger of mistakes (../fortschritt.js, loaded at the end of the page): format, permanent-ish id, question, given and right answer
const merk=(sub,id,ok,t,a,r,neu)=>{gespielt();if(window.STAND)STAND.log({q:'aufwaermen',id:sub+'.'+id,sub,ok,t,a,r,neu});};
function choose(box,opts,cls,cb){
  const o=add(box,'div','wu-opts '+cls);
  shuffle(opts.map((h,i)=>[h,i])).forEach(([h,i])=>{const b=add(o,'button','',h);if(!i)b.dataset.c=1;
    b.onclick=()=>{[...o.children].forEach(x=>{x.disabled=true;if(x.dataset.c)x.classList.add('ok');});if(i)b.classList.add('no');cb(!i,h);};});
}
// several small tasks one after the other
function series(stage,items,show,end){
  const dots=add(stage,'div','wu-dots'),box=add(stage,'div'); let i=0,right=0;
  items.forEach(()=>add(dots,'i'));
  (function next(){
    if(i===items.length)return end(right,items.length);
    box.innerHTML='';dots.children[i].className='now';
    show(box,items[i],(ok,html)=>{if(ok)right++;dots.children[i].className=ok?'ok':'no';i++;say(box,ok,html);go(box,i===items.length?'Fertig':'Weiter',next);},i);
  })();
}

// The outline for dark emoji (farben.css) needs its own element, and only there: it would move the letters in light by a fraction.
const dark=matchMedia('(prefers-color-scheme:dark)').matches;
const PLAY={
  detektiv:(st,it,end)=>series(st,it,(box,[s,q,a,b,why],done)=>{
    add(box,'p','wu-s',s);add(box,'p','wu-how',q);const w=x=>`<span class="wu-w">${dark?x.replace(/^\S+/,'<span class="emo">$&</span>'):x}</span>`;choose(box,[w(a)+' ➜ '+w(b),w(b)+' ➜ '+w(a)],'col',(ok,h)=>{merk('detektiv',s,ok,s+' '+q,h,w(a)+' ➜ '+w(b));done(ok,why);});},end),

  ausreisser:(st,it,end)=>series(st,it,(box,[odd,c1,x,y,z,c2,tip],done)=>
    choose(box,[odd,x,y,z],'col',(ok,h)=>{merk('ausreisser',odd,ok,`Drei stehen im ${c2}, was passt nicht? `+[odd,x,y,z].join(' · '),h,odd+` (${c1})`);done(ok,`<b>${odd.replace(/<\/?b>/g,'')}</b> → ${c1}. Die anderen drei stehen im ${c2}. ${tip}`);}),end),

  bild:(st,it,end)=>series(st,it,(box,[who,pw,pp,verb,prep,acc,dat,cap],done)=>{
    const moving=Math.random()<.5,s=c=>`${who} ${verb} ${prep} <b>${c}</b>.`;
    const p=add(box,'div','wu-pic '+(moving?'to':'in'),moving?`<span class="who emo">${pw}</span><span class="a">➜</span><span class="p emo">${pp}</span>`:`<span class="p emo">${pp}</span><span class="who emo">${pw}</span>`);
    [...p.children].forEach(x=>x.setAttribute('aria-hidden','true'));add(box,'p','wu-cap',who+' ist '+cap[moving?0:1]+'.');
    choose(box,moving?[s(acc),s(dat)]:[s(dat),s(acc)],'col',(ok,h)=>{merk('bild',who+(moving?' wohin':' wo'),ok,'Bild: '+who+' ist '+cap[moving?0:1]+'.',h,s(moving?acc:dat));done(ok,moving?`Es gibt ein Ziel. Wohin? → Akkusativ: <b>${prep} ${acc}</b>.`:`Es passiert schon dort. Wo? → Dativ: <b>${prep} ${dat}</b>.`);});},end),

  kette:(st,[[start,...steps]],end)=>{let now=start;
    series(st,steps,(box,[change,s,...o],done)=>{const why=o.pop();
      add(box,'p','wu-how',now);add(box,'span','wu-change',change);const line=add(box,'p','wu-s',s);
      choose(box,o,'',(ok,h)=>{merk('kette',change+' '+s,ok,line.previousSibling.previousSibling.innerHTML+' ('+change+') → '+s,h,o[0]);now=s.replace('___','<b>'+o[0]+'</b>');line.innerHTML=now;done(ok,why+'.');});},end);},

  rueckwaerts:(st,it,end)=>series(st,it,(box,[phrase,yes,no,why],done)=>{
    add(box,'p','wu-s','… <b>'+phrase+'</b>');const o=add(box,'div','wu-opts col'),all=shuffle([...yes.map(t=>[t,1]),...no.map(t=>[t,0])]);
    all.forEach(([t,r])=>{const b=add(o,'button','',t);b.dataset.r=r;b.setAttribute('aria-pressed',false);
      b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');check.disabled=!o.querySelector('[aria-pressed=true]');};});
    const check=add(box,'button','wu-go','Prüfen');check.disabled=true;
    check.onclick=()=>{let ok=true;[...o.children].forEach(b=>{const r=b.dataset.r==='1',on=b.getAttribute('aria-pressed')==='true';if(r!==on)ok=false;b.disabled=true;if(r)b.classList.add('ok');else if(on)b.classList.add('no');});
      const an=[...o.children].filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.textContent);
      check.remove();merk('rueckwaerts',phrase,ok,'Was passt vor „'+phrase+'“? '+all.map(x=>x[0]).join(' · '),an.join(' · '),yes.join(' · '));done(ok,why);};},end),

  fehler:(st,[[kind,text]],end)=>{
    add(st,'p','wu-how','<b>'+kind+'</b>');const p=add(st,'p','wu-text'),info=add(st,'div'); let found=0,alarm=0,n=0;const wrong=[];
    text.split(/(\[[^\]]+\])/).forEach(part=>{
      if(part[0]!=='['){p.append(part);return;}
      const [w,r,why]=part.slice(1,-1).split('>'),b=add(p,'span','wu-seg',w);b.setAttribute('role','button');b.tabIndex=0;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();b.click();}};
      b.fix=by=>{b.className='wu-seg ok';b.disabled=true;b.innerHTML=`<s>${w}</s> <b>${r}</b>`;b.why=`<b>${r}</b>: ${why}.`;if(by)found++;if(b.r)merk('fehler',w+'>'+r,!!by,'Fehler im Text „'+kind+'“: '+w,'nicht gefunden',r);b.r=0;};b.r=r;
      if(r){n++;wrong.push(b);}
      b.onclick=()=>{if(b.disabled)return;info.innerHTML='';if(r){b.fix(true);say(info,true,b.why);if(found===n)finish();}else{alarm++;merk('fehler',w,false,'Fehler im Text „'+kind+'“: '+w,'für falsch gehalten',w+' ist richtig');b.className='wu-seg fine';b.disabled=true;say(info,false,`„${w}“ stimmt so.`);}};
    });
    const give=add(st,'button','wu-go soft','Auflösen');
    const finish=()=>{give.remove();const right=Math.max(0,found-alarm);p.querySelectorAll('.wu-seg').forEach(b=>b.disabled=true);
      info.innerHTML='';say(info,right===n,wrong.map(b=>b.why).join('<br>')+(alarm?`<br>Falscher Alarm: ${alarm}`:''));go(st,'Fertig',()=>end(right,n));};
    give.onclick=()=>{wrong.filter(b=>!b.disabled).forEach(b=>b.fix(false));finish();};
  },

  kiste:(st,[[title,text,extra]],end)=>{
    add(st,'p','wu-how','<b>'+title+'</b>');const p=add(st,'p','wu-text'),box=add(st,'div','wu-opts'),info=add(st,'div'),gaps=[]; let i=0,right=0,first=true;
    text.split(/(\{[^}]+\})/).forEach(part=>{if(part[0]!=='{'){p.append(part);return;}const [w,why]=part.slice(1,-1).split('|'),g=add(p,'span','wu-gap','&nbsp;'.repeat(9));gaps.push({g,w,why});});
    const show=()=>{first=true;gaps[i].g.classList.add('now');};
    shuffle([...gaps.map(x=>x.w),...extra]).forEach(w=>{const b=add(box,'button','',w);b.onclick=()=>{
      const x=gaps[i];info.innerHTML='';
      if(w!==x.w){merk('kiste',title+' '+x.w+' '+i,false,`Wortkiste „${title}“: ${x.why}`,w,x.w,first);first=false;say(info,false,`„${w}“ passt hier nicht.`);x.g.classList.remove('wu-shake');void x.g.offsetWidth;x.g.classList.add('wu-shake');return;}
      if(first){right++;merk('kiste',title+' '+x.w+' '+i,true);}x.g.className='wu-gap done'+(first?'':' no');x.g.textContent=w;b.remove();say(info,true,`<b>${w}</b>: ${x.why}.`);
      if(++i<gaps.length)return show();
      box.remove();go(st,'Fertig',()=>end(right,gaps.length));};});
    show();
  },

  tempo:(st,_,end)=>{
    const SEC=45,start=add(st,'div');
    const run=timed=>{start.remove();
      const bar=timed?add(st,'div','wu-bar','<i></i>'):null,line=add(st,'p','wu-s'),hint=add(st,'p','wu-how'),keys=add(st,'div','wu-opts wu-fast'),miss=[];
      let q,right=0,n=0,left=SEC*1000,last=performance.now(),hold=false,t;const deck=[],weg=offen('tempo');
      const next=()=>{if(!deck.length)deck.push(...shuffle(POOL.tempo).sort((a,b)=>weg.includes(POOL.tempo.indexOf(a))-weg.includes(POOL.tempo.indexOf(b))));q=deck.pop();line.textContent=q[0];hint.textContent='('+q[1]+')';hold=false;last=performance.now();[...keys.children].forEach(b=>{b.disabled=false;b.className='';});};
      const stop=()=>{clearInterval(t);keys.remove();line.remove();hint.remove();if(bar)bar.remove();
        const rec=mem.rekord||0;let m=`${right} richtig${timed?' in '+SEC+' Sekunden':' von '+n}.`;if(timed){if(right>rec){mem.rekord=right;save();m+=' Neuer Rekord! 🎉';}else m+=` Dein Rekord: ${rec}.`;}
        add(st,'p','wu-s',m);if(miss.length){add(st,'p','wu-how','Diese Artikel schaust du dir noch einmal an:');add(st,'ul','wu-sum',[...new Set(miss)].slice(0,6).map(x=>'<li>'+x+'</li>').join(''));}
        go(st,'Fertig',()=>end(right,n));};
      ['der','die','das','den','dem'].forEach(a=>{const b=add(keys,'button','',a);b.onclick=()=>{if(hold)return;n++;const ok=a===q[2],full=q[0].replace('___','<b>'+(q[0].startsWith('___')?q[2][0].toUpperCase()+q[2].slice(1):q[2])+'</b>');hold=true;merk('tempo',q[0],ok,q[0]+' ('+q[1]+')',a,q[2]);
        if(ok)right++;else miss.push(full);line.innerHTML=full;b.className=ok?'ok':'no';[...keys.children].forEach(x=>{x.disabled=true;if(x.textContent===q[2])x.className='ok';});
        setTimeout(()=>{if(!timed&&n===10)stop();else if(left>0)next();},ok?220:1500);};});
      next();
      // the clock stands still while a mistake is shown
      if(timed)t=setInterval(()=>{const now=performance.now();if(!hold){left-=now-last;}last=now;bar.firstChild.style.width=Math.max(0,left/SEC/10)+'%';if(left<=0&&!hold){hold=true;stop();}},100);
    };
    add(start,'button','wu-go','Los!').onclick=()=>run(true);
    add(start,'button','wu-go soft','Ohne Uhr (10 Artikel)').onclick=()=>run(false);
  }
};

/* ---- the second round: „Aus früheren Lektionen“ ----
   Exercises of type w (choose) from games/data/training/<topic>.js, format in games/training.js. Only topics the learner has practised before
   (an entry in deutschgame:training), never the topic of this lesson: the newest one and two that were not practised for a long time; exercises missed before come first.
   An answer goes into the record of that practice (uebung:<topic>, as in training.js). A mistake sets the exercise to box 1, due today:
   training.js then brings it back tomorrow in „Heute wiederholen“. A right answer leaves the boxes alone. */
const V=((document.currentScript||{}).src||'').split('?')[1]||'', TR='deutschgame:training', DATEN='../games/data/training/';
const lies=k=>{try{const v=JSON.parse(localStorage.getItem(k));return v&&typeof v==='object'&&!Array.isArray(v)?v:{};}catch(e){return {};}};
const hol=f=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=DATEN+f+'.js'+(V?'?'+V:'');s.onload=ok;s.onerror=no;document.head.append(s);});
const slug=decodeURIComponent(location.pathname).split('/').pop().replace(/^\d{4}-|\.html$/g,'');
function frueher(n){
  const geuebt=new Set(Object.keys(lies(TR)).map(k=>k.split('.')[0])); if(!geuebt.size) return Promise.resolve([]);
  const packs={},vorher=window.TRAINING; window.DG=window.DG||{};
  return hol('index').then(()=>{
    const wann=s=>String(lies('deutsch:lektion:'+s.f.slice(5)).zu||''),
      da=shuffle(DG.kurs.stops.filter(s=>s.t&&geuebt.has(s.t)&&s.f.slice(5)!==slug)).sort((a,b)=>wann(a)<wann(b)?1:wann(a)>wann(b)?-1:0); if(!da.length) return [];
    // the topic of the newest lesson, and two of the six whose practice was not used for the longest time (a warm-up answer counts as use, so the topics take turns)
    const ruht=s=>String(lies('deutsch:verlauf:uebung:'+s.t).zu||''),lang=shuffle(da.slice(1)).sort((a,b)=>ruht(a)<ruht(b)?-1:ruht(a)>ruht(b)?1:0).slice(0,6),wahl=[da[0],...shuffle(lang).slice(0,2)];
    window.TRAINING=(id,p)=>{packs[id]=p;};
    return Promise.all(wahl.map(s=>hol(s.t))).then(()=>{
      const box=lies(TR),je=wahl.map(s=>shuffle((packs[s.t]?packs[s.t].levels:[]).flatMap((l,lv)=>l.filter(x=>x[1]==='w'&&!x[5]&&x[3].length>1).map(x=>({s,x,lv})))).sort((a,b)=>(box[b.s.t+'.'+b.x[0]]===1)-(box[a.s.t+'.'+a.x[0]]===1))),out=[];
      for(let k=0;out.length<n&&je.some(l=>l[k]);k++) je.forEach(l=>{if(out.length<n&&l[k])out.push(l[k]);});
      return out;
    });
  }).catch(()=>[]).then(l=>{window.TRAINING=vorher;return l;});
}
const tag=()=>{const d=new Date(),z=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate());};
const verfehlt=id=>{try{const b=lies(TR),d=lies(TR+':due');b[id]=1;d[id]=tag();localStorage.setItem(TR,JSON.stringify(b));localStorage.setItem(TR+':due',JSON.stringify(d));}catch(e){}};
PLAY.frueher=(st,it,end)=>series(st,it,(box,{s,x,lv},done)=>{
  const k=x[2].indexOf(' ¦ '),ctx=k<0?'':x[2].slice(0,k),main=k<0?x[2]:x[2].slice(k+3),voll=main.includes('___')?main.replace(/<small>.*?<\/small>/g,'').replace(/___/g,'<b>'+x[3][0]+'</b>'):'';
  add(box,'p','wu-aus',s.ic+' '+s.lt);if(ctx)add(box,'p','wu-how',ctx);add(box,'p','wu-s wu-q',main.replace(/___/g,'<span class="wu-gap now">&nbsp;&nbsp;&nbsp;&nbsp;</span>'));
  choose(box,x[3],'col',(ok,h)=>{
    if(window.STAND)STAND.log({q:'uebung:'+s.t,id:x[0],ok,sub:lv+1,t:x[2].replace(/___/g,'<span class="gap">&nbsp;</span>'),a:h,r:x[3][0]});
    if(!ok)verfehlt(s.t+'.'+x[0]);
    done(ok,(voll?voll+'<br>':'')+x[4]);});},end);

window.Aufwaermen=(...names)=>{
  const style=document.createElement('style');style.textContent=CSS;document.head.append(style);
  const card=document.getElementById('aufwaermen');card.className='card wu-card';
  // The packs are fetched while the first round is played. Nothing practised yet (a new learner): no request at all.
  const mehr=frueher(NAMES.frueher[2]),misch=Object.keys(lies(TR)).length>0;
  add(card,'h2','','<span class="n">↻</span>'+(misch?'Aufwärmen':'Aufwärmen: Fälle und Endungen'));
  add(card,'p','',misch?'Zwei kleine Runden, etwa drei Minuten: zuerst Fälle und Endungen, dann drei Aufgaben aus früheren Lektionen. Die Punkte der Lektion zählen erst danach.'
    :'Zwei kleine Runden, etwa drei Minuten. Jedes Mal kommen andere Aufgaben, und die Punkte der Lektion zählen erst danach.');
  const log=[],played=[];
  const round=(name,nr,items)=>{
    played.push(name);const [title,how,n]=NAMES[name],r=add(card,'div','wu-round');r.dataset.f=name;
    add(r,'h3','',title);add(r,'p','wu-how',how);const st=add(r,'div');
    PLAY[name](st,items||(name==='tempo'?null:fresh(name,n)),(right,total)=>{
      log.push([title,right,total,name]);r.innerHTML='';add(r,'h3','',title+': '+right+' von '+total);
      if(nr+1>=names.length)return finish();
      // the second round: from earlier lessons if there is something, otherwise the second case format. Never wait long for the files.
      if(nr)return round(names[nr+1],nr+1);
      let los=false;const weiter=l=>{if(los)return;los=true;l&&l.length>1?round('frueher',1,l):round(names[1],1);};
      mehr.then(weiter);setTimeout(weiter,2500);
    });
    if(log.length)r.scrollIntoView({block:'nearest'});
  };
  const finish=()=>{
    const e=add(card,'div','wu-end'),f=log.filter(x=>x[3]!=='frueher'),ok=f.reduce((s,x)=>s+x[1],0),all=f.reduce((s,x)=>s+x[2],0),p=all?ok/all:0,alt=log.find(x=>x[3]==='frueher');
    add(e,'p','',(p>=.8?'<b>Aufgewärmt!</b> Die Fälle sitzen heute. Weiter geht’s mit der Lektion.':p>=.5?'<b>Aufgewärmt!</b> Lies die roten Erklärungen beim nächsten Mal langsam, dann wird es sicherer.':'<b>Die Fälle wackeln heute noch.</b> Nimm dir später fünf Minuten für den <a href="../games/training.html?z=1">Zwischenstopp von Teil 1</a>.')+
      (alt&&alt[1]<alt[2]?' Was bei den früheren Lektionen nicht geklappt hat, wartet morgen bei „Heute wiederholen“.':''));
    const b=add(e,'button','wu-go soft','Noch eine Runde');
    b.onclick=()=>{e.remove();const f=shuffle(Object.keys(POOL).filter(x=>!played.includes(x)))[0]||shuffle(Object.keys(POOL))[0];names=[f];round(f,0);};
  };
  round(names[0],0);
};
Aufwaermen.pool=POOL;Aufwaermen.names=NAMES;
})();
