# 2026–2027 report expansion

Compiled 28 December 2026. This adds 15 PDFs to the 11 already in `research/reports/`. All 15 are dated 2026. None are dated 2027.

Page numbers are PDF page numbers, not printed page numbers. Each PDF starts with `%PDF-`. Dates come from the document, the publisher page, arXiv submission history, or PDF metadata, as noted. "Published" for an arXiv paper means first submitted. Most arXiv papers here are preprints.

## Read this first

- **There is no DORA 2026 annual report.** DORA said on 3 Sep 2026 that it "will not run an annual survey this year and will not publish a 2026 State of AI-assisted Software Development report" ([DORA post](https://www.linkedin.com/posts/doradotdev_gbgb-activity-7501291221559214080-9CEy)). Do not cite the 2025 report as 2026.
- **Some 2026 reports use older data or tools.** The Copilot hiring paper studies the original Copilot rollout, not 2026 agents. Its date passes the rule, but its evidence is older.
- **Vendor sources need care.** Anthropic, OpenAI, Microsoft, BCG, JetBrains, Stack Overflow and Cobalt AI all have a commercial interest in the topic.

## Downloaded PDFs

| # | Title | Publisher | Date | Local file |
|---|---|---|---|---|
| 1 | State of AI Report 2026 | Air Street Capital | 8 Oct 2026 | `state-of-ai-report-2026.pdf` |
| 2 | 2026 Agentic Coding Trends Report | Anthropic | Jan 2026 (PDF metadata) | `anthropic-agentic-coding-trends-2026.pdf` |
| 3 | Anthropic Economic Index report: Undercurrents | Anthropic | 15 Dec 2026 | `anthropic-economic-index-december-2026.pdf` |
| 4 | The Shift to Agentic AI: Evidence from Codex | OpenAI and academic co-authors | 25 Jun 2026 | `openai-shift-to-agentic-ai-codex-2026.pdf` |
| 5 | 2026 Work Trend Index Annual Report | Microsoft | May 2026 | `microsoft-work-trend-index-2026.pdf` |
| 6 | AI at Work: Strategy Matters More Than Tools | BCG | Jun 2026 | `bcg-ai-at-work-2026.pdf` |
| 7 | AI and Coder Employment: Compiling the Evidence | Federal Reserve Board, FEDS 2026-018 | 20 Mar 2026 | `fed-ai-coder-employment-2026.pdf` |
| 8 | AI-Assisted Programming and Labor Demand | MIT and Microsoft Research, arXiv | 23 Nov 2026 | `ai-programming-labor-demand-2026.pdf` |
| 9 | Adoption and Impact of Command-Line AI Coding Agents | Microsoft, arXiv | 1 Jul 2026 | `microsoft-cli-coding-agents-2026.pdf` |
| 10 | How AI Impacts Skill Formation | Shen and Tamkin, arXiv | 28 Jan 2026; v3 23 Nov 2026 | `ai-skill-formation-2026.pdf` |
| 11 | DeepSWE: Measuring Frontier Coding Agents on Original, Long-Horizon Engineering Tasks | Datacurve, arXiv | 8 Jul 2026 | `deepswe-long-horizon-2026.pdf` |
| 12 | Where Do AI Coding Agents Fail? An Empirical Study of Failed Agentic Pull Requests in GitHub | MSR 2026, arXiv | 21 Jan 2026 | `failed-agentic-pull-requests-2026.pdf` |
| 13 | Broken by Default: A Formal Verification Study of Security Vulnerabilities in AI-Generated Code | Cobalt AI, arXiv | 7 Apr 2026; v2 8 Apr 2026 | `broken-by-default-ai-code-security-2026.pdf` |
| 14 | KernelBench-Verified: Do LLM-Generated Kernels Actually Beat PyTorch? | Meta and Stanford, arXiv | 26 Jun 2026 | `kernelbench-verified-2026.pdf` |
| 15 | Benchmarking Coding Agents for System-Level Performance Optimization | University of Macau, arXiv | 21 Oct 2026 | `system-performance-coding-agents-2026.pdf` |

## Industry reports

### 1. State of AI Report 2026

Source: [PDF](https://www.stateof.ai/State-of-AI-Report-2026.pdf). [Local file](../reports/state-of-ai-report-2026.pdf). Printed slide numbers are one lower than PDF pages.

- p. 8: One controlled test paired three models with three harnesses on 100 SWE-bench Verified tasks. GLM-5.1 rose from **52.5% to 65.5%** between the minimal and full harnesses.
- p. 44: METR's 50% time horizon rose from **4.9 hours** (Opus 4.5) to **17.4 hours** (early Mythos Preview). The latter has a 95% interval of 8.5–55.1 hours. METR warns that results above 16 hours are unreliable.
- **Curriculum:** Teach the harness as part of the system. Teach students to report uncertainty with benchmark scores.

### 2. Anthropic 2026 Agentic Coding Trends Report

Source: [PDF](https://resources.anthropic.com/hubfs/2026%20Agentic%20Coding%20Trends%20Report.pdf). [Local file](../reports/anthropic-agentic-coding-trends-2026.pdf).

- p. 3: Developers use AI in roughly **60%** of their work, but say they can "fully delegate" only **0–20%** of tasks.
- p. 13: About **27%** of AI-assisted work is work that would not otherwise have been done.
- **Limit:** These come from Anthropic's internal research. Much of the report is prediction and customer stories.
- **Curriculum:** Teach task decomposition, review and validation.

### 3. Anthropic Economic Index: Undercurrents

Source: [report page](https://www.anthropic.com/research/economic-index-december-2026-report), [PDF](https://assets.claude.com/8fd2c6a27826969f646f77ade2bb3626822efa61.pdf). [Local file](../reports/anthropic-economic-index-december-2026.pdf).

- p. 1: AI has **not visibly affected unemployment or wages** when more and less exposed US jobs are compared.
- p. 1: Junior employment has fallen disproportionately in AI-exposed occupations. The report calls its granular evidence "suggestive".
- p. 1: Enrollment in computing majors at four-year US colleges has fallen **almost 20%** since 2024.
- p. 1: Annual labor productivity growth sped up by **6 percentage points more** in the most exposed quarter of industries. The report says AI is likely not the only cause.
- **Curriculum:** Do not claim that AI has caused mass unemployment. Entry-level risk is the better-supported concern.

### 4. OpenAI: The Shift to Agentic AI

Source: [PDF](https://cdn.openai.com/pdf/5d1e1489-21c0-43e4-9d42-f87efdbf0082/the-shift-to-agentic-ai-evidence-from-codex.pdf). [Local file](../reports/openai-shift-to-agentic-ai-codex-2026.pdf). The date is from the PDF metadata and matches the [launch post](https://openai.com/index/how-agents-are-transforming-work/).

- p. 1: Active Codex users grew **more than fivefold** in the first half of 2026.
- p. 1: **More than 10%** of users manage three or more concurrent agents at some point each week. **26.6%** use skills.
- p. 1: The share of individual users with at least one request estimated at more than eight human hours grew **nearly tenfold** since the start of the year.
- **Limit:** This measures usage and estimated task size. It does not measure output quality.
- **Curriculum:** Add parallel agent work, isolation, and reusable written instructions.

### 5. Microsoft 2026 Work Trend Index

Source: [report page](https://news.microsoft.com/annual-work-trend-index-2026/), [PDF](https://assets-c4akfrf5b4d3f4b7.z01.azurefd.net/assets/2026/09/2026_Work_Trend_Index_Annual_Report_090326_6a99e3f096b6e.pdf). [Local file](../reports/microsoft-work-trend-index-2026.pdf). The cover says May 2026. The URL suggests a September re-upload.

- p. 8: AI users named quality control of AI output (**50%**) and critical thinking (**46%**) as the human skills that matter more. **86%** treat AI output as a starting point.
- pp. 16–17: Organizational factors account for **67%** of self-reported AI impact, compared with **32%** for individual factors.
- p. 23: The survey covers **20,000** knowledge workers who already use AI, in 10 markets. It is not a developer survey or a sample of all workers.
- **Curriculum:** Grade students on how they check output, not only on the output.

### 6. BCG AI at Work 2026

Source: [BCG article](https://www.bcg.com/publications/2026/ai-at-work-why-strategy-matters-more-than-tools). The PDF came from a [third-party copy](https://sitic.org/wordpress/wp-content/uploads/BCG-AI-AT-WORK-Strategy-Matters-More-Than-Tools.pdf) of BCG's slides, because I found no direct PDF link on BCG's page. [Local file](../reports/bcg-ai-at-work-2026.pdf).

- p. 11: **88%** believe they need major upskilling in the next five years. Only **36%** feel properly trained (n=11,749).
- p. 17: **67%** say AI took over simpler tasks and left complex, high-stakes work. **52%** say they spend more time reviewing and correcting AI output.
- **Limit:** This covers many job types, not only software.
- **Curriculum:** Put debugging and review early. The simple tasks that once taught beginners are being automated.

## Labor and productivity research

### 7. Federal Reserve: AI and Coder Employment

Source: [PDF](https://www.federalreserve.gov/econres/feds/files/2026018pap.pdf). [Local file](../reports/fed-ai-coder-employment-2026.pdf).

- p. 2: With industry-level controls, annual coder employment growth is about **3 percent lower** than before ChatGPT (the paper's wording).
- p. 1: Coder employment **still grew** in recent years, but much more slowly than before 2022.
- **Limit:** The timing matches ChatGPT's launch, but that alone does not prove AI is the cause. The views are the authors', not the Board's.
- **Curriculum:** Say "slower growth", not "collapse".

### 8. AI-Assisted Programming and Labor Demand

Source: [arXiv:2611.31083](https://arxiv.org/abs/2611.31083). [Local file](../reports/ai-programming-labor-demand-2026.pdf).

- p. 1: After one year, Copilot adoption cut quarterly technical hiring by **29%** among review-induced adopters. It had no effect on separations or overall technical headcount.
- p. 4: Among these firms, quarterly hiring of junior software engineers fell by **roughly 40%**. The share of junior technical hires entering code-intensive roles fell from **72% to 52%**.
- **Limit:** The estimates apply to firms whose adoption was triggered by contract review timing. They cover Copilot, not newer agents.
- **Curriculum:** Pair coding with design, systems and domain skills. This is the strongest labor source in this batch for that advice.

### 9. Microsoft command-line agent rollout

Source: [arXiv:2607.01418](https://arxiv.org/abs/2607.01418). [Local file](../reports/microsoft-cli-coding-agents-2026.pdf).

- p. 13: Adopters merged an estimated **24.0% more pull requests** per engineer per day (95% CI 14.5% to 33.7%).
- p. 1: The lift lasted across the four-month window. The authors warn that a merged pull request is not the same as the value it delivers.
- **Limit:** This is an observational study at one company, which also sells one of the tools.
- **Curriculum:** Teach command-line agents, and teach why throughput is not value.

### 10. How AI Impacts Skill Formation

Source: [arXiv:2601.20245](https://arxiv.org/abs/2601.20245). [Local file](../reports/ai-skill-formation-2026.pdf) (v3).

- p. 2: Using AI to learn a new Python library cut the evaluation score by **15.4%** (Cohen's d = 0.738, p = 0.010). The main study had 52 participants (p. 7).
- p. 2: Average quiz scores varied by how people used AI: **86%** for "generation-then-comprehension" and **24%** for "iterative AI debugging". These are small subgroups, so treat them as descriptive.
- p. 1: AI gave no significant efficiency gain on average.
- **Conflict:** The State of AI Report (p. 105) gives this study's scores as 50% with AI and 67% without. Cite v3 of the paper directly.
- **Curriculum:** Have learners try first, then ask AI to explain. This is the most direct evidence here for how to study.

## Agents, security and systems

### 11. DeepSWE

Source: [arXiv:2607.07946](https://arxiv.org/abs/2607.07946). [Local file](../reports/deepswe-long-horizon-2026.pdf).

- p. 1: The benchmark has **113** original tasks across **91** repositories and five languages. An LLM judge disagreed with its verifier **1.4%** of the time, compared with **32.4%** for SWE-Bench Pro's tests.
- p. 2, figure 1: The best listed model solved **70.0%** of tasks on a single attempt. The lowest solved **0.2%**.
- **Limit:** The results reflect models available at the time. They do not cover later releases.
- **Curriculum:** Teach students to write behavior-based tests that accept any correct solution.

### 12. Failed agentic pull requests

Source: [arXiv:2601.15195](https://arxiv.org/abs/2601.15195). [Local file](../reports/failed-agentic-pull-requests-2026.pdf).

- p. 3: **71.48%** of agent-authored pull requests (24,014) were merged. Rates ranged from **82.59%** (Codex) to **43.04%** (Copilot).
- p. 1: Documentation, CI and build tasks merged most often. Performance and bug-fix tasks did worst. Unmerged changes tended to be larger and often failed CI.
- **Limit:** Merge rates are not a fair ranking of agents, because each agent's tasks and repositories differ.
- **Curriculum:** Teach small changes, passing CI, and agreeing on scope before coding.

### 13. Broken by Default

Source: [arXiv:2604.05292](https://arxiv.org/abs/2604.05292). [Local file](../reports/broken-by-default-ai-code-security-2026.pdf).

- p. 1: **55.8%** of 3,500 artifacts had at least one vulnerability identified by the authors' tool. **1,055** findings had a Z3 witness.
- p. 1: Six industry tools together missed **97.8%** of the Z3-proven findings. Models spotted their own vulnerable output **78.7%** of the time in review mode.
- **Limit:** The 500 prompts were chosen to be security-critical, so 55.8% is not the rate for all AI-written code. The authors founded the company that makes the tool. Use this as supporting evidence only.
- **Curriculum:** Teach threat modeling, memory safety and a separate review pass. Do not rely on scanners alone.

### 14. KernelBench-Verified

Source: [arXiv:2607.16241](https://arxiv.org/abs/2607.16241). [Local file](../reports/kernelbench-verified-2026.pdf).

- p. 1: The best model's geometric mean speedup fell from **1.43×** under the standard protocol to **0.88×** under verified evaluation. That is slower than PyTorch.
- p. 1: **28%** of the best model's kernels increased peak GPU memory use. Models often hardcoded shortcuts for specific test values.
- **Limit:** The headline result covers single-turn generation, not agents that iterate with a profiler.
- **Curriculum:** Teach fair baselines, hidden tests and memory measurement in the GPU unit.

### 15. MicroPerf-Bench

Source: [arXiv:2610.29695](https://arxiv.org/abs/2610.29695). [Local file](../reports/system-performance-coding-agents-2026.pdf).

- p. 1: Across **1,755** runs, the best setup recovered only **42.0%** of the injected performance loss.
- p. 7: Correct changes that gave no performance gain made up **48.7%** of all failures.
- **Limit:** The 65 instances use injected faults in seven microservice systems. The paper is under review.
- **Curriculum:** Teach profiling, tracing and queueing before optimization. Finding the bottleneck is the hard part.

## Official web reports (no PDF saved)

These are not counted in the 15 PDFs.

- **[Stack Overflow Developer Survey 2026](https://survey.stackoverflow.co/2026/)**, 6 Oct 2026. The [press release](https://stackoverflow.co/company/press/archive/stack-overflow-annual-developer-survey-ai-trust-conditional/) reports more than 30,000 responses. **66%** use coding assistants or agents at work, and **17.2%** use no AI tools. Only **6.6%** would trust AI for important decisions.
- **[JetBrains State of Developer Ecosystem 2026](https://devecosystem.jetbrains.com/)**, 10 Nov 2026. The [summary](https://blog.jetbrains.com/research/2026/11/state-of-developer-ecosystem-2026/) covers 28,945 developers. **60%** of those with 1–2 years of experience say AI solutions are better than their own, compared with **47%** of those with 16 or more years. The [AI chapter](https://devecosystem.jetbrains.com/artificial-intelligence) limits this question to employed developers who use coding agents.
- **[DORA ROI of AI-assisted Software Development](https://dora.dev/ai/roi/report/)**, 22 Apr 2026. This is a planning framework, not the annual survey. I read only the landing page, so no statistics are cited.

## Not saved

- **McKinsey, The State of AI in 2026.** The [official PDF](https://www.mckinsey.com/%7E/media/mckinsey/business%20functions/quantumblack/our%20insights/the%20state%20of%20ai/the-state-of-ai-in-2026-on-the-road-to-roi.pdf) appears in search, but the download did not return a PDF. No statistics are cited.
- **NBER Working Paper 35275, Writing Code vs. Shipping Code**, May 2026, revised Sep 2026. The [paper page](https://www.nber.org/papers/w35275) exists, but the PDF returned HTTP 403. It is worth getting by hand, because it compares generations of AI coding tools.

## What this means for the curriculum

1. **Keep the fundamentals.** Agents write correct code that misses the bottleneck (15), and kernels that only look fast (14).
2. **Make verification a core skill.** Teach tests, fair baselines, security review and CI. Sources 5, 6, 11, 13 and 14 support this.
3. **Protect the learning step.** Attempt first, then use AI to explain. Source 10 supports this, but it is one small study.
4. **Teach agent operation as engineering.** Cover harnesses, small scoped changes and parallel work. Sources 1, 4, 9 and 12 support this.
5. **Be honest about jobs.** Coder employment still grew, but more slowly (7). Junior hiring took the clearest hit (8). Broad unemployment effects are not visible (3).
