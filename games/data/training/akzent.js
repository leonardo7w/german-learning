/* Practice for „Wortakzent und Melodie“. Exercise types and rules: see training.js. */
TRAINING('akzent',{levels:[[
  [1,'s','Wo ist das Wort laut? Sprich es zuerst.',{'vorn':['Arbeit','Nachbar','Urlaub','Antwort'],'nicht vorn':['Termin','Kollege','Projekt','Adresse']},'Deutsche Wörter sind meistens vorn laut. Fremde Wörter oft nicht: TerMIN, KolLEge, ProJEKT. Bei „Adresse“ ist die Mitte laut: A-DRES-se.'],
  [2,'w','Welche Silbe ist laut? ¦ be-kom-men',['kom','be','men'],'„Be-“ ist nie laut: beKOMmen.'],
  [3,'w','Welche Silbe ist laut? ¦ mit-neh-men',['mit','neh','men'],'Trennbar: Ich nehme es MIT. Also ist „mit“ laut: MITnehmen.'],
  [4,'w','Welches Wort ist hinten laut?',['Hotel','Wohnung','Fahrplan'],'Hotel ist ein fremdes Wort: HoTEL. Aber: WOHnung, FAHRplan.'],
  [5,'s','Ist die Vorsilbe laut oder leise?',{'laut':['abholen','ankommen','vorstellen','aufstehen'],'leise':['besuchen','erklären','entscheiden','verlieren']},'Trennbar → laut. Be-, er-, ent- und ver- sind nie laut.'],
  [6,'w','Die Stimme geht am Ende nach oben. ¦ Welcher Satz ist das wahrscheinlich?',['Hast du kurz Zeit?','Ich habe kurz Zeit.','Ich habe leider keine Zeit.'],'Bei einer Frage mit Ja oder Nein steigt die Stimme meistens.'],
  [7,'p','Welche Silbe ist laut?',[['De-zem-ber','ZEM'],['Di-rek-tor','REK'],['For-mu-lar','LAR'],['Un-ter-schrift','UN'],['Pro-blem','BLEM']],'Fremde Wörter sind oft in der Mitte oder hinten laut, „Unterschrift“ ist vorn laut.'],
  [8,'w','Zwei Wörter sind vorn laut, eins nicht. Welches?',['Familie','Fahrkarte','Feierabend'],'Ein fremdes Wort: FaMIlie. Aber: FAHRkarte, FEIerabend.']
],[
  [101,'l','Schreib nur die laute Silbe. ¦ stu-die-ren → ___','die','Verben auf -ieren: Das „ie“ ist laut. StuDIEren.'],
  [102,'l','Schreib nur die laute Silbe. ¦ Fei-er-abend → ___','fei','Zwei Teile, der erste ist laut: FEIerabend.'],
  [103,'l','Schreib nur die laute Silbe. ¦ er-zäh-len → ___','zäh','„Er-“ ist nie laut: erZÄHlen.'],
  [104,'l','die Diskussion → Verb ¦ Wir ___ schon seit einer Stunde.','diskutieren','Beide sind hinten laut: DiskusSION, diskuTIEren.'],
  [105,'l','das Telefon → Verb ¦ Kannst du bitte leiser ___?','telefonieren','Verben auf -ieren sind immer beim „ie“ laut: telefoNIEren.'],
  [106,'b','Du suchst den Schlüssel und fragst deine Mitbewohnerin. Die Stimme steigt am Ende.','Hast / du / den Schlüssel / mitgenommen?','Eine Frage mit Ja oder Nein: Die Stimme geht nach oben.'],
  [107,'f','Drei Fehler in den Notizen einer Kursteilnehmerin','Im Wort „Kollege“ ist [die erste>die zweite>KolLEge] Silbe laut. „Be-“ und „ver-“ sind immer [laut>leise>Sie sind untrennbar: beZAHlen, verSTEhen]. Bei „ankommen“ hört man die [letzte>erste>ANkommen: Die trennbare Vorsilbe ist laut] Silbe am besten. Und Wörter auf „-tät“ sind hinten laut.'],
  [108,'l','Schreib das lauteste Wort. ¦ „Fährst du morgen nach Chur?“ – „Nein, ich fahre heute nach Chur.“ → ___','heute','Neu ist nur der Tag. Das Neue ist laut.']
],[
  [201,'t','Rückmeldung zu einem Vortrag','Dein Vortrag war klar. Nur bei „Architektur“ war die falsche Silbe laut. Richtig ist {die letzte/die erste/die zweite|ArchitekTUR}. Bei „Datenbank“ ist es {die erste/die mittlere/die letzte|DAtenbank: Der erste Teil ist laut}. Am Ende von einer Aussage {fällt/steigt/wartet|Unten heißt: Ich bin fertig} die Stimme, das war sehr gut. Bei der Frage „Sind alle da?“ {steigt/fällt/fehlt|Frage mit Ja oder Nein} sie meistens. So wissen alle: Jetzt sind wir dran.'],
  [202,'w','„NORA hat den Kuchen gebacken.“ ¦ Welche Frage passt davor?',['Wer hat den Kuchen gebacken?','Was hat Nora gebacken?','Wann hat Nora gebacken?'],'Laut ist die Person, also hat jemand nach der Person gefragt.'],
  [203,'w','„Ich habe den BLAUEN Stift gesucht.“ ¦ Was ist wohl passiert?',['Jemand hat dir einen roten gegeben.','Du hast den Stift schon gefunden.','Jemand sucht auch einen Stift.'],'Laut ist die Farbe. Also war die Farbe falsch.'],
  [204,'s','Vorsicht bei -ik! Welche Silbe ist laut?',{'die letzte Silbe':['Musik','Politik','Fabrik','Natur'],'eine andere Silbe':['Technik','Informatik','Grammatik','Museum']},'MuSIK, PoliTIK, FaBRIK, NaTUR. Aber: TECHnik, InforMAtik, GramMAtik, MuSEum.'],
  [205,'p','Welche Silbe ist laut? Nicht alle folgen der einfachen Regel.',[['Mit-ar-bei-ter','MIT'],['zu-sam-men-ar-bei-ten','SAM'],['Ge-burts-da-tum','BURTS'],['chi-ne-sisch','NE'],['Ga-ran-tie','TIE']],'Der erste Teil behält seine laute Silbe: zuSAMmen, GeBURT. China, aber chiNEsisch.'],
  [206,'l','Schreib nur die laute Silbe. ¦ Bi-blio-thek → ___','thek','Fremdes Wort, die Endung -thek ist laut: BiblioTHEK.'],
  [207,'w','„Du gehst schon?“ ¦ Woran hört man, dass das eine Frage ist?',['an der Stimme am Ende','am Platz vom Verb','an einem Fragewort'],'Das Verb steht auf Platz zwei wie in einer Aussage. Nur die Stimme steigt.'],
  [208,'b','Jemand glaubt, die Sitzung ist am Montag. Korrigiere ihn freundlich. Das laute Wort steht am Ende.','Nein, / die Sitzung / ist / erst / am Dienstag.','Neu ist nur der Tag: am DIENStag.']
]]});
