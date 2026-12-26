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
      backen kochen`),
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
      gemeinsam vielseitig`),
    schweiz:lists(`
      aufenthaltsbewilligung niederlassungsbewilligung
      krankenkasse grundversicherung
      franchise selbstbehalt
      lohn dreizehnter lohnausweis
      traktandum traktandenliste
      offerte aktion
      gemeinde personenmeldeamt`)
  },

  // English loan-word trap named in the card, but too close to a real meaning to call it wrong.
  notFalse:['seriös','engagiert']
};
})();
