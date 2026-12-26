(()=>{
/* Words that are too close in meaning: in a quiz, a pair game, „Richtig oder falsch?“ or free typing a near-synonym would be a
   second right answer. engine.js uses the lists for every question that asks by meaning (decks verbs, adjektive, schweiz), so
   the pages of these decks and challenge.html load this file. All keys are card ids of the decks. */
const lists=s=>s.trim().split('\n').map(l=>l.trim().split(/\s+/));

DG.challenge={
  // Cards of one line are too close in meaning to stand against each other in a quiz, a pair game or a true/false question.
  near:{
    verbs:lists(`
      legen stellen setzen hängen
      machen schaffen erledigen abschließen umsetzen ausführen übernehmen
      machen erstellen2 entwickeln entwerfen programmieren
      sagen sagen2 sprechen ausdrücken behaupten erwähnen melden2
      finden denken meinen glauben vermuten behaupten vertrauen hoffen
      wissen kennen kennenlernen
      gehen laufen fahren reisen fliegen
      kommen ankommen2
      fallen sinken abnehmen abstürzen
      steigen zunehmen aufstehen
      ändern sich-verändern anpassen einstellen ersetzen umsteigen
      passieren2 entstehen auftreten
      helfen unterstützen fördern nützen beitragen
      folgen nachvollziehen verstehen
      gefallen genießen schmecken
      widersprechen ablehnen sich-streiten verhandeln
      zustimmen vereinbaren genehmigen bestätigen erlauben
      verzeihen sich-entschuldigen
      schaden wehtun
      gelingen schaffen funktionieren2 erreichen
      arbeiten funktionieren2
      fragen nachfragen
      treffen begegnen kennenlernen besuchen
      begründen beweisen erklären klären
      loesen2 klären beheben reparieren erledigen
      vorschlagen empfehlen raten vermuten
      verbieten ablehnen verhindern
      verlangen fordern zwingen fragen
      zugeben bestätigen behaupten sagen sagen2
      zurückrufen telefonieren2 antworten melden2
      bringen mitbringen
      nehmen übernehmen
      kaufen einkaufen
      bezahlen ausgeben
      wohnen leben bleiben
      schließen abschließen
      aufräumen putzen waschen
      wegwerfen löschen entfernen
      fehlen vermissen verpassen
      verhindern vermeiden
      speichern sichern sparen
      testen pruefen2 überwachen bewerten versuchen
      schätzen bewerten
      vorbereiten2 planen organisieren2 einrichten bereitstellen installieren2
      teilnehmen2 beitragen
      beantragen sich-bewerben einreichen sich-anmelden
      weiterleiten übertragen überweisen
      sich-lohnen nützen
      hinzufügen beilegen ergänzen
      abstürzen ausfallen
      reparieren renovieren
      vermuten befürchten vorhersagen
      brauchen benutzen
      leiten schaffen
      kündigen ablaufen abschließen
      passen gehören
      planen vereinbaren
      leihen mieten
      umziehen2 ändern umsteigen sich-verändern
      gehen laufen funktionieren2
      nehmen abnehmen
      ankommen2 erreichen
      aufwachen2 aufstehen
      werden entstehen
      einrichten erstellen2
      aktualisieren ändern verbessern vereinfachen anpassen
      programmieren umsetzen entwickeln
      abgeben einreichen beilegen übertragen
      mitteilen sagen sagen2 melden2 erwähnen erklären ansprechen bestätigen
      ansprechen sprechen erwähnen sagen sagen2 vorschlagen
      bitten fragen nachfragen verlangen fordern beantragen wünschen
      warnen verbieten raten befürchten
      sich-vorstellen kennenlernen melden2
      sich-einigen vereinbaren zustimmen verhandeln
      anschließen einrichten installieren2
      umtauschen austauschen ersetzen ändern umsteigen
      sich-merken lernen speichern
      sich-ueberlegen denken planen berücksichtigen
      stattfinden passieren2 auftreten entstehen
      besichtigen besuchen
      streichen löschen renovieren absagen2 entfernen
      verlassen lassen gehen kündigen umziehen2
      wünschen hoffen verlangen
      sich-wohlfuehlen sich-fühlen genießen gefallen
      bestehen verlangen fordern schaffen gelingen
      senken sinken abnehmen sparen
      sperren schließen verhindern verbieten
      verschicken weiterleiten beilegen übertragen
      abschalten schließen löschen
      abstellen abschalten legen stellen setzen löschen
      übernachten bleiben wohnen
      herausfinden klären loesen2 erreichen
      hinweisen erwähnen ansprechen warnen sagen sagen2 mitteilen
      dazwischenkommen passieren2 auftreten
      nicken zustimmen
      aufwachsen wohnen leben
      zittern befürchten
      erstatten bezahlen überweisen
      erhalten bekommen nehmen übernehmen
      zusenden verschicken weiterleiten mitteilen beilegen nachreichen
      nachreichen einreichen abgeben ergänzen
      wahrnehmen einhalten merken sehen
      merken sich-merken herausfinden sehen verstehen
      beschliessen entscheiden vereinbaren sich-einigen abschließen
      festhalten zusammenfassen aufhalten speichern sichern betonen
      fordern verlangen fragen bitten wünschen fördern
      schrumpfen sinken abnehmen senken
      zurückbringen bringen umtauschen mitbringen
      umkehren umdrehen
      nachschauen sehen pruefen2 klären herausfinden
      verreisen reisen fahren
      schenken geben
      aufbauen erstellen2 stellen einrichten aufhängen
      aufhängen hängen
      auftauchen auftreten verschwinden passieren2
      zweifeln bezweifeln
      überwiegen betonen
      sich-beschweren sich-aergern sich-streiten
      abhaengen hängen abstellen
      aufloesen loesen2 beheben entfernen klären
      zudrücken schließen klemmen
      anfassen nehmen festhalten
      aufrufen zurückrufen telefonieren2
      mitkommen folgen nachvollziehen kommen verstehen
      flüstern sagen sagen2 sprechen
      betreten einsteigen
      begeistern überzeugen genießen
      aufhalten öffnen warten
      heiraten sich-einigen
      brummen klingeln
      backen kochen
      voraussetzen verlangen fordern brauchen bestehen
      gewährleisten sicherstellen verhindern sichern versprechen
      sicherstellen sichern festhalten nachschauen pruefen2 überprüfen
      ermöglichen erlauben bereitstellen schaffen helfen
      überprüfen pruefen2 nachschauen testen untersuchen überwachen klären bewerten bestätigen
      feststellen merken herausfinden sehen klären entdecken festhalten beweisen
      sich-abmelden absagen2 kündigen
      beauftragen einstellen bestellen bitten
      beschleunigen verbessern vereinfachen sich-beeilen steigen fördern
      sich-verzögern verschieben2 dauern ausfallen aufhalten
      verteilen abgeben geben übertragen verschicken weiterleiten trennen
      abstimmen wählen entscheiden beschliessen sich-einigen vereinbaren zustimmen organisieren2
      vertreten ersetzen austauschen übernehmen unterstützen behaupten
      einarbeiten lernen erklären einfuehren2 vorbereiten2
      beurteilen bewerten schätzen testen pruefen2 überprüfen vergleichen
      ausschreiben veröffentlichen mitteilen bereitstellen einladen
      überschreiten überwiegen betreten
      zögern zweifeln warten sich-ueberlegen
      ausschließen ablehnen verhindern vermeiden entfernen schließen sperren verbieten
      einschränken senken sparen verhindern sperren verbieten beeinflussen abnehmen
      erweitern ergänzen hinzufügen verlängern zunehmen aufbauen verbessern entwickeln
      veröffentlichen mitteilen bereitstellen einfuehren2 verschicken
      beachten berücksichtigen einhalten merken sich-merken beobachten folgen nachschauen
      zusammenarbeiten teilnehmen2 beitragen unterstützen arbeiten helfen
      auffordern anfordern bitten fordern verlangen fragen zwingen einladen aufrufen
      anfordern bestellen beantragen bitten fordern verlangen fragen nachfragen
      nachholen nachreichen verschieben2 lernen
      bedeuten meinen
      beobachten sehen überwachen merken nachschauen folgen
      untersuchen klären herausfinden behandeln pruefen2 testen nachschauen
      entdecken finden herausfinden merken sehen
      ausprobieren anprobieren versuchen testen
      übertreiben behaupten überschreiten
      sich-irren sich-verlaufen scheitern
      sich-verhalten sich-fühlen funktionieren2
      sich-weigern ablehnen widersprechen verbieten
      aufgeben verlieren scheitern kündigen abgeben
      sich-auswirken beeinflussen verursachen
      wählen entscheiden beschliessen
      verdienen gewinnen bekommen erhalten
      spenden schenken geben helfen bezahlen
      verschwenden ausgeben verlieren verpassen
      zurückgeben zurückbringen umtauschen erstatten geben abgeben
      reklamieren sich-beschweren umtauschen zurückbringen zurückgeben
      entsorgen wegwerfen löschen entfernen
      trennen aufloesen entfernen verlassen abschalten
      sich-melden melden2 telefonieren2 zurückrufen antworten mitteilen schreiben treffen
      hinterlassen verlassen lassen
      auflegen abschalten aufhängen
      buchstabieren schreiben lesen
      lügen liegen behaupten
      trösten sich-beruhigen helfen
      sich-beruhigen sich-ausruhen
      sich-aufregen sich-aergern sich-beschweren sich-streiten
      betreuen helfen erziehen unterstützen
      erziehen aufwachsen lernen
      behandeln helfen beheben
      verschreiben empfehlen raten
      sich-verletzen schaden wehtun fallen
      wahrnehmen beachten beobachten entdecken feststellen
      sicherstellen bestätigen gewährleisten
      ankündigen mitteilen sagen sagen2 erwähnen versprechen vorhersagen melden2 veröffentlichen ansprechen hinweisen
      einräumen zugeben zustimmen bestätigen behaupten
      bestreiten ablehnen widersprechen bezweifeln zweifeln sich-streiten
      anregen vorschlagen empfehlen fördern begeistern auffordern
      nachhaken nachfragen fragen zurückrufen sich-melden
      missverstehen sich-irren
      zusagen zustimmen versprechen bestätigen erhalten
      diktieren sagen sagen2 sprechen
      kapieren verstehen nachvollziehen lernen
      leichtfallen gelingen
      guttun helfen nützen gefallen genießen
      gönnen erlauben schenken wünschen
      entgegenkommen helfen sich-einigen zustimmen begegnen
      wechseln ändern umtauschen austauschen ersetzen umsteigen umstellen sich-verändern
      vertauschen verlieren umtauschen austauschen ersetzen wechseln
      sich-aussperren schließen abschließen sperren
      liegen-lassen vergessen verlieren verlassen lassen vermissen
      stehen-bleiben warten aufhalten abstellen
      übrig-bleiben fehlen bleiben
      schiefgehen scheitern fehlschlagen abstürzen
      losgehen beginnen gehen verreisen abfahren verlassen
      weitermachen nachholen verlängern
      scheinen auftauchen erscheinen
      anbraten kochen backen
      aufheben festhalten sparen speichern sichern absagen2 nehmen löschen streichen
      sich-gedulden warten zögern
      abfahren gehen fahren reisen verlassen verreisen
      vorbeikommen besuchen kommen mitkommen auftauchen
      eintreffen ankommen2 kommen erreichen auftauchen
      untergehen sinken fallen verschwinden verlieren
      umknicken sich-verletzen fallen
      beunruhigen befürchten sich-aufregen
      reizen begeistern sich-aergern gefallen
      sich-verteidigen sich-streiten widersprechen
      sich-versöhnen verzeihen sich-entschuldigen sich-einigen sich-beruhigen
      pflegen betreuen helfen behandeln erziehen
      erhöhen steigern steigen zunehmen vergrößern verbessern erweitern
      steigern vergrößern zunehmen steigen verbessern erweitern
      verringern senken sinken abnehmen einschränken schrumpfen sparen
      vergrößern erweitern zunehmen aufbauen entwickeln
      sich-verdoppeln steigen zunehmen vergrößern steigern erhöhen
      sich-halbieren sinken abnehmen schrumpfen senken verringern
      vertagen verschieben2 absagen2 sich-verzögern unterbrechen nachholen
      vorverlegen verschieben2 vertagen beschleunigen
      vorliegen bestehen
      befördern übertragen unterstützen verschicken bringen
      verwerfen ablehnen wegwerfen löschen entfernen entsorgen aufgeben streichen
      einholen anfordern beantragen erhalten bekommen nachholen fragen erreichen
      umstellen ändern aktualisieren anpassen ersetzen
      umbenennen ändern anpassen
      fehlschlagen scheitern abstürzen ausfallen
      erscheinen auftauchen auftreten entstehen veröffentlichen
      verknüpfen anschließen hinzufügen
      zustellen verschicken zusenden abgeben bringen
      sich-ausweisen sich-vorstellen sich-anmelden
      auslaufen ablaufen fehlen kündigen
      bedürfen voraussetzen brauchen verlangen fordern
      antworten beantworten
      drücken zudrücken anfassen klemmen
      füllen gießen ausfüllen
      wiederholen zusammenfassen betonen nachholen sagen
      weglassen streichen löschen entfernen
      drucken veröffentlichen
      anregen ansprechen
      beauftragen auffordern anfordern
      ausschließen verwerfen weglassen
      umstellen umsteigen übertragen auslagern`),
    adjektive:lists(`
      zuverlässig seriös ehrlich sorgfältig
      konsequent streng gründlich einheitlich
      sorgfältig gründlich
      brav höflich
      engagiert fleißig ehrgeizig begeistert
      genial beeindruckend überzeugend
      prägnant eindeutig
      eindeutig offensichtlich nachvollziehbar
      vernünftig sinnvoll geeignet
      schüchtern zurückhaltend
      gelassen geduldig
      erforderlich notwendig wesentlich erheblich entscheidend dringend
      verfügbar erreichbar
      anspruchsvoll aufwendig umständlich
      vielseitig unterschiedlich
      verbindlich endgültig gesetzlich gültig
      gemeinsam gegenseitig
      überfordert ausgelastet erschöpft irritiert
      überflüssig vergeblich
      stabil nachhaltig
      ausreichend vollständig
      üblich häufig
      eventuell wahrscheinlich
      gering selten günstig
      ähnlich einheitlich
      aufgeschlossen neugierig
      stabil konsequent zuverlässig
      nachvollziehbar sinnvoll vernünftig
      aktuell gültig
      gelassen selbstbewusst
      fleißig sorgfältig
      zurückhaltend brav
      streng sorgfältig
      notwendig sinnvoll
      anspruchsvoll gründlich
      gemeinsam vielseitig
      erleichtert zufrieden dankbar
      wütend enttäuscht
      neidisch eifersüchtig misstrauisch
      verlegen schüchtern irritiert
      zuversichtlich selbstbewusst wahrscheinlich
      hartnäckig ehrgeizig konsequent
      bescheiden zurückhaltend schüchtern
      mutig selbstbewusst
      verständnisvoll geduldig hilfsbereit nachvollziehbar vernünftig
      ernst seriös streng wesentlich erheblich
      gerührt begeistert beeindruckend
      befristet vorläufig kurzfristig
      kurzfristig dringend vorläufig
      langfristig nachhaltig
      berufstätig selbstständig ausgelastet engagiert
      kostenlos günstig
      reibungslos einwandfrei erfolgreich stabil
      einwandfrei hervorragend vollständig stabil zuverlässig
      bisherig veraltet aktuell vorläufig
      empfindlich sensibel
      umweltfreundlich erneuerbar nachhaltig
      erneuerbar wiederverwendbar nachhaltig
      schädlich ansteckend
      hervorragend beeindruckend genial überzeugend erfolgreich
      angemessen geeignet vernünftig ausreichend sinnvoll günstig gerecht verfügbar
      mühsam aufwendig umständlich anspruchsvoll
      gerecht vernünftig ehrlich
      riesig erheblich
      winzig gering
      gemütlich sympathisch
      behilflich hilfsbereit verfügbar
      betroffen enttäuscht irritiert abhängig
      sachlich ehrlich vernünftig aktuell konsequent
      verhindert ausgelastet
      berechtigt zuständig geeignet gültig
      verpflichtet gezwungen zuständig verbindlich erforderlich notwendig gesetzlich
      imstande selbstständig geeignet verfügbar leistungsfähig
      gestattet gesetzlich gültig verfügbar öffentlich
      gesperrt überfordert ausgelastet
      ansprechbar erreichbar verfügbar aufgeschlossen
      stechend schmerzhaft dumpf
      köstlich hervorragend beeindruckend
      abgelaufen veraltet gegenstandslos
      gegenstandslos überflüssig vergeblich veraltet
      krass beeindruckend merkwürdig genial erheblich
      schmal winzig gering
      nachtragend neidisch misstrauisch eifersüchtig hartnäckig
      satt zufrieden
      besorgt gerührt betroffen
      berechtigt gestattet gerecht
      untersagt gesperrt
      verständnisvoll sensibel
      leserlich eindeutig nachvollziehbar`),
    schweiz:lists(`
      aufenthaltsbewilligung niederlassungsbewilligung
      krankenkasse grundversicherung
      franchise selbstbehalt
      lohn dreizehnter lohnausweis
      traktandum traktandenliste
      offerte aktion
      gemeinde personenmeldeamt quartier
      znueni zvieri morgenessen
      identitaetskarte fuehrerausweis
      einsprache betreibung
      quartier liegenschaft
      pendenz traktandum traktandenliste
      absenz ferien unterbruch
      detailhandel aktion
      a-post poestler
      varia traktandum traktandenliste pendenz
      referenzzinssatz mietzins`)
  },

  // English loan-word trap named in the card, but too close to a real meaning to call it wrong.
  notFalse:['seriös','engagiert']
};
})();
