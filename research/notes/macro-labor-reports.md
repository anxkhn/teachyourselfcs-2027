# Macro labor-market reports for Teach Yourself CS (2027 edition)

Compiled 28 December 2026. Files are in `research/reports/`.

How to read this file:

- Page numbers are PDF page indexes, not printed page numbers.
- "Projection" means a forecast. "Observed" means measured data. "Survey" means employer or worker opinion.
- Curriculum notes are our interpretation. They are not claims made by the reports.

## Main findings

1. **Official US projections still show growth, but less than a year ago.** BLS projects software developer jobs to grow 10.2% in 2025-35. The previous edition said 15.8% for 2024-34. Use the new number.
2. **Narrow coding roles shrink while broader roles grow.** For 2025-35, BLS projects computer programmers at -7.3%, software developers at +10.2%, information security analysts at +21.0%, computer and information research scientists at +21.8%, and data scientists at +34.6%.
3. **The entry level is the weak point.** Payroll data puts workers aged 22-25 in AI-exposed jobs 19% below where they would be if they had kept pace with less-exposed peers. Junior developer postings fell 14 to 15% relative to senior postings.
4. **The cause is disputed.** The Stanford payroll study says its results are descriptive, not causal. Yale Budget Lab finds no clear evidence of AI effects so far.
5. **Employers ask juniors for senior skills.** Two separate posting studies (PwC and Westby et al.) find this.

## Occupation table: BLS, 2025-35 (projection)

Source: BLS Table 1.2, <https://www.bls.gov/emp/tables/emp-by-detailed-occupation.htm>. Local copy: `bls-table-1-2-occupational-projections-2025-2035.html`. Jobs are in thousands. The wage is the 2025 US median.

| Occupation | 2025 jobs | 2035 jobs | Change | Change % | Openings per year | Median wage |
|---|---:|---:|---:|---:|---:|---:|
| All occupations | 170,280.8 | 176,198.5 | 5,917.6 | 3.5 | 17,461.8 | $50,980 |
| Computer and mathematical (group) | 5,493.6 | 5,896.7 | 403.1 | 7.3 | 316.1 | $109,280 |
| Data scientists | 275.6 | 371.0 | 95.4 | 34.6 | 24.8 | $120,230 |
| Computer and information research scientists | 38.6 | 47.0 | 8.4 | 21.8 | 2.9 | $140,300 |
| Information security analysts | 192.9 | 233.4 | 40.6 | 21.0 | 14.1 | $129,180 |
| Computer and information systems managers | 685.8 | 793.9 | 108.1 | 15.8 | 53.5 | $175,140 |
| **Software developers** | 1,717.8 | 1,892.6 | 174.7 | **10.2** | 95.3 | $135,980 |
| Database architects | 69.5 | 76.0 | 6.5 | 9.4 | 3.9 | $139,500 |
| Computer hardware engineers | 76.1 | 83.0 | 6.9 | 9.1 | 4.1 | $161,740 |
| Computer systems analysts | 544.4 | 587.2 | 42.9 | 7.9 | 32.9 | $105,850 |
| Computer network architects | 181.8 | 195.8 | 14.1 | 7.7 | 9.6 | $134,050 |
| Software QA analysts and testers | 187.6 | 198.2 | 10.6 | 5.7 | 10.7 | $104,300 |
| Web developers | 87.4 | 90.6 | 3.3 | 3.8 | 5.3 | $92,650 |
| Database administrators | 75.0 | 74.9 | -0.1 | -0.1 | 3.3 | $104,620 |
| Computer user support specialists | 750.6 | 724.4 | -26.2 | -3.5 | 39.7 | $61,860 |
| Network and computer systems administrators | 323.6 | 310.4 | -13.2 | -4.1 | 13.4 | $99,130 |
| **Computer programmers** | 110.8 | 102.7 | -8.1 | **-7.3** | 4.4 | $100,390 |

"Openings" include replacing people who leave the occupation. They are not all new jobs.

### What changed between BLS editions

| Occupation | 2024-34 | 2025-35 |
|---|---:|---:|
| Software developers | +15.8% (+267,700) | +10.2% (+174,700) |
| Information security analysts | +28.5% | +21.0% |
| Computer and information research scientists | +19.7% | +21.8% |
| Data scientists | +33.5% | +34.6% |
| Computer and mathematical group | +10.1% | +7.3% |

