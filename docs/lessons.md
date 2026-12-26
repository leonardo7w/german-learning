# Writing and changing lessons

Read before writing a lesson or a cheat sheet, or moving one. A finished lesson is read by someone else with `docs/review-checklist.md`.

## Order of the course
Increasing difficulty; prepositions before the verbs; all verb lessons in one row. The order is written in one place, `games/data/training/index.js`: one line per lesson
with its part, name and practice topic. File number = position = label = number of the cheat sheet, and all of that is made by `node tools/kurs.js`:

- **Move a lesson:** move its line, run the tool. It renames the files and corrects labels, practice names, links, neighbours, the hub and `404.html`.
- **New lesson:** add a line with `f:'0000-<slug>'` (no digits in the slug), run the tool. It creates lesson, cheat sheet, practice pack and hub tile as skeletons full of `TODO`;
  `tools/test` finds every one that is left. Teaser and search words (`data-w`) are on the tile in `index.html`.
- **Texts use the names of lessons, never the numbers** („das kennst du aus der Lektion „Bedingungen““), because numbers change. The id of a part in `index.js` stays the same for ever.

Learning records up to 0006 use older numbers: 0001 Die vier Fälle, 0002 Adjektivendungen, 0003 review (removed), 0004 Präpositionen, 0005 Artikelwörter, 0006 Perfekt und
Präteritum.

## Build
- **Model:** `lessons/0042-bedingungen.html`. Goal, warm-up, idea with a `steps(…)` stage, contrast pairs (`.duo`), one table, then A choose, B write (accepts ae/oe/ue/ss), C find the mistake,
  D scene, E speak. 15–20 questions besides the warm-up. The learner knows only the lessons before this one.
- **Shared parts:** look and question types are in `assets/lektion.css` and `assets/lektion.js` (its head lists them: `mc`, `wr`, `rf`, `steps`, `schreib` …), cheat sheets use
  `assets/blatt.css`. A lesson has its own `<style>` only for what no other lesson needs. Something a second lesson could use goes into `assets/`. After changing a shared
  file raise its `?v=` in **all** pages (a test compares them), otherwise phones keep the old one.
- **Produce language:** every lesson ends with a speaking task, `sprich(…)` in `assets/sprechen.js`: a real situation, 30–60 seconds, a model answer the learner could really say
  (one to two words per second, a check counts them). The task needs the structure of the lesson. Its box has an id of its own and a heading (`h3` before it, or the `h2` of its
  card): the learner's verdict is stored per task and the report names it. The two lessons about one kind of text („Eine Beschwerde schreiben“, „Stellung nehmen“) end with
  `schreib(…)` instead.
  Lessons about a conversation have `gespraech(…)` in `assets/gespraech.js`: the learner picks the next line, the other person reacts, weak lines get a second chance.
  Lessons about a kind of text have `schreib(…)`, a longer text with points to check and a model. Neither is graded; the teacher sees the text and the learner's verdict.
- **One right answer:** solve every question before handing over. For each gap, which other words fit sentence and hint? For each wrong option, is there a situation in which it is right?
  This is what reviewers had to correct most often.
- **Options:** about equally long, the right one not always in the same place, and it must not stand out. In a question about spelling write the typed answer as `'=Montag'`: only exactly
  this spelling counts.
- **Warm-up:** `<div id="aufwaermen"></div>`, `assets/warmup.js`, then `Aufwaermen('kette','fehler');`. Eight formats, a different pair than the neighbours
  (`grep -o "Aufwaermen('[^)]*" lessons/*.html`). The first format is always played. The second round is „Aus früheren Lektionen“ as soon as the learner has practised
  anything: three choose exercises from the practice packs of other lessons (the newest topic and two that were not practised for the longest time; missed ones first), so every topic comes back, not only the
  cases. A mistake there is due the next day in „Heute wiederholen“. The second format of the lesson is played only by a new learner, or when the packs do not load. New tasks go into the lists at the top of `warmup.js`; the first field of a task is its permanent id. The first three
  lessons teach exactly this and have none.
