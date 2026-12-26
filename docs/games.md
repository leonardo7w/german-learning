# Games and practice stops

Read before changing anything in `games/`. The comment at the top of each file in `games/` and `games/data/` explains its format; this page has what goes across files.

## Rules for all of them
- **Exactly one right answer per question.** Check new wrong options for near-synonyms. Other right answers go into `data/answers.js` (`same` = simply right, `alt` =
  a synonym, `opp` = another opposite; the last two give a free second try). `data/challenge.js` lists words too close in meaning to stand against each other
  (`near`): add new verbs, adjectives and Swiss words there.
- **Useful words first.** New cards come in random order. Rare or special words of a deck go into its `late` list; they come after all the others.
- **Ids are permanent.** Renaming a card id or an exercise number loses its progress. New ones get a new number.
- **Raise `?v=N`** in every page of `games/` when `engine.js` or a file in `data/` changes. Browsers keep old scripts for a long time.
- **Colours that carry meaning** (der blue, die red, das green; haben, sein): such options are `class="opt tint" style="--t:var(--die)"` and keep their colour after the
  answer. Right and wrong are always marked with ✓ and ✗ too, never by colour alone.
- **New game:** a data file, a page, a tile in `games/index.html` with `data-neu="YYYY-MM-DD"` (shows „NEU“ for 60 days), its name in `SPIELE` in `fortschritt.js`,
  its answers through `DG.logAnswer`. A new card deck also goes into `challenge.html`.

## Card games
One engine, `engine.js`; content in `data/<deck>.js`. Boxes 1–5 come back after 0/1/3/7/21 days; a new card that is right at first sight starts in box 3 (known words: three days, then typed), also in the challenge. A round has 10 cards: due ones first, then new ones; box 1–2 = quiz, from
box 3 on writing (at most 5, at the end). Missed cards return up to twice in the round. „Karten“, „Quiz“, „Schreiben“ and „Liste“ are there as an extra choice.

| Deck | Asks | Good to know |
| --- | --- | --- |
| `gender` | der/die/das and plural | a known article is left to `blitz` and the challenge (`steady`) |
| `verbs`, `adjektive`, `schweiz` | meaning | adjectives also by the opposite, Swiss words also by the word from Germany (`cue`) |
| `verb-prepositions` | preposition and case | other valid prepositions go into the `no` field |
| `perfekt` | haben/sein, Partizip II | typed: only regular participles, the irregular ones belong to `tresor` (`extra`). `noquiz` for sitzen/stehen/liegen (haben in Germany, sein in Switzerland) |
| `konnektoren` | the connector; where the verb goes | „Wohin mit dem Verb?“ needs exactly one right place, so connectors with two word orders stay out |
| `redemittel` | gaps in phrases | |
| `endungen` | adjective endings | sentences are generated |
| `kleine-woerter` | adverbs and other small words in a gap | id `kleinewoerter`. Two situations per word; each must rule out all three wrong words. The quiz shows no English, writing does. Words of other decks stay out |
| `dativ` | Akkusativ or Dativ after a verb | 84 verbs. Every topic mixes both cases. No weak nouns (Kollege, Kunde, Nachbar) with dative verbs: „den Kollegen“ would also be right as a plural |

What a game never asks again must not count as due on the overview (`data-steady`, `#fam`, `#blitz`). Keys: `deutschgame:<id>` = `{taskId: box}` (a task is a card, or
`<cardId>#pl` / `#pp` for plural and participle), plus `:due`, `:n`, `:opts`; `deutschgame:_days` for the streak; `:status` = the line on a tile.

## Other games
Built on the `DG` toolkit in `engine.js`.

| Game | Good to know |
| --- | --- |
| `challenge` | 20 mixed exercises a day from all decks, weak and due cards first; progress counts for the decks too |
| `woertle` | new words only as a **new dated batch** at the end of the plan, otherwise past days change |
| `story` | saved games are lists of answer positions: append answers, never insert |
| `diktat` | needs a German voice in the browser; falls back to „Blitzlesen“ |
| `satzbau` | list every acceptable order |
| `tresor` | wrong dial forms must not be valid in that slot |
| `blitz` | uses the `gender` deck, without nouns of two genders |
| `codereview` | texts with language bugs |
| `reden` | „Redezeit“, speaking against the clock with `assets/sprechen.js`: 88 cards, 8 topics, three levels. Nobody grades: the learner's own verdict calls `DG.logAnswer()` without a record, so it counts for the day and the streak, never as right or wrong. „Nochmal üben“ = box 3 (back after 3 days), then box 4 (a week), box 5 = done. A model answer has at most two words per second of the task. Deep links: `#<topic>-<number>` one card, `#<topic>` a round, for example `reden.html#tel-5`; `#karte` one card that fits the learner („Eine Minute sprechen“ on the hub) |
| `zeitmaschine`, `modalverben` | share `vergleich.js` (`DG.compare({…})`). The wrong options are good German with another meaning, so the situation must rule them out. Deep links: `#<sentence id>`, `#<tense id>`, `#<verb>-<form>`, `#vermuten`, `#ueben`. The percentages in „Vermuten“ come from one university handout and are marked as rough |

## Practice stops (`training.html`)
Every lesson is followed by one: the row under its tile on the hub, the box „Jetzt vertiefen“ in the lesson, and the overview. Lessons without an own pack lead to the
game made for them. Each part of the course ends with a „Zwischenstopp“ of 12 mixed exercises; a star there leads on to the next lesson of the learner's way (`STAND.empfehlung()`).

- **Three levels:** Erkennen (choose, sort, match), Anwenden (type, build sentences, find a mistake), Profi (whole texts, fine differences). Rounds of 8, star from 6 right.
- **Difficulty:** add or move exercises in `data/training/<topic>.js` (three plain lists; the seven types `w l s b f p t` are explained in `training.js`). Round length and
  star threshold are constants at the top of `training.js`. The counts `c:[…]` in `data/training/index.js`, which also holds the order of the course, must fit.
- **What comes back** (`note()` in `training.js`): right at first sight = done. Wrong → next day; right then → once more a week later. „Heute wiederholen“ is one portion of
  at most 12: due ones first (up to 8 missed recently), free places are filled with exercises not seen for 21 days. A lesson costs about 12 later answers, so one round
  a day keeps up. Before, every exercise returned four times and the pile grew to over 300. When nothing is due, a round of refreshers is offered from 6 on.
  `STAND.wiederholen()` in `fortschritt.js` is the one place that counts.
- **„Kann ich das schon?“** is a round of ★★ before the lesson was opened: with the star the lesson counts as known, without it the button leads to the lesson.
- A checkpoint opened before the end of its part takes only topics already begun (three or more) and gives no star.
- During a round only „Beenden“ leads out; a round of a topic has its own history entry, so the back gesture ends the round.
- Addresses: `?t=<topic>`, `?t=<topic>&l=2` (starts a round of that level), `?z=<part>`, `?t=heute`, nothing = overview. Drawings: `training-bilder.js`.