The 2024-34 occupation figures come from the BLS Monthly Labor Review overview (January 2026): <https://www.bls.gov/opub/mlr/2026/article/industry-and-occupational-employment-projections-overview.htm>. Local copy: `bls-mlr-projections-overview-2024-2034.html`. The base years differ, so treat the gap as a change in outlook, not as job losses.

### BLS AI exposure

BLS now ranks occupations by relative AI exposure. Every computer and mathematical occupation in the workbook is rated "Very high", from programmers (-7.3%) to data scientists (+34.6%). **High exposure does not tell you whether a job grows or shrinks.** The workbook labels the column "SI" and defines SI as "Super Intelligence", also known as AI.

Source: <https://www.bls.gov/emp/publications/ai-exposure-categories.htm>. Local copy: `bls-ai-exposure-categories-2025-2035.xlsx`.

## Reports

### 1. Employment Projections, 2025-2035

- **Publisher, date:** US Bureau of Labor Statistics, 27 August 2026 (USDL-26-1422)
- **URL:** <https://www.bls.gov/news.release/pdf/ecopro.pdf> (always serves the latest edition)
- **File:** `bls-employment-projections-2025-2035.pdf` (10 pages)
- Total US employment grows 3.5%, from 170.3 million to 176.2 million.
- Computer and mathematical jobs grow 7.3%, the fifth fastest of 22 groups.
- Data scientists and computer and information research scientists are both in the ten fastest-growing occupations.
- Computing infrastructure, data processing and web hosting is a top-ten growth industry: +25.1%, or 120,400 jobs.
- Office and administrative support has the largest loss: -4.0%, or 752,100 jobs.
- BLS warns that readers should focus on direction and relative size, not exact values.
- **Curriculum:** Keep systems, networking and distributed systems. Infrastructure is growing. Add statistics and data work.

### 2. Employment Projections, 2024-2034

- **Publisher, date:** US Bureau of Labor Statistics, 28 August 2025
- **URL:** <https://www.bls.gov/news.release/archives/ecopro_08282025.pdf>
- **File:** `bls-employment-projections-2024-2034.pdf` (9 pages)
- Total employment was projected to add 5.2 million jobs (+3.1%).
- Computer and mathematical jobs were projected to grow 10.1%, the second fastest group.
- **Use:** Superseded by report 1. Keep it for the comparison only.

### 3. Future of Jobs Report 2025

- **Publisher, date:** World Economic Forum, January 2025 (survey, 2025-30)
- **URL:** <https://reports.weforum.org/docs/WEF_Future_of_Jobs_Report_2025.pdf>
- **File:** `wef-future-of-jobs-2025.pdf` (290 pages)
- By 2030: 170 million jobs created, 92 million displaced, a net gain of 78 million (p. 18).
- Software and applications developers rank among the fastest-growing jobs in percentage terms and the largest-growing in absolute terms (pp. 19, 22).
- 39% of workers' existing skills will change or become outdated in 2025-30 (p. 6).
- Out of 100 workers, 59 would need training by 2030 (p. 6).
- Net share of employers expecting more use of a skill: AI and big data 87, networks and cybersecurity 70, technological literacy 68, creative thinking 66 (p. 37).
- Only 17% of employers call programming a core skill today (p. 35). The report says programming "remains stable" as an in-demand skill (p. 43).
- 40% of employers plan to reduce staff as their skills become less relevant (p. 6).
- **Curriculum:** Treat security and networking as core. Teach programming as a base for other skills, not as the end goal.

### 4. Four Futures for Jobs in the New Economy: AI and Talent in 2030

- **Publisher, date:** World Economic Forum, January 2026
- **URL:** <https://reports.weforum.org/docs/WEF_Four_Futures_for_Jobs_in_the_New_Economy_AI_and_Talent_in_2030_2025.pdf>
- **File:** `wef-four-futures-jobs-2030.pdf` (20 pages)
- 54.3% of executives expect AI to displace a large number of jobs. 23.5% expect it to create a large number (p. 5).
- 12.1% expect AI to lead to higher wages (p. 5).
- **Limit:** These are scenarios and opinions, not forecasts.

