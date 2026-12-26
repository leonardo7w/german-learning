# Learner data: progress file and report

The site remembers every answer in the learner's browser, so that they can give it to the teacher. Nothing is sent automatically.

**This repository and the site are public.** Keep the export and the report outside the repository. Never commit an export, a report or anything the learner typed
(rating texts, own sentences, longer texts) without asking first. Scores per lesson in `NOTES.md` are fine.

## At the start of a session
Also before changing a lesson or a level because of its difficulty. Ask for the file: on the hub, open „Lernstand für deinen Lehrer speichern“ and tap „Datei
herunterladen“ or „Teilen“. It is called `deutsch-lernstand-YYYY-MM-DD.json` (some phones share it as `.txt`, same content). „Kurzen Bericht kopieren“ gives a text
instead; enough for a quick look. Then run:

    node tools/progress-report.js <file>        # --all lists every mistake, --today YYYY-MM-DD sets the day

The block „Plan the next session“ on top says where the learner stands on both ways, how fast it goes, tapped against typed, and when they last spoke and wrote.

1. **Own sentences and longer texts**: correct the new ones with the learner, in the chat. A speaking task judged „nochmal“ is a good start for a short talk about it. Praise what is right, then at most two points per sentence.
2. **Results**: copy the prepared line of each newly finished lesson into the table in `NOTES.md`. No daily activity.
3. **Recycle**: areas under 70 % and repeated confusions go into the next warm-up, the next lesson's examples or an extra exercise in the practice pack.
4. **Change**:
   - „zu schwer“, or explanations not clear: ask what was unclear, then explain differently or split the lesson.
   - „zu leicht“ with a good result: move faster or raise the level. With a weak result: show the mistakes first.
   - „zu lang“ or more than 35 active minutes: shorten.
   - One bad result is one data point. Read the actual wrong answers before changing content; the question or its accepted answers may be the problem.
5. **Learning record**: only for evidence that changes what to teach next (format: `.claude/skills/teach/`). „Understood“ needs the lesson **and** the practice; a
   repeated mistake that the learner later explains is a „misconception corrected“. Never one record per lesson.

**Reading the report.** *Cases mixed up* counts only forms that leave no doubt (dem, einem, ihm, mir, des … or a named case); den, der, die, das, ihr fit two cases and
are listed as raw pairs. *Mistakes in sentences with a dative verb*: the verb is in the question; read whether it caused the mistake.

## What is recorded
- Lessons: every answer, seconds, rating (three taps), „Was war unklar?“, own sentences. Warm-ups, practice stops, card games and the other games: results per day, the
  last 30 outcomes, and per missed question the text, the answers given, the right one and when.
- The second round of the warm-up („Aus früheren Lektionen“) counts for the practice pack it comes from (`uebung:<topic>`), a mistake there is due the next day. „Nur die Fehler
  noch einmal“ in a lesson: second tries are not first tries, so the results stay honest.
- Recordings of speaking tasks stay in the open page and are gone when it closes; only the learner's own verdict is kept.
- Not recorded: flashcards inside lessons, time per question, right answers of the games.
- Limits: 80 missed questions per source, 6 answers each, 400 days; older ones are dropped, the totals stay. With blocked storage the site works without memory.

| Key in `localStorage` | Content |
| --- | --- |
| `deutsch:lektion:<slug>` | `a` answers of the current run by question, `alt` earlier runs `[from, to, right, answered, questions, seconds]`, `s` active seconds, `um` rating: `text` what was unclear, `satz` + `satzZu` own sentences and their date, `brief` + `briefZu` a longer text by task, `sprich` + `sprichZu` own verdict on the last speaking task (`gut`, `nochmal`) and its date, `sprichJe` the verdict of every task by box id; `wdh` = questions opened again by „Nur die Fehler noch einmal“ (the first result is then in `alt`) |
| `deutsch:verlauf:<source>` | `d` right/wrong per day, `z` last 30 outcomes, `u` per part/level/mode, `m` missed questions; source = `lektion:<slug>`, `uebung:<topic>`, `karten:<deck>`, `spiel:<name>`, `aufwaermen` |
| `deutschgame:*`, `deutsch:aufwaermen` | card boxes, due dates, stars, `deutschgame:training:heute` (day of the last finished round „Heute wiederholen“), `deutschgame:training:stufe` (day of the last round for a star of an older lesson, or checkpoint); `deutschgame:reden*` speaking cards by box, `:zeit` seconds spoken, attempts and day of the last one; warm-up tasks already seen |
| `deutsch:gesichert` | `{t: day of the last saved file, n: answers at that time}` |

The file is `{format:"deutsch-lernstand", version:1, erstellt, daten:{key: value}}`. Loading it replaces everything, after a question, and can be undone.

## Code
All in `assets/`: `fortschritt.js` (storage, rules, export and import; also used by the script), `merken.js` (lessons), `stand.js` (hub), hooks in `warmup.js` and
`DG.logAnswer(info)` in the games. The comments at the top of these files describe the format in full.

- **Ids are permanent.** The slug (file name without the number) is the key of a lesson: numbers may change, slugs may not. A question is found by its words: correcting
  a few words keeps the answer, a rewritten question counts as new. If the format changes, raise `VERSION` and keep reading older files.
- New lesson: `../assets/fortschritt.js` and `../assets/merken.js` before `</body>`; the usual `.q-block` helpers are recorded without further work. New game: pass
  `{q,id,ok,neu,sub,t,a,r}` to `DG.logAnswer` and add its name to `SPIELE` in `fortschritt.js`.

**„Dein Stand“ on the hub** (rules at `empfehlung()` in `fortschritt.js`, checked by `tools/test/weg.js`).
- *Two ways through the course.* The main way is grammar, vocabulary and style; the second one is the parts in `ZWEITER` (speaking, reading and writing). After three main
  lessons the next one is from the second way, so that speaking starts in the first week. Each way goes on at its first lesson that is not known: a jump into a later part
  moves nothing. Known = begun, or the star of level ★★ in its practice („Kann ich das schon?“).
- *The first line is always the way forward:* nothing used yet → first lesson; last lesson has open questions → continue; finished without its practice → practice, with the
  next lesson as second link; part finished → its checkpoint; otherwise the next lesson.
- *Below it a menu for short moments,* each line gone once it was done that day: repeat what is due (or refreshers), the next star (★★ from two days after the lesson, ★★★ from
  ten) in turn with *Das wackelt* (under 70 % in the newest result with at least 8 answers), one minute of speaking, the Tages-Challenge.

One quiet line says when the file was last saved. The hub asks the browser once to keep the data (`navigator.storage.persist()`).
