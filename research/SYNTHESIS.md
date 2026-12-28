# Research Synthesis: Computer Science and Software Engineering (2026–2035)

Compiled December 2026 for **Teach Yourself Computer Science (2027 Edition)**.
Every source in this corpus was published in **2026**: **26 locally verified 2026 PDF reports and academic papers**, **3 official 2026 US BLS projection tables**, and **3 official 2026 developer ecosystem web reports** (32 primary 2026 sources total). Local third-party PDFs live in `research/reports/` (gitignored to respect publisher copyrights); every statistic below links directly to its original public source.

---

## Executive summary: what 2026 evidence actually shows

1. **Routine coding roles are shrinking while systems, security, data, and research roles are growing.**
   - US Bureau of Labor Statistics (BLS) 2025–2035 projections (published Aug 2026) project **Computer programmers** at **-7.3%**, while **Software developers** grow **+10.2%**, **Information security analysts** grow **+21.0%**, **Computer and information research scientists** grow **+21.8%**, and **Data scientists** grow **+34.6%**. Computing infrastructure and hosting grows **+25.1%**.
   - Federal Reserve Board research (FEDS 2026-018, Mar 2026) finds coder employment still grew in recent years, though annual growth ran about **3 percentage points lower** than pre-ChatGPT trends.

2. **No broad AI unemployment wave yet, but the junior coding ladder is compressed.**
   - Anthropic Economic Index (*Undercurrents*, Dec 2026) finds no visible economy-wide unemployment or wage hit yet, though junior employment fell disproportionately in AI-exposed roles and US four-year computing-major enrollment dropped **almost 20%** since 2024. Yale Budget Lab (May 2026) likewise finds no clear broad labor displacement so far.
   - Stanford ADP payroll data through June 2026 (*Canaries in the Coal Mine*, Aug 2026) puts workers aged 22–25 in AI-exposed jobs **19% below** the trajectory of less-exposed peers (descriptive, not causal).
   - MIT & Microsoft Research (arXiv:2611.31083, Nov 2026) found Copilot adoption cut quarterly technical hiring by **29%** among studied firms (and junior SWE hiring by **~40%**, with junior hires in code-intensive roles falling from **72% to 52%**), while total headcount and separations did not change.
   - Lightcast posting data (Westby et al., Apr 2026) shows junior developer vacancies fell **14–15%** relative to senior postings, with employers raising experience requirements. PwC's *2026 Global AI Jobs Barometer* (Jun 2026) reports **49% of CEOs** expect AI to reduce junior hiring over 3 years (vs **12%** for seniors), while AI specialist hiring grew **8x faster** than overall hiring.

3. **Coding agents are mainstream in 2026, yet verification, performance, security, and harness design are the real bottlenecks.**
   - **Scale of adoption:** GitHub Octoverse 2026 (Oct 2026) recorded **17.9 billion pushes** as developers build with agents. Stack Overflow 2026 (Oct 2026, >30,000 responses) reports **66%** use coding assistants or agents at work, yet only **6.6%** trust AI for important decisions. Anthropic (*2026 Agentic Coding Trends*, Jan 2026) reports developers use AI in ~**60%** of work but can fully delegate only **0–20%** of tasks. OpenAI (*The Shift to Agentic AI*, Jun 2026) shows active Codex users grew >**5x** in H1 2026, with >**10%** managing 3+ concurrent agents weekly.
   - **Harnesses matter as much as models:** *State of AI Report 2026* (Oct 2026) shows swapping a minimal harness for a full harness lifted GLM-5.1 from **52.5% to 65.5%** on 100 SWE-bench Verified tasks.
   - **Where agents fail in 2026:**
     - **System performance:** *MicroPerf-Bench* (Oct 2026, 1,755 runs across 7 microservice systems) found the best coding agent setup recovered only **42.0%** of injected performance loss; **48.7%** of failures were correct edits that yielded zero speedup.
     - **GPU kernels:** *KernelBench-Verified* (Meta & Stanford, Jun 2026) found the best model's GPU kernels dropped from a **1.43x** speedup under standard tests to **0.88x** (slower than PyTorch) under verified tests, with **28%** increasing peak GPU memory.
     - **PR reliability:** An MSR 2026 study of 24,014 agent-authored GitHub PRs (Jan 2026) found **71.48%** merged overall; docs and CI merged most often while **performance and bug-fix tasks did worst**.
     - **Security:** *Broken by Default* (Apr 2026, supporting evidence on 500 security-critical prompts) found **55.8%** of 3,500 AI-generated artifacts had vulnerabilities (1,055 with Z3 proofs), and six industry scanners missed **97.8%** of the Z3-proven bugs.
   - **Learning penalty:** *How AI Impacts Skill Formation* (Shen & Tamkin, arXiv:2601.20245, Nov 2026 v3, n=52) found using AI while learning a new library cut evaluation scores by **15.4%** with no average speed gain; learners who used "generation-then-comprehension" averaged **86%** vs **24%** for "iterative AI debugging".

