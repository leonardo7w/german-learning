/* Practice for „ziemlich gut, äußerst wichtig, kaum etwas“. Exercise types and rules: see training.js. */
TRAINING('grad',{levels:[[
  [1,'p','Welche Stärke passt?',[['überhaupt nicht','null'],['kaum','fast gar nicht'],['einigermaßen','es geht so'],['ziemlich','mehr als normal'],['äußerst','mehr geht fast nicht']],'Von null bis Spitze.'],
  [2,'s','Wie stark ist das Wort?',{'schwach':['kaum','gar nicht','überhaupt nicht'],'mittel':['halbwegs','einigermaßen'],'stark':['äußerst','höchst','ausgesprochen']},'Drei Bereiche auf der Skala.'],
  [3,'w','Das Kino hat 200 Plätze, sechs sind besetzt. ¦ Heute ist ___ jemand im Kino.',['kaum','fast','ziemlich'],'Fast niemand → kaum jemand.'],
  [4,'w','Du bist gestolpert, aber nicht gefallen. ¦ Ich bin ___ hingefallen!',['fast','kaum','ziemlich'],'Es hat nicht viel gefehlt, aber es ist nicht passiert → fast.'],
  [5,'w','„Der Kellner war nicht gerade freundlich.“ ¦ Wie war der Kellner?',['ziemlich unfreundlich','immer freundlich','gerade beschäftigt'],'Nicht gerade sagt höflich das Gegenteil.'],
  [6,'w','Welche Wörter passen? ¦ Sie wohnen in einem ___ Haus.',['ziemlich alten','ziemlichen alten','alten ziemlich'],'Der Regler steht direkt vor dem Adjektiv und hat keine Endung.'],
  [7,'w','„Wie war das Konzert?“ – „Ganz gut.“ ¦ Wie klingt das?',['Es war in Ordnung.','Es war das beste seit Jahren.','Es war kaum auszuhalten.'],'Ganz gut ist weniger als gut: in Ordnung, aber nicht super.'],
  [8,'w','„Ist der Kurs für Anfänger?“ – „Er ist eher schwierig.“ ¦ Was erfährst du?',['Er ist mehr schwierig als leicht.','Er war früher einmal schwierig.','Er ist überhaupt nicht schwierig.'],'Eher + Adjektiv = mehr das eine als das andere.']
],[
  [101,'l','Das war ein ___ Tag. <small>(ziemlich anstrengend · der Tag · zwei Wörter)</small>','ziemlich anstrengender','Nur das Adjektiv bekommt die Endung: ein ziemlich anstrengender Tag.'],
  [102,'l','Wir haben eine ___ Lösung gefunden. <small>(äußerst einfach · die Lösung · zwei Wörter)</small>','äußerst einfache','„Äußerst“ bleibt starr: eine äußerst einfache Lösung.'],
  [103,'l','Seit dem Umzug sehe ich meine alten Nachbarn ___ noch. <small>(fast gar nicht · ein Wort)</small>','kaum','Fast gar nicht → kaum.'],
  [104,'l','Morgen? Da habe ich ___ keine Zeit. <small>(null! · ein Wort)</small>','überhaupt|gar|absolut|wirklich|echt','Das stärkste Nein vor „kein“: überhaupt keine oder gar keine Zeit.'],
  [105,'b','Beim Fest hat dich etwas überrascht.','Auf dem Fest / war / kaum / jemand / unter dreißig.','Kaum jemand = fast niemand.'],
  [106,'b','Du beschreibst deinen neuen Chef.','Er / ist / ein / ausgesprochen / ruhiger / Mensch.','Der Regler steht zwischen dem Artikel und dem Adjektiv.'],
  [107,'b','Jemand will heute noch einen Tisch für zwölf Personen.','Das / wird / heute Abend / leider / eher / schwierig.','Eher schwierig: ein freundliches Nein.',['Das / wird / leider / heute Abend / eher / schwierig.']],
  [108,'f','Drei Fehler auf einer Karte aus den Ferien','Liebe Oma, wir haben ein [ziemliches kleines>ziemlich kleines>Vor dem Adjektiv bekommt „ziemlich“ keine Endung.] Zimmer, aber die Aussicht ist wunderbar. Am Strand ist [kaum niemand>kaum jemand>In „kaum“ steckt das Nein schon drin.], weil die Schule wieder angefangen hat. Gestern hätten wir [kaum>fast>Es hat nicht viel gefehlt, aber ihr habt das Schiff noch bekommen.] das Schiff verpasst. Wir sind in der letzten Sekunde eingestiegen.']
],[
  [201,'t','Ein Abend im Theater','Das Stück war {ausgesprochen/kaum/überhaupt nicht|Alle haben gelacht, also war es stark} lustig, wir haben zwei Stunden gelacht. Der Saal war am Anfang leer, {kaum/fast/ziemlich|Vor „jemand“ und mit der Bedeutung „fast niemand“} jemand war pünktlich. Die Karten waren {nicht gerade/überhaupt/fast|Du sagst freundlich, dass sie teuer waren} billig, 95 Franken pro Person. Dafür saßen wir so weit vorn, dass ich die Schauspieler {fast/kaum/äußerst|Es fehlte nur eine Armlänge} berühren konnte.'],
  [202,'t','Nach drei Monaten im neuen Team','Lina arbeitet {äußerst/kaum/nicht besonders|Ein großes Lob} genau, ich finde fast nie einen Fehler. In Sitzungen ist sie {eher/überhaupt/fast|Mehr still als laut} still, aber ihre Fragen sind gut. Mit dem alten Programm kommt sie {einigermaßen/äußerst/überhaupt nicht|Mittel: Es geht, aber Hilfe braucht sie noch} zurecht, nur manchmal braucht sie Hilfe. Krank war sie in diesen drei Monaten {überhaupt nicht/kaum nicht/ziemlich nicht|Das stärkste Nein}.'],
  [203,'w','Vier Freunde bewerten dieselbe Pizza. ¦ Wem hat sie am wenigsten geschmeckt?',['Tim: „Nicht besonders gut.“','Eva: „Einigermaßen gut.“','Jan: „Gar nicht schlecht.“','Mia: „Recht gut.“'],'Nicht besonders gut liegt unter der Mitte. „Gar nicht schlecht“ ist ein Lob.'],
  [204,'w','Du schreibst einem Kunden. ¦ Welcher Satz passt zu einer formellen Mail?',['Ihre Rückmeldung war äußerst hilfreich.','Ihre Rückmeldung war total hilfreich.','Ihre Rückmeldung war echt voll hilfreich.'],'„Total“, „echt“ und „voll“ passen unter Freunden.'],
  [205,'w','„Die Prüfung war nicht ganz einfach“, sagt die Lehrerin. ¦ Was meint sie wohl?',['Sie war ziemlich schwer.','Sie war sehr einfach.','Sie war nicht ganz fertig.'],'Sie sagt weniger, als sie meint: nicht ganz einfach = ziemlich schwer.'],
  [206,'l','In dem Dorf gibt es nach zehn Uhr ___ noch einen Bus. <small>(fast keinen · ein Wort)</small>','kaum','Fast keinen Bus → kaum noch einen Bus.'],
  [207,'l','Sie arbeitet seit Mai in einer ___ Praxis. <small>(eher klein · die Praxis · zwei Wörter)</small>','eher kleinen','„Eher“ ändert sich nie, nur „klein“ bekommt die Endung.'],
  [208,'b','Wie findest du den neuen Vorschlag? Du bist begeistert.','Das / ist / eine / ganz / besonders / gute / Idee.','Zwei Regler hintereinander machen das Lob noch stärker.']
]]});
