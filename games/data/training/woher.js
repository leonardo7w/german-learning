/* Practice for lesson 10. Exercise types and rules: see training.js. */
TRAINING('woher',{explore:['Orte-Atlas: 30 Orte mit wohin, wo und woher',el=>DG.orte(el)],levels:[[
  [1,'w','Lea war im Büro. ¦ Sie kommt gerade ___.',['aus dem Büro','im Büro','ins Büro'],'im Büro → aus dem Büro.'],
  [2,'w','Tom war beim Friseur. ¦ Er kommt gerade ___.',['vom Friseur','aus dem Friseur','zum Friseur'],'beim Friseur → vom Friseur. Aus einer Person kann man nicht kommen.'],
  [3,'w','Mia war auf dem Markt. ¦ Sie kommt gerade ___.',['vom Markt','aus dem Markt','auf den Markt'],'auf dem Markt → vom Markt.'],
  [4,'w','Wir waren am See. ¦ Wir kommen gerade ___.',['vom See','aus dem See','an den See'],'am See → vom See. „Aus dem See“ kommst du nach dem Schwimmen.'],
  [5,'w','Wo bist du aufgewachsen? ¦ Ich komme ___ Portugal.',['aus','von','nach'],'Heimat: in Portugal → aus Portugal.'],
  [6,'w','Woher ist dieser Käse? ¦ Er ist ___.',['aus der Schweiz','von der Schweiz','in die Schweiz'],'in der Schweiz → aus der Schweiz.'],
  [7,'w','Der Teller fällt … Er stand auf dem Tisch. ¦ Er fällt ___.',['vom Tisch','aus dem Tisch','auf dem Tisch'],'auf dem Tisch → vom Tisch.'],
  [8,'s','Du warst drinnen, darauf oder bei jemandem. ¦ Du kommst … aus oder von?',{'aus':['dem Kino','der Küche','dem Keller','dem Badezimmer'],'von':['der Ärztin','meiner Oma','dem Balkon','einer Party']},'Du warst im Kino → aus. Du warst bei der Ärztin oder auf dem Balkon → von.'],
  [9,'p','Wo warst du, und woher kommst du?',[['im Bett','aus dem Bett'],['auf dem Bett','vom Bett'],['bei Selma','von Selma'],['in Selmas Wohnung','aus Selmas Wohnung'],['zu Hause','von zu Hause']],'in → aus. Auf, an, bei → von.'],
  [10,'s','Welche Frage passt?',{'Wohin?':['ins Bad','zur Oma','auf den Turm'],'Wo?':['im Bad','bei der Oma','auf dem Turm'],'Woher?':['aus dem Bad','von der Oma','vom Turm']},'Drei Fragen, drei Formen.']
],[
  [101,'l','Sie nimmt die Butter ___ Kühlschrank. <small>(der Kühlschrank · zwei Wörter)</small>','aus dem','im Kühlschrank → aus dem Kühlschrank.'],
  [102,'l','Das Kind ist ___ Baum gefallen. Zum Glück ist nichts passiert. <small>(der Baum · ein Wort)</small>','vom|von dem','auf dem Baum → vom Baum.'],
  [103,'l','Wir steigen am Bahnhof ___ Bus. <small>(der Bus · hinaus · zwei Wörter)</small>','aus dem','im Bus → aus dem Bus.'],
  [104,'l','Nimm bitte die Füße ___ Tisch! <small>(der Tisch · ein Wort)</small>','vom|von dem','auf dem Tisch → vom Tisch.'],
  [105,'l','Der Zug fährt ___ Bern ___ Genf. <small>(Start und Ziel)</small>',['von|ab','nach|bis'],'Eine Strecke: von … nach …'],
  [106,'l','Heute arbeite ich ___ Hause aus. <small>(zwei Wörter)</small>','von zu','zu Hause → von zu Hause aus.'],
  [107,'l','Der Kuchen ist ___ meiner Nachbarin, sie hat ihn heute Morgen gebacken. <small>(ein Wort)</small>','von','Eine Person hat ihn gemacht → von.'],
  [108,'l','Der Tisch ist ganz ___ Holz. <small>(ein Wort)</small>','aus','Das Material → aus.'],
  [109,'w','Der Brief steckt noch im Kuvert. ¦ Du nimmst ihn ___.',['aus dem Kuvert','vom Kuvert','von Kuvert'],'im Kuvert → aus dem Kuvert.'],
  [110,'b','','Sie / kommt / heute / später / von der Arbeit.','Die Arbeit ist hier eine Tätigkeit: bei der Arbeit → von der Arbeit.'],
  [111,'b','','Hol / bitte / die Stühle / aus dem Keller!','im Keller → aus dem Keller.',['Hol / die Stühle / bitte / aus dem Keller!','Hol / bitte / aus dem Keller / die Stühle!']],
  [112,'s','aus oder von?',{'aus':['ein Ring … Gold','Musik … den Neunzigern','ein Wort … dem Englischen'],'von':['ein Brief … der Bank','ein Buch … Max Frisch','ein Foto … meinem Hund']},'Material, Zeit und Sprache: aus. Absender, Autor und Motiv: von.']
],[
  [201,'t','Der Tag rückwärts','Um sechs bin ich {von der/aus der/zu der|bei der Arbeit → von der Arbeit} Arbeit gekommen. Davor war ich kurz beim Zahnarzt. Als ich {vom/aus dem/beim|beim Zahnarzt → vom Zahnarzt} Zahnarzt kam, stieg gerade meine Schwester {aus dem/vom/von dem|im Tram → aus dem Tram} Tram. Sie hatte Blumen {vom/aus dem/im|auf dem Markt → vom Markt} Markt dabei und einen Käse {aus der/von der/in der|in der Schweiz → aus der Schweiz} Schweiz.'],
  [202,'t','Ein Paket','Heute kam ein Paket {von/aus/bei|Die Person ist der Absender → von} meiner Tante. Sie kommt {aus/von/nach|Heimat → aus} Lissabon, wohnt aber in Bern. Ich nehme alles {aus dem/vom/in den|im Karton → aus dem Karton} Karton: eine Schale {aus/von/mit|Material → aus} Glas und eine Karte. Auf der Karte steht: „Viele Grüße {vom/aus dem/am|am Meer → vom Meer} Meer!“'],
  [203,'f','Eine Nachricht von Nina','Ich komme gerade [aus dem Arzt>vom Arzt>beim Arzt → vom Arzt]. Er sagt, alles ist gut. Gestern bin ich ja [aus dem Fahrrad>vom Fahrrad>auf dem Fahrrad → vom Fahrrad] gefallen. Jetzt hole ich noch die Kinder ab, und dann holen wir ein Eis [von der Kühltruhe>aus der Kühltruhe>in der Kühltruhe → aus der Kühltruhe].'],
  [204,'w','Du stehst am Fenster und schaust auf die Straße. ¦ ___ sehe ich die Haltestelle.',['Von hier aus','Aus hier','Von hier an'],'Der Standpunkt → von … aus. „Von hier an“ heißt: ab dieser Stelle.'],
  [205,'w','Die Katze saß oben auf dem Schrank. ¦ Sie ist ___ gesprungen.',['vom Schrank','aus dem Schrank','in den Schrank'],'auf dem Schrank → vom Schrank.'],
  [206,'w','Was heißt „Ich komme von der Schule“?',['Ich war gerade in der Schule oder dort in der Nähe.','Ich bin in dieser Schule aufgewachsen.','Ich gehe gleich zur Schule.'],'„Von“ nennt den Startpunkt. „Aus der Schule“ sagt genauer, dass du drinnen warst.'],
  [207,'l','Woher weißt du das? ¦ Ich weiß es ___ Zeitung. <small>(die Zeitung · zwei Wörter)</small>','aus der','in der Zeitung → aus der Zeitung.'],
  [208,'l','Er schaut den ganzen Tag ___ Fenster. <small>(das Fenster · hinaus · zwei Wörter)</small>','aus dem|durch das','Ein fester Ausdruck: aus dem Fenster schauen.'],
  [209,'l','Vor Schreck ist mir das Handy ___ Hand gefallen. <small>(die Hand · zwei Wörter)</small>','aus der','in der Hand → aus der Hand.'],
  [210,'l','Das Bild ist weg! Jemand hat es ___ Wand genommen. <small>(die Wand · zwei Wörter)</small>','von der','an der Wand → von der Wand.'],
  [211,'b','','Vom Balkon / aus / sieht / man / die Berge.','Der Standpunkt: von … aus. Danach kommt sofort das Verb.']
]]});