---

## How this shapes the 2027 curriculum

| 2026 evidence | Curriculum decision for 2027 |
|---|---|
| Pure programming shrinks (-7.3% BLS); systems, infrastructure (+25.1%), security (+21.0%), data (+34.6%), and CS research (+21.8%) grow. | Keep all 9 core CS pillars, re-framing *Programming* around module design, specifications, and verification rather than syntax drills. |
| Harness design swings agent accuracy by 13 points (State of AI 2026); 10%+ of Codex users run concurrent agents; only 6.6% trust AI for key decisions (SO 2026). | Add **AI & ML Systems** focused on durable systems primitives (transformers, inference, KV caching, evals, sandboxing, crash-safe agent harnesses), not ephemeral SDKs. |
| Security analysts grow +21.0% (BLS), scanners miss formal bugs, and agents combine untrusted inputs with real permissions. | Elevate **Security & Verification** to a standalone core pillar. |
| Verified GPU kernels drop to 0.88x PyTorch (KernelBench-Verified 2026) and agents recover only 42% of microservice perf loss (MicroPerf-Bench 2026). | Add **Parallel & GPU Computing** as a standalone pillar and emphasize profiling/measurement across all systems subjects. |
| Junior hiring took the sharpest hit (MIT/MSR 2026, Westby 2026, PwC 2026), and AI reliance while learning cuts test scores by 15.4% (Shen & Tamkin 2026). | Require one real systems project per subject and an explicit "solve unaided first, then verify" AI study rule everywhere. |

---

## Complete 2026 bibliography (26 PDFs + 3 BLS tables + 3 web reports)