### 5. Two futures for jobs in an AI era: 2026 Global AI Jobs Barometer

- **Publisher, date:** PwC, June 2026 (observed job postings)
- **URL:** <https://www.pwc.com/gx/en/issues/artificial-intelligence/job-barometer/2026/2026-global-ai-jobs-barometer-full-report.pdf>
- **File:** `pwc-ai-jobs-barometer-2026.pdf` (30 pages)
- Workers with AI skills earn a 62% wage premium, up from 57% in the previous edition (p. 23). This is a snapshot of advertised pay. It does not prove that learning the skill causes the raise.
- PwC names software developers as a "democratised" job: AI lowers the expertise it needs (p. 5).
- "Professionalised" jobs, where AI raises the expertise needed, grow twice as fast (p. 3).
- In the US, AI-exposed entry-level roles that now need many senior skills grew 35% from 2019 to 2025. Other AI-exposed entry-level roles fell 10% (p. 13).
- AI specialist hiring grew eight times faster than all hiring in 2025 (p. 24).
- 49% of CEOs expect AI to decrease junior hiring in the next three years, against 12% for senior hiring (p. 11).
- **Curriculum:** Ask learners to show senior habits early: design choices, code review, clear writing and ownership of a project.

### 6. Canaries in the Coal Mine? Six Facts about the Recent Employment Effects of AI

- **Authors, date:** Brynjolfsson, Chandar and Chen, Stanford, August 2026 update (observed ADP payroll data through June 2026)
- **URL:** <https://digitaleconomy.stanford.edu/wp-content/uploads/2025/08/Canaries_BrynjolfssonChandarChen.pdf>
- **File:** `stanford-canaries-coal-mine.pdf` (140 pages)
- There is no evidence of widespread, economy-wide job displacement (p. 1).
- Employment of workers aged 22-25 in AI-exposed jobs is 19% below where it would be if it had kept pace with less-exposed peers (p. 1). It was 15% on the same measure in July 2025 (p. 3).
- In levels, employment for ages 22-25 in the two most exposed groups fell about 11% from November 2022 to June 2026. It grew about 10% in the three least exposed groups (p. 3).
- The gap comes mainly from less hiring, not more firing (p. 1).
- Declines concentrate where AI replaces tasks. Employment is flat or rising where AI complements workers (p. 1).
- **Limits:** The authors do not claim causation. The effect weakens when they control for education. It is smaller in national surveys (pp. 1, 4).
- **Older numbers:** Many articles quote 13% or 16%. Those come from earlier versions that used a different method.
- **Curriculum:** The study links tacit knowledge to better outcomes for experienced workers. Favor projects, debugging and operating real systems over recall.

### 7. The Impact of Generative AI on Job Opportunities for Junior Software Developers

- **Authors, date:** Westby, Modestino and Cheng, working paper, April 2026 (observed US postings from Lightcast)
- **URL:** <https://aliciasassermodestino.com/wp-content/uploads/2026/05/Impact_of_GenAI_on_SWEs_040626.pdf>
- **File:** `genai-junior-software-developers-2026.pdf` (52 pages)
- Junior developer vacancies dropped 14 to 15% relative to senior vacancies after ChatGPT's release (p. 2).
- Employers mostly raised the experience required for the same job. They did not mainly cut the positions (p. 2).
- Remaining junior postings shifted toward problem solving, communication and attention to detail, not AI-specific skills (p. 2).
- The share of developer vacancies asking for AI/ML skills rose from 10.5% to 13.1% between October 2022 and October 2024 (p. 30).
- **Do not quote the paper's "86.1%" drop.** The paper says junior vacancies with an AI/ML skill fell 86.1%, from 1,915 to 1,029 (p. 30). Those counts give a 46.3% fall.
- **Limits:** This is a working paper. It measures postings, not hires, and says AI is not the only possible cause.
- **Curriculum:** This is the most direct evidence for our audience. AI tool skills alone do not replace fundamentals and proof of experience.

### 8. Labor market impacts of AI: A new measure and early evidence

