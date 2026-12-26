# Writing and changing lessons

Read before writing a lesson or a cheat sheet, or moving one. A finished lesson is read by someone else with `docs/review-checklist.md`.

## Order of the course
Increasing difficulty; prepositions before the verbs; all verb lessons in one row. File number = position = label on the page = number of the cheat sheet. The list with
names, parts and practice topics is `games/data/training/index.js`; the core idea of each lesson is the teaser on its tile on the hub.

Learning records up to 0006 use older numbers: 0001 Die vier Fälle, 0002 Adjektivendungen, 0003 review (removed), 0004 Präpositionen, 0005 Artikelwörter, 0006 Perfekt und
Präteritum. `404.html` sends every old address to the page with the same name after the number.

**Inserting a lesson:** renumber the files behind it, or add it as a new part at the end. Also change: links of both neighbours, label, cheat sheet, hub tile (with
search words in `data-w="…"`), links in `games/`, `index.js`, `404.html`. `tools/test` finds what was forgotten.

## Build
- **Model:** `lessons/0031-bedingungen.html`. Goal, warm-up, idea with a `steps(…)` stage, contrast pairs (`.duo`), one table, then A choose, B write (`makeGap`,
  accepts ae/oe/ue/ss), C find the mistake, D scene. 15–20 questions besides the warm-up.
- **Shared parts:** look and question types are in `assets/lektion.css` and `assets/lektion.js` (its head lists them: `mc`, `wr`, `rf`, `makeMC`, `makeGap`, `steps`). A lesson
  has its own `<style>` only for what no other lesson needs. Something a second lesson could use goes into `assets/`. After changing a shared file raise its `?v=` in **all**
  pages (a test compares them), otherwise phones keep the old one.
- **Warm-up:** `<div id="aufwaermen"></div>`, `assets/warmup.js`, then `Aufwaermen('kette','fehler');`. Eight formats, a different pair than the neighbours
  (`grep -o "Aufwaermen('[^)]*" lessons/*.html`). New tasks go into the lists at the top of `warmup.js`; the first field of a task is its permanent id. The first three
  lessons teach exactly this and have none.
- **End:** box „Jetzt vertiefen“ with the practice stop (its first 🎯 link becomes the button in „Dein Rückblick“), links to the neighbours and the hub, sources, then
  `fortschritt.js` and `merken.js`.
- **Practice pack** with three levels in `games/data/training/` and new words in the card decks (`docs/games.md`).
- **Cheat sheet** in German, at most two A4 pages.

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
- The hub opens the part with the lesson used last. Its search looks at title, teaser and `data-w`; ä may be typed as ä, ae or a.

## Facts and sources
Take rules from a source you opened, and cite it in the lesson. In the cloud session these hosts can be opened: www.duden.de, www.dwds.de,
grammis.ids-mannheim.de, deutsch.lingolia.com, deutschegrammatik20.de, mein-deutschbuch.de, www.srf.ch, www.ch.ch, learngerman.dw.com, www.wirtschaftsdeutsch.de. Goethe,
Wiktionary, Redensarten-Index and the Hueber PDFs refuse automated requests or lead elsewhere.

On 26 December 2026 the central rule of nearly every lesson was compared with these pages (not „Hören im Meeting“ and „Lange Texte lesen“) and 14 statements were corrected.
Long lists were only sampled: verbs with preposition, noun-verb combinations, reflexive verbs with mir. Duden usually allows more than a textbook („wart!“ next to „warte!“, „trotz
dem Regen“ in Switzerland), so check a form there before a question calls it wrong.

**Still without a source:** „offline klären“; state verbs + Futur = usually an assumption; the Fugen-s and „-lich/-ig → -keit“ in „Wortbildung“; letter formulas in
„Eine Beschwerde schreiben“; the dialect forms in „Schweizerdeutsch verstehen“; which idioms are too casual for work (Duden gives only the label).
