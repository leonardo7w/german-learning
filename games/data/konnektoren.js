(()=>{
// [Konnektor, Wortstellung (null/sub/adv/inf/duo → engine ORDER), English, Satz mit ___, [falsche Antworten], Lösung (falls ≠ Konnektor), Hinweis]
// Every wrong answer must fail on meaning or on verb position — never offer a second correct one.
const C=ROWS('id','t','en','s','d','a','note');
DECK({
  id:'konnektoren', kind:'konn', tag:'Sätze verbinden',
  title:'Konnektoren',
  subtitle:'weil, deshalb, trotzdem, damit … — das Quiz fragt Bedeutung <b>und</b> Wortstellung zusammen ab. Genau das macht flüssige B2-Sätze aus.',
  browseNote:'Drei Familien, drei Wortstellungen:<br><b>Position 0</b> (und, aber, denn, oder, sondern): … denn ich <b>bin</b> krank.<br>'+
    '<b>Nebensatz</b> (weil, dass, obwohl, wenn …): … weil ich krank <b>bin</b>.<br>'+
    '<b>Position 1</b> (deshalb, trotzdem, außerdem …): … deshalb <b>bleibe</b> ich zu Hause.',
  footer:'<nav class="gamenav"><a href="index.html">← Alle Spiele</a>'+
    '<a href="../index.html">⌂ Hub</a><a href="redemittel.html">Redemittel →</a></nav>'+
    '<footer>Bereitet die Lektion zu Nebensätzen und Wortstellung vor. Regeln zum Nachlesen: '+
    '<a href="https://deutsch.lingolia.com/en/grammar">Lingolia — Grammatik</a>.</footer>',
  items:[
    ...C('Grund & Folge',[
      ['weil','sub','because','Ich bleibe heute zu Hause, ___ ich krank bin.',['denn','deshalb','trotzdem']],
      ['denn','null','because, for','Wir verschieben das Release, ___ die Tests sind noch nicht fertig.',['weil','deshalb','damit']],
      ['da','sub','since, as','___ das Büro geschlossen ist, arbeiten wir von zu Hause.',['Denn','Deshalb','Trotzdem'],'Da'],
      ['deshalb','adv','therefore, that’s why','Der Test ist rot, ___ können wir nicht deployen.',['weil','denn','obwohl']],
      ['daher','adv','hence, therefore','Die Frist ist kurz, ___ brauchen wir Hilfe.',['denn','weil','dass']],
      ['nämlich','adv','you see, namely','Ich kann nicht kommen. Ich bin ___ krank.',['denn','weil','obwohl'],undefined,'steht nie am Satzanfang, sondern nach dem Verb'],
      ['sodass','sub','so that (result)','Der Server war überlastet, ___ niemand arbeiten konnte.',['deshalb','denn','trotzdem']],
      ['folglich','adv','consequently','Der Vertrag läuft aus, ___ brauchen wir einen neuen.',['weil','denn','dass']]
    ]),
    ...C('Gegensatz',[
      ['aber','null','but','Die Lösung ist gut, ___ sie ist zu teuer.',['obwohl','trotzdem','sondern']],
      ['sondern','null','but rather','Er kommt nicht aus Deutschland, ___ aus der Schweiz.',['aber','denn','oder'],undefined,'nur nach einer Verneinung (nicht/kein … sondern)'],
      ['obwohl','sub','although','___ es regnet, fahre ich mit dem Velo zur Arbeit.',['Trotzdem','Aber','Damit'],'Obwohl'],
      ['trotzdem','adv','nevertheless, still','Das Wetter ist schlecht, ___ gehen wir wandern.',['obwohl','aber','denn']],
      ['dennoch','adv','nonetheless','Es war teuer, ___ hat es sich gelohnt.',['aber','obwohl','denn']],
      ['allerdings','adv','however, though','Die Idee ist gut, ___ fehlt uns die Zeit.',['aber','obwohl','denn']],
      ['jedoch','adv','however','Wir haben viel geschafft, ___ bleiben einige Punkte offen.',['aber','obwohl','weil']],
      ['dagegen','adv','by contrast, on the other hand','Er arbeitet gern im Büro, ich ___ lieber zu Hause.',['sondern','obwohl','denn'],undefined,'steht oft direkt nach dem Subjekt'],
      ['stattdessen','adv','instead','Er kam nicht zur Sitzung, ___ schickte er eine E-Mail.',['sondern','anstatt','weil']]
    ]),
    ...C('Zeit',[
      ['wenn','sub','when, whenever, if','___ du Zeit hast, können wir kurz telefonieren.',['Als','Ob','Dann'],'Wenn'],
      ['als','sub','when (once, in the past)','___ ich nach Zürich gezogen bin, kannte ich niemanden.',['Wenn','Wann','Ob'],'Als','Nebensatz → Verb ans Ende · nur für einmalige Ereignisse in der Vergangenheit'],
      ['während','sub','while','___ das Skript läuft, schreibe ich die Dokumentation.',['Trotzdem','Danach','Denn'],'Während'],
      ['bevor','sub','before','Bitte prüfe den Code, ___ du ihn hochlädst.',['vorher','danach','denn']],
      ['nachdem','sub','after','___ wir den Fehler gefunden hatten, war alles einfach.',['Danach','Dann','Vorher'],'Nachdem'],
      ['bis','sub','until','Wir warten, ___ alle da sind.',['ob','denn','dann']],
      ['seitdem','sub','since (time)','___ ich in Zürich wohne, fahre ich kein Auto mehr.',['Bis','Danach','Denn'],'Seitdem'],
      ['sobald','sub','as soon as','Ich melde mich, ___ ich mehr weiß.',['dann','denn','sofort']],
      ['solange','sub','as long as','___ die Tests rot sind, gehen wir nicht live.',['Dann','Inzwischen','Denn'],'Solange'],
      ['danach','adv','afterwards','Zuerst testen wir, ___ gehen wir live.',['nachdem','bevor','denn']],
      ['inzwischen','adv','in the meantime','Hol du schon mal Kaffee, ___ starte ich den Rechner.',['während','bis','weil']]
    ]),
    ...C('Ziel, Bedingung & Art',[
      ['damit','sub','so that (purpose)','Ich schreibe es auf, ___ ich es nicht vergesse.',['denn','deshalb','dann']],
      ['um … zu','inf','in order to','Ich lerne Deutsch, ___ in Zürich besser zurechtzukommen.',['damit','für','dass'],'um'],
      ['ohne … zu','inf','without …ing','Er ging nach Hause, ___ etwas zu sagen.',['weil','dass','damit'],'ohne'],
      ['statt … zu','inf','instead of …ing','___ lange E-Mails zu schreiben, ruf ihn einfach an.',['Damit','Dass','Weil'],'Statt'],
      ['falls','sub','in case, if','___ etwas unklar ist, melden Sie sich bitte.',['Ob','Dann','Sonst'],'Falls'],
      ['sonst','adv','otherwise','Wir müssen los, ___ verpassen wir den Zug.',['weil','wenn','damit']],
      ['indem','sub','by (doing)','Man lernt eine Sprache, ___ man sie täglich spricht.',['dadurch','denn','deshalb']],
      ['soweit','sub','as far as','___ ich weiß, ist das Ticket schon erledigt.',['Denn','Dann','Trotzdem'],'Soweit']
    ]),
    ...C('Inhalt & Ergänzung',[
      ['dass','sub','that','Ich glaube, ___ wir mehr Zeit brauchen.',['ob','denn','deshalb']],
      ['ob','sub','whether, if','Ich weiß nicht, ___ er heute kommt.',['wenn','als','denn']],
      ['und','null','and','Ich schreibe den Code ___ mein Kollege testet ihn.',['weil','damit','trotzdem']],
      ['oder','null','or','Rufst du mich an, ___ soll ich dir schreiben?',['weil','sondern','dass']],
      ['außerdem','adv','besides, in addition','Das Tool ist langsam, ___ ist es zu teuer.',['weil','dass','sondern']],
      ['übrigens','adv','by the way','___ kommt morgen ein neuer Kollege.',['Weil','Dass','Obwohl'],'Übrigens']
    ]),
    ...C('Zweiteilige Konnektoren',[
      ['entweder … oder','duo','either … or','Entweder nehmen wir den Zug, ___ wir fahren mit dem Auto.',['noch','sondern','als auch'],'oder'],
      ['weder … noch','duo','neither … nor','Ich habe weder Zeit ___ Lust.',['oder','und','sondern'],'noch'],
      ['sowohl … als auch','duo','both … and','Sie spricht sowohl Deutsch ___ Französisch.',['sondern auch','noch','oder'],'als auch'],
      ['nicht nur … sondern auch','duo','not only … but also','Das ist nicht nur schnell, ___ sicher.',['als auch','aber','noch'],'sondern auch'],
      ['zwar … aber','duo','admittedly … but','Das Tool ist zwar teuer, ___ es spart viel Zeit.',['sondern','obwohl','trotzdem'],'aber'],
      ['je … desto','duo','the more … the more','Je mehr ich übe, ___ besser werde ich.',['dann','als','so'],'desto','je + Nebensatz (Verb am Ende), desto + Komparativ + Verb'],
      ['einerseits … andererseits','duo','on the one hand … on the other','Einerseits ist die Cloud bequem, ___ macht sie uns abhängig.',['sondern','als auch','oder'],'andererseits']
    ])
  ].map(it=>({...it,q:it.id}))
});
})();
