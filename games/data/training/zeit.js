/* Practice for lesson 13. Exercise types and rules: see training.js. */
TRAINING('zeit',{levels:[[
  [1,'w','Wann war das? ¦ Ich habe ___ drei Jahren angefangen.',['vor','seit','in'],'Ein Punkt in der Vergangenheit → vor.','zeit:vor'],
  [2,'w','Seit wann? ¦ Ich wohne ___ drei Jahren hier.',['seit','vor','ab'],'Eine Strecke bis jetzt, sie läuft noch → seit.','zeit:seit'],
  [3,'w','Ab wann? ¦ ___ Montag arbeite ich in Basel.',['Ab','Seit','Bis'],'Es fängt erst an → ab.','zeit:ab'],
  [4,'w','Wann denn? ¦ ___ zwei Stunden bin ich da.',['In','Vor','Seit'],'Ein Punkt, der noch kommt → in.','zeit:in'],
  [5,'w','Wie lange noch? ¦ Ich bleibe ___ Freitag in Genf.',['bis','ab','seit'],'Eine Strecke mit Ende → bis.','zeit:bis'],
  [6,'w','Wann triffst du Selma? ¦ Ich treffe sie ___ Samstag.',['am','im','um'],'Tag → am.'],
  [7,'w','Wann fängt der Film an? ¦ Er fängt ___ acht an.',['um','am','im'],'Uhrzeit → um.'],
  [8,'s','um, am oder im?',{'um':['halb drei','Mitternacht','acht Uhr'],'am':['Abend','3. Mai','Wochenende'],'im':['Winter','Januar','Jahr 2020']},'Uhrzeit: um. Tag: am. Monat, Jahreszeit und Jahr: im.'],
  [9,'s','Punkt oder Strecke?',{'Punkt':['vor einem Jahr','in zehn Minuten','um acht'],'Strecke':['seit gestern','ab morgen','bis Freitag']},'Punkt: Wann? Strecke: Seit wann, ab wann, bis wann?'],
  [10,'p','Frage und Antwort',[['Seit wann?','seit letztem Jahr'],['Ab wann?','ab nächster Woche'],['Bis wann?','bis morgen Abend'],['Wie lange dauert es?','drei Stunden'],['Wie oft?','jeden Tag']],'Bei „wie lange?“ und „wie oft?“ steht oft gar keine Präposition.']
],[
  [101,'l','Wir haben uns ___ Mai kennengelernt. <small>(der Monat · Präposition)</small>','im','Monat → im.'],
  [102,'l','___ der Nacht hat es geschneit. <small>(ein Wort)</small>','In|Während','Die Nacht ist die Ausnahme: in der Nacht.'],
  [103,'l','Ich lerne ___ einem Jahr Deutsch und mache jeden Tag weiter. <small>(ein Wort)</small>','seit','Es läuft noch → seit.'],
  [104,'l','Der Kurs dauert ___ neun ___ zwölf Uhr.',['von','bis'],'Anfang und Ende → von … bis.'],
  [105,'l','Ich komme ___ sechs, vielleicht auch etwas später. <small>(ungefähr · ein Wort)</small>','gegen','Ungefähr → gegen.'],
  [106,'l','Heute ist der 4. Mai, und die Miete ist fällig. ¦ Bezahlen Sie bitte ___ 10. Mai. <small>(spätestens dann · zwei Wörter)</small>','bis zum|bis am|spätestens am|bis spätestens','Mit Artikel → bis zum.'],
  [107,'l','Heute ist Montag. ¦ Der neue Chef kommt ___ drei Tagen, also am Donnerstag. <small>(ein Wort)</small>','in','Von jetzt an gerechnet → in.'],
  [108,'l','___ dem Essen waschen wir uns die Hände. Erst dann setzen wir uns an den Tisch. <small>(ein Wort)</small>','Vor','Zuerst die Hände, dann das Essen → vor.'],
  [109,'w','Du kannst gerade nicht telefonieren. ¦ Ich bin noch ___ einer Sitzung.',['in','zu','um'],'Man ist „in einer Sitzung“, in der Schweiz oft auch „an einer Sitzung“.'],
  [110,'b','','Seit / dem Umzug / habe / ich / viel mehr Platz.','Seit + Dativ. Das Verb steht auf Position 2.'],
  [111,'b','','Wir / treffen / uns / jeden Mittwoch / um sieben.','Zuerst der Tag, dann die Uhrzeit. „Jeden Mittwoch“ steht ohne Präposition.'],
  [112,'s','mit Präposition oder ohne?',{'ohne':['nächste Woche','2020','jeden Tag','letzte Woche'],'mit „am“ oder „im“':['3. Mai','Sommer','Abend']},'Vor „nächste“, „letzte“, „jeden“ und vor Jahreszahlen steht meistens keine Präposition.']
],[
  [201,'t','Eine Mail vom Vermieter','Guten Tag, {ab/seit/um|Es fängt erst an → ab} nächstem Monat gilt der neue Vertrag. Bitte schicken Sie ihn {bis/ab/seit|Spätestens dann → bis} spätestens Freitag zurück. {Während/Bis/Um|Gleichzeitig → während} der Ferien ist unser Büro geschlossen. {Nach/Seit/Vor|Zuerst Ferien, dann das Büro → nach} den Ferien sind wir wieder {von/seit/ab|Mit „bis“ zusammen → von … bis} neun bis fünf erreichbar.'],
  [202,'t','Ein Lebenslauf','Ich bin {im Jahr 1990/in 1990/am 1990|Jahreszahl allein oder „im Jahr“} geboren. {Mit/In/An|Alter → mit} sechs Jahren kam ich in die Schule. {Nach/Seit/Bis|Zuerst das eine, dann das andere → nach} dem Studium habe ich zwei Jahre in Wien gelebt. {Vor/Seit/Ab|Ein Punkt, der vorbei ist → vor} fünf Jahren bin ich nach Zürich gezogen, und {seitdem/ab dann/bis dahin|Von damals bis jetzt → seitdem} arbeite ich hier.'],
  [203,'f','Drei Fehler in einer E-Mail','Ich arbeite [vor zwei Jahren>seit zwei Jahren>Es läuft noch → seit] in dieser Firma. [In 2021>2021>Vor der Jahreszahl steht keine Präposition] habe ich noch in Genf gewohnt. Morgen habe ich leider keine Zeit, aber [im Freitag>am Freitag>Tag → am] geht es gut. Passt Ihnen zehn Uhr?'],
  [204,'w','Der Techniker sagt: „Ich komme innerhalb einer Stunde.“ Was heißt das?',['Er ist spätestens in einer Stunde da.','Er kommt genau in einer Stunde.','Er bleibt eine Stunde.'],'„Innerhalb“ nennt nur das späteste Ende.'],
  [205,'w','Eine Geschichte von früher: ¦ Er stieg in den Zug. ___ zehn Minuten merkte er, dass es der falsche war.',['Nach','In','Seit'],'Von einem anderen Moment an gerechnet → nach.'],
  [206,'w','In einem Schweizer Brief steht: „zahlbar innert 30 Tagen“. ¦ Das heißt: ___',['innerhalb von 30 Tagen','erst nach 30 Tagen','seit 30 Tagen'],'„Innert“ ist das Schweizer Wort für „innerhalb von“.'],
  [207,'w','Wir fahren am Freitag weg und kommen am Montag zurück. ¦ Wir sind ___ Wochenende weg.',['übers','bis','seit dem'],'Über das ganze Wochenende → übers Wochenende.'],
  [208,'l','Er ist ___ 25 Jahren zum ersten Mal geflogen. <small>(in diesem Alter · ein Wort)</small>','mit','Alter → mit.'],
  [209,'l','___ der Sitzung hat mein Handy geklingelt. Peinlich! <small>(gleichzeitig · ein Wort)</small>','Während|In|Bei|An','Gleichzeitig → während + Genitiv.'],
  [210,'l','Er hat sich ___ zwei Wochen nicht gemeldet, und ich mache mir langsam Sorgen. <small>(ein Wort)</small>','seit','Es ist immer noch so → seit.'],
  [211,'b','','Bis / zum Ende / des Monats / müssen / wir / fertig / sein.','bis zu + Dativ. Danach kommt sofort das Verb.']
]]});
