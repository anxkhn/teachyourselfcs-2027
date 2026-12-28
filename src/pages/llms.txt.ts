import type { APIRoute } from 'astro';
import { subjects } from '../data/subjects';

export const GET: APIRoute = () => {
  const lines = [
    '# Teach Yourself Computer Science (2027 Edition)',
    '',
    '> An independent, evidence-backed 2027 self-study curriculum for working engineers and AI-assisted builders. Covers 9 core CS pillars plus 3 new 2027 pillars (AI & ML Systems, Security & Verification, Parallel & GPU Computing), grounded in 29 primary 2026 labor-market and systems reports.',
    '',
    '## Live site and endpoints',
    '- Live site: https://labs.anaskhan.me/tycs/',
    '- Public GitHub repo: https://github.com/anxkhn/teachyourselfcs-2027',
    '- Full Markdown curriculum: https://labs.anaskhan.me/tycs/curriculum.md',
    '- Agent tutor instructions (AGENTS.md): https://labs.anaskhan.me/tycs/agent-prompt.md',
    '',
    '## The 12 subjects',
    ...subjects.map(
      (s) =>
        `${s.number}. ${s.title}${s.isNewIn2027 ? ' [New in 2027]' : ''} (${s.hoursMinViable} min viable / ${s.hoursFull} full)\n   - Book: ${s.primaryBook.title} (${s.primaryBook.url})\n   - Course: ${s.primaryCourse.title} (${s.primaryCourse.url})\n   - Project: ${s.flagshipProject.title} (${s.flagshipProject.url})`
    ),
    '',
    '## Site-wide AI study rule',
    'Attempt core labs, proofs, threat models, and performance predictions unaided first. Use coding agents afterward for adversarial code review, counterexample generation, and explaining unfamiliar hardware or library specs.',
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