- **Publisher, date:** Anthropic (Massenkoff and McCrory), 5 March 2026
- **URL:** <https://assets.claude.com/a42bc3fc08283562f08fd8bdee8f6f9a3d506e87.pdf> (landing page: <https://www.anthropic.com/research/labor-market-impacts>)
- **File:** `anthropic-labor-market-impacts-2026.pdf` (17 pages)
- Computer programmers have the highest observed AI coverage, at 75% (p. 8).
- Each 10-point rise in coverage goes with a 0.6-point lower BLS growth projection. The authors call the link slight (p. 9).
- There is no systematic rise in unemployment for highly exposed workers (p. 2).
- The job-finding rate for ages 22-25 in exposed jobs fell 14% against 2022. This is "just barely" statistically significant (p. 13).
- **Limit:** Anthropic sells AI models and uses its own usage data.

### 9. What We Do and Don't Know About How AI is Affecting the Labor Market

- **Publisher, date:** The Budget Lab at Yale, 7 May 2026
- **URL:** <https://budgetlab.yale.edu/sites/default/files/page_to_pdf/1493/publication_1493.pdf>
- **File:** `yale-budget-lab-ai-labor-2026.pdf` (13 pages)
- The study finds "no clear evidence of AI effects on the labor market" so far, and says this could change quickly (p. 1).
- Results for workers aged 34 and younger are mixed (p. 11).
- **Use:** Cite this next to report 6. It is the main counterweight.

### 10. An AI Job Apocalypse? (Top of Mind, issue 149)

- **Publisher, date:** Goldman Sachs, 25 June 2026 (redacted public version)
- **URL:** <https://www.goldmansachs.com/pdfs/insights/goldman-sachs-research/an-ai-job-apocalypse/report.pdf>
- **File:** `goldman-sachs-ai-job-apocalypse.pdf` (26 pages)
- One Goldman economist expects AI to displace more than 9% of workers over the transition, with a temporary labor market hit (p. 10).
- The estimated net AI drag so far is 16,000 jobs per month and 0.1 points on the unemployment rate (p. 13).
- The unemployment gap between entry-level and experienced workers is 0.6 points wider than its pre-pandemic average. The wage gap is 1.3% wider (p. 13).
- **Limit:** The issue includes experts who disagree with each other.

### 11. Artificial Intelligence Index Report 2026

- **Publisher, date:** Stanford HAI, April 2026
- **URL:** <https://hai.stanford.edu/assets/files/ai_index_report_2026.pdf>
- **File:** `stanford-ai-index-2026.pdf` (425 pages)
- Employment of software developers aged 22-25 had fallen close to 20% from its 2022 peak by September 2025 (p. 221). The chapter highlight says "from 2024" (p. 173). Use the p. 221 wording, which matches the text about the underlying study.
- CS enrollment at US four-year universities fell 11% between 2024 and 2025 (p. 290).
- As of February 2026, the top SWE-bench Verified score in the report's comparison was about 76.8% (p. 100). The "near 100%" claim elsewhere is relative to a human baseline.
- Engineers who relied heavily on AI while learning showed no measurable speed gain and faced "learning penalties" (p. 219, citing Shen and Tamkin, 2025).
- **Curriculum:** Tell learners to solve exercises without AI first, then use AI to review.

### 12. Bridging Skill Gaps for the Future: New Jobs Creation in the AI Age (SDN/2026/001)

- **Publisher, date:** IMF, January 2026
- **URL:** <https://www.imf.org/-/media/files/publications/sdn/2026/english/sdnea2026001.pdf>
- **File:** `imf-bridging-skill-gaps-2026.pdf` (49 pages)
- About 1 in 10 job postings in advanced economies asks for at least one new skill. IT makes up more than half of new skills (p. 4).
- Postings with new skills offer 3 to 3.4% higher wages in the US and UK (p. 4).
- In jobs with high AI exposure and low complementarity, employment is 3.6% lower after five years in regions with more demand for AI skills (p. 4).
- The IMF names software developers as the most prominent professional occupation with declining vacancies, using 2021-24 data (pp. 7-8).
- The effect of AI on demand for IT specialists "remains ambiguous" (p. 23).
- **Conflict:** The IMF looks back at postings. BLS looks ahead at employment. Both can be true.

