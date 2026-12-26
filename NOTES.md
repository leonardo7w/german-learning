# Teaching Notes & Preferences

## Learner profile
- Self-assessed **intermediate** German; foundations feel shaky and need reinforcement.
- Goal: **B2 then C1**, oriented to **living and working** in a German-speaking country.
- Flagged weak spots (in order surfaced): cases & endings, verb tenses & forms, word order,
  vocabulary & fluency, and topic-specific vocabulary. Essentially the whole foundation needs
  sharpening — so sequence from the keystone (cases) outward.

## How the user likes to learn
- Wants a **mix** of everything: clear rules + drills, lots of examples, scenario/conversation,
  spot-the-error, AND interactive games/quizzes/flashcards.
- → Lessons should be **highly interactive** in-browser: immediate auto-feedback, quizzes,
  flashcard drills, spot-the-error. Don't make lessons a wall of text.
- Session length: **20–30 minutes** — and keep to it. **Lesson 0002 (40 items) took 40+ min — too long.**
  Future lessons: ~15–20 items max, or split a big topic across two lessons.

## Language policy (decided)
- **Lessons are written entirely in German** (full immersion), pitched at ~B1 so they stay
  followable: explanations, instructions, headings, and quiz feedback all in German; example
  sentences drop their English glosses. Each lesson should read like a German Lehrbuch.
- **Hub (index.html) and games UI are now in German too** (decided later) — only the explicit
  vocabulary "translation words" stay English (the English meanings in the gender/verb games, e.g.
  Mann → "man", helfen → "to help"; those are the learning content).
- **Stay English**: the workspace documentation the teacher reasons over — MISSION/NOTES/RESOURCES
  text, learning records, the printable cheat sheets, and the GLOSSARY definitions (German term
  names + English definitions). The rendered mission/glossary/resources.html keep English content.
- Standard German instruction register: Ergänze…, Wähle…, Markiere…, Bestimme den Kasus…,
  Richtig oder falsch?, Lies…, Stell deinem Lehrer Fragen…
- Retrofit status: done, all lessons are in German. Cheat sheets 0001–0004 are still English,
  the others are German. (See LR-0006.)
