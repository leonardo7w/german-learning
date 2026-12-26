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
| `lessons/` | 28 HTML lessons in five parts, from the cases and prepositions to C1 verb topics (`0001-…html`), with a shared warm-up (`warmup.js`) |
| `reference/` | Cheat-sheets to revisit (grammar tables, etc.) |
| `games/` | Practice for every lesson in three levels (`training.html`), and games: a daily challenge, a daily word, branching stories, listening, word order, irregular verbs, side-by-side comparisons of all six tenses and of the modal verbs, plus nine spaced-repetition card decks |
| `schrift.css` | The text size of all pages, in one place |
| `farben.css` | The dark theme of all pages; it follows the system setting |
| `learning-records/` | Decision-grade records of what you've learned |
| `.claude/skills/teach/` | The installed teaching skill |

> No build step: open `index.html` in a browser. Game progress is stored in that browser's
> `localStorage`; the games page can save it to a file and load it again on another device.

## Updating the skill

The `/teach` skill is vendored from `mattpocock/skills` (`skills/productivity/teach`).
To update it, re-copy that directory into `.claude/skills/teach/`.
