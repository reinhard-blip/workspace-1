# Open-weight vs closed LLM pricing (as of late November 2026)

> **Method note (read first).** Research date: 2026-11-28. Every direct page fetch was blocked by this session's network policy, including api-docs.deepseek.com, together.ai, openai.com and ai.google.dev. As a result, **every figure below comes from web-search result snippets**. Many are third-party aggregators such as morphllm, pricepertoken, anotherwrapper and tech-insider, not the providers' own pages. The "as-of" date is the date of the source snippet where one was visible; otherwise it is marked "undated, seen 2026-11-28". The table uses 3:1 blended = (3 × input + output) / 4. **Verify every row against the live provider page before using it for budgeting.** Model generations have moved on from the brief's list. The current flagships are DeepSeek V4/V4.1, Kimi K3/K2.6, GLM 5.x, Qwen 3.6/3.8, MiniMax M3, GPT-5.5/5.6 (plus GPT-6 listings) and Grok 4.7.

## Q1. Pricing table for open-weight and closed models across providers (input / output / cached / throughput / 3:1 blended)

### Takeaway
Open-weight models on hosted providers cost about $0.26–$2.70 per 1M blended tokens. Frontier closed models cost about $3–$16, and small closed models cost $0.20–$2. The cheapest open options sit at roughly the same price as the cheapest closed small models (Haiku 5.5, GPT-5.4 nano, Grok 4.1 Fast). The big gap is at the frontier tier: DeepSeek V4 Pro at ~$1–2 blended versus Opus 5.5 at $8 or GPT-5.5 at $11.25. One exception is Kimi K3 at about $6 blended, which costs as much as closed mid-tier models.

### Cited Findings

**Open-weight models: lab APIs**