### 13. Gen-AI: Artificial Intelligence and the Future of Work (SDN/2024/001)

- **Publisher, date:** IMF, January 2024
- **URL:** <https://www.imf.org/-/media/files/publications/sdn/2024/english/sdnea2024001.pdf>
- **File:** `imf-genai-future-of-work-2024.pdf` (42 pages)
- AI exposure covers almost 40% of global employment, and about 60% of jobs in advanced economies (p. 4).
- **Limit:** Exposure is not job loss. This is older background data.

### 14. Agents, robots, and us: Skill partnerships in the age of AI

- **Publisher, date:** McKinsey Global Institute, November 2025
- **URL:** <https://www.mckinsey.com/mgi/our-research/agents-robots-and-us-skill-partnerships-in-the-age-of-ai>
- **File:** `mckinsey-agents-robots-and-us-2025.pdf` (60 pages)
- Current technology could in theory automate about 57% of US work hours. McKinsey says this is not a forecast of job losses (p. 6).
- Demand for AI fluency grew nearly sevenfold in the two years through mid-2025 (p. 27).
- Roughly 72% of skills are needed both for work AI could do and for work people must do (p. 30).
- Specialized, automatable skills such as coding could face the greatest disruption by 2030 (p. 6).
- Demand is rising for quality assurance and process optimization (p. 7).
- **Curriculum:** Teach testing, verification and specification as main topics.

### 15. Superagency in the Workplace

- **Publisher, date:** McKinsey, January 2025 (survey from October and November 2024)
- **URL:** <https://www.mckinsey.com/~/media/mckinsey/business%20functions/quantumblack/our%20insights/superagency%20in%20the%20workplace%20empowering%20people%20to%20unlock%20ais%20full%20potential%20at%20work/superagency-in-the-workplace-empowering-people-to-unlock-ais-full-potential-v4.pdf>
- **File:** `mckinsey-superagency-2025.pdf` (47 pages)
- 92% of companies plan to increase AI investment over three years. Only 1% of leaders call their company mature in AI use (p. 3).
- 48% of employees rank training as the most important factor for adoption (p. 4).
- **Limit:** It has no software job projections.

### 16. Generative AI and Jobs: A Refined Global Index of Occupational Exposure (Working Paper 140)

- **Publisher, date:** International Labour Organization, May 2025
- **URL:** <https://www.ilo.org/sites/default/files/2025-05/WP140_web.pdf>
- **File:** `ilo-genai-jobs-wp140-2025.pdf` (76 pages)
- One in four workers worldwide is in an occupation with some GenAI exposure. 3.3% of employment is in the highest category (p. 4).
- Web and multimedia developers score 0.60 and sit in the highest category, gradient 4 (p. 51).
- Applications programmers, database designers and administrators, and systems administrators each score 0.57, in gradient 3 (p. 51).
- **Curriculum:** Do not make basic web development the only career path.

### 17. Skills in the AI Age

- **Publisher, date:** OECD, July 2026
- **URL:** <https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/07/skills-in-the-ai-age_e8d8c1e6/972bd15e-en.pdf>
- **File:** `oecd-skills-in-the-ai-age-2026.pdf` (36 pages)
- Firm-level AI use rose from around 7% to 20% between 2021 and 2025 in OECD countries (p. 10).
- Only about 1% of the workforce has advanced AI skills such as machine learning (p. 11).
- 72% of vacancies in highly exposed occupations ask for at least one management skill (p. 21, 2021-22 data).
- **Curriculum:** Add an ML track, but do not present it as the only path. The specialist group is small.

### 18. OECD Employment Outlook 2025

- **Publisher, date:** OECD, July 2025
- **URL:** <https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/07/oecd-employment-outlook-2025_5345f034/194a947b-en.pdf>
- **File:** `oecd-employment-outlook-2025.pdf` (309 pages)
- This edition focuses on aging populations. Our search found no software job figures, so we take no statistic from it.

### 19. Computer Science Curricula 2023 (CS2023)

