(()=>{
/* Irregular verbs for games/tresor.html, sorted by vowel pattern (family = one vault door).

   One verb = [infinitive, English, auxiliary, forms, extra or 0, …sentences]
     infinitive  "teil|nehmen" separable, "ver+sprechen" not separable. Without forms the verb takes everything from
                 its base verb, which must stand above it. That is the point of the game: know one, get the others.
     auxiliary   "hat/ist" = both are right (sitzen, stehen, liegen: "ist" in Switzerland)
     forms       'er-form Präteritum Partizip / wrong er-forms / wrong Präteritum / wrong Partizip'
                 The wrong forms are the other dial positions: real mistakes that are not correct in that place.
     extra       note = shown when the safe is open · eg = context that rules the other auxiliary out ·
                 why = reason for "sein" (m Bewegung, c Veränderung, x lernen) · tip = clues for the three dials where no
                 family helps · sich = reflexive
     sentence    'p' Präsens, 't' Präteritum, 'f' Perfekt + sentence, the {gaps} have to be typed, "/" = both are right
   The id is the infinitive (ae/oe/ue/ss). Ids are permanent, they carry the progress. */
const FAMILIES=[
{id:'i-a-o',name:'i – a – o',like:['gewinnen','beginnen'],
 rule:'Eine kleine Familie: Im Stamm steht ‑nn- oder ‑mm-.',
 gold:['Wie gewonnen, so zerronnen.','Was man schnell und leicht gewinnt, verliert man oft genauso schnell wieder.'],
 verbs:[
  ['beginnen','to begin','hat','beginnt begann begonnen / begannt begint / beginnte begannt begonn / beginnt begannen',0,
   't Das Projekt {begann} mit einer einfachen Skizze.','f Beeil dich, der Film {hat} schon {begonnen}!'],
  ['gewinnen','to win','hat','gewinnt gewann gewonnen / gewannt gewint / gewinnte gewannt gewonn / gewinnt gewannen',0,
   't Die Schweiz {gewann} das Spiel mit 2:1.','f {Hast} du schon einmal im Lotto {gewonnen}?'],
  ['schwimmen','to swim','ist','schwimmt schwamm geschwommen / schwammt schwimt / schwimmte schwammt schwomm / geschwimmt geschwammen',{why:'m',eg:'ans Ufer'},
   't Letzten Sommer {schwamm} sie jeden Morgen im Zürichsee.','f Gestern {bin/habe} ich einen Kilometer {geschwommen}.']
 ]},
{id:'i-a-u',name:'i – a – u',like:['trinken','singen'],
 rule:'Erkennungszeichen: Im Stamm steht ‑nd-, ‑ng- oder ‑nk-, zum Beispiel finden, singen, trinken.',
 gold:['Wer sucht, der findet.','Wer sich Mühe gibt und nicht aufgibt, hat am Ende Erfolg.'],
 verbs:[
  ['finden','to find','hat','findet fand gefunden / findt fandet / findete fandt fund / gefindet gefanden',0,
   't Nach langer Suche {fand} sie endlich eine Wohnung.','f {Habt} ihr den Fehler schon {gefunden}?'],
  ['statt|finden','to take place','hat','',0,
   't Die Sitzung {fand} gestern online {statt}.','f Das Konzert {hat} trotz des Regens {stattgefunden}.'],
  ['trinken','to drink','hat','trinkt trank getrunken / trankt trink / trinkte trankt trunk / getrinkt getranken',0,
   't Nach der Sitzung {tranken} wir noch einen Kaffee.','f Heute {habe} ich schon vier Tassen Kaffee {getrunken}.'],
  ['singen','to sing','hat','singt sang gesungen / sangt sing / singte sangt sung / gesingt gesangen',0,
   't Auf der Weihnachtsfeier {sang} sogar der Chef ein Lied.','f Früher {hat} sie in einem Chor {gesungen}.'],
  ['klingen','to sound','hat','klingt klang geklungen / klangt kling / klingte klangt klung / geklingt geklangen',0,
   't Der Vorschlag {klang} gut, war aber zu teuer.','f Am Telefon {hat} er sehr müde {geklungen}.'],
  ['springen','to jump','ist','springt sprang gesprungen / sprangt spring / springte sprangt sprung / gespringt gesprangen',{why:'m',eg:'ins Wasser'},
   't Die Katze {sprang} auf den Tisch und warf die Tasse um.','f Im Sommer {sind} wir jeden Abend in den See {gesprungen}.'],
  ['sinken','to sink, fall','ist','sinkt sank gesunken / sankt sink / sinkte sankt sunk / gesinkt gesanken',{why:'m'},
   't In der Nacht {sank} die Temperatur unter null Grad.','f Die Zinsen {sind} seit Januar leicht {gesunken}.'],
  ['gelingen','to succeed (+Dat)','ist','gelingt gelang gelungen / gelangt geling / gelingte gelangte gelung / gelingt gelangen',{why:'c'},
   't Erst beim dritten Versuch {gelang} uns das Update.','f Der Kuchen {ist} dir wirklich gut {gelungen}.'],
  ['verschwinden','to disappear','ist','verschwindet verschwand verschwunden / verschwindt verschwandet / verschwindete verschwandt verschwund / verschwindet verschwanden',{why:'c'},
   't Nach dem Neustart {verschwand} die Fehlermeldung.','f Mein Schlüssel {ist} schon wieder {verschwunden}.'],
  ['verbinden','to connect','hat','verbindet verband verbunden / verbindt verbandet / verbindete verbandt verbund / verbindet verbanden',0,
   't Der Kollege am Telefon {verband} mich mit der Buchhaltung.','f Ich {habe} den Drucker mit dem Laptop {verbunden}.'],
  ['zwingen','to force','hat','zwingt zwang gezwungen / zwangt zwing / zwingte zwangt zwung / gezwingt gezwangen',0,
   't Der Nebel {zwang} uns zur Umkehr.','f Niemand {hat} dich {gezwungen}, das zu unterschreiben.']
 ]},
{id:'ei-ie',name:'ei – ie – ie',like:['schreiben','bleiben'],
 rule:'Aus ei wird ie, und zwar zweimal: Die beiden Buchstaben tauschen einfach den Platz.',
 gold:['Wer schreibt, der bleibt.','Was man aufschreibt, geht nicht verloren. Das sagt man gern, wenn jemand das Protokoll führt.'],
 verbs:[
  ['schreiben','to write','hat','schreibt schrieb geschrieben / schriebt schreib / schreibte schriebt schrib / geschreibt geschreiben',0,
   't Sie {schrieb} mir gestern eine lange Nachricht.','f {Hast} du das Protokoll schon {geschrieben}?'],
  ['unter+schreiben','to sign','hat','',0,
   't Er {unterschrieb} den Mietvertrag, ohne ihn zu lesen.','f {Haben} Sie das Formular schon {unterschrieben}?'],
  ['bleiben','to stay','ist','bleibt blieb geblieben / bliebt bleib / bleibte bliebt blib / gebleibt gebleiben',{why:'x'},
   't Wegen des Regens {blieben} wir am Sonntag zu Hause.','f Im Juli {bin} ich drei Wochen in Zürich {geblieben}.'],
  ['entscheiden','to decide','hat','entscheidet entschied entschieden / entscheidt entschiedet / entscheidete entschiedete entschid / entscheidet entscheiden',0,
   't Das Team {entschied} sich am Ende für die einfachere Lösung.','f Der Bundesrat {hat} gestern noch nichts {entschieden}.'],
  ['vermeiden','to avoid','hat','vermeidet vermied vermieden / vermeidt vermiedet / vermeidete vermiedete vermid / vermeidet vermeiden',0,
   't Mit dem neuen Test {vermieden} wir viele Fehler.','f Zum Glück {haben} wir einen längeren Ausfall {vermieden}.'],
  ['steigen','to climb, rise','ist','steigt stieg gestiegen / stiegt steig / steigte stiegt stig / gesteigt gesteigen',{why:'m'},
   't Im letzten Jahr {stiegen} die Mieten um drei Prozent.','f Die Strompreise {sind} schon wieder {gestiegen}.'],
  ['ein|steigen','to get on, board','ist','',{why:'m'},
   't In Bern {stieg} eine ganze Schulklasse {ein}.','f Ich {bin} aus Versehen in den falschen Zug {eingestiegen}.'],
  ['um|steigen','to change (trains), switch','ist','',{why:'m'},
   't Wir {stiegen} in Olten {um} und waren um neun in Basel.','f Das ganze Team {ist} auf Linux {umgestiegen}.'],
  ['scheinen','to shine, seem','hat','scheint schien geschienen / schient schein / scheinte schient schin / gescheint gescheinen',0,
   't Gestern {schien} den ganzen Tag die Sonne.','f Im Tessin {hat} gestern die Sonne {geschienen}.'],
  ['leihen','to lend, borrow','hat','leiht lieh geliehen / lieht leih / leihte lieht lih / geleiht geleihen',0,
   't Meine Nachbarin {lieh} mir ihr Velo für das Wochenende.','f Wem {hast} du mein Buch {geliehen}?'],
  ['verzeihen','to forgive (+Dat)','hat','verzeiht verzieh verziehen / verzieht verzeih / verzeihte verzieht verzog / verzieht verzeihen',0,
   't Sie {verzieh} ihm den Fehler sofort.','f {Hast} du ihr das endlich {verziehen}?'],
  ['beweisen','to prove','hat','beweist bewies bewiesen / beweißt bewiest / beweiste bewiest bewis / beweist beweisen',{note:'Präsens mit s: beweist. Die Form „weißt“ mit ß kommt von wissen.'},
   't Der Test {bewies}, dass der Fehler im Cache lag.','f Die Studie {hat} das Gegenteil {bewiesen}.'],
  ['überweisen','to transfer (money)','hat','überweist überwies überwiesen / überweißt überwiest / überweiste überwiest überwis / überweist überweisen',{note:'Präsens mit s: überweist. Die Form „weißt“ mit ß kommt von wissen.'},
   't Er {überwies} die Miete einen Tag zu spät.','f Ich {habe} das Geld gestern {überwiesen}.']
 ]},
{id:'ei-i',name:'ei – i – i',like:['schneiden','greifen'],
 rule:'Aus ei wird ein kurzes i. Danach steht oft ein doppelter Konsonant: schnitt, griff, litt.',
 gold:['Wenn zwei sich streiten, freut sich der Dritte.','Vom Streit zwischen zwei Leuten hat oft eine dritte Person den Vorteil.'],
 verbs:[
  ['schneiden','to cut','hat','schneidet schnitt geschnitten / schneidt schnittet / schneidete schnied schnid / geschneidet geschneiden',{note:'Aus d wird tt: schnitt, geschnitten.'},
   't Zuerst {schnitt} er das Brot, dann den Käse.','f Ich {habe} mir beim Kochen in den Finger {geschnitten}.'],
  ['vergleichen','to compare','hat','vergleicht verglich verglichen / verglicht vergleich / vergleichte verglicht vergliech / vergleicht vergleichen',0,
   't Wir {verglichen} drei Angebote und nahmen das günstigste.','f {Haben} Sie die beiden Versionen schon {verglichen}?'],
  ['streichen','to cancel, cut; paint','hat','streicht strich gestrichen / stricht streich / streichte stricht striech / gestreicht gestreichen',0,
   't Die Firma {strich} im Frühling 200 Stellen.','f Das Management {hat} unser Budget {gestrichen}.'],
  ['greifen','to grab, reach for','hat','greift griff gegriffen / grifft greif / greifte grifft grief / gegreift gegreifen',{note:'Aus f wird ff: griff, gegriffen.'},
   't Er {griff} nach seinem Handy und ging hinaus.','f Das Kind {hat} sofort nach der Schokolade {gegriffen}.'],
  ['zu|greifen','to access','hat','',0,
   't In der Nacht {griff} ein Unbekannter auf unsere Datenbank {zu}.','f Wer {hat} zuletzt auf diese Datei {zugegriffen}?'],
  ['leiden','to suffer','hat','leidet litt gelitten / leidt littet / leidete lied lid / geleidet geleiden',{note:'Aus d wird tt: litt, gelitten.'},
   't Viele Bäume {litten} im Sommer unter der Hitze.','f Er {hat} lange unter dem Lärm im Büro {gelitten}.'],
  ['streiten','to argue','hat','streitet stritt gestritten / streitt strittet / streitete striet strit / gestreitet gestreiten',{sich:1,note:'Aus t wird tt: stritt, gestritten.'},
   't Die Nachbarn {stritten} sich wochenlang über die Waschküche.','f Wir {haben} uns noch nie über Geld {gestritten}.']
 ]},
{id:'e-a-o',name:'e – a – o',like:['sprechen','helfen'],
 rule:'Die größte Familie. Im Stamm steht oft ‑ch-, ‑l-, ‑m- oder ‑r-. Im Präsens wird aus e meist ein i: er spricht, sie hilft.',
 gold:['Versprochen ist versprochen.','Was man versprochen hat, muss man auch tun.'],
 verbs:[
  ['sprechen','to speak','hat','spricht sprach gesprochen / sprecht sprächt / sprechte spracht sproch / gesprecht gesprachen',0,
   'p Meine Chefin {spricht} fünf Sprachen.','t Auf der Konferenz {sprach} er über sichere Software.','f Ich {habe} gestern mit dem Vermieter {gesprochen}.'],
  ['ver+sprechen','to promise','hat','',0,
   'p Die Werbung {verspricht} mehr, als das Produkt kann.','f Du {hast} mir {versprochen}, pünktlich zu sein!'],
  ['wider+sprechen','to contradict (+Dat)','hat','',0,
   'p Sie {widerspricht} dem Chef nur selten.','t Niemand {widersprach} dem Vorschlag.'],
  ['brechen','to break','hat','bricht brach gebrochen / brecht brächt / brechte bracht broch / gebrecht gebrachen',{eg:'ein Versprechen'},
   'p Wer einen Vertrag {bricht}, muss oft zahlen.','f Er {hat} sich beim Skifahren das Bein {gebrochen}.'],
  ['unter+brechen','to interrupt','hat','',0,
   'p Er {unterbricht} mich in jeder Sitzung.','t Ein Feueralarm {unterbrach} die Präsentation.'],
  ['helfen','to help (+Dat)','hat','hilft half geholfen / helft hielft / helfte halft holf / gehelft gehalfen',0,
   'p {Hilft} dir jemand beim Umzug?','f Deine Erklärung {hat} mir sehr {geholfen}.'],
  ['nehmen','to take','hat','nimmt nahm genommen / nehmt nihmt / nehmte nahmt nomm / genehmt genahmen',{note:'Mit Doppel-m: nimmt, genommen. Aber: nahm.'},
   'p Er {nimmt} jeden Morgen das Tram um sieben.','t Sie {nahm} ihre Tasche und ging.'],
  ['teil|nehmen','to take part','hat','',0,
   'p Wer {nimmt} morgen an der Sitzung {teil}?','f Mehr als 300 Personen {haben} an der Umfrage {teilgenommen}.'],
  ['über+nehmen','to take on, take over','hat','',0,
   'p Ab Mai {übernimmt} Frau Keller die Leitung.','f Eine andere Firma {hat} das Projekt {übernommen}.'],
  ['ab|nehmen','to decrease, lose weight','hat','',{note:'Trotz der Veränderung mit haben: Sie hat abgenommen.'},
   'p Die Zahl der Fehler {nimmt} langsam {ab}.','f Ich {habe} seit Januar drei Kilo {abgenommen}.'],
  ['treffen','to meet','hat','trifft traf getroffen / trefft triefft / treffte traft troff / getrefft getraffen',{note:'traf mit langem a und nur einem f, sonst ff: trifft, getroffen.'},
   'p Er {trifft} sich heute mit einem Kunden.','f Ich {habe} meine Nachbarin im Lift {getroffen}.'],
  ['werfen','to throw','hat','wirft warf geworfen / werft wierft / werfte warft worf / gewerft gewarfen',0,
   'p Sie {wirft} einen letzten Blick auf den Bericht.','t Das Kind {warf} den Ball über den Zaun.'],
  ['ent+werfen','to design, draft','hat','',0,
   'p Unsere Architektin {entwirft} gerade das neue System.','f Wer {hat} dieses Logo {entworfen}?'],
  ['sterben','to die','ist','stirbt starb gestorben / sterbt stierbt / sterbte starbt storb / gesterbt gestarben',{why:'c'},
   'p Im Krimi {stirbt} am Anfang immer jemand.','t Der Schriftsteller Max Frisch {starb} 1991 in Zürich.'],
  ['bewerben','to apply (for a job)','hat','bewirbt bewarb beworben / bewerbt bewierbt / bewerbte bewarbt beworb / bewerbt bewarben',{sich:1},
   'p Sie {bewirbt} sich bei einer Bank in Zug.','f Ich {habe} mich auf drei Stellen {beworben}.'],
  ['empfehlen','to recommend','hat','empfiehlt empfahl empfohlen / empfehlt empfihlt / empfehlte empfahlt empfohl / empfehlt empfahlen',{note:'Präsens mit ie: empfiehlt.'},
   'p Was {empfiehlt} der Kellner heute?','f Ein Freund {hat} mir diesen Arzt {empfohlen}.'],
  ['gelten','to be valid, apply','hat','gilt galt gegolten / geltet giltet / geltete galtet golt / gegeltet gegalten',{note:'Präsens mit nur einem t: gilt.'},
   'p Das Ticket {gilt} nur am Wochenende.','t Früher {galt} hier Tempo 50.']
 ]},
{id:'e-a-e',name:'e – a – e',like:['lesen','sehen'],
 rule:'Das Partizip hat wieder das e vom Infinitiv. Der Stamm endet oft auf ‑s, ‑ss, ‑b oder ‑h. Im Präsens steht i oder ie: sie gibt, er liest.',
 gold:['Vergeben und vergessen.','So sagt man nach einem Streit: Ich bin dir nicht mehr böse, wir sprechen nicht mehr darüber.'],
 verbs:[
  ['lesen','to read','hat','liest las gelesen / lest ließt / leste last lies / gelest gelasen',{note:'Mit einem s: liest. „Ihr ließt“ mit ß kommt von lassen.'},
   'p Mein Sohn {liest} jeden Abend zwei Kapitel.','f {Hast} du meine E-Mail schon {gelesen}?'],
  ['geben','to give','hat','gibt gab gegeben / gebt giebt / gebte gabt gob / gegebt gegaben',0,
   'p In der Kantine {gibt} es heute Rösti.','t Gestern {gab} es am Gotthard zehn Kilometer Stau.'],
  ['aus|geben','to spend (money)','hat','',0,
   'p Er {gibt} viel Geld für Technik {aus}.','f Wie viel {habt} ihr für das neue Sofa {ausgegeben}?'],
  ['sehen','to see','hat','sieht sah gesehen / seht siht / sehte saht soh / geseht gesahen',0,
   'p Ohne Brille {sieht} er fast nichts.','f {Haben} Sie meinen Ausweis {gesehen}?'],
  ['aus|sehen','to look (like)','hat','',0,
   'p Die neue Startseite {sieht} viel besser {aus}.','t Nach der Nachtschicht {sah} er sehr müde {aus}.'],
  ['essen','to eat','hat','isst aß gegessen / esst iest / esste aßt oß / geessen gegesst',{note:'aß mit langem a. Im Partizip kommt ein g dazu: ge-g-essen.',tip:[,,'Nach „ge-“ kommt noch ein g, und am Ende steht ‑en.']},
   'p Mittags {isst} sie meistens einen Salat.','f {Hast} du schon zu Mittag {gegessen}?'],
  ['vergessen','to forget','hat','vergisst vergaß vergessen / vergesst vergießt / vergesste vergaßt vergoss / vergesst vergossen',{note:'Nicht verwechseln mit vergießen (vergoss, vergossen).'},
   'p Er {vergisst} ständig sein Passwort.','f Ich {habe} den Termin völlig {vergessen}.'],
  ['messen','to measure','hat','misst maß gemessen / messt miesst / messte maßt moss / gemesst gemaßen',0,
   'p Dieses Tool {misst} die Antwortzeit der Server.','f Wir {haben} die Ladezeit vor und nach dem Update {gemessen}.'],
  ['geschehen','to happen','ist','geschieht geschah geschehen / gescheht geschiht / geschehte geschaht geschoh / gescheht geschahen',{why:'c'},
   'p Keine Angst, dir {geschieht} nichts.','t Der Unfall {geschah} kurz nach acht Uhr.'],
  ['auf|treten','to occur, appear','ist','tritt trat getreten / tretet trittet / tretete tratet trot / getretet getraten',{why:'c',eg:'ein Fehler',note:'Kurzes i und Doppel-t: tritt auf.'},
   'p Der Fehler {tritt} nur unter Windows {auf}.','f Seit dem Update {sind} keine Probleme mehr {aufgetreten}.']
 ]},
{id:'i-a-e',name:'i/ie – a – e',like:['bitten','liegen'],
 rule:'Nur drei wichtige Verben, aber mit Verwechslungsgefahr: bitten und bieten, sitzen und setzen, liegen und legen.',
 gold:['Wie man sich bettet, so liegt man.','Man ist selbst dafür verantwortlich, wie es einem später geht.'],
 verbs:[
  ['bitten','to ask, request','hat','bittet bat gebeten / bitt bietet / bittete bot batt / gebittet geboten',{note:'Nicht verwechseln mit bieten (bot, geboten).'},
   't Er {bat} mich um ein kurzes Gespräch.','f Die Chefin {hat} uns um Geduld {gebeten}.'],
  ['sitzen','to sit','hat/ist','sitzt saß gesessen / setzt sitz / sitzte setzte saßt / gesitzt gesetzt',{note:'Nicht verwechseln mit setzen (setzte, gesetzt).'},
   't Im Zug {saß} ich neben einem alten Schulfreund.','f Wir {haben/sind} gestern bis Mitternacht auf dem Balkon {gesessen}.'],
  ['liegen','to lie, be lying','hat/ist','liegt lag gelegen / legt lieg / liegte legte lagt / geliegt gelegt',{note:'Nicht verwechseln mit legen (legte, gelegt).'},
   't Auf dem Säntis {lag} im Mai noch Schnee.','f Das Paket {hat/ist} drei Tage bei der Post {gelegen}.']
 ]},
{id:'ie-o-o',name:'ie – o – o',like:['verlieren','fliegen'],
 rule:'Infinitiv mit ie, danach zweimal o. Die wichtigste Ausnahme ist liegen (lag, gelegen).',
 gold:['Aufgeschoben ist nicht aufgehoben.','Wir machen es später, aber wir machen es. Passt zu fast jedem Release.'],
 verbs:[
  ['verlieren','to lose','hat','verliert verlor verloren / verlort verlier / verlierte verlort verlar / verliert verlieren',0,
   't Der FC Zürich {verlor} das Spiel mit 0:3.','f Ich {habe} meine Kreditkarte {verloren}.'],
  ['fliegen','to fly','ist','fliegt flog geflogen / flogt flieg / fliegte flogt flag / gefliegt gefliegen',{why:'m',eg:'nach Rom'},
   't Letztes Jahr {flog} sie zweimal nach New York.','f Wir {sind} von Zürich direkt nach Lissabon {geflogen}.'],
  ['bieten','to offer','hat','bietet bot geboten / biet bittet / bietete bat bott / gebietet gebeten',{note:'Nicht verwechseln mit bitten (bat, gebeten).'},
   't Das Hotel {bot} uns einen herrlichen Blick auf den See.','f Der alte Vertrag {hat} uns mehr Sicherheit {geboten}.'],
  ['an|bieten','to offer','hat','',0,
   't Sie {bot} mir sofort das Du {an}.','f Die Firma {hat} ihm eine Stelle in Basel {angeboten}.'],
  ['ver+bieten','to forbid','hat','',0,
   't Der Arzt {verbot} ihm das Rauchen.','f Die Verwaltung {hat} das Grillieren auf dem Balkon {verboten}.'],
  ['schließen','to close','hat','schließt schloss geschlossen / schlosst schlisst / schließte schlosst schliss / geschließt geschließen',{note:'Nach dem kurzen o steht ss: schloss, geschlossen.'},
   't Der Laden {schloss} gestern schon um fünf.','f Wer {hat} das Fenster {geschlossen}?'],
  ['ab|schließen','to complete; lock','hat','',0,
   't Im Juni {schlossen} wir das Projekt erfolgreich {ab}.','f {Hast} du die Haustür {abgeschlossen}?'],
  ['ziehen','to pull','hat','zieht zog gezogen / zogt zieh / ziehte zoh zogt / gezieht gezohen',{eg:'an der Tür',note:'Aus h wird g: zog, gezogen.'},
   't Er {zog} den Stecker, und der Bildschirm wurde schwarz.','f Der Zahnarzt {hat} mir einen Zahn {gezogen}.'],
  ['um|ziehen','to move house','ist','',{why:'m',eg:'in eine neue Wohnung'},
   't Vor zwei Jahren {zogen} wir nach Winterthur {um}.','f Unsere Abteilung {ist} in den dritten Stock {umgezogen}.'],
  ['verschieben','to postpone','hat','verschiebt verschob verschoben / verschobt verschieb / verschiebte verschobt verschab / verschiebt verschieben',0,
   't Das Team {verschob} das Release auf Montag.','f Leider {haben} sie die Sitzung schon wieder {verschoben}.'],
  ['genießen','to enjoy','hat','genießt genoss genossen / genosst genieß / genießte genosst genass / genießt genießen',{note:'Nach dem kurzen o steht ss: genoss, genossen.'},
   't Am Wochenende {genossen} wir die Ruhe in den Bergen.','f {Habt} ihr eure Ferien {genossen}?'],
  ['riechen','to smell','hat','riecht roch gerochen / rocht riech / riechte rocht rach / geriecht geriechen',0,
   't Im ganzen Haus {roch} es nach frischem Brot.','f In der Küche {hat} es komisch {gerochen}.']
 ]},
{id:'a-u-a',name:'a – u – a',like:['fahren','tragen'],
 rule:'Im Präteritum u, im Partizip wieder a. Das Präsens hat einen Umlaut: er fährt, sie trägt.',
 gold:['Wer andern eine Grube gräbt, fällt selbst hinein.','Wer anderen schaden will, schadet am Ende oft sich selbst. (graben – grub – gegraben gehört auch hierher.)'],
 verbs:[
  ['fahren','to drive, travel','ist','fährt fuhr gefahren / fahrt fehrt / fahrte fuhrt fiehr / gefahrt gefuhren',{why:'m',eg:'nach Bern',note:'Mit Akkusativobjekt steht haben: Sie hat das Auto in die Garage gefahren.'},
   'p Der letzte Bus {fährt} kurz nach Mitternacht.','f Am Samstag {sind} wir mit dem Velo nach Baden {gefahren}.'],
  ['tragen','to carry, wear','hat','trägt trug getragen / tragt tregt / tragte trugt trieg / getragt getrugen',0,
   'p Er {trägt} auch im Büro Turnschuhe.','t Zwei Männer {trugen} das Klavier in den vierten Stock.'],
  ['bei|tragen','to contribute','hat','',0,
   'p Jeder Test {trägt} zur Qualität {bei}.','f Alle {haben} zum Erfolg {beigetragen}.'],
  ['über+tragen','to transfer, broadcast','hat','',0,
   'p Das Schweizer Fernsehen {überträgt} das Spiel live.','f Das System {hat} die Daten in der Nacht {übertragen}.'],
  ['laden','to load, charge','hat','lädt lud geladen / läd lädet / lädte ludet lied / geladet geluden',{note:'Präsens mit d und t: lädt.'},
   'p Die Seite {lädt} heute sehr langsam.','f Ich {habe} das Handy über Nacht {geladen}.'],
  ['ein|laden','to invite','hat','',0,
   'p Sie {lädt} jedes Jahr das ganze Team zum Grillieren {ein}.','f Wir {haben} die neuen Nachbarn zum Apéro {eingeladen}.'],
  ['hoch|laden','to upload','hat','',0,
   'p Er {lädt} die Bilder gerade {hoch}.','t Sie {lud} die Unterlagen einen Tag vor der Frist {hoch}.'],
  ['schlagen','to beat, hit','hat','schlägt schlug geschlagen / schlagt schlegt / schlagte schlugt schlieg / geschlagt geschlugen',0,
   'p Das Herz {schlägt} beim Sport schneller.','t Basel {schlug} Bern im Finale mit 3:1.'],
  ['vor|schlagen','to suggest','hat','',0,
   'p Was {schlägt} die Architektin {vor}?','t Er {schlug} eine kurze Pause {vor}.','f Ich {habe} zwei Varianten {vorgeschlagen}.'],
  ['waschen','to wash','hat','wäscht wusch gewaschen / wascht wescht / waschte wuscht wiesch / gewascht gewuschen',0,
   'p Am Montag {wäscht} Familie Huber, am Dienstag wir.','f {Hast} du dir die Hände {gewaschen}?'],
  ['wachsen','to grow','ist','wächst wuchs gewachsen / wechst wuchst / wuchste wiechs wochs / gewuchsen gewochsen',{why:'c'},
   'p Unsere Firma {wächst} jedes Jahr um zehn Prozent.','f Die Stadt {ist} in den letzten Jahren stark {gewachsen}.']
 ]},
{id:'a-ie-a',name:'a – ie – a',like:['schlafen','halten'],
 rule:'Im Präteritum ie, im Partizip wieder a. Hierher gehören fallen, halten, lassen und schlafen. Das Präsens hat einen Umlaut: er schläft. Nur anfangen hat ein kurzes i: fing an.',
 gold:['Der Apfel fällt nicht weit vom Stamm.','Kinder sind oft wie ihre Eltern.'],
 verbs:[
  ['schlafen','to sleep','hat','schläft schlief geschlafen / schlaft schleft / schlafte schlieft schluf / geschlaft geschliefen',0,
   'p Das Baby {schläft} endlich.','f Ich {habe} letzte Nacht schlecht {geschlafen}.'],
  ['ein|schlafen','to fall asleep','ist','',{why:'c',note:'schlafen: hat geschlafen. einschlafen ist eine Veränderung: ist eingeschlafen.'},
   'p Er {schläft} vor dem Fernseher immer sofort {ein}.','f Ich {bin} erst um zwei Uhr {eingeschlafen}.'],
  ['fallen','to fall','ist','fällt fiel gefallen / fallt fellt / fallte fielt ful / gefallt gefielen',{why:'m'},
   'p Seit heute Morgen {fällt} Schnee.','t Das Tor {fiel} erst in der letzten Minute.'],
  ['ge+fallen','to please (+Dat)','hat','',{note:'fallen: ist gefallen. gefallen: hat gefallen.'},
   'p Wie {gefällt} dir deine neue Wohnung?','f Der Film {hat} mir überhaupt nicht {gefallen}.'],
  ['ein|fallen','to come to mind (+Dat)','ist','',{why:'c'},
   'p Mir {fällt} sein Name nicht {ein}.','f Gestern {ist} mir endlich eine Lösung {eingefallen}.'],
  ['halten','to hold, stop','hat','hält hielt gehalten / haltet hältet / haltete hieltet hult / gehaltet gehielten',{note:'Präsens mit nur einem t: hält.'},
   'p Der Zug {hält} nicht in Oerlikon.','t Sie {hielt} eine kurze Rede zum Abschied.'],
  ['ein|halten','to keep to (a deadline)','hat','',0,
   'p Unser Lieferant {hält} die Termine nie {ein}.','f Zum Glück {haben} wir die Frist {eingehalten}.'],
  ['er+halten','to receive','hat','',0,
   'p Jede Kundin {erhält} eine Bestätigung per E-Mail.','t Er {erhielt} gestern eine Mahnung vom Steueramt.'],
  ['lassen','to let, leave','hat','lässt ließ gelassen / lasst lesst / lasste ließt lus / gelasst geließen',{note:'ließ mit ß, lässt und gelassen mit ss.'},
   'p Sie {lässt} ihr Velo immer vor dem Haus stehen.','f Ich {habe} den Laptop im Büro {gelassen}.'],
  ['ver+lassen','to leave (a place, person)','hat','',{note:'Bewegung, aber mit Akkusativobjekt. Deshalb: hat verlassen.'},
   'p Herr Meier {verlässt} die Firma Ende März.','f Sie {hat} das Büro um sechs Uhr {verlassen}.'],
  ['an|fangen','to start','hat','fängt fing gefangen / fangt fengt / fangte fingt fung / gefangt gefingen',{note:'Kurzes i ohne e: fing an.'},
   'p Die Sitzung {fängt} in fünf Minuten {an}.','t Plötzlich {fing} es {an} zu regnen.']
 ]},
{id:'x-ie-x',name:'x – ie – x',like:['laufen','rufen'],
 rule:'Im Präteritum ie, im Partizip wieder der Vokal vom Infinitiv (x): laufen – lief – gelaufen, rufen – rief – gerufen.',
 gold:['Wie man in den Wald hineinruft, so schallt es heraus.','Bist du freundlich, sind die anderen auch freundlich. Bist du es nicht, dann sind sie es auch nicht.'],
 verbs:[
  ['laufen','to run, walk','ist','läuft lief gelaufen / lauft leuft / laufte lieft luf / gelauft geliefen',{why:'m',eg:'nach Hause'},
   'p Der Server {läuft} seit 200 Tagen ohne Neustart.','f Wir {sind} zu Fuß nach Hause {gelaufen}.'],
  ['ab|laufen','to expire','ist','',{why:'c',eg:'der Pass'},
   'p Achtung, das Zertifikat {läuft} morgen {ab}!','f Mein Pass {ist} letzte Woche {abgelaufen}.'],
  ['rufen','to call, shout','hat','ruft rief gerufen / rüft rieft / rufte rieft rof / geruft geriefen',0,
   't Jemand {rief} laut um Hilfe.','f Der Nachbar {hat} sofort die Polizei {gerufen}.'],
  ['an|rufen','to call (phone)','hat','',0,
   't Gestern Abend {rief} mich meine Schwester {an}.','f {Haben} Sie beim Support schon {angerufen}?'],
  ['heißen','to be called','hat','heißt hieß geheißen / heist hießt / heißte hießt hoß / geheißt gehoßen',0,
   't Früher {hieß} unsere Firma anders.','f Wie {hat} das alte Restaurant am See {geheißen}?']
 ]},
{id:'te',name:'neuer Vokal + ‑te',like:['kennen','bringen'],
 rule:'Eine Mischung: Der Vokal wechselt, und trotzdem kommen die Endungen ‑te und ‑t: denken – dachte – gedacht.',
 gold:['Was ich nicht weiß, macht mich nicht heiß.','Über Dinge, von denen man nichts weiß, regt man sich auch nicht auf.'],
 verbs:[
  ['denken','to think','hat','denkt dachte gedacht / dankt denk / denkte dach dankte / gedenkt gedankt',{note:'Aus nk wird ch: dachte, gedacht.'},
   't Ich {dachte}, du kommst erst morgen.','f {Habt} ihr an die Getränke {gedacht}?'],
  ['bringen','to bring','hat','bringt brachte gebracht / brangt bring / bringte brang bracht / gebringt gebrungen',{note:'Aus ng wird ch: brachte, gebracht.'},
   't Der Postbote {brachte} gleich drei Pakete.','f Wer {hat} die Blumen {gebracht}?'],
  ['mit|bringen','to bring along','hat','',0,
   't Zum Apéro {brachte} jeder etwas {mit}.','f Ich {habe} euch Schokolade {mitgebracht}.'],
  ['ver+bringen','to spend (time)','hat','',0,
   't Als Kind {verbrachte} sie jeden Sommer im Tessin.','f Wir {haben} den ganzen Tag am See {verbracht}.'],
  ['kennen','to know (a person)','hat','kennt kannte gekannt / kannt kann / kennte kannt konnte / gekennt gekonnt',{note:'Nicht verwechseln mit können (kann, konnte, gekonnt).'},
   't Vor dem Projekt {kannten} wir uns kaum.','f Ich {habe} seinen Vater gut {gekannt}.'],
  ['er+kennen','to recognise','hat','',0,
   't Ich {erkannte} seine Stimme am Telefon sofort.','f Das System {hat} den Angriff zu spät {erkannt}.'],
  ['nennen','to name, call','hat','nennt nannte genannt / nannt nenn / nennte nannt nann / genennt genannen',0,
   't Seine Freunde {nannten} ihn nur Köbi.','f Sie {hat} in der Sitzung keine Zahlen {genannt}.'],
  ['rennen','to run','ist','rennt rannte gerannt / rannt renn / rennte rannt rann / gerennt gerannen',{why:'m',eg:'zum Bus'},
   't Er {rannte} zum Bahnhof, aber der Zug war weg.','f Die Kinder {sind} durch den ganzen Park {gerannt}.'],
  ['brennen','to burn','hat','brennt brannte gebrannt / brannt brenn / brennte brannt brann / gebrennt gebrannen',0,
   't In Altstetten {brannte} in der Nacht ein Lagerhaus.','f Im Büro {hat} um Mitternacht noch Licht {gebrannt}.'],
  ['wissen','to know (a fact)','hat','weiß wusste gewusst / weißt wisst / wisste weißte wusst / gewisst gewissen',{note:'Präsens ohne ‑t, wie bei den Modalverben: er weiß.',tip:['„wissen“ hat bei „er/sie/es“ keine Endung, genau wie „er kann“ oder „sie darf“.']},
   'p Niemand {weiß}, wo der Schlüssel ist.','t Das {wusste} ich nicht.']
 ]},
{id:'solo',name:'Einzelgänger',like:['gehen','kommen'],
 rule:'Diese Verben passen in keine der anderen Familien. Dafür hörst du sie jeden Tag. Achte auf die Verwandten: stehen, aufstehen, verstehen, entstehen.',
 gold:['Gesagt, getan.','Man hat etwas gesagt und es dann sofort gemacht.'],
 verbs:[
  ['gehen','to go, walk','ist','geht ging gegangen / gingt geh / gehte gingt gang / gegeht gegingen',{why:'m',tip:[,'Es reimt sich auf „fing“.','Es reimt sich auf „gefangen“.']},
   't Um sechs {ging} sie nach Hause.','f Letztes Jahr {sind} wir oft ins Kino {gegangen}.'],
  ['stehen','to stand','hat/ist','steht stand gestanden / standt steh / stehte standt stah / gesteht gestehen',{tip:[,'Es reimt sich auf „fand“.','Im Partizip steht ‑and-, genau wie im Präteritum.']},
   't Auf dem Schild {stand} „Betreten verboten“.','f Ich {habe/bin} heute eine Stunde im Stau {gestanden}.'],
  ['auf|stehen','to get up','ist','',{why:'c'},
   't Am Sonntag {standen} wir erst um elf {auf}.','f Wann {bist} du heute {aufgestanden}?'],
  ['ver+stehen','to understand','hat','',0,
   't Am Anfang {verstand} ich kein Wort Züritüütsch.','f Entschuldigung, das {habe} ich nicht {verstanden}.'],
  ['ent+stehen','to arise','ist','',{why:'c'},
   't Das Quartier {entstand} in den Sechzigerjahren.','f Durch den Ausfall {sind} hohe Kosten {entstanden}.'],
  ['sein','to be','ist','ist war gewesen / bist seit / warte wart seinte / gesein gewaren',{why:'x',tip:['Ganz eigene Form: ich bin, du bist, er …','Es klingt wie „wahr“, aber man schreibt es ohne h.','Es beginnt mit „gewe-“ und endet auf „‑en“.'],note:'Im Gespräch sagt man meistens „war“. In der Schweiz hört man oft auch „ist gewesen“.'},
   't Wo {warst} du gestern Nachmittag?','f Ich {bin} noch nie in Genf {gewesen}.'],
  ['haben','to have','hat','hat hatte gehabt / habt hast / habte hatt hate / gehatt gehaben',{tip:['Das b verschwindet: ich habe, du hast, er …','Das b verschwindet, und das t steht doppelt.','Fast regelmäßig: ge- + hab + ‑t.']},
   't Wir {hatten} gestern keinen Strom.','f In den Ferien {haben} wir Glück mit dem Wetter {gehabt}.'],
  ['werden','to become','ist','wird wurde geworden / werdet wirdet / werdete wurdete würde / gewerdet gewurden',{why:'c',tip:['Aus e wird i, und am Ende steht nur ein d.','Mit u, ohne Umlaut, und mit ‑de am Ende.','Im Partizip steht ein o, und am Ende ‑en.']},
   'p Morgen {wird} es noch wärmer.','t Nach der Frage {wurde} er plötzlich ganz still.','f Das Wetter {ist} am Abend besser {geworden}.'],
  ['tun','to do','hat','tut tat getan / tust tunt / tute tatte tut / getut getaten',{tip:['Der Stamm ist „tu-“, dazu kommt nur die normale Endung ‑t.','Kurz und mit langem a: Es reimt sich auf „bat“.','Mit a und nur einem ‑n am Ende.']},
   'p Er {tut} immer so, als wüsste er alles.','f Was {hast} du heute für deine Gesundheit {getan}?'],
  ['weh|tun','to hurt (+Dat)','hat','',0,
   't Nach dem Wandern {taten} mir die Füße {weh}.','f Die Impfung {hat} gar nicht {wehgetan}.'],
  ['kommen','to come','ist','kommt kam gekommen / komt kamt / kommte kamt komm / gekommt gekamen',{why:'m',tip:[,'Es reimt sich auf „nahm“.','Das Partizip hat denselben Vokal wie der Infinitiv.'],note:'kam mit einem m, sonst mm: kommt, gekommen.'},
   't Der Techniker {kam} erst am Nachmittag.','f Woher {ist} dieser Lärm {gekommen}?'],
  ['an|kommen','to arrive','ist','',{why:'m'},
   't Der Zug {kam} zehn Minuten zu spät {an}.','f {Seid} ihr gut in Genf {angekommen}?'],
  ['be+kommen','to receive, get','hat','',{note:'Mit „ist“ hat es eine andere Bedeutung: Das Essen ist mir gut bekommen (= hat mir gutgetan).'},
   't Zum Geburtstag {bekam} sie ein neues Velo.','f {Haben} Sie meine Rechnung {bekommen}?'],
  ['heben','to lift','hat','hebt hob gehoben / hibt hobt / hebte hobt hab / gehebt geheben',{tip:[,'Es reimt sich auf „schob“ (von schieben).','Es reimt sich auf „geschoben“.'],note:'e – o – o: Präteritum und Partizip sind wie in der Familie ie – o – o.'},
   't Wer dafür war, {hob} die Hand.','f Zusammen {haben} wir den schweren Schrank {gehoben}.'],
  ['be+heben','to fix (a bug)','hat','',0,
   't Die Technikerin {behob} die Störung in wenigen Minuten.','f Wir {haben} den Fehler im Login {behoben}.'],
  ['lügen','to lie, tell a lie','hat','lügt log gelogen / logt lüg / lügte logt lug / gelügt gelügen',{tip:[,'Es reimt sich auf „flog“ (von fliegen).','Es reimt sich auf „geflogen“.'],note:'ü – o – o: Präteritum und Partizip sind wie in der Familie ie – o – o.'},
   't Der Zeuge {log} vor Gericht.','f Warum {hast} du {gelogen}?']
 ]},
{id:'modal',name:'Modalverben',like:['können','dürfen'],modal:true,
 rule:'Präsens ohne Endung: er kann, sie darf. Präteritum mit ‑te, aber ohne Umlaut: konnte, durfte. Mit Umlaut ist es Konjunktiv II: könnte, dürfte. Das Perfekt braucht man selten, deshalb hat dieser Tresor nur zwei Räder.',
 gold:['Wer nicht hören will, muss fühlen.','Wer nicht auf Warnungen hört, spürt später die Folgen.'],
 verbs:[
  ['können','can, to be able','hat','kann konnte gekonnt / könnt kannt / könnte kannte konnt',0,
   'p Wer {kann} mir beim Einrichten helfen?','t Gestern {konnte} ich leider nicht kommen.'],
  ['müssen','must, to have to','hat','muss musste gemusst / müsst musst / müsste masste musst',0,
   'p Er {muss} heute länger arbeiten.','t Wir {mussten} eine Stunde auf den Bus warten.'],
  ['dürfen','may, to be allowed','hat','darf durfte gedurft / dürft darft / dürfte darfte durft',0,
   'p Hier {darf} man nicht parkieren.','t Als Kind {durfte} ich nie so lange aufbleiben.'],
  ['mögen','to like','hat','mag mochte gemocht / mögt magt / mögte möchte magte',{note:'Aus g wird ch: mochte.'},
   'p Meine Tochter {mag} keinen Käse.','t Früher {mochte} er keinen Kaffee.'],
  ['wollen','to want','hat','will wollte gewollt / wollt willt / willte wöllte wollt',0,
   'p Sie {will} nächstes Jahr nach Bern ziehen.','t Ich {wollte} dich gestern anrufen.'],
  ['sollen','should, to be supposed to','hat','soll sollte gesollt / sollt söll / söllte sallte sollt',0,
   'p Du {sollst} den Chef zurückrufen.','t Der Bericht {sollte} gestern fertig sein.']
 ]}
];

// Forms on the dials that belong to another verb: the clue says so.
const OTHER={bittet:'bitten',bat:'bitten',gebeten:'bitten',bietet:'bieten',bot:'bieten',geboten:'bieten',setzt:'setzen',setzte:'setzen',gesetzt:'setzen',
  legt:'legen',legte:'legen',gelegt:'legen',dankt:'danken',dankte:'danken',gedankt:'danken',kann:'können',konnte:'können',gekonnt:'können',kannte:'kennen',
  gelangt:'gelangen',gelangte:'gelangen',vergießt:'vergießen',vergoss:'vergießen',vergossen:'vergießen'};

/* Konjunktiv II: [infinitive, form, …exercises]
     'Satz mit {Lücke}'                 one word to type
     'direkter Satz > höflicher {Satz}' the same, starting from the direct version
     'normal | nicht normal'            which one do people really say today? */
const K2=[
  ['sein','wäre','An deiner Stelle {wäre} ich vorsichtig.','Es {wäre} schön, wenn Sie bis Freitag antworten könnten.','Das wäre super! | Das würde super sein!'],
  ['haben','hätte','Haben Sie morgen kurz Zeit? > {Hätten} Sie morgen kurz Zeit?','Wenn wir mehr Zeit {hätten}, wäre der Code besser.','Ich hätte noch eine Frage. | Ich würde noch eine Frage haben.'],
  ['werden','würde','Schicken Sie mir bitte die Rechnung! > {Würden} Sie mir bitte die Rechnung schicken?','Ohne Tests {würde} das Projekt am Ende viel teurer.'],
  ['können','könnte','Können Sie das bitte wiederholen? > {Könnten} Sie das bitte wiederholen?','Wenn du früher kämst, {könnten} wir zusammen essen.','Könnte ich kurz telefonieren? | Würde ich kurz telefonieren können?'],
  ['müssen','müsste','Der Fehler {müsste} jetzt behoben sein.','Wenn das stimmt, {müssten} wir den ganzen Plan ändern.'],
  ['dürfen','dürfte','Darf ich Sie kurz unterbrechen? > {Dürfte} ich Sie kurz unterbrechen?','Keine Sorge, das {dürfte} kein Problem sein.','Dürfte ich kurz stören? | Würde ich kurz stören dürfen?'],
  ['sollen','sollte','Du {solltest} damit wirklich zum Arzt gehen.','Eigentlich {sollten} wir das zuerst testen.'],
  ['mögen','möchte','Ich will einen Kaffee. > Ich {möchte} einen Kaffee, bitte.','Will jemand noch etwas sagen? > {Möchte} jemand noch etwas sagen?'],
  ['kommen','käme','Wenn der Zug pünktlich {käme}, wären wir um acht zu Hause.','Ein Umzug {käme} für mich nicht infrage.'],
  ['gehen','ginge','Geht es auch am Donnerstag? > {Ginge} es auch am Donnerstag?','Wenn es nach mir {ginge}, hätten wir jeden Freitag frei.'],
  ['wissen','wüsste','Ich {wüsste} gern, wer das entschieden hat.','Wenn ich das nur {wüsste}!'],
  ['lassen','ließe','Das {ließe} sich mit einem kleinen Skript lösen.','Der Termin {ließe} sich sicher noch verschieben.'],
  ['finden','fände','Ich {fände} es gut, wenn alle dabei wären.','Wie {fändest} du einen Ausflug nach Luzern?'],
  ['brauchen','bräuchte','Ich brauche kurz deine Hilfe. > Ich {bräuchte/brauchte} kurz deine Hilfe.','Für die Umstellung {bräuchten/brauchten} wir zwei Tage mehr.'],
  ['geben','gäbe','Gibt es noch einen Platz am Fenster? > {Gäbe} es noch einen Platz am Fenster?','Wenn es mehr Wohnungen {gäbe}, wären die Mieten niedriger.'],
  ['bleiben','bliebe','Bei diesem Plan {bliebe} keine Zeit für Tests.'],
  ['stehen','stünde','Ohne ihre Hilfe {stünde/stände} ich jetzt allein da.','Ab zehn Uhr {stünde/stände} Ihnen der Raum zur Verfügung.'],
  ['entstehen','entstünde','Dadurch {entstünden/entständen} hohe Kosten.'],
  ['halten','hielte','Ich {hielte} das für einen Fehler.'],
  ['liegen','läge','Bei zehn Lizenzen {läge} der Preis bei 200 Franken.'],
  ['heißen','hieße','Das {hieße}, dass wir von vorn anfangen müssten.'],
  ['tun','täte','Ein bisschen Ruhe {täte} dir gut.'],
  ['sprechen','spräche','Von unserer Seite {spräche} nichts dagegen.'],
  ['aussehen','sähe aus','Mit weniger Text {sähe} die Seite besser aus.'],
  ['bringen','brächte','Was {brächte} uns das konkret?'],
  ['bekommen','bekäme','Ohne festen Vertrag {bekäme} er die Wohnung nicht.'],
  ['helfen','würde helfen','Ich würde dir gern helfen. | Ich hülfe dir gern.'],
  ['schwimmen','würde schwimmen','Bei der Hitze würde ich lieber im See schwimmen. | Bei der Hitze schwömme ich lieber im See.'],
  ['fahren','würde fahren','Ohne Schnee würden wir mit dem Auto fahren. | Ohne Schnee führen wir mit dem Auto.'],
  ['lesen','würde lesen','Mit mehr Zeit würde ich mehr lesen. | Mit mehr Zeit läse ich mehr.'],
  ['trinken','würde trinken','Ich würde jetzt gern einen Kaffee trinken. | Ich tränke jetzt gern einen Kaffee.'],
  ['essen','würde essen','Ich würde lieber draußen essen. | Ich äße lieber draußen.'],
  ['empfehlen','würde empfehlen','Ich würde Ihnen die erste Variante empfehlen. | Ich empföhle Ihnen die erste Variante.'],
  ['anfangen','würde anfangen','Ich würde mit den Tests anfangen. | Ich finge mit den Tests an.'],
  ['einladen','würde einladen','Ich würde auch die Nachbarn einladen. | Ich lüde auch die Nachbarn ein.'],
  ['werfen','würde werfen','Ich würde die alten Kabel in den Müll werfen. | Ich würfe die alten Kabel in den Müll.']
];

// ---- expand the rows ----
const ascii=s=>s.replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss');
const list=s=>(s||'').trim().split(/\s+/).filter(Boolean);
const verbs=[], byInf={};
// The stem vowel of a bare form is the last one before the ending. slot: 0 Präsens, 1 Präteritum, 2 Partizip, 3 Infinitiv
const ENDING=[/e?t$/,/t?e$/,/(en|t)$/,/e?n$/];
const VOWEL=/ie|ei|au|äu|eu|[aeiouäöü]/g;
function stem(word,slot){ const m=[...word.replace(ENDING[slot],'').matchAll(VOWEL)].pop(); return {v:m[0],at:m.index}; }

FAMILIES.forEach(fam=>{
  fam.verbs=fam.verbs.map(([raw,en,aux,forms,x,...sentences])=>{
    const m=raw.match(/^(?:(.+)([|+]))?(.+)$/), pre=m[1]||'', sep=m[2]==='|', bare=m[3], inf=pre+bare;
    const base=forms?null:byInf[bare], e=x||{};
    const own=forms?forms.split('/').map(list):null;
    const right=base?base.right:own[0], wrong=base?base.wrong:own.slice(1);
    // A bare finite form or participle with this verb's prefix
    const put=(w,slot)=>!pre?w:slot<2?(sep?w+' '+pre:pre+w):sep?pre+w:pre+w.replace(/^ge/,'');
    const auxes=aux.split('/'), pp=put(right[2],2);
    const dials=[0,1].map(d=>[{t:put(right[d],d),w:right[d],ok:true},...wrong[d].map(w=>({t:put(w,d),w}))]);
    if(!fam.modal){
      const d=auxes.map(a=>({t:a+' '+pp,w:right[2],ok:true}));
      if(auxes.length===1) d.push({t:(aux==='hat'?'ist':'hat')+' '+pp,w:right[2],kind:'aux'});
      wrong[2].forEach(w=>d.push({t:auxes[0]+' '+put(w,2),w}));
      // ge- in the wrong place: geanrufen, geverstanden, übergenommen
      const rest=right[2].replace(/^ge/,'');
      if(pre) d.push({t:auxes[0]+' '+(/^(unter|über|wider)$/.test(pre)?pre+'ge'+rest:'ge'+pre+rest),w:right[2],kind:'ge'});
      dials.push(d);
    }
    const v={id:ascii(inf),inf,name:(e.sich?'sich ':'')+inf,en,fam,base,bare,pre,sep,auxes,pp,right,wrong,dials,
      eg:e.eg||'',why:e.why||'',tip:e.tip||(base&&base.tip)||[],note:e.note||(base&&base.note)||'',
      vowels:[stem(bare,3).v,...right.map((w,i)=>stem(w,i).v)],     // Infinitiv, Präsens, Präteritum, Partizip
      s:sentences.map(t=>({t:t[0],text:t.slice(2)}))};
    verbs.push(v); return byInf[inf]=v;
  });
});
const k2=K2.map(([inf,form,...s])=>({id:ascii(inf)+'#k2',inf,form,short:!form.startsWith('würde '),s:s.map(t=>{
  if(t.includes(' | ')) return {pick:t.split(' | ')};
  const [a,b]=t.split(' > '); return b?{from:a,text:b}:{text:a};
})}));

window.DG=window.DG||{};
DG.tresor={families:FAMILIES,verbs,k2,OTHER,stem};
})();
