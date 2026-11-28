# Open-weight LLM landscape vs closed frontier models (as of 28 Nov 2026)

> **Method note (read first):** Page fetches (WebFetch) were blocked by this session's network settings: artificialanalysis.ai, benchleader.com, the-decoder.com and implicator.ai all failed to resolve. Every finding below comes from search-result summaries, not from reading the pages in full. Many sources are secondary aggregators or blogs, and they often disagree. Treat exact numbers as indicative, and check the primary pages (Artificial Analysis, arena.ai, the Hugging Face model cards) before publishing. Each claim is labelled **[Vendor]** (self-reported by the lab), **[Indep]** (independent evaluator such as Artificial Analysis, Epoch AI, UK AISI or LMArena), or **[Aggregator]** (a third-party blog or tracker that may be repeating either).
>
> **Naming note:** Sources name closed models such as Claude Fable 5 / 5.2, Claude Opus 5 / 5.5, "Claude Mythos 5", GPT-5.5, GPT-5.6 Sol, Gemini 3.1 Pro, Gemini 3.5 Flash and Gemini 4 Carbon/Argon. The names are used inconsistently across aggregator sites. The brief says the current Anthropic line-up is Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5. I found almost no open-vs-closed comparisons that cite Sonnet 5.5 or Haiku 5.5.

## 1. Which open-weight models lead now? (specs: total/active parameters, context, license)

### Takeaway
The open-weight frontier in late November 2026 is almost entirely Chinese, very large MoE models with 1M-token context. Kimi K3.1 Pro (Moonshot; weights released 4 Nov 2026) is the most commonly cited leader. Close behind are Kimi K3, GLM-5.3 (Z.ai), DeepSeek V4 Pro and V4.1 Flash, Qwen3.8, MiniMax M3 and Tencent Hy4. US open-weight models are a tier lower: Nemotron 3 Ultra, gpt-oss-120b, Gemma 4 and Llama 4. Licences are drifting away from MIT/Apache toward custom licences with commercial conditions.

