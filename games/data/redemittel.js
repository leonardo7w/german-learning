(()=>{
// [id, Satz mit ___, Lösung, [falsche Antworten], English, Hinweis?]
const R=ROWS('id','q','a','d','en','note');
DECK({
  id:'redemittel', kind:'cloze', tag:'Sätze fürs Büro',
  title:'Redemittel fürs Büro',
  subtitle:'Ganze Sätze statt einzelner Wörter: Meetings, E-Mails, Standup und die festen Nomen-Verb-Verbindungen, die B2 von B1 trennen.',
  browseNote:'<b>Nomen-Verb-Verbindungen</b> kann man nicht wörtlich aus dem Englischen übersetzen: '+
    '„to make a decision“ = eine Entscheidung <b>treffen</b>, nicht „machen“. Lern sie als ganzen Ausdruck.',
  footer:'<nav class="gamenav"><a href="index.html">← Alle Spiele</a>'+
    '<a href="../index.html">⌂ Hub</a><a href="schweiz.html">Schweiz-Wortschatz →</a></nav>'+
    '<footer>Die Gruppe „Nomen-Verb-Verbindungen“ gehört zu <a href="../lessons/0049-nomen-verb-verbindungen.html">Lektion „Nomen-Verb-Verbindungen“</a>. Tipp: Such dir vor dem nächsten Meeting zwei Sätze aus — und benutz sie wirklich.</footer>',
  items:[
    ...R('Nomen-Verb-Verbindungen',[
      ['entscheidung','Wir müssen heute eine Entscheidung ___.','treffen',['nehmen','machen','geben'],'We have to make a decision today.'],
      ['verfuegung','Der neue Server steht ab Montag zur ___.','Verfügung',['Vorstellung','Möglichkeit','Ordnung'],'The new server will be available from Monday.'],
      ['frage-stellen','Darf ich Ihnen eine Frage ___?','stellen',['fragen','machen','sagen'],'May I ask you a question?'],
      ['antrag','Ich muss bei der Gemeinde einen Antrag ___.','stellen',['fragen','nehmen','treffen'],'I have to submit an application to the municipality.'],
      ['rolle','Die Kosten spielen dabei eine wichtige ___.','Rolle',['Sache','Frage','Stelle'],'Costs play an important role here.'],
      ['verantwortung','Wer übernimmt die ___ für das Projekt?','Verantwortung',['Verfügung','Antwort','Meinung'],'Who is taking responsibility for the project?'],
      ['bescheid','Bitte geben Sie mir bis Freitag ___.','Bescheid',['Wissen','Ahnung','Rede'],'Please let me know by Friday.'],
      ['in-frage','Das kommt für uns leider nicht in ___.','Frage',['Antwort','Meinung','Rede'],'Unfortunately that is out of the question for us.'],
      ['wert-legen','Wir legen großen ___ auf gute Dokumentation.','Wert',['Preis','Sinn','Grund'],'We attach great importance to good documentation.'],
      ['ruecksicht','Bitte nehmen Sie ___ auf die Nachbarn.','Rücksicht',['Vorsicht','Acht','Respekt'],'Please be considerate of the neighbours.'],
      ['massnahmen','Wir müssen schnell Maßnahmen ___.','ergreifen',['nehmen','begreifen','geben'],'We have to take action quickly.'],
      ['in-kauf','Dafür nehmen wir höhere Kosten in ___.','Kauf',['Preis','Geld','Wert'],'In return we accept higher costs.'],
      ['stellung','Könnten Sie dazu kurz Stellung ___?','nehmen',['geben','machen','sagen'],'Could you briefly comment on that?'],
      ['muehe','Gib dir bitte ___ bei der Präsentation.','Mühe',['Arbeit','Kraft','Sorge'],'Please make an effort with the presentation.'],
      ['in-betrieb','Das neue System geht morgen in ___.','Betrieb',['Arbeit','Werk','Dienstag'],'The new system goes into operation tomorrow.'],
      ['kompromiss','Am Ende haben wir einen Kompromiss ___.','gefunden',['genommen','gestellt','gewonnen'],'In the end we found a compromise.'],
      ['zur-sprache','Ich möchte ein heikles Thema zur Sprache ___.','bringen',['nehmen','stellen','geben'],'I would like to raise a sensitive topic.'],
      ['sinn','Das macht leider keinen ___.','Sinn',['Zweck','Grund','Wert'],'Unfortunately that makes no sense.'],
      ['anderer-meinung','In diesem Punkt bin ich anderer ___.','Meinung',['Sinn','Idee','Gedanke'],'On this point I have a different opinion.'],
      ['termin','Haben Sie schon einen Termin ___?','vereinbart',['gefragt','gestellt','bestellt'],'Have you already made an appointment?'],
      ['gruende','Sie hat aus persönlichen ___ gekündigt.','Gründen',['Sachen','Ursachen','Fragen'],'She resigned for personal reasons.']
    ]),
    ...R('Im Meeting',[
      ['zurueckstellen','Können wir diesen Punkt kurz ___?','zurückstellen',['zurückrufen','aufstehen','abstellen'],'Can we park this point for a moment?'],
      ['ansprechen','Ich würde gern noch einen Punkt ___.','ansprechen',['aussprechen','versprechen','widersprechen'],'I would like to raise one more point.'],
      ['unterbrechen','Entschuldigung, darf ich Sie kurz ___?','unterbrechen',['abbrechen','zerbrechen','aufbrechen'],'Sorry, may I interrupt you briefly?'],
      ['protokoll','Wer schreibt heute ___?','Protokoll',['Programm','Rechnung','Tagesordnung'],'Who is taking the minutes today?'],
      ['zusammenfassen','Lassen Sie mich das kurz ___.','zusammenfassen',['anfassen','auffassen','umfassen'],'Let me briefly summarise that.'],
      ['anders-sehen','Das sehe ich etwas ___.','anders',['andere','anderes','verschieden'],'I see that a bit differently.'],
      ['erlaeutern','Können Sie das bitte etwas genauer ___?','erläutern',['erleben','erlauben','erledigen'],'Could you explain that in a bit more detail?'],
      ['einverstanden','Sind alle damit ___?','einverstanden',['verstanden','verständlich','verstehen'],'Does everyone agree with that?'],
      ['in-der-zeit','Wir liegen gut in der ___.','Zeit',['Frist','Uhr','Stunde'],'We are well on schedule.'],
      ['naechster-punkt','Kommen wir zum nächsten ___ auf der Tagesordnung.','Punkt',['Platz','Ort','Teil'],'Let’s move on to the next item on the agenda.'],
      ['wort-geben','Ich gebe das ___ an Frau Meier weiter.','Wort',['Gespräch','Ohr','Gesicht'],'I’ll hand over to Ms Meier.'],
      ['dagegen-sprechen','Was spricht ___ diese Lösung?','gegen',['ohne','um','bei'],'What are the arguments against this solution?'],
      ['im-kreis','Wir drehen uns im ___.','Kreis',['Rad','Ring','Bogen'],'We are going round in circles.'],
      ['beim-thema','Bleiben wir bitte beim ___.','Thema',['Titel','Sinn','Ziel'],'Let’s stay on topic, please.'],
      ['meiner-meinung','Meiner Meinung ___ brauchen wir mehr Zeit.','nach',['zu','von','mit'],'In my opinion we need more time.'],
      ['auf-den-punkt','Du hast es genau auf den Punkt ___.','gebracht',['gegeben','gestellt','genommen'],'You put it in a nutshell.']
    ]),
    ...R('E-Mails',[
      ['sehr-geehrte','Sehr ___ Damen und Herren','geehrte',['liebe','gute','hohe'],'Dear Sir or Madam'],
      ['rueckmeldung','Vielen Dank für Ihre schnelle ___.','Rückmeldung',['Rückfahrt','Rücksicht','Rückseite'],'Thank you for your quick reply.'],
      ['im-anhang','Im ___ finden Sie die gewünschten Unterlagen.','Anhang',['Anfang','Eingang','Umgang'],'Please find the requested documents attached.'],
      ['rueckfragen','Für ___ stehe ich Ihnen gern zur Verfügung.','Rückfragen',['Rücksichten','Rückwege','Rückseiten'],'I am happy to answer any questions.'],
      ['bezug','Ich beziehe mich ___ unser Telefonat von gestern.','auf',['an','über','zu'],'I am referring to our phone call yesterday.'],
      ['freue-mich-auf','Ich freue mich ___ Ihre Antwort.','auf',['an','für','zu'],'I look forward to your reply.'],
      ['gruesse','Mit freundlichen ___','Grüßen',['Grüße','Gruß','Wünsche'],'Kind regards','In der Schweiz üblicher: „Freundliche Grüsse“'],
      ['zuschicken','Könnten Sie mir bitte die Datei ___?','zuschicken',['verschicken','abschicken','einschicken'],'Could you please send me the file?'],
      ['verschieben','Leider muss ich unseren Termin ___.','verschieben',['abschieben','unterschreiben','beschreiben'],'Unfortunately I have to postpone our appointment.'],
      ['spaete-antwort','Bitte entschuldigen Sie die späte ___.','Antwort',['Frage','Uhr','Rede'],'Apologies for the late reply.'],
      ['in-kopie','Ich setze Herrn Keller in ___.','Kopie',['Anhang','Papier','Betreff'],'I am copying in Mr Keller.'],
      ['im-voraus','Vielen Dank im ___.','Voraus',['Vorteil','Vorfeld','Vorrat'],'Thank you in advance.'],
      ['wie-besprochen','Wie ___ schicke ich Ihnen die Offerte.','besprochen',['versprechen','gesprächig','gesagten'],'As discussed, I am sending you the quote.','die Offerte (CH) = das Angebot']
    ]),
    ...R('Standup & Technik',[
      ['behoben','Gestern habe ich den Fehler ___.','behoben',['gehoben','erhoben','angehoben'],'Yesterday I fixed the bug.'],
      ['blockiert','Ich komme nicht weiter, ich bin ___.','blockiert',['geschlossen','besetzt','verboten'],'I’m stuck, I’m blocked.'],
      ['tritt-auf','Der Fehler tritt nur in der Produktion ___.','auf',['an','vor','zu'],'The bug only occurs in production.'],
      ['entkoppeln','Wir sollten die beiden Dienste voneinander ___.','entkoppeln',['verkuppeln','ankoppeln','koppeln'],'We should decouple the two services.'],
      ['schwer-zu-warten','Der alte Code ist schwer zu ___.','warten',['erwarten','abwarten','beantworten'],'The old code is hard to maintain.','warten + Akk (ohne „auf“) = to maintain'],
      ['unterschaetzt','Wir haben den Aufwand ___.','unterschätzt',['unterschieden','unterbrochen','unterschrieben'],'We underestimated the effort.'],
      ['in-arbeit','Das Feature ist noch in ___.','Arbeit',['Werk','Tätigkeit','Beruf'],'The feature is still in progress.'],
      ['schritt','Die Umstellung läuft Schritt ___ Schritt.','für',['auf','nach','zu'],'The migration is proceeding step by step.'],
      ['umsetzen','Das lässt sich leicht ___.','umsetzen',['absetzen','aussetzen','versetzen'],'That is easy to implement.'],
      ['nachteile','Was sind die Vor- und ___ dieser Lösung?','Nachteile',['Rückteile','Unterteile','Gegenteile'],'What are the pros and cons of this solution?'],
      ['ausgefallen','Der Server ist heute Nacht ___.','ausgefallen',['eingefallen','aufgefallen','durchgefallen'],'The server went down last night.'],
      ['gesunken','Die Antwortzeiten sind deutlich ___.','gesunken',['versunken','gesungen','verschwunden'],'Response times have dropped significantly.'],
      ['zustaendig','Wer ist für diese Schnittstelle ___?','zuständig',['selbstständig','vollständig','umständlich'],'Who is responsible for this interface?'],
      ['auf-dem-laufenden','Halt mich bitte auf dem ___.','Laufenden',['Neuesten','Aktuellen','Letzten'],'Please keep me up to date.'],
      ['im-griff','Keine Sorge, wir haben das im ___.','Griff',['Finger','Arm','Fuß'],'Don’t worry, we have it under control.']
    ]),
    ...R('Telefon & Small Talk',[
      ['wiederholen','Könnten Sie das bitte ___?','wiederholen',['wiedersehen','wiederfinden','zurückholen'],'Could you repeat that, please?'],
      ['verbinde','Einen Moment, ich ___ Sie.','verbinde',['binde','verbiete','verliere'],'One moment, I’ll put you through.'],
      ['ausrichten','Kann ich ihm etwas ___?','ausrichten',['aufrichten','einrichten','unterrichten'],'Can I give him a message?'],
      ['akustisch','Ich habe Sie akustisch nicht ___.','verstanden',['gestanden','bestanden','entstanden'],'Sorry, I didn’t catch that.'],
      ['etwas-vor','Haben Sie am Wochenende etwas ___?','vor',['an','auf','aus'],'Do you have any plans for the weekend?'],
      ['wie-lange-schon','Wie lange ___ Sie schon in Zürich?','leben',['lebten','gelebt','lebt'],'How long have you been living in Zurich?','schon/seit + Präsens — nicht Perfekt wie im Englischen'],
      ['duzen','Wir können uns gern ___.','duzen',['dulden','duschen','danken'],'We’re welcome to call each other “du”.'],
      ['daumen','Ich drücke dir die ___!','Daumen',['Finger','Hände','Augen'],'Fingers crossed for you!'],
      ['egal','Mir ist es ___, wann wir anfangen.','egal',['gleichzeitig','gleichmäßig','einig'],'I don’t mind when we start.'],
      ['keine-ahnung','Davon habe ich leider keine ___.','Ahnung',['Idee','Meinung','Wissen'],'I’m afraid I have no idea about that.'],
      ['langsamer','Könnten Sie bitte etwas ___ sprechen?','langsamer',['langsam','langsame','am langsamsten'],'Could you speak a bit more slowly, please?'],
      ['hochdeutsch','Könnten Sie bitte ___ mit mir sprechen?','Hochdeutsch',['Hochdeutsche','hochdeutscher','auf Hochdeutsche'],'Could you speak Standard German with me, please?']
    ])
  ]
});
})();
