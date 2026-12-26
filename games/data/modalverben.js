/* Data for modalverben.html: one sentence with every modal verb in every form, and what it means then.

   forms     id, n(ame), c(olour), day = time word of the base sentence, kern, bau = how it is built
   verbs     id, inf, kern, ich = {pr, pt, k2}, cells = {form: [without „nicht“, with „nicht“]}
             cell = [meaning, end of the sentence (starts with its punctuation), English, note?]
             or {none: why nobody says it, alt: what to say instead}
             reihe = conjugation line, jobs = [[name, explanation, example, same in other words], …], mehr = [title, HTML]
   extra     brauchen: only in the view of one verb
   guesses   assumptions and hearsay: v = verb, p = how sure (0–100, null = hearsay), n = meaning, jetzt/frueher = [sentence, situation]
   drills    sentences to rebuild: id, from (Präsens), tip, to = {form: sentence}
   cases, meanings   as in zeitmaschine.js: the wrong options mean something else, so the situation has to rule them out
   sentence(verb, form, neg) builds the base sentence „Ich … heute (nicht) früher gehen.“
   Ids are permanent, progress is stored under them: s:<case>, m:<meaning>, f:<drill>:<form>. */
(()=>{
'use strict';
const DG=window.DG;

const forms=[
  {id:'pr',n:'Präsens',c:'var(--c1,#1d7a46)',day:'heute',kern:'Jetzt oder bald.',bau:'{Modalverb} + {Infinitiv} am Ende: Ich {muss} … {gehen}.'},
  {id:'pt',n:'Präteritum',c:'var(--c3,#7a3aa6)',day:'gestern',kern:'Die normale Vergangenheit, auch im Gespräch.',bau:'ohne Umlaut + {Infinitiv}: Ich {musste} … {gehen}.'},
  {id:'pf',n:'Perfekt',c:'var(--c2,#1f5fb0)',day:'gestern',kern:'Richtig, aber lang. Im Alltag nimmst du das Präteritum.',bau:'immer {haben} + {zwei Infinitive}: Ich {habe} … {gehen müssen}.'},
  {id:'f1',n:'Futur I',c:'var(--c4,#a8480f)',day:'morgen',kern:'Was kommt. Oft reicht das Präsens.',bau:'{werden} + {zwei Infinitive}: Ich {werde} … {gehen müssen}.'},
  {id:'k2',n:'Konjunktiv II',c:'var(--c5,#0b6b74)',day:'heute',kern:'Nicht wirklich, sondern möglich, höflich oder ein Rat.',bau:'Präteritum mit Umlaut + {Infinitiv}: Ich {müsste} … {gehen}. Aber: {sollte} und {wollte} bleiben ohne Umlaut.'},
  {id:'kv',n:'Konjunktiv II Vergangenheit',short:'K II Vergangenheit',c:'var(--c6,#a3264f)',day:'gestern',kern:'In Wirklichkeit ist es anders gekommen.',bau:'{hätte} + {zwei Infinitive}: Ich {hätte} … {gehen müssen}.'}
];

const verbs=[
  {id:'koennen',inf:'können',kern:'Es ist möglich.',ich:{pr:'kann',pt:'konnte',k2:'könnte'},
    reihe:'ich kann · ich konnte · ich habe gekonnt · ich könnte',
    cells:{
      pr:[['Es ist möglich.',', weil das Meeting ausfällt.','I can leave early today.'],
          ['Es ist nicht möglich.',', denn um fünf kommt noch ein Kunde.','I can’t leave early today.']],
      pt:[['Es war möglich.',', weil das Meeting ausfiel.','I was able to leave early yesterday.'],
          ['Es war nicht möglich.',', denn um fünf kam noch ein Kunde.','I couldn’t leave early yesterday.']],
      pf:[['Es war möglich.',', weil das Meeting ausgefallen ist.','I was able to leave early yesterday.','Bedeutet dasselbe wie „Ich konnte gestern früher gehen“, ist aber länger.'],
          ['Es war nicht möglich.',', weil um fünf noch ein Kunde gekommen ist.','I couldn’t leave early yesterday.']],
      f1:[['Es wird möglich sein.',', wenn das Meeting ausfällt.','I’ll be able to leave early tomorrow.','Kürzer: „Ich kann morgen früher gehen.“'],
          ['Es wird nicht möglich sein.',', weil um fünf noch ein Kunde kommt.','I won’t be able to leave early tomorrow.','So klingt eine Absage höflich, zum Beispiel in einer E-Mail.']],
      k2:[['Es wäre möglich. Ob ich es mache, ist offen.',', aber ich will das hier noch fertig machen.','I could leave early today.','Der Umlaut macht den Unterschied: „konnte“ ist Vergangenheit, „könnte“ ist nur eine Idee.'],
          ['Es wäre auf keinen Fall möglich.',', selbst wenn ich wollte.','I couldn’t leave early today even if I wanted to.']],
      kv:[['Es war möglich, aber ich habe es nicht gemacht.',', aber ich bin bis acht geblieben.','I could have left early yesterday.','Vergleiche: „Ich konnte früher gehen“ heißt meistens, dass du auch gegangen bist.'],
          ['Es war auf keinen Fall möglich.',', selbst wenn ich gewollt hätte.','I couldn’t have left early yesterday.']]},
    jobs:[
      ['Fähigkeit','Man hat es gelernt oder ist stark genug.','Sie {kann} sehr gut {programmieren}.','Sie hat es gelernt.'],
      ['Möglichkeit','Die Situation macht es möglich.','Hier {kann} man gut {essen}.','Es ist möglich, hier gut zu essen.'],
      ['Erlaubnis, locker','Im Gespräch auch statt „dürfen“.','Du {kannst} gern mein Velo {nehmen}.','Du darfst es nehmen.'],
      ['Vermutung','Du bist nicht sicher.','Das {kann} {stimmen}.','Vielleicht stimmt es.']],
    mehr:['konnte, könnte, kannte','„Ich <b>konnte</b> es.“ → Es war möglich.<br>„Ich <b>könnte</b> es.“ → Es wäre möglich.<br>„Ich <b>kannte</b> es.“ → von „kennen“: Es war mir bekannt.']},

  {id:'duerfen',inf:'dürfen',kern:'Es ist erlaubt.',ich:{pr:'darf',pt:'durfte',k2:'dürfte'},
    reihe:'ich darf · ich durfte · ich habe gedurft · ich dürfte',
    cells:{
      pr:[['Es ist erlaubt.','. Meine Chefin ist einverstanden.','I’m allowed to leave early today.'],
          ['Es ist verboten.','. Meine Chefin ist dagegen.','I’m not allowed to leave early today.','Achtung: Das englische „must not“ heißt „nicht dürfen“ und nicht „nicht müssen“.']],
      pt:[['Es war erlaubt.','. Meine Chefin war einverstanden.','I was allowed to leave early yesterday.'],
          ['Es war verboten.','. Meine Chefin war dagegen.','I wasn’t allowed to leave early yesterday.']],
      pf:[['Es war erlaubt.',', weil ich am Montag so lange gearbeitet habe.','I was allowed to leave early yesterday.'],
          ['Es war verboten.',', weil wir so viel zu tun hatten.','I wasn’t allowed to leave early yesterday.']],
      f1:[['Man wird es mir erlauben.',', wenn heute alles fertig wird.','I’ll be allowed to leave early tomorrow.'],
          ['Man wird es mir nicht erlauben.',', weil wir ein Release haben.','I won’t be allowed to leave early tomorrow.']],
      k2:[['Es wäre erlaubt, aber etwas fehlt noch.',', wenn die Tests schon grün wären.','I’d be allowed to leave early if the tests were green.','Mit „dürfte“ fragst du besonders höflich: „Dürfte ich heute früher gehen?“'],
          ['Ohne diese Hilfe wäre es verboten.',', wenn du mich nicht vertreten würdest.','I wouldn’t be allowed to leave early if you weren’t covering for me.']],
      kv:[['Es war erlaubt, aber ich habe es nicht gemacht.',', aber ich bin trotzdem geblieben.','I would have been allowed to leave early yesterday.'],
          ['Ich habe es gemacht, und das war falsch.','. Das war ein Fehler.','I shouldn’t have left early yesterday.']]},
    jobs:[
      ['Erlaubnis','Jemand oder eine Regel erlaubt es.','Hier {darf} man {parkieren}.','Es ist erlaubt.'],
      ['Verbot, mit „nicht“','Eine Regel verbietet es.','Im Treppenhaus {darf} man nicht {rauchen}.','Es ist verboten.'],
      ['Höfliche Frage','Noch höflicher mit „dürfte“.','{Darf} ich Sie kurz {stören}?','Ist das in Ordnung für Sie?'],
      ['Vermutung mit „dürfte“','Du hältst es für wahrscheinlich.','Das {dürfte} {reichen}.','Wahrscheinlich reicht es.']],
    mehr:['Die Falle mit „must not“','„You must not smoke here.“ → „Du <b>darfst</b> hier <b>nicht</b> rauchen.“<br>„Du <b>musst</b> hier <b>nicht</b> rauchen.“ → Niemand zwingt dich dazu.<br>🇨🇭 „Parkieren“ sagt man in der Schweiz, in Deutschland „parken“.']},

  {id:'muessen',inf:'müssen',kern:'Es geht nicht anders.',ich:{pr:'muss',pt:'musste',k2:'müsste'},
    reihe:'ich muss · ich musste · ich habe gemusst · ich müsste',
    cells:{
      pr:[['Es geht nicht anders.','. Mein Kind ist krank.','I have to leave early today.'],
          ['Es ist nicht nötig. Ich habe die Wahl.','. Der Termin ist verschoben.','I don’t have to leave early today.','Genauso gut: „Ich brauche heute nicht früher zu gehen.“']],
      pt:[['Es ging nicht anders.','. Mein Kind war krank.','I had to leave early yesterday.'],
          ['Es war nicht nötig.','. Der Termin war verschoben.','I didn’t have to leave early yesterday.']],
      pf:[['Es ging nicht anders.',', weil mein Kind krank war.','I had to leave early yesterday.','Trotz „gehen“ steht hier „haben“, denn das Hilfsverb gehört zu „müssen“.'],
          ['Es war nicht nötig.',', weil der Termin verschoben war.','I didn’t have to leave early yesterday.']],
      f1:[['Es wird nicht anders gehen.','. Um fünf kommt der Handwerker.','I’ll have to leave early tomorrow.'],
          ['Es wird nicht nötig sein.',', wenn der Termin verschoben wird.','I won’t have to leave early tomorrow.']],
      k2:[['Es wäre nötig, aber wahrscheinlich klappt es nicht.',', aber ich schaffe es nicht.','I really ought to leave early today.','„Ich müsste“ klingt weicher als „ich muss“.'],
          ['Es wäre nicht nötig, wenn etwas anders wäre.',', wenn die Kita länger offen wäre.','I wouldn’t have to leave early if the nursery were open longer.']],
      kv:[['Es war nötig, aber ich habe es nicht gemacht.','. So habe ich den Arzttermin verpasst.','I should have left early yesterday (I needed to).'],
          ['Ich habe es gemacht, aber es war nicht nötig.','. Der Termin ist ausgefallen.','I needn’t have left early yesterday.']]},
    jobs:[
      ['Notwendigkeit oder Pflicht','Es gibt keine andere Möglichkeit.','Ich {muss} die Steuererklärung {abgeben}.','Es ist Pflicht.'],
      ['Keine Pflicht, mit „nicht“','Du hast die Wahl.','Du {musst} nicht {warten}.','Du brauchst nicht zu warten.'],
      ['Vermutung, fast sicher','Du siehst klare Hinweise.','Sie {muss} krank {sein}.','Ich bin fast sicher, dass sie krank ist.']],
    mehr:['muss oder soll?','„Ich <b>muss</b> zum Arzt.“ → Es geht nicht anders.<br>„Ich <b>soll</b> zum Arzt.“ → Jemand hat es mir gesagt.<br>„Ich <b>sollte</b> zum Arzt.“ → Es wäre besser.']},

  {id:'sollen',inf:'sollen',kern:'Jemand anders will es.',ich:{pr:'soll',pt:'sollte',k2:'sollte'},
    reihe:'ich soll · ich sollte · ich habe gesollt · ich sollte',
    cells:{
      pr:[['Jemand anders will das.','. Meine Ärztin hat es gesagt.','I’m supposed to leave early today.'],
          ['Jemand anders will, dass ich bleibe.','. Mein Chef braucht mich noch.','I’m not supposed to leave early today.']],
      pt:[['Jemand wollte das. Ob ich gegangen bin, ist offen.',', aber dann kam ein Notfall dazwischen.','I was supposed to leave early yesterday.'],
          ['Jemand wollte, dass ich bleibe.','. Mein Chef brauchte mich noch.','I wasn’t supposed to leave early yesterday.']],
      pf:[['Jemand wollte das.',', aber es hat nicht geklappt.','I was supposed to leave early yesterday.','Sehr selten. Sag lieber: „Ich sollte gestern früher gehen.“'],
          ['Jemand wollte, dass ich bleibe.',', weil mein Chef mich noch gebraucht hat.','I wasn’t supposed to leave early yesterday.','Sehr selten. Sag lieber: „Ich sollte gestern nicht früher gehen.“']],
      f1:[{none:'„Werde … sollen“ sagt fast niemand. Für die Zukunft reicht das Präsens:',alt:'Ich {soll} morgen früher {gehen}.'},
          {none:'„Werde … sollen“ sagt fast niemand. Für die Zukunft reicht das Präsens:',alt:'Ich {soll} morgen nicht früher {gehen}.'}],
      k2:[['Es wäre besser. Das ist ein Rat, hier an mich selbst.','. Ich bin total müde.','I should leave early today.','Das englische „should“ heißt „sollte“, nicht „soll“.'],
          ['Es wäre keine gute Idee.','. Das macht einen schlechten Eindruck.','I shouldn’t leave early today.']],
      kv:[['Es wäre besser gewesen, aber ich habe es nicht gemacht.','. Jetzt bin ich erkältet.','I should have left early yesterday.'],
          ['Ich habe es gemacht, aber es war keine gute Idee.','. Das hat einen schlechten Eindruck gemacht.','I shouldn’t have left early yesterday.']]},
    jobs:[
      ['Auftrag von jemandem','Der Wunsch kommt von einer anderen Person.','Ich {soll} Sie von Frau Meier {grüßen}.','Frau Meier hat mich darum gebeten.'],
      ['Frage nach einem Wunsch','Du bietest etwas an.','{Soll} ich das Fenster {aufmachen}?','Möchtest du das?'],
      ['Rat mit „sollte“','Es wäre gut oder besser.','Du {solltest} mehr {schlafen}.','Ich rate es dir.'],
      ['Gerücht','Du hast es gehört, weißt es aber nicht selbst.','Das neue Restaurant {soll} gut {sein}.','Man sagt, dass es gut ist.']],
    mehr:['Zweimal „sollte“','Präteritum und Konjunktiv II sehen gleich aus. Nur die Situation hilft:<br>„Ich <b>sollte</b> gestern um acht dort sein.“ → Das war der Auftrag.<br>„Ich <b>sollte</b> mehr Sport machen.“ → Das wäre gut für mich.']},

  {id:'wollen',inf:'wollen',kern:'Ich habe es fest vor.',ich:{pr:'will',pt:'wollte',k2:'wollte'},
    reihe:'ich will · ich wollte · ich habe gewollt · ich wollte',
    cells:{
      pr:[['Das ist mein Plan oder mein Wille.','. Ich habe Konzertkarten.','I want to leave early today.','Das englische „will“ ist Zukunft. Das deutsche „will“ ist ein Wille.'],
          ['Ich habe keine Lust dazu.','. Es ist gerade so spannend.','I don’t want to leave early today.']],
      pt:[['Das war mein Plan.',', aber dann klingelte das Telefon.','I wanted to leave early yesterday.'],
          ['Ich hatte keine Lust dazu.','. Es war gerade so spannend.','I didn’t want to leave early yesterday.']],
      pf:[['Das war mein Plan.',', aber dann hat das Telefon geklingelt.','I wanted to leave early yesterday.'],
          ['Ich hatte keine Lust dazu.',', weil es gerade so spannend war.','I didn’t want to leave early yesterday.']],
      f1:[{none:'Möglich, aber selten. Für einen Plan reicht das Präsens:',alt:'Ich {will} morgen früher {gehen}.'},
          {none:'Möglich, aber selten. Für einen Plan reicht das Präsens:',alt:'Ich {will} morgen nicht früher {gehen}.'}],
      k2:[{none:'Der Konjunktiv II von „wollen“ sieht aus wie das Präteritum: „wollte“. Einen Wunsch sagt man lieber so:',alt:'Ich {würde} heute gern früher {gehen}.'},
          {none:'Der Konjunktiv II von „wollen“ sieht aus wie das Präteritum: „wollte“. Sag lieber:',alt:'Ich {würde} heute lieber nicht früher {gehen}.'}],
      kv:[{none:'„Hätte … gehen wollen“ sagt man selten. Einen Wunsch von gestern sagst du so:',alt:'Ich {wäre} gestern gern früher {gegangen}.'},
          {none:'„Hätte … gehen wollen“ sagt man selten. Sag lieber:',alt:'Ich {wäre} gestern lieber nicht früher {gegangen}.'}]},
    jobs:[
      ['Plan oder Wille','Du hast es dir fest vorgenommen.','Wir {wollen} im Mai {umziehen}.','Wir haben es vor.'],
      ['Vorschlag','„Wollen wir …?“ klingt freundlich und locker.','{Wollen} wir zusammen Mittag {essen}?','Hast du Lust?'],
      ['Höflich mit „wollte“','Die Vergangenheit macht die Bitte weicher.','Ich {wollte} Sie kurz etwas {fragen}.','Ich möchte Sie etwas fragen.'],
      ['Behauptung mit Zweifel','Jemand sagt es über sich selbst, aber du glaubst es nicht ganz.','Er {will} nichts davon {gewusst haben}.','Er behauptet, dass er nichts wusste.']],
    mehr:['Die Falle mit „will“','„I will call you.“ → „Ich <b>rufe</b> dich an.“<br>„Ich <b>will</b> dich anrufen.“ → I want to call you.<br>Bitten mit „ich will“ klingen schnell unhöflich. Nimm „ich möchte“ oder „ich hätte gern“.']},

  {id:'moechten',inf:'möchten',kern:'Ein höflicher Wunsch.',ich:{pr:'möchte',pt:'wollte',k2:'möchte'},
    reihe:'ich möchte · ich wollte · ich habe gewollt',
    cells:{
      pr:[['Ein höflicher Wunsch.','. Geht das?','I’d like to leave early today.'],
          ['Ein höfliches Nein.','. Ich habe noch viel zu tun.','I’d rather not leave early today.']],
      pt:[{none:'„Möchte“ hat keine Vergangenheit. Nimm „wollte“:',alt:'Ich {wollte} gestern früher {gehen}.'},
          {none:'„Möchte“ hat keine Vergangenheit. Nimm „wollte“:',alt:'Ich {wollte} gestern nicht früher {gehen}.'}],
      pf:[{none:'„Möchte“ hat kein Perfekt. Nimm „wollen“:',alt:'Ich {habe} gestern früher {gehen wollen}.'},
          {none:'„Möchte“ hat kein Perfekt. Nimm „wollen“:',alt:'Ich {habe} gestern nicht früher {gehen wollen}.'}],
      f1:[{none:'„Möchte“ passt auch für die Zukunft:',alt:'Ich {möchte} morgen früher {gehen}.'},
          {none:'„Möchte“ passt auch für die Zukunft:',alt:'Ich {möchte} morgen nicht früher {gehen}.'}],
      k2:[{none:'„Möchte“ ist selbst schon ein Konjunktiv II, nämlich von „mögen“. Genauso höflich:',alt:'Ich {würde} heute gern früher {gehen}.'},
          {none:'„Möchte“ ist selbst schon ein Konjunktiv II, nämlich von „mögen“. Genauso höflich:',alt:'Ich {würde} heute lieber nicht früher {gehen}.'}],
      kv:[{none:'Einen Wunsch von gestern sagst du so:',alt:'Ich {wäre} gestern gern früher {gegangen}.'},
          {none:'Einen Wunsch von gestern sagst du so:',alt:'Ich {wäre} gestern lieber nicht früher {gegangen}.'}]},
    jobs:[
      ['Höflicher Wunsch mit „möchte“','So bestellst du und bittest um etwas.','Ich {möchte} bitte {zahlen}.','Ich würde gern zahlen.'],
      ['Etwas gern haben mit „mag“','Ohne zweites Verb, nur mit einem Nomen.','Ich {mag} den Zürichsee im Sommer.','Er gefällt mir.'],
      ['Zugeben mit „mag sein“','Vielleicht stimmt es, aber du hast Zweifel.','Das {mag} {sein}, aber es ist zu teuer.','Vielleicht, aber …']],
    mehr:['mochte oder möchte?','„Ich <b>mochte</b> ihn sofort.“ → Vergangenheit von „mögen“: Er war mir gleich sympathisch.<br>„Ich <b>möchte</b> ihn sprechen.“ → Ein Wunsch, jetzt.']}
];

const extra={id:'brauchen',inf:'nicht brauchen … zu',kern:'Es ist nicht nötig.',
  reihe:'ich brauche nicht zu … · ich brauchte nicht zu … · ich habe nicht zu … brauchen',
  jobs:[
    ['Keine Pflicht','Dasselbe wie „nicht müssen“.','Du {brauchst} nicht {zu warten}.','Du musst nicht warten.'],
    ['Nur eine Kleinigkeit, mit „nur“','Mehr ist nicht nötig.','Sie {brauchen} hier nur {zu unterschreiben}.','Sie müssen nur unterschreiben.']],
  mehr:['Mit oder ohne „zu“?','Im Gespräch hörst du oft „Du brauchst nicht warten“. Schreib es lieber mit „zu“.<br>Ohne „nicht“, „kein“ oder „nur“ geht es nicht. Dann heißt es: „Du <b>musst</b> warten.“']};

const guesses=[
  {id:'muss',v:'muss',p:95,n:'Ich bin fast sicher.',jetzt:['Nina {muss} im Büro {sein}.','Ihre Jacke hängt dort.'],frueher:['Nina {muss} im Büro {gewesen sein}.','Ihr Kaffee stand noch auf dem Tisch.']},
  {id:'muesste',v:'müsste',p:85,n:'Eigentlich ja, so erwarte ich es.',jetzt:['Nina {müsste} im Büro {sein}.','Sie fängt um acht an, und jetzt ist es neun.'],frueher:['Nina {müsste} im Büro {gewesen sein}.','Laut Kalender hatte sie dort einen Termin.']},
  {id:'duerfte',v:'dürfte',p:75,n:'Wahrscheinlich.',jetzt:['Nina {dürfte} im Büro {sein}.','Um diese Zeit ist sie meistens da.'],frueher:['Nina {dürfte} im Büro {gewesen sein}.','Freitags war sie meistens da.']},
  {id:'koennte',v:'könnte / kann',p:45,n:'Vielleicht.',jetzt:['Nina {könnte} im Büro {sein}.','Oder sie arbeitet heute zu Hause.'],frueher:['Nina {könnte} im Büro {gewesen sein}.','Oder sie war beim Kunden.']},
  {id:'kannnicht',v:'kann nicht',p:3,n:'Das halte ich für unmöglich.',jetzt:['Nina {kann} nicht im Büro {sein}.','Ich habe sie gerade am Bahnhof gesehen.'],frueher:['Nina {kann} nicht im Büro {gewesen sein}.','Das Gebäude war geschlossen.']},
  {id:'soll',v:'soll',p:null,n:'Das habe ich gehört.',jetzt:['Nina {soll} im Büro {sein}.','Das hat mir Jonas erzählt.'],frueher:['Nina {soll} im Büro {gewesen sein}.','Das hat mir Jonas erzählt.']},
  {id:'will',v:'will',p:null,n:'Das sagt sie selbst, aber ich habe Zweifel.',jetzt:['Nina {will} eine Expertin für Datenbanken {sein}.','Aber sie kennt nicht einmal die Grundlagen.'],frueher:['Nina {will} im Büro {gewesen sein}.','Aber niemand hat sie dort gesehen.']}
];

const drills=[
  {id:'loesen',from:'Wir {können} das Problem nicht {lösen}.',tip:'können: konnte, gekonnt, könnte',
    to:{pt:'Wir {konnten} das Problem nicht {lösen}.',pf:'Wir {haben} das Problem nicht {lösen können}.',f1:'Wir {werden} das Problem nicht {lösen können}.',k2:'Wir {könnten} das Problem nicht {lösen}.',kv:'Wir {hätten} das Problem nicht {lösen können}.'}},
  {id:'warten',from:'Der Kunde {muss} lange {warten}.',tip:'müssen: musste, gemusst, müsste',
    to:{pt:'Der Kunde {musste} lange {warten}.',pf:'Der Kunde {hat} lange {warten müssen}.',f1:'Der Kunde {wird} lange {warten müssen}.',k2:'Der Kunde {müsste} lange {warten}.',kv:'Der Kunde {hätte} lange {warten müssen}.'}},
  {id:'sagen',from:'Du {darfst} das niemandem {sagen}.',tip:'dürfen: durfte, gedurft, dürfte',
    to:{pt:'Du {durftest} das niemandem {sagen}.',pf:'Du {hast} das niemandem {sagen dürfen}.',f1:'Du {wirst} das niemandem {sagen dürfen}.',k2:'Du {dürftest} das niemandem {sagen}.',kv:'Du {hättest} das niemandem {sagen dürfen}.'}},
  {id:'gehen',from:'Ich {muss} zum Arzt {gehen}.',tip:'Das Hilfsverb gehört zum Modalverb, also steht auch bei „gehen“ immer „haben“: Ich habe gehen müssen.',
    to:{pt:'Ich {musste} zum Arzt {gehen}.',pf:'Ich {habe} zum Arzt {gehen müssen}.',f1:'Ich {werde} zum Arzt {gehen müssen}.',k2:'Ich {müsste} zum Arzt {gehen}.',kv:'Ich {hätte} zum Arzt {gehen müssen}.'}},
  {id:'anrufen',from:'Sie {können} mich jederzeit {anrufen}.',tip:'Trennbare Verben bleiben im Infinitiv zusammen: anrufen können.',
    to:{pt:'Sie {konnten} mich jederzeit {anrufen}.',pf:'Sie {haben} mich jederzeit {anrufen können}.',f1:'Sie {werden} mich jederzeit {anrufen können}.',k2:'Sie {könnten} mich jederzeit {anrufen}.',kv:'Sie {hätten} mich jederzeit {anrufen können}.'}},
  {id:'testen',from:'Ihr {sollt} zuerst alles {testen}.',tip:'Bei „sollen“ sehen Präteritum und Konjunktiv II gleich aus: ihr solltet.',
    to:{pt:'Ihr {solltet} zuerst alles {testen}.',k2:'Ihr {solltet} zuerst alles {testen}.',kv:'Ihr {hättet} zuerst alles {testen sollen}.'}},
  {id:'bern',from:'Nina {will} nach Bern {fahren}.',tip:'„Fahren“ bildet das Perfekt sonst mit „sein“. Mit Modalverb heißt es aber: Sie hat fahren wollen.',
    to:{pt:'Nina {wollte} nach Bern {fahren}.',pf:'Nina {hat} nach Bern {fahren wollen}.'}},
  {id:'kaffee',from:'Ich {möchte} einen Kaffee {trinken}.',tip:'„Möchte“ hat keine Vergangenheit. Nimm „wollen“.',
    to:{pt:'Ich {wollte} einen Kaffee {trinken}.'}},
  {id:'brauchen',from:'Du {brauchst} nicht {zu kommen}.',tip:'„Brauchen“ mit „zu“ verhält sich wie ein Modalverb: Du hast nicht zu kommen brauchen.',
    to:{pt:'Du {brauchtest} nicht {zu kommen}.',pf:'Du {hast} nicht {zu kommen brauchen}.',f1:'Du {wirst} nicht {zu kommen brauchen}.',kv:'Du {hättest} nicht {zu kommen brauchen}.'}},
  {id:'weil',from:'…, weil ich nicht {kommen kann}.',tip:'Im Nebensatz steht „habe“ oder „hätte“ vor den zwei Infinitiven: weil ich nicht habe kommen können.',
    to:{pt:'…, weil ich nicht {kommen konnte}.',pf:'…, weil ich nicht {habe kommen können}.',k2:'…, weil ich nicht {kommen könnte}.',kv:'…, weil ich nicht {hätte kommen können}.'}},
  {id:'allein-kann',from:'Ich {kann} das nicht.',tip:'Ohne zweites Verb gibt es ein normales Partizip: Ich habe das nicht gekonnt.',
    to:{pt:'Ich {konnte} das nicht.',pf:'Ich {habe} das nicht {gekonnt}.'}},
  {id:'allein-will',from:'Er {will} das nicht.',tip:'Ohne zweites Verb gibt es ein normales Partizip: Er hat das nicht gewollt.',
    to:{pt:'Er {wollte} das nicht.',pf:'Er {hat} das nicht {gewollt}.'}}
];

const cases=[
  {id:'museum',sit:'Im Museum ist Fotografieren verboten. Was sagst du deinem Freund?',ok:'Du darfst hier nicht fotografieren.',
    no:['Du musst hier nicht fotografieren.','Du willst hier nicht fotografieren.'],why:'Ein Verbot heißt „nicht dürfen“. „Du musst nicht“ bedeutet nur, dass es keine Pflicht ist.'},
  {id:'abwasch',sit:'Dein Gast will beim Abwasch helfen. Das ist nett, aber nicht nötig. Was sagst du?',ok:'Du musst mir nicht helfen.',
    no:['Du darfst mir nicht helfen.','Du kannst mir nicht helfen.'],why:'Nicht nötig = „nicht müssen“. „Du darfst nicht“ wäre ein Verbot und klingt unfreundlich.'},
  {id:'rueckruf',sit:'Lena hat angerufen und möchte, dass Jonas sich meldet. Was richtest du Jonas aus?',ok:'Du sollst Lena zurückrufen.',
    no:['Du willst Lena zurückrufen.','Du darfst Lena zurückrufen.'],why:'Der Wunsch kommt von einer anderen Person: „sollen“.'},
  {id:'husten',sit:'Deine Freundin hustet seit zwei Wochen. Du findest einen Arztbesuch sinnvoll. Was rätst du ihr?',ok:'Du solltest zum Arzt gehen.',
    no:['Du sollst zum Arzt gehen.','Du darfst zum Arzt gehen.'],why:'Ein Rat steht im Konjunktiv II: „sollte“. „Du sollst“ heißt, dass jemand anders es von ihr verlangt.'},
  {id:'espresso',sit:'Du bist im Café und bestellst höflich. Was sagst du?',ok:'Ich möchte einen Espresso, bitte.',
    no:['Ich will einen Espresso!','Ich soll einen Espresso trinken.'],why:'„Ich möchte“ ist höflich, „ich will“ klingt fordernd. „Ich soll“ heißt: Jemand anders will das.'},
  {id:'kuchen',sit:'Gestern hattest du Lust auf Kuchen, aber er war schon weg. Was erzählst du?',ok:'Ich wollte ein Stück Kuchen, aber es gab keinen mehr.',
    no:['Ich möchte ein Stück Kuchen, aber es gibt keinen mehr.','Ich mochte den Kuchen, aber er war zu süß.'],why:'„Möchte“ hat keine Vergangenheit, deshalb „wollte“. „Mochte“ kommt von „mögen“ und heißt: Er hat mir geschmeckt.'},
  {id:'heimweg',sit:'Gestern Nacht fuhr kein Zug mehr. Du hast im Hotel geschlafen. Was erzählst du?',ok:'Ich konnte nicht nach Hause fahren.',
    no:['Ich könnte nicht nach Hause fahren.','Ich musste nicht nach Hause fahren.'],why:'Vergangenheit ohne Umlaut: „konnte“. „Könnte“ ist nur eine Vorstellung, und „musste nicht“ heißt: Es war nicht nötig.'},
  {id:'kino',sit:'Du machst einen lockeren Vorschlag für heute Abend. Was sagst du?',ok:'Wir könnten ins Kino gehen.',
    no:['Wir konnten ins Kino gehen.','Wir mussten ins Kino gehen.'],why:'Ein Vorschlag steht im Konjunktiv II, mit Umlaut: „könnten“. Die anderen Sätze erzählen von früher.'},
  {id:'testen',sit:'Der Server ist ausgefallen, weil ihr nicht getestet habt. Was sagst du im Rückblick?',ok:'Wir hätten vorher testen sollen.',
    no:['Wir hätten vorher nicht testen sollen.','Wir werden vorher testen müssen.'],why:'„Hätte … sollen“: Es wäre besser gewesen, aber es ist nicht passiert.'},
  {id:'ausschlafen',sit:'Du hattest gestern frei, bist aber um sechs aufgestanden. Ausschlafen war möglich. Was sagst du?',ok:'Ich hätte ausschlafen können.',
    no:['Ich konnte ausschlafen.','Ich kann ausschlafen.'],why:'Es war möglich, ist aber nicht passiert: „hätte … können“. „Ich konnte ausschlafen“ heißt, dass du lange geschlafen hast.'},
  {id:'analle',sit:'Du hast eine vertrauliche E-Mail an alle geschickt. Das war ein Fehler. Was sagst du?',ok:'Ich hätte sie nicht an alle schicken dürfen.',
    no:['Ich durfte sie nicht an alle schicken.','Ich hätte sie nicht an alle schicken müssen.'],why:'Du hast etwas Falsches gemacht: „hätte … nicht … dürfen“. „Hätte nicht … müssen“ heißt nur: Es war nicht nötig.'},
  {id:'zuviel',sit:'Du hast für zehn Leute gekocht, aber nur drei sind gekommen. Was sagst du?',ok:'Ich hätte nicht so viel kochen müssen.',
    no:['Ich hätte mehr kochen müssen.','Ich musste nicht kochen.'],why:'Du hast es gemacht, aber es war nicht nötig: „hätte nicht … müssen“. „Ich musste nicht kochen“ sagst du eher, wenn du gar nicht gekocht hast.'},
  {id:'hilfe',sit:'Du bittest deine Nachbarin höflich um Hilfe mit einem Schrank. Was sagst du?',ok:'Könnten Sie mir kurz helfen?',
    no:['Konnten Sie mir kurz helfen?','Müssen Sie mir kurz helfen?'],why:'Höfliche Bitte = Konjunktiv II mit Umlaut: „könnten“. „Konnten Sie …?“ fragt nach der Vergangenheit.'},
  {id:'meeting',sit:'Im Meeting möchtest du sehr höflich zu Wort kommen. Was sagst du?',ok:'Dürfte ich kurz etwas dazu sagen?',
    no:['Durfte ich kurz etwas dazu sagen?','Musste ich kurz etwas dazu sagen?'],why:'„Dürfte ich …?“ ist die höflichste Frage nach einer Erlaubnis. „Durfte“ ist Vergangenheit.'},
  {id:'freiwillig',sit:'Die Sitzung ist für dich nicht wichtig. Was sagt deine Chefin?',ok:'Sie brauchen morgen nicht zu kommen.',
    no:['Sie dürfen morgen nicht kommen.','Sie können morgen nicht kommen.'],why:'„Nicht brauchen … zu“ = nicht nötig. „Sie dürfen nicht“ wäre ein Verbot.'},
  {id:'licht',sit:'Im Büro brennt Licht, und Ninas Jacke hängt da. Du bist fast sicher. Was sagst du?',ok:'Nina muss noch da sein.',
    no:['Nina musste noch da sein.','Nina soll noch da sein.'],why:'Klare Hinweise → „muss“ als Vermutung. „Musste“ erzählt von einer Pflicht, „soll“ gibt etwas weiter, das du nur gehört hast.'},
  {id:'kantine',sit:'Du warst noch nie in der neuen Kantine, aber alle erzählen Gutes. Was sagst du?',ok:'Die neue Kantine soll gut sein.',
    no:['Die neue Kantine will gut sein.','Die neue Kantine darf gut sein.'],why:'Was andere erzählen, gibst du mit „sollen“ weiter: Man sagt, dass sie gut ist.'},
  {id:'mailnie',sit:'Ein Kollege behauptet, dass deine E-Mail nie angekommen ist. Du glaubst ihm nicht ganz. Was sagst du?',ok:'Er will meine E-Mail nie bekommen haben.',
    no:['Er wollte meine E-Mail nie bekommen.','Er durfte meine E-Mail nie bekommen.'],why:'„Will … bekommen haben“: Er behauptet es, und du zweifelst. „Wollte nie bekommen“ hieße: Er hatte keine Lust darauf.'},
  {id:'krankgewesen',sit:'Nina hat gestern auf nichts geantwortet. Du bist fast sicher, dass sie krank war. Was sagst du?',ok:'Sie muss krank gewesen sein.',
    no:['Sie musste krank sein.','Sie muss krank sein.'],why:'Vermutung über gestern: „muss“ bleibt im Präsens, und das Ende zeigt die Vergangenheit: „gewesen sein“.'},
  {id:'paket',sit:'Das Paket ist unterwegs. Wahrscheinlich kommt es morgen. Was sagst du?',ok:'Es dürfte morgen ankommen.',
    no:['Es darf morgen ankommen.','Es durfte gestern ankommen.'],why:'„Dürfte“ heißt hier „wahrscheinlich“. „Darf“ wäre eine Erlaubnis für das Paket.'},
  {id:'fuehrerausweis',sit:'Du hast heute die Fahrprüfung bestanden. Ab jetzt ist es erlaubt! Was rufst du?',ok:'Ich darf jetzt Auto fahren!',
    no:['Ich muss jetzt Auto fahren!','Ich soll jetzt Auto fahren!'],why:'Erlaubnis → „dürfen“. „Müssen“ wäre eine Pflicht, „sollen“ der Auftrag von jemandem.'}
];

const meanings=[
  {id:'mussnicht',q:'Du musst nicht kommen.',ok:'Du kannst selbst entscheiden.',no:['Es ist verboten.','Es ist sehr wichtig, dass du kommst.'],
    why:'„Nicht müssen“ = es ist nicht nötig. Das englische „must not“ ist etwas anderes: „nicht dürfen“.'},
  {id:'darfnicht',q:'Sie dürfen hier nicht parkieren.',ctx:'auf einem Schild',ok:'Es ist verboten.',no:['Es ist nicht nötig.','Es gibt keinen freien Platz.'],
    why:'„Nicht dürfen“ ist immer ein Verbot. Kein freier Platz wäre: „Sie können hier nicht parkieren.“'},
  {id:'gruessen',q:'Ich soll dich von Lena grüßen.',ok:'Lena hat mich darum gebeten.',no:['Lena ist nicht mehr da.','Es wäre besser, wenn ich Lena grüße.'],
    why:'„Sollen“ zeigt, dass der Wunsch von einer anderen Person kommt.'},
  {id:'kuendigen',q:'Ich will kündigen.',ok:'Ich habe es fest vor.',no:['Meine Firma hat mir gekündigt.','Meine Chefin verlangt es von mir.'],
    why:'„Wollen“ ist der eigene Wille. Es ist kein Futur wie das englische „will“.'},
  {id:'lesen',q:'Er konnte schon mit vier Jahren lesen.',ok:'Mit vier hat er schon gelesen.',no:['Mit vier war es ihm nicht erlaubt.','Mit vier hätte er es lernen können, hat es aber nicht getan.'],
    why:'„Konnte“ ohne Umlaut ist eine echte Fähigkeit in der Vergangenheit.'},
  {id:'koennteloesen',q:'Er könnte das Problem lösen.',ok:'Vielleicht löst er es, aber noch ist nichts passiert.',no:['Er hat es gelöst.','Er hat es versucht und nicht geschafft.'],
    why:'„Könnte“ mit Umlaut ist nur eine Möglichkeit.'},
  {id:'haetteloesen',q:'Er hätte das Problem lösen können.',ok:'Es war möglich, aber er hat es nicht gelöst.',no:['Er hat es gelöst.','Er löst es vielleicht morgen.'],
    why:'„Hätte … können“: Die Chance war da und ist vorbei.'},
  {id:'haettesollen',q:'Du hättest mich anrufen sollen.',ok:'Du hast nicht angerufen, und das war nicht gut.',no:['Du hast angerufen, und das war nicht nötig.','Ruf mich bitte heute noch an!'],
    why:'„Hätte … sollen“ ist ein Vorwurf oder ein Bedauern: Es wäre besser gewesen.'},
  {id:'haettemuessen',q:'Du hättest nicht anrufen müssen.',ok:'Du hast angerufen, aber es war nicht nötig.',no:['Du hast nicht angerufen.','Du hast angerufen, und das war verboten.'],
    why:'Mit „nicht“ dreht sich alles um: Es ist passiert, war aber nicht nötig. Verboten wäre „hättest nicht … dürfen“.'},
  {id:'geruecht',q:'Die Firma soll nach Zug umziehen.',ctx:'Kaffeepause: „Hast du schon gehört?“',ok:'Man erzählt es, aber sicher ist es nicht.',no:['Die Firma ist schon umgezogen.','Ich verlange das von der Firma.'],
    why:'„Sollen“ gibt hier ein Gerücht weiter.'},
  {id:'gefunden',q:'Er will den Fehler sofort gefunden haben.',ok:'Er behauptet es, aber ich habe Zweifel.',no:['Er plant, den Fehler bald zu finden.','Ich weiß sicher, dass er ihn gefunden hat.'],
    why:'„Will“ + „gefunden haben“: Es geht um früher, also ist es kein Plan, sondern eine Behauptung.'},
  {id:'homeoffice',q:'Sie muss im Homeoffice sein.',ctx:'Ihr Platz ist leer, aber sie ist online.',ok:'Ich bin fast sicher, dass sie zu Hause arbeitet.',no:['Ihr Chef hat sie nach Hause geschickt.','Ich habe es von Kollegen gehört.'],
    why:'Klare Hinweise und „muss … sein“: eine Vermutung, fast sicher.'},
  {id:'homeoffice2020',q:'Sie musste im Homeoffice arbeiten.',ctx:'Es geht um das Jahr 2020.',ok:'Sie hatte keine Wahl.',no:['Ich vermute, dass sie zu Hause war.','Sie hatte Lust dazu.'],
    why:'„Musste“ ist eine echte Pflicht in der Vergangenheit. Eine Vermutung wäre: „Sie muss im Homeoffice gewesen sein.“'},
  {id:'reichen',q:'Das dürfte reichen.',ok:'Wahrscheinlich ist es genug.',no:['Es ist erlaubt.','Es ist auf keinen Fall genug.'],
    why:'„Dürfte“ ohne Bitte heißt „wahrscheinlich“.'},
  {id:'stimmen',q:'Das kann nicht stimmen!',ok:'Ich bin sicher, dass es falsch ist.',no:['Vielleicht stimmt es.','Es ist verboten.'],
    why:'„Kann nicht“ als Vermutung heißt: Das ist unmöglich.'},
  {id:'mochte',q:'Ich mochte den neuen Chef sofort.',ok:'Er war mir gleich sympathisch.',no:['Ich will sofort mit ihm sprechen.','Ich wollte selbst Chef werden.'],
    why:'„Mochte“ ist die Vergangenheit von „mögen“. Mit Umlaut wäre es ein Wunsch: „Ich möchte …“'},
  {id:'umdrei',q:'Ich sollte ihn um drei am Bahnhof treffen.',ctx:'„… aber er ist nicht gekommen.“',ok:'So war es abgemacht.',no:['Das wäre morgen eine gute Idee.','Ich habe ihn dort getroffen.'],
    why:'Hier ist „sollte“ Präteritum: Es war der Plan. Ob es passiert ist, sagt das Wort nicht.'},
  {id:'mehrschlafen',q:'Ich sollte mehr schlafen.',ok:'Es wäre besser für mich.',no:['Früher habe ich mehr geschlafen.','Mein Arzt hat es gestern erlaubt.'],
    why:'Hier ist „sollte“ Konjunktiv II: ein guter Rat an sich selbst.'}
];

function sentence(verb,form,neg){
  const f=forms.find(x=>x.id===form), inf=verb.inf, mid=' '+f.day+(neg?' nicht':'')+' früher ';
  return {pr:()=>'Ich {'+verb.ich.pr+'}'+mid+'{gehen}.',pt:()=>'Ich {'+verb.ich.pt+'}'+mid+'{gehen}.',k2:()=>'Ich {'+verb.ich.k2+'}'+mid+'{gehen}.',
    pf:()=>'Ich {habe}'+mid+'{gehen '+inf+'}.',f1:()=>'Ich {werde}'+mid+'{gehen '+inf+'}.',kv:()=>'Ich {hätte}'+mid+'{gehen '+inf+'}.'}[form]();
}
DG.modal={forms,verbs,extra,guesses,drills,cases,meanings,sentence};
})();