| Model | Provider | In $/1M | Out $/1M | Cached in | Blended 3:1 | As-of | Source |
|---|---|---|---|---|---|---|---|
| DeepSeek V4.1 Flash | DeepSeek API (peak) | 0.30 | 1.20 | ~0.006 (tracker) | 0.53 | Nov 2026 trackers | [benchlm](https://www.benchlm.ai/deepseek/api-pricing), [pricingsaas](https://pricingsaas.com/companies/deepseek/diffs/2026W47) |
| DeepSeek V4.1 Flash | DeepSeek API (off-peak, 50% off) | 0.15 | 0.60 | – | 0.26 | Nov 2026 | [benchlm](https://www.benchlm.ai/deepseek/api-pricing) |
| DeepSeek V4 Pro | DeepSeek API (peak) | 1.32 | 3.96 | ~0.044 (tracker) | 1.98 | Nov 2026 | [benchlm](https://www.benchlm.ai/deepseek/api-pricing) |
| DeepSeek V4 Pro | DeepSeek API (off-peak) | 0.66 | 1.98 | – | 0.99 | Nov 2026 | [benchlm](https://www.benchlm.ai/deepseek/api-pricing) |
| Kimi K3 | Moonshot API | 3.00 | 15.00 | n/f | 6.00 | 2026-11-03 | [anotherwrapper](https://anotherwrapper.com/llm-pricing/kimi-k3/minimax-m3) |
| MiniMax M3 | MiniMax API (list) | 0.60 | 2.40 | n/f | 1.05 | Jun 2026 launch (**older**) | [tech-insider](https://tech-insider.org/minimax-m3-launch-2026/) |
| MiniMax M3 | MiniMax API (launch promo, 50% off) | 0.30 | 1.20 | n/f | 0.53 | Jun 2026 (**may have expired**) | [tech-insider](https://tech-insider.org/minimax-m3-launch-2026/), [infrabase](https://infrabase.ai/models/minimax-m3) |

**DeepSeek price history conflict.** Earlier 2026 sources give much lower DeepSeek prices: V4 Flash at $0.14/$0.28, and V4 Pro after a "permanent 75% cut" (April 2026) at $0.435/$0.87 ([the-decoder](https://the-decoder.com/deepseek-makes-its-75-percent-discount-permanent-pricing-output-tokens-at-least-34x-below-gpt-5-5/), [thenextweb](https://thenextweb.com/news/deepseek-v4-pro-75-percent-price-cut-permanent)). InfoWorld later reported that DeepSeek raised some V4 prices by more than 10x because of capacity strain, citing Flash at $0.44/$1.32 at peak ([InfoWorld](https://www.infoworld.com/article/4209439/deepseek-raises-some-v4-prices-by-more-than-10x-as-ai-demand-strains-capacity.html)). The November trackers above are the most recent figures, but the timeline is not fully clear.

**Open-weight models: third-party hosts**

| Model | Provider | In $/1M | Out $/1M | Cached in | Throughput | Blended 3:1 | As-of | Source |
|---|---|---|---|---|---|---|---|---|
| DeepSeek V4 Pro | DeepInfra | 1.30 | 2.60 | n/f | n/f | 1.63 | 2026 (undated agg.) | [morphllm](https://www.morphllm.com/comparisons/fireworks-vs-deepinfra) |
| DeepSeek V4 Pro | Fireworks | 1.74 | 3.48 | n/f | n/f | 2.18 | 2026 | [morphllm](https://www.morphllm.com/comparisons/fireworks-vs-together) |
| DeepSeek V4 Pro | Together | 2.10 | 4.40 | n/f | n/f | 2.68 | 2026 | [morphllm](https://www.morphllm.com/comparisons/fireworks-vs-together) |
| Kimi K3 | OpenRouter | 2.80 | 14.00 | n/f | n/f | 5.60 | seen 2026-11-28 | [OpenRouter compare](https://openrouter.ai/compare/moonshotai/kimi-k3/z-ai/glm-5.1) |
| Kimi K2.6 | DeepInfra | 0.75 | 3.50 | n/f | n/f | 1.44 | 2026 | [morphllm](https://www.morphllm.com/comparisons/together-vs-deepinfra) |
| Kimi K2.6 | Fireworks | 0.95 | 4.00 | n/f | n/f | 1.71 | 2026 | [morphllm](https://www.morphllm.com/comparisons/fireworks-vs-deepinfra) |
| Kimi K2.6 | Together | 1.20 | 4.50 | n/f | n/f | 2.03 | 2026 | [morphllm](https://www.morphllm.com/comparisons/fireworks-vs-together) |
| Kimi K2.6 | OpenRouter (approx.) | ~0.73 | ~3.49 | n/f | n/f | ~1.42 | 2026 | [tech-insider](https://tech-insider.org/chinese-ai-models-openrouter-2026/) |
| GLM-5.1 | OpenRouter | 0.966 | 3.036 | n/f | n/f | 1.48 | seen 2026-11-28 | [OpenRouter compare](https://openrouter.ai/compare/moonshotai/kimi-k3/z-ai/glm-5.1) |
| GLM-5.1 | DeepInfra | 1.05 | 3.50 | n/f | n/f | 1.66 | 2026 | [morphllm](https://www.morphllm.com/comparisons/together-vs-deepinfra) |
| GLM-5.1 | Together / Fireworks | 1.40 | 4.40 | n/f | n/f | 2.15 | 2026 | [morphllm](https://www.morphllm.com/comparisons/together-vs-deepinfra) |
| GLM-5 | Together | 1.00 | 3.20 | n/f | n/f | 1.55 | 2026 | [pricepertoken](https://pricepertoken.com/endpoints/compare/deepinfra-vs-together) |
| GLM-5.3 | DeepInfra | 0.563 | 2.50 | 0.125 | n/f | 1.05 | 2026 | [deai.org](https://www.deai.org/news/deepinfra-pricing) |
| Qwen3.8 (2.4T total, A95B) | OpenRouter provider listing | 0.42 | 3.00 | n/f | n/f | 1.07 | seen 2026-11-28 | [OpenRouter provider page](https://openrouter.ai/provider/wandb-legacy) |
| Qwen3.6-35B-A3B | OpenRouter provider listing | 0.25 | 1.25 | n/f | n/f | 0.50 | seen 2026-11-28 | [OpenRouter provider page](https://openrouter.ai/provider/wandb-legacy) |
| Qwen3.8-27B | Cerebras | 0.99 | 1.49 | n/f | n/f | 1.12 | ~Oct 2026 | [spheron](https://www.spheron.network/blog/groq-lpu-vs-cerebras-wse-cheapest-inference-2026/) |
| Qwen3.8-27B (preview) | Groq | 0.80 | 4.00 | n/f | n/f | 1.60 | ~Oct 2026 | [spheron](https://www.spheron.network/blog/groq-lpu-vs-cerebras-wse-cheapest-inference-2026/) |
| gpt-oss-120b | Groq | 0.15 | 0.60 | n/f | ~474–482 tok/s measured (500 vendor) | 0.26 | Oct 2026 | [morphllm Groq](https://www.morphllm.com/groq-pricing), [Artificial Analysis](https://artificialanalysis.ai/models/gpt-oss-120b/providers/prompt-options/single/medium) |
| gpt-oss-120b | Cerebras | 0.35 | 0.75 | n/f | ~1,772–1,925 tok/s measured | 0.45 | Oct 2026 | [morphllm Cerebras](https://www.morphllm.com/cerebras-pricing), [Artificial Analysis](https://artificialanalysis.ai/models/gpt-oss-120b/providers/prompt-options/single/medium) |
| gpt-oss-120b | SambaNova | n/f | n/f | n/f | ~734 tok/s | – | 2026 | [Artificial Analysis](https://artificialanalysis.ai/models/gpt-oss-120b/providers/prompt-options/single/medium) |
| MiniMax M3 | Hosted (CoreWeave NVFP4, GMI, DeepInfra) | "cheapest blended" (no figures captured) | | | | | 2026 | [Artificial Analysis M3 providers](https://artificialanalysis.ai/models/minimax-m3/providers) |

n/f = not found in search results.

- **Provider ordering:** DeepInfra is usually the cheapest of DeepInfra, Fireworks and Together, typically 25–33% cheaper per token than Fireworks. One pricing table disagrees and lists Kimi K2.6 on DeepInfra at $1.13/$5.25, with Together cheaper. — [morphllm](https://www.morphllm.com/comparisons/fireworks-vs-deepinfra); contradicted by [pricepertoken](https://pricepertoken.com/endpoints/compare/deepinfra-vs-together)
- **Other GLM figures:** One comparison site lists GLM-5.2 at $1.40/$4.40 but does not name the provider. — [tech-insider](https://tech-insider.org/chinese-ai-models-openrouter-2026/)
- **Amazon Bedrock:** In February 2026, Bedrock added six fully managed open-weight models, including MiniMax M2.1, Kimi K2.5 and Qwen3 Coder Next. An unofficial AWS reference page says DeepSeek, Moonshot, MiniMax, Qwen and Z.AI all appear as first-party providers in the Bedrock catalog. Per-token Bedrock prices were not captured. — [AWS What's New](https://aws.amazon.com/about-aws/whats-new/2026/02/amazon-bedrock-adds-support-six-open-weights-models), [AWS reference](https://open-weights-in-aws.ramiroez.people.aws.dev/)
- **Qwen3.8 hardware:** Qwen3.8 is a 2.4-trillion-parameter model that needs a GB200 NVL72 UltraServer or a multi-node setup to self-host. — [AWS reference](https://open-weights-in-aws.ramiroez.people.aws.dev/)
- **Traffic share:** Chinese open-weight models hold a large share of OpenRouter traffic in 2026. One report puts them above 30% of US OpenRouter traffic and attributes this to the price gap. — [cryptobriefing](https://cryptobriefing.com/chinese-models-openrouter-token-usage-cost-advantage/), [techtimes](https://www.techtimes.com/articles/317352/20260529/chinese-ai-models-lead-openrouter-traffic-coding-gains-come-with-china-data-risk.htm)

**Closed models**

| Model | In $/1M | Out $/1M | Cached in | Blended 3:1 | As-of | Source |
|---|---|---|---|---|---|---|
| Claude Fable 5.2 | 8.00 | 40.00 | ~0.80 | 16.00 | Nov 2026 | Assignment brief (authoritative Anthropic list prices) |
| Claude Opus 5 | 5.00 | 25.00 | ~0.50 | 10.00 | Nov 2026 | Assignment brief |
| Claude Opus 5.5 | 4.00 | 20.00 | ~0.40 | 8.00 | Nov 2026 | Assignment brief |
| Claude Sonnet 4.6 | 3.00 | 15.00 | ~0.30 | 6.00 | Nov 2026 | Assignment brief |
| Claude Sonnet 5.5 | 2.00 | 10.00 | ~0.20 | 4.00 | Nov 2026 | Assignment brief |
| Claude Haiku 4.5 | 1.00 | 5.00 | ~0.10 | 2.00 | Nov 2026 | Assignment brief |
| Claude Haiku 5.5 (≤100K-token prompt) | 0.10 | 0.50 | ~0.01 | 0.20 | Nov 2026 | Assignment brief |
| Claude Haiku 5.5 (>100K-token prompt) | 0.50 | 2.50 | ~0.05 | 1.00 | Nov 2026 | Assignment brief |
| GPT-5.5 | 5.00 | 30.00 | 0.50 | 11.25 | Apr–May 2026 (**older**) | [OpenAI GPT-5.5 docs](https://developers.openai.com/api/docs/models/gpt-5.5), [apidog](https://apidog.com/blog/gpt-5-5-pricing/) |
| GPT-5.6 Sol (≤ short context) | 2.00 | 10.00 | 0.20 | 4.00 | Nov 2026 snapshot | [OpenAI pricing](https://developers.openai.com/docs/pricing) |
| GPT-5.6 Sol (long context) | 4.00 | 15.00 | 0.40 | 6.75 | Nov 2026 snapshot | [OpenAI pricing](https://developers.openai.com/docs/pricing) |
| GPT-5.6 Luna | 0.20 | 1.20 | 0.02 | 0.45 | snapshot, low confidence | [morphllm](https://www.morphllm.com/openai-api-pricing) |
| GPT-5.4 mini | 0.75 | 4.50 | 0.075 | 1.69 | snapshot (another copy shows half) | [OpenAI pricing](https://developers.openai.com/api/docs/pricing?pp=env) |
| GPT-5.4 nano | 0.20 | 1.25 | 0.02 | 0.46 | snapshot | [OpenAI pricing](https://developers.openai.com/api/docs/pricing?pp=env) |
| GPT-6 Astra | 5.00–10.00 | 25.00–50.00 | 1.00 | 10.00–20.00 | snapshots conflict | [OpenAI pricing](https://developers.openai.com/docs/pricing) |
| Gemini 3.1 Pro Preview (≤200K tokens) | 2.00 | 12.00 | 0.20 | 4.50 | 2026 Vertex snapshot | [Vertex pricing](https://cloud.google.com/vertex-ai/generative-ai/pricing) |
| Gemini 3 Pro Preview (>200K tokens) | 4.00 | 18.00 | 0.40 | 7.50 | 2026 | [Vertex pricing](https://cloud.google.com/vertex-ai/generative-ai/pricing) |
| Gemini 3.1 Flash-Lite | 0.25 | 1.50 | n/f | 0.56 | 2026 | [Vertex pricing](https://cloud.google.com/vertex-ai/generative-ai/pricing) |
| Grok 4.7 (<200K tokens) | 2.00 | 6.00 | 0.50 | 3.00 | released 2026-09-21 | [morphllm Grok](https://www.morphllm.com/grok-api-pricing), [tech-insider](https://tech-insider.org/xai-grok-4-7-pricing-benchmark-gap-2026) |
| Grok 4.7 (>200K tokens) | 4.00 | 12.00 | 1.00 | 6.00 | 2026 | [morphllm Grok](https://www.morphllm.com/grok-api-pricing) |
| Grok 4.3 | 1.25 | 2.50 | 0.20 | 1.56 | 2026 | [pricepertoken xAI](https://pricepertoken.com/pricing-page/provider/xai) |
| Grok 4.1 Fast (may be delisted) | 0.20 | 0.50 | n/f | 0.28 | 2026 | [mem0](https://mem0.ai/blog/xai-grok-api-pricing) |

- **Anthropic discounts:** Cache reads cost about 10% of the input price, and the Batch API is 50% off. — Assignment brief
- **OpenAI promotion:** GPT-5.6 Sol has a promotional price cut, from $5.00 to $4.00 input and from $30.00 to $20.00 output, "at least through November 21, 2026". A pricing snapshot says the promotion runs until November 30, 2026. These figures do not match the $2/$10 row above, which is probably a different tier (Batch/Flex vs Standard is unresolved). — [OpenAI community](https://community.openai.com/t/20-price-reduction-for-gpt-5-6-sol-api-codex-credits-and-chatgpt-work/1391726/3), [OpenAI pricing](https://developers.openai.com/docs/pricing)
- **OpenAI Batch:** GPT-5.5 Batch costs $2.50 input and $15 output. — [apidog](https://apidog.com/blog/gpt-5-5-pricing/)
- **Gemini discounts:** The Gemini Batch API is 50% off. Gemini 3.5–4 listings show introductory pricing of $0.75/$3.75 through 2026-12-31, but the figures could not be tied to a specific model. — [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing)
- **Grok Build 0.1** (coding model) costs $1.00 input and $2.00 output. — [morphllm Grok](https://www.morphllm.com/grok-api-pricing)

### Inferences
- At the frontier tier, DeepSeek V4 Pro (~$1.0–2.7 blended across hosts) costs about 3–8x less than Opus 5.5 ($8) and 4–11x less than GPT-5.5 ($11.25). Gemini 3.1 Pro ($4.50) and Grok 4.7 ($3.00) narrow the gap considerably.
- At the low end, closed models are now price-competitive with open models. Claude Haiku 5.5 ($0.20 blended for prompts up to 100K tokens) is cheaper than every hosted open model in this table except DeepSeek V4.1 Flash off-peak and gpt-oss-120b on Groq (both ~$0.26).
- Kimi K3 is an outlier. At $5.60–$6.00 blended it costs as much as Sonnet 4.6 and more than Sonnet 5.5, so "open weights" does not always mean cheap.
- The same open model typically varies about 1.5–2x in price across hosts. For DeepSeek V4 Pro, DeepInfra is $1.63 and Together is $2.68 blended.

### Gaps
- Official pages for DeepSeek, Together, Fireworks, Groq, DeepInfra, OpenAI and Google could not be fetched. The Novita, Azure and Vertex Model Garden prices for open models were not found.
- No current prices were found for Llama 4 Maverick/Scout, Mistral/Devstral, Gemma, gpt-oss-20b or Qwen3-Coder.
- Not found: the Zhipu and Alibaba lab-API prices, and per-token Bedrock prices.
- Not found: OpenRouter's min–max price ranges per model. Only single listings were captured.
- Cached-input prices for third-party hosts were mostly not found.
- Gemini 3 Flash pricing was not found because the snippet was cut off.
- GPT-5.5 mini and nano are not confirmed to exist. The GPT-6 tier mapping is unresolved.
- Throughput was found only for gpt-oss-120b.

## Q2. Cost-per-task considerations (reasoning tokens, tokenizers, Artificial Analysis cost to run the index)

### Takeaway
List price per token understates the real gap between models. Reasoning-token volume drives cost per task, and Artificial Analysis cost-per-task data shows leading open models such as DeepSeek V4 Pro costing 20–45x less per task than proprietary peers.

### Cited Findings
- **How Artificial Analysis computes cost:** "Cost to run the Intelligence Index" is the input, cache, reasoning and answer token prices multiplied by the tokens used across the evaluations. Artificial Analysis also reports a cost per Intelligence Index task. — [Artificial Analysis](https://artificialanalysis.ai/models/prompt-options/single/medium)
- **DeepSeek V4 Pro (max):** In June 2026 it cost about $0.04 per task on the Intelligence-vs-cost-per-task chart, while leading proprietary models cost 20x–45x more. — [Artificial Analysis v4.1 article](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v4-1) (**Jun 2026, older**)
- **Earlier index versions:** On an earlier version, GLM 5 cost $547 to run the full index versus $892 for Gemini 3.1 Pro Preview. Grok 4.3 cost $395. — [scribe.disroot (AA data, Feb 2026)](https://scribe.disroot.org/post/7316853) (**older; secondary**)
- **Pareto frontier:** In April 2026, open-weight models dominated the Pareto frontier of Intelligence vs. Price. — [Artificial Analysis](https://artificialanalysis.ai/ja/articles/recent-open-weights-model-launches) (**older**)
- **GPT-5.5 cost vs predecessor:** GPT-5.5 costs 49–92% more than its predecessor, depending on input length. It "may burn fewer tokens but it always burns more cash". — [the-decoder](https://the-decoder.com/gpt-5-5-costs-49-to-92-percent-more-than-its-predecessor-depending-on-the-input-length/), [The Register](https://theregister.com/ai-and-ml/2026/05/08/gpt-55-may-burn-fewer-tokens-but-it-always-burns-more-cash/5237498)
- **Context-length surcharges:** Gemini 3 Pro, GPT-5.6 Sol and Grok 4.7 all charge roughly 1.5–2x more above about 200K tokens. Haiku 5.5 charges 5x more above 100K tokens. — sources in the Q1 table

### Inferences
- For reasoning-heavy workloads, output (thinking) tokens dominate. A 1:1 or even 1:3 input:output blend may be more realistic than 3:1, and that magnifies the output-price gap. For example, Opus 5.5 output ($20) is ~5–8x DeepSeek V4 Pro output ($2.60–3.96).
- The routing comparison should use cost per task (Artificial Analysis) rather than $/1M tokens, because token counts per task differ widely between models.

### Gaps
- No November 2026 cost-to-run-index table comparing current open and closed models was captured, because the live Artificial Analysis pages showed only chart labels.
- Not found: sourced data on tokenizer efficiency differences (tokens per word, CJK vs English) across these model families.

## Q3. Self-hosting: GPU rental, throughput, breakeven, quantization

### Takeaway
GPU rents rose through 2026. In November, the median H100 costs about $3.9/hour, H200 about $4.6/hour and B200 about $8.2–8.5/hour on demand. At full utilization a well-tuned MoE deployment costs about $0.6–0.9 per 1M output tokens. That beats only the more expensive APIs, and only at sustained high volume. For cheap open models such as gpt-oss, Qwen3.6-A3B or DeepSeek Flash, hosted APIs almost always win.

### Cited Findings
- **H100:** The November 2026 on-demand median is $3.92/GPU-hour (AIMultiple). The October median is $4.20 (Uvik). Specialist clouds typically charge $2–4 and hyperscalers about $7–12. Rents rose ~50% in six months, and 8-GPU H100 nodes list at $4.50–$6.16 per GPU-hour. — [AIMultiple GPU index](https://aimultiple.com/gpu-index), [Uvik](https://uvik.net/blog/gpu-price-index/), [tech-insider](https://tech-insider.org/what-renting-an-nvidia-h100-costs-per-hour-in-2026-and-when-renting-beats-buying/), [cryptobriefing](https://cryptobriefing.com/nvidia-h100-gpu-rental-costs-surge/), [fourweekmba](https://fourweekmba.com/ai-nvidia-says-gpu-rents-rose-8-gpu-h100s-list-at-4-50-6-16/)
- **H200:** The November median is $4.61/hour. Nebius raised its on-demand price from $4.50 to $5.40 effective 2026-10-01. Spot prices go as low as ~$1.47. Rent is up ~160% since January. — [AIMultiple](https://aimultiple.com/gpu-index), [cryptobriefing](https://cryptobriefing.com/nvidia-h200-rental-costs-rise-160-percent/)
- **B200:** The October median is $8.19/hour (Uvik). Nebius charges $8.50 on demand, and its spot price was $2.85 (7-day average $3.16) for Nov 11–18. — [Uvik](https://uvik.net/blog/gpu-price-index/), [AIMultiple](https://aimultiple.com/gpu-index)
- **MI300X:** The October median is $3.45/hour, but the November 5 capture showed no available listings. — [Uvik](https://uvik.net/blog/gpu-price-index/), [AIMultiple](https://aimultiple.com/gpu-index)
- **vLLM wide expert parallelism on H200:** A DeepSeek-class MoE sustains ~2.2k tokens/s per H200 in multi-node deployments (up from ~1.5k). — [vLLM blog](https://vllm.ai/blog/2025-12-17-large-scale-serving) (**Dec 2025, older**)
- **vLLM on GB200:** It reaches ~10.1k decode tokens per GPU-second for a DeepSeek-style MoE at 2K input / 2K output. — [vLLM blog](https://vllm.ai/blog/2026-02-03-dsr1-gb200-part1)
- **SGLang on GB300:** It claims up to 25x over H200 at a 50 tokens/s-per-user latency target. Without the latency constraint, H200 reaches similar throughput. — [LMSYS](https://www.lmsys.org/blog/2026-02-20-gb300-inferencex)
- **Llama 4 Scout (MoE, 17B active) on 4×H100:** SGLang with expert parallelism reaches 5,100 tok/s versus 4,500 for vLLM, from a single unverified newsletter. — [buttondown EVAL #007](https://buttondown.com/ultradune/archive/eval-007-the-great-moe-shift-how-mixture-of)
- **Quantized serving:** CoreWeave's NVFP4 deployment of MiniMax M3 ranks among the cheapest hosted options, which suggests FP4 quantization lowers serving cost. — [Artificial Analysis M3 providers](https://artificialanalysis.ai/models/minimax-m3/providers)

### Inferences
These calculations are my own, from the cited inputs:
- **H200 at large MoE scale:** At $4.61/hour and 2,200 tok/s, a GPU produces ~7.9M tokens/hour, which works out to **~$0.58 per 1M tokens at 100% utilization** and ~$1.16 at 50%.
- **H100 for a ~17–30B-active MoE:** At $3.92/hour and ~1,275 tok/s per GPU (the Scout figure ÷ 4), the cost is **~$0.85 per 1M tokens at 100% utilization**. That is above Groq's gpt-oss-120b output price ($0.60).
- **Breakeven for an 8×H100 node:** At $3.92/hour the node costs ~$22.9k/month (730 hours). To match a hosted API, it must serve:

| Hosted API blended price | Tokens per month to break even | Sustained throughput needed |
|---|---|---|
| $0.50/1M | ~45.8B | ~17.4k tok/s (above the ~10k tok/s node capacity estimated above, so it never breaks even) |
| $1.00/1M | ~22.9B | ~8.7k tok/s |
| $2.00/1M | ~11.4B | ~4.4k tok/s (~40–45% utilization) |
| $6.00/1M (Kimi K3-class) | ~3.8B | ~1.5k tok/s |

- These figures ignore engineering and ops staff time, idle capacity and redundancy. They also treat all tokens as decode tokens, and prefill (input) tokens are cheaper per token. That makes the real self-hosting cost per blended token somewhat lower, but the ops costs push in the other direction.
- **Conclusion:** Self-hosting pays off mainly for frontier-class open models with high per-token API prices, at sustained multi-billion-token monthly volumes, or where data control is required. It rarely pays off for cheap small MoEs.

### Gaps
- No primary 2026 benchmark was found for a ~30B-active MoE (such as Qwen3-30B-A3B-class or Qwen3.6-35B-A3B) on a single H100/H200 node with vLLM or SGLang.
- Not found: a credible published breakeven analysis. One blog's "$15k monthly savings" claim had no shown methodology and was excluded.
- Not found: quantitative quantization effects (FP8/FP4 throughput gains and quality loss).

## Q4. Data residency and compliance for Chinese-lab models

### Takeaway
Calling the lab APIs directly (DeepSeek, Moonshot, Zhipu, MiniMax, Alibaba) routes data to China-based providers. US and EU hosts such as Bedrock, Together, Fireworks and DeepInfra serve the same open weights on their own infrastructure, so the data stays under their jurisdiction. The evidence gathered here is thin.

### Cited Findings
- **Data risk:** Commentary explicitly pairs the coding gains of Chinese open-weight models on OpenRouter with "China data risk". — [techtimes](https://www.techtimes.com/articles/317352/20260529/chinese-ai-models-lead-openrouter-traffic-coding-gains-come-with-china-data-risk.htm)
- **Bedrock catalog:** Bedrock offers Chinese-lab open-weight models (MiniMax M2.1, Kimi K2.5, Qwen3 Coder Next and others) as fully managed models in AWS regions. — [AWS What's New](https://aws.amazon.com/about-aws/whats-new/2026/02/amazon-bedrock-adds-support-six-open-weights-models)

### Inferences
- **Choice of host:** For regulated workloads, a US or EU host (or self-hosting) is the usual mitigation. Doing so typically costs more than the lab's own API. For example, DeepSeek V4 Pro off-peak on DeepSeek's own API is $0.99 blended, versus $1.63–2.68 on US hosts.
- **Weights vs data flow:** Model-weight provenance and possible embedded behavior are a separate question from data flow, and choosing a host does not address it.

### Gaps
- Not found: the specific data-retention and training-use terms of the DeepSeek, Moonshot and Zhipu APIs.
- Not found: EU AI Act or GDPR guidance specific to these models.
- Not found: any government restrictions in effect as of November 2026.
