/* Practice for lesson 12. Exercise types and rules: see training.js. */
TRAINING('weg',{levels:[[
  [1,'w','Was macht die Linie? ¦ Ich gehe ___.',['durch den Park','um den Park herum','am Park vorbei'],'Hinein und wieder hinaus → durch.','weg:durch'],
  [2,'w','Was macht die Linie? ¦ Ich gehe ___.',['um den Park herum','durch den Park','bis zum Park'],'Außen herum → um … herum.','weg:um'],
  [3,'w','Was macht die Linie? ¦ Ich gehe ___.',['am Park vorbei','durch den Park','bis zum Park'],'Daneben und dann weiter → an … vorbei.','weg:vorbei'],
  [4,'w','Was macht die Linie? ¦ Ich gehe ___.',['bis zum Park','um den Park herum','durch den Park'],'Dort ist Schluss → bis zu.','weg:bis'],
  [5,'w','Was macht die Linie? ¦ Ich gehe ___.',['über die Straße','die Straße entlang','bis zur Straße'],'Von einer Seite auf die andere → über.','weg:ueber'],
  [6,'w','Wo ist der Ball? ¦ Der Ball ist ___ der Kiste.',['auf','über','in'],'Er berührt die Kiste oben → auf.','lage:auf'],
  [7,'w','Wo ist der Ball? ¦ Der Ball schwebt ___ der Kiste.',['über','auf','neben'],'Dazwischen ist Luft → über.','lage:ueber'],
  [8,'w','Wo ist der Ball? ¦ Der Ball liegt ___ den Kisten.',['zwischen','neben','unter'],'In der Mitte von zwei Dingen → zwischen.','lage:zwischen'],
  [9,'w','Wo ist die Leiter? ¦ Die Leiter steht ___ der Mauer.',['an','auf','in'],'Sie berührt eine senkrechte Fläche → an.','lage:an'],
  [10,'s','Akkusativ oder Dativ?',{'+ Akkusativ':['durch','um … herum','über (Weg)'],'+ Dativ':['an … vorbei','bis zu','gegenüber']},'Durch den Park, um den Park herum, über den Platz. Am Park vorbei, bis zum Park, gegenüber dem Park.'],
  [11,'p','Was passt zusammen?',[['über','die Brücke'],['durch','den Tunnel'],['um','die Ecke'],['bis zum','Bahnhof'],['am Kiosk','vorbei']],'Diese fünf hörst du bei jeder Wegbeschreibung.']
],[
  [101,'l','Der Zug fährt zehn Minuten lang ___ einen Tunnel. <small>(ein Wort)</small>','durch','Hinein und wieder hinaus → durch.'],
  [102,'l','Bei Rot darf man nicht ___ die Straße gehen. <small>(auf die andere Seite · ein Wort)</small>','über','Auf die andere Seite → über.'],
  [103,'l','Wir joggen einmal ___ den See herum. <small>(ein Wort)</small>','um','um … herum.'],
  [104,'l','Fahren Sie geradeaus ___ zur Ampel und dann nach links. <small>(ein Wort)</small>','bis','Dort endet das erste Stück → bis zur Ampel.'],
  [105,'l','Du gehst ___ Bäckerei ___, nicht hinein. Das Büro ist zehn Meter weiter. <small>(die Bäckerei)</small>',['an der','vorbei'],'an + Dativ … vorbei.'],
  [106,'l','Das Hotel ist ___ dem Bahnhof, auf der anderen Straßenseite. <small>(ein Wort)</small>','gegenüber|vis-à-vis','Andere Straßenseite → gegenüber + Dativ.'],
  [107,'l','Wir spazieren den Fluss ___, das Wasser ist immer links von uns. <small>(ein Wort)</small>','entlang|lang|hinunter|hinauf|runter|rauf','Akkusativ + entlang: den Fluss entlang.'],
  [108,'l','Die Lampe hängt ___ Tisch. <small>(der Tisch · Luft dazwischen · zwei Wörter)</small>','über dem|überm','Ohne Kontakt, wo? → über + Dativ.'],
  [109,'w','Das Bild ist schön. ¦ Es hängt ___ Wand.',['an der','auf der','an die'],'Eine Wand ist senkrecht → an. Wo? → Dativ.'],
  [110,'b','Du erklärst den Weg.','Gehen Sie / zuerst / über die Brücke / und dann / nach rechts.','Über die Brücke, nach rechts: Richtungen ohne Artikel stehen mit „nach“.',['Gehen Sie / zuerst / nach rechts / und dann / über die Brücke.']],
  [111,'b','','Der Bus / fährt / direkt / an unserem Haus / vorbei.','an + Dativ … vorbei. „Vorbei“ steht am Ende.',['Der Bus / fährt / an unserem Haus / direkt / vorbei.']],
  [112,'s','über, durch oder um?',{'über':['die Brücke','den Zebrastreifen','die Grenze'],'durch':['den Tunnel','die Tür','das Fenster'],'um':['die Ecke','den Tisch herum']},'Offen von oben: über. Rundherum etwas: durch. Außen: um.']
],[
  [201,'t','Der Weg zur Praxis','Steigen Sie am Bahnhof aus und gehen Sie {über die/durch die/um die|Auf die andere Seite des Flusses → über} Brücke. Danach gehen Sie {am/an den/im|an + Dativ … vorbei} Kiosk vorbei und biegen {nach/in/zu|Richtung ohne Artikel → nach} links ab. Folgen Sie der Straße {bis zur/bis die/an die|Mit Artikel braucht „bis“ ein „zu“} Kirche. Die Praxis ist direkt {gegenüber/über/entlang|Auf der anderen Straßenseite}, im zweiten Stock.'],
  [202,'t','Beim Umzug','Der Schrank passt nicht {durch die/über die/um die|Rundherum ist etwas → durch} Tür! Also tragen wir ihn {um das/durch das/über das|Außen herum → um} Haus herum in den Garten. Das Bett kommt {zwischen/über/durch|In die Mitte von zwei Dingen} die Fenster. Und die Lampe hängen wir {über den/auf den/über dem|Wohin? Mit Luft dazwischen → über + Akkusativ} Tisch. Die Uhr hängt schon {an der/auf der/an die|Wo? Senkrecht → an der} Wand.'],
  [203,'f','Eine Wegbeschreibung mit drei Fehlern','Geh vom Bahnhof immer geradeaus [bis den Park>bis zum Park>mit Artikel: bis zu + Dativ]. Dann gehst du durch den Park und [an die Schule vorbei>an der Schule vorbei>an … vorbei steht mit Dativ]. Mein Haus ist das dritte auf der linken Seite. Ein Schild mit meinem Namen hängt [auf der Tür>an der Tür>eine Tür ist senkrecht → an]. Klingel kurz, und ich mache dir sofort auf.'],
  [204,'w','Auf der Karte: Das Café ist rechts, die Post direkt daneben, Wand an Wand. ¦ Das Café ist ___ der Post.',['neben','gegenüber','zwischen'],'Auf derselben Straßenseite, Haus an Haus → neben.'],
  [205,'w','Welche Präposition ist richtig? ¦ Der Zug fährt ohne Halt bis ___ Zürich.',['nach','zu','in'],'„Bis Zürich“ und „bis nach Zürich“ sind beide richtig. Vor Städtenamen steht nie „zu“.'],
  [206,'w','Im Park ist heute ein Konzert, und du hast kein Ticket. ¦ Du musst ___.',['außen herum gehen','mitten hindurch gehen','oben drüber gehen'],'Außen herum = nicht durch den Park.'],
  [207,'w','Der Hund liegt am Boden, und über ihm ist die Tischplatte. ¦ Der Hund liegt ___.',['unter dem Tisch','unter den Tisch','hinter dem Tisch'],'Wo? → unter + Dativ.'],
  [208,'l','Der neue Radweg führt an ___ Bahnlinie entlang. <small>(die Bahnlinie · ein Wort)</small>','der','an + Dativ … entlang.'],
  [209,'l','Unser Büro ist ___ Post. <small>(die Post · andere Straßenseite · zwei Wörter)</small>','gegenüber der|gegenüber von der|vis-à-vis der','gegenüber + Dativ.'],
  [210,'l','Der Ball ist ___ den Zaun geflogen und liegt jetzt beim Nachbarn. <small>(in hohem Bogen · ein Wort)</small>','über','Oben drüber auf die andere Seite → über.'],
  [211,'b','','Wenn du / um die Ecke / gehst, / siehst / du / schon / das Schild.','Zuerst der Nebensatz mit dem Verb am Ende, dann sofort das zweite Verb.',['Wenn du / um die Ecke / gehst, / siehst / du / das Schild / schon.']]
]]});
