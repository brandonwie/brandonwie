# <picture><source media="(max-width: 640px), (min-width: 768px) and (max-width: 929px)" srcset="./assets/hero-phone.svg"><img alt="Brandon Wie. From moving pictures to machines that understand them. A strip of film shows a walking figure exposed again and again: first as a solid shape, then as joints and lines, and at the end inside a detection frame. A scale below it runs from film school in 2004 to AI in 2026." src="./assets/hero.svg"></picture>

I’m Seokhyun Wie. I go by Brandon. I studied cinematography, and in 2019 I started writing software. Today I’m a **full-stack AI engineer at [Playtag](https://www.playtag.ai)** in Seoul.

[Engineering notes](https://brandonwie.dev) · [About me](https://brandonwie.dev/about) · [LinkedIn](https://www.linkedin.com/in/brandonwie/)

## Now showing

I work on [mono_xyz](https://monoxyz.ai), AI video analytics for human behavior, across product, backend, and infrastructure. Film school taught me to pay attention to how a person moves through a frame. Now I build the product around models that pay the same attention.

## Selected work

<p align="center">
  <a href="https://brandonwie.dev/system/b3"><img src="./assets/frame-b3.svg" width="32%" alt="B3. A film frame holding a field of linked nodes, with one path through them lit."></a>
  <a href="https://crucio.brandonwie.dev/pipeline"><img src="./assets/frame-crucio.svg" width="32%" alt="Crucio. A film frame holding a pipeline diagram: stages in a row that feed a retriever and its stores."></a>
  <a href="https://github.com/brandonwie/codex-hud"><img src="./assets/frame-codex-hud.svg" width="32%" alt="Codex HUD. A film frame holding a terminal window with a one-line status footer."></a>
</p>

**[B3](https://brandonwie.dev/system/b3)** · My knowledge system for coding agents. It keeps rules, skills, decisions, and memory in sync across the agents I work with every day. The link opens a public map of how it fits together.

**[Crucio](https://crucio.brandonwie.dev/pipeline)** · A working AI app for knowledge pipelines. Its pipeline view follows a note through PII scanning, guardrails, classification, and hybrid retrieval, with the tracing stack that watches each step.

**[Codex HUD](https://github.com/brandonwie/codex-hud)** · A workspace HUD for the OpenAI Codex CLI. It prints one compact status line: the model, reasoning effort, Git state, context use, and usage pace.

**From my notebook** · Two sessions committed to one repository at the same moment. The loud failure was the easy one. The quiet one handed my staged files to the other session’s commit. [The pre-commit hook race that put my files in someone else’s commit](https://brandonwie.dev/posts/git-pre-commit-parallel-session-head-race)

## Credits

My name is in the credits of a few tools I use every day. A filename once fooled a Git status parser into treating the working tree as clean and dropping the entries that followed it. [Read the RTK fix](https://github.com/rtk-ai/rtk/pull/5140).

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
| [sfsam/Itsycal](https://github.com/sfsam/Itsycal) | [#164](https://github.com/sfsam/Itsycal/issues/164) | App missing from the macOS Privacy permission list (resolved) |
| [westerlind/alfred-raindrop-search](https://github.com/westerlind/alfred-raindrop-search) | [#30](https://github.com/westerlind/alfred-raindrop-search/issues/30) | Permission 403 on prompted guide (resolved) |
| [iamport/iamport-manual](https://github.com/iamport/iamport-manual) | [#58](https://github.com/iamport/iamport-manual/issues/58) | Mobile auth birth value error |

</details>

<!-- sync-profile:oss:end -->

## In development

<!-- sync-profile:goals:start -->

**Academic** — I’m studying for a Bachelor of Engineering in Artificial Intelligence at Korea National Open University. My next application target is Georgia Tech’s [online MS in Computer Science](https://omscs.gatech.edu/) for Fall 2027. My study plan includes probability, networking, discrete math, and TOEFL preparation.

**Certifications** — AWS Solutions Architect Associate is on hold. I plan to take AWS Developer Associate after it. Claude Certified Architect (Foundations) is a future goal.

**Cloud** — I earned 16 skill badges across 17 completed courses in Google Cloud Study Jam.

<!-- sync-profile:goals:end -->

**Professional** — I want to grow in MLOps and AI engineering. I plan to use my backend and DevOps experience to build and operate AI systems.

## Training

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

## Dailies

Dailies are the raw footage a crew watches at the end of each shooting day. These are mine: a running total, refreshed each day, of my merged pull requests and of the issues I opened in other owners’ public repositories.

<picture><source media="(max-width: 640px), (min-width: 768px) and (max-width: 929px)" srcset="./profile/stats-phone.svg"><img alt="Two counts on a strip of film: my merged pull requests, and the issues I opened in other owners’ public repositories" src="./profile/stats.svg"></picture>

<details>
<summary>Watch the contribution snake</summary>

<!-- github-contribution-snake -->
<p align="center">
 <picture>
   <source media="(prefers-color-scheme: dark)"  srcset="https://raw.githubusercontent.com/brandonwie/brandonwie/output-snake/github-contribution-grid-snake-dark.svg" />
   <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/brandonwie/brandonwie/output-snake/github-contribution-grid-snake.svg" />
   <img alt="Animation of a snake eating the squares of my GitHub contribution graph" src="https://raw.githubusercontent.com/brandonwie/brandonwie/output-snake/github-contribution-grid-snake.svg" />
 </picture>
</p>

</details>

<p align="center"><sub>Shot on location in Seoul.</sub></p>
