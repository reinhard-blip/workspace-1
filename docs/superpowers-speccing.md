# What Superpowers can do for speccing a piece of work

Source: the [Superpowers](https://github.com/obra/superpowers) plugin for Claude Code (skills read at commit `22f0b46`, 3 Nov 2026).
Install in Claude Code: `/plugin install superpowers@claude-plugins-official`

## In one line

Superpowers turns "build me X" into a fixed pipeline: **conversation → approved design doc → reviewed implementation plan → execution**. Nothing gets built until you approve the design. Two skills do the speccing: `brainstorming`, which writes the **design / spec**, and `writing-plans`, which writes the **implementation plan**.

```
 your request
     │
     ▼
 brainstorming ── questions → playback → approaches → you pick → size it
     │                                                          │
     │                                   small change: short design in chat
     │                                   project: full design doc + builder check
     ▼
 YOU APPROVE THE DESIGN  ◄── hard gate: no code, scaffolding or installs before this
     │
     ▼
 writing-plans ── file map → tasks → steps → self-review → you review
     │
     ▼
 execution (subagent-driven or native), TDD, code review, finish branch
```

---

## 1. Brainstorming: getting from an idea to a spec

Triggers automatically before any creative work: features, components, behaviour changes, or plans for anything new, including work outside software (a talk, a business, a renovation).

### 1.1 Triage the request first
- **Everything needed is in the request** (for example "make the icon cornflower blue"): it just does the work and says what it did.
- **Something important is missing:** it starts a design conversation.

### 1.2 Look before asking
In an existing project, or when you've pointed it at context (a spec, a handoff, files, earlier chat), it reads that material **before its first message**. It reads until it can explain how the relevant parts work today and what the change would touch. It never asks what the project already answers, and never reopens a decision you've already made.

### 1.3 The first message
- **You already gave a spec or detailed request:** about 200 words. It echoes the request back in its own words (what, who for, why), adds what it found in the code, and flags constraints, conflicts or cheaper paths you may have missed. Then it asks the **one** question that would change the build the most. If nothing is open, it goes straight to a short design and asks you to approve it.
- **You didn't:** one open question about the biggest unsettled thing, with the reason for asking.
- If you didn't ask for a brainstorm, it offers to just dive in instead.

### 1.4 The conversation
- **One question at a time**, and only when the answer would change what gets built. Otherwise it states its own call as a proposal you can correct.
- **Open questions first.** Until it knows *why* you want something, it asks without offering example answers, because options steer you.
- **Socratic follow-ups** that build on your last answer, so you think through edge cases and consequences.
- **"How it gets made":** if you talk about trade-offs, it gives you the options with its pick. If you only talk about outcomes, it makes the technical calls itself and states each in one line.
- **Ground it covers** (as a checklist, not a script it reads out):
  - what kind of thing this is and what makes it special
  - why now, and what success looks like
  - **goals, non-goals and anti-goals** (what would make it a failure even if it technically works)
  - prior art you've seen, liked or hated
  - current state and what you've already tried
  - the details you care about
- **Recon:** it goes and looks things up (codebase, your files, the web) and reports what it found.

### 1.5 Playback
As soon as it understands one part, it plays it back in about 200–300 words, then moves on to the next part. Only what *you* said is presented as yours. Anything it filled in is marked as its proposal, with a reason. Each chunk ends with "what's wrong or missing?"

### 1.6 Approaches
Before writing anything up, it sends a message dedicated to **2–3 real ways to build it**, each with its trade-offs and a recommendation, and **you pick one**. If there's only one sensible way, it explains why the others don't fit.

### 1.7 Showing instead of telling
- **Text sketches** of screens, layouts and flows inline in the chat.
- **Visual companion:** an optional local browser tab with mockups, side-by-side options, diagrams and clickable throwaway prototypes. It's offered at the moment it would help, never upfront.
- **Spikes:** quick throwaway builds to learn what you want or whether something works. They're labelled throwaway; keeping one goes back through the approval gate.

### 1.8 Sizing the work
It tells you how big the work is (you can override this):

| Size | Design doc |
|---|---|
| Small change | Short: what you agreed, written down, a line or two per point |
| Project | Full written design (below), plus a builder check |

If the work grows mid-task, it steps up a size. If it's really several independent projects, it splits them, agrees an order with you, and specs them one at a time.

### 1.9 The written design (the "spec")
Saved to `docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md` and committed. The test it has to pass: *a talented builder could plan from it without going back to you.* It covers:

1. **Intent and the why**
2. **Goals, non-goals, anti-goals**
3. **Constraints**
4. **Approaches:** the 2–3 considered, their trade-offs, which you picked and why
5. **The parts of the how you decided**, as you decided them
6. **What's left to the builder**

### 1.10 Builder check (projects only)
A fresh subagent reads the doc as a builder who can't talk to you, and lists the questions it would need answered. Its questions are sorted into three groups:
- **Already answered** by the conversation or project: the answer goes into the doc.
- **Minor:** Claude decides and marks it in the doc as its call.
- **Yours:** sent to you in **one message**, most important first.

You then get the doc plus a short list of the calls Claude made, to check while you read.

### 1.11 The hard gate
**Nothing is built until you approve the design doc.** "Building" includes product code, scaffolding, installing dependencies and creating projects. Saying "sounds good" to an idea doesn't count as approving a doc that hasn't been written yet.

---

## 2. Writing plans: from the spec to executable tasks

Triggers once you have an approved spec. The plan is written for *an engineer who has never seen the codebase or the spec*. It records exactly the decisions they couldn't make alone, and nothing more.

Saved to `docs/superpowers/plans/YYYY-MM-DD-<feature>.md`.

### 2.1 Scope check
If the spec covers several independent subsystems, it proposes one plan per subsystem, each producing working, testable software on its own.

### 2.2 File structure first
It maps out which files will be created or modified and what each one is responsible for, before defining any tasks. Files are small and focused, files that change together live together, and it follows the project's existing patterns.

### 2.3 Plan header (required)
- **Goal** (one sentence), **Architecture** (2–3 sentences), **Tech stack**, **Spec** (a link to the design doc, which travels with the plan)
- **Global constraints:** project-wide requirements copied word for word from the spec (version floors, dependency limits, naming and copy rules, platforms)
- **Review focus:** the **5 most likely ways real users will break it** that the spec implies but no test covers yet. Each one then gets a test added to the task that owns that code.

### 2.4 Tasks
Each task is the smallest unit that has its own test cycle and is worth a separate review. Each one has:
- **Files:** exact paths to create, modify (with line ranges) and test
- **Interfaces:** what it *consumes* from earlier tasks and *produces* for later ones, with exact names and types
- **Checkbox steps**, each a single action with a result you can check:
  1. Write the failing test (as code, using the spec's exact values)
  2. Run it and confirm it fails (the exact command and expected output)
  3. Implement `exact_signature()` in `exact/file`
  4. Run it and confirm it passes
  5. Commit

### 2.5 What counts as a good step
A step is good if the implementer can write *exactly one reasonable thing* from it. Both failures are banned:
- **Vague** ("TBD", "handle edge cases", "add appropriate validation")
- **Transcript** (writing out function bodies that the signature and tests already determine)

### 2.6 Self-review checklist
1. **Spec coverage:** every requirement maps to a task
2. **Step scan:** no vague steps and no transcript steps
3. **Type consistency:** names and signatures match across tasks
4. **Review focus:** the failure modes are covered by tests
5. **Proportion:** the plan isn't longer than the code it describes

### 2.7 Handoff
You review the plan and pick how it's executed:
- **Subagent-driven:** a fresh agent implements each task, a fresh reviewer checks it for spec compliance and code quality, and the whole branch is reviewed at the end. The most thorough option.
- **Native:** one session implements everything, then one strong reviewer checks the whole branch. Cheaper and faster.

---

## 3. How the spec is used after planning

The spec stays the **binding authority** during execution:
- Each task reviewer checks the work against the spec first (did it build what was asked, no more and no less), then checks code quality.
- When something is ambiguous mid-run, the agent decides it itself and logs it as `Ruling: <decision> — <why> — <cost if wrong>` rather than stopping to ask. It only stops for actions that are irreversible, destructive, security-sensitive, or have outside effects (merge, push to a shared branch, publish).
- Supporting skills: `using-git-worktrees` (isolated branch), `test-driven-development`, `requesting-code-review` / `receiving-code-review`, `verification-before-completion`, `finishing-a-development-branch`.

---

## 4. What you get, artefact by artefact

| Artefact | Where | Who approves |
|---|---|---|
| Playback chunks | Chat | You correct as you go |
| Approaches comparison | Chat | You pick one |
| Short design (small change) | Chat / short doc | You |
| Full design doc (project) | `docs/superpowers/specs/…-design.md` | Builder check, then you |
| Implementation plan | `docs/superpowers/plans/….md` | Self-review, then you |
| Rulings log | Execution ledger | You review afterwards |

## 5. How to drive it

- To get the full conversation, ask for it: "Let's brainstorm X" or "I want a design discussion about X".
- Hand it existing material (a Confluence page, a meeting summary, a rough brief) and it will read that first and only ask about the gaps.
- Say "just dive in" to skip the questions. It still states its main technical choices in one line.
- Say "just guess" or "what do you think?" and it proposes something concrete.
- Ask for a spike when you need to see something before you can decide.
- Override where files go, or the size it gives the work, at any time.
