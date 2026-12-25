/* The practice stops in the order of the lessons. Read by training.js; the hub and the link boxes in the lessons show the same stops.
     n lesson · z part of the course · f lesson file · t practice topic (data/training/<t>.js, missing = only other games) · name, ic, d
     c number of exercises per level · lt short name of the lesson · more other games that fit: [page, name] */
DG.kurs={
teile:[[1,'Fälle &amp; Endungen'],[2,'Präpositionen'],[3,'Verben: Grundlagen'],[4,'Verben: Aufbau'],[5,'Verben: Richtung C1']],
stops:[
  {n:1,z:1,f:'0001-the-four-cases',t:'faelle',name:'Die vier Fälle',ic:'🧭',d:'Wer, wen, wem, wessen',c:[8,8,8],lt:'Die vier Fälle',more:[['gender.html','Der · Die · Das'],['blitz.html','Artikel-Blitz']]},
  {n:2,z:1,f:'0002-prepositions-and-cases',t:'wechsel',name:'Wohin oder wo?',ic:'🔀',d:'Akkusativ oder Dativ nach der Präposition',c:[8,8,8],lt:'Präpositionen'},
  {n:3,z:1,f:'0003-adjective-endings',name:'Adjektivendungen',lt:'Adjektivendungen',more:[['endungen.html','🎯 Endungs-Trainer']]},
  {n:4,z:1,f:'0004-determiners-der-ein-words',t:'artikel',name:'Artikelwörter',ic:'🏷️',d:'dieser, jeder, kein, mein in allen Fällen',c:[8,8,8],lt:'Artikelwörter'},
  {n:5,z:1,f:'0005-mixed-review-cases-endings',name:'Gemischte Wiederholung',lt:'Gemischte Wiederholung',more:[['challenge.html','📅 Tages-Challenge']]},
  {n:6,z:2,f:'0006-wo-und-wohin',t:'wohin',name:'in, nach, zu, an, auf',ic:'📍',d:'Welche Präposition passt zu welchem Ort?',c:[11,12,11],lt:'Wo &amp; wohin'},
  {n:7,z:2,f:'0007-woher-aus-von',t:'woher',name:'aus oder von',ic:'🔙',d:'Woher kommst du gerade?',c:[10,12,11],lt:'Woher: aus &amp; von'},
  {n:8,z:2,f:'0008-hin-und-her',t:'hinher',name:'hin und her',ic:'🚪',d:'hinein, heraus, raus, rein, draußen',c:[10,12,11],lt:'hin &amp; her'},
  {n:9,z:2,f:'0009-weg-und-lage',t:'weg',name:'Weg und Lage',ic:'🗺️',d:'durch, über, um, an … vorbei, gegenüber',c:[11,12,11],lt:'Weg &amp; Lage'},
  {n:10,z:2,f:'0010-zeit-praepositionen',t:'zeit',name:'Zeit',ic:'🕗',d:'um, am, im, seit, vor, ab, bis',c:[10,12,11],lt:'Zeit-Präpositionen'},
  {n:11,z:2,f:'0011-grund-und-zweck',t:'grund',name:'Grund und Zweck',ic:'💡',d:'aus, vor, wegen, trotz, zum, beim',c:[10,12,11],lt:'Grund &amp; Zweck',more:[['konnektoren.html','Konnektoren']]},
  {n:12,z:2,f:'0012-feste-ausdruecke',t:'fest',name:'Feste Ausdrücke',ic:'🧷',d:'im Internet, auf Deutsch, zu Fuß',c:[10,12,11],lt:'Feste Ausdrücke'},
  {n:13,z:2,f:'0013-formelle-praepositionen',t:'formell',name:'Formelle Präpositionen',ic:'📄',d:'aufgrund, laut, gemäß, hinsichtlich',c:[10,12,11],lt:'Formelle Präpositionen'},
  {n:14,z:3,f:'0014-perfekt-praeteritum',name:'Perfekt &amp; Präteritum',lt:'Perfekt &amp; Präteritum',more:[['perfekt.html','⏳ Perfekt &amp; Präteritum'],['tresor.html','🔐 Verb-Tresor']]},
  {n:15,z:3,f:'0015-trennbare-verben',t:'trennbar',name:'Trennbare Verben',ic:'✂️',d:'anrufen, verstehen, umfahren',c:[8,8,8],lt:'Trennbare Verben'},
  {n:16,z:3,f:'0016-reflexive-verben',t:'reflexiv',name:'Reflexive Verben',ic:'🪞',d:'mich oder mir, sich oder ihn',c:[8,8,8],lt:'Reflexive Verben'},
  {n:17,z:3,f:'0017-imperativ',t:'imperativ',name:'Auffordern und bitten',ic:'📣',d:'Komm! Kommt! Könnten Sie …?',c:[8,8,8],lt:'Imperativ'},
  {n:18,z:4,f:'0018-zeitformen-im-vergleich',name:'Zeitformen im Vergleich',lt:'Zeitformen',more:[['zeitmaschine.html','🕰️ Zeitmaschine']]},
  {n:19,z:4,f:'0019-modalverben-im-vergleich',name:'Modalverben im Vergleich',lt:'Modalverben',more:[['modalverben.html','🎛️ Modal-Mischpult']]},
  {n:20,z:4,f:'0020-verben-mit-praeposition',t:'darauf',name:'darauf, worauf, auf ihn',ic:'🔗',d:'Verben mit Präposition: Sache oder Person?',c:[8,8,8],lt:'Verben mit Präposition',more:[['verb-prepositions.html','Verben + Präpositionen']]},
  {n:21,z:4,f:'0021-infinitiv-mit-zu',t:'zu',name:'Infinitiv mit „zu“',ic:'🧵',d:'um … zu, ohne … zu, oder gar kein „zu“',c:[8,8,8],lt:'Infinitiv mit „zu“',more:[['satzbau.html','Satzbau']]},
  {n:22,z:4,f:'0022-bedingungen',t:'wenn',name:'Bedingungen',ic:'🔮',d:'wenn ich habe, hätte, gehabt hätte',c:[8,8,8],lt:'Bedingungen',more:[['tresor.html','Verb-Tresor: Konjunktiv II']]},
  {n:23,z:4,f:'0023-wuensche-und-als-ob',t:'wunsch',name:'Wünsche und „als ob“',ic:'🌠',d:'Hätte ich doch …! Er tut, als ob …',c:[8,8,8],lt:'Wünsche &amp; „als ob“'},
  {n:24,z:4,f:'0024-passiv',t:'passiv',name:'Passiv',ic:'🏗️',d:'wird, wurde, ist … worden',c:[8,8,8],lt:'Passiv'},
  {n:25,z:5,f:'0025-passiv-alternativen',t:'passiv2',name:'Passiv-Alternativen',ic:'⚙️',d:'lässt sich, ist zu, -bar',c:[8,8,8],lt:'Passiv-Alternativen'},
  {n:26,z:5,f:'0026-nomen-verb-verbindungen',t:'nomenverb',name:'Nomen-Verb-Verbindungen',ic:'🤝',d:'eine Entscheidung treffen, in Frage kommen',c:[8,8,8],lt:'Nomen-Verb-Verbindungen',more:[['redemittel.html','Redemittel fürs Büro']]},
  {n:27,z:5,f:'0027-partizipien-als-adjektive',t:'partizip',name:'Partizipien als Adjektive',ic:'🎞️',d:'die steigenden und die gestiegenen Preise',c:[8,8,8],lt:'Partizipien'},
  {n:28,z:5,f:'0028-indirekte-rede',t:'indirekt',name:'Indirekte Rede',ic:'🗞️',d:'Er sagt, er habe nichts gewusst',c:[8,8,8],lt:'Indirekte Rede',more:[['story.html','Entscheide dich!']]}
]};
