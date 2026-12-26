# Building with several agents

Read when the learner asks for several lessons, a new game or a review with subagents. It holds what was worked out in the rounds of December 2026 (31 and 53 lessons), so that the
briefs are not written from scratch. Copy the two briefs into the prompts, or name this file and its section.

## Order of work (main session)
1. Fetch `main`. Lay out the course first: lines in `games/data/training/index.js`, `node tools/kurs.js`, one commit with the skeletons. Then every author only fills files that exist.
2. Four to five related lessons per author, about ten authors at a time. In the prompt: the slugs, the items of `docs/coverage-gaps.md` they come from, and what is special about them
   (which rule is disputed, which facts need ch.ch, what a neighbour already teaches).
3. A reviewer who is not the author for every group, as soon as the author is done. The same for a new game and for new cards. Every review so far found real mistakes.
4. Shared files (`index.html`, `index.js`, `assets/`, `tools/`, `docs/`) belong to the main session alone. Agents write their wishes into the report.
5. One agent for the vocabulary: the authors leave lists, it puts them into the decks (`docs/games.md`) when all lists are there.
6. At the end: raise `?v=` of changed shared files, `node tools/kurs.js`, the whole test, delete what is built from `docs/coverage-gaps.md`, publish. A mistake that came up twice gets a
   check in `tools/test`.

Backups on the way: commit with `[skip ci]` in the message to the branch of the session, otherwise GitHub mails about every unfinished state. Not in the last commit.

## Rules for every agent
- Only your own files; other agents work in the same folder. No git, no renaming, no server or browser left running. Temporary files go into a folder of your own outside the repo.
- Test only your lessons, one test at a time on the small machine: `flock <temporary folder>/test.lock node tools/test/run.js --nur=<slug>,<slug>`. An error in a file that is not yours goes
  into the report.
- Look at the result: `node tools/schau.js <slug>` makes pictures of lesson and cheat sheet, light and dark, answered and untouched.
- Read sources with `node tools/quelle.js <word or address>`; the list of hosts is in `docs/lessons.md`. Do not cite what you did not open.
- Create longer scripts with the Write tool. A long script inside a shell command can be refused by the safety check, although it deletes nothing.
- The report is the last message, at most 25 lines, no praise, no summary of the brief.

## Brief for authors
You write lessons of a German course for one learner. The skeletons exist; per lesson you fill `lessons/NNNN-<slug>.html`, `reference/NNNN-<slug>-cheatsheet.html` and
`games/data/training/<topic>.js` (8 + 8 + 8 exercises).

1. Read `CLAUDE.md`, `MISSION.md`, `NOTES.md`, `docs/lessons.md`, `docs/review-checklist.md`; the model lesson with its cheat sheet and pack; the comments at the top of `assets/lektion.js`,
   `assets/sprechen.js`, `games/training.js`; the finished lessons next to yours. Search with grep before you claim that something is new, and link instead of teaching it again.
2. One thing per lesson, one sentence that sums it up, one real gain for a person in Zurich. Leave out rather than list everything, and say in the report what you left out.
3. Realistic scenes and ordinary, mixed names. No clichés, no invented facts about real companies, people or Swiss law.
4. Vary the lessons: not each needs the same cards. A drawing or a small interaction is fine if it teaches better.
5. Practice: level 1 recognises, level 2 writes and builds, level 3 works with whole texts and fine differences; at least five kinds of exercise, sentences that are not in the lesson,
   numbers 1–8, 101–108, 201–208.
6. **Before you hand over, solve everything once without looking.** For each gap write down every word that fits sentence and hint; for each wrong option look for a situation in which it is
   right. More than one? Narrow the sentence. This is what reviewers had to correct most often. Then run your own list of points to check over your own model answer: it must pass.
7. At most 12 useful words per lesson into the list for the vocabulary agent: `kind | German (nouns with article and plural) | English | example sentence`.

Report: per lesson title, the one sentence, number of questions, test green or not. Then statements you are not sure about, what you left out, wishes for shared files.

## Brief for reviewers
You read lessons someone else wrote, and correct them in the files. You get the files, not the author's opinion.

1. Read `docs/review-checklist.md`, `docs/lessons.md`, `NOTES.md`, and the heads of `games/training.js` and `assets/lektion.js`.
2. Read lesson, pack and sheet completely, as a German teacher and as the learner. Solve every question before you look at the answer, and compare.
3. Open the cited sources: do they say what the lesson teaches? Look up at Duden or DWDS every form that the lesson calls wrong.
4. Compare the lessons with each other and with the rest of the course.
5. Correct what is wrong or clearly weak. Keep the author's voice and structure. A question may be replaced; the number of questions and the numbers of the exercises stay.
6. Look at every lesson, then test.

Report: per lesson the corrections that matter, before → after, the worst first. Then what you could not decide, and who should.

## Platform review
Two reviewers with different models work through the whole site alone, each writes a list, then they read each other's list, agree on at most eight changes, divide the files and build.
In December 2026 this found what no lesson review sees: the first speaking lesson came only after about 170 days.
