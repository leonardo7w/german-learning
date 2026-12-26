# German Learning Workspace

This repository is a **stateful teaching workspace** for learning German, driven by
the `/teach` skill (installed at `.claude/skills/teach/`).

> **Workflow:** Pushing directly to `main` is allowed. No pull requests, branches, or
> approvals are needed — just commit and push to `main`.

## How this workspace works

Run `/teach` to start or continue a German lesson. The skill treats this repo's
root as the workspace and reads/writes the following state:

- `MISSION.md` — why I'm learning German and what success looks like. Grounds every lesson.
- `RESOURCES.md` — curated, high-trust sources for German learning.
- `GLOSSARY.md` — canonical terminology (built up only as concepts are genuinely understood).
- `NOTES.md` — my learning preferences, results and open questions. Read it before teaching or changing content.
- `lessons/*.html` — beautiful HTML lessons (`0001-<slug>.html`; the number is the position in the course,
  so refer to a lesson by its name). They hold only their own content.
- `assets/` — everything lessons and pages share: look, question types, warm-up, dark theme, learning record. Read it before writing a lesson.
- `reference/*.html` — compressed cheat-sheets / reference material to revisit.
- `learning-records/*.md` — what I've actually learned (`0001-<slug>.md`), used to gauge my zone of proximal development.

- **Learner data** — the site records answers, mistakes and lesson ratings in the user's browser only. At the start of a teaching session, ask for the
  file from the hub („Lernstand für deinen Lehrer speichern“) and run `node tools/progress-report.js <file>`; what to do with it is in
  `docs/learner-data.md`. The repo is public: never commit the file, the report or free-text answers without asking.

- `games/*.html` — vocabulary and grammar games on one shared engine (`games/engine.js`).

See `.claude/skills/teach/` for the formats. Where the skill and this file or `docs/` differ, this file and `docs/` win: the number of a lesson
is its position in the course (`node tools/kurs.js`), it does not simply count up.

Read when needed:

- `docs/lessons.md` — before writing, changing or moving a lesson or cheat sheet; also which sources can be opened.
- `docs/review-checklist.md` — when reviewing a lesson or practice pack. Give it to every reviewer.
- `docs/parallel-work.md` — when I ask for several lessons, a game or a review with subagents: order of work and the briefs.
- `docs/games.md` — before changing anything in `games/`.
- `docs/learner-data.md` — when I give you my progress file, or before touching what the site stores.
- `docs/coverage-gaps.md` — when choosing what to build next.

Tools: `node tools/schau.js <slug>` makes phone pictures of a lesson or page, `node tools/quelle.js <word or address>` reads Duden or another source as text.
Use them instead of writing your own scripts.

## Conventions for the teacher (Claude)

- Ground all teaching in `MISSION.md`. If it's empty or unclear, interview me first.
- Draw knowledge from `RESOURCES.md`, not parametric guesses; cite sources in lessons.
- Each lesson teaches exactly one thing, tied to the mission, in my zone of proximal development.
- Lessons are German-language learning content, and since Lektion 01 they are **written entirely in
  German** (full immersion, pitched ~B1): explanations, instructions, headings and quiz feedback.
  The hub and the games UI are German too; only the explicit vocabulary translations (English
  meanings in the games) stay English. Workspace docs (MISSION/NOTES/RESOURCES/learning-records,
  GLOSSARY definitions) stay English. See `learning-records/0006` and the language policy in `NOTES.md`.
- Every new lesson opens with the shared warm-up (`assets/warmup.js`: one round on cases, one with exercises from earlier lessons),
  new vocabulary introduced in a lesson gets added to the games in `games/`,
  and every lesson is followed by a practice stop with three levels (`games/training.html`).
- Run `node tools/test/run.js` before every push (about 70 seconds). The same checks run on GitHub after it. A mistake that a machine can find gets a check there.
- Keep lessons openable with a single command (e.g. `open lessons/0001-*.html`).
