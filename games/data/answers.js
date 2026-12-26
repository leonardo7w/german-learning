(()=>{
/* Answers that are also right although the card asks for something else. DECK() copies them onto the cards, so every
   game with these decks uses them; load this file before the decks. All keys are card ids. */
const words=o=>Object.fromEntries(Object.entries(o).map(([id,s])=>[id,s.split('|')]));

DG.answers={
  // Never offered as a wrong answer. verbprep: also possible in this meaning (the deck's own list is "no").
  // konnektoren: only true/false, where the sentence is odd but not clearly wrong ("Trotzdem es regnet" is colloquial).
  no:{
    verbprep:words({'sich-freuen-ueber':'an + Dat','denken-an':'von + Dat','sprechen-ueber':'zu + Dat','sich-wenden-an':'zu + Dat',
      'sich-informieren-ueber':'zu + Dat','diskutieren-ueber':'mit + Dat|zu + Dat','sich-unterhalten-ueber':'mit + Dat','arbeiten-an':'über + Akk',
      'gehoeren-zu':'in + Akk','einladen-zu':'in + Akk|auf + Akk','fuehren-zu':'in + Akk|nach + Dat','fragen-nach':'über + Akk|zu + Dat','sich-erkundigen-nach':'zu + Dat',
      'rechnen-mit':'auf + Akk',
      'bestehen-auf':'auf + Akk','passen-zu':'auf + Akk|für + Akk'}),
    konnektoren:words({sondern:'aber|denn|oder',obwohl:'Trotzdem|Damit','während':'Trotzdem',bis:'ob',seitdem:'Bis'})
  },
  // Extra line under the question where the bare verb would allow both answers („Ich habe das Auto gefahren“).
  hint:{perfekt:{fahren:'zum Beispiel: nach Bern',fliegen:'zum Beispiel: nach Rom',laufen:'zum Beispiel: nach Hause',
    springen:'zum Beispiel: ins Wasser',schwimmen:'zum Beispiel: ans Ufer'}},

  // Typing: other spellings and forms that are simply right.
  same:{
    gender:words({Wort:'Worte',Thema:'Themata',Konto:'Kontos|Konti',Risiko:'Risikos',Stau:'Staue',Zins:'Zinse',Balkon:'Balkons',Lift:'Lifts'}),
    perfekt:words({liegen:'ist gelegen',sitzen:'ist gesessen',stehen:'ist gestanden'}),
    verbs:words({benutzen:'benützen','nützen':'nutzen'}),
    adjektive:words({'selbstständig':'selbständig',aufwendig:'aufwändig'}),
    schweiz:words({perron:'das Perron',apero:'Apero|der Apero',cheminee:'Cheminee|das Cheminee',dreizehnter:'dreizehnter Monatslohn|der dreizehnte Monatslohn|13 Monatslohn',znueni:'der Znüni'}),
    konnektoren:words({sodass:'so dass','einerseits … andererseits':'anderseits|andrerseits'})
  },
  // Other opposites of an adjective, like alt: never offered as a wrong answer, and a free second try when typing.
  opp:{
    adjektive:words({brav:'unartig|ungezogen|böse|wild|ungehorsam',selbstbewusst:'schüchtern|ängstlich|scheu',fleißig:'träge|bequem',zurückhaltend:'offen|direkt|offensiv|extrovertiert|zudringlich',
      aufgeschlossen:'engstirnig|reserviert|zurückhaltend|zugeknöpft',großzügig:'kleinlich|sparsam|knauserig|egoistisch',streng:'locker|mild|milde|tolerant|großzügig|lasch|nachgiebig',
      gelassen:'aufgeregt|angespannt|unruhig|hektisch|gestresst|ungeduldig',erschöpft:'fit|frisch|erholt|wach|munter|ausgeschlafen',notwendig:'überflüssig|entbehrlich|unwichtig|optional',
      gründlich:'flüchtig|nachlässig|ungenau|schlampig',sorgfältig:'schlampig|oberflächlich|ungenau|flüchtig|unordentlich|unsorgfältig',erfolgreich:'vergeblich|gescheitert',
      anspruchsvoll:'einfach|leicht|simpel|bescheiden',vielseitig:'eintönig|monoton',vorläufig:'definitiv|final|dauerhaft|permanent',endgültig:'provisorisch|vorübergehend|temporär',
      gemeinsam:'allein|alleine|getrennt|individuell|separat',überfordert:'entspannt|gelassen',fehlerhaft:'korrekt|richtig|fehlerlos|einwandfrei',veraltet:'modern|neu|zeitgemäß',
      benutzerfreundlich:'kompliziert|unpraktisch|benutzerunfreundlich',umständlich:'praktisch|unkompliziert|benutzerfreundlich|direkt|leicht',verteilt:'zentralisiert|gebündelt|konzentriert',
      vertraulich:'bekannt|offen',eindeutig:'unklar|zweideutig|vage|missverständlich|uneindeutig',überflüssig:'nötig|erforderlich|wichtig|nützlich|sinnvoll|unentbehrlich',
      aufwendig:'schnell|leicht|simpel|unkompliziert',sinnvoll:'unsinnig|unnötig|überflüssig|nutzlos',häufig:'rar|vereinzelt',selten:'oft|alltäglich|verbreitet',gering:'erheblich|stark|beträchtlich',
      ausreichend:'ungenügend|mangelhaft|knapp',günstig:'kostspielig|hochpreisig',vergeblich:'wirksam|erfolgreich',unterschiedlich:'ähnlich|einheitlich|identisch|gleichartig',
      ähnlich:'unterschiedlich|anders|unähnlich|gegensätzlich'})
  },
  // Typing: other words that fit the gap. Right if first letter and length match the hint on screen, otherwise a free second try.
  alt:{
    konnektoren:words({weil:'da',da:'weil',deshalb:'daher|darum|deswegen|folglich|also|somit',daher:'deshalb|darum|deswegen|folglich|also|somit',
      folglich:'daher|deshalb|darum|deswegen|also|somit',sodass:'weshalb',aber:'doch|jedoch|nur',obwohl:'obgleich|obschon',trotzdem:'dennoch',
      dennoch:'trotzdem|jedoch',allerdings:'jedoch|nur',jedoch:'allerdings|dennoch|trotzdem',dagegen:'hingegen|jedoch|aber',
      wenn:'falls|sofern|sobald','während':'solange',bevor:'ehe',seitdem:'seit',sobald:'wenn',solange:'wenn',danach:'dann|anschließend',
      inzwischen:'währenddessen|unterdessen|solange|dann',damit:'sodass|so dass','statt … zu':'anstatt',falls:'wenn|sofern',
      sonst:'andernfalls|ansonsten',indem:'wenn',soweit:'soviel','außerdem':'zudem|ferner|überdies|darüber hinaus',
      'sowohl … als auch':'wie auch','zwar … aber':'doch','je … desto':'umso'}),
    redemittel:words({entscheidung:'fällen',antrag:'einreichen',massnahmen:'einleiten|treffen|umsetzen',stellung:'beziehen',
      kompromiss:'geschlossen|erzielt|erreicht',termin:'verabredet|ausgemacht|abgemacht|gemacht|bekommen',zurueckstellen:'verschieben|vertagen',
      ansprechen:'aufgreifen|erwähnen|anfügen|hinzufügen|ergänzen|anbringen',unterbrechen:'stören',protokoll:'das Protokoll',
      zusammenfassen:'erklären|erläutern',erlaeutern:'erklären|ausführen|beschreiben','naechster-punkt':'Thema',
      rueckmeldung:'Antwort|Reaktion|Rückantwort',rueckfragen:'Fragen|weitere Fragen',zuschicken:'schicken|senden|zusenden|übermitteln',
      verschieben:'verlegen','spaete-antwort':'Rückmeldung','in-kopie':'CC','wie-besprochen':'vereinbart|abgemacht|gewünscht',
      behoben:'korrigiert|beseitigt|gefixt','in-arbeit':'Entwicklung|Bearbeitung',umsetzen:'implementieren|realisieren|machen',
      entkoppeln:'trennen|lösen',ausgefallen:'abgestürzt',gesunken:'gefallen|zurückgegangen',zustaendig:'verantwortlich','schwer-zu-warten':'pflegen',
      ausrichten:'sagen|mitteilen|bestellen','wie-lange-schon':'sind|wohnen',hochdeutsch:'Deutsch|Standarddeutsch',egal:'gleich',schritt:'um'}),
    verbs:words({abgeben:'einreichen',mitteilen:'informieren|bekanntgeben|melden|berichten',verschicken:'versenden|schicken|abschicken',abschalten:'ausschalten|herunterfahren',
      austauschen:'ersetzen|auswechseln|umtauschen',senken:'reduzieren|verringern',erstatten:'zurückzahlen|zurückerstatten|rückerstatten',bitten:'fragen',
      stattfinden:'erfolgen',besichtigen:'ansehen|anschauen|besuchen',sperren:'absperren|blockieren','anschließen':'verbinden|einstecken',umtauschen:'tauschen|austauschen',
      'sich-merken':'sich einprägen|merken','sich-ueberlegen':'überlegen|nachdenken','sich-verlaufen':'sich verirren|verlaufen','sich-vorstellen':'vorstellen',
      'sich-einigen':'einigen|übereinkommen','sich-wohlfuehlen':'wohlfühlen',platzen:'explodieren',ansprechen:'erwähnen|thematisieren',
      ablehnen:'abweisen|zurückweisen',beilegen:'beifügen',benutzen:'verwenden|gebrauchen|brauchen|nutzen',beginnen:'anfangen|starten',
      versuchen:'probieren',wehtun:'schmerzen',verzeihen:'vergeben','schließen':'zumachen','öffnen':'aufmachen',verschieben2:'verlegen|vertagen',
      absagen2:'stornieren|annullieren',telefonieren2:'anrufen',wegwerfen:'entsorgen',putzen:'reinigen',reparieren:'flicken',bereuen:'bedauern',
      genehmigen:'bewilligen|erlauben',unterschreiben:'unterzeichnen|signieren','kündigen':'beenden',erstellen2:'erschaffen|anlegen|erzeugen',
      beheben:'korrigieren|fixen',sprechen:'reden',sagen2:'berichten',verbessern:'optimieren','abschließen':'beenden|fertigstellen',
      vereinbaren:'abmachen|ausmachen|verabreden|absprechen',bewerten:'beurteilen|einschätzen',leiten:'führen',melden2:'berichten',
      funktionieren2:'klappen','ändern':'verändern|wechseln',nachfragen:'sich erkundigen|erkundigen','sich-ausruhen':'sich erholen|erholen|sich entspannen|entspannen',
      gelingen:'klappen',auftreten:'vorkommen',passieren2:'geschehen|vorkommen',ankommen2:'eintreffen','erklären':'erläutern',leihen:'ausleihen|borgen|verleihen',
      betonen:'hervorheben',ersetzen:'austauschen','überwachen':'kontrollieren',pruefen2:'kontrollieren|überprüfen|checken',entwerfen:'konzipieren|gestalten',
      'übertragen':'übermitteln',laufen:'rennen|joggen',umziehen2:'zügeln','klären':'abklären','hinzufügen':'ergänzen',einreichen:'abgeben','verlängern':'erneuern'}),
    schweiz:words({natel:'das Handy|Handy|Mobiltelefon'}),
    adjektive:words({eventuell:'vielleicht|möglicherweise|womöglich','zuverlässig':'verlässlich',selbstbewusst:'selbstsicher','schüchtern':'scheu',
      'zurückhaltend':'reserviert',aufgeschlossen:'offen',gelassen:'ruhig','zuständig':'verantwortlich','verfügbar':'erhältlich',geeignet:'passend',
      erforderlich:'nötig|benötigt',notwendig:'nötig',dringend:'eilig','sorgfältig':'gewissenhaft',anspruchsvoll:'herausfordernd','vorläufig':'provisorisch',
      gemeinsam:'zusammen','selbstständig':'unabhängig',veraltet:'überholt',eindeutig:'klar','überflüssig':'unnötig',sinnvoll:'nützlich',
      'üblich':'gewöhnlich|gebräuchlich','merkwürdig':'seltsam|komisch|eigenartig','häufig':'oft',offensichtlich:'offenbar|klar',wahrscheinlich:'vermutlich',
      erheblich:'beträchtlich|bedeutend',gering:'niedrig|klein',ausreichend:'genügend|genug','vollständig':'komplett','günstig':'billig|preiswert',
      umstritten:'kontrovers',vergeblich:'umsonst',unterschiedlich:'verschieden',entscheidend:'ausschlaggebend','leistungsfähig':'leistungsstark',
      'seriös':'vertrauenswürdig',genial:'brillant','prägnant':'knapp',irritiert:'verwirrt','ordinär':'vulgär',sympathisch:'nett',ehrlich:'aufrichtig',
      verbindlich:'bindend','endgültig':'definitiv|final',wesentlich:'essenziell',gegenseitig:'wechselseitig'})
  }
};
})();
