# <picture><source media="(max-width: 640px), (min-width: 768px) and (max-width: 929px)" srcset="./assets/hero-phone.svg"><img alt="Brandon Wie · Seoul, Korea. A train crosses the Han River at sunset beneath N Seoul Tower." src="./assets/hero.svg"></picture>

**I studied cinematography. Now I build software that can follow a person through a shot.**

I’m Seokhyun “Brandon” Wie, a **full-stack AI engineer at [Playtag](https://www.playtag.ai)**. I work on the interface, backend, and infrastructure for [mono_xyz](https://monoxyz.ai). Ask a question about a video and it takes you to the moment that answers it.

[Engineering notes](https://brandonwie.dev) · [About me](https://brandonwie.dev/about) · [LinkedIn](https://www.linkedin.com/in/brandonwie/)

## Selected work

<p align="center">
  <a href="https://brandonwie.dev/system/b3"><img src="./assets/frame-b3.svg" width="49%" alt="B3 architecture map"></a>
  <a href="https://crucio.brandonwie.dev/pipeline"><img src="./assets/frame-crucio.svg" width="49%" alt="Explore the Crucio pipeline"></a>
  <br>
  <a href="https://github.com/brandonwie/codex-hud"><img src="./assets/frame-codex-hud.svg" width="49%" alt="Codex HUD on GitHub"></a>
  <a href="https://brandonwie.dev/wire"><img src="./assets/frame-wire.svg" width="49%" alt="AI wire live feed"></a>
</p>

**[B3](https://brandonwie.dev/system/b3)** · See how I share one set of rules, skills, and project memory across coding agents.

**[Crucio](https://crucio.brandonwie.dev/pipeline)** · Trace a note through privacy checks, classification, and hybrid search in a live AI pipeline.

**[Codex HUD](https://github.com/brandonwie/codex-hud)** · Check your model, Git branch, context use, and rate limits in a single terminal line.

**[AI wire](https://brandonwie.dev/wire)** · I plotted 48 hours of AI news from Hacker News, Hugging Face, and Bluesky on a spiral.

## Field notes

- [Two agents, one Git index](https://brandonwie.dev/posts/git-pre-commit-parallel-session-head-race) — A slow pre-commit hook put my staged files in the other session’s commit.
- [When does an agent mistake deserve a rule?](https://brandonwie.dev/posts/a-harness-that-fixes-itself) — How I track repeat mistakes and retire rules that stop helping.

## Open source

A file named `nothing to commit, working tree clean` made RTK hide every change listed after it. [I fixed the parser](https://github.com/rtk-ai/rtk/pull/5140).

<!-- sync-profile:oss:start -->

<details>
<summary>Merged pull requests and selected issue reports</summary>

**Merged PRs**

| Project | PR | What |
| ------- | -- | ---- |
| [rtk-ai/rtk](https://github.com/rtk-ai/rtk) | [#5140](https://github.com/rtk-ai/rtk/pull/5140) | Preserved the remaining short-status entries when a filename contains Git’s clean-tree message |
| [Q00/ouroboros](https://github.com/Q00/ouroboros) | [#1561](https://github.com/Q00/ouroboros/pull/1561) | Honored the dead worktree_cleanup policy + added an `ooo cleanup` CLI to reclaim leaked auto-session worktrees, branches, and locks |
| [alexgreensh/token-optimizer](https://github.com/alexgreensh/token-optimizer) | [#70](https://github.com/alexgreensh/token-optimizer/pull/70) | Fixed setup detection for symlinked configs + accurate state reporting |
| [jarrodwatts/claude-hud](https://github.com/jarrodwatts/claude-hud) | [#203](https://github.com/jarrodwatts/claude-hud/pull/203) | Fixed a zero-byte lock file that blocked every later usage refresh |
| [TypeCellOS/BlockNote](https://github.com/TypeCellOS/BlockNote) | [#1589](https://github.com/TypeCellOS/BlockNote/pull/1589) | Docs fix: corrected Styles type definition |

**Issues filed**

| Project | Issue | What |
| ------- | ----- | ---- |
| [rtk-ai/rtk](https://github.com/rtk-ai/rtk) | [#5139](https://github.com/rtk-ai/rtk/issues/5139) | Reported short-status entries disappearing after a particular filename (resolved) |
| [mksglu/context-mode](https://github.com/mksglu/context-mode) | [#781](https://github.com/mksglu/context-mode/issues/781) | Plain-text chunker missing byte cap — large output bloats FTS5 index (resolved) |
| [alexgreensh/token-optimizer](https://github.com/alexgreensh/token-optimizer) | [#34](https://github.com/alexgreensh/token-optimizer/issues/34) | Dashboard v5 toggle read config from a hardcoded legacy path (resolved) |
| [alexgreensh/token-optimizer](https://github.com/alexgreensh/token-optimizer) | [#71](https://github.com/alexgreensh/token-optimizer/issues/71) | Symlinked config/hooks block Codex install + memory overcount (resolved) |
| [Q00/ouroboros](https://github.com/Q00/ouroboros) | [#1560](https://github.com/Q00/ouroboros/issues/1560) | Dead worktree_cleanup field leaks auto-session worktrees, branches, and locks (resolved) |
| [microsoft/vscode](https://github.com/microsoft/vscode) | [#166927](https://github.com/microsoft/vscode/issues/166927) | Inlay hints caused inconsistent horizontal cursor movement (closed as duplicate) |
| [microsoft/vscode](https://github.com/microsoft/vscode) | [#140195](https://github.com/microsoft/vscode/issues/140195) | InlayHints blocking cursor vertical movement (resolved) |
| [jarrodwatts/claude-hud](https://github.com/jarrodwatts/claude-hud) | [#202](https://github.com/jarrodwatts/claude-hud/issues/202) | 0-byte lock causes permanent busy state (resolved) |
| [westerlind/alfred-raindrop-search](https://github.com/westerlind/alfred-raindrop-search) | [#30](https://github.com/westerlind/alfred-raindrop-search/issues/30) | Permission 403 on prompted guide (resolved) |
| [iamport/iamport-manual](https://github.com/iamport/iamport-manual) | [#58](https://github.com/iamport/iamport-manual/issues/58) | Mobile auth birth value error |

</details>

<!-- sync-profile:oss:end -->

<details>
<summary>Public contribution totals and activity</summary>

These totals update daily and cover public repositories owned by others. The issue count excludes my answers on type-challenges.

<picture><source media="(max-width: 640px), (min-width: 768px) and (max-width: 929px)" srcset="./profile/stats-phone.svg"><img alt="Two counts on a strip of film: 5 merged pull requests, and 19 issues opened in other owners’ public repositories" src="./profile/stats.svg"></picture>

<!-- github-contribution-snake -->
<p align="center">
 <picture>
   <source media="(prefers-color-scheme: dark)"  srcset="https://raw.githubusercontent.com/brandonwie/brandonwie/output-snake/github-contribution-grid-snake-dark.svg" />
   <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/brandonwie/brandonwie/output-snake/github-contribution-grid-snake.svg" />
   <img alt="Animation of a snake eating the squares of my GitHub contribution graph" src="https://raw.githubusercontent.com/brandonwie/brandonwie/output-snake/github-contribution-grid-snake.svg" />
 </picture>
</p>

</details>

---

<details>
<summary>What I’m studying</summary>

<!-- sync-profile:goals:start -->

**Academic** — I’m studying for a Bachelor of Engineering in Artificial Intelligence at Korea National Open University. My next application target is Georgia Tech’s [online MS in Computer Science](https://omscs.gatech.edu/) for Fall 2027. My study plan includes probability, networking, discrete math, and TOEFL preparation.

**Certifications** — AWS Solutions Architect Associate is on hold. I plan to take AWS Developer Associate after it. Claude Certified Architect (Foundations) is a future goal.

**Cloud** — I earned 16 skill badges across 17 completed courses in Google Cloud Study Jam.

<!-- sync-profile:goals:end -->

</details>

<!-- sync-profile:certifications:start -->

<details>
<summary>Credentials from Georgia Tech, AWS, and Coursera</summary>

- **AWS Certified AI Practitioner** (issued Aug 2026)
- **Data Structures & Algorithms Professional Certificate** — Georgia Tech on edX (Jul 2026, 4 courses)
- **AWS Certified Cloud Practitioner** (Sep 2025)
- **Introductory C Programming Specialization** — Duke University on Coursera (Dec 2024)
- **Nand to Tetris Part I & II** — Hebrew University of Jerusalem on Coursera (Jan–Feb 2021)
- **Machine Learning** — Stanford University on Coursera, Andrew Ng (Dec 2020)
- **Object Oriented Programming in Java Specialization** — Duke University and UC San Diego on Coursera (Nov 2020)

</details>

<!-- sync-profile:certifications:end -->

<p align="center"><sub>Made in Seoul &nbsp;·&nbsp; <a href="https://github.com/brandonwie/brandonwie/tree/main/tools/art">Behind the skyline</a></sub></p>
