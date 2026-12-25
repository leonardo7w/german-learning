(()=>{
/* Sentences for games/satzbau.html. One row = [id, sentence, other orders, note]

   Sentence: tiles are separated by " | ". Everything before " > " is given, the rest has to be sorted.
     [ and ] mark the two halves of a Satzklammer:  Wir > [haben | den Fehler | ]gefunden.
     A main clause without a right half only has [.  Commas belong to the tile before them.
   Other orders: the movable tiles, numbered 1, 2, 3 … as they stand in the sentence.
     1324   just as good
     ~1324  possible, but stressed or colloquial. It is accepted, and the neutral order is shown.
     ~*     every other order that leaves the verb tiles where they are is possible, but not neutral
   Every order that is NOT listed is marked wrong, so list all grammatical ones when you add a sentence.
   Traps: an adverb or PP may join the given words ("Heute um acht kommt …"), and after a comma a spoken
   main clause may fit too ("…, der hilft mir", "Weißt du, wann schließt …?"): avoid tiles that allow it.
   Note: filled into the rule of the topic. Ids are permanent, they carry the progress. */
const MID='Der Relativsatz steht mitten im Hauptsatz. Er endet mit „{R1}“, danach geht der Hauptsatz mit „{L2}“ weiter.';
const RAW=[
{id:'pos',title:'Position 2',tip:'Im Hauptsatz steht das konjugierte Verb auf Position 2. Steht vorn nicht das Subjekt, dann kommt das Subjekt nach dem Verb.',
 rule:()=>'Position 2 gehört dem Verb: Direkt nach „{F}“ kommt „{L1}“, erst danach kommt der Rest.',
 rows:[
  ['pos-ausweis','Ohne Ausweis > [bekommt | man | das Paket | nicht.','~1243'],
  ['pos-nebel','Bei Nebel > [sieht | man | die Berge | kaum.','~1243'],
  ['pos-kasse','In der Schweiz > [wählt | man | die Krankenkasse | frei.','~1243'],
  ['pos-update','Seit dem Update > [läuft | der Server | deutlich | schneller.','~1342'],
  ['pos-teams','Um neun Uhr > [treffen | sich | alle Teams | kurz.','1324 ~1243'],
  ['pos-vertrag','Morgen > [schickt | mir | der Vermieter | den Vertrag.','1324 ~1243 ~1342 ~1423 ~1432'],
  ['pos-essen','Das Mittagessen > [bezahlt | uns | zum Glück | die Firma.','1423 ~1243 ~1324 ~1342 ~1432'],
  ['pos-support','Vielleicht > [weiß | der Support | mehr | darüber.','1243 ~1342 ~1423 ~1432'],
  ['pos-mail','Diese E-Mail > [schreibe | ich | dem Kunden | lieber selbst.','~1243'],
  ['pos-chef','Meinem Chef > [gefällt | die neue Lösung | leider | gar nicht.','1324 ~1342'],
  ['pos-keller','Zum Glück > [gehört | zur Wohnung | auch | ein Keller.','1342 ~*']
 ]},
{id:'kl',title:'Perfekt & Modalverben',tip:'Das konjugierte Verb steht auf Position 2, das Partizip oder der Infinitiv ganz am Ende. Zusammen bilden sie die Satzklammer.',
 rule:()=>'Satzklammer: „{L1}“ steht auf Position 2, „{R1}“ ganz am Ende. Alles andere steht dazwischen.',
 rows:[
  ['kl-fehler','Wir > [haben | den Fehler | endlich | ]gefunden.','1324'],
  ['kl-release','Ich > [muss | das Release | leider | ]verschieben.','1324'],
  ['kl-kuendigen','Diesen Vertrag > [kann | man | jederzeit | ]kündigen.'],
  ['kl-verwaltung','Gestern > [hat | mich | die Hausverwaltung | ]angerufen.','1324'],
  ['kl-tests','Niemand > [will | die alten Tests | freiwillig | ]reparieren.','1324'],
  ['kl-gesagt','Warum > [hast | du | mir | nichts | ]gesagt?'],
  ['kl-homeoffice','Im Homeoffice > [kann | ich | mich | besser | ]konzentrieren.'],
  ['kl-mietvertrag','Den Mietvertrag > [habe | ich | noch nicht | ]unterschrieben.','~1324'],
  ['kl-passiert','Zum Glück > [ist | mir | gestern | nichts | ]passiert.','~12435 ~13245'],
  ['kl-datenbank','Letzte Woche > [haben | wir | die Datenbank | komplett | ]umgestellt.','~12435 ~13425'],
  ['kl-umzug','Den Umzug > [müssen | Sie | der Gemeinde | rechtzeitig | ]melden.','12435 ~13425 ~14325'],
  ['kl-konzept','Morgen > [soll | der neue Kollege | uns | sein Konzept | ]vorstellen.','13245 ~12435 ~13425 ~14235 ~14325']
 ]},
{id:'tr',title:'Trennbare Verben',tip:'Trennbare Verben bilden auch eine Satzklammer: Der Verbstamm steht auf Position 2, die Vorsilbe ganz am Ende.',
 rule:n=>'„'+n+'“ ist trennbar: „{L1}“ steht auf Position 2, „{R1}“ ganz am Ende.',
 rows:[
  ['tr-anrufen','Ich > [rufe | dich | später | ]an.','~1324','anrufen'],
  ['tr-angehen','Im Sitzungszimmer > [geht | das Licht | automatisch | ]an.','1324','angehen'],
  ['tr-ausfallen','Leider > [fällt | der Kurs | diese Woche | ]aus.','1324','ausfallen'],
  ['tr-aufhoeren','Hoffentlich > [hört | dieser Lärm | bald | ]auf.','1324','aufhören'],
  ['tr-abschliessen','Wer > [schließt | abends | das Büro | ]ab?','1324','abschließen'],
  ['tr-vorstellen','Die Kollegin > [stellt | uns | den neuen Plan | ]vor.','~1324','vorstellen'],
  ['tr-ausfuellen','Bitte > [füllen | Sie | das Formular | vollständig | ]aus.','~12435','ausfüllen'],
  ['tr-abschalten','Nach dem Update > [schaltet | sich | der Bildschirm | ständig | ]ab.','13245 ~12435 ~14325','abschalten'],
  ['tr-anfangen','Bei uns > [fangen | alle Sitzungen | immer | pünktlich | ]an.','13245 ~13425','anfangen'],
  ['tr-zusammenfassen','Meistens > [fasst | die Moderatorin | alle Punkte | noch einmal | ]zusammen.','12435 14235 ~13245 ~13425 ~14325','zusammenfassen'],
  ['tr-zurueckgeben','Ich > [gebe | dem Vermieter | den Schlüssel | morgen | ]zurück.','12435 14235 ~13245 ~13425 ~14325','zurückgeben']
 ]},
{id:'mi',title:'Zeit – Grund – Art – Ort',tip:'Neutral stehen die Angaben in dieser Reihenfolge: Zeit – Grund – Art – Ort. Kurze Pronomen kommen noch davor. Das ist keine strenge Regel: Was weiter rechts steht, ist stärker betont.',
 rule:n=>n||'Das Verb „{L1}“ steht auf Position 2. Danach gilt neutral: Zeit – Grund – Art – Ort.',
 rows:[
  ['mi-velo','Ich > [fahre | jeden Tag | mit dem Velo | ins Büro.','~*'],
  ['mi-fuss','Wir > [gehen | heute | zu Fuß | nach Hause.','~*'],
  ['mi-wien','Er > [fliegt | morgen | geschäftlich | nach Wien.','~*'],
  ['mi-homeoffice','Sie > [arbeitet | freitags | meistens | zu Hause.','1324 ~*'],
  ['mi-stau','Er > [kam | gestern | wegen des Staus | zu spät.','1324 ~*'],
  ['mi-basel','Wir > [ziehen | im Juli | wegen der Arbeit | nach Basel.','~*'],
  ['mi-zeit','Ich > [habe | heute | leider | keine Zeit.','1324 ~*','Das Verb „{L1}“ steht auf Position 2. „keine Zeit“ gehört eng dazu und steht rechts.'],
  ['mi-link','Den Link? Ich > [schicke | ihn | dir | sofort.','~1324 ~1243','Pronomen stehen direkt nach dem Verb. Bei zwei Pronomen kommt der Akkusativ („ihn“) vor dem Dativ („dir“).'],
  ['mi-erklaert','Sie > [hat | es | mir | gestern | ]erklärt.','~13245 ~12435','Pronomen stehen direkt nach dem Verb. Bei zwei Pronomen kommt der Akkusativ („es“) vor dem Dativ („mir“). „erklärt“ steht am Ende.'],
  ['mi-version','Ich > [zeige | dem Kunden | morgen | die neue Version.','1324 1243 ~*','Das Verb „{L1}“ steht auf Position 2. Danach kommt meistens die Person (Dativ) vor der Sache (Akkusativ).'],
  ['mi-grund','Die Hausverwaltung > [hat | uns | den Grund | leider nicht | ]erklärt.','~13245 ~12435 ~13425 ~14235','Satzklammer: „hat … erklärt“. In der Mitte kommt zuerst das Pronomen „uns“, und „nicht“ steht rechts.'],
  ['mi-tram','Wir | [haben | uns > letzte Woche | zufällig | im Tram | ]getroffen.','1324 ~1243 ~2143 ~*','Satzklammer: „getroffen“ steht ganz am Ende. In der Mitte gilt neutral: Zeit – Grund – Art – Ort.']
 ]},
{id:'nb',title:'weil, dass, obwohl …',tip:'Im Nebensatz steht das konjugierte Verb ganz am Ende. Auch das ist eine Klammer: weil … bin. (Gesprochen hört man auch „weil ich bin krank“. Geschrieben gilt das als Fehler.)',
 rule:()=>'Nach „{L1}“ beginnt ein Nebensatz. Das konjugierte Verb „{R1}“ steht ganz am Ende.',
 rows:[
  ['nb-fieber','Ich bleibe zu Hause, > [weil | ich | Fieber | ]habe.'],
  ['nb-regen','Er fährt mit dem Velo, > [obwohl | es | stark | ]regnet.'],
  ['nb-online','Wir fangen an, > [sobald | alle | online | ]sind.'],
  ['nb-job','Ich wohne in Zürich, > [seit | ich | den neuen Job | ]habe.'],
  ['nb-server','Ich glaube, > [dass | der Server | wieder | ]läuft.','~1324'],
  ['nb-waesche','Ich koche, > [während | du | die Wäsche | ]aufhängst.','~1324'],
  ['nb-notiz','Ich schreibe es auf, > [damit | ich | es | nicht | ]vergesse.','~14235 ~13425'],
  ['nb-tests','Wir warten, > [bis | alle Tests | wieder | grün | ]sind.','13245'],
  ['nb-drucker','Es ärgert mich, > [dass | der Drucker | nie | richtig | ]funktioniert.','~13245'],
  ['nb-spass','Sie sucht eine neue Stelle, > [weil | ihr | die Arbeit | keinen Spaß | ]macht.','13245'],
  ['nb-termin','Sag mir bitte Bescheid, > [falls | sich | der Termin | noch | ]ändert.','13245 ~12435 ~14325'],
  ['nb-loeschen','Ruf mich an, > [bevor | du | die alten Dateien | endgültig | ]löschst.','~12435 ~13425']
 ]},
{id:'nz',title:'Nebensatz zuerst',tip:'Steht der Nebensatz vorn, ist er die Position 1. Danach kommt sofort das Verb vom Hauptsatz. So treffen sich zwei Verben am Komma.',
 rule:()=>'Der ganze Nebensatz ist Position 1. Am Komma treffen sich deshalb zwei Verben: „{R1}, {L2}“.',
 rows:[
  ['nz-skript','[Während | das Skript > ]läuft, | [trinke | ich | einen Kaffee.'],
  ['nz-rot','[Solange | die Tests | rot > ]sind, | [gehen | wir | nicht live.'],
  ['nz-rest','[Nachdem | wir | den Fehler > ]gefunden hatten, | [war | der Rest | ganz einfach.','~1243'],
  ['nz-telefon','[Wenn | du | Zeit > ]hast, | [können | wir | kurz | ]telefonieren.'],
  ['nz-zug','[Weil | der Zug > Verspätung | ]hatte, | [kamen | wir | zu spät.'],
  ['nz-regen','[Obwohl | es > stark | ]regnete, | [sind | viele Leute | ]gekommen.'],
  ['nz-job','[Dass | du > den Job | ]bekommen hast, | [freut | mich | sehr.'],
  ['nz-melden','[Sobald | wir | mehr > ]wissen, | [melden | wir | uns | bei Ihnen.'],
  ['nz-zuerich','[Als | ich | nach Zürich > ]kam, | [waren | mir | alle Straßen | fremd.','12435'],
  ['nz-vertrag','[Bevor | du | den Vertrag > ]unterschreibst, | [lies | ihn | bitte genau | ]durch.','~12435'],
  ['nz-fragen','[Falls | Sie | Fragen > ]haben, | [stehen | wir | Ihnen | gern | zur Verfügung.','~123546'],
  ['nz-server','[Wenn | der Server > wieder stabil | ]läuft, | [schreibe | ich | dir | eine Nachricht.','~123465']
 ]},
{id:'dz',title:'deshalb oder denn?',tip:'Vorn stehen „deshalb“, „trotzdem“, „sonst“, „danach“ und „außerdem“ auf Position 1: Danach kommt sofort das Verb. „denn“, „aber“, „und“, „oder“ und „sondern“ stehen auf Position 0: Danach beginnt ein ganz normaler Hauptsatz.',
 rule:n=>n===0?'„{F}“ steht auf Position 0 und zählt nicht mit. Danach kommt ein normaler Hauptsatz mit „{L1}“ auf Position 2.'
   :n||'„{F}“ steht hier auf Position 1. Direkt danach kommt das Verb „{L1}“.',
 rows:[
  ['dz-deploy','Der Test ist rot, | deshalb > [können | wir | noch nicht | ]deployen.','~1324'],
  ['dz-wandern','Das Wetter ist schlecht, | trotzdem > [gehen | wir | heute | ]wandern.','~1324'],
  ['dz-zug','Wir müssen los, | sonst > [verpassen | wir | noch | den letzten Zug.','~1243'],
  ['dz-arzt','Ich kann nicht kommen, | denn > ich | [habe | heute | einen Arzttermin.','3214 ~1243 ~4213 ~4231',0],
  ['dz-wohnung','Die Wohnung ist schön, | aber > sie | [kostet | leider | zu viel.','3214 ~1243 ~4213 ~4231',0],
  ['dz-link','Zuerst testen wir alles, | danach > [schicken | wir | dem Kunden | den Link.','~1243 ~1342'],
  ['dz-rot','Wir verschieben das Release, | denn > die Tests | [sind | noch | rot.','3214 ~3421 ~4213 ~4231',0],
  ['dz-gelohnt','Es war teuer, | trotzdem > [hat | es | sich | wirklich | ]gelohnt.','~13245'],
  ['dz-deutsch','Er spricht gut Deutsch, | denn > er | [übt | jeden Tag | eine Stunde.','3214 ~1243 ~4213 ~4231 ~3421',0],
  ['dz-team','Das Projekt ist groß, | außerdem > [fehlen | uns | im Moment | zwei Entwickler.','~*'],
  ['dz-hilfe','Sie hat viel zu tun, | aber > sie | [hilft | mir | trotzdem.','4213 ~1243 ~3214 ~3241 ~4231',0],
  ['dz-lift','Der Lift ist kaputt, > deshalb | [nehmen | alle | die Treppe.','3214 ~1243 ~3241 ~4213 ~4231','Das Verb „nehmen“ steht auf Position 2: „deshalb nehmen alle …“ oder „alle nehmen deshalb …“.']
 ]},
{id:'iq',title:'Indirekte Fragen',tip:'Eine indirekte Frage ist ein Nebensatz: Das Fragewort oder „ob“ steht vorn, das konjugierte Verb ganz am Ende.',
 rule:()=>'Eine indirekte Frage ist ein Nebensatz: „{L1}“ steht vorn, das Verb „{R1}“ ganz am Ende.',
 rows:[
  ['iq-passwort','Ich weiß nicht mehr, > [wie | man | das Passwort | ]zurücksetzt.'],
  ['iq-build','Ich frage mich, > [warum | der Build | ständig | ]fehlschlägt.','1324'],
  ['iq-amt','Können Sie mir sagen, > [wann | das Amt | heute | ]aufmacht?','1324'],
  ['iq-velo','Ich habe keine Ahnung, > [wem | das rote Velo | vor der Tür | ]gehört.','~1324'],
  ['iq-datenbank','Mich interessiert, > [welche Datenbank | ihr | aktuell | ]benutzt.','~1324'],
  ['iq-lizenz','Der Chef will wissen, > [wie viel | die neue Lizenz | wirklich | ]kostet.','1324'],
  ['iq-buero','Weißt du, > [ob | das Büro | morgen | geöffnet | ]ist?','13245'],
  ['iq-deutsch','Darf ich fragen, > [wo | Sie | so gut | Deutsch | ]gelernt haben?','~12435'],
  ['iq-mitkommen','Anna möchte wissen, > [ob | du | morgen | auch | ]mitkommst.','12435 ~13245 ~13425 ~14235 ~14325'],
  ['iq-umzug','Es ist noch unklar, > [ob | sich | der Umzug | wirklich | ]lohnt.','13245 ~12435 ~14325'],
  ['iq-formular','Niemand konnte mir erklären, > [warum | ich | dieses Formular | noch einmal | ]brauche.','12435 ~13425'],
  ['iq-kaution','Weißt du schon, > [wann | dir | die Verwaltung | die Kaution | ]zurückzahlt?','13245 ~*']
 ]},
{id:'in',title:'Infinitiv mit zu',tip:'In einer Infinitivgruppe (zu …, um … zu, ohne … zu) stehen „zu“ und der Infinitiv ganz am Ende. Bei trennbaren Verben steht „zu“ in der Mitte: anzumelden.',
 rule:n=>n||'„zu“ und der Infinitiv stehen ganz am Ende der Gruppe: „{R1}“.',
 rows:[
  ['in-wort','Er ist gegangen, > [ohne | mir | ein Wort | ]zu sagen.','~1324'],
  ['in-woerter','Es macht Spaß, > neue Wörter | sofort | ]zu | ]benutzen.','2134'],
  ['in-fenster','Ich habe vergessen, > das Fenster | im Büro | ]zu | ]schließen.','2134 ~1342'],
  ['in-neustart','Wir versuchen, > das Problem | ohne Neustart | ]zu | ]lösen.','2134 ~1342'],
  ['in-lesen','Ich habe angefangen, > jeden Morgen | eine halbe Stunde | ]zu | ]lesen.','~2134'],
  ['in-gemeinde','Es ist wichtig, > sich | rechtzeitig | bei der Gemeinde | ]anzumelden.','1324 ~1243 ~*'],
  ['in-wohl','Ich lerne Deutsch, > [um | mich | hier | wohler | ]zu fühlen.','~12435'],
  ['in-rechnung','Der Kunde bittet uns, > ihm | die Rechnung | noch einmal | ]zu schicken.','1324 ~*'],
  ['in-wandern','Hast du Lust, > am Samstag | mit uns | ]wandern | ]zu gehen?','2134 ~1342 ~2341'],
  ['in-bewilligung','[Um | die Bewilligung > ]zu bekommen, | [brauchen | Sie | einen gültigen Arbeitsvertrag.','','Die Infinitivgruppe ist Position 1. Direkt nach „zu bekommen“ kommt das Verb „brauchen“.'],
  ['in-statt','[Statt > lange E-Mails | ]zu schreiben, | [rufe | ich | den Chef | ]an.','','Die Infinitivgruppe endet mit „zu schreiben“ und ist Position 1. Direkt danach kommt das Verb: „rufe … an“.']
 ]},
{id:'re',title:'Relativsätze',tip:'Ein Relativsatz ist ein Nebensatz: Das Relativpronomen steht vorn (auch mit Präposition: „mit dem“), das konjugierte Verb ganz am Ende.',
 rule:n=>n||'Ein Relativsatz ist ein Nebensatz: „{L1}“ steht vorn, das Verb „{R1}“ ganz am Ende.',
 rows:[
  ['re-kollege','Das ist der Kollege, > [der | mir | immer | ]weiterhilft.','~1324'],
  ['re-wohnung','Ich suche eine Wohnung, > [die | ich | mir | auch | ]leisten kann.','~12435 ~13425 ~14235'],
  ['re-kunde','Das ist der Kunde, > [mit dem | ich | gestern | ]telefoniert habe.','~1324'],
  ['re-restaurant','Wie heißt das Restaurant, > [das | du | mir | ]empfohlen hast?','~1324'],
  ['re-vortrag','Das ist die Kollegin, > [deren | Vortrag | mir | so gut | ]gefallen hat.'],
  ['re-laptop','Ich brauche einen Laptop, > [dessen | Akku | den ganzen Tag | ]durchhält.'],
  ['re-auskennen','Kennst du jemanden, > [der | sich | damit | gut | ]auskennt?','12435'],
  ['re-projekt','Das Projekt, | [an dem > wir | ]arbeiten, | [ist | streng geheim.','',MID],
  ['re-leute','Die Leute, | [mit denen > ich | ]arbeite, | [sind | alle | sehr nett.','',MID],
  ['re-ticket','Das Ticket, | [das > du | mir | ]geschickt hast, | [ist | schon erledigt.','~21345',MID],
  ['re-firma','Die Firma, | [bei der > ich | ]arbeite, | [hat | ihren Sitz | in Zug.','12354',MID],
  ['re-schluessel','Der Mann, | [dem > ich | den Schlüssel | ]gegeben habe, | [ist | mein Nachbar.','~21345',MID]
 ]},
{id:'zw',title:'Zwei Verben am Ende',tip:'Im Nebensatz mit Perfekt, Passiv oder Modalverb stehen zwei Verben am Ende. Das konjugierte Verb kommt ganz zuletzt: weil ich gearbeitet habe, weil ich arbeiten muss.',
 rule:n=>n||'Am Ende stehen zwei Verben. Das konjugierte Verb kommt ganz zuletzt: „{R1}“.',
 rows:[
  ['zw-schlafen','Ich bin müde, > [weil | ich | schlecht | ]geschlafen | ]habe.'],
  ['zw-arbeiten','Ich kann nicht mitkommen, > [weil | ich | noch | ]arbeiten | ]muss.'],
  ['zw-zurueckrufen','Ich weiß nicht, > [wann | ich | dich | ]zurückrufen | ]kann.'],
  ['zw-verlassen','Ich kenne hier noch niemanden, > [auf den | ich | mich | ]verlassen | ]kann.'],
  ['zw-sauer','Er ist sauer, > [weil | ihn | niemand | ]informiert | ]hat.','13245'],
  ['zw-geloest','Ich hoffe, > [dass | das Problem | bald | ]gelöst | ]wird.','13245'],
  ['zw-termin','Ich glaube, > [dass | wir | den Termin | ]verschieben | ]müssen.','~13245'],
  ['zw-erledigen','Das ist alles, > [was | ich | heute noch | ]erledigen | ]muss.','~13245'],
  ['zw-parkieren','Es stört mich, > [dass | man | hier | nirgends | ]parkieren | ]darf.','~124356'],
  ['zw-mail','Er behauptet, > [dass | er | die Mail | nie | ]bekommen | ]hat.','~124356 ~142356'],
  ['zw-release','[Nachdem | wir | alles > ]getestet | ]hatten, | [konnte | das Release | ]starten.','','Erst „getestet“, dann das konjugierte Verb „hatten“. Direkt nach dem Komma kommt das Verb vom Hauptsatz: „konnte“.'],
  ['zw-warten','[Weil | ich | den Zug > ]verpasst | ]habe, | [mussten | alle | ]warten.','','Erst „verpasst“, dann das konjugierte Verb „habe“. Direkt nach dem Komma kommt das Verb vom Hauptsatz: „mussten“.']
 ]}
];

const piece=s=>{ const [,b,t,c]=s.trim().match(/^([[\]]?)(.*?)(,?)$/); return {b,t,c}; };
const topics=RAW.map(T=>({id:T.id,title:T.title,tip:T.tip,items:T.rows.map(([id,s,alt,note])=>{
  const [given,rest]=s.split(' > '), tiles=rest.slice(0,-1).split(' | ').map(piece);
  const it={id,topic:T.id,given:given.split(' | ').map(piece),tiles,end:rest.slice(-1),good:[tiles.map((_,i)=>i)],odd:[],free:false};
  (alt||'').split(' ').filter(Boolean).forEach(a=>{
    if(a==='~*') it.free=true;
    else (a[0]==='~'?it.odd:it.good).push([...a.replace('~','')].map(n=>n-1));
  });
  const k=clauses(sentence(it,it.good[0])), at={F:it.given[it.given.length-1].t};
  k.forEach((c,i)=>{ at['L'+(i+1)]=c.l; at['R'+(i+1)]=c.r.join(' '); });
  it.rule=T.rule(note).replace(/\{(\w+)\}/g,(_,key)=>at[key]);
  return it;
})}));

// All pieces of the finished sentence, for one order of the movable tiles.
function sentence(it,order){ return it.given.concat(order.map(i=>it.tiles[i])); }
// The Satzklammern of a sentence: left word, right words, and the piece indexes from/to where a pair is complete.
function clauses(pieces){
  const out=[]; let c=null;
  pieces.forEach((p,i)=>{
    if(p.b==='[') out.push(c={l:p.t,r:[],from:i,to:-1});
    if(p.b===']'){ if(!c) out.push(c={l:'',r:[],from:-1,to:-1}); c.r.push(p.t); c.to=i; if(p.c) c=null; }
  });
  return out;
}
// → {v:'ok'|'alt'|'odd'|'no', best, at, verbs}: at = first wrong place compared with the closest good order `best`,
//   verbs = all verb tiles stand where they should.
function judge(it,order){
  const words=o=>o.map(i=>it.tiles[i].t), w=words(order), is=o=>words(o).join('|')===w.join('|');
  const frame=o=>o.map(i=>it.tiles[i].b&&it.tiles[i].t).join('|');
  let best, at=-1;
  it.good.forEach(g=>{ let k=0; while(k<w.length&&words(g)[k]===w[k]) k++; if(k>at){ at=k; best=g; } });
  const v=is(it.good[0])?'ok':it.good.some(is)?'alt':it.odd.some(is)||it.free&&frame(order)===frame(it.good[0])?'odd':'no';
  return {v,best,at,verbs:frame(order)===frame(best)};
}
DG.satzbau={topics,sentence,clauses,judge};
})();
