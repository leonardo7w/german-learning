/* Practice for lesson 17. Exercise types and rules: see training.js. */
TRAINING('formell',{levels:[[
  [1,'p','Das formelle Wort und das normale Wort',[['aufgrund','wegen'],['hinsichtlich','zu, über'],['mithilfe','mit'],['anstelle','statt'],['innerhalb','in (Zeit oder Ort)']],'Beim Lesen übersetzt du sie im Kopf.'],
  [2,'w','„Aufgrund eines Defekts fährt der Lift nicht.“ Das heißt: ___',['Der Lift ist kaputt und fährt deshalb nicht.','Der Lift fährt, obwohl er kaputt ist.','Der Lift fährt nicht bis in den Keller.'],'aufgrund = wegen.'],
  [3,'w','„Laut Polizei war niemand verletzt.“ Das heißt: ___',['Die Polizei sagt, dass niemand verletzt war.','Die Polizei war zu laut.','Nur ein Polizist war verletzt.'],'laut = … sagt, dass.'],
  [4,'w','„Außer Ruben kommen alle.“ Das heißt: ___',['Nur Ruben kommt nicht.','Ruben kommt zuerst.','Ruben kommt mit allen.'],'außer = nur … nicht.'],
  [5,'w','„Bitte melden Sie sich innerhalb einer Woche.“ Das heißt: ___',['Sie haben höchstens sieben Tage Zeit.','Sie sollen genau in sieben Tagen anrufen.','Sie sollen eine Woche lang anrufen.'],'innerhalb = spätestens dann, gern früher.'],
  [6,'w','„Statt des Chefs kam seine Assistentin.“ Das heißt: ___',['Der Chef kam nicht.','Beide kamen zusammen.','Die Assistentin kam nach dem Chef.'],'statt = ein Tausch.'],
  [7,'w','„Gemäß Vertrag endet die Miete im Mai.“ Das heißt: ___',['So steht es im Vertrag.','Trotz des Vertrags endet sie im Mai.','Der Vertrag beginnt im Mai.'],'gemäß = so, wie es dort steht.'],
  [8,'s','Brief oder Gespräch?',{'Brief, Bericht':['bezüglich','hinsichtlich','aufgrund','mithilfe'],'Gespräch':['wegen','mit','zu']},'Im Gespräch klingen die langen Wörter steif.'],
  [9,'s','Grund oder Quelle?',{'Grund':['aufgrund des Wetters','infolge des Sturms','wegen der Kosten'],'Quelle':['laut dem Bericht','dem Bericht zufolge','nach Angaben der Polizei']},'Grund: Warum ist es so? Quelle: Wer sagt das?'],
  [10,'s','Welcher Fall?',{'Genitiv':['aufgrund','innerhalb','hinsichtlich'],'Dativ':['außer','gemäß','zufolge']},'Aufgrund des Wetters, aber außer dem Chef und dem Bericht zufolge.']
],[
  [101,'l','Aufgrund ___ Sturms fallen heute alle Flüge aus. <small>(der Sturm)</small>','des','aufgrund + Genitiv → des Sturms.'],
  [102,'l','Bezüglich ___ Miete habe ich eine Frage. <small>(die Miete)</small>','der','bezüglich + Genitiv → der Miete.'],
  [103,'l','Anhand ___ Beispiels zeige ich Ihnen, wie es geht. <small>(ein Beispiel)</small>','eines','anhand + Genitiv → eines Beispiels.'],
  [104,'l','Außer ___ Hund war niemand zu Hause. <small>(der Hund)</small>','dem','außer + Dativ → dem Hund.'],
  [105,'l','Innerhalb ___ zwei Tagen war alles fertig. <small>(ohne Artikel · ein Wort)</small>','von','Ohne Artikel hilft „von“ + Dativ: innerhalb von zwei Tagen.'],
  [106,'l','___ des Originals können Sie auch eine Kopie schicken. <small>(= statt · ein Wort)</small>','Anstelle|Statt|Anstatt','Ein Tausch → anstelle oder statt + Genitiv.'],
  [107,'l','Den Angaben der Firma ___ ist das Gerät sicher. <small>(Quelle · steht danach)</small>','zufolge|nach|gemäß','Dativ + zufolge: Die Firma sagt das.'],
  [108,'w','Das Büro ist nur morgens offen. Du rufst am Abend an. ¦ Sie rufen leider ___ unserer Öffnungszeiten an.',['außerhalb','innerhalb','anhand'],'Am Abend ist zu → außerhalb.'],
  [109,'w','Welche Form ist richtig? ¦ Gemäß ___ Regeln ist das verboten.',['den neuen','der neuen','die neuen'],'gemäß + Dativ, Plural → den neuen Regeln.'],
  [110,'b','„Es gibt ein Problem mit der Technik, deshalb …“ Schreib es formell.','Aufgrund / eines technischen Problems / beginnt / die Sitzung / später.','Der Grund steht auf Position 1, danach kommt das Verb.'],
  [111,'b','','Bitte / antworten / Sie / innerhalb / der nächsten zehn Tage.','innerhalb + Genitiv: der nächsten zehn Tage.'],
  [112,'b','','Dem Wetterbericht / zufolge / wird / es / morgen / schneien.','„Zufolge“ steht hinter dem Nomen.']
],[
  [201,'t','Ein Brief vom Amt','Sehr geehrte Frau Lima, {bezüglich/statt/außer|Das Thema} Ihrer Anfrage vom 3. Mai teilen wir Ihnen Folgendes mit: {Gemäß/Statt/Trotz|Die Regel bestimmt es} Artikel 12 müssen Sie den Umzug {innerhalb/anhand/aufgrund|spätestens dann} von 14 Tagen melden. {Aufgrund/Laut/Außer|Der Grund} der vielen Anfragen dauert die Antwort zurzeit etwas länger.'],
  [202,'t','Aus einem Bericht','{Laut/Statt/Wegen|Die Quelle} einer Umfrage arbeiten viele Menschen gern zu Hause. {Angesichts/Anstelle/Außer|wenn man die Kosten sieht} der hohen Mieten wollen viele Firmen kleinere Büros. {Mithilfe/Anstelle/Hinsichtlich|mit einem Werkzeug} einer neuen App sieht jeder, welche Plätze frei sind. {Hinsichtlich/Infolge/Anhand|Das Thema: was die Sicherheit angeht} der Sicherheit gibt es aber noch Fragen.'],
  [203,'f','Drei Fehler in einem formellen Brief','Sehr geehrte Damen und Herren, [zufolge Ihrem Schreiben>Ihrem Schreiben zufolge>„zufolge“ steht danach] ist meine Rechnung noch offen. Ich habe sie aber [innerhalb den zehn Tagen>innerhalb der zehn Tage>innerhalb + Genitiv] bezahlt. Bitte prüfen Sie das anhand der Kopie. [Bezüglich den Kosten>Bezüglich der Kosten>bezüglich + Genitiv] für die Mahnung habe ich noch eine Frage.'],
  [204,'w','Du schreibst deiner besten Freundin. Was passt? ¦ ___ komme ich später.',['Wegen des Regens','Aufgrund der Niederschläge','Infolge der Witterung'],'Eine private Nachricht → normale Wörter.'],
  [205,'w','„Dem Bericht zufolge“ oder „infolge des Berichts“? Der Bericht war so schlimm, dass der Direktor gehen musste. ¦ ___ musste der Direktor gehen.',['Infolge des Berichts','Dem Bericht zufolge','Statt des Berichts'],'Der Bericht ist der Grund → infolge.'],
  [206,'w','Eine Nachbarin erzählt es, sicher ist es nicht. ¦ ___ Frau Lutz zieht die Familie im Mai aus.',['Laut','Anhand','Mithilfe'],'Die Quelle einer Information → laut.'],
  [207,'w','Welcher Satz ist richtig?',['Statt des Vortrags gab es eine Diskussion.','Statt der Vortrag gab es eine Diskussion.','Statt des Vortrag gab es eine Diskussion.'],'statt + Genitiv, maskulin mit -s → des Vortrags.'],
  [208,'l','Alle haben zugesagt, ___ dem Direktor. Er ist in Rom. <small>(= nur er nicht · ein Wort)</small>','außer','Eine Ausnahme → außer + Dativ.'],
  [209,'l','___ des Mietvertrags zeigte sie mir, wer die Reparatur bezahlt. <small>(Sie benutzt ihn als Hilfe · ein Wort)</small>','Anhand|Mithilfe|Mittels','Man benutzt etwas, um etwas zu zeigen → anhand.'],
  [210,'l','Entsprechend ___ Plan beginnen die Arbeiten im April. <small>(der Plan)</small>','dem','entsprechend + Dativ → dem Plan.'],
  [211,'b','Formell und höflich','Hinsichtlich / des Termins / melde / ich / mich / nächste Woche / bei Ihnen.','Das Thema steht auf Position 1, danach kommt das Verb.',['Hinsichtlich / des Termins / melde / ich / mich / bei Ihnen / nächste Woche.']]
]]});
