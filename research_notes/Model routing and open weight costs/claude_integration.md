# Model routing in Claude products (Claude Code, Claude API, Agent SDK), as of late Nov 2026

Research date: 2026-11-28. Notes on sources:
- **[Brief]** marks facts the coordinator supplied as current and authoritative: model IDs and prices, the `output_config.effort` syntax, model-scoped caches, and the 50% Batch discount. I did not re-fetch these. I used them as given and did not contradict them.
- Official Anthropic pages fetched: code.claude.com model-config, llm-gateway, llm-gateway-connect, sub-agents, agent-sdk/subagents; platform.claude.com advisor-tool.
- Network limits: this session could not reach openrouter.ai, api-docs.deepseek.com, platform.minimax.io, docs.aws.amazon.com or docs.litellm.ai (DNS blocked by the session's network allowlist). Provider-endpoint facts below therefore come from search-result summaries and community guides, not primary docs, and are labelled as such.

Pricing reference [Brief], $ per 1M tokens, input/output:

| Model | ID | Input | Output |
|---|---|---|---|
| Fable 5.2 | `claude-fable-5-2` | $8 | $40 |
| Opus 5.5 | `claude-opus-5-5` | $4 | $20 |
| Sonnet 5.5 | `claude-sonnet-5-5` | $2 | $10 |
| Haiku 5.5 | `claude-haiku-5-5` | $0.10 | $0.50 |

Opus 5.5's default effort is medium.

## Claude Code: routing between Claude tiers (officially supported)

### Takeaway
Claude Code has fully supported, layered controls for routing between Claude tiers:
- the main model (`/model`, `--model`, `ANTHROPIC_MODEL`, settings `model`)
- what each alias resolves to (`ANTHROPIC_DEFAULT_{FABLE,OPUS,SONNET,HAIKU}_MODEL`)
- `opusplan`, which plans on Opus and executes on Sonnet
- per-subagent `model:` and `effort:` frontmatter
- a global subagent model (`CLAUDE_CODE_SUBAGENT_MODEL`, with a `_FORCE` option)
- effort levels
- admin allowlists (`availableModels`)

Together these are the main official cost levers.

### Cited Findings
- **Aliases:** `default`, `best` (same as `opus`), `fable`, `sonnet`, `opus`, `haiku`, `sonnet[1m]`, `opus[1m]`, and `opusplan`, described as "Opus in plan mode, then Sonnet for execution". On the Anthropic API, `sonnet` resolves to Sonnet 5.5 (from v2.1.284), `opus` to Opus 5.5 (v2.1.280), `haiku` to Haiku 5.5 (v2.1.293) and `fable` to Fable 5.2 (v2.1.321). — [Claude Code model config](https://code.claude.com/docs/en/model-config)
- **Priority order, highest first:**
  1. `/model <alias|name>` in a session. Enter saves it as the default; `s` applies it to this session only.
  2. `claude --model`
  3. `ANTHROPIC_MODEL`
  4. `model` in settings.json
  5. `ANTHROPIC_DEFAULT_MODEL`, which sets the default for new sessions only (v2.1.236+)

  — [Model config](https://code.claude.com/docs/en/model-config)
- **Settings snippet:** `{ "model": "opus" }` in settings.json; CLI form `claude --model opus`. — [Model config](https://code.claude.com/docs/en/model-config)
- **Alias-target env vars:**
  - `ANTHROPIC_DEFAULT_OPUS_MODEL` is used for `opus`, and for `opusplan` while Plan Mode is active.
  - `ANTHROPIC_DEFAULT_SONNET_MODEL` is used for `sonnet`, and for `opusplan` outside Plan Mode.
  - `ANTHROPIC_DEFAULT_HAIKU_MODEL` is used for `haiku` "or background functionality".
  - `ANTHROPIC_DEFAULT_FABLE_MODEL` is used for `fable`.
  - "`ANTHROPIC_SMALL_FAST_MODEL` is deprecated in favor of `ANTHROPIC_DEFAULT_HAIKU_MODEL`."

  — [Model config](https://code.claude.com/docs/en/model-config)
- **Background tasks:** setting `ANTHROPIC_DEFAULT_HAIKU_MODEL` also moves background tasks such as session titles to that model. — [LLM gateway connect](https://code.claude.com/docs/en/llm-gateway-connect)
- **Subagent frontmatter:** `model` accepts aliases (`sonnet`, `opus`, `haiku`, `fable`), full IDs (e.g. `claude-opus-5-5`) or `inherit`. If it is omitted, the subagent uses the conversation's model. Example:
  ```yaml
  ---
  name: code-reviewer
  description: Reviews code for quality and best practices
  model: sonnet
  effort: high
  ---
  ```
  — [Subagents](https://code.claude.com/docs/en/sub-agents)
- **Subagent model precedence, first match wins:**
  1. A per-invocation `model` parameter that Claude passes on the Agent tool call (alias only).
  2. The definition's `model` field, including `inherit`.
  3. `CLAUDE_CODE_SUBAGENT_MODEL`.
  4. The parent's model.

  — [Subagents](https://code.claude.com/docs/en/sub-agents)
- **Forcing one model onto every subagent:** set `{"env": {"CLAUDE_CODE_SUBAGENT_MODEL": "haiku", "CLAUDE_CODE_SUBAGENT_MODEL_FORCE": "1"}}` (v2.1.257+).
  - This covers the built-in Explore and Plan subagents and ignores the `model` field in definitions.
  - Forks and `model: inherit` skills still use the parent's model.
  - Setting `CLAUDE_CODE_SUBAGENT_MODEL` alone does not change Explore.

  — [Subagents](https://code.claude.com/docs/en/sub-agents)
- **Built-in Explore subagent:**
  - With a subscription, a Console account or an `ANTHROPIC_BASE_URL` gateway, Explore runs on the model the `opus` alias resolves to.
  - On Bedrock, Agent Platform (Vertex), Foundry and Claude Platform on AWS, it stays on Fable.
  - A user or project subagent named `Explore` with `model: haiku` overrides it, giving cheaper exploration.

  — [Subagents](https://code.claude.com/docs/en/sub-agents)
- **Effort:**
  - Levels are `low`, `medium`, `high`, `xhigh` and `max` for Fable, Opus 5.5, Sonnet 5.5 and Haiku 5.5.
  - Resolution order: `CLAUDE_CODE_EFFORT_LEVEL`, then a level picked in the session (`/effort`, `/model` picker), then `--effort`, then settings (`modelSettings` per model or `effortLevel`), then the model default.
  - The default is `medium` for Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5.
  - `max` is accepted by the env var and `--effort`, but not by the `effortLevel` or `modelSettings` settings.
  - Subagents can set `effort:` in frontmatter, and Claude can pass a per-invocation `effort` (v2.1.292+).

  — [Model config](https://code.claude.com/docs/en/model-config); [Subagents](https://code.claude.com/docs/en/sub-agents)
- **Admin restriction:**
  - `{"availableModels": ["sonnet","haiku"], "enforceAvailableModels": true}`.
  - `deniedModels` (e.g. `["claude-opus-5-5"]`) and `availableModelsMatch: "exact"` are read from managed settings only (v2.1.283+).
  - Blocked choices from `--model`, `ANTHROPIC_MODEL` or settings are replaced at startup with a warning.

  — [Model config](https://code.claude.com/docs/en/model-config)
- **Prompt caching** can be disabled per tier (`DISABLE_PROMPT_CACHING_HAIKU`, `_SONNET`, `_OPUS`, `_FABLE`), which shows caching is handled per model. — [Model config](https://code.claude.com/docs/en/model-config). Caches are model-scoped, so switching models loses the cache [Brief].
- **Haiku 5.5** runs with a 1M context on every plan via `/model claude-haiku-5-5`. Requests with prompts over 100K tokens are priced higher. — [Model config](https://code.claude.com/docs/en/model-config)

### Inferences
- **Cheapest supported setup for typical coding:**
  - main model `sonnet` (Sonnet 5.5, $2/$10), or `opusplan` when plans need depth
  - `effortLevel` left at medium or lowered
  - a project `.claude/agents/Explore.md` with `model: haiku`, plus Haiku subagents for search and summarizing
  - Opus kept for review subagents with `effort: high`
- **Cache cost of switching:** because caches are model-scoped, flipping the main model mid-session via `/model` discards cached context. Subagents start fresh contexts anyway, so per-subagent tiering does not cost cache on the main thread.

### Gaps
- I found no official Claude Code cost benchmark comparing `opusplan` with an all-Opus setup at lower effort.

## Claude Code: pointing at a gateway, LiteLLM and claude-code-router (non-Claude models)

### Takeaway
`ANTHROPIC_BASE_URL` plus `ANTHROPIC_AUTH_TOKEN` (or `ANTHROPIC_API_KEY` or `apiKeyHelper`) points Claude Code at any gateway that speaks the Anthropic Messages format. Routing gateways to Claude models is officially documented. Routing Claude Code to non-Claude models is explicitly **not supported** by Anthropic. Tools that do it, such as claude-code-router, are community projects.

### Cited Findings
- **Anthropic's position on non-Claude models:** "Any gateway that exposes a supported API format works. Anthropic doesn't endorse, maintain, or audit third-party gateway products, and doesn't support routing Claude Code to non-Claude models through any gateway." — [LLM gateway](https://code.claude.com/docs/en/llm-gateway)
- **Gateway setup:**
  ```bash
  export ANTHROPIC_BASE_URL=https://llm-gateway.example.com
  export ANTHROPIC_AUTH_TOKEN=sk-gateway-key
  ```
  - The same values can go in the `env` block of `~/.claude/settings.json` or `.claude/settings.local.json`. Never put the credential in the committed `.claude/settings.json`.
  - `ANTHROPIC_AUTH_TOKEN` is sent as `Authorization: Bearer`, `ANTHROPIC_API_KEY` as `x-api-key`, and `apiKeyHelper` in both headers.

  — [LLM gateway connect](https://code.claude.com/docs/en/llm-gateway-connect)
- **Billing:** while a gateway credential is active, requests do not use the claude.ai subscription. They are billed per token to the credential owner. Setting only `ANTHROPIC_BASE_URL` keeps the subscription login active. — [LLM gateway](https://code.claude.com/docs/en/llm-gateway)
- **Exposing extra gateway models in the picker:**
  - `CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY=1` reads the gateway's `/v1/models`.
  - `ANTHROPIC_CUSTOM_MODEL_OPTION` (plus `_NAME` and `_DESCRIPTION`) adds one picker entry. Claude Code "skips validation for the model ID set in ANTHROPIC_CUSTOM_MODEL_OPTION, so you can use any string your API endpoint accepts."
  - `modelOverrides` maps Anthropic IDs to gateway or provider IDs.
  - `modelPicker` sets a custom lineup.

  — [Model config](https://code.claude.com/docs/en/model-config); [LLM gateway connect](https://code.claude.com/docs/en/llm-gateway-connect)
- **Unrecognised (e.g. non-Claude) model IDs:**
  - Claude Code warns `Model "X" isn't recognized · context assumed to be 1m tokens`.
  - Fix with `CLAUDE_CODE_MAX_CONTEXT_TOKENS`, which applies on its own for IDs that don't start with `claude-`.
  - `CLAUDE_CODE_DISABLE_UNKNOWN_MODEL_WINDOW_ENFORCEMENT=1` makes Claude Code compact only after the API rejects an over-long conversation.
  - Features such as effort and thinking are enabled by matching the model ID. `_SUPPORTED_CAPABILITIES` overrides apply only to provider configurations (Bedrock, Vertex and similar), "not behind an `ANTHROPIC_BASE_URL` gateway".

  — [Model config](https://code.claude.com/docs/en/model-config); [LLM gateway connect](https://code.claude.com/docs/en/llm-gateway-connect)
- **Compatibility pitfalls for upstreams that are not Anthropic:**
  - 400 errors on `context_management` or "Extra inputs are not permitted" are fixed with `CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS=1`.
  - 400 errors on `adaptive` thinking come from an upstream that doesn't accept adaptive reasoning.
  - Gateways that validate tool types reject the advisor tool entry `advisor_20260301` on v2.1.275. Fix: `CLAUDE_CODE_DISABLE_ADVISOR_TOOL=1`, or upgrade.
  - Gateway-rewritten context errors break auto-compaction. Fix: set `CLAUDE_CODE_AUTO_COMPACT_WINDOW`, with a minimum of 100k.
  - `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC=1` stops telemetry and update calls to Anthropic. The WebFetch safety check still calls api.anthropic.com unless `skipWebFetchPreflight: true` is set.

  — [LLM gateway connect](https://code.claude.com/docs/en/llm-gateway-connect)
- **Agent SDK and GitHub Actions** pick up the same env vars (examples in the Agent SDK section below). Admins can lock machines to a gateway with `allowedProviders: ["customEndpoint"]` in managed settings (v2.1.285+). — [LLM gateway](https://code.claude.com/docs/en/llm-gateway); [LLM gateway connect](https://code.claude.com/docs/en/llm-gateway-connect)
- **claude-code-router (musistudio), community project:**
  - It is now described as "one local control plane for every AI agent". It serves Claude Code, Codex, Kimi CLI, OpenCode and others.
  - Install with `npm install -g @musistudio/claude-code-router@latest` (Node 22+), then run `ccr ui`. The UI is at `http://127.0.0.1:3458` and the gateway at `http://127.0.0.1:3456`.
  - Routing supports conditions on headers and bodies, prefixes, rewrites, retries and ordered fallbacks.
  - Providers include OpenAI Chat/Responses, Anthropic Messages, Gemini, OpenRouter, DeepSeek, SiliconFlow, Moonshot, Kimi Code, Mistral, Z.AI, Bailian and custom endpoints.
  - Version v3.1.6, about 38.4k GitHub stars.
  - The README no longer shows the older `config.json` `Router` keys (`default`, `background`, `think`, `longContext`, `webSearch`) or the `<CCR-SUBAGENT-MODEL>` tag. Configuration is now UI-driven, with docs at ccrdesk.top.

  — [GitHub musistudio/claude-code-router](https://github.com/musistudio/claude-code-router)
- **Providers with Anthropic-compatible endpoints, per community guides.** These are secondary sources; I could not reach the primary provider docs.
  - DeepSeek: `https://api.deepseek.com/anthropic`
  - Z.ai (GLM): `https://api.z.ai/api/anthropic`; China region `https://open.bigmodel.cn/api/anthropic`
  - Moonshot Kimi: `https://api.moonshot.ai/anthropic`; `.cn` for China
  - MiniMax: `https://api.minimax.io/anthropic` (international) and `https://api.minimax.cn/anthropic` (China). The search summary attributes these to MiniMax's own docs. Current MiniMax docs reportedly use model `MiniMax-M3`.
  - There is reportedly no OpenAI Anthropic-format endpoint, so GPT needs an aggregator.
  - Coding-plan and pay-as-you-go keys and base URLs differ for the Chinese providers.

  — [pchalasani claude-code-tools: Alt LLM providers](https://pchalasani.github.io/claude-code-tools/integrations/alt-llm-providers); [Atlas Cloud guide](https://www.atlascloud.ai/blog/guides/claude-code-third-party-api-setup); [StationX](https://app.stationx.net/articles/claude-code-other-models); [MiniMax Claude Code doc (search-indexed)](https://platform.minimax.io/docs/token-plan/claude-code.md)
- **Aggregator models:** Atlas Cloud lists `zai-org/glm-5.1` and `moonshotai/kimi-k2.6`. When setting the base URL, omit `/v1`, because Claude Code appends `/v1/messages`. — [Atlas Cloud guide](https://www.atlascloud.ai/blog/guides/claude-code-third-party-api-setup); [OmniRoute Claude Code config](https://raw.githubusercontent.com/diegosouzapw/OmniRoute/HEAD/docs/guides/CLAUDE-CODE-CONFIGURATION.md)

### Inferences
- **Typical community "hybrid" pattern** (unsupported): point `ANTHROPIC_BASE_URL` at a local router (CCR or LiteLLM). Map `ANTHROPIC_DEFAULT_HAIKU_MODEL` (background) and `CLAUDE_CODE_SUBAGENT_MODEL` to an open-weight model, and keep `opus`/`sonnet` mapped to real Claude through the router's Anthropic passthrough. This keeps Claude on the main thread and sends cheap background and subagent traffic elsewhere. Example `env` block, illustrative only:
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
  This relies on the gateway owning the Anthropic credential. Subscription (OAuth) traffic would not flow through a third-party credential, so this needs Console API billing.
- **Expected breakage:** Claude-specific features such as adaptive thinking, effort, advisor, context management and prompt caching semantics will degrade or need flags when a non-Claude model sits behind the gateway.

### Gaps
- Could not fetch LiteLLM's Claude Code tutorial (docs.litellm.ai blocked), so there is no verified LiteLLM `config.yaml` snippet.
- Could not fetch OpenRouter's Claude Code guide (openrouter.ai blocked). OpenRouter's exact base URL and its policy for non-Anthropic models are unverified.
- Could not verify DeepSeek, Moonshot or Z.ai primary docs, current model names, or their lists of unsupported fields (images, cache_control and so on).
- No primary source for CCR's current config-file schema or subagent-routing syntax in v3.

## MCP- or hook-based delegation to cheaper or open models

### Takeaway
I found no official Anthropic pattern for this. The building blocks exist and are supported in themselves: MCP servers, hooks, and subagent `mcpServers`. Wiring them to OpenRouter or open-weight APIs is a do-it-yourself or community approach. It keeps Claude as the orchestrator and verifier, which is the main advantage over swapping the whole backend.

### Cited Findings
- **Subagent MCP scoping:** `AgentDefinition` supports `mcpServers` (by name or inline config) and `disallowedTools` with MCP patterns (`mcp__server__*`). An MCP server can therefore be scoped to a specific subagent. — [Agent SDK subagents](https://code.claude.com/docs/en/agent-sdk/subagents)
- **Sanitised subagent output:** subagent results returned to the parent are scanned for instruction-shaped patterns (v2.1.210+). This is relevant when an external model's output flows back. — [Agent SDK subagents](https://code.claude.com/docs/en/agent-sdk/subagents)

### Inferences
- **Recommended pattern:** a small MCP server exposing a tool such as `delegate_to_cheap_model(prompt, model)` that calls OpenRouter or a provider's OpenAI- or Anthropic-compatible API.
  - Claude decides when to call it and reviews the output.
  - Attach it only to a dedicated subagent via `mcpServers`, so the main thread's tool list and cache stay stable.
  - Data sent through the tool leaves Anthropic's boundary, so privacy controls apply to it too.
- **Hooks** (PreToolUse/UserPromptSubmit) cannot change the model on their own. They could log, gate, or inject guidance such as "use the haiku-research subagent". This is inference, not verified against the hooks docs.

### Gaps
- I did not fetch the hooks or MCP docs pages or any community "delegate to OpenRouter" MCP server. I found no vetted community project to cite.

## Claude API: tiered routing, effort, advisor tool, batch and caching

### Takeaway
Before building a cascade, try Opus 5.5 (or Sonnet 5.5) at lower effort and measure cost per completed task. Use these as alternatives or complements to a cascade:
- the **advisor tool**: a cheap executor plus a strong advisor in one request
- the **Batch API** (50% off) for async work

Classifier-routing (Haiku 5.5 to Sonnet or Opus) works, but it loses the prompt cache whenever the model changes.

### Cited Findings
- **Effort parameter:** set via `output_config: {"effort": "low"|"medium"|"high"|"xhigh"|"max"}`. Opus 5.5 defaults to medium [Brief]; the Claude Code docs confirm medium is the default for Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5. — [Model config](https://code.claude.com/docs/en/model-config)
- **Official guidance:** measure the most capable model at lower effort first, and judge cost per completed task, before building a multi-model cascade [Brief].
- **Caches and batch:** caches are model-scoped, so a routed request to a different model cannot reuse the other model's cache. The Batch API gives 50% off [Brief].
- **Advisor tool basics:**
  - Tool type `advisor_20260301`, name `advisor`, beta header `advisor-tool-2026-03-01`.
  - The executor calls the advisor mid-generation within one `/v1/messages` request.
  - The advisor must be at least Sonnet 4.6 and at least as capable as the executor.
  - Listed pairs include a Haiku 5.5 executor with an Opus 4.8 or Opus 5.5 advisor, and a Sonnet 5 executor with an Opus 5.5 advisor.

  — [Advisor tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/advisor-tool)
- **Advisor example,** adapted from the docs with the brief's recommended pair:
  ```python
  client.beta.messages.create(
    model="claude-sonnet-5-5", max_tokens=16000,
    betas=["advisor-tool-2026-03-01"],
    tools=[{"type": "advisor_20260301", "name": "advisor",
            "model": "claude-opus-5-5", "max_uses": 3, "max_tokens": 2048}],
    messages=[...])
  ```
  The docs' own example uses `claude-sonnet-5` as executor. The Sonnet 5.5 executor with Opus 5.5 advisor pair comes from the [Brief]. — [Advisor tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/advisor-tool)
- **Advisor billing:**
  - Advisor calls are billed at the advisor's rates.
  - Top-level `usage` counts executor tokens only. `usage.iterations[]` with `type: "advisor_message"` shows advisor tokens.
  - Typical advisor output is 400 to 700 text tokens, or 1,400 to 1,800 with thinking.
  - Setting the tool's `max_tokens: 2048` cut mean advisor output about 7x in Anthropic's testing.

  — [Advisor tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/advisor-tool)
- **Advisor cost guidance:**
  - A Sonnet executor with an Opus advisor costs "similar to or lower than Sonnet alone" and gives better quality.
  - A Haiku executor with an Opus or Fable advisor costs more than Haiku alone but less than switching the executor up.
  - For coding, a Sonnet executor at medium effort with an Opus advisor "matches default-effort Sonnet quality at lower cost".
  - Advisor-side caching (`caching: {"type":"ephemeral","ttl":"5m"}`) breaks even at about 3 advisor calls.

  — [Advisor tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/advisor-tool)
- **Advisor limitations:**
  - It is beta.
  - The advisor stream does not stream; output pauses while it runs.
  - The advisor has no tools.
  - Advice is encrypted (`advisor_redacted_result`) on 5.5-generation executors.
  - Not suited to single-turn Q&A or "pure pass-through model pickers".
  - Advisor rate limits share the per-model bucket.

  — [Advisor tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/advisor-tool)
- **Advisor in Claude Code:** Claude Code has an advisor feature (docs page code.claude.com/docs/en/advisor). `CLAUDE_CODE_DISABLE_ADVISOR_TOOL=1` removes it from requests. — [LLM gateway connect](https://code.claude.com/docs/en/llm-gateway-connect)

### Inferences
- **Classifier cascade sketch:**
  1. Haiku 5.5 ($0.10/$0.50) classifies difficulty with a short prompt at `effort: "low"`.
  2. Route easy items to Haiku or Sonnet 5.5, and hard items to Opus 5.5.
  3. Escalate on failed validation.

  The classifier is cheap: at $0.10/M input, a 1K-token classification costs about $0.0001. The hidden costs are cache misses on each model switch and the cost of retries.
- **When each option fits:**
  - Advisor tool: long agentic loops.
  - Effort tuning: single model, varying difficulty.
  - Batch: offline or bulk work, stackable with either.
  - Classifier routing: high-volume, heterogeneous, short-context traffic where caching matters less.

### Gaps
- Did not fetch API docs for server-side model fallbacks. I could not verify whether the Messages API offers a native fallback-model parameter. The Agent SDK historically had a `fallbackModel` option, but I did not verify it in current docs.
- No official published numbers on cascade versus single-model cost per task beyond the advisor page.

## Claude Agent SDK: per-agent models and gateways

### Takeaway
The SDK inherits all of Claude Code's model controls. You can set a model per `AgentDefinition` (alias, full ID or `inherit`) with `effort`, mix tiers across subagents, cap spend, and use a gateway by passing env vars.

### Cited Findings
- **`AgentDefinition` fields:**
  - `model` accepts `'fable'`, `'opus'`, `'sonnet'`, `'haiku'`, `'inherit'` or a full model ID.
  - `effort` accepts `'low'` through `'max'` or a number.
  - Also available: `tools`, `disallowedTools`, `mcpServers`, `maxTurns`, `background`, `autoCompactWindow` (TypeScript only).

  — [Agent SDK subagents](https://code.claude.com/docs/en/agent-sdk/subagents)
- **Dynamic tiering example:** `model="opus" if is_strict else "sonnet"` in an `AgentDefinition` factory. — [Agent SDK subagents](https://code.claude.com/docs/en/agent-sdk/subagents)
- **Spend and fan-out caps:**
  - `max_budget_usd` / `maxBudgetUsd` covers subagent spend.
  - `CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH` defaults to 3.
  - `CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS` defaults to 20.
  - Opus 5 "delegates to subagents more readily", so these caps matter most there.

  — [Agent SDK subagents](https://code.claude.com/docs/en/agent-sdk/subagents)
- **Gateway via env:** pass `ANTHROPIC_BASE_URL` and `ANTHROPIC_AUTH_TOKEN` through `env`.
  - TypeScript replaces the environment, so spread `...process.env` into it.
  - Python `ClaudeAgentOptions(env=...)` merges with the inherited environment.

  — [LLM gateway connect](https://code.claude.com/docs/en/llm-gateway-connect)

### Inferences
- **Mixing in non-Claude models from the SDK:** the only supported-adjacent route is a gateway that maps a subagent's full model ID to an open-weight model. This inherits the same "not supported" status and the same tool-use risks. Alternatively, wrap the external model as an MCP tool (see the MCP section).

### Gaps
- Did not verify the current main-agent `model` and `fallbackModel` option names in the SDK TypeScript and Python references.

## Bedrock, Vertex and Foundry: Claude next to open-weight models

### Takeaway
Claude Code supports Bedrock, Google Cloud's Agent Platform (formerly Vertex), Foundry and Claude Platform on AWS as first-class providers with pinned model IDs. On those clouds, open-weight models sit alongside Claude under one bill and one data-governance boundary. Bedrock Intelligent Prompt Routing routes only *within one model family* and has not been documented for current Claude models.

### Cited Findings
- **Provider setup:**
  - Provider env vars: `CLAUDE_CODE_USE_BEDROCK`, `CLAUDE_CODE_USE_VERTEX`, `CLAUDE_CODE_USE_FOUNDRY`, `CLAUDE_CODE_USE_ANTHROPIC_AWS`, with matching `ANTHROPIC_*_BASE_URL` for gateways.
  - Pin aliases per provider, e.g. `ANTHROPIC_DEFAULT_OPUS_MODEL='us.anthropic.claude-opus-4-8'` on Bedrock.
  - `modelOverrides` maps versions to inference-profile ARNs or deployment names.

  — [Model config](https://code.claude.com/docs/en/model-config); [LLM gateway connect](https://code.claude.com/docs/en/llm-gateway-connect)
- **Alias lag on clouds:** aliases lag on clouds. For example, `sonnet` resolved to Sonnet 4.5 on Bedrock in the docs' example. Sonnet 4.5 retires on Agent Platform and Foundry on **November 30, 2026**, so configurations naming it must move. — [Model config](https://code.claude.com/docs/en/model-config)
- **`_SUPPORTED_CAPABILITIES`:** these env vars (`effort`, `xhigh_effort`, `max_effort`, `thinking`, `adaptive_thinking`, `interleaved_thinking`) tell Claude Code what a pinned provider model ID supports. — [Model config](https://code.claude.com/docs/en/model-config)
- **Bedrock Intelligent Prompt Routing:**
  - It is a "single serverless endpoint to efficiently route requests between different foundational models within the same model family".
  - At GA in April 2025 it supported Claude Haiku, Haiku 3.5 and Sonnet 3.5 v1/v2.
  - AWS reported up to 30% cost reduction (preview) and 60% savings in an internal Anthropic-family test.
  - It is English-optimized only.

  — [AWS GA announcement](https://aws.amazon.com/about-aws/whats-new/2025/04/amazon-bedrock-intelligent-prompt-routing-generally-available); [AWS ML blog](https://aws.amazon.com/blogs/machine-learning/use-amazon-bedrock-intelligent-prompt-routing-for-cost-and-latency-benefits/); [Bedrock docs (search snippet)](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html)

### Inferences
- **Prompt Routing:** it cannot route between Claude and open-weight models, because it works within a family. It is not a substitute for a Claude-to-open-weight router, and it is likely not wired into Claude Code.
- **Where clouds help:** their main advantage is governance. Open-weight models such as Llama, Qwen, DeepSeek or Mistral on Bedrock or Vertex stay inside the same cloud account and data boundary, which reduces third-party privacy risk compared with sending code to Chinese or other provider APIs directly.

### Gaps
- Could not reach docs.aws.amazon.com, so it is unverified whether Prompt Routing supports any Claude 4.x or 5.x models as of November 2026. Treat it as **not verified current**.
- Did not research Vertex or Foundry native routers.

## Risks: ToS, tool-use quality and data privacy

### Takeaway
The official stance is clear: non-Claude models behind Claude Code are unsupported. Practical risks:
- degraded agentic tool use
- broken Claude-specific features
- source code going to third-party providers, possibly under other jurisdictions
- subscription credentials not being usable through third-party routers

### Cited Findings
- **Support:** Anthropic "doesn't support routing Claude Code to non-Claude models through any gateway" and doesn't audit third-party gateways. — [LLM gateway](https://code.claude.com/docs/en/llm-gateway)
- **Gateway maintenance burden:** "a gateway that doesn't forward [new capabilities] breaks the corresponding features." — [LLM gateway](https://code.claude.com/docs/en/llm-gateway)
- **Subscriptions:** a gateway credential replaces the claude.ai subscription, so traffic is billed per token. Gateways passing subscription traffic to Anthropic must forward `Authorization` and the OAuth `anthropic-beta`. — [LLM gateway](https://code.claude.com/docs/en/llm-gateway)
- **Admin enforcement:** admins can enforce destinations with `allowedProviders` and restrict models with `availableModels`/`deniedModels`. These are useful to *prevent* developers from routing code to unapproved providers. — [LLM gateway](https://code.claude.com/docs/en/llm-gateway); [Model config](https://code.claude.com/docs/en/model-config)
- **Leftover traffic to Anthropic:** even behind a gateway, some traffic still goes to Anthropic (the WebFetch preflight, and the fast-mode check) unless disabled. — [LLM gateway connect](https://code.claude.com/docs/en/llm-gateway-connect)

### Inferences
- **Tool-use quality:** Claude Code's harness is tuned for Claude (adaptive thinking, tool schemas, context management). Open-weight models with Anthropic-compatible endpoints accept the format, but their reliability on long tool-calling loops varies. Pilot on real tasks and measure completion rate, not price per token.
- **Data:** sending repositories to third-party APIs (DeepSeek, Moonshot, Zhipu or MiniMax endpoints in China, or aggregators) raises data-residency and retention questions. Check each provider's terms. Cloud-hosted open-weight models keep data within your cloud account.

### Gaps
- Did not fetch Anthropic's Consumer or Commercial Terms or usage policy on using subscription OAuth tokens with third-party tools. ToS specifics are unverified.
- No independent benchmark found on open-weight tool-use success rates inside the Claude Code harness.
