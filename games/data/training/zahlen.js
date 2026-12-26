/* Practice for „Zahlen & Trends“. Exercise types and rules: see training.js. */
TRAINING('zahlen',{levels:[[
  [1,'p','Welche Worte passen zur Zahl?',[['26 %','gut ein Viertel'],['34 %','gut ein Drittel'],['49 %','knapp die Hälfte'],['65 %','knapp zwei Drittel'],['99 %','fast alle']],'knapp = ein bisschen weniger, gut = ein bisschen mehr.'],
  [2,'s','Mehr oder weniger als hundert?',{'etwas weniger':['knapp hundert','fast hundert','nicht ganz hundert'],'ungefähr':['rund hundert','etwa hundert','circa hundert'],'etwas mehr':['gut hundert','etwas über hundert']},'„Rund“, „etwa“ und „circa“ sagen nichts über die Richtung.'],
  [3,'w','Die Jacke hat 100 Franken gekostet. Der Preis sinkt um 20 Franken. ¦ Was kostet sie jetzt?',['80 Franken','20 Franken','120 Franken'],'um 20 = der Unterschied. 100 − 20 = 80. Der Preis sinkt auf 80 Franken.'],
  [4,'w','Der Film dauert anderthalb Stunden. ¦ Wie viele Minuten sind das?',['90 Minuten','30 Minuten','150 Minuten'],'anderthalb = eineinhalb = 1½.'],
  [5,'w','Letztes Jahr machten 15 Leute mit. Die Zahl hat sich verdoppelt. ¦ Wie viele sind es heute?',['30','17','45'],'sich verdoppeln = mal zwei. Mal drei heißt „sich verdreifachen“.'],
  [6,'w','Yoga ist alle zwei Wochen. ¦ Wie oft ist das in vier Wochen?',['zweimal','achtmal','viermal'],'alle zwei Wochen = jede zweite Woche.'],
  [7,'w','🇨🇭 Am Regal steht: Fr. 3.80. ¦ Was sagt man an der Kasse?',['drei Franken achtzig','achtunddreißig Franken','drei achtzig Franken'],'Zuerst die Franken, dann „Franken“, dann die Rappen. Kurz geht auch: drei achtzig.'],
  [8,'s','Unterschied oder Ergebnis?',{'der Unterschied':['um 5 Grad wärmer','um ein Drittel gesunken','um 200 Franken teurer'],'das Ergebnis':['auf 25 Grad gestiegen','auf null gesunken','auf 900 Franken erhöht']},'um = so groß ist der Unterschied. auf = dort steht die Zahl jetzt.']
],[
  [101,'l','Gestern 80 Mails, heute 40 ¦ Die Zahl der Mails hat sich ___.','halbiert','sich halbieren = nur noch halb so viele.'],
  [102,'l','liegen ¦ Die Temperatur im Serverraum ___ im Moment bei 21 Grad.','liegt','liegen bei + Zahl: der Wert im Moment.'],
  [103,'l','Vorher 5 Franken, jetzt 6 ¦ Der Kaffee ist ___ einen Franken teurer geworden.','um','Ein Franken ist der Unterschied → um.'],
  [104,'l','Diese Woche ja, nächste Woche nein ¦ Der Kurs findet jede ___ Woche statt.','zweite|2.','jede zweite Woche = alle zwei Wochen.'],
  [105,'l','49 von 50 Leuten ¦ ___ alle haben zugesagt. <small>(ein Wort)</small>','Fast|Beinahe|Nahezu','fast alle = nicht ganz alle.'],
  [106,'b','Eine Grafik in einem Satz','Die Zahl / der Gäste / ist / von 80 / auf 120 / gestiegen.','Zuerst der Start mit „von“, dann das Ergebnis mit „auf“.'],
  [107,'b','Ein Anteil: 35 Prozent','Gut / ein Drittel / der Mitarbeitenden / arbeitet / am Freitag zu Hause.','„Gut“ steht vor der Menge, die Gruppe steht im Genitiv dahinter.'],
  [108,'f','Ein kurzer Bericht mit drei Fehlern','Im März hatten wir 500 Bestellungen. Im April ist die Zahl [auf>um>Der Unterschied ist 10 Prozent, das Ergebnis sind 550] 10 Prozent gestiegen, also waren es 550. Die Zahl der Rücksendungen [hat halbiert>hat sich halbiert>sich halbieren braucht „sich“]. Diesen Bericht bekommt ihr ab jetzt alle [zweite>zwei>alle zwei Wochen oder: jede zweite Woche] Wochen.']
],[
  [201,'t','Aus einer Umfrage im Haus','Von 60 Haushalten haben 41 geantwortet, also {gut/knapp/fast|41 von 60 ist ein bisschen mehr als zwei Drittel (40)} zwei Drittel. Die Mehrheit {ist/hat/wird|dafür sein} für einen neuen Veloraum. Vor drei Jahren waren 30 Prozent dafür, heute sind es 60. Der Anteil hat sich also {verdoppelt/halbiert/verdreifacht|30 → 60 = mal zwei}. Die Kosten {liegen/stehen/sitzen|liegen bei + Zahl} bei rund 9’000 Franken. Die Miete würde dadurch {um/auf/bei|der Unterschied: 5 Franken mehr} fünf Franken pro Monat steigen.'],
  [202,'w','Im Frühling waren 40 Prozent für den Umbau, im Herbst sind es 44 Prozent. ¦ Welcher Satz ist genau richtig?',['Das sind vier Prozentpunkte mehr.','Das sind vier Prozent mehr.','Das sind zehn Prozentpunkte mehr.'],'Unterschied zwischen zwei Prozentzahlen = Prozentpunkte. Verglichen mit 40 sind es zehn Prozent mehr.'],
  [203,'w','Du machst einen zweiwöchigen Kurs. ¦ Was heißt das?',['Der Kurs dauert zwei Wochen.','Der Kurs ist alle zwei Wochen.','Der Kurs beginnt in zwei Wochen.'],'zweiwöchig = so lange. zweiwöchentlich = so oft.'],
  [204,'w','Jeder fünfte Gast kommt mit dem Velo. ¦ Wie viele sind das?',['20 Prozent','5 Prozent','50 Prozent'],'jeder Fünfte = einer von fünf = ein Fünftel.'],
  [205,'l','Januar: 4 Grad, Februar: 6 Grad ¦ Der Durchschnitt ist ___ 4 ___ 6 Grad gestiegen.',['von','auf'],'von = Start, auf = Ergebnis.'],
  [206,'b','Wie oft gibt es neue Zahlen?','Die neue Statistik / erscheint / jeden / zweiten / Monat / auf der Webseite.','jeden zweiten Monat = alle zwei Monate. Zeit steht meistens vor Ort.',['Die neue Statistik / erscheint / auf der Webseite / jeden / zweiten / Monat.']],
  [207,'s','Verglichen mit letztem Jahr',{'mehr':['doppelt so viele','um ein Drittel gestiegen','anderthalbmal so viele'],'gleich viele':['genauso viele','unverändert'],'weniger':['halb so viele','um zwei Drittel gesunken','nur noch jeder Zehnte']},'Achte auf die Wörter „gestiegen“, „gesunken“ und „nur noch“.'],
  [208,'f','Aus der Kantine: vier Fehler','Die Zahl der Menüs ist [um>auf>Das Ergebnis sind 900, vorher waren es 750] 900 pro Woche gestiegen, vorher waren es 750. Zwei [Dritte>Drittel>der Bruch heißt Drittel: zwei Drittel] der Gäste nehmen das Tagesmenü. Der Kaffee wird leider um 5 [Prozente>Prozent>nach einer Zahl steht Prozent ohne Endung] teurer. Und [alle zweite>jede zweite>jede zweite Woche oder: alle zwei Wochen] Woche kocht ab jetzt eine andere Abteilung mit.']
]]});
