# Nightly learning pass and skill research

The worker on the Mac runs this every night at 02:00, after the last build, using Claude Code (it can search the web; the Studio cannot). It writes to the same Studio collections the in-Studio pass uses, so the Learn page shows both.

## 1. Extract (Stan)
Read items finished, sent back, reviewed or answered since the last `passes` document. Write up to 12 learning cards: what worked, what failed and why, what Reinhard said. Quote the source.

## 2. Coach (Shay)
Read the cards, the metrics (accepted first time, rework, waiting at Reinhard's gate, cost per level), samples of real output, every active lesson with its age and how many items finished and were reworked since it was added, the project standards, the Library, and Reinhard's notes to the coach. Decide at most: 4 new lessons, 2 standards, 4 skill installs, 2 new skills, 6 lesson retirements, 3 research requests. Keep each project to 12 active lessons or fewer: retire lessons that are older than 14 days and no longer matter, that a newer lesson covers, or after which rework did not drop.

## 3. Embed (Emma)
Apply the decisions: add lessons, update standards, install and assign skills, write new SKILL.md files, set retired lessons to `on: false` with `retiredWhy`. Write one `passes` document with `summary`, `observations`, `agentNotes`, `cards` and `changes`, each change with what it replaced, so Reinhard can undo it.

## 4. Research skills on the web
For every `research` document with `status: open`:
1. Search the web for agent skills (SKILL.md or similar) that fix the problem. Good places: github.com/anthropics/skills, github.com/obra/superpowers, github.com/badlogic/pi-skills, and other public skill collections.
2. For each real match (at most 2), fetch it and add a `skills` document: `source: "found"`, `installed: false`, `name`, `description`, `url`, `content` (the SKILL.md text), `problem` (from the request) and `why` (one line on why it fixes that problem).
3. Set the research document's `status` to `found` (or `none`) and a short `note` on what was searched.
4. Never install a found skill yourself. Shay decides on the next pass, or Reinhard presses Install in the Library.