- **End:** box „Jetzt vertiefen“ with the practice stop (its first 🎯 link becomes the button in „Dein Rückblick“), cheat sheet and related lessons, „Zum Weiterlesen“ with the
  one best source, all sources, then `fortschritt.js` and `merken.js`.
- **Practice pack** with three levels in `games/data/training/` and new words in the card decks (`docs/games.md`).
- **Cheat sheet** in German, at most two A4 pages.
- **Check one lesson:** `node tools/test/run.js --nur=<slug>` (lesson, cheat sheet and pack in a few seconds). See it: `node tools/schau.js <slug>` (phone pictures, light and dark).

## Look
- **Text size:** `assets/schrift.css` sets it for the whole site (13 px on phones, 14.5 px on larger screens; the learner asked for „a bit larger than WhatsApp“). Every page links it
  **before** its own styles, uses `rem`, nothing below `.8rem`.
- **Dark theme** follows the system. All dark colours are in `assets/farben.css`; light ones stay in the page as fallback: `background:var(--field,#fff)`. No bare hex colours. Emoji
  in drawings get the class `emo`. `404.html` has its own small copy. Printing stays light.
- **Touch areas:** 44 px, for wrapped links at least 36 px, through `::after` so that the layout stays.
- Files are real links, also to the `.md` files.
- `mission.html`, `glossary.html` and `resources.html` are made from the `.md` files. Change the `.md`, then its `.html`.

## Shared behaviour
- Typed answers: a small first letter counts as right, plus „Achte auf den großen Anfangsbuchstaben: …“, but not at the start of a sentence (`gross()`; same rule in the practice).
- The verdict in the score bar appears from five answers on (🏆 from 90 %, 💪 from 75 %, 📈 from 50 %, 🌱).
- „Nur die Fehler noch einmal“ (in „Dein Rückblick“ and in the line at the top, when every question is answered): the wrong questions open again, the right ones stay. The
  first result is kept as an earlier run, and the second tries do not count as first tries (`nurFehler()` in `merken.js`).
- The hub opens the part of the next lesson on the way (`empfehlung()` in `fortschritt.js`). Its search looks at title, teaser and `data-w`; ä may be typed as ä, ae or a.

## Facts and sources
Take rules from a source you opened, and cite it in the lesson. `node tools/quelle.js Büro` shows the entry at Duden, with an address any page as text (`--suche=Komma` only the lines about it). In the cloud session these hosts can be opened: www.duden.de, www.dwds.de,
grammis.ids-mannheim.de, deutsch.lingolia.com, deutschegrammatik20.de, mein-deutschbuch.de, www.srf.ch, www.ch.ch, learngerman.dw.com, www.wirtschaftsdeutsch.de. Goethe,
Wiktionary, Redensarten-Index and the Hueber PDFs refuse automated requests or lead elsewhere.

On 26 December 2026 the central rule of nearly every older lesson was compared with these pages (not „Hören im Meeting“ and „Lange Texte lesen“) and 14 statements were corrected;
the 53 lessons added that day were written with an opened page for each rule, and a second reader checked them.
Long lists were only sampled: verbs with preposition, noun-verb combinations, reflexive verbs with mir. Duden usually allows more than a textbook („wart!“ next to „warte!“, „trotz
dem Regen“ in Switzerland), so check a form there before a question calls it wrong.

**Still without a source:** „offline klären“; state verbs + Futur = usually an assumption; the Fugen-s and „-lich/-ig → -keit“ in „Wortbildung“; letter formulas in
„Eine Beschwerde schreiben“; the dialect forms in „Schweizerdeutsch verstehen“; which idioms are too casual for work (Duden gives only the label). In the lessons of December 2026:
„passt schon“ and the three groups in „Umgangssprache“, „Varia“ as the last item of an agenda, the order of the four questions in „Plural“, „daran sein, … zu“ in „Präsens“, learning aids
such as „ch wie ein geflüstertes j“, „Auf 50, bitte“ when paying, „Kredit“ as a decision about spending, how „akonto“ is settled later. The lesson words them softly.
