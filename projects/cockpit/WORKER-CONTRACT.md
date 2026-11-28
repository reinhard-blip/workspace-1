# Worker contract

The board (Cockpit) is the source of truth. Workers read and write its database. Field names below are exact.

## Read before every run
- `projects/<id>`: `context` (the project's CLAUDE.md), `standards`, `workdir`.
- `lessons` where `project` matches and `on` is true.
- `skills` where `installed` is true and the worker's agent id is in `agents`: inject `content`.
- `agents/<id>`: `model`, `modelId`, `effort`, `budgetUsd`, `spentUsd`, `paused`. Run each agent with `--model <modelId>` at its `effort`, unless the item sets `loop.effort` (level 1–2 items use `medium`): then use that. Opus builders take level 4 only; Sonnet builders take levels 1–3. Do not start work for a paused agent or one over budget.

## Heartbeat
- At every check write `agents/bo.lastSeen` (ISO time). The Studio shows "No worker connected" when it is older than 45 minutes.

## Builder loop
- Items with `loop.state = waiting` start by themselves: when every item in `blockedBy` is done, set `loop.state = queued`.
- Pick items with `stage = building` and `loop.state = queued`, highest priority first, respecting `blockedBy`.
- Run `claude -p "/goal <loop.goal>"` in the project's `workdir`; use `loop.mode = endless` to drop the turn cap. Respect `loop.cap` (level 1: 5, level 2: 6, level 3: 15, level 4: 25 turns). Run up to `agents/bo.slots` builds at once (default 5). Set `loop.state = running` when a build starts. As soon as a build finishes, start the next queued item in Studio order (`rank`), without waiting for the next 30-minute check.
- While running write `loop.state = running`, `loop.turns`, `loop.costUsd`, `loop.agent`, `loop.model`.
- Stop when `loop.state = stop_requested`.
- When the builder needs Reinhard's input, write `ask` = `{headline (under 15 words), kind: yesno | choice, options, from: <agent id>, answered: false}` and set `loop.state = needs_you`. It shows in Asks from the team. When he answers, the Studio sets `loop.state` back to `queued`; carry on using `answer.value` and `answer.note`.
- On finish write `loop.state` (met, capped, impossible, needs_you), `loop.reason`, and `output.summary`, `output.files[]`, `output.excerpt` (first ~4,000 characters of the main file), `output.at`. If met, set `stage = verify` and `verify.state = requested`.
- Append a run record to `runs`: `{agent, item, project, epic, model, kind: "build", costUsd, tokens, skills[], at}`.

## Verifier
- Pick items with `stage = verify` and `verify.state = requested`.
- Who checks: Sven (`vera`, Sonnet) for level 1–3 items; Opal (`opal`, Opus) for level 4 items. Run the check with that agent's `modelId`.
- Open a NEW session (never the builder's). Check every line of `spec.doneWhen` with quoted evidence. Change no files.
- If a check needs Reinhard's judgement (taste, a choice only he can make), write `ask` the same way as a builder (`from: vera` or `from: opal`) and set `verify.state = needs_you`. His answer sets it back to `requested`; carry on with `answer.value` and `answer.note`.
- Write `verify.report`, `verify.state = passed | failed`. If passed set `stage = checking`.
- Append a `runs` record with `kind: "verify"`.

## Budgets
- After each run add the cost to `agents/<id>.spentUsd`. Budgets are per week (Monday to Sunday). If this week's spend reaches `budgetUsd`, stop building for that agent until Monday or until Reinhard raises it.

## Nightly
- At 02:00 run `LEARNING-PASS.md`: the learning pass (Stan, Shay, Emma) and the web research for skills.

## Epic budgets
- Do not start an item when its epic's `budget.usd` is set and the epic's spend has reached it. Leave it queued and say so in `loop.reason`.

## Names
- Agent names start with their model's letter: S for Sonnet, O for Opus.

## Gated builders
- An agent with `gated: true` (Finn, Fable 5.2) only builds an item when that item has `allow.<agent id>` set. Reinhard sets it with the Allow button. Never pick a gated builder yourself.

## Builders
- Opus 5.5: Otto, Olive, Oscar. Sonnet 5.5: Sam, Sky, Sol. Fable 5.2: Finn (gated). The night build is retired; Otto is now a regular builder.

## Slots, daily cap and asks
- Slots: run up to `agents/bo.slots` builds at once (default 5). Reinhard sets this on the Building column.
- Continuous pickup: when a build finishes, start the next `queued` item in `rank` order straight away. Set `loop.state = running` when it starts.
- Daily cap: the Backbase cap is `agents/bo.dailyCapUsd` (default 70). If `agents/bo.capLift.date` is today, use `capLift.usd` instead. When today's spend reaches the cap, start nothing new, finish running builds, and write `agents/bo.capHit = {date: today, spentUsd, capUsd, at}`. If Reinhard lifts it, `capHit.resolved = "lifted"`: carry on up to the new cap. If `"kept"`: wait until tomorrow.
- Asks free the slot: a build that needs Reinhard never waits inside its run. Write `item.ask`, set `loop.state = needs_you`, save progress in `output.summary`, end the run and start the next queued item. When he answers, the Studio sets the item back to `queued`; it rejoins the queue and resumes with `item.answer`.

## Names, roles and skill evidence
- The worker is now called the **Dispatcher**. Agents are named by job with their model letter, e.g. Builder 1 (S), Checker (S), Studio coach (O). Ids in the database (`ada`, `vera`, …) are unchanged.
- Skills apply by role: a skill applies to an agent when `skills/<id>.installed` is true and its `roles` include the agent's `role` (or `agents` includes its id). Load those into each build.
- Every build and check reports which skills it actually applied: write `runs/<id>.skillsUsed` (ids) and `output.skillsUsed`. Write `[]` when none were used. The Studio coach compares pass rates with and without each skill and removes skills that are loaded but never used.

## Usage limit: switch to personal
- When a Backbase build fails because of a usage or rate limit, stop starting Backbase builds and write `agents/bo.limitHit = {account: "backbase", at, resetAt (if known), message}`.
- The Studio shows Reinhard a banner. **Switch to personal** sets `agents/bo.payer = {mode: "personal", since}`: run the next builds with `CLAUDE_CONFIG_DIR=~/.claude-personal claude -p` and write `payer: "personal"` on each run. Personal spend has its own daily cap ($20).
- **Back to Backbase** sets `payer.mode = "backbase"`. **Wait for reset** sets `limitHit.resolved = "wait"`: start nothing until the limit resets, then clear `limitHit`.
- Never switch accounts without that click.

## Skill proposals
- The Studio coach does not install or remove skills directly. It writes `skills/<id>.proposal`; Reinhard approves in the Studio. Load only skills with `installed: true`.

## Make every build easy to review
- Builder: on finish, write `output.howToCheck`: up to 3 plain steps Reinhard can follow on his Mac in 2 minutes to see it working (the exact file to open or command to run, and what he should see). Write `output.files` as paths relative to the GBrain folder, one per entry.
- Checker: write `verify.lines`: one entry per done-when line, in order, `{ok: true|false, evidence: "one short sentence"}`, as well as `verify.report`.

## Stand-in (autopilot) and cap fallback
- When `agents/bo.autopilot.on` is true, run the Stand-in (`agents/stand-in.md`, Opus, `claude-opus-5-5`) on every sync for items with an unanswered ask, `loop.state` capped or impossible, or `verify.state` failed. Follow its hard limits exactly. Log each decision in `item.autopilot[]`.
- When `agents/bo.capFallback` is `"personal"` and today's Backbase spend reaches the cap, switch builds to the personal login (`CLAUDE_CONFIG_DIR=~/.claude-personal`) and keep going up to the personal daily cap `agents/bo.personalCapUsd` (default $20, editable in the Studio). Write `payer: "personal"` on each run and `agents/bo.payer = {mode: "personal", since, reason: "Backbase daily cap"}`. Switch back to Backbase the next day.
- When `agents/bo.autopilot.review` is also true, the Stand-in reviews items in `checking` whose `verify.state` is `passed`: accept (`stage = done`, `verify.state = "accepted_by_standin"`) or send back with a change list (`stage = ready`, `spec.rework`, `rework + 1`). Log it in `item.autopilot[]` with kind `accept` or `rework`. Never accept work that sends, shares or schedules anything outward.
- The three switches live on Asks from the team: `autopilot.on`, `autopilot.review`, `capFallback` ("personal" or "off"). Read them on every sync.

## Full autopilot switches (Asks from the team)
- `autopilot.refine`: the Stand-in pulls ideas into Refine, answers the Refiner and approves specs and plans. This runs in the Studio page (the Refiner lives there), so it needs the Studio open. Level 4 projects are left for Reinhard.
- `autopilot.launch`: everything in Ready is launched in `rank` order. The Studio does this when open. When the Studio has not been seen for 10 minutes, the Dispatcher launches Ready items itself: `stage = building`, `loop = {agent: sizing.worker or a builder whose levels fit, cap from settings/levels overrides or the level default, state: "queued" (or "waiting" if blockers are open), goal: title + spec.outcome + spec.doneWhen as checks + spec.constraints + spec.plan}`.
- Attachments: `item.attachments[]` holds `{id, name, type, excerpt}`. Download each file from the Studio by its asset id before building, and pass it to the builder.
- Spikes: `item.kind = "spike"` means research only. The builder writes `spikes/<id>.md` (answer, options, recommendation, sources) and changes nothing else.

## Board controls (Board is the control page)
- New switches in `agents/bo.autopilot`: `pull` (keep 3 ideas in Refine), `retest` (a failed test goes back to Building with the Checker's report, at most twice per card), `archive` (cards done for 3 days are archived with `item.retro`). Do the same when the Studio is closed.
- Archived cards keep `retro = {built, costUsd, turns, rework, checker, asks, standin, level, demo}`. The Extractor reads retros in the nightly learning pass.
- Specs now have a "How to demo it" field (`spec.demo`). Builders turn it into `output.howToCheck`.
- Project ideas: when `projects/<id>.ideasResearch.requestedAt` is newer than the last web pass, search the web for features that fit the project (general topics only, no client or people names) and append up to 5 ideas to `projects/<id>.ideas[]` as `{id, title, outline, why, effort 1-3, impact 1-3, source: "web", url, at}`.
- Spikes are never auto-reviewed: with `autopilot.review` on, skip every item with `kind = "spike"` in `checking`. Reinhard always reviews spike findings himself.
- Unblocking: a card waiting on others may start when every blocker is `done`, `parked`, or in `checking` with `verify.state = "passed"` (built and tested; only Reinhard's demo is left). Do not wait for his Final demo.
- Personal account: plan usage only. When `agents/bo.personalNoExtraUsage` is true, never use paid extra usage, overage or API credits on the personal login. If the personal plan's usage limit is reached, stop starting builds on personal, write `agents/bo.limitHit = {account: "personal", at, resetAt, message}` and wait for the plan to reset (or for Backbase to reset). Never switch on extra usage.
- Temporary personal limit: if `agents/bo.personalCapUntil` is set and has passed, use `agents/bo.personalCapAfter` (default 150) as the personal daily limit and write `personalCapUsd = personalCapAfter`, `personalCapUntil = null`.
