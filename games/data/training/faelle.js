/* Practice for lesson 01. Exercise types and rules: see training.js. */
TRAINING('faelle',{levels:[[
  [1,'w','Welcher Fall ist <u>den Schlüssel</u>? ¦ Ich suche <u>den Schlüssel</u>.',['Akkusativ','Nominativ','Dativ'],'Wen oder was suche ich? → Akkusativ.'],
  [2,'w','Welcher Fall ist <u>der Chefin</u>? ¦ Ich danke <u>der Chefin</u>.',['Dativ','Nominativ','Genitiv'],'Wem danke ich? → Dativ.'],
  [3,'w','Welcher Fall ist <u>der Hund</u>? ¦ Heute schläft <u>der Hund</u> auf dem Sofa.',['Nominativ','Akkusativ','Dativ'],'Wer schläft? → Nominativ. Das Subjekt kann hinter dem Verb stehen.'],
  [4,'w','Welcher Fall ist <u>meiner Schwester</u>? ¦ Das ist das Auto <u>meiner Schwester</u>.',['Genitiv','Dativ','Akkusativ'],'Wessen Auto? → Genitiv.'],
  [5,'w','Ich sehe ___ Mann.',['den','der','dem'],'sehen + Akkusativ, maskulin → den.'],
  [6,'w','Ich helfe ___ Mann.',['dem','den','der'],'helfen + Dativ, maskulin → dem.'],
  [7,'s','Welche Frage passt zum Verb?',{'Wen oder was?':['sehen','kaufen','besuchen','brauchen'],'Wem?':['helfen','danken','gefallen','gehören']},'Helfen, danken, gefallen und gehören sind Dativ-Verben.'],
  [8,'p','Aus „der Mann“ wird …',[['Nominativ','der Mann'],['Akkusativ','den Mann'],['Dativ','dem Mann'],['Genitiv','des Mannes']],'Maskulin ändert sich in jedem Fall.'],
  [9,'w','Welcher Fall ist <u>dem Kind</u>? ¦ Sie hilft <u>dem Kind</u>.',['Dativ','Akkusativ','Genitiv'],'Wem hilft sie? → Dativ.'],
  [10,'w','Welcher Fall ist <u>der Frau</u>? ¦ Er gibt <u>der Frau</u> einen Tipp.',['Dativ','Genitiv','Nominativ'],'Wem gibt er einen Tipp? → Dativ. „Der“ ist hier feminin.'],
  [11,'w','Welcher Fall ist <u>der Firma</u>? ¦ Der Vertrag gehört <u>der Firma</u>.',['Dativ','Genitiv','Nominativ'],'Wem gehört der Vertrag? → Dativ.'],
  [12,'w','Welcher Fall ist <u>des Wetters</u>? ¦ Wegen <u>des Wetters</u> hat der Zug Verspätung.',['Genitiv','Dativ','Akkusativ'],'wegen + Genitiv. Im Gespräch hörst du auch: wegen dem Wetter.'],
  [13,'w','Kannst du ___ helfen?',['mir','mich','ich'],'helfen + Dativ → mir.'],
  [14,'w','Ich danke ___ Lehrer.',['dem','den','der'],'danken + Dativ, maskulin → dem.']
],[
  [101,'l','Ich habe ___ Bus verpasst. <small>(der Bus)</small>','den','verpassen + Akkusativ → den.'],
  [102,'l','Der Pullover gefällt ___ Kind nicht. <small>(das Kind)</small>','dem','gefallen + Dativ → dem.'],
  [103,'l','Ich gebe ___ Nachbarin ___ Schlüssel. <small>(die Nachbarin, der Schlüssel)</small>',['der','den'],'Wem? → der Nachbarin. Was? → den Schlüssel.'],
  [104,'l','Das ist das Büro ___ Direktors. <small>(der Direktor)</small>','des','Wessen Büro? → Genitiv: des Direktors.'],
  [105,'l','Hast du ___ Kindern schon die Fotos gezeigt? <small>(die Kinder · Plural)</small>','den','Wem? Dativ Plural → den Kindern, mit -n am Nomen.'],
  [106,'l','Gestern hat uns ___ Chef zum Essen eingeladen. <small>(der Chef)</small>','der','Wer hat eingeladen? → Nominativ.'],
  [107,'b','Die Person zuerst','Ich / schenke / meinem Bruder / einen Rucksack.','Person im Dativ, Sache im Akkusativ. Die Person steht meistens zuerst.'],
  [108,'s','Akkusativ oder Dativ?',{'Akkusativ':['mich','ihn','uns (Er sieht uns.)'],'Dativ':['mir','ihm','uns (Er hilft uns.)']},'„Uns“ sieht in beiden Fällen gleich aus. Das Verb entscheidet.'],
  [109,'l','Folge bitte ___ Anleitung. <small>(die Anleitung)</small>','der','folgen + Dativ, feminin → der.'],
  [110,'l','Das Fahrrad gehört ___ Nachbarn. <small>(der Nachbar)</small>','dem','gehören + Dativ → dem Nachbarn. Auch das Nomen bekommt ein -n.'],
  [111,'l','Ich habe ___ Chef gefragt, aber er hat ___ Team noch nicht geantwortet. <small>(der Chef, das Team)</small>',['den','dem'],'fragen + Akkusativ, aber antworten + Dativ.'],
  [112,'l','Die Kosten ___ Umzugs waren hoch. <small>(der Umzug)</small>','des','Die Kosten von was? → Genitiv: des Umzugs.'],
  [113,'l','Ich rufe ___ Vermieter morgen an. <small>(der Vermieter)</small>','den','anrufen + Akkusativ, maskulin → den.'],
  [114,'l','Ich gratuliere ___ zum neuen Job! <small>(du)</small>','dir','gratulieren + Dativ → dir.']
],[
  [201,'t','Der Geburtstag','Morgen hat {mein/meinen/meinem|Wer hat Geburtstag? → Nominativ} Vater Geburtstag. Ich schenke {ihm/ihn/er|Wem? → Dativ} {einen/einem/ein|Was? → Akkusativ, maskulin} Kochkurs. Meine Schwester bringt {den/der/dem|Was? → Akkusativ} Kuchen mit. Die Wohnung {meiner/meinen/meine|Wessen Wohnung? → Genitiv Plural} Eltern ist klein, aber es kommen zwanzig Gäste.'],
  [202,'f','Eine Nachricht mit drei Fehlern','Hallo Eva, ich habe gestern [dein Bruder>deinen Bruder>treffen + Akkusativ] getroffen. Er sucht einen neuen Job. Vielleicht kann ich [ihn>ihm>helfen + Dativ] helfen, denn meine Firma sucht gerade Leute. Hast du [die Nummer von er>seine Nummer>Wessen Nummer? → seine] für mich?'],
  [203,'w','Wer beißt? ¦ Den Mann beißt der Hund.',['der Hund','der Mann','Das ist nicht klar.'],'„Der Hund“ ist Nominativ. Die Reihenfolge ändert daran nichts.'],
  [204,'w','Welcher Satz ist richtig?',['Der Film hat mir gefallen.','Der Film hat mich gefallen.','Ich habe den Film gefallen.'],'gefallen + Dativ, und der Film ist das Subjekt.'],
  [205,'w','Ich rufe ___ morgen an. <small>(die Ärztin)</small>',['sie','ihr','ihnen'],'anrufen + Akkusativ → sie.'],
  [206,'l','Er hat ___ alles erzählt, und ich habe ___ geglaubt. <small>(ich, er)</small>',['mir','ihm'],'Wem hat er es erzählt? Wem habe ich geglaubt? → zweimal Dativ.'],
  [207,'l','Am Ende ___ Jahres bekommt ___ Mitarbeiter einen Bonus. <small>(das Jahr, jeder)</small>',['des','jeder'],'Am Ende des Jahres: Genitiv. Wer bekommt etwas? → jeder: Nominativ.'],
  [208,'b','Beginne mit der Sache.','Den Schlüssel / habe / ich / dem Nachbarn / gegeben.','Der Akkusativ steht auf Position 1, das Subjekt kommt nach dem Verb.'],
  [209,'w','Welcher Fall ist <u>den Fehler</u>? ¦ <u>Den Fehler</u> hat niemand bemerkt.',['Akkusativ','Nominativ','Dativ'],'Das Subjekt ist „niemand“. Wen oder was hat niemand bemerkt? → Akkusativ.'],
  [210,'w','Welcher Fall ist <u>dem Kunden</u>? ¦ <u>Dem Kunden</u> fehlen noch zwei Dokumente.',['Dativ','Akkusativ','Nominativ'],'Wem fehlen sie? → Dativ. Das Subjekt ist „zwei Dokumente“.']
]]});
