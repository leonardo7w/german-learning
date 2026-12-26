/* Practice for lesson 44. Exercise types and rules: see training.js. */
TRAINING('wortbildung',{levels:[[
  [1,'w','Du willst einen Blechkuchen backen. Was ist das?',['ein Kuchen','ein Blech','ein Ofen'],'Hinten steht „Kuchen“. Das Blech sagt nur, worauf man ihn backt.'],
  [2,'w','der Kaffee + die Tasse ¦ Wo ist ___ Kaffeetasse?',['die','der','das'],'Der letzte Teil bestimmt den Artikel: die Tasse → die Kaffeetasse.'],
  [3,'w','Er hat mich falsch verstanden. ¦ Er hat mich ___.',['missverstanden','unverständlich','verständlich'],'miss- = falsch. Das Verb heißt „missverstehen“.'],
  [4,'w','die Sicherheit + die Kontrolle ¦ Am Flughafen warten wir lange an der ___.',['Sicherheitskontrolle','Sicherheitkontrolle','Sicherheitekontrolle'],'Nach -heit steht fast immer ein s.'],
  [5,'s','der, die oder das? (nur Singular)',{'der':['Drucker','Fahrer','Bäcker'],'die':['Krankheit','Rechnung','Freundschaft'],'das':['Häuschen','Mäuschen','Blümchen']},'-er: meistens der. -heit, -ung, -schaft: die. -chen: das.'],
  [6,'s','ohne oder viel?',{'ohne':['schlaflos','arbeitslos','fantasielos'],'viel':['erfolgreich','kinderreich','fischreich']},'-los = ohne, -reich = viel.'],
  [7,'p','Was heißt das?',[['essbar','Man kann es essen.'],['kostenlos','Man bezahlt nichts.'],['unklar','Man versteht es nicht genau.'],['uralt','Es ist sehr alt.'],['wasserreich','Es gibt dort viel Wasser.']],'Die kleinen Teile vorn und hinten haben fast immer dieselbe Bedeutung.'],
  [8,'p','Bau ein Nomen mit „die“. Welche Endung passt?',[['krank','-heit'],['heizen','-ung'],['der Freund','-schaft'],['höflich','-keit']],'die Krankheit, die Heizung, die Freundschaft, die Höflichkeit: alle „die“.']
],[
  [101,'l','Ein Regal für Schuhe ist ein ___. <small>(ein Wort)</small>','Schuhregal','Was ist es? Ein Regal. Das steht hinten.'],
  [102,'l','Kann man diese Pilze essen? ¦ Ja, sie sind ___. <small>(essen + Endung)</small>','essbar','Man kann es tun → -bar.'],
  [103,'l','Der Eintritt ins Museum ist heute kosten___. <small>(Man bezahlt nichts. · nur die Endung)</small>','los|frei','ohne Kosten → kostenlos.'],
  [104,'l','Die ___ ist kaputt. In der Wohnung sind nur zwölf Grad! <small>(heizen → Nomen)</small>','Heizung','heizen + -ung → die Heizung.'],
  [105,'l','Die Anleitung ist völlig ___. Niemand weiß, was zu tun ist. <small>(das Gegenteil von „klar“ · ein Wort)</small>','unklar','un- = nicht.'],
  [106,'s','Mit oder ohne s dazwischen?',{'mit s':['Wohnung + Suche','Gesundheit + Karte','Information + Abend'],'ohne s':['Haus + Nummer','Tisch + Lampe','Auto + Bahn']},'Nach -ung, -heit und -ion steht fast immer ein s: Wohnungssuche, Gesundheitskarte, Informationsabend.'],
  [107,'b','Der Drucker ist nicht reparierbar. Sag es ohne „-bar“.','Den Drucker / kann / man / nicht reparieren.','-bar = man kann es tun.'],
  [108,'f','Zwei Fehler auf einem Zettel','Liebe Nachbarn, jemand hat im Treppenhaus [ein Handtasche>eine Handtasche>hinten steht „die Tasche“] vergessen. Sie hängt jetzt neben dem Briefkasten. Und noch etwas: Am Freitag feiern wir unser [Nachbarschaftfest>Nachbarschaftsfest>nach -schaft mit s] im Hof.']
],[
  [201,'t','Eine Mitteilung im Treppenhaus','Am Montag wird die {Heizungsanlage/Heizunganlage/Heizenanlage|Nach -ung steht fast immer ein s} repariert. An diesem Tag ist die Waschküche leider nicht {benutzbar/benutzlos/benutzreich|Man kann sie nicht benutzen → -bar}. Bitte stellen Sie keine Fahrräder in den Flur, denn {die/der/das|Hinten steht „die Gefahr“} Unfallgefahr ist groß. {Das/Der/Die|Hinten steht „das Büro“} Verwaltungsbüro ist bis 17 Uhr offen. Vielen Dank für Ihr {Verständnis/Missverständnis/Unverständnis|Man dankt für etwas Positives, also ohne miss- und un-}!'],
  [202,'f','Drei Fehler in einer Hotelbewertung','Unser Zimmer war klein, aber sauber. [Der Frühstücksbuffet>Das Frühstücksbuffet>hinten steht „das Buffet“] war toll. Leider war der Schrank nicht [abschließlos>abschließbar>Man konnte ihn nicht abschließen → -bar]. Besonders gut hat uns die [Freundlichheit>Freundlichkeit>nach -lich steht -keit] der Leute gefallen.'],
  [203,'w','Auf deinem Tisch liegt „eine Unmenge Post“. Was heißt das?',['sehr viel Post','gar keine Post','unwichtige Post'],'Bei „Unmenge“ heißt Un- nicht „nicht“, sondern: viel mehr als normal.'],
  [204,'w','Im Mietvertrag steht: „Der Vertrag ist bis März unkündbar.“ Was heißt das?',['Bis März kann ihn niemand kündigen.','Bis März muss man ihn kündigen.','Im März ist er automatisch zu Ende.'],'un- (nicht) + kündigen + -bar (man kann es tun).'],
  [205,'w','Was macht ein Anrufbeantworter?',['Er nimmt Nachrichten auf, wenn du nicht da bist.','Er ruft für dich andere Leute an.','Er blockiert unbekannte Nummern.'],'-er ist hier ein Gerät: Es beantwortet Anrufe für dich.'],
  [206,'l','Der Vater meines Großvaters ist mein ___. <small>(ein Wort mit ur-)</small>','Urgroßvater|Uropa|Urgroßpapa','ur- geht in der Familie eine Generation weiter zurück.'],
  [207,'l','Das neue Produkt hat fast niemand gekauft. ¦ Es war ein ___. <small>(das Gegenteil von „Erfolg“ · mit miss-)</small>','Misserfolg','miss- + Erfolg → der Misserfolg, mit zwei s.'],
  [208,'b','Erkläre das Wort „Zahlungserinnerung“.','Das / ist / ein Brief, / der / an / eine Rechnung / erinnert.','Hinten steht „Erinnerung“. Woran? An eine Zahlung.']
]]});
