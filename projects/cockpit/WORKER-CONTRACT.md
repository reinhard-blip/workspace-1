# Worker contract

The board (Cockpit) is the source of truth. Workers read and write its database. Field names below are exact.

## Read before every run
- `projects/<id>`: `context` (the project's CLAUDE.md), `standards`, `workdir`.
- `lessons` where `project` matches and `on` is true.
- `skills` where `installed` is true and the worker's agent id is in `agents`: inject `content`.
- `agents/<id>`: `model`, `modelId`, `effort`, `budgetUsd`, `spentUsd`, `paused`. Run each agent with `--model <modelId>` at its `effort`. Do not start work for a paused agent or one over budget.

## Heartbeat
- At every check write `agents/bo.lastSeen` (ISO time). The Studio shows "No worker connected" when it is older than 45 minutes.

## Builder loop
- Items with `loop.state = waiting` start by themselves: when every item in `blockedBy` is done, set `loop.state = queued`.
- Pick items with `stage = building` and `loop.state = queued`, highest priority first, respecting `blockedBy`.
- Run `claude -p "/goal <loop.goal>"` in the project's `workdir`; use `loop.mode = endless` to drop the turn cap.
- While running write `loop.state = running`, `loop.turns`, `loop.costUsd`, `loop.agent`, `loop.model`.
- Stop when `loop.state = stop_requested`.
- When the builder needs Reinhard's input, write `ask` = `{headline (under 15 words), kind: yesno | choice, options, from: <agent id>, answered: false}` and set `loop.state = needs_you`. It shows in Asks from the team. When he answers, the Studio sets `loop.state` back to `queued`; carry on using `answer.value` and `answer.note`.
- On finish write `loop.state` (met, capped, impossible, needs_you), `loop.reason`, and `output.summary`, `output.files[]`, `output.excerpt` (first ~4,000 characters of the main file), `output.at`. If met, set `stage = verify` and `verify.state = requested`.
- Append a run record to `runs`: `{agent, item, project, epic, model, kind: "build", costUsd, tokens, skills[], at}`.

## Verifier
- Pick items with `stage = verify` and `verify.state = requested`.
- Open a NEW session (never the builder's). Check every line of `spec.doneWhen` with quoted evidence. Change no files.
- If a check needs Reinhard's judgement (taste, a choice only he can make), write `ask` the same way as a builder (`from: vera`) and set `verify.state = needs_you`. His answer sets it back to `requested`; carry on with `answer.value` and `answer.note`.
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
