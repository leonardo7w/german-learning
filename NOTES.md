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
- Retrofit status: done, all lessons (01–08) are in German. Cheat sheets 0001–0004 are still English,
  0005 to 0007 are German. (See LR-0006.)
- German quotation marks are „…“ (not „…"). Standard spelling with ß; Swiss ss only in
  `games/schweiz.html` and in hints that say so.

## Spaced repetition (standing request)
- The user is **still mixing up cases** (the weak spot), even though adjective endings are now strong
  (38/40). Keep recycling case + ending exercises "every now and then."
- **Convention:** every new lesson opens with a short **3–4 question case warm-up** (Aufwärmen)
  before the new material.
- **Tool:** `lessons/0003-mixed-review-cases-endings.html` is a short, **randomized, repeatable**
  drill (cases-heavy + some endings) — point the user back to it between lessons.

## Score log
- Lesson 0001 (cases): not reported.
- Lesson 0002 (adjective endings): **38/40** — near mastery of declension; residual errors are
  case-selection, not endings.
- Lesson 0004 (prepositions): **27/28** — prepositions + two-way Wohin/Wo solid; no longer a
  case-error source. Residual case risk = dative-verbs + bare case ID.
- Lesson 0005 (determiners): **19/26** — concept fine; misses clustered on adjective endings in the
  determiner+adjective combos. → Adjective-ending recall is fragile under combined load; keep recycling.

## Corrected lesson content (worth recycling, the learner saw the old version)
- L1: "weiterleiten" was explained as dative because of "an jemanden" (that is accusative). Now "jemandem
  etwas schicken".
- L3: "Sie dankt den Kollegen" was marked wrong, but it is right as a plural. Now "den Chef".
- L4: the case drill showed the article, so the answer was visible. Articles are now blanked.
- L6: "Gestern bin ich sehr müde gewesen" was marked wrong. It is correct and common in Switzerland;
  "war" is only the more usual form in Standard German.

## Vocabulary games (`games/`) — growing collection
- Shared Leitner engine (`games/engine.js`, currently `v=8`); boxes 1–5 come back after 0/1/3/7/21 days.
- Content lives in `games/data/*.js`, the pages hold only the game. Card games (arcade landing: `games/index.html`):

  | File | Kind | Content |
  | --- | --- | --- |
  | `gender.html` | `gender` | 413 nouns with plural, 11 topics |
  | `verbs.html` | `meaning` | 244 verbs with past forms |
  | `verb-prepositions.html` | `prep` | 91 verb + preposition + case pairs |
  | `perfekt.html` | `aux` | 130 verbs: haben/sein, Partizip II, Präteritum |
  | `adjektive.html` | `meaning` | 97 adjectives |
  | `konnektoren.html` | `konn` | 49 connector gaps, incl. word order |
  | `redemittel.html` | `cloze` | 77 phrases for meetings, e-mail, phone, offices |
  | `schweiz.html` | `meaning` | 86 Swiss Standard German words |
  | `endungen.html` | `gen` | 48 adjective-ending cells, sentences are generated |

- Other games (built on the `DG` toolkit in `engine.js`; each file explains its data format at the top):

  | File | Content | Good to know |
  | --- | --- | --- |
  | `challenge.html` | 20 mixed exercises a day from the nine decks, weak and due cards first | progress counts for the decks too; `data/challenge.js` lists cards too similar to appear together |
  | `woertle.html` | 280 words, word of the day + free play | new words only as a **new dated batch** at the end of the plan, otherwise past days change |
  | `story.html` | 3 stories, 53 scenes, 16 endings | saved games are lists of answer positions: append answers, never insert |
  | `codereview.html` | 20 texts with 109 language bugs | |
  | `diktat.html` | numbers, 72 sentences, 16 announcements | needs a German voice in the browser; falls back to „Blitzlesen“ |
  | `blitz.html` | der/die/das against the clock | uses the `gender` deck; skips nouns with two genders |
  | `satzbau.html` | 129 sentences, 11 word-order topics | list every acceptable order |
  | `tresor.html` | 135 irregular verbs in 14 vowel families, 273 sentences, 36 Konjunktiv II verbs | wrong dial forms must not be valid in that slot; typed participles also count in `perfekt` |
  | `zeitmaschine.html` | 12 sentences in all six tenses, 17 functions with timelines, 98 exercises | the wrong options are good German with another meaning, so the situation must rule them out; deep links `#<sentence id>`, `#<tense id>`, `#ueben` |
  | `modalverben.html` | one sentence × 6 modal verbs × 6 forms × „nicht“, 24 functions, 7 assumptions/hearsay, 82 exercises | same rule for wrong options; deep links `#<verb>-<form>` (`#muessen-kv`), `#<verb>`, `#vermuten`, `#ueben` |

  `zeitmaschine.html` and `modalverben.html` share `games/vergleich.js` (tabs, practice rounds, deep links). A further
  comparison game needs a data file, its own views and `DG.compare({…})`.

- Modes of the card games: Karten, Quiz, Schreiben (typing, tolerates ae/oe/ue/ss), Liste. Missed cards return in the same round.
- `localStorage` keys: `deutschgame:<id>` = `{cardId: box}`, plus `:due`, `:n`, `:opts`, and
  `deutschgame:_days` for the streak. The other games use `deutschgame:<name>:…`; `:status` is
  the line shown on their arcade tile. **Never rename a card id**: it loses that card's progress.
- **Bump `?v=N` in every game file whenever engine.js or a file in `data/` changes**
  (browsers cache it aggressively — this already caused a stale-"undefined" bug once).
- Every quiz question must have exactly one right answer. Check new distractors for near-synonyms;
  in `prep`, list other valid prepositions in the `no` field, and in `aux` use `noquiz` for
  sitzen/stehen/liegen (haben in Germany, sein in Switzerland).
- Other right answers go into `data/answers.js` (`same` = simply right, `alt` = a synonym, gives a free
  second try). It is loaded before the decks, so the card games and the challenge both use it.
- **Enrich as we progress**: new lesson vocabulary goes into the games; a new game = a new data file.

## Teaching sequence (working plan, revise freely)
1. ✅ The four cases + article system (keystone) — Lesson 0001.
2. ✅ Adjective endings (weak/mixed/strong) — Lesson 0002 (deliberately harder, 40 items).
   - Repeatable mixed-review drill — Lesson 0003 (cases-heavy spaced repetition tool).
3. ✅ Prepositions + cases (Akk/Dat sets + two-way Wohin/Wo) — Lesson 0004. NO warm-up (per user).
   Used varied verbs (legen/liegen/stellen/stehen…) + a verb+preposition (feste Präp.) taster.
4. ✅ Determiners: der-words & ein-words (dieser/jeder/welche/alle/kein/mein + the "eigen" trap) —
   Lesson 0005. First lesson to **open with a case warm-up** (convention now established).
5. ✅ Perfekt vs. Präteritum — Lektion 0006 (auf Deutsch, mit Kasus-Aufwärmen). Ref 0005 + neues
   Spiel `games/perfekt.html`.
6. ✅ All six tenses compared, by function (user request: "see the same sentences across tenses and their
   function/usages") — Lektion 0007, Ref 0006, `games/zeitmaschine.html`. Core idea: Zeitform ≠ Zeit. The lesson
   works with four contrast pairs (seit/vorbei, gleichzeitig/vorher, Plan/Vorhersage, jetzt/früher vermutet).
   The game also shows Nebensatz, Modalverb and Passiv in every tense, as a preview of 7a and 7d.
   Page fetches are blocked in the cloud session, so facts were confirmed through search results. Two points rest on
   general knowledge: Futur II of modal verbs ("wird nicht haben kommen können") and "state verbs + Futur = usually
   an assumption" (worded as a tendency).
7. ✅ Modal verbs compared, also across the tenses (user request) — Lektion 0008, Ref 0007, `games/modalverben.html`.
   Four contrast pairs: nicht dürfen/nicht müssen, soll/sollte, konnte/hätte können, musste sein/muss gewesen sein.
   The percentages in „Vermuten“ come from one university handout and are marked as rough.
8. ← NEXT candidates (in recommended order for the sentence as a whole; verb topics in detail below):
   a. **Nebensätze & Wortstellung** (weil/dass/wenn/obwohl → Verb ans Ende; TeKaMoLo). Highest
      leverage: word order was a flagged weak spot and it's the gateway to complex B2 sentences.
   b. **Konjunktiv II** (wäre, hätte, könnte, würde) — politeness + hypotheticals; very high value
      for Zurich workplace register ("Könnten Sie…", "Ich hätte eine Frage").
      `games/tresor.html` already previews the forms (bonus door).
   c. **Relativsätze** (der/die/das as relative pronouns) — recycles the case system hard.
   d. **Passiv** (werden + Partizip II) — essential for technical/process German.
   e. **Konnektoren & Flüssigkeit** (deshalb, trotzdem, allerdings…) — sounding natural.
      `games/konnektoren.html` already previews these and the verb position from (a).
   f. **Fachwortschatz**: Softwarearchitektur-Deutsch, Meetings, Schweizer Behörden.
      `games/redemittel.html` and `games/schweiz.html` already cover a first set.

### Verb topics still missing (the user asked, December 2026)
| Topic | What exists | What is missing |
| --- | --- | --- |
| Konjunktiv II & conditionals | forms of 36 verbs (`tresor`), modal verbs (Lektion 08) | wenn-Sätze (real, unreal now, unreal past), würde or short form, wishes, „als ob“ |
| Passiv | one sentence in all tenses (`zeitmaschine`, Ref 0006), single sentences in `satzbau` | a lesson: werden/sein + Partizip, with modal verbs, alternatives (man, sich lassen, sein … zu) |
| Infinitiv mit „zu“ | single sentences in `satzbau`, `konnektoren` | when „zu“, um/ohne/statt … zu, or a dass-Satz |
| Konjunktiv I, reported speech | nothing | er sagt, er habe …; news and minutes (C1) |
| Prefix verbs | participle rules (Lektion 06) | separable or not, and what um-, über-, ver-, be- … change |
| Reflexive verbs | hints on single cards | mich or mir, and the fixed pairs with a preposition |
| Verb + preposition | deck with 91 pairs | darauf/worauf, „darauf, dass …“ |
| Imperativ | examples in two games | du/ihr/Sie forms and polite alternatives |
| Partizip as adjective, Nomen-Verb-Verbindungen | 21 phrases with noun + verb in `redemittel`, no participles | die steigenden Kosten; eine Entscheidung treffen (C1) |

Suggested order: conditionals → Passiv → Infinitiv mit „zu“ → the smaller ones → Konjunktiv I and participles for C1.

## Lesson UX conventions (added per user request)
- Every lesson has **prev/next navigation** + "All lessons" (hub) link at the bottom, and a top Hub link.
- File mentions are **real hyperlinks**, including to the **.md files** (Glossary.md, Mission.md) and
  the HTML cheat sheets — no more plain-text/`<code>` references.
- The hub (index.html) **Workspace** section links the rendered HTML docs (mission/glossary/resources.html).
- New lessons open with a 3–4 question **case warm-up** (spaced repetition).

## Rendered workspace docs (.md → .html)
- `mission.html`, `glossary.html`, `resources.html` are **styled HTML renderings** of the matching
  `.md` files, so they display nicely on GitHub Pages / mobile instead of as raw markdown.
- The **`.md` files remain the source of truth** (the /teach workflow reads them). When a `.md`
  changes, **regenerate its `.html` sibling** to keep them in sync. NOTES.md and learning-records/
  are internal and intentionally NOT rendered.

> Note on file numbering: lessons/0003 is the review drill, so the prepositions lesson is file 0004.
> User refers to prepositions as "L3" verbally — the warm-up they want "in L4" = the NEXT teaching
> lesson after prepositions (file 0005).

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