### Macro labor & economic reports (2026)
1. **US BLS**, *Employment Projections, 2025–2035* (Aug 2026) — [PDF](https://www.bls.gov/news.release/pdf/ecopro.pdf) | [Table 1.2](https://www.bls.gov/emp/tables/emp-by-detailed-occupation.htm) | [AI Exposure](https://www.bls.gov/emp/publications/ai-exposure-categories.htm)
2. **World Economic Forum**, *Four Futures for Jobs in the New Economy: AI and Talent in 2030* (Jan 2026) — [PDF](https://reports.weforum.org/docs/WEF_Four_Futures_for_Jobs_in_the_New_Economy_AI_and_Talent_in_2030_2025.pdf)
3. **PwC**, *2026 Global AI Jobs Barometer* (Jun 2026) — [PDF](https://www.pwc.com/gx/en/issues/artificial-intelligence/job-barometer/2026/2026-global-ai-jobs-barometer-full-report.pdf)
4. **Brynjolfsson, Chandar & Chen (Stanford)**, *Canaries in the Coal Mine? Six Facts about the Recent Employment Effects of AI* (Aug 2026 update) — [PDF](https://digitaleconomy.stanford.edu/wp-content/uploads/2025/08/Canaries_BrynjolfssonChandarChen.pdf)
5. **Westby, Modestino & Cheng**, *The Impact of Generative AI on Job Opportunities for Junior Software Developers* (Apr 2026) — [PDF](https://aliciasassermodestino.com/wp-content/uploads/2026/05/Impact_of_GenAI_on_SWEs_040626.pdf)
6. **Anthropic (Massenkoff & McCrory)**, *Labor market impacts of AI: A new measure and early evidence* (Mar 2026) — [PDF](https://assets.claude.com/a42bc3fc08283562f08fd8bdee8f6f9a3d506e87.pdf)
7. **Anthropic**, *Anthropic Economic Index: Undercurrents* (Dec 2026) — [PDF](https://assets.claude.com/8fd2c6a27826969f646f77ade2bb3626822efa61.pdf)
8. **The Budget Lab at Yale**, *What We Do and Don't Know About How AI is Affecting the Labor Market* (May 2026) — [PDF](https://budgetlab.yale.edu/sites/default/files/page_to_pdf/1493/publication_1493.pdf)
9. **Goldman Sachs Research**, *An AI Job Apocalypse? (Top of Mind, Issue 149)* (Jun 2026) — [PDF](https://www.goldmansachs.com/pdfs/insights/goldman-sachs-research/an-ai-job-apocalypse/report.pdf)
10. **Federal Reserve Board**, *AI and Coder Employment: Compiling the Evidence (FEDS 2026-018)* (Mar 2026) — [PDF](https://www.federalreserve.gov/econres/feds/files/2026018pap.pdf)
11. **MIT & Microsoft Research**, *AI-Assisted Programming and Labor Demand* (Nov 2026) — [arXiv:2611.31083](https://arxiv.org/abs/2611.31083)
12. **IMF**, *Bridging Skill Gaps for the Future: New Jobs Creation in the AI Age (SDN/2026/001)* (Jan 2026) — [PDF](https://www.imf.org/-/media/files/publications/sdn/2026/english/sdnea2026001.pdf)
13. **OECD**, *Skills in the AI Age* (Jul 2026) — [PDF](https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/07/skills-in-the-ai-age_e8d8c1e6/972bd15e-en.pdf)

### Tech industry, AI agents, security, learning & systems reports (2026)
14. **Stanford HAI**, *Artificial Intelligence Index Report 2026* (Apr 2026) — [PDF](https://hai.stanford.edu/assets/files/ai_index_report_2026.pdf)
15. **Air Street Capital**, *State of AI Report 2026* (Oct 2026) — [PDF](https://www.stateof.ai/State-of-AI-Report-2026.pdf)
16. **Anthropic**, *2026 Agentic Coding Trends Report* (Jan 2026) — [PDF](https://resources.anthropic.com/hubfs/2026%20Agentic%20Coding%20Trends%20Report.pdf)
17. **OpenAI & Academic Co-authors**, *The Shift to Agentic AI: Evidence from Codex* (Jun 2026) — [PDF](https://cdn.openai.com/pdf/5d1e1489-21c0-43e4-9d42-f87efdbf0082/the-shift-to-agentic-ai-evidence-from-codex.pdf)
18. **Microsoft**, *2026 Work Trend Index Annual Report* (May 2026) — [PDF](https://assets-c4akfrf5b4d3f4b7.z01.azurefd.net/assets/2026/09/2026_Work_Trend_Index_Annual_Report_090326_6a99e3f096b6e.pdf)
19. **BCG**, *AI at Work 2026: Strategy Matters More Than Tools* (Jun 2026) — [Article](https://www.bcg.com/publications/2026/ai-at-work-why-strategy-matters-more-than-tools)
20. **Microsoft**, *Adoption and Impact of Command-Line AI Coding Agents* (Jul 2026) — [arXiv:2607.01418](https://arxiv.org/abs/2607.01418)
21. **Shen & Tamkin**, *How AI Impacts Skill Formation* (Jan 2026, v3 Nov 2026) — [arXiv:2601.20245](https://arxiv.org/abs/2601.20245)
22. **Datacurve**, *DeepSWE: Measuring Frontier Coding Agents on Original, Long-Horizon Engineering Tasks* (Jul 2026) — [arXiv:2607.07946](https://arxiv.org/abs/2607.07946)
23. **MSR 2026**, *Where Do AI Coding Agents Fail? An Empirical Study of Failed Agentic Pull Requests in GitHub* (Jan 2026) — [arXiv:2601.15195](https://arxiv.org/abs/2601.15195)
24. **Cobalt AI**, *Broken by Default: A Formal Verification Study of Security Vulnerabilities in AI-Generated Code* (Apr 2026, supporting evidence) — [arXiv:2604.05292](https://arxiv.org/abs/2604.05292)
25. **Meta & Stanford**, *KernelBench-Verified: Do LLM-Generated Kernels Actually Beat PyTorch?* (Jun 2026) — [arXiv:2607.16241](https://arxiv.org/abs/2607.16241)
26. **University of Macau**, *MicroPerf-Bench: Benchmarking Coding Agents for System-Level Performance Optimization* (Oct 2026) — [arXiv:2610.29695](https://arxiv.org/abs/2610.29695)
27. **GitHub**, *Octoverse 2026: Commits and pushes reach new highs as developers build with agents* (Oct 2026) — [Web Report](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)
28. **Stack Overflow**, *2026 Developer Survey* (Oct 2026) — [Web Report](https://survey.stackoverflow.co/2026/)
29. **JetBrains**, *State of Developer Ecosystem Report 2026* (Nov 2026) — [Web Report](https://devecosystem.jetbrains.com/)
