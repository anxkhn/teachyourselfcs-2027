<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./banner-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./banner-light.png">
  <img alt="Teach Yourself Computer Science (2027 Edition)" src="./banner-light.png">
</picture>

# Teach Yourself Computer Science (2027 Edition)

**Live site:** [labs.anaskhan.me/tycs](https://labs.anaskhan.me/tycs/)
**74-second claymation explainer:** [Watch MP4 on CDN](https://cdn.anaskhan.me/debut/gallery/tycs-2027.mp4) | [Debut Gallery](https://labs.anaskhan.me/debut/gallery/)

An independent, open-source self-study CS syllabus for working engineers and AI-assisted builders, backed by 29 primary 2026 labor-market and systems reports. Covers 12 subjects with live-verified links, dark mode, a 3-month fast track, and a copyable `AGENTS.md` tutor prompt.

## What is inside

- **12 subjects:** The 9 core CS pillars (updated with live December 2026 links, RISC-V labs, DDIA 2nd ed., CMU 15-445, Cornell CS 6120, MIT 6.102, and Peterson & Davie) plus 3 new 2027 pillars: **AI & ML Systems**, **Security & Verification**, and **Parallel & GPU Computing**.
- **2026 empirical evidence:** Grounded in 26 locally verified 2026 PDFs, US BLS 2025–2035 projections (Aug 2026), GitHub Octoverse 2026, Stack Overflow 2026, JetBrains 2026, and 2026 Reddit/YouTube/Hacker News community research. See [`research/SYNTHESIS.md`](./research/SYNTHESIS.md) for the full cited bibliography.
- **Built-in Agent Kit:** Exposes [`/tycs/llms.txt`](https://labs.anaskhan.me/tycs/llms.txt), [`/tycs/curriculum.md`](https://labs.anaskhan.me/tycs/curriculum.md), and [`/tycs/agent-prompt.md`](https://labs.anaskhan.me/tycs/agent-prompt.md) (`AGENTS.md` template modeled on Stanford CS336's TA contract) so you can drop the syllabus straight into Claude Code, OpenCode, Cursor, or ChatGPT.
- **Minimalist Astro static site:** Single-column editorial typography, warm light and dark modes, collapsible alternatives and 2020-to-2027 changelogs, and zero client framework bloat.

## Local development

```sh
npm install
npm run dev
npm run build
```

## Research corpus

Third-party PDFs downloaded during research live locally in `research/reports/` and are gitignored to respect publisher copyrights. Every report title, verified statistic, and direct public source URL is documented in [`research/SYNTHESIS.md`](./research/SYNTHESIS.md) and [`research/notes/`](./research/notes/).

## Credits

Inspired by [teachyourselfcs.com](https://teachyourselfcs.com) by Oz Nova and Myles Byrne. All prose, curation, and 2026 research synthesis in this repository are original.
