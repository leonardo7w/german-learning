/* Practice for „Apposition“. Exercise types and rules: see training.js. */
TRAINING('apposition',{levels:[[
  [1,'w','Frau Yilmaz ist deine Ärztin. ¦ Morgen gehe ich zu Frau Yilmaz, ___.',['meiner Ärztin','meine Ärztin','meinen Ärztin'],'zu + Dativ, feminin → meiner Ärztin.'],
  [2,'w','Herr Brunner ist der Trainer. ¦ Wir suchen Herrn Brunner, ___.',['den Trainer','der Trainer','dem Trainer'],'Wen suchen wir? → Akkusativ: den Trainer.'],
  [3,'w','Lukas ist der jüngste Sohn. ¦ Lukas, ___, studiert in Genf.',['der jüngste Sohn','dem jüngsten Sohn','den jüngsten Sohn'],'Wer studiert? → Nominativ: der jüngste Sohn.'],
  [4,'p','Welche Erklärung passt?',[['Ich helfe Anna,','meiner Freundin.'],['Ich helfe Marco,','meinem Freund.'],['Ich sehe Marco,','meinen Freund.'],['Das ist Anna,','meine Freundin.'],['Das ist Marco,','mein Freund.']],'helfen + Dativ, sehen + Akkusativ, „Das ist …“ + Nominativ.'],
  [5,'w','„Jana, meine Chefin und ich gehen essen.“ ¦ Wie viele Leute gehen essen?',['drei','zwei','eine Person'],'Ohne zweites Komma ist es eine Aufzählung: Jana, die Chefin und ich.'],
  [6,'w','Ein Termin im Mai ¦ Wir treffen uns am Mittwoch, ___, um zehn Uhr.',['dem 5. Mai','der 5. Mai','des 5. Mai'],'„Am Mittwoch“ ist Dativ → dem 5. Mai. Auch „den 5. Mai“ ist beim Datum richtig.'],
  [7,'s','Hat die Erklärung ein Verb?',{'Apposition (ohne Verb)':['Ali, mein Bruder, …','Ali, der Koch, …','Ali, ein Freund von mir, …'],'Relativsatz (mit Verb)':['Ali, der gut kocht, …','Ali, den ich mag, …','Ali, dem das Auto gehört, …']},'Beide stehen zwischen Kommas. Aber nur der Relativsatz hat am Ende ein Verb.'],
  [8,'w','Welcher Satz hat die Kommas richtig?',['Ida, meine Tante, lebt in Wien.','Ida, meine Tante lebt in Wien.','Ida meine Tante, lebt in Wien.'],'Vor und nach der Erklärung steht ein Komma.']
],[
  [101,'l','mein Bruder ¦ Das Geschenk ist von Jonas, ___ Bruder.','meinem','von + Dativ, maskulin → meinem Bruder.'],
  [102,'l','die Tochter ¦ Ich habe mit Emma, ___ Tochter von Frau Graf, Tennis gespielt.','der','mit + Dativ, feminin → der Tochter.'],
  [103,'l','der Koch ¦ Ein großes Lob an Herrn Tran, ___ Koch!','den','ein Lob an + Akkusativ → den Koch.'],
  [104,'l','ein kleines Dorf ¦ Meine Großeltern leben in Soglio, ___ kleinen Dorf in den Bergen.','einem','Wo? in + Dativ, neutral → einem kleinen Dorf.'],
  [105,'l','unsere Lehrerin ¦ Alle gratulierten Frau Pfister, ___ Lehrerin.','unserer','gratulieren + Dativ, feminin → unserer Lehrerin.'],
  [106,'b','Eine Person vorstellen','Frau Horn, / unsere neue Direktorin, / beginnt / am ersten Juni.','Subjekt → Nominativ, zwischen zwei Kommas.'],
  [107,'b','Wen hast du gesehen?','Gestern / habe / ich / Tobias, / den Bruder / von Lea, / getroffen.','Wen? → Akkusativ: den Bruder.'],
  [108,'f','Dreimal der falsche Fall','Am Samstag war ich bei Rita, [meine Kollegin>meiner Kollegin>bei + Dativ.]. Dort habe ich auch Stefan, [ihr Mann>ihren Mann>Wen habe ich kennengelernt? → Akkusativ.], kennengelernt. Wir haben mit Balu, [der Hund>dem Hund>mit + Dativ.] der Familie, einen langen Spaziergang gemacht.']
],[
  [201,'t','Eine Rede zum Abschied','Liebe Gäste, heute sagen wir Danke. Zuerst danken wir Frau Imhof, {der/die/den|danken + Dativ, feminin} guten Seele am Empfang. Ein Dank geht auch an Herrn Sahin, {unseren/unserem/unser|an + Akkusativ} Fachmann für alles, was kaputt ist. Und dann ist da noch Peter Wyss, {der/dem/den|„Da ist …“ + Nominativ} Gründer der Firma. Ohne Peter, {unseren/unserem/unser|ohne + Akkusativ} ersten Chef, wären wir heute nicht hier.'],
  [202,'l','Mach einen Satz daraus. ¦ Ich warte auf Frau Moretti. Sie ist die Architektin. → Ich warte auf Frau Moretti, ___ Architektin.','die','warten auf + Akkusativ, feminin → die Architektin.'],
  [203,'w','Hier kommt ein Verb! ¦ Wir sprechen mit Herrn Lutz, ___ das Haus gebaut hat.',['der','dem','den'],'Relativsatz: Wer hat das Haus gebaut? Subjekt → der. Ohne Verb wäre es: mit Herrn Lutz, dem Architekten.'],
  [204,'f','Drei Fehler in einer Einladung','Am Donnerstag, [der 20. Mai>dem 20. Mai>„Am Donnerstag“ ist Dativ. Auch „den 20. Mai“ geht.], laden wir Sie zu einem Vortrag ein. Es spricht Dr. Hanna Beck, [einer Ärztin>eine Ärztin>Wer spricht? → Nominativ.] aus Basel. Danach können Sie mit Frau Beck und Herrn Noll, [den Leiter>dem Leiter>mit + Dativ.] der Klinik, diskutieren.'],
  [205,'w','Aus einem Protokoll ¦ „Das Gespräch mit Nils Berg, Leiter Technik, findet am Montag statt.“ Warum steht hier nicht „dem Leiter“?',['Ohne Artikel bleibt die Grundform stehen.','Nach „mit“ steht hier der Nominativ.','Das ist im Protokoll ein Fehler.'],'Ohne Artikel ändert sich nichts. Mit Artikel heißt es: mit Nils Berg, dem Leiter der Technik.'],
  [206,'b','Zwei Sätze in einem','Ich / habe / mit Herrn Meier, / dem Besitzer / des Cafés, / über den Lärm / gesprochen.','mit + Dativ → dem Besitzer. Danach geht der Satz weiter, also zweites Komma.'],
  [207,'l','Zwei Lücken ¦ Kennst du Sina, ___ beste Freundin? Ich gehe mit Sina, ___ besten Freundin, in die Ferien. <small>(mein…)</small>',['meine','meiner'],'Wen kennst du? → Akkusativ: meine. mit + Dativ: meiner.'],
  [208,'t','Aus einem Reiseblog','Unser Zug hielt in Göschenen, {einem/einen/ein|in + Dativ, neutral} kleinen Dorf vor dem Tunnel. Dort trafen wir Ueli, {einen/einem/ein|Wen trafen wir? → Akkusativ} alten Bergführer. Mit ihm und Bella, {seiner/seine/seinen|mit + Dativ, feminin} Hündin, gingen wir los. Nach drei Stunden sahen wir endlich den See, {das/dem/den|Wen oder was sahen wir? → Akkusativ, neutral} Ziel unserer Reise.']
]]});