- German quotation marks are „…“ (not „…"). Standard spelling with ß; Swiss ss only in
  `games/schweiz.html` and in hints that say so.

## Spaced repetition (standing request)
- The user is **still mixing up cases** (the weak spot), even though adjective endings are now strong
  (38/40). Keep recycling case + ending exercises "every now and then."
- **Convention:** lessons open with the **shared warm-up** `lessons/warmup.js` (cases + endings) before the new material. The user found
  the old three-question warm-ups "always the same" and asked for more creative and slightly longer ones (December 2026).
  - Two small rounds, about 3 minutes. Eight formats: `detektiv` (who does what to whom), `fehler` (mistakes in a short text), `kette` (one noun through
    five steps), `ausreisser` (odd one out), `tempo` (45 seconds, or without a clock), `rueckwaerts` (find the question), `kiste` (gap story with
    a box of words), `bild` (picture: Wohin or Wo).
  - In a lesson: `<div id="aufwaermen"></div>`, `<script src="warmup.js?v=…"></script>` (with the `?v=` of the other lessons), then `Aufwaermen('kette','fehler');`. Give each lesson a
    **different pair**, not the one of its neighbours; the pairs are listed in the table of the teaching sequence.
  - Unseen tasks come first (`localStorage` key `deutsch:aufwaermen`); a task counts as seen when the first answer of its round is given, not when it is drawn.
    Up to half of a round are tasks that went wrong earlier and were not right twice since then (`offen()` reads the mistakes in `deutsch:verlauf:aufwaermen`,
    so the ids passed to `merk()` must keep starting with the first field of the task). "Noch eine Runde" plays a new format.
  - It has its own result and does **not** count for the points of the lesson. A weak result links to the checkpoint of part 1, which takes only the
    lessons the user already knows (see "Practice stops").
  - Keep it fresh: add tasks to the lists at the top of the file (same one-right-answer rule as in the games) and raise `?v=` in all lessons.
  - Lektion 01–03 (they teach exactly this; the user wanted none in 02) have no warm-up.
- **Mixed review:** it is practice, never a lesson. Point the user to the checkpoint of part 1 (`games/training.html?z=1`) or „Heute wiederholen“ between
  lessons. The old lesson „Gemischte Wiederholung“ was removed in December 2026 at the user's wish; its questions are in the packs `faelle`, `wechsel` and `endung`.

## Learner data (progress file and report)
The user asked (December 2026) that the site remembers the progress, so that it can be downloaded and given to the teacher.

**At the start of a teaching session** (and before changing a lesson or a level because of its difficulty): ask for the file. On the hub, open
„Lernstand für deinen Lehrer speichern“ and tap „Datei herunterladen“ or „Teilen“; it is called `deutsch-lernstand-YYYY-MM-DD.json` (some phones share it as
`.txt`, same content). „Kurzen Bericht kopieren“ gives a text without the file; it is enough for a quick look. Nothing is sent automatically, and the data
exists only in the browser the user learns with. Then run:

    node tools/progress-report.js <file>        # --all lists every mistake, --today YYYY-MM-DD sets the day

- **Privacy: this repository and the site are public.** Keep the export and the report outside the repository (`.gitignore` blocks the usual file name).
  Never commit an export, a report or anything the user typed as free text without asking first. Scores in the log below are fine, as before.
- The report also has: **Cases mixed up** (given case → right case, counted only where the form leaves no doubt: dem, einem, ihm, mir, des … or a named case;
  den, der, die, das, ihr fit two cases and are listed as raw pairs; der/die/das of a noun and answers with another preposition are left out), **Mistakes in
  sentences with a dative verb** (the verb is in the question, read whether it caused the mistake) and one line on the practice exercises that are due.
- **From the report to the workspace:**
  - *Score log*: copy the prepared lines, one per finished lesson, with slug and date. Only new results, no daily activity.
  - *Learning records*: only for evidence that changes what to teach next (see the format file of the skill). "Understood" needs the lesson **and** the practice
    (the report names candidates); a mistake that was repeated and then explained by the user is a "misconception corrected". Never one record per lesson.
  - *Recycle*: areas under 70 % and repeated confusions go into the next warm-up, the next lesson's examples or an extra exercise in the practice pack.
  - *Change*: „zu schwer“ or „nein“ at the explanations: ask what was unclear, then explain differently or split the lesson. „zu leicht“ with a good result: move on faster
    or raise the level. „zu leicht“ with a weak result: show the user the mistakes first. „zu lang“ or more than 35 active minutes: shorten.
  - One bad result is one data point. Look at the actual wrong answers before changing content; the question or its accepted answers may be the problem.
- **What is recorded:** lessons (every answer), warm-ups, practice stops, card games (all modes) and the other games: per source the results of each day, the last 30
  outcomes, and per missed question the text (marked words in `[ ]`), the answers given, the right one and when. Not recorded: flashcards and step displays inside lessons,
  time per question, right answers of the games.
- **Rating:** three taps and a free text at the end of each lesson (difficulty, explanations clear, length), changeable at any time; one tap per level after a practice round.
- **Hints on the hub** („Dein Stand“, at most three lines; rules at `empfehlung()` in `fortschritt.js`). The **first line is always the way forward** and its first
  link is a button: nothing used yet → *Fang hier an: Lektion 01*; the lesson used last has open questions → *noch N Fragen offen, Weitermachen*; it is finished and its
  own practice pack is untouched → *Jetzt die Übung dazu* (second link: the next lesson; after a weak lesson its *Das wackelt* line stands here); otherwise *Als Nächstes* = the first lesson not begun after the one used last.
  Below it at most two: *Heute wiederholen* = today's portion of practice exercises (see "Practice stops"; not shown when a round was finished today) and
  *Das wackelt* = under 70 % right in the newest result with at least 8 answers (a whole lesson, or the last 12 answers of a practice stop or game; the newer of
  lesson and practice counts; not for the lesson of the first line).

Files: `fortschritt.js` (storage, rules, export and import; also used by the script), `lessons/merken.js` (lessons), `stand.js` (hub), hooks in `lessons/warmup.js` and in
`DG.logAnswer(info)` of the games. The comments at the top of these files describe the format in full. In short:

| Key | Content |
| --- | --- |
| `deutsch:lektion:<slug>` | `a` answers of the current run by question, `alt` earlier runs `[from, to, right, answered, questions, seconds]`, `s` active seconds, `um` rating |
| `deutsch:verlauf:<source>` | `d` right/wrong per day, `z` last 30 outcomes, `u` per part/level/mode, `m` missed questions; source = `lektion:<slug>`, `uebung:<topic>`, `karten:<deck>`, `spiel:<name>`, `aufwaermen` |
| `deutschgame:*`, `deutsch:aufwaermen` | card boxes, due dates, stars, `deutschgame:training:heute` (day of the last finished round „Heute wiederholen“); warm-up tasks already seen |
| `deutsch:gesichert` | `{t: day of the last saved file, n: answers at that time}`, written by both save buttons; the hub shows one quiet line from it |

The file is `{format:"deutsch-lernstand", version:1, erstellt, daten:{key: value}}`. Loading it replaces everything, after a question, and can be undone.
The user reset the progress when this was introduced (December 2026), so there is no code for older data.

- **Keep the ids:** the slug (file name without the number) is the key of a lesson, so numbers may change, slugs may not. A question is found by its words: correcting a few
  words keeps the answer, a rewritten question counts as new. If the format changes, raise `VERSION` and keep reading the older files.
- New lesson: add `../fortschritt.js` and `merken.js` before `</body>` like in the others; the usual `.q-block` helpers are recorded without further work. New game: pass
  `{q,id,ok,neu,sub,t,a,r}` to `DG.logAnswer` and add its name to `SPIELE` in `fortschritt.js`. After a change of one of the three files, raise its `?v=` in all pages.
- Limits: 80 missed questions per source, 6 answers each, 400 days; older ones are dropped, the totals stay. With blocked storage the site still works, without memory.

## Score log (numbers of the time before December 2026, see "Teaching sequence")
- Lesson 0001 (cases): not reported.
- Lesson 0002 (adjective endings): **38/40** — near mastery of declension; residual errors are
  case-selection, not endings.
- Lesson 0004 (prepositions): **27/28** — prepositions + two-way Wohin/Wo solid; no longer a
  case-error source. Residual case risk = dative-verbs + bare case ID.
- Lesson 0005 (determiners): **19/26** — concept fine; misses clustered on adjective endings in the
  determiner+adjective combos. → Adjective-ending recall is fragile under combined load; keep recycling.

## Corrected lesson content (worth recycling, the learner saw the old version; old numbers)
- L1: "weiterleiten" was explained as dative because of "an jemanden" (that is accusative). Now "jemandem
  etwas schicken".
- L3: "Sie dankt den Kollegen" was marked wrong, but it is right as a plural. Now "den Chef".
- L4: the case drill showed the article, so the answer was visible. Articles are now blanked.
- L6: "Gestern bin ich sehr müde gewesen" was marked wrong. It is correct and common in Switzerland;
  "war" is only the more usual form in Standard German.

## Vocabulary games (`games/`) — growing collection
- Shared Leitner engine (`games/engine.js`, currently `v=16`); boxes 1–5 come back after 0/1/3/7/21 days. This holds for the card games; the practice stops
  use the same boxes with their own rule (see "Practice stops").
- Content lives in `games/data/*.js`, the pages hold only the game. Card games (arcade landing: `games/index.html`):

  | File | Kind | Content |
  | --- | --- | --- |
  | `gender.html` | `gender` | 612 nouns with plural; a known article is left to `blitz` and the challenge (`steady`) |
  | `verbs.html` | `meaning` | 323 verbs with past forms |
  | `verb-prepositions.html` | `prep` | 91 verb + preposition + case pairs |
  | `perfekt.html` | `aux` | 130 verbs: haben/sein, Partizip II, Präteritum; typed by default: 33 regular participles, the irregular ones belong to `tresor` (`extra`: only with a chosen topic) |
  | `adjektive.html` | `meaning` | 97 adjectives, for 37 of them also the opposite (`cue`) |
  | `konnektoren.html` | `konn` | 49 connector gaps, 33 of them also „Wohin mit dem Verb?“ (list `VERB`) |
  | `redemittel.html` | `cloze` | 77 phrases for meetings, e-mail, phone, offices |
  | `schweiz.html` | `meaning` | 86 Swiss Standard German words, 56 of them also asked with the word from Germany (`cue`) |
  | `endungen.html` | `gen` | 48 adjective-ending cells, sentences are generated; two of the dative frames have a dative verb (zustimmen, vertrauen) and a list of the nouns they make sense with |

- Other games (built on the `DG` toolkit in `engine.js`; each file explains its data format at the top):

  | File | Content | Good to know |
  | --- | --- | --- |
  | `challenge.html` | 20 mixed exercises a day from the nine decks, weak and due cards first | progress counts for the decks too |
  | `woertle.html` | 280 words, word of the day + free play | new words only as a **new dated batch** at the end of the plan, otherwise past days change |
  | `story.html` | 3 stories, 53 scenes, 16 endings | saved games are lists of answer positions: append answers, never insert |
  | `codereview.html` | 20 texts with 109 language bugs | |
  | `diktat.html` | numbers, 72 sentences, 16 announcements | needs a German voice in the browser; falls back to „Blitzlesen“ |
  | `blitz.html` | der/die/das against the clock | uses the `gender` deck; skips nouns with two genders |
  | `satzbau.html` | 129 sentences, 11 word-order topics | list every acceptable order |
  | `tresor.html` | 135 irregular verbs in 14 vowel families, 273 sentences, 36 Konjunktiv II verbs | wrong dial forms must not be valid in that slot |
  | `zeitmaschine.html` | 12 sentences in all six tenses, 17 functions with timelines, 98 exercises | the wrong options are good German with another meaning, so the situation must rule them out; deep links `#<sentence id>`, `#<tense id>`, `#ueben` |
  | `modalverben.html` | one sentence × 6 modal verbs × 6 forms × „nicht“, 24 functions, 7 assumptions/hearsay, 82 exercises | same rule for wrong options; deep links `#<verb>-<form>` (`#muessen-kv`), `#<verb>`, `#vermuten`, `#ueben` |

### Practice stops (`games/training.html`)
- The user asked (December 2026) for practice **interleaved with the lessons**, to go deeper into each area. Every lesson is followed by a stop: the row
  under its tile on the hub, the box „Jetzt vertiefen“ at the end of the lesson, and the overview `training.html`. 54 lessons have an own pack; the
  others (23, 27, 28, 53) lead to the game made for them. Each part of the course ends with a „Zwischenstopp“ (12 mixed exercises).
- Three levels per pack: **Erkennen** (choose, sort, match), **Anwenden** (type, build sentences, find a mistake), **Profi** (whole texts, fine
  differences). Rounds of 8, star from 6 right. Preposition packs hold 33–34 exercises, most others 24; 1,388 in total.
- **What comes back** (December 2026; before, every exercise returned after 1, 3, 7 and 21 days, about 120 repetitions per lesson against 12 per round: the pile
  reached 327 after two weeks and nothing was ever repeated after a week). Now, in `note()` of `training.js`: right at first sight → box 5 = done. Wrong → box 1,
  back from the **next day**; right then → box 4, once more a **week later**; right again → box 5; wrong at any time → box 1. Box 5 is never due; 21 days after its
  last answer it may come as a **refresher**. „Heute wiederholen“ is one **portion of at most 12**: first the due ones (up to 8 from boxes 1–2, the rest 3–4, the
  longest waiting first), free places are filled with refreshers (★★ and ★★★ before ★, the longest not seen first). Hub, overview and arcade tile show the size of
  the portion with a time („12 Aufgaben, etwa 5 Minuten“), only when something is due; `STAND.wiederholen()` in `fortschritt.js` is the one place that counts.
  A lesson costs about 12 later answers, so one round a day keeps up even with a lesson a day (checked with a day-by-day model in the review).
- A checkpoint opened before the end of its part (`?z=1` from a weak warm-up) takes only the topics whose lesson is begun or whose pack was practised, if there
  are three or more; it then gives no star.
- During a round the links around the panel are hidden and only „Beenden“ leads out. A round of a topic has its own history entry, so the back gesture ends
  the round and the learner stays on the page of the topic; „Heute wiederholen“ and checkpoints are the whole page, there „back“ leaves. After a passed
  checkpoint the main button leads to the first lesson of the next part. The top link of the practice pages is „← Alle Lektionen“.
- Typed answers (type `l`): small letters count as right; a noun or „Ihnen“ typed small gets „Achte auf den großen Anfangsbuchstaben: …“ (`gross()`, the same
  rule and wording as in the lessons, not at the start of a sentence).
- **The user will ask to adjust the difficulty after trying the lessons.** Where to turn: add or move exercises in `games/data/training/<topic>.js`
  (levels are three plain lists); round length, star threshold and level names are constants at the top of `games/training.js`.
- Files: `training.js` (engine; the comment at the top explains the seven exercise types `w l s b f p t`), `training-bilder.js` (drawings, the place
  atlas and the house for hin/her), `data/training/index.js` (order of the stops, names, counts), `data/training/<topic>.js`.
- The number of an exercise is **permanent** (progress is stored as `<topic>.<number>` in `deutschgame:training`): new ones get a new number, and the
  counts `c:[…]` in `index.js` must be changed too. Stars are in `deutschgame:training:best`.
- Addresses: `?t=<topic>`, `?z=<part>`, `?t=heute` (today's portion; refreshers only, if nothing is due), nothing = overview.

`zeitmaschine.html` and `modalverben.html` share `games/vergleich.js` (tabs, practice rounds, deep links). A further
comparison game needs a data file, its own views and `DG.compare({…})`.

- A round of a card game has 10 cards and is mixed by itself: due cards first, then new ones; new = card or quiz, box 1–2 = quiz, from box 3 on writing
  (at most 5, at the end). Missed cards return up to twice in the same round. „Karten“, „Quiz“, „Schreiben“ and „Liste“ are there as an extra choice.
- `games/index.html`: seven groups of small tiles, „Heute“ on top. The number of due cards must be reachable: what a game never asks again must not
  count (`data-steady`, `#fam`, `#blitz`). `data-neu="YYYY-MM-DD"` on a tile shows „NEU“ for 60 days from that date: use it for every new game.
- `localStorage` keys: `deutschgame:<id>` = `{taskId: box}` (a task is a card, or `<cardId>#pl` / `#pp` for its plural or participle), plus `:due`,
  `:n` (number of tasks), `:opts`, and
  `deutschgame:_days` for the streak. The other games use `deutschgame:<name>:…`; `:status` is
  the line shown on their arcade tile. The history of mistakes is kept separately, see "Learner data". **Never rename a card id**: it loses that card's progress.
- **Bump `?v=N` in every game file whenever engine.js or a file in `data/` changes**
  (browsers cache it aggressively — this already caused a stale-"undefined" bug once).
- **Colours that carry meaning** (der blue, die red, das green; haben, sein): such options are `class="opt tint" style="--t:var(--die)"` and keep their
  colour after the answer (right = filled, a wrong tap = grey, dashed, struck through), because red and green would otherwise say „wrong“ and „right“.
  Every quiz marks right and wrong with ✓ and ✗ too, never by colour alone.
- Every quiz question must have exactly one right answer. Check new distractors for near-synonyms;
  in `prep`, list other valid prepositions in the `no` field, and in `aux` use `noquiz` for
  sitzen/stehen/liegen (haben in Germany, sein in Switzerland).
- Other right answers go into `data/answers.js` (`same` = simply right, `alt` = a synonym, `opp` = another opposite; the last two give a free
  second try). `data/challenge.js` lists words too close in meaning to stand against each other (`near`): add new verbs, adjectives and Swiss
  words there. Both files are loaded before the decks and count for the card games and the challenge.
- „Wohin mit dem Verb?“: exactly one place may be right, so connectors with two word orders stay out (jedoch, nämlich, übrigens, dagegen, damit, seitdem).
- **Enrich as we progress**: new lesson vocabulary goes into the games; a new game = a new data file.

## Teaching sequence
The user asked (December 2026) for lessons in increasing complexity with everything about verbs in one row, and later for a whole part on prepositions
**before** the verbs („always confusing in/aus/hin-her-aus“), then for all topics still missing for B1, B2 and C1. All verb lessons stay in one row. File number = position = label on the page = number of the cheat sheet.

The learning records and the score log above use the **first** numbers. How they moved:

| Lesson | first | with the verbs | with the prepositions | now (58 lessons) |
| --- | --- | --- | --- | --- |
| adjective endings | 0002 | 0003 | 0003 | 0003 |
| review | 0003 | 0005 | 0005 | removed |
| prepositions | 0004 | 0002 | 0002 | 0002 |
| determiners | 0005 | 0004 | 0004 | 0004 |
| Perfekt & Präteritum | 0006 | 0006 | 0014 | 0023 |
| tenses | 0007 | 0010 | 0018 | 0027 |
| modal verbs | 0008 | 0011 | 0019 | 0028 |
| all other verb lessons | – | 0007–0020 | 0015–0028 | 0024–0037 |
| preposition lessons | – | – | 0006–0013 | 0009–0016 |

`404.html` sends every old address to the page with the same name after the number.

| No. | Lesson | Core idea | Warm-up | Practice | Status |
| --- | --- | --- | --- | --- | --- |
| | **Teil 1: Fälle & Endungen** | | | | |
| 01 | Die vier Fälle | wer / wen / wem / wessen | – | `faelle`, gender, blitz | score not reported |
| 02 | Präpositionen & Fälle | three groups, Wohin/Wo | – | `wechsel` | done, 27/28 (old version) |
| 03 | Adjektivendungen | the signal appears exactly once | – | `endung`, endungen | done, 38/40 (old version) |
| 04 | Artikelwörter | der-words, ein-words | kette + ausreisser | `artikel` | done, 19/26 (old version) |
| 05 | Pronomen & Objekte | person before thing, but a short pronoun jumps forward | ausreisser + kiste | `pronomen` | new |
| 06 | n-Deklination | some masculine nouns take -(e)n everywhere except in the nominative singular | detektiv + bild | `ndekl` | new |
| 07 | Vergleiche | so … wie, -er als, am -sten | fehler + tempo | `vergleich` | new |
| 08 | Adjektive als Nomen | a noun by spelling, an adjective by ending | ausreisser + rueckwaerts | `adjnomen` | new |
| | **Teil 2: Präpositionen (about A2–B2)** | | | | |
| 09 | Wo & wohin | the kind of place decides: in, nach, zu, an, auf | detektiv + kette | `wohin` | new |
| 10 | Woher: aus & von | in → aus, an/bei/auf → von | fehler + bild | `woher` | new |
| 11 | hin & her | where do you stand? hinaus, heraus, raus, draußen | tempo + kiste | `hinher` | new |
| 12 | Weg & Lage | the preposition draws the way: durch, um, an … vorbei | ausreisser + rueckwaerts | `weg` | new |
| 13 | Zeit-Präpositionen | point or stretch: vor, seit, ab, bis | detektiv + tempo | `zeit` | new |
| 14 | Grund & Zweck | aus Angst (I decide) or vor Angst (it happens) | kette + kiste | `grund`, konnektoren | new |
| 15 | Feste Ausdrücke | six families: im Internet, auf Deutsch | rueckwaerts + bild | `fest` | new |
| 16 | Formelle Präpositionen | aufgrund, laut, gemäß: letters from offices (B2–C1) | fehler + ausreisser | `formell` | new |
| | **Teil 3: Satzbau, Grundlagen (about B1)** | | | | |
| 17 | Verb & Satzmitte | the verb stays on position 2, everything else moves around it | kette + rueckwaerts | `satzmitte`, satzbau | new |
| 18 | nicht & kein | kein for nouns with ein or without article, nicht for the rest | detektiv + bild | `nicht` | new |
| 19 | weil, dass, ob | the conjunction sends the verb to the end | fehler + kette | `nebensatz`, satzbau | new |
| 20 | als, wenn, bevor | a timeline shows what comes first | tempo + kiste | `zeitsatz`, konnektoren | new |
| 21 | deshalb & trotzdem | one pair of facts, three kinds of linking | ausreisser + bild | `deshalb`, konnektoren | new |
| 22 | Relativsätze | gender from the noun before, case from the job inside the clause | detektiv + fehler | `relativ`, satzbau | new |
| | **Teil 4: Verben, Grundlagen (about B1)** | | | | |
| 23 | Perfekt & Präteritum | spoken vs. written | tempo + bild | perfekt, tresor |  |
| 24 | Trennbare Verben | the stress decides | fehler + detektiv | `trennbar` | new |
| 25 | Reflexive Verben | mich or mir | rueckwaerts + kiste | `reflexiv` | new |
| 26 | Imperativ | three forms, six tones | bild + ausreisser | `imperativ` | new |
| | **Teil 5: Verben, Aufbau (about B1–B2)** | | | | |
| 27 | Zeitformen | tense ≠ time | kette + fehler | zeitmaschine |  |
| 28 | Modalverben | four contrast pairs | detektiv + kiste | modalverben |  |
| 29 | Verben mit Präposition | thing: darauf, person: auf ihn | tempo + rueckwaerts | `darauf`, verb-prepositions | new |
| 30 | Infinitiv mit „zu“ | same person: zu, other person: dass | bild + kette | `zu`, satzbau | new |
| 31 | Bedingungen | haben / hätten / gehabt hätten | fehler + kiste | `wenn`, tresor | new |
| 32 | Wünsche & „als ob“ | Konjunktiv II = distance from reality | ausreisser + tempo | `wunsch` | new |
| 33 | Passiv | what happens, not who does it | detektiv + ausreisser | `passiv` | new |
| | **Teil 6: Verben, Richtung C1 (about B2–C1)** | | | | |
| 34 | Passiv-Alternativen | one meaning, five ways | kiste + bild | `passiv2` | new |
| 35 | Nomen-Verb-Verbindungen | the noun carries the meaning | rueckwaerts + fehler | `nomenverb`, redemittel | new |
| 36 | Partizipien als Adjektive | steigend = now, gestiegen = done | kette + tempo | `partizip` | new |
| 37 | Indirekte Rede | „I only pass it on“: Konjunktiv I | detektiv + rueckwaerts | `indirekt`, story | new |
| 38 | Vermutungen | how sure are you, and who says so? | kette + kiste | `vermutung`, modalverben | new |
| | **Teil 7: Satzbau, Aufbau (about B2)** | | | | |
| 39 | indem, sodass, damit | means, result or aim | tempo + rueckwaerts | `indem`, konnektoren | new |
| 40 | zwar … aber | the first part announces the second | ausreisser + kiste | `zweiteilig`, konnektoren | new |
| 41 | Relativsätze: was, wo | no ordinary noun before the clause: was, wo, wer | detektiv + kette | `relativ2` | new |
| 42 | Das Wort „es“ | when es must stay and when it disappears | fehler + bild | `es` | new |
| | **Teil 8: Wortschatz & Ton (about B2)** | | | | |
| 43 | stolz auf, Lust auf | word families keep or change the preposition | ausreisser + tempo | `adjpraep`, verb-prepositions | new |
| 44 | Wortbildung | the last part decides article and meaning | detektiv + rueckwaerts | `wortbildung`, gender | new |
| 45 | doch, mal, ja | they carry the tone, not the content | fehler + kiste | `partikel` | new |
| 46 | Redewendungen | 17 idioms by situation, fixed form, register | kette + bild | `idiom` | new |
| | **Teil 9: Stil, Richtung C1 (about C1)** | | | | |
| 47 | Formelle Konnektoren | every formal connector has an everyday partner | detektiv + tempo | `konnektor`, konnektoren | new |
| 48 | Nominalstil | clause ↔ noun phrase | fehler + rueckwaerts | `nominal` | new |
| 49 | Lange Nomengruppen | find article and noun, unpack from the back | kette + ausreisser | `nomengruppe` | new |
| 50 | Betonung | what stands first gets weight | kiste + bild | `betonung`, satzbau | new |
| 51 | Locker oder formell? | one message, three tones | fehler + tempo | `register`, codereview | new |
| | **Teil 10: Lesen, Hören, Schreiben, Sprechen (about B2–C1)** | | | | |
| 52 | Lange Texte lesen | five steps for one text | kette + rueckwaerts | `lesen` | new |
| 53 | Hören im Meeting | who does what until when (browser voice) | detektiv + ausreisser | diktat | new |
| 54 | Eine Beschwerde schreiben | facts, demand, date, politely | rueckwaerts + bild | `beschwerde`, redemittel | new |
| 55 | Stellung nehmen | opinion, reasons, counter-argument, conclusion | detektiv + kiste | `stellungnahme`, redemittel | new |
| 56 | Präsentieren & diskutieren | lead through a talk, buy time, disagree politely | kette + tempo | `vortrag`, redemittel | new |
| 57 | Architektur besprechen | explain and defend a decision | fehler + ausreisser | `architektur`, codereview | new |
| 58 | Schweizerdeutsch verstehen | recognise sounds and words, never write dialect | rueckwaerts + kiste | `mundart`, schweiz | new |

- "new" = written in one go in December 2026, not yet tried by the user. Ask for scores and adjust: maybe too much at once, so
  suggest one lesson per session, then its practice stop (first star), and the checkpoint of the part or „Heute wiederholen“ in between.
- **Model for new lessons:** `lessons/0031-bedingungen.html`: goal, shared warm-up, idea with a `steps(…)` stage, contrast pairs (`.duo`), one
  table, then A choose, B write (`makeGap`, accepts ae/oe/ue/ss), C find the mistake, D scene; about 17 questions besides the warm-up, 5+ to write.
- **Rules for questions in lessons** (review of December 2026):
  - A hint in grey never names the case or the ending. It gives the gender („(maskulin)“, „(das Team)“) or the base form („(erfahren)“), nothing that solves the question.
  - Every lesson has at least one part in which the answer is typed (`wr`/`makeGap`), and the right answers of a part follow no rhythm (not R F R F, not A D A D).
  - In German text for the learner: Nomen and Fall, not Substantiv and Kasus.
  - All 58 lessons have the same helper block (`let score=0` … `const tf=`), copied from Lektion 05. Lessons 01–04, 23, 27 and 28 were changed to it in December 2026;
    Lektion 03 was cut from 40 to 21 questions.
  - Right/wrong questions: no fixed right-wrong rhythm; vary the order from lesson to lesson (RFFR, FFRR, RRFF …), at most half of the lessons may alternate strictly.
  - Capital letters: an answer typed with a small first letter counts as right, plus „Achte auf den großen Anfangsbuchstaben: …“, but not at the start of a
    sentence (`gross()` in the lesson helper block, the same rule in exercise type `l`).
  - The verdict in the score bar counts answered questions only and stays „—“ until five are answered (🏆 stark from 90 %, 💪 sicher from 75 %, 📈 auf gutem Weg
    from 50 %, 🌱 weiter üben).
  - Under the result, „Dein Rückblick“ (`merken.js`) shows the button „🎯 Jetzt üben: …“. Link and name come from the first 🎯 link of the box „Jetzt vertiefen“,
    so a new lesson only needs that box.
- The hub shows the ten parts closed; the part with the lesson used last is open (`stand.js`).
- **Search on the hub** (`#suche`, `suchen()` in `stand.js`): from two letters on it shows only the lesson tiles (with their practice rows) and cheat sheet links
  whose text contains the word; ä may be typed as ä, ae or a, ß as ss. An empty field brings everything back, also which parts were open. It reads title and
  teaser; further words that are not in the text go into `data-w="obwohl deren"` on the tile or the cheat sheet link. Give a new lesson such words too.
- **Backup:** under the box „Lernstand für deinen Lehrer speichern“ one quiet line says when the file was last saved, after two weeks and 100 new answers
  also how many came since; never saved → a line only from 100 answers on. The hub asks the browser once to keep the data (`navigator.storage.persist()`;
  in Firefox, which asks the user, only when a file is saved).
- To insert a lesson later, renumber the files behind it, or add it as a new part at the end. Also change: the navigation of both neighbours, the
  label, the cheat sheet number, the hub, links in `games/`, `games/data/training/index.js`, and `404.html`.
- **The main grammar of B1, B2 and C1 has a lesson since December 2026** (the user asked for the missing topics; levels follow common textbooks, they are not official). Written by
  several authors, then every exercise was checked by a second reader who looked for a second right answer. A second comparison with textbook contents and exam formats found
  topics that are still missing or thin: see "Coverage gaps" below, and do not tell the user that everything is covered.
- Someone from Zurich should read lesson 58 once: the dialect forms were checked against search results only, and spelling is not standardised.
- From own knowledge, no source found: accusative „es“ never first in the sentence, the verb directly after „andererseits“, a participle in first place implying a contrast,
  which idioms are too casual for work, „deployt“ (next to „gedeployt“), „offline klären“, „erhalten“ as more formal than „bekommen“ (a tendency), Swiss mails without a comma
  after the greeting (common, no official norm found).
- Points that rest on general knowledge rather than a found source: Futur II of modal verbs; "state verbs + Futur = usually an assumption"; infinitives on
  signs (Lektion 26). Prepositions: „am Computer“ next to „auf dem Computer“, „auf der Website“ (common usage, no rule found), „nach Mallorca“ but
  „auf Mallorca“ (therefore not asked in the exercises), and the modal sense of durch and ohne. The percentages in the game „Vermuten“ come from one university handout and are marked as rough there.
- Page fetches are blocked in the cloud session, so facts in all lessons since December 2026 (05–58 without 23, 27, 28) were confirmed through search results, not by opening the cited pages.

## Coverage gaps (audit of 26 December 2026)
The user asked which B1–C1 topics are still missing, before starting the new course. Compared with: the contents of Aspekte neu B2 and C1, C-Grammatik (Schubert) and two C1
exercise grammars, the Goethe B2 and C1 exam descriptions, the Goethe B1 word list, the eleven fide Handlungsfelder and the CEFR Companion Volume. Search results only, the
pages could not be opened, so not every item was confirmed line by line. Nothing is built yet; the user will choose. „0 hits“ = the word appears in no lesson, no practice
pack and not in the connector deck. Open from before this audit: free writing with feedback in the chat, exam training, Behörden and Mietrecht vocabulary.

**Grammar, missing**
- Indefinite pronouns and pronouns that stand alone (B1–B2): man → einen/einem, jemand/niemand with endings, irgend-, einer/keiner/welche, meiner/meins. Only jemand ↔ niemand as a pair in 18.
- Verbs with a bare infinitive in the Perfekt (B1+–B2): „habe ihn kommen sehen“, „habe es reparieren lassen“, „bin sitzen geblieben“; the other meanings of lassen. 30 and 34 have the present only.
- Other ways to say a modal verb (B2–C1): in der Lage / imstande / verpflichtet / berechtigt / gezwungen sein, es ist erforderlich / gestattet / untersagt, haben + zu; scheinen, drohen, pflegen + zu.
- Infinitive of the past and of the passive (C1): „nichts gewusst zu haben“, „ohne gefragt zu werden“.
- Participle clauses and fixed participle phrases (C1): „In Zürich angekommen, …“, verglichen mit, genau genommen, wie besprochen, abgesehen von.
- Apposition (C1): „mit Herrn Meier, dem Leiter der Abteilung,“ (same case). Never explained.
- Commenting and grading words (B2): vermutlich, angeblich, offenbar, anscheinend/scheinbar, immerhin, jedenfalls, ohnehin, übrigens; ziemlich, recht, äußerst, kaum; erst/nur/schon/bereits. 50 has only nur and sogar.
- Connectors with 0 hits: es sei denn, vorausgesetzt, je nachdem, wobei, selbst wenn, wenn auch, geschweige denn, insofern, beziehungsweise, darüber hinaus.

**Grammar, thin**
- Dative verbs and verbs like gefallen, fehlen, gelingen, einfallen: exercises in 01 and 05, some in the pack `faelle`, a group in the verb deck, no lesson. Still the user's main source of case errors.
- Genitive made by the learner (-s/-es, names, „von“ instead, „trotz schlechten Wetters“): one table row in 01, otherwise only after prepositions (16) and for reading (48, 49).
- Plural: every noun card has it, the patterns are never explained; foreign plurals (Themen, Risiken, Konten) are missing.
- Adjective endings after viele/einige/mehrere against alle/beide/manche: one line in 03, a few exercises in the pack `endung`.
- der/die/das as a pronoun („Den kenne ich“), derselbe / der gleiche, derjenige, einander: only in passing.
- Noun-verb combinations: 16 in lesson 35; lists for B2–C1 have 60 and more.
- Passive: „bekommen“ + participle („Ich bekomme es geliefert“) was not found; passive in Konjunktiv only in 34.
- Reference words in the learner's own writing (dies, dabei, Letzteres, synonyms): 52 trains finding them, nothing trains using them.

**Skills and kinds of text**
- Summary of a text or a meeting, and minutes (C1). Never a task; „Protokoll“ is only a setting (35, 37, 53).
- Numbers, charts and trends (B2–C1): 56 has three lines (um / von … auf, steigen, sinken). Missing: fractions, per cent, sich verdoppeln, der Anteil beträgt, rund / knapp / gut, Swiss formats (1'000, Fr. 12.50).
- Formal mails besides the complaint (B2, the „formelle Nachricht“ of the Goethe exams): enquiry, moving an appointment, cancelling (flat, subscription, insurance), objection.
- Phone calls and small talk with Duzen/Siezen, invitations, congratulations: phrases in the Redemittel deck, no lesson.
- Telling what happened, orally (B1–B2): zuerst, dann, plötzlich, schließlich, inzwischen.
- Feedback and criticism (code review comments, retrospective), planning together, finding a compromise (B2 speaking tasks). 56 covers only disagreeing.
- Mediation (CEFR 2020, B2–C1): passing on English material in German for colleagues. Nothing yet.
- Application, interview, salary talk, Arbeitszeugnis (B2 for work): nothing yet. Ask first whether the user needs it.
- Still one lesson each for reading and listening. Kinds of text to add: letter from an office, rental contract, newspaper comment, voting booklet; real voices, several speakers.

**Vocabulary**
- Size: 1,118 cards (612 nouns, 323 verbs, 97 adjectives, 86 Swiss words); the Goethe B1 list alone has about 2,400 entries. No deck for adverbs and other small words.
- Topics missing or small against the Goethe B1 topics and the fide fields: education and training, media, free time and culture, politics and society (voting, Gemeinde, Kanton),
  environment, economy and finance, law and contracts, family and children, shopping and services. Health has 33 nouns, Behörden & Geld 35.
- Words that are easily confused, and false friends that are not adjectives: kennen/wissen, erst/nur, ändern/wechseln/tauschen, benutzen/verwenden/nutzen, verbringen/ausgeben, bekommen, eventuell.
- Verbs of saying for reports (betonen, einräumen, bestreiten, hinweisen auf) and abbreviations in letters (bzw., ggf., d. h., i. d. R., inkl., zzgl., z. H., i. A.): not taught.

**Sound and spelling**
- Pronunciation: no lesson. Word stress (also foreign words), long and short vowels, ü/ö, ch, r, hard endings, sentence melody. The CEFR has own scales for it.
- Spelling and commas: only side notes (08, 19, 30). No lesson on commas, capital letters, one word or two, hyphens with English words (Code-Review), ß/ss.

**Second pass, same day** (sub-topics inside the lessons, speech functions, conversation strategies; also compared with the chapter lists of Grammatik aktiv B2/C1 and the
categories of speech acts in Profile deutsch)
- Article or no article (B1–B2): professions, nationalities, materials, abstract nouns, „die Schweiz“. Taught only for places (09) and with „kein“ (18).
- Verb pairs „it happens / someone does it“ (B2–C1): steigen/steigern, sinken/senken, erhöhen; antworten auf / beantworten, zweifeln an / bezweifeln. Never explained; needed for numbers and trends.
- Verbs and adjectives with genitive or dative (C1): bedürfen, sich einer Sache bewusst sein; jemandem dankbar, behilflich, ähnlich. Not found.
- Verb agreement with amounts (C1): „die Mehrheit ist“, „40 Prozent sind“. One sentence in 38.
- Ongoing action (B1–B2): gerade, dabei sein zu, „am Arbeiten“ (common in Switzerland). One example in 15.
- Formal prepositions found in no lesson and no practice pack: anlässlich, zugunsten, mangels, binnen, einschließlich, entgegen, zuliebe, samt. (Corrected in the third pass:
  dank is taught in lesson 14, and zwecks, ungeachtet and bis auf occur a few times.)
- Word formation (44): nouns and adjectives only. Adverbs in -weise and -mäßig are missing.
- Repair in conversation (B1–B2, own CEFR scales): asking back, describing a word you do not know, correcting yourself (besser gesagt, ich meine), taking and keeping the floor.
  56 has buying time for questions after a talk, 58 the request for Hochdeutsch, the Redemittel deck two phrases.
- Feelings and reactions (B1–B2, an own category in Profile deutsch): joy, anger, disappointment, sympathy. Only the prepositions (43) and 19 verbs in the deck.
- Leading a meeting: agenda (Traktanden), giving the floor, decisions, tasks. 16 phrases in the deck and listening in 53, no lesson.
- Technical writing: instructions, ticket, decision record. Only as texts to proofread in the game „Code-Review“.
- Spoken forms (a chapter in Grammatik aktiv B2/C1): 53 has the short forms (hab, is, nich); spoken patterns such as „weil“ with the verb in second place are not shown.
- IT nouns (83): systems and code are covered; the project and business side has 0 cards (Offerte, Abnahme, Lizenz, Datenschutz, Ausschreibung, Pflichtenheft).
- Adjectives: 97 cards, 12 of them false friends. Phone & small talk: 12 phrases of 77.
- Not topics, but missing in the course: a way to practise speaking aloud, and a check of the level (B1, B2) against can-do statements or a mock test.

**Third pass, same day** (after the course was renumbered to 58 lessons: all cheat sheets read one by one, the success criteria of MISSION.md, a sample of 207 common words
against the decks, everyday situations in Switzerland). The findings of the first two passes were checked again on the new files and still hold.
- **Producing language is the weakest part.** No lesson asks the learner to speak, and nothing records or recognises speech. No free text is written on the site: the complaint
  (54) and the statement (55) are put together from choices, own texts go to the teacher in the chat (a prompt in seven lessons). Whole sentences are mostly ordered from given
  parts; two files have a translation task. MISSION.md asks for speaking „under real-time pressure“, so this matters more than any single topic.
- Vocabulary sample, which corrects the first pass: office and abstract nouns are fine (25 of 30 have a card), also B2 adjectives (16 of 20) and Swiss system words (26 of 35).
  Weak: adverbs and small words (3 of 40 have a card), B2 verbs (missing: voraussetzen, gewährleisten, sicherstellen, ermöglichen, betreffen, entsprechen, erfüllen, auffallen,
  einfallen, überprüfen, feststellen, abmelden), feelings (11 of 18 missing: Freude, Wut, Enttäuschung, Neid, Erleichterung …), health (9 of 24 missing: Hausarzt, Zahnarzt,
  Impfung, Allergie, Grippe, Sprechstunde …). No card either for Initiative, Referendum, Kanton, Entsorgung, Kündigungsfrist, Arztzeugnis, Spesen.
- One English word, several German words: never explained as a contrast, and no lesson heading is about choosing a word. know (kennen/wissen), change (ändern/wechseln/umsteigen),
  spend (verbringen/ausgeben), leave (verlassen/lassen/abfahren), mean (meinen/bedeuten/heißen), think (denken/glauben/finden), only (nur/erst), finally (endlich/schließlich),
  people (Leute/Menschen/Personen), place (Ort/Platz/Stelle). Belongs to the mission goal „sounds German, not translated English“.
- Everyday colloquial words (krass, mega, keine Ahnung, passt schon, Quatsch, Zeug): about a dozen hits on the whole site. Needed to follow colleagues.
- Gender-fair forms (Mitarbeitende, Kolleg:innen, Kolleginnen und Kollegen, m/w/d): four hits in passing. Standard in Swiss offices and job ads; the Bundeskanzlei has a guide.
- Service talk (restaurant, taking goods back, counter at bank or post, tradesperson, insurance claim): only as the setting of grammar scenes; „Zahlen, bitte“, umtauschen,
  Quittung appear almost nowhere. Doctor and emergency (describing symptoms, emergency call): the same.
- Conflict and apology: clearing up a misunderstanding, apologising, complaining in person to a neighbour or colleague. Only in passing; goes with the feedback row above.
- The other side of the table: interviewing a candidate, introducing a new colleague to the work. Nothing. Video calls: three phrases in the listening lesson (53).
- Layout of a formal letter (address, place and date, subject, enclosure) and filling in forms (Zivilstand, Heimatort): one hit in lesson 54.
- Quantity words (ein paar / ein Paar, die meisten, beide / beides, ganz / alle, viel / viele) appear but are never explained; they go with the indefinite pronouns above.
- Small points with 0 hits: inwiefern, inwieweit, soweit ich weiß, meines Wissens. Two hits in passing: the question tag „…, oder?“ (very common in Switzerland).
  One hit: „einer der besten“ with genitive plural. Measures without plural (zwei Kilo, drei Glas) and flat adverts (3.5-Zimmer-Wohnung, m²): only the flats in lesson 07.
- RESOURCES.md has no regular input for Swiss Standard German (SRF news and podcasts, a newspaper) and no dictionary with sound. For C1 the amount of input counts more than more lessons.
- Still open, ask the user: children and school (nothing on the site), job search, an exam.

## Lesson UX conventions (added per user request)
- **Text size:** the user found 16px too big on the phone and asked for a size "a bit larger than the one on WhatsApp messages" (about 11px there,
  measured from the screenshots). `schrift.css` sets it for the whole site: 13px on phones, 14.5px on larger screens, print unchanged. Every new page
  links it in the head **before** its own styles, uses only `rem` for text, and nothing below `.8rem`.
- **Dark theme** (user's request, December 2026): it follows the phone or browser setting, there is no switch. All dark colours are in `farben.css`; the light
  colours stay in the pages as fallbacks, e.g. `background:var(--field,#fff)`. So a new page links `farben.css` right after `schrift.css`, has the two `theme-color`
  lines, and never uses a bare hex colour for text, backgrounds, borders or drawings (names: top of `farben.css`; the seven accents are `--c1` … `--c6`, `--accent`).
  Emoji in drawings get the class `emo` (light outline in dark). `404.html` has its own small copy. Printing always stays light. Checked in desktop Chromium only.
- Every lesson has **prev/next navigation** + "All lessons" (hub) link at the bottom, and a top Hub link.
- **Touch areas:** small links and options in the lessons get a larger hit area through `::after`, so the layout stays as it is. Aim for 44 px; when links wrap
  onto several rows at least 36 px.
- File mentions are **real hyperlinks**, including to the **.md files** (Glossary.md, Mission.md) and
  the HTML cheat sheets — no more plain-text/`<code>` references.
- The hub (index.html) **Workspace** section links the rendered HTML docs (mission/glossary/resources.html).
- New lessons open with the shared **warm-up** (see "Spaced repetition").

## Rendered workspace docs (.md → .html)
- `mission.html`, `glossary.html`, `resources.html` are **styled HTML renderings** of the matching
  `.md` files, so they display nicely on GitHub Pages / mobile instead of as raw markdown.
- The **`.md` files remain the source of truth** (the /teach workflow reads them). When a `.md`
  changes, **regenerate its `.html` sibling** to keep them in sync. NOTES.md and learning-records/
  are internal and intentionally NOT rendered.

## Context (confirmed)
- **Location: Zurich, Switzerland.** Everyday spoken language is Swiss German (Züritüütsch), but
  written/formal/official German is Standard German (Hochdeutsch) — that's our B2/C1 target.
  → Use scenarios that fit Swiss life: Behörden, Wohnung, Krankenkasse, ÖV/SBB, etc.
  → Later, add *listening* exposure to Swiss German (comprehension only, not production).
- **Field: software architect / engineer (IT).** → Topic vocabulary stream: software/IT
  (architecture, code review, deployment, requirements) + tech-meeting language (stand-ups,
  design discussions, trade-offs). Many Zurich tech workplaces run partly in English, so German
  here is for integration, broader roles, and not being locked out of the local language.

## Open questions to ask later
- Is there an exam (Goethe/telc/TestDaF) with a date? Would reshape the plan.
- Roughly what % of the workday is already in German vs English? Calibrates urgency of work vocab.
