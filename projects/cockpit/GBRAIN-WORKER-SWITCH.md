# Switch the GBrain worker to Reinhard's Studio

Today the GBrain build worker reads and writes the old Build Cockpit. This moves it to Reinhard's Studio, so items you launch in the Studio actually get built. Run it once, in Claude Code on your Mac, in the GBrain folder.

The Studio also has a **Copy the switch prompt** button on the Board when no worker is connected.

## Paste this into Claude Code (in the GBrain folder)

> Read `chief-of-staff/README.md` and `chief-of-staff/dev-cockpit.md`. From now on the board of record is **Reinhard's Studio** (the artifact pinned in my sidebar; I will paste its link). Read `WORKER-CONTRACT.md` from my workspace repo (`projects/cockpit/`) and follow it exactly. Change the build worker so that at every 30-minute check it:
>
> 1. Writes `agents/bo.lastSeen` so the Studio knows the worker is connected, then reads the Studio's database with the ArtifactData tool: `projects`, `lessons` (on), `skills` (installed), `agents`, `items`, and `feedback` where `status` is `new`.
> 2. Handles my feedback and answers the way it handles cockpit messages today, then sets `status: picked_up`, `picked_up_at`, `result` and `reply` on each feedback document.
> 3. Builds items with `stage: building` and `loop.state: queued`: run `claude -p "/goal <loop.goal>"` in the GBrain folder as agent `loop.agent`, keep its limits (5 at once, $70 a day), write `loop.state`, `loop.turns`, `loop.costUsd`, `output.summary`, `output.files`, `output.excerpt`, and add a `runs` record. When the goal is met, set `stage: verify` and `verify.state: requested`. Items with `loop.state: waiting` become `queued` once all their `blockedBy` items are done.
> 4. Runs the independent check for items with `stage: verify` and `verify.state: requested` in a NEW session, writes `verify.report`, and sets `verify.state` to `passed` (and `stage: checking`) or `failed`.
> 5. Runs every agent on its own model and effort: read `modelId` and `effort` from its `agents` document. Start Claude Code with `--model <modelId>` (for example `claude --model claude-sonnet-5-5`) and set the effort to the agent's `effort` (high for Vera and Bo). If an agent has no `modelId`, use its `model` label. Record the model and effort in each `runs` record.
> 6. Never builds for an agent whose `paused` is true or whose spend this week has reached `budgetUsd`.
> 7. Every night at 02:00 runs `LEARNING-PASS.md` from the same folder: the learning pass and the web research for skills.
> 8. Respects epic budgets: an item whose epic has spent its `budget.usd` stays queued.
> 9. Stops updating the old Build Cockpit and its feed. It is retired; Reinhard's Studio is the only board.
>
> Do a dry run first: show me what it would pick up and write, change nothing, and wait for my yes.

## Then

1. In the Studio, launch one small item (level 1) and watch it move from Building to Verify to Checking.
2. The old Build Cockpit is retired with the switch; only the Studio is used.
