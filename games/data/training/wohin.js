/* Practice for lesson 06. Exercise types and rules: see training.js. */
TRAINING('wohin',{explore:['Orte-Atlas: 30 Orte mit wohin, wo und woher',el=>DG.orte(el)],levels:[[
  [1,'w','Wohin gehst du? ¦ Ich gehe ___.',['ins Büro','im Büro','aus dem Büro'],'Wohin? Ein Raum → in + Akkusativ: ins Büro.'],
  [2,'w','Wo bist du gerade? ¦ Ich bin ___.',['beim Arzt','zum Arzt','vom Arzt'],'Wo? Eine Person → bei + Dativ. „Zum Arzt“ ist nur der Weg.'],
  [3,'w','Wohin fahrt ihr im Sommer? ¦ Wir fahren ___.',['nach Italien','in Italien','zu Italien'],'Ein Land ohne Artikel → nach.'],
  [4,'w','Wo macht ihr Ferien? ¦ Wir sind ___.',['am Meer','ans Meer','zum Meer'],'Wo? Wasser ist ein Rand → am Meer.'],
  [5,'w','Wohin geht Lea? ¦ Sie geht ___.',['nach Hause','zu Hause','bei Hause'],'„Gehen“ hat ein Ziel → nach Hause.'],
  [6,'w','Wohin fliegt Reto? ¦ Er fliegt ___.',['in die USA','nach USA','in den USA'],'Ein Land mit Artikel → in + Akkusativ. „In den USA“ ist die Antwort auf „wo?“.'],
  [7,'w','Wo sitzt die Katze? ¦ Sie sitzt ___.',['auf dem Balkon','auf den Balkon','nach dem Balkon'],'Wo? Eine offene Fläche → auf + Dativ.'],
  [8,'w','Der Bus kommt erst in zehn Minuten, und es regnet. ¦ Wir warten ___.',['im Bahnhof','in den Bahnhof','zum Bahnhof'],'„Warten“ hat kein Ziel. Wo? → im Bahnhof.'],
  [9,'s','Was für ein Ort ist das?',{'Raum → in':['das Kino','die Küche','der Keller'],'Person → zu':['die Ärztin','mein Bruder','Selma'],'Fläche, oben → auf':['der Balkon','der Berg','der Spielplatz']},'Zuerst der Ort, dann die Präposition: ins Kino, zur Ärztin, auf den Balkon.'],
  [10,'s','Wir fahren … Welche Präposition passt?',{'nach':['Österreich','Genf','Spanien','Europa'],'in die':['Schweiz','Türkei','USA','Niederlande']},'Diese vier Länder haben immer einen Artikel: die Schweiz, die Türkei, die USA, die Niederlande.'],
  [11,'p','Wohin? Was gehört zusammen?',[['die Schweiz','in die …'],['Bern','nach …'],['Selma','zu …'],['das Meer','ans …'],['der Berg','auf den …']],'In die Schweiz, nach Bern, zu Selma, ans Meer, auf den Berg.']
],[
  [101,'l','Heute Abend gehen wir ___ Kino. <small>(das Kino · ein Wort)</small>','ins|zum','Wir wollen hinein → ins Kino. „Zum Kino“ geht auch, wenn du nur das Ziel meinst.'],
  [102,'l','Am Wochenende fahre ich ___ Basel. <small>(ein Wort)</small>','nach','Ein Name ohne Artikel → nach.'],
  [103,'l','Gestern war ich zum Essen ___ Selma. <small>(ein Wort)</small>','bei','Wo? Eine Person → bei.'],
  [104,'l','Nächstes Jahr ziehen wir ___ Türkei. <small>(die Türkei · zwei Wörter)</small>','in die','Ein Land mit Artikel, wohin? → in die Türkei.'],
  [105,'l','Ich gehe jetzt ___ Hause, und in zehn Minuten bin ich ___ Hause.',['nach','zu'],'Unterwegs: nach Hause. Angekommen: zu Hause.'],
  [106,'l','Um neun gehe ich ___ Ärztin, und um elf bin ich immer noch ___ Ärztin. <small>(die Ärztin)</small>',['zur|zu der','bei der'],'Der Weg: zur Ärztin. Der Ort: bei der Ärztin.'],
  [107,'l','Kannst du kurz ___ Fenster gehen und nachsehen, ob es regnet? <small>(das Fenster · ein Wort)</small>','ans|zum','Ganz nah dran → ans Fenster. „Zum Fenster“ ist auch richtig.'],
  [108,'l','Wo treffen wir uns? ¦ Ich warte ___ Kasse auf dich. <small>(die Kasse · direkt daran · zwei Wörter)</small>','an der|bei der','Wo? Man steht direkt daran → an der Kasse.'],
  [109,'b','','Am Samstag / möchte / ich / auf den Markt / gehen.','Nach „möchte“ steht der Infinitiv am Ende. Der Markt ist eine offene Fläche → auf den Markt.'],
  [110,'b','','Wir / waren / den ganzen Tag / am Meer.','Wo? → am Meer. Die Zeit steht meistens vor dem Ort.'],
  [111,'w','Der Chef sucht deinen Kollegen. ¦ Er sitzt gerade ___ einem Kunden.',['bei','zu','nach'],'Wo sitzt er? Eine Person → bei.'],
  [112,'s','Wohin oder wo?',{'Wohin?':['ans Meer','auf den Berg','zur Post','nach Genf'],'Wo?':['am See','auf dem Markt','bei der Post','in Genf']},'Wohin: Akkusativ, zu oder nach. Wo: Dativ, bei oder in.']
],[
  [201,'t','Eine Nachricht aus Wien','Hallo Reto, ich bin seit Montag {in/nach/aus|Wo? Eine Stadt → in} Wien. Heute waren wir {im/ins/zum|Wo? Drinnen → im} Museum, und danach sind wir {auf einen/auf einem/bei einem|Wohin? Nach oben → auf + Akkusativ} Berg gestiegen. Morgen fahren wir {an die/an der/in die|Wohin? Bis ans Ufer → an die} Donau. Am Sonntag komme ich wieder {nach/zu/bei|Unterwegs → nach Hause} Hause.'],
  [202,'t','Besuch in Zürich','Zuerst fahren wir {zu/bei/nach|Eine Person als Ziel → zu} meiner Schwester. Sie wohnt direkt {am/ans/im|Wo? Am Rand. Im See wäre es nass.} See. Dann fahren wir mit dem Tram {in die/in der/nach|Wohin? → in die Stadt} Stadt und essen {auf einer/auf eine/bei einer|Wo? Man sitzt oben drauf → auf einer Bank} Bank ein Eis. Um neun sind wir wieder {zu/nach/bei|Angekommen → zu Hause} Hause.'],
  [203,'f','Eine Nachricht von Tom','Nach der Arbeit gehe ich noch schnell [nach Supermarkt>in den Supermarkt>„nach“ steht nur vor Namen ohne Artikel]. Danach bin ich [nach Hause>zu Hause>„Ich bin“ → wo? → zu Hause]. Am Abend kommt Mia, und wir gehen zusammen ins Kino. Am Freitag fliegt sie wieder [nach Schweiz>in die Schweiz>ein Land mit Artikel].'],
  [204,'w','Ihr steht schon am Ufer, und Mia ist es viel zu heiß. ¦ Sie springt ___.',['in den See','an den See','am See'],'Ins Wasser → in den See. „An den See“ heißt nur: ans Ufer.'],
  [205,'w','Vom Schiff aus sieht man kein Land mehr. ¦ Wir sind ___.',['auf dem Meer','am Meer','ans Meer'],'Mitten auf dem Wasser → auf dem Meer. „Am Meer“ ist man am Strand.'],
  [206,'w','Yara ist Kassiererin. ¦ Sie arbeitet ___.',['bei einer Bank','nach einer Bank','zu einer Bank'],'Der Arbeitgeber → bei.'],
  [207,'w','Welcher Satz ist richtig?',['Sie wohnt in den Niederlanden.','Sie wohnt in die Niederlande.','Sie wohnt nach den Niederlanden.'],'Wo? + Plural → in den Niederlanden.'],
  [208,'l','Meine Großeltern wohnen nicht in der Stadt, sondern ___ Land. <small>(das Land · zwei Wörter)</small>','auf dem','Das Gegenteil von „in der Stadt“ ist „auf dem Land“.'],
  [209,'l','Sie möchten in den Norden ziehen, am liebsten ___ Insel. <small>(eine Insel · zwei Wörter)</small>','auf eine','Wohin? Inseln sind Flächen im Wasser → auf eine Insel.'],
  [210,'l','Wir treffen uns vor dem Rathaus. Dann gehen wir zusammen ___ Rathaus hinein. <small>(das Rathaus · ein Wort)</small>','ins|in das','Mit „hinein“ ist klar: ins Rathaus.'],
  [211,'b','','Weil / es / regnet, / gehen / wir / lieber / ins Museum.','Der Nebensatz steht auf Position 1, danach kommt sofort das Verb. Wohin? → ins Museum.']
]]});