### Cited Findings
**Leaders and rankings**
- Most sources name Kimi K3.1 Pro as the open-weight leader in late November 2026. One guide says it tops 40 open-weights models with a score of 46 on the Artificial Analysis (AA) Intelligence Index; another AA-based listing dated 5 Nov gives it 46.5 **[Aggregator citing Indep]** — [inferencehub.org](https://inferencehub.org/blog/best-open-source-ai-models); [multiai.co](https://multiai.co/blog/best-open-weight-ai-models)
- BenchLeader Index (28 Nov): Kimi K3.1 Pro (max) 61.6 > Kimi K3 60.6 > GLM-5 (thinking) 60.3. On its 22 Nov table, Kimi K3 led at 60.6 **[Aggregator]** — [benchleader.com](https://www.benchleader.com/best/open-weights-llm); [benchleader full table](https://www.benchleader.com/leaderboards/best/open-weights-top)
- BenchLM disagrees: DeepSeek V4.1 Flash 1017 (70) leads, ahead of Kimi K3.1 Pro (69.8) and Tencent Hy4 preview (68.1) **[Aggregator]** — [benchlm.ai](https://benchlm.ai/best/open-source)
- Mid-2026 snapshot (AA index v4.x): GLM-5.2 was the top open model at 51, versus Claude Opus 4.8 at 56, GPT-5.5 at 53 and Gemini 3.5 Flash at 50. DeepSeek V4 Pro (max) and MiniMax-M3 both scored 44, Kimi K2.6 scored 43, and Kimi K3 was not yet scored **[Aggregator citing Indep; dated mid-2026]** — [tech-insider.org](https://tech-insider.org/glm-5-2-tops-open-weight-ai-models-2026/)

**Per-model specs**

| Model (lab) | Release | Total / active params | Context | License | Source notes |
|---|---|---|---|---|---|
| Kimi K3.1 Pro (Moonshot) | Weights on HF 4 Nov 2026 (~1.56 TB MXFP4) | 2.8T / 104B; MoE, 896 experts, 16 routed + 2 shared; 401M MoonViT-V2 vision encoder | 1,048,576 | Not confirmed in results | [HF card](https://huggingface.co/moonshotai/Kimi-K3.1-Pro); [unsloth mirror](https://huggingface.co/unsloth/Kimi-K3.1-Pro); [morphllm](https://www.morphllm.com/kimi-k3-1); [yottalabs](https://www.yottalabs.ai/post/kimi-k3-1-pro-specs-price-open-weights-benchmarks) |
| Kimi K3 (Moonshot) | 16 Jul 2026; weights promised for 27 Jul, now released | 2.8T MoE; native vision | 1M | "Kimi K3 License" (custom) | [GitHub MoonshotAI/Kimi-K3](https://github.com/MoonshotAI/Kimi-K3); [NYU Shanghai RITS](https://rits.shanghai.nyu.edu/ai/kimi-k3-hits-third-on-artificial-analysis-open-weights-due-july-27/) |
| Kimi K2.5 / K2.6 (Moonshot) | K2.5 26–27 Jan 2026 | K2 lineage (1T / 32B for K2; not re-confirmed) | — | Modified MIT (not re-confirmed) | [kimi.com K2.5 blog](https://www.kimi.com/en/blog/kimi-k2-5); [Epoch](https://epoch.ai/models/kimi-k2-5) |
| DeepSeek V4 Pro | 2026 (tech report arXiv 2606.19348) | 1.6T / 49B | 1M | MIT | [arXiv](https://arxiv.org/pdf/2606.19348); [Wikipedia](https://en.wikipedia.org/wiki/DeepSeek_(chatbot)) |
| DeepSeek V4.1 Flash (+ "1017" checkpoint) | 10 Sep 2026; 1017 weights 17 Oct | Conflicting: 552B MoE (8B active on input / 16B on output), or 552B + 196B "Engram" memory ≈ 763B | 1M | MIT | [arXiv 2609.19969](https://arxiv.org/pdf/2609.19969); [yottalabs](https://www.yottalabs.ai/post/glm-5-3-vs-deepseek-v4-1-flash-2026); [X/kimmonismus](https://x.com/kimmonismus/status/2097962333767102665) |
| GLM-5.3 (Z.ai) | 14 Aug 2026; weights reportedly weeks after the API | 743B base | — | Custom "glm-5.3" license; GLM-5.2 and GLM-5.3 Flash are MIT | [llm-stats](https://llm-stats.com/models/compare/deepseek-v4.1-flash-vs-glm-5.3); [Medium](https://medium.com/data-science-in-your-pocket/deepseek-v4-1-flash-1017-vs-kimi-k3-vs-glm-5-3-54296d56b6ce) |
| Qwen3.8 (Alibaba) | 2.4T-A95B open 12 Aug 2026; 27B 14 Aug; Flash-Next 26 Aug | 2.4T / 95B; 27B dense; Flash-Next 125B / 6B | — | 2.4T custom; 27B Apache 2.0 | [codersera](https://codersera.com/blog/qwen-3-5-complete-guide-2026/); [datacamp](https://www.datacamp.com/blog/qwen3-8-flash-next); [Wikipedia](https://en.wikipedia.org/wiki/Qwen) |
| Qwen4-Max | 16 Nov 2026 | **Closed / hosted only**; open sizes "coming" | — | — | [betterclaw](https://www.betterclaw.io/blog/qwen-4-vs-qwen-3-8) |
| MiniMax M3 | 2026 | ~427–428B / ~23B (one outlier says 229.9B / 9.8B) | 1M; text + image + video | Conflicting: MIT vs MiniMax Community License | [morphllm](https://www.morphllm.com/minimax-m3); [llm-stats](https://llm-stats.com/models/minimax-m3); [localaimaster](https://localaimaster.com/models/minimax-m3) |
| Tencent Hy4 | Weights on HF 20 Nov 2026 | 770B / 49B; multimodal MoE | 1,048,576 | Tencent Hy License 1.0 (Apache-derived; separate deal needed above $50M revenue or 100M MAU) | [ultrathink](https://ultrathink.ai/news/tencent-hy4-open-weights-770b-49b-active); [fourweekmba](https://fourweekmba.com/ai-tencent-opens-770b-hy4-weights-with-a-50m-revenue-cap/) |
| Nemotron 3 Ultra (NVIDIA) | 2026 | 550B | — | NVIDIA open model license (not confirmed) | [DigitalOcean](https://www.digitalocean.com/community/conceptual-articles/state-of-the-union-open-source-ai) |
| gpt-oss-120b (OpenAI) | Aug 2025 (older) | 117B / 5.1B | — | Apache 2.0 | [kingy.ai](https://kingy.ai/blog/state-of-open-weight-ai-models/) |
| Gemma 4 31B (Google) | 2026 | 31B | — | Apache 2.0 | [thundercompute](https://www.thundercompute.com/blog/best-open-source-llms) |
| Llama 4 Maverick / Scout (Meta) | Apr 2025 (older) | — | — | Llama license | [kingy.ai](https://kingy.ai/blog/state-of-open-weight-ai-models/) |
| Mistral Small 4 | 2026 | — | — | — | [computingforgeeks](https://computingforgeeks.com/open-source-llm-comparison/) |

### Inferences
- The leading tier is 0.75T to 2.8T total parameters with 23B to 104B active. "Open" now mostly means downloadable but impractical to self-host without multi-node or 8xH100-class hardware. DeepSeek V4.1 Flash, at about 510 GB, fits on 8xH100 ([yottalabs](https://www.yottalabs.ai/post/glm-5-3-vs-deepseek-v4-1-flash-2026)).
- Licensing is a live risk. GLM-5.3, Kimi K3, Hy4, Qwen3.8-2.4T and possibly MiniMax M3 use custom licences. Only DeepSeek (MIT), GLM-5.3 Flash / 5.2 (MIT), Qwen3.8-27B, Gemma 4 and gpt-oss (Apache) are clean permissive choices.
- Alibaba's flagship has gone closed (Qwen4-Max), which suggests the open/closed line is shifting at Chinese labs too.

### Gaps
- No direct Hugging Face card read was possible, so licences for K3.1 Pro and MiniMax M3 are unverified.
- No 2026 Mistral (Devstral / Magistral / Large) or Llama 4.x flagship specs appeared in the results. I found no evidence of a new Meta open flagship in 2026.
- Nemotron 3 Ultra versus "3.5 Super VL" naming is inconsistent across sources.

## 2. Benchmark scores: open vs closed (SWE-bench, Terminal-Bench, GPQA, HLE, AA Index, LMArena, etc.)

### Takeaway
On vendor-reported coding and agentic benchmarks, the best open models (Kimi K3.1 Pro, DeepSeek V4 Pro) are within about 1–2 points of the closed frontier, and sometimes ahead. On independent, held-out evaluations the gap is much larger. On AA Intelligence Index v5 (late Oct 2026), Claude Opus 5.5 leads at 58 and the best open model, Kimi K3.1 Pro, scores 46: a gap of 12 points. On LMArena text, the best open model is about 39 Elo behind; on WebDev Arena it is about 141 Elo behind.

### Cited Findings
**Composite indices (independent)**
- AA Intelligence Index **v5** (released late Oct 2026; 60% of weight on private or held-out test sets): Claude Opus 5.5 (max) leads at 58. Kimi K3.1 Pro scores 46, a gap of 12 points. Counting only models whose weights had shipped at the time, DeepSeek V4.1 Flash 1017 and GLM-5.3 tied at 32, a gap of 26 points **[Aggregator citing Indep]** — [aidaily.si](https://aidaily.si/stories/artificial-analysis-index-v5-widens-the-open-weights-gap-to-12-points.html); [trendingtopics.eu](https://www.trendingtopics.eu/artificial-analysis-index-v5-open-weight-models/); [lilithai.dev](https://lilithai.dev/radar/artificial-analysis-finally-moves-to-closed-benchmarks-goodbye-gdpval-aa?lang=en)
- Conflicting AA figures for K3.1 Pro: one source gives 55, 2.5 points behind Opus 5.5; others give 46 against Opus 5.5's 58 or 59. The likely cause is v4.x versus v5, but this is unconfirmed **[Aggregator]** — [eesel.ai](https://www.eesel.ai/blog/kimi-k3-1-pro); [lindy.ai](https://www.lindy.ai/blog/kimi-k3-1-pro); [deepinfra](https://deepinfra.com/blog/kimi-k3-1-pro-model-overview)
- Earlier AA snapshots: in **April 2026** the best open models scored 54 against GPT-5.5's 60, a gap of 6 points, down from about 13 a year earlier. Under v4.3 the gap was about 3 points **[Aggregator citing Indep]** — [ecorpit.com](https://ecorpit.com/open-model-production-gap-tooling-decision-2026/); [lilithai.dev](https://lilithai.dev/radar/artificial-analysis-finally-moves-to-closed-benchmarks-goodbye-gdpval-aa?lang=en)
- Kimi K3 placed third overall on AA at launch (July 2026) **[Aggregator citing Indep]** — [NYU Shanghai RITS](https://rits.shanghai.nyu.edu/ai/kimi-k3-hits-third-on-artificial-analysis-open-weights-due-july-27/). Kimi K2.6 ranked #4 overall and #1 open on AA at its launch **[Aggregator citing Indep]** — [kili-technology](https://kili-technology.com/blog/data-story-kimi-k2-6)
- Commentators note that the jump from a 3-point to a 12-point gap partly reflects new, harder science and terminal tests in v5. The two figures are "two different rulers" — [lilithai.dev](https://lilithai.dev/radar/artificial-analysis-finally-moves-to-closed-benchmarks-goodbye-gdpval-aa?lang=en)

**LMArena / Arena (independent, human preference)**
- Best open model on Text Arena: Kimi K3, at #19 or #22 depending on source, Elo 1488. GLM-5.3 and DeepSeek V4 Pro are close behind. The open leader is about 39 Elo behind the top closed model on text and about 141 Elo behind on WebDev **[Aggregator citing Indep]** — [geotoolbox.ai](https://geotoolbox.ai/blog/best-ai-model); [freakyjolly](https://freakyjolly.com/best-ai-model-leaderboard-november-2026/)
- Closed leaders (Nov 2026; inconsistent across aggregators): Gemini 4 Carbon/Argon at 1524–1526 (preliminary); a Swfte page lists "Claude Mythos 5" 1531, Claude Fable 5 1525, Claude Opus 5 1522, GPT-5.6 Sol 1514, GPT-5.5 1506, and Gemini 3.1 Pro and Claude Opus 4.7 at 1505. WebDev #1 is Claude Opus 5.5 at 1814 (9 Nov). On the coding board, Fable 5.2 is at 1821.7 and Opus 5.5 at 1820.4 **[Aggregator]** — [af.net tracker](https://af.net/realtime/llm-leaderboard-tracker/); [swfte.com](https://www.swfte.com/lmarena); [swfte leaderboard](https://www.swfte.com/ai/lm/leaderboard)
- Implied mapping: Kimi K3 at 1488 sits below Gemini 3.1 Pro and Opus 4.7 (about 1505), so it is roughly at the level of early-to-mid-2026 closed models on chat preference (my inference from the figures above).

**Coding / agentic coding**
- DeepSeek V4: Pro-Max scores 80.6% on SWE-bench Verified and 55.4% on SWE-bench Pro; Pro-High 79.4 / 54.4; Flash-Max 79.0 / 52.6; Flash-High 78.6 / 52.3. In the report's table the closest closed comparators score 80.8 and 80.2 **[Vendor; "needs reproduction"]** — [DeepSeek V4 tech report](https://arxiv.org/pdf/2606.19348); [1011-a reproduction tracker](https://1011-a.github.io/reports/deepseek-v4/benchmarks/)
- A Fireworks blog reports a "V4 Pro 0813" at 95.2% on SWE-bench Verified compared with Kimi K3 and Fable 5. This conflicts with the official figures, so treat it with caution — [fireworks.ai](https://fireworks.ai/blog/deepseek-v4-pro-vs-fable-5-benchmarks)
- Kimi K3.1 Pro against Opus 5.5, from Moonshot's own table: Terminal-Bench 4.0 65.7 vs 66.4; SWE Marathon v1.1 51.7 vs 46.3; OfficeQA Pro v2 64.4 vs 62.2; Terminal-Bench Science 0.1 38.1 vs 63.3 **[Vendor]** — [morphllm](https://www.morphllm.com/kimi-k3-1); [eesel.ai](https://www.eesel.ai/blog/kimi-k3-1-pro)
- Kimi K3: Terminal-Bench 2.1 88.3 (Kimi Code harness), OSWorld-Verified 84.8, ProgramBench 77.8. It is "close to Claude Fable 5 and GPT-5.6 Sol", winning 2 of 6 programming benchmarks and finishing second or third on the rest **[Vendor]**. Independent tests put it ahead of every other open model and behind only the top few proprietary models **[Indep, via press]** — [decrypt](https://decrypt.co/373716?amp=1); [neowin](https://www.neowin.net/news/kimi-k3-shows-open-ai-models-have-finally-caught-up-with-proprietary-us-based-rivals/); [kimi.com K3 blog](https://www.kimi.com/th/blog/kimi-k3)
- Harness-based coding table (Aug 2026, one blogger): Claude Fable 5 96, Claude Opus 5 95, Kimi K3 95 (native CLI), GLM 5.3 94, Qwen 3.8 Max 92, MiniMax M3 91 **[Independent individual tester]** — [akitaonrails](https://akitaonrails.com/en/2026/08/15/llm-benchmarks-qwen-3-8-glm-5-3-gemini-3-7/)
- DeepSeek V4.1 Flash: Codeforces 3471 (V4-Flash 3289, V4-Pro 3348); Deep-SWE v1.1 74.2% **[Vendor]** — [arXiv 2609.19969](https://arxiv.org/pdf/2609.19969)
- Qwen3.8: 27B scores 61.7 on SWE-bench Pro and 90.3 on LiveCodeBench v6; Flash-Next scores 62.5 on SWE-bench Pro; Max scores 67.7 on SWE-bench Pro **[Vendor]**. Qwen3-Coder-Next (Feb 2026) scores 44.3 on SWE-bench Pro, and Qwen3-Coder-480B 69.6% on SWE-bench Verified (2025) — [secondtalent](https://www.secondtalent.com/resources/qwen-ai-for-coding-reviews-usage-and-performance/); [datacamp](https://www.datacamp.com/blog/qwen3-8-flash-next); [respan](https://www.respan.ai/articles/qwen-3.8-models-comparison); [buildfastwithai](https://www.buildfastwithai.com/blogs/qwen3-8-preview-2-4t-params-open-weights-release)
- MiniMax M3: SWE-bench Pro 59.0%, Terminal-Bench 2.1 66.0%, MCP Atlas 74.2% **[Vendor]**. BenchLM ranks it #69 of 226 with a score of 54.96 **[Aggregator]** — [morphllm](https://www.morphllm.com/minimax-m3); [benchlm](https://benchlm.ai/models/minimax-m3)
- Earlier generation (Feb–Apr 2026): GLM-5 scored 77.8% on SWE-bench Verified against Claude Opus 4.5's 80.9, and AA 50. Qwen 3.5 (397B-A17B) scored 76.4% on SWE-bench Verified and 83.6 on LiveCodeBench. MiniMax M2.7 scored 73.8 against Opus 4.6's 78.2 (thinking) — [wavespeed](https://wavespeed.ai/blog/posts/glm-5-1-vs-claude-gpt-gemini-deepseek-llm-comparison); [cometapi](https://www.cometapi.com/qwen-3-5-vs-minimax-m2-5-vs-glm-5-which-is-better-in-2026/); [alanzoppa Apr 2026](https://alanzoppa.github.io/ai-coding-benchmarks/)

**Reasoning / knowledge**
- Kimi K2.5 (Jan 2026): HLE with tools 50.2%, BrowseComp 74.9% **[Vendor]** — [kimi.com](https://www.kimi.com/en/blog/kimi-k2-5)
- US open models (mid-2026 tables): Nemotron 3 Ultra scores 86.8 on MMLU-Pro, 87.0 on GPQA Diamond and 89.0 on LiveCodeBench; Nemotron 3.5 Super VL scores 89.5 on GPQA. Gemma 4 31B scores 84.3 on GPQA and 85.2 on MMLU-Pro. gpt-oss-120b scores 62.4% on SWE-bench Verified (high effort) and 80.1–80.9 on GPQA. Llama 4 Maverick scores 80.5 on MMLU-Pro and 69.8 on GPQA; Scout 74.3 / 57.2. Mistral Small 4 scores 71.2 on GPQA **[Aggregator / mostly vendor]** — [DigitalOcean](https://www.digitalocean.com/community/conceptual-articles/state-of-the-union-open-source-ai); [kingy.ai](https://kingy.ai/blog/state-of-open-weight-ai-models/); [thundercompute](https://www.thundercompute.com/blog/best-open-source-llms)
- Tencent Hy4 Base scores 91.6 on MMLU against DeepSeek-V4-Pro-Base's 91.1, and 74.0 on MBPP-plus against 79.1 **[Vendor]** — [trendblog](https://trendblog.net/tencent-publishes-hy4-a-770b-open-weight-model-with-a-1m-token-context-under-a-custom-licence/)

**Tool use**
- MiniMax M3 scores 74.2% on MCP Atlas **[Vendor]** — [morphllm](https://www.morphllm.com/minimax-m3). GLM-5 is described as "highly resistant to tool-use hallucinations" — [arXiv GLM-5](https://arxiv.org/html/2602.15763v1) / summary.

### Inferences
- Vendor tables cluster open models within 1–2 points of closed ones on SWE-bench and Terminal-Bench. The independent AA v5 index (held-out tests) shows a 12-point gap, and arena preference shows 39 to 141 Elo. The gap is real but hidden by saturated public benchmarks.
- SWE-bench Verified is saturated (about 80% for everyone) and no longer separates models. SWE-bench Pro, Terminal-Bench 4.0, held-out science tasks and WebDev Arena are where closed models pull ahead.

### Gaps
- I found no current independent SWE-bench Verified or Pro leaderboard snapshot, Aider polyglot table or Terminal-Bench official board for November 2026.
- I found no tau-bench or BFCL numbers for any current open model. Tool-use comparisons are therefore weak.
- I found no AIME, MMLU-Pro or GPQA numbers for K3.1 Pro, GLM-5.3 or DeepSeek V4.1 compared with Opus 5.5, GPT-5.6 or Gemini 4.
- I found no long-context benchmarks (RULER, MRCR, LongBench, Fiction.LiveBench) or multilingual benchmarks (MMMLU, MGSM) for the current open models.

## 3. Mapping: which open model ≈ which closed model, by task, and where open models fall short

### Takeaway
Rough equivalences, from my synthesis of the findings above. Most mappings rest on vendor or aggregator figures and carry medium-to-low confidence.

### Cited Findings
- Kimi K3 is "near GPT-5.6 Sol and Fable 5" on Moonshot's own benchmarks — [decrypt](https://decrypt.co/373716?amp=1); [neowin](https://www.neowin.net/news/kimi-k3-shows-open-ai-models-have-finally-caught-up-with-proprietary-us-based-rivals/)
- Kimi K3.1 Pro is about level with Opus 5.5 on Terminal-Bench 4.0 and ahead on SWE Marathon, but far behind on Terminal-Bench Science **[Vendor]** — [eesel.ai](https://www.eesel.ai/blog/kimi-k3-1-pro)
- The UK AI Security Institute found that GLM-5.2 and DeepSeek V4-Pro perform like closed models released **4–7 months earlier** **[Indep]** — [traictory.com](https://traictory.com/news/2026-10-16-open-weight-gap-seven-months); [alphasignal](https://alphasignal.ai/news/epoch-finds-open-weight-ai-models-trail-closed-frontier-by-four-months)
- Mid-2026 AA: GLM-5.2 (51) sat between Gemini 3.5 Flash (50) and GPT-5.5 (53), with Opus 4.8 at 56 **[Indep via aggregator]** — [tech-insider.org](https://tech-insider.org/glm-5-2-tops-open-weight-ai-models-2026/)
- In the August 2026 harness test, GLM 5.3 (94) sat just below Claude Opus 5 (95), and Qwen 3.8 Max (92) and MiniMax M3 (91) one tier lower — [akitaonrails](https://akitaonrails.com/en/2026/08/15/llm-benchmarks-qwen-3-8-glm-5-3-gemini-3-7/)
- Weaknesses:
  - Moonshot's own card lists a Kimi Hallu Bench (lower is better) score of 5.4 for K3.1 Pro against 14.8 for GLM-5.3, and a long-horizon coding score of 61.2 against 45.5 **[Vendor, internal]** — [HF card](https://huggingface.co/moonshotai/Kimi-K3.1-Pro)
  - On AA-Omniscience, K2.6's hallucination rate was 39%, down from 65% for K2.5 **[Indep]** — [kili-technology](https://kili-technology.com/blog/data-story-kimi-k2-6)
  - GLM-5's main limitation is factual accuracy, with an AA-Omniscience Index of -32 — search summary of [GLM-5 analysis](https://arxiv.org/html/2602.15763v1)
  - Long-horizon agent studies warn that short benchmarks can inflate pass@1 by up to 15% — [arXiv 2603.29231](https://arxiv.org/pdf/2603.29231)
- Speed / serving: AA reportedly measured GLM-5.3 at 58.8 tokens/s on Z.ai's API against 227 tokens/s for DeepSeek V4.1 Flash — [yottalabs](https://www.yottalabs.ai/post/glm-5-3-vs-deepseek-v4-1-flash-2026)

### Inferences
**Mapping table** (open ≈ closed; confidence H/M/L; "V" = based mainly on vendor numbers)

| Task | Open model | ≈ Closed model | Confidence / basis |
|---|---|---|---|
| Agentic coding (terminal / SWE) | Kimi K3.1 Pro | ≈ Claude Opus 5.5 on Terminal-Bench 4.0 and SWE Marathon; clearly below Opus 5.5 / Fable 5.2 on held-out science-terminal work | M (V) |
| Agentic coding | Kimi K3 | ≈ Claude Opus 5 / just below Fable 5 and GPT-5.6 Sol | M (V + 1 indep tester) |
| Coding (SWE-bench Verified) | DeepSeek V4 Pro (80.6) | ≈ Claude Opus 4.5 (80.9) and contemporaries at about 80 | M (V; saturated benchmark) |
| Coding | GLM-5.3 | ≈ Claude Opus 5 minus a little (94 vs 95, one tester) | L |
| Coding | Qwen3.8 Max / 2.4T, MiniMax M3 | ≈ Claude Opus 4.6–4.8 / GPT-5.5 tier (SWE-bench Pro about 59–68) | L |
| Competitive programming | DeepSeek V4.1 Flash (Codeforces 3471) | Top-tier closed reasoning models (no direct closed Codeforces comparison found) | L (V) |
| Overall intelligence (AA v5) | Kimi K3.1 Pro (46) | About 12 points below Opus 5.5 (58). Closest to closed models roughly 4–7 months older, such as the GPT-5.5 / Opus 4.8 / Gemini 3.5 Flash tier | M (Indep) |
| Overall (AA v5, older downloadable set) | DeepSeek V4.1 Flash / GLM-5.3 (32) | Well behind; roughly mid-2025-to-early-2026 closed models under the new ruler | M (Indep) |
| General chat (Arena text) | Kimi K3 (1488) | Below Gemini 3.1 Pro / Opus 4.7 (about 1505); about 39 Elo behind the top closed model | M (Indep) |
| Web / front-end dev (WebDev Arena) | Best open | About 141 Elo behind Opus 5.5 (1814); large gap | M (Indep) |
| Knowledge / science QA (GPQA) | Nemotron 3 Ultra / 3.5 (87–89.5), Gemma 4 31B (84.3) | Roughly GPT-5 / Gemini 2.5–3 Pro era GPQA scores (no direct current closed numbers found) | L |
| Small / local model | gpt-oss-120b, Gemma 4 31B | About the Claude Haiku / GPT-5-mini tier (inference; no direct comparison found) | L |
| Tool use / MCP | MiniMax M3 (MCP Atlas 74.2), Kimi K3.1 Pro | Unknown; no tau-bench or BFCL comparison found | L |
| Long context (1M) | K3.1 Pro, V4 Pro / V4.1 Flash, MiniMax M3, Hy4 all advertise 1M | No independent long-context recall comparison found | L |
| Multilingual | Qwen / GLM / Kimi (Chinese strong) | No data found | — |

- Where open models fall short, with consistent signals: (1) held-out or novel tasks such as AA v5 private tests and Terminal-Bench Science; (2) web-dev and UI quality (WebDev Arena gap of 141 Elo); (3) factual accuracy and hallucination (GLM-5 AA-Omniscience -32; Kimi needed a major fix between K2.5 and K2.6); (4) serving speed on first-party APIs for some models (GLM-5.3 at about 59 tok/s).
- Where open models are at parity: saturated public coding benchmarks (SWE-bench Verified) and some vendor-chosen long-horizon agent benchmarks.

### Gaps
- I found no independent head-to-head of any open model against Sonnet 5.5 or Haiku 5.5. The Sonnet and Haiku mapping rests on inference only.
- I found no independent long-horizon agentic evaluation (METR-style time horizon) of K3 or K3.1, GLM-5.3 or DeepSeek V4.x.
- I found no instruction-following benchmarks (IFEval, IFBench) for current open models.

## 4. Typical lag between open and closed frontier, and caveats

### Takeaway
Independent estimates put the lag at about **4 months** (Epoch ECI since Jan 2026) and about **4–7 months** (UK AISI, for GLM-5.2 and DeepSeek V4-Pro). Cyber capabilities lag 6–7 months, and a Chinese-open versus US-closed analysis averages about 7 months. The AA v5 methodology change widened the measured score gap (from 3 to 12 points), which shows that "lag" depends on the ruler used.

### Cited Findings
- Epoch AI (May 2026 Data Insight): the best open-weight models have trailed closed models by about **4 months**, or about 8 ECI points, since January 2026. That is up slightly from a low of about 3 months in October 2025 **[Indep]** — [alphasignal](https://alphasignal.ai/news/epoch-finds-open-weight-ai-models-trail-closed-frontier-by-four-months); [Epoch open models topic](https://epoch.ai/topics/open-models); [Epoch Brief 1 Jun 2026](https://epochai.substack.com/p/the-epoch-brief-june-1-2026)
- Epoch cyber index: about **6–7 months**, with GLM-5.3 the top open model. The derivation is not fully published **[Indep]** — [secondsource.io](https://secondsource.io/en/research/2026-10-17-1/)
- UK AISI: GLM-5.2 and DeepSeek V4-Pro are about **4–7 months** behind, narrower than the 6–10 months measured through most of 2025 **[Indep]** — [traictory.com](https://traictory.com/news/2026-10-16-open-weight-gap-seven-months)
- Measurements range from about 4 to about 14 months depending on the ruler — [traictory.com (headline: "7 months, 4 months, or 14")](https://traictory.com/news/2026-10-16-open-weight-gap-seven-months)
- AA index gap history: about 13 points (early 2025), 6 points (April 2026, best open 54 vs GPT-5.5 60), about 3 points (v4.3), then 12 points under v5 (late Oct 2026; 26 points for weights shipped before K3.1 Pro) — [ecorpit](https://ecorpit.com/open-model-production-gap-tooling-decision-2026/); [aidaily.si](https://aidaily.si/stories/artificial-analysis-index-v5-widens-the-open-weights-gap-to-12-points.html); [trendingtopics.eu](https://www.trendingtopics.eu/artificial-analysis-index-v5-open-weight-models/)
- Caveats on contamination and vendor numbers:
  - AA v5 moved 60% of its weight onto private or held-out evaluations, and the measured open gap quadrupled. This is consistent with open models (and possibly others) being tuned to public benchmarks, though the source says it is partly a test-selection effect — [lilithai.dev](https://lilithai.dev/radar/artificial-analysis-finally-moves-to-closed-benchmarks-goodbye-gdpval-aa?lang=en); [trendingtopics.eu ("penalizes open-weight models")](https://www.trendingtopics.eu/artificial-analysis-index-v5-open-weight-models/)
  - DeepSeek V4 SWE-bench figures are flagged "official, needs reproduction" — [1011-a](https://1011-a.github.io/reports/deepseek-v4/benchmarks/)
  - Kimi K3 Terminal-Bench results use Moonshot's own "Kimi Code" harness — [decrypt](https://decrypt.co/373716?amp=1)
  - Moonshot's hallucination and long-horizon numbers come from internal benchmarks — [HF card](https://huggingface.co/moonshotai/Kimi-K3.1-Pro)
  - Leaderboard aggregators conflict on rankings and Elo values. LMArena itself has been renamed arena.ai — [af.net](https://af.net/realtime/llm-leaderboard-tracker/); [tokenando (stale: Opus 4.6 at 1497 as of 23 Nov)](https://tokenando.ai/benchmarks/lmarena)
  - Weights often ship weeks after the API (K3: 16 to 27 Jul; K3.1 Pro: weights 4 Nov; GLM-5.3: "weeks after"), so "open" benchmark rankings can include models not yet downloadable — [NYU Shanghai RITS](https://rits.shanghai.nyu.edu/ai/kimi-k3-hits-third-on-artificial-analysis-open-weights-due-july-27/); [Medium](https://medium.com/data-science-in-your-pocket/deepseek-v4-1-flash-1017-vs-kimi-k3-vs-glm-5-3-54296d56b6ce)
- Pricing, in passing: Kimi K3 is $3 / $15 per million tokens (one report); K3.1 Pro is $2 / $10; GLM-5.3 is $1.40 / $4.40; DeepSeek V4 Pro is $0.66 / $1.98 off-peak — [decrypt](https://decrypt.co/373716?amp=1); [cellcog](https://cellcog.ai/blog/kimi-k3-1-release-date/); [yottalabs](https://www.yottalabs.ai/post/glm-5-3-vs-deepseek-v4-1-flash-2026)

### Inferences
- A defensible one-line summary: the best open-weight model (Kimi K3.1 Pro) is roughly where closed models were about 4–7 months ago overall. That is about the Claude Opus 4.8 / GPT-5.5 era on held-out reasoning. It is near-parity with Opus 5 / Opus 5.5 on public agentic-coding benchmarks as reported by vendors.
- A routing decision should weight independent held-out results (AA v5, Arena, AISI) over vendor coding tables. The latter overstate parity.

### Gaps
- I found no Epoch lag estimate newer than May 2026 for the overall ECI.
- Not checked against the primary pages: AA, Epoch, arena.ai and lab blogs could not be fetched in this session. Allow artificialanalysis.ai, arena.ai, epoch.ai and huggingface.co in the network settings to verify.
