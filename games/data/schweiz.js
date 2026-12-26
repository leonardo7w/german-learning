(()=>{
// [id, Wort (mit Artikel, Schweizer Schreibung: ss statt ß), English, Entsprechung in Deutschland/Hinweis, Beispiel]
const S=ROWS('id','q','a','sub','ex');
DECK({
  id:'schweiz', kind:'meaning', tag:'Schweizer Hochdeutsch',
  late:'referenzzinssatz|varia|natel|goetti|gotte|estrich|cheminee|baumnuss|nuesslisalat|duzis|morgenessen',
  what:{quiz:'Wie heißt das in der Schweiz?',type:'Schreib das Schweizer Wort'},
  // Without English where Germany has its own word: das Fahrrad → das Velo.
  cue:{dir:'ch',label:'Deutschland → Schweiz',at:[0,1,2,3,4,5],
    of:it=>{ const m=/(?:^|· )D: ([^·]+)/.exec(it.sub||''); return m&&{p:m[1].trim(),a:it.q}; }},
  title:'Schweiz-Wortschatz 🇨🇭',
  subtitle:'Aus dem Fahrrad wird das Velo: das Hochdeutsch, das in Zürich auf Formularen, Schildern und in E-Mails steht.',
  browseNote:'Diese Wörter sind <b>Schweizer Standarddeutsch</b> (Helvetismen) — in Briefen und Prüfungen in der Schweiz völlig korrekt. '+
    'In Deutschland versteht man die meisten, sagt aber etwas anderes. Geschrieben wird hier mit <b>ss</b> statt ß.',
  footer:'<nav class="gamenav"><a href="index.html">← Alle Spiele</a>'+
    '<a href="../index.html">⌂ Hub</a><a href="gender.html">Der · Die · Das →</a></nav>'+
    '<footer>Quellen: <a href="https://de.wikipedia.org/wiki/Liste_von_Helvetismen">Liste von Helvetismen</a> · '+
    '<a href="https://www.ch.ch/de/">ch.ch</a> · '+
    '<a href="https://www.stadt-zuerich.ch/de/lebenslagen/neu-in-zuerich/erste-schritte.html">Stadt Zürich: erste Schritte</a>.</footer>',
  items:[
    ...S('Unterwegs',[
      ['velo','das Velo','bicycle','D: das Fahrrad','Ich fahre mit dem Velo zur Arbeit.'],
      ['toeff','der Töff','motorbike','D: das Motorrad · umgangssprachlich','Im Sommer fährt er Töff.'],
      ['tram','das Tram','tram','D: die Straßenbahn','Das Tram Nummer 4 fährt zum Bellevue.'],
      ['billett','das Billett','ticket','D: die Fahrkarte, das Ticket','Haben Sie ein gültiges Billett?'],
      ['perron','der Perron','(station) platform','D: der Bahnsteig','Wir treffen uns auf dem Perron.'],
      ['car','der Car','coach (bus)','D: der Reisebus','Wir reisen mit dem Car nach Italien.'],
      ['halbtax','das Halbtax','half-fare card','Kurzform für Halbtaxabonnement','Mit dem Halbtax zahle ich nur die Hälfte.'],
      ['ga','das GA','nationwide public transport pass','das Generalabonnement','Mit dem GA fahre ich in der ganzen Schweiz.'],
      ['trottoir','das Trottoir','pavement, sidewalk','D: der Bürgersteig, der Gehweg','Velos dürfen nicht auf dem Trottoir fahren.'],
      ['fuehrerausweis','der Führerausweis','driving licence','D: der Führerschein','Ich muss meinen Führerausweis umtauschen.'],
      ['vortritt','der Vortritt','right of way','D: die Vorfahrt','Das Tram hat fast immer Vortritt.'],
      ['parkieren','parkieren','to park','D: parken','Hier darf man nur eine Stunde parkieren.'],
      ['busse','die Busse','fine (penalty)','D: das Bußgeld','Ich habe eine Busse bekommen.'],
      ['pneu','der Pneu','tyre','D: der Reifen','Im November wechsle ich die Pneus.']
    ]),
    ...S('Essen & Einkaufen',[
      ['poulet','das Poulet','chicken (meat)','D: das Hähnchen','Heute gibt es Poulet mit Reis.'],
      ['glace','die Glace','ice cream','D: das Eis','Möchtest du eine Glace?'],
      ['rueebli','das Rüebli','carrot','D: die Karotte, die Möhre','Ein Kilo Rüebli, bitte.'],
      ['weggli','das Weggli','bread roll','D: das Brötchen','Zum Frühstück esse ich ein Weggli.'],
      ['gipfeli','das Gipfeli','croissant','D: das Croissant, das Hörnchen','Ich bringe Gipfeli für alle mit.'],
      ['nuesslisalat','der Nüsslisalat','lamb’s lettuce','D: der Feldsalat','Im Winter esse ich gern Nüsslisalat.'],
      ['peperoni','die Peperoni','bell pepper','D: die Paprika · in D ist Peperoni scharf!','Die roten Peperoni sind süss.'],
      ['rahm','der Rahm','cream','D: die Sahne','Nehmen Sie Rahm in den Kaffee?'],
      ['baumnuss','die Baumnuss','walnut','D: die Walnuss','Der Kuchen enthält Baumnüsse.'],
      ['znueni','das Znüni','mid-morning snack','Pause gegen neun Uhr · auch: der Znüni','Um halb zehn machen wir Znüni.'],
      ['nachtessen','das Nachtessen','dinner, evening meal','D: das Abendessen','Wir laden euch zum Nachtessen ein.'],
      ['apero','der Apéro','drinks reception','D: der Umtrunk','Nach der Sitzung gibt es einen Apéro.'],
      ['aktion','die Aktion','special offer','D: das Sonderangebot','Der Käse ist diese Woche in Aktion.'],
      ['grillieren','grillieren','to barbecue','D: grillen','Am Samstag grillieren wir am See.'],
      ['morgenessen','das Morgenessen','breakfast','D: das Frühstück · gesprochen: Zmorge · geschrieben oft auch: Frühstück','Das Morgenessen gibt es ab sieben Uhr.'],
      ['zvieri','das Zvieri','afternoon snack','Pause gegen vier Uhr · auch: der Zvieri','Zum Zvieri essen die Kinder einen Apfel.'],
      ['reservation','die Reservation','reservation, booking','D: die Reservierung','Haben Sie eine Reservation?']
    ]),
    ...S('Wohnen',[
      ['zuegeln','zügeln','to move house','D: umziehen','Wir zügeln Ende März.'],
      ['mietzins','der Mietzins','rent (amount)','D: die Miete','Der Mietzins ist am Monatsanfang fällig.'],
      ['hauswart','der Hauswart','caretaker, janitor','D: der Hausmeister','Der Hauswart hat den Schlüssel.'],
      ['waschkueche','die Waschküche','laundry room','gemeinsam genutzt, oft mit Waschplan','Heute bin ich in der Waschküche dran.'],
      ['estrich','der Estrich','attic','D: der Dachboden · in D ist Estrich ein Bodenbelag','Die Koffer sind im Estrich.'],
      ['lavabo','das Lavabo','washbasin','D: das Waschbecken','Das Lavabo ist verstopft.'],
      ['cheminee','das Cheminée','fireplace','D: der Kamin','Im Wohnzimmer hat es ein Cheminée.'],
      ['parterre','das Parterre','ground floor','D: das Erdgeschoss','Wir wohnen im Parterre.'],
      ['liegenschaft','die Liegenschaft','property, building','D: die Immobilie','Wer verwaltet diese Liegenschaft?'],
      ['kehricht','der Kehricht','household rubbish','D: der Müll','Der Kehricht wird am Dienstag abgeholt.'],
      ['zueri-sack','der Züri-Sack','official fee-paid rubbish bag','nur in der Stadt Zürich','Abfall muss in den Züri-Sack.'],
      ['nebenkosten','die Nebenkosten','service charges, utilities','nur Plural','Sind die Nebenkosten inbegriffen?'],
      ['kuendigungsfrist','die Kündigungsfrist','notice period','bei Wohnungen meist drei Monate','Wie lang ist die Kündigungsfrist?'],
      ['nachmieter','der Nachmieter','next tenant','','Ich suche einen Nachmieter für meine Wohnung.'],
      ['wohnungsabgabe','die Wohnungsabgabe','handover of the flat (when moving out)','D: die Wohnungsübergabe','Vor der Wohnungsabgabe muss man putzen.'],
      ['duvet','das Duvet','duvet','D: die Bettdecke','Im Winter brauche ich ein warmes Duvet.'],
      ['quartier','das Quartier','neighbourhood, district','D: das Stadtviertel, das Viertel','In unserem Quartier gibt es zwei Bäckereien.'],
      ['referenzzinssatz','der Referenzzinssatz','reference interest rate (for rents)','sinkt er, darf man eine tiefere Miete verlangen','Der Referenzzinssatz ist gesunken.']
    ]),
    ...S('Behörden',[
      ['gemeinde','die Gemeinde','municipality','','Melden Sie sich bei Ihrer Gemeinde an.'],
      ['personenmeldeamt','das Personenmeldeamt','residents’ registration office','in Zürich · D: das Einwohnermeldeamt','Nach dem Umzug muss man zum Personenmeldeamt.'],
      ['aufenthaltsbewilligung','die Aufenthaltsbewilligung','residence permit (B)','D: die Aufenthaltserlaubnis','Meine Aufenthaltsbewilligung läuft im Juni ab.'],
      ['niederlassungsbewilligung','die Niederlassungsbewilligung','settlement permit (C)','unbefristet','Mit der Niederlassungsbewilligung ist vieles einfacher.'],
      ['einbuergerung','die Einbürgerung','naturalisation','','Für die Einbürgerung braucht man Sprachkenntnisse.'],
      ['betreibung','die Betreibung','debt collection (official procedure)','nicht „betreiben“ = to operate','Er hat eine Betreibung bekommen.'],
      ['betreibungsauszug','der Betreibungsauszug','debt register extract','braucht man oft für eine neue Wohnung','Der Vermieter verlangt einen Betreibungsauszug.'],
      ['abstimmung','die Abstimmung','popular vote, referendum','','Am Sonntag ist eine Abstimmung.'],
      ['bundesrat','der Bundesrat','Federal Council','die Schweizer Regierung · in D eine andere Institution!','Der Bundesrat hat sieben Mitglieder.'],
      ['spital','das Spital','hospital','D: das Krankenhaus','Sie arbeitet im Spital.'],
      ['matura','die Matura','school-leaving exam','D: das Abitur','Nach der Matura hat sie Informatik studiert.'],
      ['zivilstand','der Zivilstand','marital status','D: der Familienstand','Unter „Zivilstand“ schreibt man zum Beispiel „ledig“.'],
      ['einsprache','die Einsprache','objection, appeal','D: der Einspruch','Gegen die Busse kann man Einsprache erheben.'],
      ['identitaetskarte','die Identitätskarte','ID card','D: der Personalausweis · kurz: die ID','Für Reisen in Europa reicht die Identitätskarte.'],
      ['primarschule','die Primarschule','primary school','D: die Grundschule','Unsere Tochter geht in die Primarschule.'],
      ['beilage','die Beilage','enclosure (in a letter)','D: die Anlage · in D ist die Beilage meist etwas zum Essen','Beilage: Kopie des Vertrags'],
      ['a-post','die A-Post','priority mail','ist am nächsten Werktag da · B-Post ist langsamer','Schick den Brief per A-Post, dann ist er morgen da.']
    ]),
    ...S('Geld & Versicherung',[
      ['krankenkasse','die Krankenkasse','health insurer','','Welche Krankenkasse hast du?'],
      ['grundversicherung','die Grundversicherung','compulsory basic health insurance','für alle obligatorisch','Die Grundversicherung bezahlt den Arztbesuch.'],
      ['franchise','die Franchise','annual deductible','so viel zahlt man pro Jahr zuerst selbst','Ich habe die höchste Franchise gewählt.'],
      ['selbstbehalt','der Selbstbehalt','co-payment','nach der Franchise: 10 % der Kosten','Der Selbstbehalt ist pro Jahr begrenzt.'],
      ['haftpflicht','die Haftpflichtversicherung','liability insurance','','Viele Vermieter verlangen eine Haftpflichtversicherung.'],
      ['quellensteuer','die Quellensteuer','tax deducted at source','wird direkt vom Lohn abgezogen','Mit Ausweis B zahlt man oft Quellensteuer.'],
      ['ahv','die AHV','state pension scheme','Alters- und Hinterlassenenversicherung','Jeden Monat zahle ich in die AHV ein.'],
      ['pensionskasse','die Pensionskasse','occupational pension fund','die 2. Säule','Beim Stellenwechsel wechselt auch die Pensionskasse.'],
      ['saeule-3a','die Säule 3a','private pension plan (tax-deductible)','die private Vorsorge','Zahlst du in die Säule 3a ein?'],
      ['lohnausweis','der Lohnausweis','annual salary statement','D: die Lohnsteuerbescheinigung','Für die Steuererklärung brauchst du den Lohnausweis.'],
      ['qr-rechnung','die QR-Rechnung','bill with a QR payment slip','','Die QR-Rechnung kann man mit dem Handy bezahlen.']
    ]),
    ...S('Arbeit & Büro',[
      ['lohn','der Lohn','salary, wage','D: das Gehalt','Der Lohn kommt am 25.'],
      ['dreizehnter','der 13. Monatslohn','13th-month salary','meist im Dezember ausgezahlt','Bekommst du einen 13. Monatslohn?'],
      ['pensum','das Pensum','workload, employment percentage','','Ich arbeite in einem Pensum von 80 Prozent.'],
      ['probezeit','die Probezeit','probationary period','','Die Probezeit dauert drei Monate.'],
      ['arbeitszeugnis','das Arbeitszeugnis','employer’s reference','','Beim Austritt bekommt man ein Arbeitszeugnis.'],
      ['traktandum','das Traktandum','agenda item','D: der Tagesordnungspunkt','Kommen wir zum nächsten Traktandum.'],
      ['traktandenliste','die Traktandenliste','agenda','D: die Tagesordnung','Die Traktandenliste kommt per E-Mail.'],
      ['offerte','die Offerte','quote, offer','D: das Angebot','Bitte senden Sie uns eine Offerte.'],
      ['entscheid','der Entscheid','decision','D: die Entscheidung','Der Entscheid fällt nächste Woche.'],
      ['unterbruch','der Unterbruch','interruption, outage','D: die Unterbrechung','Es gab einen kurzen Unterbruch im Netz.'],
      ['ferien','die Ferien','holiday, vacation','D: der Urlaub · nur Plural','Ich bin nächste Woche in den Ferien.'],
      ['couvert','das Couvert','envelope','D: der Briefumschlag','Legen Sie das Formular in das Couvert.'],
      ['innert','innert','within (a period of time)','D: innerhalb von · + Dat oder Gen','Bitte zahlen Sie innert 30 Tagen.'],
      ['allfaellig','allfällig','possible, any (that may arise)','D: etwaig, eventuell','Allfällige Fragen beantworten wir gern.'],
      ['speditiv','speditiv','swift, efficient','D: zügig','Danke für die speditive Antwort.'],
      ['pendenz','die Pendenz','pending item, open task','D: die unerledigte Aufgabe','Vor den Ferien erledige ich noch alle Pendenzen.'],
      ['absenz','die Absenz','absence','D: die Abwesenheit','Melden Sie Ihre Absenz bitte vor acht Uhr.'],
      ['pressieren','pressieren','to be urgent','D: eilig sein, eilen','Es pressiert nicht, morgen reicht auch.'],
      ['bis-anhin','bis anhin','so far, until now','D: bisher','Bis anhin hat das gut funktioniert.'],
      ['vorgaengig','vorgängig','beforehand, in advance','D: vorher, im Voraus','Bitte melden Sie sich vorgängig an.'],
      ['detailhandel','der Detailhandel','retail trade','D: der Einzelhandel','Sie macht eine Lehre im Detailhandel.'],
      ['varia','die Varia','any other business','D: Verschiedenes · nur Plural','Das besprechen wir unter Varia.'],
      ['combox','die Combox','voicemail','D: die Mailbox · eigentlich ein Produktname von Swisscom','Sprechen Sie mir bitte auf die Combox.']
    ]),
    ...S('Menschen & Alltag',[
      ['gruezi','Grüezi','hello (formal)','D: Guten Tag','Grüezi, was darf es sein?'],
      ['coiffeur','der Coiffeur','hairdresser','D: der Friseur','Ich habe einen Termin beim Coiffeur.'],
      ['poestler','der Pöstler','postman','D: der Briefträger','Der Pöstler kommt gegen zehn.'],
      ['goetti','der Götti','godfather','D: der Pate','Mein Bruder ist der Götti unserer Tochter.'],
      ['gotte','die Gotte','godmother','D: die Patin','Die Gotte schenkt dem Kind ein Velo.'],
      ['natel','das Natel','mobile phone (dated)','heute meist: das Handy','Meine Nachbarin sagt immer noch „Natel“.'],
      ['es-hat','es hat','there is, there are','D: es gibt','Hat es noch freie Plätze?'],
      ['lehrperson','die Lehrperson','teacher (gender-neutral)','D: die Lehrkraft','Unsere neue Lehrperson heisst Marco Steiner.'],
      ['duzis','Duzis machen','to start using “du”','D: jemandem das Du anbieten','Wollen wir Duzis machen? Ich bin Monika.'],
      ['erst-noch','erst noch','on top of that, to boot','D: noch dazu, obendrein','Der Kaffee ist gut und erst noch gratis.'],
      ['badi','die Badi','open-air swimming pool','D: das Freibad','Im Sommer gehen wir nach der Arbeit in die Badi.']
    ])
  ]
});
})();
