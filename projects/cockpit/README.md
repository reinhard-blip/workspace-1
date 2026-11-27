# Cockpit

A board for planning, building and proving work with a team of AI agents, following Anthropic's AI-native SDLC.

| Page | SDLC stage | What happens |
|---|---|---|
| Asks from the team | all gates | Everything that needs the owner: answers, approvals, checks |
| Backlog | Plan | Ideas as small cards; the Groomer proposes priority and effort |
| Refine | Design | A conversation sizes the item and writes the spec |
| Board | Build, Test, Deploy | Ready, Building, Verify, Checking, Done |
| Review | Test, Deploy gate | The output, plus a chat that turns feedback into rework |
| Team | | Every agent, what it works on, its skills, spend and budget |
| Costs | | Spend by project, epic, item, agent and model |
| Library | | Skills the agents use, how often, where they came from |
| Learn | Maintain | The learning agents' findings and what they changed |

## Files here
- `WORKING-AGREEMENT.md`: how we work. Every agent reads it.
- `WORKER-CONTRACT.md`: what workers read and write.
- `agents/`: one role card per agent.
- `skills/`: skills we built. Each is a `SKILL.md` an agent loads.
