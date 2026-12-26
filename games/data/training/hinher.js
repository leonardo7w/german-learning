/* Practice for lesson 11. Exercise types and rules: see training.js. */
TRAINING('hinher',{explore:['Das Haus: Wer geht wohin, und wo stehst du?',el=>DG.hinher(el)],levels:[[
  [1,'w','Du siehst Tim gehen. ¦ Tim geht ___.',['hinaus','heraus','hinein'],'Er geht weg von dir → hin. Nach draußen → hinaus.','haus:innen>aussen@innen'],
  [2,'w','Du siehst Tim kommen. ¦ Tim kommt ___.',['heraus','hinaus','herein'],'Er kommt zu dir → her. Nach draußen → heraus.','haus:innen>aussen@aussen'],
  [3,'w','Du siehst Tim kommen. ¦ Tim kommt ___.',['herein','hinein','heraus'],'Er kommt zu dir → her. Nach innen → herein.','haus:aussen>innen@innen'],
  [4,'w','Du siehst Tim gehen. ¦ Tim geht ___.',['hinein','herein','hinaus'],'Er geht weg von dir → hin. Nach innen → hinein.','haus:aussen>innen@aussen'],
  [5,'w','Du siehst Tim gehen. ¦ Tim geht die Treppe ___.',['hinauf','herauf','hinunter'],'Weg von dir und nach oben → hinauf.','haus:innen>oben@innen'],
  [6,'w','Du siehst Tim kommen. ¦ Tim kommt die Treppe ___.',['herunter','hinunter','herauf'],'Zu dir und nach unten → herunter.','haus:oben>innen@innen'],
  [7,'w','Du siehst Tim gehen. ¦ Tim geht ___ zum Laden.',['hinüber','herüber','hinunter'],'Weg von dir und auf die andere Seite → hinüber.','haus:aussen>drueben@aussen'],
  [8,'s','Weg von mir oder zu mir?',{'hin: weg von mir':['Geh hinaus!','Er läuft hinunter.','Bring es dorthin!'],'her: zu mir':['Komm herein!','Schau mal her!','Komm hierher!']},'hin passt zu „gehen“ und „dort“, her zu „kommen“ und „hier“.'],
  [9,'p','Im Gespräch wird es kürzer. Was gehört zusammen?',[['hinaus, heraus','raus'],['hinein, herein','rein'],['hinauf, herauf','rauf'],['hinunter, herunter','runter'],['hinüber, herüber','rüber']],'Die kurze Form passt für beide Richtungen.'],
  [10,'s','Bewegung oder Ort?',{'Ich gehe …':['raus','rein','nach oben','nach draußen'],'Ich bin …':['draußen','drinnen','oben','unten']},'Mit Bewegung: raus, rein, nach oben. Ohne Bewegung: draußen, drinnen, oben.']
],[
  [101,'l','Du bist oben und rufst. ¦ Komm bitte ___! Ich brauche Hilfe. <small>(↑ · ein Wort)</small>','herauf|rauf|hoch','Zu dir und nach oben → herauf, im Gespräch rauf oder hoch.'],
  [102,'l','Jemand klopft. ¦ Kommen Sie bitte ___! <small>(ein Wort)</small>','herein|rein','Zu dir und nach innen → herein.'],
  [103,'l','Du bist im warmen Wohnzimmer. ¦ Ich gehe jetzt nicht ___, es ist minus zehn Grad! <small>(an die frische Luft · ein Wort)</small>','raus|hinaus','Nach draußen, ohne Nomen → raus oder hinaus.'],
  [104,'l','„Wo gehst du ___?“ – „Zur Post.“','hin','Wohin in zwei Teilen: Wo … hin?'],
  [105,'l','„Wo hast du das Rezept ___?“ – „Von meiner Oma.“','her','Woher in zwei Teilen: Wo … her?'],
  [106,'l','Der Teller ist mir ___gefallen. Er stand auf dem Regal. <small>(↓ · nur der erste Teil)</small>','runter|herunter|hinunter|herab|hinab','Nach unten → heruntergefallen, im Gespräch runtergefallen.'],
  [107,'l','Zwei Lücken, zwei kurze Wörter: ¦ Erst gehen alle ___ in den Garten, und wenn es regnet, gehen alle wieder ___ ins Haus. <small>(erst nach draußen, dann nach drinnen)</small>',['raus|hinaus','rein|hinein'],'Nach außen: raus. Nach innen: rein.'],
  [108,'w','Die Kinder spielen schon seit zwei Stunden im Schnee. ¦ Sie sind ___.',['draußen','raus','hinaus'],'„Sie sind“ → wo? → draußen.'],
  [109,'w','Du hältst einen Karton in der Hand. Deine Kollegin zeigt auf den Schrank und sagt: ¦ Stell ihn bitte ___!',['dorthin','dort','daher'],'„Stellen“ hat ein Ziel → dorthin. Danach steht er dort.'],
  [110,'b','','Er / kommt / gleich / zu dir / herunter.','Zu dir und nach unten → herunter. Der trennbare Teil steht meistens am Ende.',['Er / kommt / gleich / herunter / zu dir.']],
  [111,'b','','Könnten / Sie / bitte / kurz / herkommen?','„Herkommen“ heißt: zu mir kommen. Nach „könnten“ steht der Infinitiv am Ende.',['Könnten / Sie / kurz / bitte / herkommen?']],
  [112,'s','Mit Nomen oder allein?',{'Präposition: mit Nomen':['aus','in','auf','über'],'Richtungswort: allein':['raus','rein','rauf','rüber']},'Er geht aus dem Haus. Er geht raus. Sie steigt auf den Berg. Sie steigt rauf.']
],[
  [201,'t','Im Treppenhaus (du stehst unten)','Meine Nachbarin wohnt oben. „Kommst du kurz {herunter/hinunter/unten|Sie soll zu dir → her}?“, rufe ich. Sie ruft: „Nein, komm du {herauf/hinauf/oben|Sie ist oben, du sollst zu ihr → her}!“ Also gehe ich die Treppe {hinauf/herauf/oben|Du gehst weg von unten → hin}. Als ich {oben/hinauf/nach oben|Wo? Keine Bewegung mehr → oben} bin, sagt sie: „Komm {rein/drin/drinnen|Bewegung → rein}, der Kaffee ist fertig.“'],
  [202,'t','Der Vogel im Büro','Heute ist ein Vogel durchs Fenster {hereingeflogen/hinausgeflogen/drinnen geflogen|Du bist im Büro, er kommt zu dir → her}. Er war zwei Stunden {drinnen/rein/hinein|Wo? → drinnen}. Alle riefen: „Raus mit dir!“ Aber er wollte nicht {nach draußen/draußen/von draußen|Wohin? → nach draußen}. Dann haben wir das Licht ausgemacht, und er ist {hinausgeflogen/hereingeflogen/draußen geflogen|Weg von euch → hin}. Jetzt sitzt er {draußen/raus/hinaus|Wo? → draußen} auf dem Baum.'],
  [203,'f','Drei Fehler im Chat','Ich bin schon da und warte [raus>draußen>„Ich warte“ → wo?]. Soll ich [in kommen>reinkommen>ohne Nomen → rein], oder kommst du raus? Mir ist kalt, es ist minus fünf Grad! Und bring bitte meine Mütze mit, ich habe sie bei dir [oben gelegt>nach oben gelegt>Wohin? → nach oben].'],
  [204,'w','Was heißt „hin und wieder“?',['manchmal','immer wieder zurück','in beide Richtungen'],'„Hin und wieder“ = ab und zu, manchmal. In beide Richtungen heißt „hin und her“.'],
  [205,'w','Ein Fehler im Programm: Nach zwei Tagen kennst du endlich den Grund. ¦ Ich habe ___, woran es liegt.',['herausgefunden','hinausgefunden','rausgegangen'],'„Herausfinden“ ist fest: Hier bewegt sich niemand.'],
  [206,'w','Samstagabend: neues Hemd, Tisch im Restaurant, danach tanzen. ¦ Heute gehen wir ___!',['aus','raus','hinaus'],'„Ausgehen“ = abends etwas unternehmen. „Rausgehen“ = an die frische Luft.'],
  [207,'w','Eine E-Mail an alle: ¦ Ich möchte darauf ___, dass das Büro morgen geschlossen ist.',['hinweisen','herweisen','hineinweisen'],'Fest: auf etwas hinweisen.'],
  [208,'l','Ich habe das Dokument schon ___geladen, es liegt auf meinem Computer. <small>(aus dem Internet · nur der erste Teil)</small>','herunter|runter','Vom Internet zu dir → herunterladen.'],
  [209,'l','Wo ist meine Brille? Ich habe sie überall gesucht, aber ich finde sie ___. <small>(das Gegenteil von „überall“)</small>','nirgends|nirgendwo','Wo? → nirgends. Mit Bewegung: nirgendwohin.'],
  [210,'l','Am Wochenende bleibe ich da. Ich fahre ___. <small>(an keinen Ort · ein Wort)</small>','nirgendwohin|nirgendwo hin|nirgends hin|nirgendshin','Wohin? → nirgendwohin.'],
  [211,'b','Das Partizip steht am Ende','Er / hat / den Schlüssel / aus dem Fenster / hinuntergeworfen.','Mit „hinunter“ sagst du, dass er weg von ihm nach unten fliegt.']
]]});
