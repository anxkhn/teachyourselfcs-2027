import type { APIRoute } from 'astro';
import { subjects } from '../data/subjects';
import { blsProjections, reportCitations } from '../data/reports';

export const GET: APIRoute = () => {
  const md = [
    '# Teach Yourself Computer Science (2027 Edition)',
    '',
    'An independent spiritual successor to teachyourselfcs.com for working engineers and AI-assisted builders, grounded in 29 primary 2026 reports and live-verified December 2026 course links.',
    '',
    '## 2025–2035 US BLS Employment Projections (Published August 2026)',
    '',
    '| Occupation | 2025–2035 Change | 2025 Median US Wage | Annual Openings |',
    '|---|---:|---:|---:|',
    ...blsProjections.map(
      (r) => `| ${r.role} | ${r.change} | ${r.medianWage} | ${r.openingsPerYear} |`
    ),
    '',
    '## The 12 Subjects',
    '',
    ...subjects.flatMap((s) => [
      `### ${s.number}. ${s.title}${s.isNewIn2027 ? ' (New in 2027)' : ''}`,
      '',
      `- **Time:** ${s.hoursMinViable} minimum viable / ${s.hoursFull} full`,
      `- **Why it matters:** ${s.whyNow}`,
      `- **Primary book:** [${s.primaryBook.title}](${s.primaryBook.url})${s.primaryBook.author ? ` by ${s.primaryBook.author}` : ''}`,
      `- **Primary lectures:** [${s.primaryCourse.title}](${s.primaryCourse.url})`,
      `- **Flagship project:** [${s.flagshipProject.title}](${s.flagshipProject.url})`,
      `- **AI study rule:** ${s.aiStudyRule}`,
      `- **Minimum viable checkpoint:** ${s.minViableCheckpoint}`,
      `- **Deep mastery checkpoint:** ${s.deepMasteryCheckpoint}`,
      `- **Vetted alternatives:**`,
      ...s.alternatives.map(
        (a) => `  - *${a.label}:* [${a.title}](${a.url}): ${a.why}`
      ),
      `- **2020 to 2027 changelog:** ${s.changelog2020to2027}`,
      '',
    ]),
    '## Key 2026 Evidence Sources',
    '',
    ...reportCitations.map(
      (r) => `- **[${r.title}](${r.url})** (${r.org}, ${r.year}): ${r.keyFinding}`
    ),
    '',
  ];

  return new Response(md.join('\n'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
