# Route cheaply, verify with Claude

**Bottom line:** For work inside Claude, the cheapest gains come from tuning effort and splitting work across Claude tiers (Haiku 5.5 → Sonnet 5.5 → Opus 5.5 → Fable 5.2). Prices across those tiers vary 40-fold, and Claude Code, the Claude API and the Agent SDK all support this routing officially. Open-weight models are the next lever. **DeepSeek V4 Pro, GLM-5.3, MiniMax M3 and Qwen3.8 cost about $1–2.70 per million blended tokens.** On vendor-reported coding benchmarks they come within a point or two of Claude Opus 5 or 5.5, which costs $8–10. Independent held-out evaluations are less generous. They place the best open model, **Kimi K3.1 Pro, 12 points below Opus 5.5 on the Artificial Analysis Intelligence Index v5 (46 vs 58)**, and the UK AI Security Institute (AISI) puts open models **about 4–7 months behind** the closed frontier. Open models are cheap, not free: Kimi K3 costs more than Sonnet 5.5, and Claude Haiku 5.5 ($0.20 blended) is cheaper than almost every hosted open model. Routing research is also sobering. Recent benchmarks find that most routers fail to beat simply using the best single model, and switching models mid-session throws away the prompt cache. The practical plan is to tier within Claude first, use the advisor tool for long agent loops, and send only isolated, well-tested subtasks to open-weight models. Anthropic explicitly does **not support** running Claude Code itself on non-Claude models.

> **Data caveat:** The research session's network blocked most primary pricing and benchmark pages, including Artificial Analysis, OpenRouter, DeepSeek, Together, Fireworks, OpenAI and Google. Unless marked as Anthropic list prices or official Claude docs, **every price and score below comes from search snippets and third-party trackers.** Treat them as indicative, and check the live provider pages before budgeting. Sources often disagreed, and DeepSeek's prices changed several times during 2026.

## Open models match last season's frontier at a quarter of the price

The table maps each open model to its nearest closed equivalent. "Lab-reported" means the model's own lab published the scores. "Independent" means a third party measured them: Artificial Analysis (AA), LMArena, UK AISI or Epoch. Blended prices assume 3 input tokens for every output token: (3 × input + output) / 4, in US dollars per million tokens. Each open-model price is the range across hosts.

| Task category | Open model | ≈ Closed model | Evidence type | Open blended $/1M | Closed blended $/1M |
|---|---|---|---|---|---|
| Agentic coding (terminal, long-horizon SWE) | Kimi K3.1 Pro | ≈ **Opus 5.5**: Terminal-Bench 4.0 65.7 vs 66.4; SWE Marathon 51.7 vs 46.3. Far behind on Terminal-Bench Science (38.1 vs 63.3) | Lab-reported | ~4.00 ($2/$10) | 8.00 |
| Overall reasoning (held-out tests) | Kimi K3.1 Pro | **12 points below Opus 5.5** on AA v5 (46 vs 58). Roughly the level of closed models 4–7 months older (GPT-5.5 / Opus 4.8 tier) | Independent | ~4.00 | 8.00 (Opus 5.5); 11.25 (GPT-5.5) |
| Agentic coding | Kimi K3 | ≈ **Opus 5**; just below Fable 5 and GPT-5.6 Sol | Lab-reported plus one independent tester | 5.60–6.00 | 10.00 (Opus 5) |
| Coding (SWE-bench Verified) | DeepSeek V4 Pro | ≈ **Opus 4.5** (80.6 vs 80.9). UK AISI: performs like closed models 4–7 months older | Lab-reported ("needs reproduction"); lag figure independent | 0.99–2.68 | 8.00 (current Opus 5.5) |
| Coding (harness test) | GLM-5.3 | Just below **Opus 5** (94 vs 95) | One independent tester | 1.05–2.15 | 10.00 |
| Coding | Qwen3.8 Max / 2.4T, MiniMax M3 | ≈ **Opus 4.6–4.8 / GPT-5.5** tier (SWE-bench Pro ~59–68) | Lab-reported plus one tester; low confidence | ~1.05–1.07 | 11.25 (GPT-5.5) |
| General chat (human preference) | Kimi K3 | Below **Gemini 3.1 Pro / Opus 4.7** (Elo 1488 vs ~1505); ~39 Elo behind the top closed model | Independent (Arena, via aggregators) | 5.60–6.00 | 4.50 (Gemini 3.1 Pro) |
| Web / front-end development | Best open model | **No close equivalent:** ~141 Elo behind Opus 5.5 on WebDev Arena | Independent | — | 8.00 |
| Small or cheap tier | gpt-oss-120b, Gemma 4 31B | ≈ **Haiku / GPT-5-mini** tier (inferred, no head-to-head found) | Inference only | 0.26–0.45 (gpt-oss-120b) | 0.20 (Haiku 5.5, prompts up to 100K tokens) |

