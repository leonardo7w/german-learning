(()=>{
/* Words, example sentences and the day plan for games/woertle.html.

   A word is written exactly as in the decks (case matters: „Wissen“ is the noun, „wissen“ the verb).
   Whatever a row leaves out (article, plural, forms, meaning, topic) comes from the decks gender, perfekt,
   verbs or adjektive. Only words with 5 or 6 letters from A–Z, Ä, Ö, Ü; no ß, no names.

   Example sentences of verbs: {habe} marks the auxiliary; the haben/sein question is made from it.

   ADDING WORDS: put the word into one of the lists below and append a NEW batch at the end of `plan`:
   ['YYYY-MM-DD', 'Wort Wort …'] with the date of the day you add it (never an earlier one). It is played
   after the round that is running on that date, so no past, present or already fixed day changes.
   Never reorder, delete or insert words in an existing batch: that would change the word of the day.
   Seven words per line (5 × five letters, 2 × six) keep the longer words on the weekend. */
const deck=ROWS('w','ex','hint'), noun=ROWS('w','a','pl','en','ex','hint','card'), verb=ROWS('w','aux','pp','praet','en','ex','note'),
  adj=ROWS('w','en','sub','ex');

const words=[
  // ---- nouns from the deck „gender“ ----
  ...deck(undefined,[
    ['Kunde','Der Kunde wartet seit drei Tagen auf eine Antwort.','männliche Person auf -e → der · n-Deklination: den Kunden'],
    ['Angst','Viele haben Angst vor der Prüfung.'],
    ['Laune','Am Montagmorgen habe ich selten gute Laune.'],
    ['Hilfe','Ohne deine Hilfe hätte ich das nicht geschafft.'],
    ['Nacht','Das Update läuft in der Nacht.'],
    ['Woche','Nächste Woche bin ich in Bern.'],
    ['Monat','Die Rechnung kommt jeden Monat per E-Mail.'],
    ['Abend','Am Abend gehen wir oft an den See.'],
    ['Frist','Die Frist läuft am Freitag ab.'],
    ['Pause','Nach der Pause machen wir mit dem zweiten Thema weiter.'],
    ['Tisch','Das Essen steht schon auf dem Tisch.'],
    ['Stuhl','Der Stuhl im Büro ist sehr bequem.'],
    ['Küche','In der Küche riecht es nach Kaffee.'],
    ['Stadt','Im Sommer ist die Stadt voller Touristen.'],
    ['Miete','Die Miete steigt im April um fünf Prozent.'],
    ['Lampe','Mach bitte die Lampe aus, bevor du gehst.'],
    ['Umzug','Beim Umzug haben uns viele Freunde geholfen.'],
    ['Platz','Ist dieser Platz noch frei?'],
    ['Reise','Die Reise dauert mit dem Zug vier Stunden.'],
    ['Gleis','Der Zug nach Luzern fährt heute von Gleis 7 ab.'],
    ['Milch','Trinkst du den Kaffee mit oder ohne Milch?'],
    ['Apfel','Sie schneidet den Apfel in kleine Stücke.'],
    ['Suppe','Die Suppe ist noch zu heiß.'],
    ['Gabel','Neben dem Teller fehlt eine Gabel.'],
    ['Bauch','Nach dem Essen tat ihm der Bauch weh.'],
    ['Sonne','Wenn die Sonne scheint, arbeite ich auf dem Balkon.'],
    ['Regen','Trotz des Regens sind wir gewandert.'],
    ['Wolke','Heute ist keine einzige Wolke am Himmel.'],
    ['Blume','Diese Blume wächst nur in den Bergen.'],
    ['Vogel','Morgens weckt mich immer derselbe Vogel.'],
    ['Fluss','Im Sommer schwimmen viele Leute im Fluss.'],
    ['Insel','Die Insel erreicht man nur mit dem Schiff.'],
    ['Klima','Das Klima verändert sich schneller als früher.'],
    ['Beruf','Was sind Sie von Beruf?'],
    ['Frage','Darf ich dir eine Frage stellen?'],
    ['Grund','Für den Ausfall gibt es einen einfachen Grund.'],
    ['Recht','Jeder hat das Recht auf eine eigene Meinung.'],
    ['Thema','Dieses Thema steht heute nicht auf der Tagesordnung.'],
    ['Datum','Bitte schreiben Sie das Datum oben rechts auf das Formular.'],
    ['Firma','Die Firma sucht zwei neue Entwickler.'],
    ['Rente','Mein Vater geht nächstes Jahr in Rente.'],
    ['Konto','Der Lohn ist schon auf dem Konto.'],
    ['Beleg','Ohne Beleg erstattet die Firma die Kosten nicht.'],
    ['Datei','Die Datei ist zu groß für eine E-Mail.'],
    ['Modul','Jedes Modul hat eine klare Aufgabe.'],
    ['Zeile','Der Fehler steckt in der letzten Zeile.'],
    ['Gerät','Das Gerät schaltet sich nach zehn Minuten von selbst aus.'],

    ['Gefühl','Bei diesem Projekt habe ich ein gutes Gefühl.'],
    ['Streit','Nach dem Streit haben sie wochenlang nicht miteinander geredet.'],
    ['Verein','In einem Verein lernt man schnell Leute kennen.'],
    ['Termin','Ich muss den Termin leider verschieben.'],
    ['Urlaub','Im Urlaub lese ich keine E-Mails.'],
    ['Keller','Die Waschmaschine steht im Keller.'],
    ['Aufzug','Der Aufzug ist wieder kaputt, wir müssen laufen.'],
    ['Treppe','Er ist auf der Treppe gestürzt.'],
    ['Brücke','Die Brücke ist bis Oktober gesperrt.'],
    ['Gepäck','Unser Gepäck kam einen Tag später an.'],
    ['Koffer','Mein Koffer wiegt zwanzig Kilo.'],
    ['Grenze','An der Grenze wurden wir kontrolliert.'],
    ['Unfall','Auf der Autobahn ist ein Unfall passiert.'],
    ['Gemüse','Das Gemüse kommt direkt vom Bauernhof.'],
    ['Löffel','Für die Suppe fehlt noch ein Löffel.'],
    ['Rezept','Für dieses Medikament braucht man ein Rezept.'],
    ['Körper','Der Körper braucht genug Schlaf.'],
    ['Rücken','Vom langen Sitzen tut mir der Rücken weh.'],
    ['Fieber','Das Kind hat Fieber und bleibt zu Hause.'],
    ['Husten','Der Husten ist nachts am schlimmsten.'],
    ['Umwelt','Wer Bahn fährt, schont die Umwelt.'],
    ['Lösung','Wir haben endlich eine Lösung gefunden.'],
    ['Erfolg','Die Umstellung war ein voller Erfolg.'],
    ['Wunsch','Auf Wunsch schicken wir Ihnen die Unterlagen per Post.'],
    ['Gesetz','Das neue Gesetz gilt ab Januar.'],
    ['Irrtum','Das war kein böser Wille, sondern ein Irrtum.'],
    ['Risiko','Dieses Risiko wollen wir nicht eingehen.'],
    ['Mangel','In Zürich herrscht ein Mangel an günstigen Wohnungen.'],
    ['Bedarf','Bei Bedarf können wir einen zweiten Server starten.'],
    ['Stelle','Sie tritt im März eine neue Stelle an.'],
    ['Umsatz','Der Umsatz ist um acht Prozent gestiegen.'],
    ['Gewinn','Die Firma macht zum ersten Mal Gewinn.'],
    ['Zusage','Ich habe die Zusage für die Wohnung bekommen!'],
    ['Absage','Die Absage kam schon nach zwei Tagen.'],
    ['Anhang','Das Protokoll finden Sie im Anhang.'],
    ['Antrag','Ihr Antrag wird in den nächsten Tagen geprüft.'],
    ['Gebühr','Für die neue Karte zahlt man eine kleine Gebühr.'],
    ['Steuer','Diese Steuer wird direkt vom Lohn abgezogen.'],
    ['Betrag','Bitte überweisen Sie den Betrag innerhalb von 30 Tagen.'],
    ['Prämie','Die Prämie der Krankenkasse steigt schon wieder.'],
    ['Ordner','Die Datei liegt im falschen Ordner.'],
    ['Spalte','Die dritte Spalte enthält das Datum.'],
    ['Fehler','Aus diesem Fehler haben wir viel gelernt.'],
    ['Dienst','Der Dienst ist seit einer Stunde nicht erreichbar.'],
    ['Ansatz','Dein Ansatz gefällt mir, er ist viel einfacher.'],
    ['Umfang','Der Umfang des Projekts ist noch nicht klar.']
  ]),

  // ---- verbs from the deck „perfekt“ ----
  ...deck(undefined,[
    ['haben','Letzte Woche {habe} ich keine Zeit gehabt.'],
    ['geben','Er {hat} mir seine Nummer gegeben.'],
    ['sagen','Das {habe} ich so nie gesagt.'],
    ['gehen','Sie {ist} gestern früh nach Hause gegangen.'],
    ['lesen','{Hast} du meine E-Mail schon gelesen?'],
    ['sehen','Ich {habe} dich gestern im Tram gesehen.'],
    ['essen','Gestern Abend {haben} wir sehr spät gegessen.'],
    ['lösen','Wir {haben} das Problem in einer Stunde gelöst.'],
    ['rufen','Jemand {hat} laut meinen Namen gerufen.'],
    ['mögen','Als Kind {habe} ich keinen Käse gemocht.'],

    ['werden','Er {ist} mit vierzig Vater geworden.'],
    ['kommen','Der Techniker {ist} erst um elf gekommen.'],
    ['fahren','Wir {sind} mit dem Zug nach Bern gefahren.'],
    ['laufen','Es kam kein Tram, also {sind} wir nach Hause gelaufen.'],
    ['fallen','Das Glas {ist} vom Tisch gefallen.'],
    ['reisen','Sie {ist} allein durch Japan gereist.'],
    ['sinken','Die Preise {sind} im letzten Jahr gesunken.'],
    ['folgen','Der Hund {ist} uns bis nach Hause gefolgt.'],
    ['rennen','Ich {bin} zum Bahnhof gerannt und war trotzdem zu spät.'],
    ['denken','An den Schlüssel {habe} ich leider nicht gedacht.'],
    ['kennen','Am Anfang {habe} ich hier niemanden gekannt.'],
    ['helfen','Die Nachbarin {hat} uns beim Umzug geholfen.'],
    ['warten','Wir {haben} eine halbe Stunde auf den Bus gewartet.'],
    ['prüfen','Die Behörde {hat} den Antrag noch nicht geprüft.'],
    ['ziehen','Der Zahnarzt {hat} mir einen Zahn gezogen.'],
    ['bieten','Die neue Firma {hat} ihr mehr Lohn geboten.'],
    ['bitten','Ich {habe} ihn um einen Rückruf gebeten.'],
    ['tragen','Er {hat} die schwere Kiste in den Keller getragen.'],
    ['werfen','{Hast} du den Brief schon in den Briefkasten geworfen?'],
    ['halten','Sie {hat} einen interessanten Vortrag gehalten.'],
    ['nennen','Alle {haben} ihn nur beim Vornamen genannt.'],
    ['messen','Ich {habe} die Breite zweimal gemessen.']
  ]),
  // ---- verbs that are only in the deck „verbs“: forms added, meaning and topic from there ----
  ...ROWS('w','aux','pp','praet','ex')(undefined,[
    ['legen','haben','gelegt','legte','Ich {habe} den Schlüssel auf den Tisch gelegt.'],
    ['leben','haben','gelebt','lebte','Sie {hat} zehn Jahre in Genf gelebt.'],
    ['hoffen','haben','gehofft','hoffte','Bis zuletzt {haben} wir auf besseres Wetter gehofft.']
  ]),
  // ---- adjectives from the deck „adjektive“ (they have a sentence there) ----
  ...'stolz seriös genial gültig üblich häufig selten gering stabil streng'.split(' ').map(w=>({w})),

  // ---- from the deck „schweiz“, with plural and the card id there ----
  ...noun('Schweiz',[
    ['Glace','die','Glacen','ice cream','Im Sommer gibt es am See überall Glace.','-e → die · D: das Eis','glace'],
    ['Götti','der','Götti','godfather','Der Götti schenkt dem Kind ein Buch.','D: der Pate','goetti'],
    ['Gotte','die','Gotten','godmother','Meine Schwester ist die Gotte unserer Tochter.','-e → die · D: die Patin','gotte'],
    ['Spital','das','Spitäler','hospital','Er liegt seit Montag im Spital.','D: das Krankenhaus','spital'],
    ['Rüebli','das','Rüebli','carrot','In diesen Kuchen kommen geriebene Rüebli.','-li → das (wie -lein) · D: die Karotte, die Möhre','rueebli']
  ]),

  // ---- extra words ----
  ...noun('Wohnen & Stadt',[
    ['Regal','das','Regale','shelf','Das Buch steht im Regal neben dem Fenster.'],
    ['Decke','die','Decken','blanket, ceiling','Nimm eine Decke mit, abends wird es kühl.'],
    ['Boden','der','Böden','floor, ground','Vorsicht, der Boden ist noch nass!'],
    ['Mauer','die','Mauern','wall (of stone or brick)','Hinter der Mauer liegt ein kleiner Garten.'],
    ['Kerze','die','Kerzen','candle','Beim Stromausfall haben wir eine Kerze angezündet.'],
    ['Besen','der','Besen','broom','Der Besen steht hinter der Tür.'],
    ['Tasse','die','Tassen','cup','Möchtest du noch eine Tasse Tee?']
  ]),
  ...noun('Menschen & Alltag',[
    ['Paket','das','Pakete','parcel, package','Das Paket liegt beim Nachbarn.'],
    ['Brief','der','Briefe','letter (post)','Der Brief von der Bank ist heute gekommen.'],
    ['Stift','der','Stifte','pen, pencil','Hast du einen Stift für mich?'],
    ['Laden','der','Läden','shop','Der Laden schließt um 19 Uhr.'],
    ['Markt','der','Märkte','market','Am Samstag kaufen wir auf dem Markt ein.'],
    ['Kasse','die','Kassen','checkout, till','An der Kasse war eine lange Schlange.'],
    ['Preis','der','Preise','price, prize','Im Preis ist das Frühstück inbegriffen.'],
    ['Jacke','die','Jacken','jacket','Deine Jacke hängt im Flur.'],
    ['Mütze','die','Mützen','(woolly) hat, cap','Ohne Mütze ist es heute zu kalt.'],
    ['Schuh','der','Schuhe','shoe','Der linke Schuh drückt ein bisschen.'],
    ['Knopf','der','Knöpfe','button','Drücken Sie bitte den grünen Knopf.'],
    ['Farbe','die','Farben','colour, paint','Welche Farbe gefällt dir am besten?'],
    ['Handy','das','Handys','mobile phone','Ich habe mein Handy im Büro vergessen.'],
    ['Feier','die','Feiern','celebration, party','Zur Feier kommen etwa fünfzig Gäste.'],
    ['Sache','die','Sachen','thing, matter','Diese Sache müssen wir heute noch klären.'],
    ['Musik','die',null,'music','Bei der Arbeit höre ich gern Musik.','-ik → die'],
    ['Sport','der',null,'sport, exercise','Ich mache zweimal pro Woche Sport.']
  ]),
  ...noun('Natur & Wetter',[
    ['Sturm','der','Stürme','storm','Der Sturm hat mehrere Bäume umgeworfen.'],
    ['Nebel','der','Nebel','fog','Im November liegt oft Nebel über dem See.'],
    ['Hitze','die',null,'heat','Bei dieser Hitze kann ich nicht schlafen.'],
    ['Kälte','die',null,'cold (weather)','Bei großer Kälte ist der Akku schnell leer.'],
    ['Blitz','der','Blitze','lightning, flash','Der Blitz hat in einen Baum eingeschlagen.'],
    ['Stern','der','Sterne','star','Heute sieht man keinen einzigen Stern.'],
    ['Stein','der','Steine','stone','Ich habe einen Stein im Schuh.'],
    ['Blatt','das','Blätter','leaf, sheet (of paper)','Hast du ein leeres Blatt Papier?'],
    ['Wiese','die','Wiesen','meadow','Auf der Wiese spielen Kinder Fußball.'],
    ['Küste','die','Küsten','coast','An der Küste weht fast immer Wind.'],
    ['Katze','die','Katzen','cat','Die Katze der Nachbarn sitzt oft auf unserem Balkon.'],
    ['Fisch','der','Fische','fish','Der Fisch kommt aus dem Zürichsee.'],
    ['Natur','die',null,'nature','Am Wochenende bin ich gern in der Natur.','-ur → die'],
    ['Feuer','das','Feuer','fire','Abends sitzen wir am Feuer und grillen Würste.','-er, aber das']
  ]),
  ...noun('Essen & Trinken',[
    ['Salat','der','Salate','salad, lettuce','Zum Fleisch gibt es einen grünen Salat.'],
    ['Birne','die','Birnen','pear','Die Birne ist noch nicht reif.'],
    ['Torte','die','Torten','layer cake, gateau','Zum Geburtstag gab es eine große Torte.'],
    ['Honig','der',null,'honey','Zum Frühstück esse ich Brot mit Honig.'],
    ['Sahne','die',null,'cream','Möchten Sie den Kuchen mit Sahne?','-e → die · CH: der Rahm']
  ]),
  ...noun('Körper & Gesundheit',[
    ['Zunge','die','Zungen','tongue','Ich habe mir auf die Zunge gebissen.'],
    ['Lunge','die','Lungen','lung','Rauchen schadet der Lunge.'],
    ['Magen','der','Mägen','stomach','Kaffee auf leeren Magen vertrage ich nicht.'],
    ['Wunde','die','Wunden','wound','Die Wunde muss sauber bleiben.']
  ]),
  ...noun('Reisen & Verkehr',[
    ['Ampel','die','Ampeln','traffic light','An der Ampel biegen Sie links ab.'],
    ['Fahrt','die','Fahrten','journey, ride','Die Fahrt nach Bern dauert eine Stunde.'],
    ['Umweg','der','Umwege','detour','Wegen der Baustelle mussten wir einen Umweg machen.'],
    ['Hafen','der','Häfen','harbour, port','Im Hafen liegen viele kleine Boote.'],
    ['Karte','die','Karten','card, map, ticket','Kann ich mit Karte zahlen?'],
    ['Hotel','das','Hotels','hotel','Das Hotel liegt direkt am Bahnhof.']
  ]),
  ...noun('Arbeit & Büro',[
    ['Anruf','der','Anrufe','phone call','Ich erwarte einen wichtigen Anruf.','anrufen → der Anruf: Substantiv aus dem Verbstamm → meist der'],
    ['Liste','die','Listen','list','Setz das bitte auf die Liste.'],
    ['Seite','die','Seiten','page, side','Die Antwort steht auf Seite 12.'],
    ['Titel','der','Titel','title','Der Titel der Präsentation ist zu lang.'],
    ['Punkt','der','Punkte','point, dot','Kommen wir zum nächsten Punkt.'],
    ['Zweck','der','Zwecke','purpose','Welchen Zweck hat diese Sitzung?'],
    ['Stand','der','Stände','state of affairs, stand (booth)','Was ist der aktuelle Stand im Projekt?'],
    ['Phase','die','Phasen','phase','Das Projekt ist in der letzten Phase.'],
    ['Kopie','die','Kopien','copy','Bitte legen Sie eine Kopie des Ausweises bei.','-ie → meist die'],
    ['Rolle','die','Rollen','role, roll','Welche Rolle hast du im neuen Team?'],
    ['Lehre','die','Lehren','apprenticeship','Sie macht eine Lehre als Informatikerin.'],
    ['Übung','die','Übungen','exercise, practice','Diese Übung dauert fünf Minuten.','-ung → die']
  ]),
  ...noun('IT & Software',[
    ['Kabel','das','Kabel','cable','Das Kabel ist einen Meter zu kurz.'],
    ['Taste','die','Tasten','key (on a keyboard)','Halte die Taste zwei Sekunden lang gedrückt.'],
    ['Strom','der','Ströme','electricity, current','Am Dienstag wird für zwei Stunden der Strom abgestellt.'],
    ['Ebene','die','Ebenen','level, layer','Auf dieser Ebene liegt nur die Geschäftslogik.'],
    ['Lücke','die','Lücken','gap','In der Dokumentation gibt es noch eine Lücke.'],
    ['Motor','der','Motoren','engine, motor','Bei Kälte springt der Motor nicht an.','-or → der'],
    ['Logik','die',null,'logic','Die Logik hinter dieser Regel verstehe ich nicht.','-ik → die'],
    ['Kanal','der','Kanäle','channel, canal','Schreib das bitte in den Kanal des Teams.']
  ]),
  ...noun('Abstrakt',[
    ['Folge','die','Folgen','consequence, episode','Der Stau war die Folge eines Unfalls.'],
    ['Regel','die','Regeln','rule','Zu jeder Regel gibt es eine Ausnahme.'],
    ['Menge','die','Mengen','quantity, amount','Diese Menge reicht für vier Personen.'],
    ['Stück','das','Stücke','piece','Nimmst du noch ein Stück Kuchen?'],
    ['Sorge','die','Sorgen','worry, concern','Meine größte Sorge ist der enge Zeitplan.'],
    ['Ärger','der',null,'annoyance, trouble','Mit der Heizung hatten wir nur Ärger.'],
    ['Glück','das',null,'luck, happiness','Zum Glück war noch ein Platz frei.'],
    ['Traum','der','Träume','dream','Letzte Nacht hatte ich einen seltsamen Traum.'],
    ['Kraft','die','Kräfte','strength, force','Nach der Wanderung hatte ich keine Kraft mehr.'],
    ['Krise','die','Krisen','crisis','Die Firma hat die Krise gut überstanden.'],
    ['Staat','der','Staaten','state (country)','Der Staat fördert den Bau neuer Wohnungen.'],
    ['Kunst','die','Künste','art','Sie interessiert sich für moderne Kunst.'],
    ['Dauer','die',null,'duration','Die Dauer der Sitzung ist auf 30 Minuten begrenzt.'],
    ['Blick','der','Blicke','look, view','Vom Balkon hat man einen schönen Blick auf den See.','blicken → der Blick: Substantiv aus dem Verbstamm → meist der'],
    ['Suche','die',null,'search','Die Suche nach einer Wohnung dauert oft Monate.']
  ]),
  ...noun('Behörden & Geld',[
    ['Summe','die','Summen','sum, total','Die Summe auf der Rechnung stimmt nicht.'],
    ['Abzug','der','Abzüge','deduction','Der Abzug für die Pensionskasse steht auf der Lohnabrechnung.'],
    ['Aktie','die','Aktien','share (in a company)','Die Aktie ist heute um drei Prozent gestiegen.','-ie → meist die'],
    ['Säule','die','Säulen','pillar, column','Die zweite Säule der Vorsorge ist die Pensionskasse.'],
    ['Börse','die','Börsen','stock exchange','An der Börse sind die Kurse gefallen.']
  ]),

  ...verb('Alltag',[
    ['holen','haben','geholt','holte','to fetch, get','Ich {habe} beim Bäcker frisches Brot geholt.'],
    ['malen','haben','gemalt','malte','to paint, draw','Unsere Tochter {hat} ein buntes Bild gemalt.'],
    ['bauen','haben','gebaut','baute','to build','Die Stadt {hat} eine neue Schule gebaut.'],
    ['enden','haben','geendet','endete','to end','Die Sitzung {hat} pünktlich geendet.'],
    ['heben','haben','gehoben','hob','to lift, raise','Zu zweit {haben} wir das Sofa auf den Wagen gehoben.'],
    ['nähen','haben','genäht','nähte','to sew','Sie {hat} das Kleid selbst genäht.'],
    ['atmen','haben','geatmet','atmete','to breathe','Der Patient {hat} ganz ruhig geatmet.']
  ]),
  ...verb('Kommunikation',[
    ['hören','haben','gehört','hörte','to hear, listen to','Von der Änderung {habe} ich noch nichts gehört.'],
    ['loben','haben','gelobt','lobte','to praise','Die Chefin {hat} unsere Arbeit gelobt.'],
    ['lügen','haben','gelogen','log','to lie, tell a lie','Er {hat} schon wieder gelogen.'],
    ['raten','haben','geraten','riet','to advise, guess','Der Arzt {hat} mir zu mehr Bewegung geraten.','+ Dativ: Ich rate dir zu …'],
    ['reden','haben','geredet','redete','to talk','Wir {haben} lange über das Problem geredet.']
  ]),
  ...verb('Gefühle & Gedanken',[
    ['wagen','haben','gewagt','wagte','to dare','Niemand {hat} es gewagt, eine Frage zu stellen.'],
    ['ahnen','haben','geahnt','ahnte','to suspect, have a feeling','Das {habe} ich schon lange geahnt.'],
    ['irren','haben','geirrt','irrte','to be wrong, mistaken','Ich {habe} mich im Datum geirrt.','Meist reflexiv: sich irren']
  ]),

  ...adj('Menschen & Charakter',[
    ['leise','quiet','Gegenteil: laut','Im Ruheabteil muss man leise sein.'],
    ['sauer','sour, annoyed','Gegenteil: süß · + auf (Akk) = wütend','Bist du noch sauer auf mich?'],
    ['krank','ill','Gegenteil: gesund','Sie ist seit Montag krank.'],
    ['frech','cheeky','Gegenteil: brav','Das war eine ziemlich freche Antwort.'],
    ['mutig','brave, courageous','Gegenteil: feige','Das war eine mutige Entscheidung.'],
    ['sanft','gentle, soft','Gegenteil: grob','Er hat eine sanfte Stimme.'],
    ['fähig','capable, able','Gegenteil: unfähig · + zu (Dat)','Sie ist eine sehr fähige Architektin.'],
    ['einig','agreed, united','sich einig sein · Gegenteil: uneinig','In diesem Punkt sind wir uns einig.'],
    ['stark','strong','Gegenteil: schwach','Der Kaffee ist mir zu stark.'],
    ['ruhig','calm, quiet','Gegenteil: laut, unruhig','Wir suchen eine ruhige Wohnung.'],
    ['aktiv','active','Gegenteil: passiv','Er ist in drei Vereinen aktiv.'],
    ['eilig','urgent, in a hurry','es eilig haben','Warum hast du es heute so eilig?']
  ]),
  ...adj('Beschreiben & Bewerten',[
    ['knapp','scarce, tight','Gegenteil: reichlich','Die Zeit bis zum Termin ist knapp.'],
    ['steil','steep','Gegenteil: flach','Der Weg zur Hütte ist ziemlich steil.'],
    ['flach','flat, shallow','Gegenteil: steil, tief','Am Ufer ist das Wasser ganz flach.'],
    ['ernst','serious','etwas ernst nehmen','Die Lage ist ernst, aber nicht hoffnungslos.'],
    ['enorm','enormous','','Der Druck auf das Team war enorm.'],
    ['nötig','necessary','Gegenteil: unnötig','Eine Anmeldung ist nicht nötig.'],
    ['offen','open','Gegenteil: geschlossen','Zwei Fragen sind noch offen.'],
    ['glatt','smooth, slippery','Gegenteil: rau','Vorsicht, die Straße ist glatt!'],
    ['ideal','ideal','','Für eine Familie ist die Wohnung ideal.'],
    ['übrig','left over, remaining','übrig bleiben','Vom Kuchen ist nichts mehr übrig.'],
    ['rasch','quick, swift','Gegenteil: langsam','Danke für die rasche Antwort.'],
    ['teuer','expensive','Gegenteil: billig, günstig','Zürich ist für Touristen sehr teuer.'],
    ['dicht','dense, tight','Gegenteil: undicht','Das Fenster ist nicht mehr dicht.'],
    ['fremd','foreign, unfamiliar','Gegenteil: vertraut','Am Anfang war mir hier alles fremd.'],
    ['weich','soft','Gegenteil: hart','Das Bett ist mir zu weich.'],
    ['genau','exact, precise','Gegenteil: ungenau','Kennst du die genaue Adresse?'],
    ['breit','wide, broad','Gegenteil: schmal','Der Schrank ist zu breit für den Flur.']
  ])
].map(x=>x.a==='die'&&!x.hint&&x.w.endsWith('e')?{...x,hint:'-e → die'}:x);

// Fixed order from Monday, 21 December 2026 (day 0): one line = one week, Monday to Sunday.
const plan=[
  ['2026-12-21',`
    Reise Folge Börse sauer Stadt Unfall bieten
    bauen Knopf Rente Fluss Hafen Rücken Gebühr
    rufen eilig Stand Stift Wunde folgen häufig
    Boden enorm Apfel Tasse lügen Verein Betrag
    stark Fahrt Rolle Lücke Hilfe Brücke Antrag
    Regel sagen Zweck Menge Zunge fallen kommen
    Anruf weich Magen Markt lesen Urlaub genial
    Sache Datei Datum ernst Laune Gepäck bitten
    Wiese knapp sehen Wolke Zeile Prämie Spital
    Abzug ahnen Kabel ideal Titel Steuer messen
    Salat Traum Nebel Gerät Glück Streit tragen
    genau Glace wagen Kanal Beleg Fieber stabil
    Sahne Lehre dicht Woche reden Irrtum Termin
    Tisch Punkt Ebene fremd Sorge Ansatz reisen
    Angst malen Schuh Ärger flach denken Wunsch
    Milch Grund raten Lampe Krise Ordner Risiko
    Gleis Übung stolz Dauer leben selten Lösung
    Summe Jacke Recht Platz Honig werden halten
    Stuhl irren Staat glatt Pause seriös Keller
    Thema Umzug Insel steil Feuer Umsatz Rezept
    Paket atmen mutig Laden Besen kennen Gemüse
    Decke Feier ruhig Küste Liste Bedarf laufen
    gehen Stück mögen Blick Phase Löffel Mangel
    Brief Mauer Nacht leise Stern sinken Husten
    legen Torte Klima aktiv Bauch Gewinn Koffer
    Stein Motor Vogel heben Suche gering helfen
    frech Karte Lunge Musik Gabel Körper warten
    übrig Katze hören Strom Kälte Stelle Gesetz
    Kunde rasch Abend Sturm Firma fahren Spalte
    haben Farbe Beruf Logik essen Grenze üblich
    Suppe Kunst sanft Küche Frage Rüebli ziehen
    Monat Modul offen Hitze lösen Treppe Zusage
    Umweg krank Birne Handy enden Erfolg hoffen
    Preis Aktie Ampel fähig Sonne nennen Gefühl
    Säule Blume holen Regal Natur Umfang gültig
    Kasse einig Fisch Hotel Konto Aufzug Anhang
    Gotte Blitz loben breit Mütze rennen Fehler
    Regen geben Kraft Kerze nötig werfen Umwelt
    Seite Kopie Miete Frist Blatt prüfen Dienst
    Sport Götti teuer Taste nähen streng Absage`]
].map(([from,list])=>({from,list:list.trim().split(/\s+/)}));
DG.woertle={words,plan};
})();
