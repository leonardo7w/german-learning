# 🇩🇪 German Learning

A personal, stateful workspace for learning German with [Claude Code](https://claude.com/claude-code),
powered by the [`/teach` skill](https://github.com/mattpocock/skills) by Matt Pocock.

## Getting started

Open this repo in Claude Code and run:

```
/teach German
```

On the first run, the teacher will interview you about *why* you want to learn German
(your mission), then produce short, beautiful, interactive HTML lessons — one tightly-scoped
thing at a time — and track your progress across sessions.

## What lives here

| Path | Purpose |
| --- | --- |
| `MISSION.md` | Why you're learning German + what success looks like |
| `RESOURCES.md` | Curated, high-trust learning sources |
| `GLOSSARY.md` | Canonical German terms you've mastered |
| `lessons/` | 111 HTML lessons in 14 parts, from the cases to C1 style, with pronunciation, speaking, reading and writing (`0001-…html`); each ends with a speaking or a writing task |
| `reference/` | Cheat-sheets to revisit (grammar tables, etc.) |
| `games/` | Practice for every lesson in three levels (`training.html`), and games: a daily challenge, a daily word, branching stories, speaking against the clock, listening, word order, irregular verbs, side-by-side comparisons of all six tenses and of the modal verbs, plus eleven spaced-repetition card decks |
| `assets/` | What the pages share: `lektion.css` and `lektion.js` (look and question types of the lessons), `sprechen.js` and `gespraech.js` (speaking tasks and conversations), `blatt.css` (cheat sheets), `warmup.js`, `schrift.css` (text size), `farben.css` (dark theme, follows the system), and `fortschritt.js`, `stand.js`, `merken.js` (remember answers, mistakes and lesson ratings in the browser; save and load them as a file) |
| `manifest.webmanifest`, `assets/icon*` | Name and icon for the phone's home screen (no offline copy) |
| `tools/kurs.js` | Keeps the course in order: file numbers, links and the hub follow `games/data/training/index.js` |
| `tools/progress-report.js` | Turns that file into a report for the teacher: `node tools/progress-report.js <file>` |
| `tools/schau.js` | Phone pictures of a lesson or page, light and dark: `node tools/schau.js <lesson>` |
| `tools/quelle.js` | Reads a word at Duden or any source page as plain text: `node tools/quelle.js <word or address>` |
| `tools/test/` | Checks for the whole site: `node tools/test/run.js`; they also run on every push |
| `docs/` | How lessons, games and learner data work, a checklist for reviewers, the briefs for work with several agents, topics still missing |
| `learning-records/` | Decision-grade records of what you've learned |
| `.claude/skills/teach/` | The installed teaching skill |

> No build step: open `index.html` in a browser. Progress is stored only in that browser's
> `localStorage`. The hub saves it to a file, to load on another device or to give to the teacher in the chat (it is personal: do not commit it).

## Updating the skill

The `/teach` skill is vendored from `mattpocock/skills` (`skills/productivity/teach`).
To update it, re-copy that directory into `.claude/skills/teach/`. Keep `GLOSSARY-FORMAT.md`: the newer version no longer has it, but `GLOSSARY.md` follows it.
