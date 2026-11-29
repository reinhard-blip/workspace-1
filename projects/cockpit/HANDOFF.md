# Reinhard's Studio: handoff for a new chat

## What it is
One board where AI agents run Reinhard's projects end to end: idea → backlog → refine (spec) → build → test → final demo → done. The first project is GBrain (chief of staff).

- **Studio (the board):** https://claude.ai/artifact/6X68kW5U6kHHMsXRmcdHY6. A private claude.ai artifact whose data lives in the artifact database (items, epics, projects, agents, skills, runs, lessons, passes, settings).
- **Dispatcher:** Claude Code on Reinhard's Mac in `~/Desktop/Gbrain`. A launchd loop starts builds the moment a slot frees up; a Haiku sync runs after each build and every 10 minutes when idle.
- **Rules for the Mac:** `projects/cockpit/WORKER-CONTRACT.md` on branch `claude/fervent-mendel-5hwodb` of `reinhard-blip/workspace-1`. Agent cards are in `projects/cockpit/agents/`, skills in `projects/cockpit/skills/`.

## The flow on the Board (Board is the control page)
| Column | Who | Auto switch |
|---|---|---|
| Backlog | Groomer (prioritises, finds duplicates) | Auto-groom (always on), pull top 3 into Refine |
| Refine | Refiner (O) talks it through, sizes level 1–4, writes spec incl. "How to demo it" | Stand-in refines |
| Ready to build | Sizer orders by what unblocks most | Auto-launch |
| Building | Builders (Opus/Sonnet), N builds at once | Personal credit fallback |
| Asks from the team | Builders ask; Stand-in (O) answers unless it would send/share/schedule | Auto-answer |
| Testing | Checker (fresh session) tests against spec | Auto-test (always on), send failures back (max 2) |
| Final demo | Reinhard (or Stand-in; never spikes) | Auto-review |
| Done | Archive with a retro record after 3 days | Auto-archive |

Swimlanes per epic, with Backlog as the top lane. A card starts when its blockers are done or have passed the Checker.

## Money
- Backbase (corporate) $70/day cap. Then personal (Claude plan usage only, never extra-usage credits).
- Personal limit $300/day until Mon 30 Nov 23:00 UTC, then $150.
- Most agents are temporarily on Opus. The Team page has "Switch them back to Sonnet".

## Learning loop
Extractor → Studio coach (O) → Embedder: every night at 02:00 on the Mac, and in the Studio when the last pass is more than 12 hours old. The coach reads pass rate, cost per passed card, turns, the Refiner scorecard, Stand-in overrules, skill evidence and one signal per auto switch. It writes lessons; skill and level changes are proposals Reinhard OKs on Learn.

## Rules that never change
- Nothing is sent, shared or scheduled without Reinhard's yes.
- Client pages stay private.
- Reinhard has ADHD: be crisp. Lead with the answer, short bullets.
- The Studio is updated by publishing the artifact. Bump `BUILD` in the page and `settings/app.build` so old open tabs pause and show Reload.

## Open as of 29 Nov morning
- Building stopped after 23:20 on 28 Nov: 11 ghost "running" jobs probably held the slots. Reinhard was given a Dispatcher prompt to requeue them and to add a 45-minute heartbeat rule. Confirm it worked.
- GB-42 and GB-5 wait for Reinhard: they change scheduled jobs.
- 19 cards are in Final demo for Reinhard.