The table shows a consistent pattern. The coding mappings in the top rows rest mostly on lab-reported tables, which put open models within 1–2 points of the frontier ([morphllm](https://www.morphllm.com/kimi-k3-1); [eesel.ai](https://www.eesel.ai/blog/kimi-k3-1-pro); [DeepSeek V4 tech report](https://arxiv.org/pdf/2606.19348)). **Independent held-out measures put the gap at 12 AA points, 39–141 Elo, or 4–7 months** ([aidaily.si](https://aidaily.si/stories/artificial-analysis-index-v5-widens-the-open-weights-gap-to-12-points.html); [freakyjolly](https://freakyjolly.com/best-ai-model-leaderboard-november-2026/); [traictory.com](https://traictory.com/news/2026-10-16-open-weight-gap-seven-months)). Epoch AI separately estimates a **lag of about 4 months** since January 2026 ([alphasignal](https://alphasignal.ai/news/epoch-finds-open-weight-ai-models-trail-closed-frontier-by-four-months)). The jump in the AA gap, from about 3 points under v4.3 to 12 under v5, partly reflects AA moving 60% of its weight onto private test sets. Commentators call the two indices "two different rulers" ([lilithai.dev](https://lilithai.dev/radar/artificial-analysis-finally-moves-to-closed-benchmarks-goodbye-gdpval-aa?lang=en)). That shift is itself evidence that public-benchmark parity overstates real-world parity.

Open models consistently fall short in four areas. The first is **novel, held-out tasks**. The second is **web and UI quality**. The third is **factual accuracy**: GLM-5 scored −32 on AA-Omniscience ([arXiv GLM-5](https://arxiv.org/html/2602.15763v1)), and Kimi's hallucination rate only fell from 65% to 39% between K2.5 and K2.6 ([kili-technology](https://kili-technology.com/blog/data-story-kimi-k2-6)). The fourth is **first-party serving speed**: GLM-5.3 runs at about 59 tokens/s versus 227 for DeepSeek V4.1 Flash ([yottalabs](https://www.yottalabs.ai/post/glm-5-3-vs-deepseek-v4-1-flash-2026)). The research found no tau-bench or BFCL tool-calling results for current open models, and no independent comparison against Sonnet 5.5 or Haiku 5.5. Those mappings are the weakest in the table.

## Prices span 80x, but the gap collapses at the cheap end

| Model | Type | In $/1M | Out $/1M | Cached in | Blended 3:1 | Source |
|---|---|---|---|---|---|---|
| Claude Fable 5.2 (`claude-fable-5-2`) | Closed | 8.00 | 40.00 | ~0.80 | **16.00** | Anthropic list price |
| Claude Opus 5 | Closed | 5.00 | 25.00 | ~0.50 | 10.00 | Anthropic list price |
| Claude Opus 5.5 (`claude-opus-5-5`) | Closed | 4.00 | 20.00 | ~0.40 | **8.00** | Anthropic list price |
| Claude Sonnet 4.6 | Closed | 3.00 | 15.00 | ~0.30 | 6.00 | Anthropic list price |
| Claude Sonnet 5.5 (`claude-sonnet-5-5`) | Closed | 2.00 | 10.00 | ~0.20 | **4.00** | Anthropic list price |
| Claude Haiku 4.5 | Closed | 1.00 | 5.00 | ~0.10 | 2.00 | Anthropic list price |
| Claude Haiku 5.5 (`claude-haiku-5-5`), prompt ≤100K tokens | Closed | 0.10 | 0.50 | ~0.01 | **0.20** | Anthropic list price |
| Claude Haiku 5.5, prompt >100K tokens | Closed | 0.50 | 2.50 | ~0.05 | 1.00 | Anthropic list price |
| GPT-5.5 | Closed | 5.00 | 30.00 | 0.50 | 11.25 | [OpenAI docs](https://developers.openai.com/api/docs/models/gpt-5.5) (Apr–May 2026) |
| GPT-5.6 Sol (short context) | Closed | 2.00 | 10.00 | 0.20 | 4.00 | [OpenAI pricing](https://developers.openai.com/docs/pricing) (tier unclear) |
| GPT-5.4 nano | Closed | 0.20 | 1.25 | 0.02 | 0.46 | [OpenAI pricing](https://developers.openai.com/api/docs/pricing?pp=env) |
| Gemini 3.1 Pro Preview (≤200K tokens) | Closed | 2.00 | 12.00 | 0.20 | 4.50 | [Vertex pricing](https://cloud.google.com/vertex-ai/generative-ai/pricing) |
| Gemini 3.1 Flash-Lite | Closed | 0.25 | 1.50 | — | 0.56 | [Vertex pricing](https://cloud.google.com/vertex-ai/generative-ai/pricing) |
| Grok 4.7 (<200K tokens) | Closed | 2.00 | 6.00 | 0.50 | 3.00 | [morphllm](https://www.morphllm.com/grok-api-pricing) |
| Kimi K3 (Moonshot API / OpenRouter) | Open | 2.80–3.00 | 14.00–15.00 | — | **5.60–6.00** | [anotherwrapper](https://anotherwrapper.com/llm-pricing/kimi-k3/minimax-m3); [OpenRouter](https://openrouter.ai/compare/moonshotai/kimi-k3/z-ai/glm-5.1) |
| Kimi K3.1 Pro | Open | 2.00 | 10.00 | — | 4.00 | [cellcog](https://cellcog.ai/blog/kimi-k3-1-release-date/) |
| DeepSeek V4 Pro (lab API off-peak → Together) | Open | 0.66–2.10 | 1.98–4.40 | ~0.044 | **0.99–2.68** | [benchlm](https://www.benchlm.ai/deepseek/api-pricing); [morphllm](https://www.morphllm.com/comparisons/fireworks-vs-together) |
| DeepSeek V4.1 Flash (off-peak / peak) | Open | 0.15–0.30 | 0.60–1.20 | ~0.006 | 0.26–0.53 | [benchlm](https://www.benchlm.ai/deepseek/api-pricing) |
| GLM-5.3 (DeepInfra) | Open | 0.563 | 2.50 | 0.125 | 1.05 | [deai.org](https://www.deai.org/news/deepinfra-pricing) |
| GLM-5.1 (OpenRouter → Together) | Open | 0.97–1.40 | 3.04–4.40 | — | 1.48–2.15 | [OpenRouter](https://openrouter.ai/compare/moonshotai/kimi-k3/z-ai/glm-5.1); [morphllm](https://www.morphllm.com/comparisons/together-vs-deepinfra) |
| Kimi K2.6 (DeepInfra → Together) | Open | 0.75–1.20 | 3.50–4.50 | — | 1.44–2.03 | [morphllm](https://www.morphllm.com/comparisons/together-vs-deepinfra) |
| Qwen3.8 2.4T-A95B (OpenRouter listing) | Open | 0.42 | 3.00 | — | 1.07 | [OpenRouter](https://openrouter.ai/provider/wandb-legacy) |
| MiniMax M3 (list price) | Open | 0.60 | 2.40 | — | 1.05 | [tech-insider](https://tech-insider.org/minimax-m3-launch-2026/) (June 2026) |
| gpt-oss-120b (Groq → Cerebras) | Open | 0.15–0.35 | 0.60–0.75 | — | 0.26–0.45 | [morphllm Groq](https://www.morphllm.com/groq-pricing); [morphllm Cerebras](https://www.morphllm.com/cerebras-pricing) |

The Anthropic list prices came from the assignment brief, which treats them as current. Anthropic cache reads cost about 10% of the input price, and the **Batch API is 50% off**. Three things stand out in the table. First, the real arbitrage is at the frontier tier: **DeepSeek V4 Pro costs 3–8x less than Opus 5.5 per blended token.** Second, at the bottom of the market, **Haiku 5.5 at $0.20 undercuts every hosted open model** except DeepSeek V4.1 Flash off-peak and gpt-oss-120b on Groq (both about $0.26). Third, the same open model costs **1.5–2x more on some hosts than others**. DeepInfra is usually cheapest, but one tracker disagrees ([pricepertoken](https://pricepertoken.com/endpoints/compare/deepinfra-vs-together)). DeepSeek's own prices are unstable. A "permanent 75% cut" in April ([the-decoder](https://the-decoder.com/deepseek-makes-its-75-percent-discount-permanent-pricing-output-tokens-at-least-34x-below-gpt-5-5/)) was followed by increases of more than 10x when demand strained capacity ([InfoWorld](https://www.infoworld.com/article/4209439/deepseek-raises-some-v4-prices-by-more-than-10x-as-ai-demand-strains-capacity.html)).

Per-token price understates the real gap, because reasoning models differ widely in how many tokens they spend per task. In June 2026 AA measured DeepSeek V4 Pro at about **$0.04 per task**, against **20–45x more** for leading proprietary models ([Artificial Analysis](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v4-1)). For decisions, compare cost per completed task, not $/1M.

Self-hosting rarely pays off. H100s rent for a median of about $3.92/hour and H200s about $4.61/hour in November 2026 ([AIMultiple](https://aimultiple.com/gpu-index)). By my own calculation, an 8×H100 node costs about $22.9k/month and must sustain roughly 4.4k tokens/s to match a $2/1M API. Against a $0.50/1M API it never breaks even. Self-hosting makes sense only for frontier-class open models at multi-billion-token monthly volumes, or where data control is mandatory. For data control, note that calling Chinese labs' own APIs sends data to China-based providers. US hosts such as Bedrock, which added Kimi K2.5, MiniMax M2.1 and Qwen3 Coder Next as managed models ([AWS](https://aws.amazon.com/about-aws/whats-new/2026/02/amazon-bedrock-adds-support-six-open-weights-models)), Together, Fireworks or DeepInfra keep the data under their jurisdiction, at a somewhat higher price.

## Routing works by picking or escalating, and rarely beats the best single model

There are two families of routing. A **router** picks one model per request before generating anything, using rules (task type, context length), an embedding or classifier, a router trained on human preference data, or a small LLM classifying against written policies. A **cascade** runs a cheap model first and escalates when a scorer rejects its answer ([survey, arXiv 2603.04445](https://arxiv.org/html/2603.04445)). Agents add newer patterns. The **advisor/executor split** has a cheap executor run the whole task and consult a strong advisor on hard decisions ([Claude blog](https://claude.com/blog/the-advisor-strategy)). **Per-phase routing** pins one model inside each subtask or phase ([Nadir](https://getnadir.com/blog/rsi-router-subtask-level-llm-routing-agent-cost/)). Gateways such as OpenRouter, LiteLLM, Portkey, Vercel and Cloudflare do a separate job: they unify APIs and handle fallbacks. Predictive routers such as Not Diamond and RouteLLM decide which model should answer.

The famous savings figures come from an older price era. RouteLLM cut cost by **more than 85% on MT-Bench while keeping 95% of GPT-4 quality**, measured against an all-GPT-4 baseline. Against a random router the saving falls to 48–75% ([LMSYS](https://lmsys.org/blog/2024-07-01-routellm/)). FrugalGPT reported up to **98%** savings on one dataset ([arXiv 2305.05176](https://arxiv.org/abs/2305.05176)). Evaluations from 2026 are harsher. **LLMRouterBench** covered 33 models and 21 datasets and found that most routers, *including OpenRouter's commercial router*, do not beat the best single model ([arXiv 2601.07206](https://arxiv.org/html/2601.07206)). "The Routing Plateau" found the best routers still **10–30 points below a perfect router** that always picks the right model ([arXiv 2606.07587](https://arxiv.org/html/2606.07587)). In LiteLLM's own benchmark, rule-based complexity routing added no measurable value ([LiteLLM](https://docs.litellm.ai/docs/proxy/auto_routing_benchmark)).

The advisor pattern is the exception with current evidence behind it. Per Anthropic, a Sonnet 4.6 executor with an Opus 4.6 advisor scored **2.7 points higher on SWE-bench Multilingual while costing 11.9% less** per task than Sonnet alone. On BrowseComp, Haiku jumped from 19.7% alone to 41.2% with an Opus advisor ([Claude blog](https://claude.com/blog/the-advisor-strategy)).

The pitfall that dominates agent workloads is the **prompt cache**. Caches are per model, so switching models mid-session re-bills the whole context as uncached input, and naive multi-turn routing can cost more than not routing at all ([Daily Dose of DS](https://blog.dailydoseofds.com/p/llm-routing-can-cost-more-than-not); [Medium](https://medium.com/@arundobriyal_33904/stop-swapping-models-mid-conversation-97f54605774d)). One 2026 study of per-turn agent routing found that **routing only the first turn saves 19% but loses 5.7 points of accuracy** ([arXiv 2610.19292](https://arxiv.org/html/2610.19292)). The same work warns that several agent-router papers use accounting that ignores the cache. The fixes are sticky routing per session, switching only at subtask boundaries, and putting cheap work in **separate subagents with their own context and cache**. That last fix is exactly how Claude's subagent model works.

## Build it into Claude in eight steps, cheapest effort first

Steps 1–5 are officially supported. Steps 6–7 send traffic to non-Claude models, which **Anthropic does not support for Claude Code**: "Anthropic … doesn't support routing Claude Code to non-Claude models through any gateway" ([LLM gateway docs](https://code.claude.com/docs/en/llm-gateway)). Step 8 is your own application code calling the API.

| # | Lever | Surface | Effort | Support |
|---|---|---|---|---|
| 1 | Lower effort on a capable model; measure cost per completed task | API, Code, SDK | Minutes | Official |
| 2 | Claude-tier routing: `sonnet`/`opusplan` main model, Haiku subagents, admin allowlists | Claude Code | Minutes | Official |
| 3 | Advisor tool: cheap executor plus Opus advisor | API, Claude Code | An hour | Official (beta) |
| 4 | Batch API at 50% off for async work | API | An hour | Official |
| 5 | Per-agent models and budget caps | Agent SDK | Hours | Official |
| 6 | Gateway or claude-code-router to open models for background and subagent traffic | Code, SDK | Hours | **Unsupported** |
| 7 | MCP "delegate" tool attached to one subagent | Code, SDK | Hours | Building blocks official; pattern DIY |
| 8 | Your own classifier or cascade router across Claude tiers and open models | API | Days | Your code |

**1. Tune effort before routing.** The official guidance is to measure the most capable model at lower effort first, judged by cost per completed task, before building a cascade. Effort levels are `low`, `medium`, `high`, `xhigh` and `max`, and the default is `medium` for Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5 ([model config](https://code.claude.com/docs/en/model-config)). In Claude Code, use `/effort`, `--effort`, `CLAUDE_CODE_EFFORT_LEVEL` or `effortLevel` in settings. On the API, set it per request:

```python
import anthropic

client = anthropic.Anthropic()
resp = client.messages.create(
    model="claude-opus-5-5",
    max_tokens=4000,
    output_config={"effort": "low"},  # low | medium | high | xhigh | max
    messages=[{"role": "user", "content": "Summarise this diff: ..."}],
)
```

**2. Route between Claude tiers in Claude Code.** Use `sonnet` (Sonnet 5.5) as the main model, or `opusplan`, which runs "Opus in plan mode, then Sonnet for execution". Then push search and summary work down to Haiku through subagent frontmatter. A subagent's model is chosen by the first match in this order: the per-call `model` parameter, the definition's `model`, `CLAUDE_CODE_SUBAGENT_MODEL`, then the parent's model ([sub-agents](https://code.claude.com/docs/en/sub-agents)). The built-in Explore subagent normally runs on whatever `opus` resolves to. A project subagent named `Explore` with `model: haiku` overrides that. Keep Opus for reviewers with `effort: high`:

```yaml
# .claude/agents/Explore.md
---
name: Explore
description: Fast read-only codebase search
model: haiku
---
```

```yaml
# .claude/agents/code-reviewer.md
---
name: code-reviewer
description: Reviews code for quality and best practices
model: opus
effort: high
---
```

To force one model onto every subagent, including the built-in ones, set `{"env": {"CLAUDE_CODE_SUBAGENT_MODEL": "haiku", "CLAUDE_CODE_SUBAGENT_MODEL_FORCE": "1"}}`. Admins can cap spend with `{"availableModels": ["sonnet","haiku"], "enforceAvailableModels": true}`, and with `deniedModels` in managed settings ([model config](https://code.claude.com/docs/en/model-config)). Avoid flipping the main model mid-session with `/model`: caches are tied to one model, so the switch discards the cached context. Subagents start with a fresh context anyway, so tiering them costs nothing.

**3. Add the advisor tool for long agent loops.** The executor consults a stronger advisor inside a single request. The advisor must be at least Sonnet 4.6 and at least as capable as the executor. Advisor tokens are billed at the advisor's rate. Anthropic says a Sonnet executor with an Opus advisor costs "similar to or lower than Sonnet alone" with better quality. Capping the advisor's `max_tokens` at 2048 cut its output about 7x in Anthropic's testing ([advisor tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/advisor-tool)). The feature is in beta. Output pauses while the advisor runs, the advisor has no tools, and the tool is not meant for single-turn Q&A. Claude Code has the same feature built in, and `CLAUDE_CODE_DISABLE_ADVISOR_TOOL=1` turns it off.

```python
resp = client.beta.messages.create(
    model="claude-sonnet-5-5",
    max_tokens=16000,
    betas=["advisor-tool-2026-03-01"],
    tools=[{"type": "advisor_20260301", "name": "advisor",
            "model": "claude-opus-5-5", "max_uses": 3, "max_tokens": 2048}],
    messages=[{"role": "user", "content": "Fix the failing test in ..."}],
)
# Advisor spend appears in resp.usage.iterations entries with type "advisor_message"
```

**4. Batch anything that can wait.** The Batch API is 50% off, and the discount stacks with any of the routing choices above. Batching is often a bigger saving than switching models.

**5. Mix tiers per agent in the Agent SDK.** `AgentDefinition` accepts `model` (`'fable'`, `'opus'`, `'sonnet'`, `'haiku'`, `'inherit'` or a full ID), `effort`, `tools` and `mcpServers`. Spend is capped with `max_budget_usd` ([Agent SDK subagents](https://code.claude.com/docs/en/agent-sdk/subagents)). A sketch:

```python
from claude_agent_sdk import query, ClaudeAgentOptions, AgentDefinition

def reviewer(is_strict: bool) -> AgentDefinition:
    return AgentDefinition(
        description="Reviews changes for bugs",
        prompt="Review the diff and report defects.",
        tools=["Read", "Grep", "Glob"],
        model="opus" if is_strict else "sonnet",
    )

options = ClaudeAgentOptions(
    model="sonnet",
    agents={
        "searcher": AgentDefinition(description="Finds relevant files",
                                    prompt="Locate code relevant to the task.",
                                    tools=["Read", "Grep", "Glob"], model="haiku"),
        "reviewer": reviewer(is_strict=True),
    },
    max_budget_usd=5.0,
)
```

Opus 5 "delegates to subagents more readily", so also watch the spawn caps: `CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH` defaults to 3 and `CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS` to 20.

**6. Send background and subagent traffic to open models through a gateway (unsupported).** Point `ANTHROPIC_BASE_URL` at a router that speaks the Anthropic Messages format, then map only the cheap model slots to an open-weight model. Mapping the Haiku slot also moves background tasks such as session titles ([gateway connect](https://code.claude.com/docs/en/llm-gateway-connect)). Your main thread stays on real Claude:

```json
{"env": {
  "ANTHROPIC_BASE_URL": "http://127.0.0.1:3456",
  "ANTHROPIC_AUTH_TOKEN": "<router-key>",
  "ANTHROPIC_DEFAULT_OPUS_MODEL": "claude-opus-5-5",
  "ANTHROPIC_DEFAULT_SONNET_MODEL": "claude-sonnet-5-5",
  "ANTHROPIC_DEFAULT_HAIKU_MODEL": "<open-weight-id-on-router>",
  "CLAUDE_CODE_SUBAGENT_MODEL": "haiku",
  "CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS": "1",
  "CLAUDE_CODE_MAX_CONTEXT_TOKENS": "128000"
}}
```

Put this in `~/.claude/settings.json` or `.claude/settings.local.json`, never in the committed `.claude/settings.json`. A gateway credential replaces your claude.ai subscription, so all traffic is billed per token. The local router is typically claude-code-router (`npm install -g @musistudio/claude-code-router@latest`; its gateway listens on port 3456). Its GitHub README describes v3.1.6 with UI-driven routing rules, fallbacks and providers including DeepSeek, Moonshot, Z.AI and OpenRouter ([GitHub](https://github.com/musistudio/claude-code-router)). One third-party listing reports no pushes since January 2026, so its maintenance status is unclear. Community guides list Anthropic-format endpoints you can target directly: `https://api.deepseek.com/anthropic`, `https://api.z.ai/api/anthropic`, `https://api.moonshot.ai/anthropic` and `https://api.minimax.io/anthropic` ([pchalasani guide](https://pchalasani.github.io/claude-code-tools/integrations/alt-llm-providers)). These come from secondary sources and are unverified.

Expect breakage, and keep these fixes to hand:

| Problem | Fix |
|---|---|
| 400 errors on `context_management` | `CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS=1` |
| 400 errors on adaptive thinking | The upstream model doesn't support it; no flag fix |
| Gateway rejects the advisor tool | `CLAUDE_CODE_DISABLE_ADVISOR_TOOL=1` |
| Wrong context size for non-Claude IDs | `CLAUDE_CODE_MAX_CONTEXT_TOKENS` |
| Some traffic still reaches Anthropic | `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC=1`; WebFetch still calls Anthropic unless `skipWebFetchPreflight: true` |

The `_SUPPORTED_CAPABILITIES` overrides do not apply behind an `ANTHROPIC_BASE_URL` gateway ([gateway connect](https://code.claude.com/docs/en/llm-gateway-connect)). The Agent SDK accepts the same env vars through `ClaudeAgentOptions(env=...)`.

**7. Delegate through MCP instead of swapping the backend.** A cleaner pattern keeps Claude as orchestrator and checker. Write a small MCP server exposing a tool such as `delegate_to_cheap_model(prompt)` that calls an open-weight API. Attach it to one dedicated subagent via `mcpServers`, so the main thread's tool list and cache stay stable. Subagent results returned to the parent are already scanned for instruction-shaped patterns ([Agent SDK subagents](https://code.claude.com/docs/en/agent-sdk/subagents)). No vetted community server was found, so this is do-it-yourself.

**8. Write an API-level cascade only for high-volume, short-context traffic.** Haiku 5.5 classifies difficulty for about $0.0001 per 1K-token prompt. Escalate when validation fails. Optionally, send one bucket to an open model through an Anthropic-compatible endpoint:

```python
import os
import anthropic

claude = anthropic.Anthropic()
# Optional open-weight branch; base URL from community guides, unverified
open_client = anthropic.Anthropic(base_url="https://api.deepseek.com/anthropic",
                                  api_key=os.environ["DEEPSEEK_API_KEY"])

LADDER = ["claude-haiku-5-5", "claude-sonnet-5-5", "claude-opus-5-5"]

def classify(task: str) -> int:
    r = claude.messages.create(
        model="claude-haiku-5-5", max_tokens=10,
        output_config={"effort": "low"},
        messages=[{"role": "user", "content":
                   f"Rate difficulty 0 (easy), 1 (medium) or 2 (hard). Reply with the digit only.\n\n{task}"}],
    )
    text = r.content[0].text.strip()
    return int(text) if text in {"0", "1", "2"} else 1

def run(task: str, validate, use_open_for_easy: bool = False) -> str:
    start = classify(task)
    if start == 0 and use_open_for_easy:
        r = open_client.messages.create(model="<open-weight-model-id>", max_tokens=2000,
                                        messages=[{"role": "user", "content": task}])
        if validate(r.content[0].text):
            return r.content[0].text
    for model in LADDER[start:]:  # escalate on failed validation
        r = claude.messages.create(model=model, max_tokens=4000,
                                   messages=[{"role": "user", "content": task}])
        if validate(r.content[0].text):
            return r.content[0].text
    return r.content[0].text
```

Each escalation pays again for the tokens already spent and misses the cache. Track the escalation rate as your leading cost indicator. Use a stable system prompt per model so each tier keeps its own cache warm.

Before trusting any router, test it against your own traffic. Sample a few hundred real tasks and define pass/fail graders. Run every candidate model on them, then compare the router against the **best single model** and the **cheapest acceptable model**, not against "always Opus". Pick by cost per completed task, counting cache hits, at a target success rate. Re-run the comparison whenever a provider ships a new model ([LLMRouterBench](https://arxiv.org/html/2601.07206)).

## Conclusion

The cost frontier has split. At the top, open models offer real savings of 3–8x per token and more per task, but they lag by about one model generation on held-out tests. Their parity claims rest largely on the labs' own benchmarks and harnesses. At the bottom, Claude Haiku 5.5 has erased the open-weight price advantage, so routing cheap work to open models now buys little beyond data-control options. That makes the most valuable routing decision in Claude coarse rather than fine-grained: which *phase* or *subagent* gets which tier. Per-request predictions add little, because benchmarks show routers plateau and cache loss punishes switching.

For a personal setup, the order of returns is clear. Use effort and tiered subagents today. Add the advisor tool for agent loops. Treat open-weight delegation as an experiment confined to isolated subagents, judged by completion rate rather than token price, and accept that it runs outside Anthropic support. The 4–7-month lag means today's open model will likely match today's Opus by spring 2027, by which point the closed frontier will have moved again.