- **Publisher, date:** ACM, IEEE Computer Society and AAAI, final report. ACM lists the publication date as 30 May 2024.
- **URL:** <https://ieeecs-media.computer.org/media/education/reports/CS2023.pdf> (DOI: <https://dl.acm.org/doi/book/10.1145/3664191>)
- **File:** `acm-ieee-aaai-cs2023.pdf` (459 pages)

Core hours by knowledge area (Table 2, p. 37). "CS Core" is for every CS graduate. "KA Core" is for people who go deeper in that area.

| Knowledge area | CS Core | KA Core |
|---|---:|---:|
| Mathematical and Statistical Foundations | 55 | 145 |
| Software Development Fundamentals | 43 | none listed |
| Algorithmic Foundations | 32 | 32 |
| Foundations of Programming Languages | 21 | 19 |
| Systems Fundamentals | 18 | 8 |
| Society, Ethics, and the Profession | 18 | 14 |
| Artificial Intelligence | 12 | 18 |
| Data Management | 10 | 26 |
| Architecture and Organization | 9 | 16 |
| Parallel and Distributed Computing | 9 | 26 |
| Operating Systems | 8 | 13 |
| Human-Computer Interaction | 8 | 16 |
| Networking and Communication | 7 | 24 |
| Software Engineering | 6 | 21 |
| Security | 6 | 35 |
| Graphics and Interactive Techniques | 4 | 70 |
| Specialized Platform Development | 4 | none listed |
| **Total** | **270** | N/A |

- Math is the largest area. The report says the role of mathematics has increased (p. 21).
- AI rose from 10 Tier-2 hours in CS2013 to 12 CS Core hours in CS2023.
- **Curriculum:** This is the best baseline for coverage. Security gets only 6 core hours, while BLS projects 21.0% growth for security analysts. We should give it more time.

## Surging and shrinking

| Direction | Roles or skills | Evidence |
|---|---|---|
| Growing | Data science, CS research, security, software development | BLS 2025-35 |
| Growing | Computing infrastructure and hosting | BLS 2025-35 |
| Growing | AI fluency, AI specialists | McKinsey, PwC |
| Growing | Networks and cybersecurity skills | WEF employer survey |
| Growing | Quality assurance skills, problem solving, communication | McKinsey, Westby et al. |
| Shrinking | Computer programmers, sysadmins, user support | BLS 2025-35 |
| Shrinking | Junior developer postings relative to senior | Westby et al. |
| Highly exposed | Web and multimedia development | ILO. BLS still projects US web developers at +3.8% |

## What this means for the curriculum

These are recommendations based on the evidence above.

1. **Keep the fundamentals.** Growing roles need systems, math, algorithms and data. The programmer role, which is closest to pure coding, is shrinking.
2. **Add security as a main subject.** It has strong projected growth and high employer demand, but few core hours in CS2023.
3. **Add probability, statistics and machine learning.** Data science has the fastest projected growth of any computing or math job.
4. **Teach verification.** Cover testing, code review, debugging and specification.
5. **End each subject with a real project.** Junior postings now ask for more experience. Learners need visible proof of work.
6. **Teach AI use, but after the basics.** AI fluency is in demand. Heavy AI use while learning can slow skill growth.
7. **Be honest about the entry level.** Say that long-term demand is projected to grow and that first jobs are harder to get.

## Claims to avoid

- "Software jobs will grow 15.8%" or "17%". The current BLS figure for software developers is 10.2% for 2025-35.
- "AI caused a 19% fall in junior developer jobs." The 19% is a relative gap for all AI-exposed jobs, ages 22-25, and is not a causal estimate.
- "57% of jobs will be automated." McKinsey's figure is technical potential, measured in work hours.
- "40% of jobs will be lost." The IMF figure is exposure.

## Collection notes

- All 19 PDFs start with `%PDF-` and opened in `pdfinfo` and `pdftotext`.
- PwC, IMF and McKinsey rejected command-line downloads. We saved those five PDFs from the publishers' own sites through a normal browser session.
- No WEF Future of Jobs Report 2026 turned up in our searches. The 2025 edition is the latest we found.
- An OECD Employment Outlook 2026 exists. We found an official French PDF and an English web page, but no official English PDF, so it is not included.
- Other PDFs in `research/reports/` belong to a different research task. See `tech-ai-dev-reports.md`.
